// React side of the free tier. Everything is inert unless the signed-in account is in the free tier, which
// the server decides (shared/access.js: trial over, nothing paid, free_tier flag on).

import { useEffect, useSyncExternalStore } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useAppStore } from '../store/useAppStore';
import { kv } from '../storage/kv';
import { announceLimit } from './freeTierLimit';
import { addSeconds, elapsedSeconds, limitReached, minutesUsed, secondsLeft, usageToday, visibleHistory, type FreeUsage } from './freeTier';

const KEY = 'free-usage';
const subscribe = (fn: () => void) => kv.subscribe('billing', KEY, fn);

function readUsage(): FreeUsage {
  return usageToday(kv.get<FreeUsage | null>('billing', KEY, null), new Date());
}

// useSyncExternalStore needs a stable snapshot: cache the parsed value until the stored one changes.
let cached: { raw: string; value: FreeUsage } | null = null;
function snapshot(): FreeUsage {
  const value = readUsage();
  const raw = `${value.day}|${value.seconds}`;
  if (!cached || cached.raw !== raw) cached = { raw, value };
  return cached.value;
}

export interface FreeTierState {
  /** The account is in the free tier right now. */
  active: boolean;
  limitMinutes: number;
  usedMinutes: number;
  secondsLeft: number;
  reached: boolean;
  historyDays: number | null;
}

export function useFreeTier(): FreeTierState {
  const auth = useAuth({ optional: true }); // undefined outside a provider (page render tests): then nobody is in the free tier
  const usage = useSyncExternalStore(subscribe, snapshot, snapshot);
  const limits = auth?.accessStatus === 'free_tier' ? auth.user?.entitlement?.free_tier : undefined;
  if (!limits) return { active: false, limitMinutes: 0, usedMinutes: 0, secondsLeft: 0, reached: false, historyDays: null };
  return {
    active: true,
    limitMinutes: limits.detection_minutes_per_day,
    usedMinutes: minutesUsed(usage),
    secondsLeft: secondsLeft(limits.detection_minutes_per_day, usage),
    reached: limitReached(limits.detection_minutes_per_day, usage),
    historyDays: limits.history_days,
  };
}

/**
 * Counts the seconds detection actually runs today, by the clock, and stops it when the day's allowance is used
 * (and says so, for someone working in another tab). One tick a second, fewer in a hidden tab; it writes only while detecting. Mounted once, by BillingHost.
 */
export function useFreeTierMeter(): void {
  const { active, limitMinutes } = useFreeTier();
  useEffect(() => {
    if (!active) return;
    let last: number | null = null;
    const tick = () => {
      const usage = readUsage();
      if (limitReached(limitMinutes, usage)) {
        // Today's time is used: keep detection off (also when the person turns it back on).
        last = null;
        if (useAppStore.getState().cameraEnabled) useAppStore.getState().setCameraEnabled(false);
        return;
      }
      if (!useAppStore.getState().detecting) { last = null; return; }
      const step = elapsedSeconds(last, Date.now());
      last = step.last;
      if (step.seconds === 0) return;
      const next = addSeconds(usage, step.seconds, new Date());
      kv.set<FreeUsage>('billing', KEY, next);
      if (limitReached(limitMinutes, next)) {
        useAppStore.getState().setCameraEnabled(false);
        announceLimit(limitMinutes);
      }
    };
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [active, limitMinutes]);
}

/** The history a free account may see; every other account gets its list back unchanged (same array). */
export function useHistoryWindow<T extends { timestamp: number }>(entries: T[]): { visible: T[]; hidden: number } {
  const { active, historyDays } = useFreeTier();
  return active ? visibleHistory(entries, historyDays) : { visible: entries, hidden: 0 };
}
