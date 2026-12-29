import { useCallback, useEffect, useLayoutEffect, useReducer, useRef, useState } from 'react';
import { AlertTriangle, Camera, Loader2, RotateCcw, Zap } from 'lucide-react';
import { DetectionSurface } from '../detection/DetectionSurface';
import { useCamera } from '../../hooks/useCamera';
import { CAMERA_ERROR_MESSAGE, modelErrorMessage } from '../detection/cameraErrorCopy';
import { useDetection } from '../../hooks/useDetection';
import { initialSession, remainingMs, sessionReducer } from './demoSession';
import { useSignInHref } from '../../auth/useSignInProviders';
import { track } from '../../utils/track';
import { useT as useChromeT } from '../../i18n/scopes/marketing-chrome';
import { useT as useDemoT } from '../../i18n/scopes/marketing-demo';
import { useSitePaths, useSiteT } from '../../i18n/marketing/useSite';

// --------------------------------------------------------------------------
// Copy
//
// The words are in the marketing-demo scope (src/i18n/scopes/marketing-demo.ts), read through t() inside the component so
// they follow the language of the page. None of them is in server.js's crawler block: only the demo's heading and
// paragraph in Landing.tsx are mirrored there, and they render outside this component. Plain language, no dashes (the
// homepage has none). The loading line is also Landing's `Suspense` fallback (its own copy, marketing-home demo.loading):
// the lazy chunk fetch and the model download are one continuous wait to the visitor, so they read one continuous
// message. A test keeps the two identical.
//
// A zero is the most likely result of a minute of sitting still, and "Nice" read as "nothing happened": the `result`
// message tells the visitor how to see it work instead.
// --------------------------------------------------------------------------

// --------------------------------------------------------------------------
// Buttons, in the homepage's sign set (`.sg-btn` in index.css): the primary
// is the blue "mandatory" plate. The page is light only, so there are no dark
// variants. The secondary sits on the dark plate, so it is drawn light-on-dark.
// --------------------------------------------------------------------------

const PRIMARY_BTN = 'sg-btn';

const SECONDARY_BTN =
  'sg-btn bg-transparent text-white shadow-[inset_0_0_0_2px_oklch(100%_0_0/0.55)] hover:bg-white/10';

// --------------------------------------------------------------------------

/** The trial link. A new tab on purpose (see 92360d2): the demo tab keeps running. */
function TrialLink() {
  const c = useChromeT();
  const signInHref = useSignInHref();
  return (
    <a href={signInHref} target="_blank" rel="nofollow noopener noreferrer" onClick={() => track('trial_click', 'demo_catch')} className={PRIMARY_BTN}>
      <Zap size={15} aria-hidden="true" />
      {c('trial.start')}
    </a>
  );
}

/** How often the clock is sampled. Fine enough that a whole second is never skipped. */
const TICK_MS = 250;

