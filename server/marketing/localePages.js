// The localized marketing pages (WS12b): /es, /es/pricing, /de/..., /pt-br/... and so on for every language in LOCALE_CODES.
//
// server.js owns the wiring (the helpers it passes in, the dist folder); the decisions live here so they are unit-tested
// without booting a server, and so server.js carries one named block instead of 800 lines.
//
// THE THREE STATES of a language (the whole policy, one function: localeState):
//
//   off    the language's flag (locale_es, locale_de, ...) is off. Production today. Nothing is registered:
//          the addresses are the branded 404 like any unknown address, they are in no sitemap, no page names them in a
//          hreflang, no language switcher is drawn. The site is byte for byte what it was without this module.
//   draft  the flag is ON but the language's `reviewed` marker (src/i18n/locales/<x>/reviewed.ts) is still false:
//          nobody has had a native speaker read the machine translation. The pages answer 200 so the owner and the
//          translator can QA them, with <meta name="robots" content="noindex,follow"> and X-Robots-Tag, NOT in the
//          sitemap, NOT in any hreflang. The English pages gain only the language switcher.
//   live   flag on AND (reviewed, or `publishedUnreviewed`: the owner chose to publish without a native reader): fully indexable. Self canonical, hreflang for every live language plus x-default
//          (the same set on the English page and on every localized page, so it is reciprocal), sitemap entries with
//          xhtml:link alternates, localized structured data.
//
// The text comes from dist/i18n/<locale>.json (scripts/generate-locale-pages.mjs renders it from src/i18n at build
// time, so the runtime image needs no catalogs and no message formatter). Those files are never served.

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { flagAwareDeep, fillCopyTokensDeep } from '../../shared/flagCopy.js';
import { heroShotPreloadTag } from '../../shared/heroShot.js';

export const ORIGIN = 'https://stopbiting.today';
export const LOCALE_CODES = ['es', 'de', 'pt-BR', 'zh-CN', 'hi', 'ar', 'fr', 'bn', 'id', 'ur'];
export const PAGES = ['home', 'how', 'pricing', 'about'];
/** The English address of each page the localized pages mirror. */
export const ENGLISH_PATHS = { home: '/', how: '/how-it-works', pricing: '/pricing', about: '/about' };

const pageOfEnglishPath = Object.fromEntries(Object.entries(ENGLISH_PATHS).map(([page, path]) => [path, page]));

// ── Reading the files ────────────────────────────────────────────────────────

/**
 * dist/i18n/<locale>.json for each language, or null where the file is missing or not understood. A language with no
 * usable file is simply "off": the server never serves half a translation.
 */
export function loadLocaleFiles(dir, { warn = console.error } = {}) {
  const out = {};
  for (const locale of LOCALE_CODES) {
    const file = join(dir, `${locale}.json`);
    out[locale] = null;
    if (!existsSync(file)) continue;
    try {
      const data = JSON.parse(readFileSync(file, 'utf-8'));
      if (data?.version !== 1 || data.locale !== locale || typeof data.flag !== 'string' || !data.pages || !data.paths) {
        warn(`[locale] ${file} is not a version 1 file for ${locale}; ${locale} stays off.`);
        continue;
      }
      out[locale] = data;
    } catch (err) {
      warn(`[locale] ${file} is invalid JSON; ${locale} stays off.`, err);
    }
  }
  return out;
}

// ── The three states ─────────────────────────────────────────────────────────

/** 'off' | 'draft' | 'live' for one language. The only place the rule is written down. */
export function localeState(flags, data) {
  if (!data || !flags.isOn(data.flag)) return 'off';
  return data.reviewed === true || data.publishedUnreviewed === true ? 'live' : 'draft';
}

export function localeStates(flags, files) {
  return Object.fromEntries(LOCALE_CODES.map(locale => [locale, localeState(flags, files[locale])]));
}

