// The inline script in index.html that recovers from a missing /assets file while an update goes live, run for real.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const code = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(s => s.includes('sb_asset_retry'));

function page({ stored = {}, storageThrows = false, onLine = true } = {}) {
  const on = {};
  let minutePassed;
  const state = { js: true, reloads: 0, waits: [], stored };
  const ORIGIN = 'https://stopbiting.today';
  const context = {
    location: { origin: ORIGIN, reload: () => { state.reloads++; } },
    document: { documentElement: { classList: { remove: c => { if (c === 'js') state.js = false; } } } },
    navigator: { onLine },
    setTimeout: (fn, ms) => {
      if (ms === 60000) minutePassed = fn;
      else { state.waits.push(ms); fn(); }
    },
    sessionStorage: {
      getItem: k => { if (storageThrows) throw new Error('blocked'); return stored[k] ?? null; },
      setItem: (k, v) => { stored[k] = v; },
      removeItem: k => { delete stored[k]; },
    },
  };
  context.window = { addEventListener: (type, fn) => { on[type] = fn; } };
  vm.runInNewContext(code, context);
  return {
    state,
    fail: target => on.error({ target }),
    failLater: () => on['vite:preloadError'](),
    aMinuteLater: () => minutePassed(),
    script: { tagName: 'SCRIPT', src: `${ORIGIN}/assets/index-abc.js` },
    style: { tagName: 'LINK', rel: 'stylesheet', href: `${ORIGIN}/assets/index-abc.css` },
  };
}

describe('a missing /assets file', () => {
  it('shows the server-rendered text and reloads once, however many files are missing', () => {
    const p = page();
    p.fail(p.script);
    p.fail(p.style);
    expect(p.state).toMatchObject({ js: false, reloads: 1, waits: [1000], stored: { sb_asset_retry: '1' } });
  });

  it('waits longer each time and gives up after six reloads', () => {
    const stored = {};
    const waits = [];
    for (let i = 0; i < 8; i++) { const p = page({ stored }); p.fail(p.script); p.aMinuteLater(); waits.push(...p.state.waits); }
    expect(waits).toEqual([1000, 2000, 4000, 8000, 10000, 10000]);
  });

  it('starts counting again after a minute without a failure', () => {
    const p = page({ stored: { sb_asset_retry: '6' } });
    p.aMinuteLater();
    expect(p.state.stored).toEqual({});
  });

  it('reloads when a part that loads later is gone, but not when the visitor is offline', () => {
    const p = page();
    p.failLater();
    expect(p.state.reloads).toBe(1);
    const offline = page({ onLine: false });
    offline.failLater();
    expect(offline.state).toMatchObject({ js: true, reloads: 0 });
  });

  it('never reloads for images, other sites or uncaught errors, nor when it cannot count', () => {
    const p = page();
    p.fail({ tagName: 'IMG', src: 'https://stopbiting.today/assets/a.png' });
    p.fail({ tagName: 'SCRIPT', src: 'https://www.googletagmanager.com/gtag/js' });
    p.fail(undefined);
    expect(p.state).toMatchObject({ js: true, reloads: 0 });
    const blocked = page({ storageThrows: true });
    blocked.fail(blocked.script);
    expect(blocked.state).toMatchObject({ js: false, reloads: 0 });
  });
});
