// The revision of the detector's files (public/mediapipe-wasm, public/mediapipe-models): a short hash of their bytes.
//
// Their names are fixed, so they were served with `max-age=0` and the app asked the server about each of them, one after
// the other, every time detection started. The web build now puts this hash in their address (`?v=<rev>`,
// src/hooks/detectorAssets.ts) and the server lets a browser keep an address for a year, but only when `v` is the hash of
// the files it has itself (server/static/detectorCache.js). While an update goes live the old and the new server both
// answer: the one that does not have those bytes must not have its answer kept under the new address.
//
// Read by vite.config.ts at build time and by server.js at start. Node only: nothing in src/ imports it.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const DETECTOR_DIRS = ['mediapipe-wasm', 'mediapipe-models'];

/** The hash of the detector's files under `root` (public/ or dist/), or '' when they are not there. */
export function mediapipeRev(root) {
  try {
    const hash = createHash('sha256');
    for (const dir of DETECTOR_DIRS) {
      // The .br copies the build adds beside them are not part of it: public/ and dist/ must hash the same.
      for (const file of readdirSync(join(root, dir)).filter(f => !f.endsWith('.br')).sort()) {
        hash.update(`${dir}/${file}\n`).update(readFileSync(join(root, dir, file)));
      }
    }
    return hash.digest('hex').slice(0, 12);
  } catch {
    return '';
  }
}