const withState = (states, ...wanted) => LOCALE_CODES.filter(l => wanted.includes(states[l]));
/** Languages that are served at all (draft and live). */
export const servedLocales = states => withState(states, 'draft', 'live');
/** Languages that are indexable. */
export const liveLocales = states => withState(states, 'live');

// ── hreflang ─────────────────────────────────────────────────────────────────

/** The address of a page in a language: the English one for 'en'. */
function hrefOf(locale, page, files) {
  return `${ORIGIN}${locale === 'en' ? ENGLISH_PATHS[page] : files[locale].paths[page]}`;
}

/**
 * The hreflang set of a page: English, every LIVE language that has the page, and x-default (English). Empty when no
 * language is live. The same set goes on the English page and on every localized version, which is what makes the
 * annotations reciprocal.
 */
export function hreflangSet(page, states, files) {
  const live = liveLocales(states).filter(l => files[l]?.paths[page]);
  if (live.length === 0) return [];
  return [
    { hreflang: 'en', href: hrefOf('en', page, files) },
    ...live.map(l => ({ hreflang: files[l].hreflang, href: hrefOf(l, page, files) })),
    { hreflang: 'x-default', href: hrefOf('en', page, files) },
  ];
}

export function hreflangLinkTags(set) {
  return set.map(h => `<link rel="alternate" hreflang="${h.hreflang}" href="${h.href}">`).join('\n    ');
}

/**
 * The English page gains the language switcher's marker (any served language, draft included) and, for live languages,
 * the hreflang links. Everything else is returned untouched, and the page is returned as it came while no language is
 * served: with every flag off a request never reaches the rewrite below the first `if`.
 */
export function decorateEnglishHtml(html, requestPath, { states, files }) {
  const page = pageOfEnglishPath[requestPath];
  if (!page) return html;
  const offered = servedLocales(states).filter(l => files[l]?.paths[page]);
  if (offered.length === 0) return html;
  const marker = `<meta name="sb-locales" content="${offered.join(' ')}">`;
  // Appended with no whitespace of their own, so taking the marker and the links out again gives back the page as it was.
  const links = hreflangSet(page, states, files).map(h => `<link rel="alternate" hreflang="${h.hreflang}" href="${h.href}">`).join('');
  return withLanguageLinks(html.replace('</head>', () => `${marker}${links}</head>`), page, { states, files });
}

/** The label a language's own navigation gives one of its pages, or null when it does not list it. */
const navLabelOf = (data, path) => data.nav?.find(([href]) => href === path)?.[1] ?? null;

/**
 * Plain links to the live translations of a page, inside the English page's <noscript> navigation. The switcher in the
 * footer is drawn by React, so a crawler that runs no JavaScript (most AI crawlers) met no link to a localized page
 * anywhere on the English site. Drafts are not linked: they are not there to be found.
 */
function withLanguageLinks(html, page, { states, files }) {
  const items = liveLocales(states).flatMap(l => {
    const path = files[l]?.paths[page];
    const label = path && navLabelOf(files[l], path);
    return label ? [`<li><a href="${escapeHtml(path)}" hreflang="${files[l].hreflang}" lang="${files[l].htmlLang}">${escapeHtml(label)}</a></li>`] : [];
  });
  const at = html.lastIndexOf('</nav></noscript>');
  if (items.length === 0 || at < 0) return html;
  return `${html.slice(0, at)}<h2>Other languages</h2><ul>${items.join('')}</ul>${html.slice(at)}`;
}

// ── llms.txt ─────────────────────────────────────────────────────────────────

/** llms.txt with a section listing the pages of each live language (unchanged when none is live). */
export function withLocaleLlmsTxt(text, { states, files }) {
  const lines = liveLocales(states).flatMap(l => PAGES.flatMap(page => {
    const path = files[l].paths[page];
    const content = files[l].pages[page];
    if (!path || !content?.title || !content.description) return [];
    return [`- [${content.title.replace(/ \| Stop Biting$/, '')}](${ORIGIN}${path}): ${content.description}`];
  }));
  if (lines.length === 0) return text;
  return `${text}${text.endsWith('\n') ? '' : '\n'}\n## Other languages\n\n${lines.join('\n')}\n`;
}

