// The entry point for the lazy MARKETING chunk of hi (WS12b): the text of /hi, /hi/pricing, ... Fetched only by a visitor
// who opened one of those pages (core.ts). Named locale-* so vite.config.ts keeps it out of the service worker precache.
export { reviewed } from './locales/hi/reviewed';
export { catalog } from './locales/hi/site';
