// How long a browser may keep the detector's files. See shared/mediapipeRev.js for why the address carries a hash.
export const FOREVER = 'public, max-age=31536000, immutable';
export const ASK_EVERY_TIME = 'public, max-age=0';

/** Forever for `?v=<the hash of the files this server has>`; anything else is checked on every use, as it always was. */
export function detectorCacheControl(query, rev) {
  return rev !== '' && query?.v === rev ? FOREVER : ASK_EVERY_TIME;
}