// ── sitemap ──────────────────────────────────────────────────────────────────

const XHTML_NS = 'xmlns:xhtml="http://www.w3.org/1999/xhtml"';

function alternateLines(set) {
  return set.map(h => `    <xhtml:link rel="alternate" hreflang="${h.hreflang}" href="${h.href}"/>`);
}

/**
 * sitemap.xml with the live languages in it: the English page of each localized page gains its xhtml:link alternates and
 * each live language gets its own <url> entry carrying the same alternates. Unchanged when nothing is live. A localized
 * page with no freshness date is listed without a <lastmod> (a wrong date is worse than none).
 */
export function withLocaleAlternates(xml, { states, files }) {
  const live = liveLocales(states);
  if (live.length === 0) return xml;
  let out = xml.includes('xmlns:xhtml=') ? xml : xml.replace('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"', m => `${m} ${XHTML_NS}`);
  const added = [];
  for (const page of PAGES) {
    const set = hreflangSet(page, states, files);
    if (set.length === 0) continue;
    const englishLoc = hrefOf('en', page, files);
    const block = new RegExp(`(  <url>\\n    <loc>${englishLoc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>[\\s\\S]*?)(  </url>)`);
    const m = block.exec(out);
    if (!m) continue;   // the English page is not in the sitemap: nothing to hang alternates on
    const changefreq = /<changefreq>([^<]*)<\/changefreq>/.exec(m[1])?.[1] ?? 'monthly';
    const priority = /<priority>([^<]*)<\/priority>/.exec(m[1])?.[1] ?? '0.8';
    out = out.replace(block, (_all, head, tail) => `${head}${alternateLines(set).join('\n')}\n${tail}`);
    for (const l of live) {
      if (!files[l]?.paths[page]) continue;
      added.push([
        '  <url>',
        `    <loc>${hrefOf(l, page, files)}</loc>`,
        ...(files[l].lastmod?.[page] ? [`    <lastmod>${files[l].lastmod[page]}</lastmod>`] : []),
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        ...alternateLines(set),
        '  </url>',
        '',
      ].join('\n'));
    }
  }
  const at = out.lastIndexOf('</urlset>');
  return at < 0 || added.length === 0 ? out : `${out.slice(0, at)}${added.join('\n')}\n${out.slice(at)}`;
}

// ── the localized 404 page ───────────────────────────────────────────────────

const escapeHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The opening <html> tag of a page in a language: its lang, and dir="rtl" for the ones written right to left. */
const htmlTag = data => `<html lang="${escapeHtml(data.htmlLang)}"${data.dir === 'rtl' ? ' dir="rtl"' : ''}>`;

/**
 * The branded 404 page in a language, made from the English one by swapping its text. Returns null when the English
 * template no longer has the pieces this knows about (the caller then serves the English page rather than a broken one).
 */
export function localizedNotFound(englishHtml, data) {
  const home = data.paths.home ?? `/${data.prefix}`;
  const swaps = [
    ['<html lang="en">', htmlTag(data)],
    ['<title>Page not found | Stop Biting</title>', `<title>${escapeHtml(data.notFound.title)}</title>`],
    ['<h1>This page doesn\'t exist.</h1>', `<h1>${escapeHtml(data.notFound.h1)}</h1>`],
    ['<p>The link may be broken or the page may have moved. The app, the guides and everything else are where they were.</p>', `<p>${escapeHtml(data.notFound.p)}</p>`],
    ['<a class="btn btn-solid" href="/">Go to the homepage</a>', `<a class="btn btn-solid" href="${home}">${escapeHtml(data.notFound.home)}</a>`],
    ['<a class="btn btn-line" href="/blog">Read the guides</a>', `<a class="btn btn-line" href="/blog">${escapeHtml(data.notFound.blog)}</a>`],
    ['<a class="brand" href="/">', `<a class="brand" href="${home}">`],
  ];
  let out = englishHtml;
  for (const [from, to] of swaps) {
    if (!out.includes(from)) return null;
    out = out.replace(from, () => to);
  }
  return out;
}

