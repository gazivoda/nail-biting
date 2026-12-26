// The entry point for the lazy MARKETING chunk of bn (WS12b): the text of /bn, /bn/pricing, ... Fetched only by a visitor
// who opened one of those pages (core.ts). Named locale-* so vite.config.ts keeps it out of the service worker precache.
export { reviewed } from './locales/bn/reviewed';
export { catalog } from './locales/bn/site';
