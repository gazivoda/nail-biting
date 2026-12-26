// NEEDS NATIVE REVIEW. THE review marker of French: one flag for the app text (locales/fr/*.ts) AND the marketing pages
// (locales/fr/marketing-*.ts). While it is false the language picker says the translation is a draft, and the
// localized marketing pages (/fr, /fr/pricing, ...) are served noindex, left out of the sitemap, and not named in any
// hreflang, even with the flag locale_fr on. Flip it to true only after a native speaker has read every file in
// this folder; docs/agents/ws12b-notes.md lists the steps. It lives in its own file so the marketing chunk can read
// it without pulling in the app's whole catalog; locales/fr/index.ts re-exports it.
export const reviewed = false;