// ── the noscript site navigation ─────────────────────────────────────────────

/**
 * The <noscript> site navigation in a language: the pages that exist in it first, then the English-only pages (blog,
 * tools, comparisons, legal) with their English labels, marked as English. `englishItems` is server.js's SITE_NAV (plus
 * the open gated pages); the English version of a page this language has is left out.
 */
export function localizedNoscriptNav(html, data, englishItems, escape = escapeHtml) {
  const covered = new Set(Object.keys(data.paths).map(page => ENGLISH_PATHS[page]));
  const own = data.nav.map(([href, label]) => `<li><a href="${escape(href)}">${escape(label)}</a></li>`);
  const english = englishItems
    .filter(([href]) => !covered.has(href))
    .map(([href, label]) => `<li><a href="${escape(href)}" lang="en">${escape(label)}</a></li>`);
  const nav = `<noscript><nav aria-label="${escape(data.navLabel)}"><h2>Stop Biting</h2><ul>${[...own, ...english].join('')}</ul></nav></noscript>`;
  return html.replace('</body>', () => `    ${nav}\n  </body>`);
}

// ── the product, as structured data ──────────────────────────────────────────

/** The shell's SoftwareApplication block with this language's words; the structure and every non-text field stay the shell's. */
export function localizeSoftwareApplication(shellHtml, data) {
  const re = /<!-- Structured Data: SoftwareApplication[\s\S]*?-->\s*<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const m = re.exec(shellHtml);
  if (!m) return shellHtml;
  let app;
  try { app = JSON.parse(m[1]); } catch { return shellHtml; }
  const localized = {
    ...app,
    description: data.app.description,
    operatingSystem: data.app.operatingSystem,
    inLanguage: data.app.inLanguage,
    offers: (app.offers ?? []).map((offer, i) => ({ ...offer, ...(data.app.offers[i] ?? {}) })),
    featureList: data.app.featureList,
  };
  return shellHtml.replace(re, () => `<script type="application/ld+json">${JSON.stringify(localized)}</script>`);
}

// ── structured data ──────────────────────────────────────────────────────────

/**
 * The JSON-LD nodes of one localized page, in the language of the page. They describe what the page shows: the FAQPage
 * pairs are the visible FAQ (content.faq), the Breadcrumb is the trail, the WebPage carries `inLanguage`.
 *
 * `k` is what server.js owns: { WEBSITE_ID, ORG_ID, APP_ID, PERSON_ID, SCHEMA_AUTHOR, SCHEMA_SPEAKABLE, PERSON_KNOWS_ABOUT,
 * breadcrumbSchema, faqPageSchema }.
 */
