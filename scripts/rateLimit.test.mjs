// The global /api/ and /api/auth/ limits on the real server.js, behind a proxy. Each visitor has a bucket of their own:
// until 2026-12-26 the key was the proxy's address, so everybody shared one and a busy day locked everyone out.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 3389;
let proc;
let dataDir;

/** A request as the reverse proxy passes it on: from a private address, with the visitor's appended last. */
const from = (ip, path) => fetch(`http://127.0.0.1:${PORT}${path}`, { headers: { 'X-Forwarded-For': ip }, redirect: 'manual' });

beforeAll(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'rate-limit-'));
  proc = spawn(process.execPath, ['server.js'], {
    cwd: root,
    stdio: 'ignore',
    env: {
      ...process.env, GOOGLE_CLIENT_ID: 'x', GOOGLE_CLIENT_SECRET: 'x', JWT_SECRET: 'rate-limit-test-secret-0123456789abcdef',
      PORT: String(PORT), DATA_DIR: dataDir, APP_URL: `http://localhost:${PORT}`, RESEND_API_KEY: '', NODE_ENV: 'production',
      ELECTRON_PROTOCOL: '',
    },
  });
  for (let i = 0; i < 100; i++) {
    if (await fetch(`http://127.0.0.1:${PORT}/health`).then(r => r.ok, () => false)) return;
    await new Promise(r => setTimeout(r, 100));
  }
  throw new Error('server.js did not start');
}, 20_000);

afterAll(() => {
  proc?.kill('SIGKILL');
  if (dataDir) rmSync(dataDir, { recursive: true, force: true });
});

describe('the global rate limits', () => {
  it('count each visitor separately', async () => {
    const remaining = async ip => Number((await from(ip, '/api/features')).headers.get('ratelimit-remaining'));
    const first = await remaining('203.0.113.1');
    expect(await remaining('203.0.113.1')).toBe(first - 1);
    expect(await remaining('203.0.113.2')).toBe(first);
  });

  it('stop one address that keeps signing in, and nobody else', async () => {
    const statuses = [];
    for (let i = 0; i < 11; i++) statuses.push((await from('203.0.113.3', '/api/auth/google')).status);
    expect(statuses.slice(0, 10)).toEqual(Array(10).fill(302));
    expect(statuses[10]).toBe(429);
    expect((await from('203.0.113.4', '/api/auth/google')).status).toBe(302);
  });

  it('cannot be reset by a visitor who sends the header themselves (the proxy appends the real address)', async () => {
    expect((await from('198.51.100.77, 203.0.113.3', '/api/auth/google')).status).toBe(429);
  });
});
