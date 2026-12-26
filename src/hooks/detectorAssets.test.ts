import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchModel, modelOptions, withRev } from './detectorAssets';

afterEach(() => vi.unstubAllGlobals());

describe('the detector files', () => {
  it('carry the hash on the web and nothing in the desktop app', () => {
    expect(withRev('/a.task', 'abc')).toBe('/a.task?v=abc');
    expect(withRev('file:///a.task', '')).toBe('file:///a.task');
  });

  it('a model that was fetched is given as bytes', async () => {
    vi.stubGlobal('fetch', async () => new Response(new Uint8Array([1, 2, 3])));
    expect(modelOptions(await fetchModel('/m'), '/m')).toEqual({ modelAssetBuffer: new Uint8Array([1, 2, 3]) });
  });

  it.each([
    ['refused', async () => { throw new TypeError('Failed to fetch'); }],
    ['missing', async () => new Response('', { status: 404 })],
  ])('a model that is %s falls back to its address, without rejecting', async (_n, fetchStub) => {
    vi.stubGlobal('fetch', fetchStub);
    expect(modelOptions(await fetchModel('/m'), '/m')).toEqual({ modelAssetPath: '/m' });
  });
});
