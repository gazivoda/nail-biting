// The build's .br copies: who gets one, who does not, and how long a browser may keep the detector's files.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import compression from 'compression';
import express from 'express';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';
import { precompress } from '../../scripts/build/precompress.ts';
import { mediapipeRev } from '../../shared/mediapipeRev.js';
import { ASK_EVERY_TIME, FOREVER, detectorCacheControl } from './detectorCache.js';
import { precompressed } from './precompressed.js';

const JS = 'export const words = "nail ";\n'.repeat(400);
let dist, server, port, revBefore;

const get = (path, headers = {}, method = 'GET') => new Promise((resolve, reject) => {
  request({ port, path, method, headers }, res => {
    const parts = [];
    res.on('data', d => parts.push(d));
    res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(parts) }));
  }).on('error', reject).end();
});

beforeAll(async () => {
  dist = mkdtempSync(join(tmpdir(), 'precompressed-'));
  for (const d of ['assets', 'mediapipe-wasm', 'mediapipe-models']) mkdirSync(join(dist, d));
  writeFileSync(join(dist, 'assets/index-abc.js'), JS);
  writeFileSync(join(dist, 'mediapipe-wasm/x.wasm'), Buffer.alloc(5000, 7));
  writeFileSync(join(dist, 'mediapipe-models/hand.task'), Buffer.alloc(5000, 9));
  revBefore = mediapipeRev(dist);
  precompress(dist);
  writeFileSync(join(dist, 'assets/late.js'), JS); // no copy

  const app = express();
  app.use(compression());
  app.use(precompressed(dist, {
    dirs: ['assets', 'mediapipe-wasm', 'mediapipe-models'],
    cacheControl: req => (req.path.startsWith('/assets/') ? FOREVER : detectorCacheControl(req.query, revBefore)),
  }));
  app.use(express.static(dist));
  await new Promise(r => { server = app.listen(0, r); });
  port = server.address().port;
});
afterAll(() => { server.close(); rmSync(dist, { recursive: true, force: true }); });

describe('precompressed files', () => {
  it('go to a browser that takes brotli, as what they are and not compressed twice', async () => {
    const r = await get('/assets/index-abc.js', { 'accept-encoding': 'gzip, deflate, br, zstd' });
    expect(r.status).toBe(200);
    expect(r.headers['content-encoding']).toBe('br');
    expect(r.headers['content-type']).toMatch(/^text\/javascript/);
    expect(r.headers['cache-control']).toBe(FOREVER);
    expect(r.headers.vary).toMatch(/Accept-Encoding/i);
    expect(brotliDecompressSync(r.body).toString()).toBe(JS);
  });

  it('keep the wasm type, which streaming compilation needs', async () => {
    const r = await get('/mediapipe-wasm/x.wasm', { 'accept-encoding': 'br' });
    expect(r.headers['content-type']).toBe('application/wasm');
  });

  it('answer 304 to a browser that has the file', async () => {
    const first = await get('/assets/index-abc.js', { 'accept-encoding': 'br' });
    const again = await get('/assets/index-abc.js', { 'accept-encoding': 'br', 'if-none-match': first.headers.etag });
    expect(again.status).toBe(304);
  });

  it.each([
    ['no brotli', '/assets/index-abc.js', { 'accept-encoding': 'identity' }],
    ['no copy of the file', '/assets/late.js', { 'accept-encoding': 'identity' }],
  ])('leave the ordinary answer alone: %s', async (_name, path, headers) => {
    const r = await get(path, headers);
    expect(r.status).toBe(200);
    expect(r.headers['content-encoding']).toBeUndefined();
    expect(r.body.toString()).toBe(JS);
  });

  it('a range of a file is a range of the file itself, not of its copy', async () => {
    const r = await get('/assets/index-abc.js', { 'accept-encoding': 'br', range: 'bytes=0-5' });
    expect(r.headers['content-encoding']).not.toBe('br');
    expect(r.body.toString()).toBe('export');
  });

  it('a script that is gone is still a 404 (index.html reloads the page on it)', async () => {
    expect((await get('/assets/index-old.js', { 'accept-encoding': 'br' })).status).toBe(404);
  });
});

describe('the detector\'s files', () => {
  it('may be kept only under the hash of the files this server has', async () => {
    const cc = async q => (await get(`/mediapipe-models/hand.task${q}`, { 'accept-encoding': 'br' })).headers['cache-control'];
    expect(await cc(`?v=${revBefore}`)).toBe(FOREVER);
    expect(await cc('?v=another')).toBe(ASK_EVERY_TIME);
    expect(await cc('')).toBe(ASK_EVERY_TIME);
    expect(detectorCacheControl({ v: '' }, '')).toBe(ASK_EVERY_TIME);
  });

  it('hash the same before and after the build adds the copies, and differently when a file changes', () => {
    expect(revBefore).toMatch(/^[0-9a-f]{12}$/);
    expect(mediapipeRev(dist)).toBe(revBefore);
    writeFileSync(join(dist, 'mediapipe-models/hand.task'), Buffer.alloc(5000, 1));
    expect(mediapipeRev(dist)).not.toBe(revBefore);
    expect(mediapipeRev(join(dist, 'nowhere'))).toBe('');
  });
});
