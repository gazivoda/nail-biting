import { Suspense } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { preloadable } from './preloadable';

const Page = ({ name }: { name: string }) => <p>{name}</p>;
const draw = (C: typeof Page) => renderToStaticMarkup(<Suspense fallback="loading"><C name="Watch" /></Suspense>);

describe('preloadable', () => {
  it('shows the loading screen when the code is not here', () => {
    expect(draw(preloadable(async () => ({ default: Page })).Component)).toContain('loading');
  });

  it('draws at once, with no loading screen, when it was preloaded', async () => {
    const load = vi.fn(async () => ({ default: Page }));
    const { Component, preload } = preloadable(load);
    await preload();
    expect(draw(Component)).toBe('<p>Watch</p>');
    expect(load).toHaveBeenCalledTimes(1);
  });
});
