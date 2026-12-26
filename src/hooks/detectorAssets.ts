// The detector's files: where they are, and getting the two models at the same time.

// Set by vite.config.ts for the web build: a hash of the files (shared/mediapipeRev.js), so a browser may keep them
// instead of asking about each one every time detection starts. '' in the desktop app (files on disk) and in dev.
declare const __DETECTOR_REV__: string | undefined;
const REV = typeof __DETECTOR_REV__ === 'string' ? __DETECTOR_REV__ : '';

export function withRev(url: string, rev: string = REV): string {
  return rev ? `${url}?v=${rev}` : url;
}

/**
 * A model's bytes, or null when they could not be fetched. Never rejects: on null the caller gives MediaPipe the address
 * instead, as it always did, and MediaPipe either loads it or reports the error.
 */
export async function fetchModel(url: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    return new Uint8Array(await res.arrayBuffer());
  } catch {
    return null;
  }
}

/** MediaPipe's base options for a model: the bytes when we have them, the address when we do not. */
export function modelOptions(bytes: Uint8Array | null, url: string) {
  return bytes ? { modelAssetBuffer: bytes } : { modelAssetPath: url };
}
