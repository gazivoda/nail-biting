// NEEDS NATIVE REVIEW. THE review marker of Indonesian: one flag for the app text (locales/id/*.ts) AND the marketing pages
// (locales/id/marketing-*.ts). While it is false the language picker says the translation is a draft, and the
// localized marketing pages (/id, /id/pricing, ...) are served noindex, left out of the sitemap, and not named in any
// hreflang, even with the flag locale_id on. Flip it to true only after a native speaker has read every file in
// this folder; docs/agents/ws12b-notes.md lists the steps. It lives in its own file so the marketing chunk can read
// it without pulling in the app's whole catalog; locales/id/index.ts re-exports it.
export const reviewed = false;

// Igor chose on 2026-12-27 to publish this language without a native reader. `reviewed` stays false because nobody has
// read it; this makes the marketing pages indexable while the flag is on. The app's language picker still says draft.
export const publishedUnreviewed = true;
