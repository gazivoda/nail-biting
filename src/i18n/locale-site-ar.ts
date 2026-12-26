// The entry point for the lazy MARKETING chunk of ar (WS12b): the text of /ar, /ar/pricing, ... Fetched only by a visitor
// who opened one of those pages (core.ts). Named locale-* so vite.config.ts keeps it out of the service worker precache.
export { reviewed } from './locales/ar/reviewed';
export { catalog } from './locales/ar/site';
