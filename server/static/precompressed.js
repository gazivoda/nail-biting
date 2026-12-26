// Serves the .br copies the web build writes beside the scripts, the stylesheet and the detector's files
// (scripts/build/precompress.ts). They are smaller than what `compression` makes per request (its brotli quality is 4,
// the build can afford 11), and nothing is compressed again for each visitor: the wasm file alone is 11 MB.
//
// A request that cannot use one (no brotli, a Range, no such copy) goes on to the ordinary static handler and
// `compression`, exactly as before. Mounted at '/' ahead of the static handlers; `compression` leaves a response that
// already has a Content-Encoding alone.
import express from 'express';
import { readdirSync } from 'node:fs';
import { extname, join } from 'node:path';

const TYPES = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.wasm': 'application/wasm',
  '.task': 'application/octet-stream',
};

/** The files under `dirs` that have a .br copy, as URL paths. Read once: dist/ does not change while the server runs. */
function findCopies(distPath, dirs) {
  const found = new Set();
  for (const dir of dirs) {
    let files = [];
    try { files = readdirSync(join(distPath, dir)); } catch { /* not in this build */ }
    const names = new Set(files);
    for (const f of files) if (TYPES[extname(f)] && names.has(`${f}.br`)) found.add(`/${dir}/${f}`);
  }
  return found;
}

/**
 * @param {string} distPath
 * @param {{ dirs: readonly string[], cacheControl: (req: import('express').Request) => string }} options
 */
export function precompressed(distPath, { dirs, cacheControl }) {
  const copies = findCopies(distPath, dirs);
  // cacheControl:false: the header set below is the one that goes out.
  const files = express.static(distPath, { index: false, redirect: false, cacheControl: false });

  return (req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || !copies.has(req.path)) return next();
    // Said on the uncompressed answer too, or a cache in between could hand one visitor's copy to another.
    res.vary('Accept-Encoding');
    if (req.headers.range || !req.acceptsEncodings('br')) return next();

    const url = req.url;
    res.setHeader('Content-Encoding', 'br');
    res.setHeader('Content-Type', TYPES[extname(req.path)]);
    res.setHeader('Cache-Control', cacheControl(req));
    req.url = `${req.path}.br`;
    files(req, res, err => {
      // The copy went away under us: put everything back and let the ordinary handlers answer.
      req.url = url;
      for (const h of ['Content-Encoding', 'Content-Type', 'Cache-Control']) res.removeHeader(h);
      next(err);
    });
  };
}
