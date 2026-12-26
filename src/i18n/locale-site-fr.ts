// The entry point for the lazy MARKETING chunk of fr (WS12b): the text of /fr, /fr/pricing, ... Fetched only by a visitor
// who opened one of those pages (core.ts). Named locale-* so vite.config.ts keeps it out of the service worker precache.
export { reviewed } from './locales/fr/reviewed';
export { catalog } from './locales/fr/site';