export function schemaNodes(page, data, content, canonical, k) {
  const lastmod = data.lastmod?.[page];
  const dated = lastmod ? { dateModified: lastmod } : {};
  const inLanguage = data.hreflang;
  const image = {
    '@type': 'ImageObject',
    url: `${ORIGIN}/shots/app-watch-1280.webp`,
    width: 2560,
    height: 1584,
    caption: data.imageCaption,
  };
  const breadcrumb = k.breadcrumbSchema(content.breadcrumb);
  const faq = content.faq?.length ? { ...k.faqPageSchema(canonical, content.faqName, content.faq), inLanguage } : null;
  switch (page) {
    case 'pricing':
      return [{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': canonical,
        name: content.name,
        url: canonical,
        description: content.schemaDescription,
        isPartOf: { '@id': k.WEBSITE_ID },
        mainEntity: { '@id': k.APP_ID },
        speakable: k.SCHEMA_SPEAKABLE,
        inLanguage,
        about: { '@id': k.APP_ID },
        author: k.SCHEMA_AUTHOR,
        primaryImageOfPage: image,
        ...dated,
      }, faq, breadcrumb].filter(Boolean);
    case 'home':
      return [{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': canonical,
        url: canonical,
        name: content.name,
        description: content.schemaDescription,
        isPartOf: { '@id': k.WEBSITE_ID },
        speakable: k.SCHEMA_SPEAKABLE,
        inLanguage,
        about: { '@id': k.APP_ID },
        author: k.SCHEMA_AUTHOR,
        primaryImageOfPage: image,
        ...dated,
      }, breadcrumb, faq].filter(Boolean);
    case 'how':
      return [{
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: content.howTo.name,
        description: content.howTo.description,
        totalTime: content.howTo.totalTime,
        inLanguage,
        // the steps are the visible steps: title and body as the page prints them
        step: content.howTo.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
      }, {
        // FAQPage is a WebPage subtype, so it is also the page node: canonical as its @id, speakable, freshness date.
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': canonical,
        url: canonical,
        name: content.faqName,
        description: content.schemaDescription,
        isPartOf: { '@id': k.WEBSITE_ID },
        publisher: { '@id': k.ORG_ID },
        speakable: k.SCHEMA_SPEAKABLE,
        inLanguage,
        ...dated,
        mainEntity: content.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }, breadcrumb];
    case 'about':
      return [{
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        '@id': canonical,
        url: canonical,
        name: content.name,
        description: content.schemaDescription,
        isPartOf: { '@id': k.WEBSITE_ID },
        about: { '@id': k.ORG_ID },
        publisher: { '@id': k.ORG_ID },
        speakable: k.SCHEMA_SPEAKABLE,
        inLanguage,
        ...dated,
      }, {
        // The founder: the same node (@id) as on every article and on the English page, described in this language.
        '@context': 'https://schema.org',
        ...k.SCHEMA_AUTHOR,
        description: content.personDescription,
      }, breadcrumb];
    default:
      return [breadcrumb];
  }
}

// ── resolving a file against this process's flags ────────────────────────────

/**
 * A language's file with the {{if flag}} markers and {{TOKENS}} resolved for this process. Done once at start-up
 * (flags change only on a restart), so a request does no work of its own.
 */
export function resolveLocaleFile(data, { isOn, tokens }) {
  return flagAwareDeep(fillCopyTokensDeep(data, tokens), isOn);
}

/** The extra sign-in methods (Google is always there). */
export const SIGNIN_FLAGS = ['signin_apple', 'signin_microsoft', 'signin_magic_link'];

/** The key build.ts writes for a combination of the extra sign-in methods: "", "apple", "apple+magic", ... */
export function signInKey(isOn) {
  return [isOn('signin_apple') ? 'apple' : '', isOn('signin_microsoft') ? 'microsoft' : '', isOn('signin_magic_link') ? 'magic' : '']
    .filter(Boolean)
    .join('+');
}

/**
 * A language's file for THIS process: the markers resolved with the server's flags (`copyIsOn` also knows a sign-in
 * method counts only when its keys are configured), the sign-in methods written in the language, and the pseudo-flag
 * `signin_any` ("some method besides Google is usable") that the answer about a Google account is keyed on.
 */
export function resolveForProcess(raw, copyIsOn) {
  const variant = raw.signin?.[signInKey(copyIsOn)] ?? raw.signin?.[''] ?? {};
  const isOn = name => (name === 'signin_any' ? SIGNIN_FLAGS.some(flag => copyIsOn(flag)) : copyIsOn(name));
  return resolveLocaleFile(raw, {
    isOn,
    tokens: { SIGNIN_METHODS: variant.methods ?? 'Google', SIGNIN_ANSWER: variant.answer ?? '', SIGNIN_ANSWER_HTML: variant.answerHtml ?? '' },
  });
}

