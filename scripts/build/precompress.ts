// Writes a brotli copy (<file>.br) beside every script and stylesheet in dist/assets and beside the detector's files, for
// server/static/precompressed.js to serve. Web builds only (vite.config.ts); the desktop app reads its files from disk.
//
//   scripts and styles     quality 11: a few seconds for all of them, about 15% smaller than compressing per request
//   detector (31 MB wasm,  quality 9: about 1.5 s a file. 11 would save another 0.7 MB of 11.8 but takes a minute and
//   12 MB models)          over 200 MB of memory, on the machine that is also serving the live site
//
// One file at a time, for the same reason.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';

const GROUPS = [
  { dir: 'assets', match: /\.(js|css)$/, quality: 11 },
  { dir: 'mediapipe-wasm', match: /\.(js|wasm)$/, quality: 9 },
  { dir: 'mediapipe-models', match: /\.task$/, quality: 9 },
];

export function precompress(dist: string): { files: number; raw: number; compressed: number } {
  const total = { files: 0, raw: 0, compressed: 0 };
  for (const { dir, match, quality } of GROUPS) {
    for (const name of readdirSync(join(dist, dir)).filter(f => match.test(f))) {
      const raw = readFileSync(join(dist, dir, name));
      const out = brotliCompressSync(raw, {
        params: { [constants.BROTLI_PARAM_QUALITY]: quality, [constants.BROTLI_PARAM_SIZE_HINT]: raw.length },
      });
      if (out.length >= raw.length) continue;
      writeFileSync(join(dist, dir, `${name}.br`), out);
      total.files += 1;
      total.raw += raw.length;
      total.compressed += out.length;
    }
  }
  return total;
}
