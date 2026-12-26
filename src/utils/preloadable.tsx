import { lazy, useState, type ComponentType } from 'react';

/**
 * `lazy()` for a chunk that is usually already here when it is first drawn, because something called `preload` before.
 *
 * React's own `lazy` suspends on its first render even when the import has finished, and once a loading screen has been
 * shown React keeps it up for 300 ms (FALLBACK_THROTTLE_MS). So a preloaded page still flashed the loading screen and
 * waited. This draws the component straight away when its code is loaded, and is plain `lazy` when it is not.
 */
export function preloadable<P extends object, Rest = unknown>(load: () => Promise<{ default: ComponentType<P> } & Rest>) {
  let ready: ComponentType<P> | null = null;
  const preload = async () => {
    const m = await load();
    ready = m.default;
    return m;
  };
  const Lazy = lazy<ComponentType<P>>(preload);

  function Preloadable(props: P) {
    // Decided once per mount: changing the type later would remount the page and lose its state.
    const [Component] = useState<ComponentType<P>>(() => ready ?? (Lazy as unknown as ComponentType<P>));
    return <Component {...props} />;
  }
  return { Component: Preloadable, preload };
}
