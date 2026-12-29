import { useState } from 'react';
import { Link2 } from 'lucide-react';
import { copyText } from '../../utils/shareLink';
import { track } from '../../utils/track';

// "Copy link" for a calculator result. The link holds only the numbers the
// visitor typed (see utils/shareLink.ts), which the note under it says.
export function ShareButton({ getUrl, source }: { getUrl: () => string; source: string }) {
  const [copied, setCopied] = useState(false);
  const [failedUrl, setFailedUrl] = useState<string | null>(null); // shown, to be copied by hand

  async function onClick() {
    const url = getUrl();
    const ok = await copyText(url);
    setCopied(ok);
    setFailedUrl(ok ? null : url);
    if (ok) {
      track('share_click', source);
      window.setTimeout(() => setCopied(false), 2500);
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={onClick}
        className="sg-btn sg-btn-ink sg-btn-sm"
      >
        <Link2 size={15} aria-hidden="true" />
        {copied ? 'Link copied' : 'Copy link to this result'}
      </button>
      <p className="sg-note mt-2" role="status">
        {failedUrl ? 'Your browser would not copy it. Copy this link yourself:' : 'The link holds only the numbers you entered.'}
      </p>
      {failedUrl && (
        <input
          readOnly
          value={failedUrl}
          aria-label="Link to this result"
          onFocus={e => e.currentTarget.select()}
          className="mt-2 w-full rounded-xl border border-[color:var(--sg-rule)] bg-white px-4 py-3 text-base text-[color:var(--sg-ink)]"
        />
      )}
    </div>
  );
}