/** `m:ss`, floored — 60000ms is `1:00`, 59_400ms is `0:59`. */
function formatCountdown(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

interface Props {
  /**
   * Begin the session on the very first render. `Landing.tsx` only mounts this
   * component from the visitor's click, so the click should not have to be
   * repeated — and starting in the reducer's initial state rather than in an
   * effect avoids painting one frame of the idle card first.
   */
  autoStart?: boolean;
}

/**
 * The landing page's 60-second live demo. Runs the same `useCamera`,
 * `useDetection` and detector the paid app runs — the only differences are that
 * the configuration is fixed and that a catch increments a local counter.
 *
 * It never touches `useAppStore` and never calls `logIncident`: a visitor who
 * tries the demo and then signs up must start with an empty history, so nothing
 * here may reach the `stop-biting-state` localStorage key.
 */
export function HeroDemo({ autoStart = false }: Props) {
  const t = useSiteT(useDemoT);
  const paths = useSitePaths();
  const signInHref = useSignInHref();
  const [state, dispatch] = useReducer(sessionReducer, initialSession, init =>
    autoStart ? sessionReducer(init, { type: 'start', now: Date.now() }) : init,
  );

  // The reducer deliberately returns the *same* state object for a no-op tick,
  // so React bails out and the countdown would never repaint. This is what
  // actually drives the digits; the tick drives expiry.
  const [now, setNow] = useState(Date.now);

  // Held separately from the session because `useCamera` clears its own `error`
  // the moment `enabled` goes false — and leaving the running phase is exactly
  // how we react to one. Without this copy the message would erase itself.
  const [failure, setFailure] = useState<string | null>(null);

  const cameraOn = state.phase === 'running';
  const { videoRef, error } = useCamera(cameraOn);
  const { status } = useDetection(
    videoRef,
    cameraOn,
    'medium',
    'both',
    'alarm',
    0.5,
    () => dispatch({ type: 'catch' }), // local counter ONLY — never logIncident
  );

  // Whether the clock has been re-anchored to the moment detection actually
  // began. See the effect below.
  const anchoredRef = useRef(false);

  const start = useCallback(() => {
    const t = Date.now();
    anchoredRef.current = false;
    setFailure(null);
    setNow(t);
    dispatch({ type: 'start', now: t });
  }, []);

  // A session is counted when the phase becomes `running`, not inside `start`. The first session of a
  // visit (`autoStart`, from the visitor's click on the landing page) begins in the reducer's initial
  // state and never goes through `start`, so counting there recorded only "Run it again" and "Try again"
  // and missed every first run. "Run it again" (from `finished`) and "Try again" (from `idle`) still count,
  // since each enters `running` from another phase. The re-anchor below dispatches `start` while already
  // running, so it does not count a second time.
  useEffect(() => {
    if (state.phase === 'running') track('demo_start');
  }, [state.phase]);

  // Expiry + countdown clock. Cleared when the phase leaves `running` and on
  // unmount, which is also what stops the camera: `cameraOn` is derived from the
  // phase, so `finished` flips `useCamera`'s `enabled` to false and its cleanup
  // stops every track.
  useEffect(() => {
    if (state.phase !== 'running') return;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      dispatch({ type: 'tick', now: t });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [state.phase]);

  // MediaPipe's first load is ~20 MB and can take several seconds on a cold
  // cache — all of it inside the running phase, because detection cannot start
  // before the camera does. Re-anchor the session once, when detection actually
  // starts watching, so the visitor gets a full minute of detection instead of a
  // minute that mostly went on the download.
  //
  // Layout effect, not a plain one: the countdown appears in the same commit
  // that flips the status to `watching`, so re-anchoring after paint would show
  // one frame of the download-eroded time before correcting itself. `now` is
  // deliberately not touched — it is behind `startedAt` for at most one tick,
  // and `remainingMs` clamps that to a full 1:00.
  useLayoutEffect(() => {
    if (state.phase !== 'running' || anchoredRef.current || status !== 'watching') return;
    anchoredRef.current = true;
    dispatch({ type: 'start', now: Date.now() });
  }, [state.phase, status]);

  // Why the session could not run. Derived rather than stored, so the effect
  // below fires once per distinct failure.
  const failureKind = error ? error.kind : 'model';
  const failureNow = error
    ? CAMERA_ERROR_MESSAGE[error.kind]
    : status === 'error'
      ? modelErrorMessage()
      : null;

  // A camera that never started is not a session: leave the running phase, which
  // also releases the camera and stops the model download.
  //
  // The message has to be copied into state rather than rendered from
  // `failureNow` directly — leaving the running phase is precisely what makes
  // `useCamera` clear its own `error`, so a derived message would erase itself
  // in the very next render. This is the "copy from an external system that is
  // about to forget" case; the cascade is one render, on a failure path.
  useEffect(() => {
    if (!failureNow) return;
    setFailure(failureNow);   // (see above: copied out of a system that is about to forget it)
    dispatch({ type: 'reset' });
    // The error kind is a fixed label ('permission-denied', 'no-camera', ...).
    track('demo_camera_failed', failureKind);
  }, [failureNow, failureKind]);

  // The minute ran out. Fires once per run: the phase only becomes `finished`
  // through the clock, and `start` leaves it again. Whether it caught anything
  // is the one thing worth knowing, so it is the label.
  const finishedCatches = state.phase === 'finished' ? state.catches : null;
  useEffect(() => {
    if (finishedCatches === null) return;
    track('demo_complete', finishedCatches > 0 ? 'caught' : 'no_catch');
  }, [finishedCatches]);

  const isRunning = state.phase === 'running';
  const isFinished = state.phase === 'finished';
  const isIdle = state.phase === 'idle';
  const isLoading = isRunning && status === 'loading';
  // The countdown tracks detection, not the phase: `status` is still `idle` for
  // the first frame of a session and `loading` for the whole model download, and
  // showing a clock through either would be counting time nothing is watching.
  const isDetecting = isRunning && (status === 'watching' || status === 'alert');

  return (
    <div className="flex flex-col gap-5">
      {isRunning ? (
        <DetectionSurface
          videoRef={videoRef}
          status={status}
          cameraEnabled={cameraOn}
          showFeed
          showFlash={status === 'alert'}
          onRetry={start}
        >
          {/* The slot is rendered bare inside the frame's `relative` box, so the
              overlays carry their own placement. */}
          {isDetecting && (
            <div
              role="timer"
              className="absolute top-3 end-3 flex items-center gap-1.5 rounded-lg border border-white/10 bg-stone-900/75 px-2.5 py-1.5 text-xs font-semibold tabular-nums text-stone-100"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-alert-400 animate-pulse"
                aria-hidden="true"
              />
              {formatCountdown(remainingMs(state, now))}
            </div>
          )}
          {/* Without this, the payoff depends on the visitor happening to bite
              in the next minute. Gone after the first catch: it has done its job. */}
          {isDetecting && state.catches === 0 && (
            <p className="absolute top-3 start-3 end-24 rounded-lg bg-stone-900/75 px-2.5 py-1.5 text-xs font-medium text-stone-100">
              {t('hint')}
            </p>
          )}
        </DetectionSurface>
      ) : (
        // Finished or failed. The live surface is not rendered here: with the
        // camera off it falls back to its animated "Watching…" wave, which is
        // untrue after a denial and undercuts the privacy claim beside it. The
        // plate keeps the same box, so nothing moves.
        <div
          className="animate-fade-in flex aspect-video w-full flex-col items-center justify-center gap-5 rounded-2xl bg-[color:var(--sg-deep-2)] px-6 py-8 text-center"
          role={failure ? 'alert' : undefined}
          aria-live={failure ? undefined : 'polite'}
        >
          {failure ? (
            <p className="flex max-w-md flex-col items-center gap-2 text-[0.9375rem] text-white">
              <AlertTriangle size={20} className="flex-shrink-0 text-alert-400" aria-hidden="true" />
              <span>{failure}</span>
            </p>
          ) : isFinished ? (
            <p className="max-w-md text-[1.0625rem] font-bold text-white">{t('result', { count: state.catches })}</p>
          ) : null}

          <div className="flex flex-wrap items-center justify-center gap-3">
            {isFinished && <TrialLink />}
            <button
              type="button"
              onClick={start}
              className={isFinished || failure ? SECONDARY_BTN : PRIMARY_BTN}
            >
              {isIdle && !failure ? (
                <Camera size={15} aria-hidden="true" />
              ) : (
                <RotateCcw size={14} aria-hidden="true" />
              )}
              {failure ? t('retry') : isFinished ? t('again') : t('start')}
            </button>
          </div>
          {isFinished && <p className="sg-note text-white/80">{t('offer')}</p>}
        </div>
      )}

      {isLoading && (
        <p role="status" className="sg-small flex items-center justify-center gap-2">
          <Loader2
            size={14}
            className="animate-spin flex-shrink-0"
            aria-hidden="true"
          />
          {t('loading')}
        </p>
      )}

      {/* The peak moment: the alarm just fired on the visitor's own face. The
          trial is offered here, while the camera is still live, rather than
          after the minute runs out. */}
      {/* The live region is always in the page, so the first catch is
          announced: a region created together with its text often is not. */}
      <div aria-live="polite" className="empty:-mt-5">
        {isRunning && state.catches > 0 && (
          <div className="animate-fade-in flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <p className="text-[1.0625rem] font-bold">
              {t('catch', { count: state.catches })}
            </p>
            <TrialLink />
          </div>
        )}
      </div>

      {/* A failed camera is a dead end for the demo, not for the visitor. */}
      {failure && (
        <p className="sg-small text-center">
          {t.rich('failure', { offer: t('offer') }, {
            trial: chunks => (
              <a
                href={signInHref}
                target="_blank"
                rel="nofollow noopener noreferrer"
                onClick={() => track('trial_click', 'demo_failure')}
                className="sg-link"
              >
                {chunks}
              </a>
            ),
            how: chunks => <a href={paths.how} className="sg-link">{chunks}</a>,
          })}
        </p>
      )}
    </div>
  );
}