// ── routes ───────────────────────────────────────────────────────────────────

/**
 * Registers the localized pages of every served language. A language that is off registers nothing at all.
 *
 * `h` is the bundle of helpers server.js already has (they close over its constants):
 *   app, files, states, shell (the index.html with FAQPage and MedicalCondition stripped), notFoundHtml,
 *   sendHtml, injectMeta, injectSsrArticle, schemaTag, noscriptNav(html, data), copyIsOn,
 *   k: the structured-data constants and builders (see schemaNodes)
 */
export function registerLocalePages(h) {
  const served = servedLocales(h.states);
  const notices = [];
  for (const locale of served) {
    const raw = h.files[locale];
    const state = h.states[locale];
    const data = resolveForProcess(raw, h.copyIsOn);
    const shell = localizeSoftwareApplication(h.shell, data);
    const notFound = localizedNotFound(h.notFoundHtml, data) ?? h.notFoundHtml;
    if (notFound === h.notFoundHtml) notices.push(`${locale}: 404 template not recognised, using English`);

    for (const page of Object.keys(data.paths)) {
      const path = data.paths[page];
      const content = data.pages[page];
      if (!content) continue;
      h.app.get(path, (_req, res) => {
        const canonical = `${ORIGIN}${path}`;
        let html = shell.replace('<html lang="en">', () => htmlTag(data));
        html = h.injectMeta(html, {
          title: content.title,
          description: content.description,
          canonical,
          // The shell's default card (the same file the English page uses); passing it makes the alt text the title.
          ogImage: `${ORIGIN}/og/site.png`,
        });
        const alternates = h.states
          ? LOCALE_CODES.filter(l => l !== locale && servedLocales(h.states).includes(l) && h.states[l] === 'live' && h.files[l]?.paths[page])
          : [];
        // og:locale, and the other live languages as og:locale:alternate
        const ogTags = [`<meta property="og:locale" content="${data.ogLocale}" />`]
          .concat(state === 'live' ? ['en_US', ...alternates.map(l => h.files[l].ogLocale)].map(v => `<meta property="og:locale:alternate" content="${v}" />`) : []);
        html = html.replace(/<meta property="og:locale" content="[^"]*" \/>/, () => ogTags.join('\n    '));
        if (state === 'draft') {
          // Nobody has read the translation yet: it is there to be checked, not to be found.
          html = html.replace(/<meta name="robots" content="[^"]*" \/>/, () => '<meta name="robots" content="noindex,follow" />');
        }
        const set = hreflangSet(page, h.states, h.files);
        const marker = `<meta name="sb-locales" content="${servedLocales(h.states).filter(l => h.files[l]?.paths[page]).join(' ')}">`;
        // The home page's hero screenshot is the largest thing above the fold, but React only creates its <img> after the
        // JavaScript has run: preloading it from the HTML starts the download in parallel (srcset/sizes are the <img>'s own,
        // one constant in shared/heroShot.js).
        const heroPreload = page === 'home' ? [heroShotPreloadTag()] : [];
        const head = [
          ...heroPreload,
          ...(state === 'live' && set.length ? [hreflangLinkTags(set)] : []),
          marker,
          ...schemaNodes(page, data, content, canonical, h.k).map(obj => h.schemaTag(obj)),
        ].join('\n    ');
        html = html.replace('</head>', () => `    ${head}\n  </head>`);
        html = h.injectSsrArticle(html, content.article);
        html = h.noscriptNav(html, data);
        if (state === 'draft') res.set('X-Robots-Tag', 'noindex, follow');
        h.sendHtml(res, html, 200, data.lastmod?.[page] ?? null);
      });
    }
    // Anything else under the prefix is this language's 404 (the English 404 for a language that is off).
    h.app.get(`/${data.prefix}/{*rest}`, (_req, res) => h.sendHtml(res, notFound, 404));
  }
  return { served, notices };
}
