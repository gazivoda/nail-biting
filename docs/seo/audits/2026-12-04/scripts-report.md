# /seo and /geo bundled scripts against the live site, 2026-12-04 (read-only)

Production serves b4ca2ce. Every script ran from the scratchpad
(`/private/tmp/claude-501/s/927449226625/scratchpad`). Raw outputs are there under `seo/`, `geo/`, `raw/`, `text/`, `curl/` and `cmp/`;
they are not copied into the repo. No repo file was edited other than this one. The browser was not used. Nothing was installed.

Context read first: `tasks/seo-geo-2026-10-30.md` (series 6 and 7) and `docs/seo/audits/2026-11-09/geo-citability.md`. Items listed there as known
or decided are not repeated as findings. Those are FAQPage, ClaudeBot with `ai-train=no`, Google-Extended, the clinician reviewer, the www TLS error, frozen titles,
and Pavlok's dated October prices (re-check due in December).

## 1. What ran

`S="$HOME/.claude/skills/seo/scripts/claude-seo"`. Pages: `/`, `/pricing`, `/blog/nail-biting-cancer`, `/blog/best-apps-to-stop-nail-biting`,
`/blog/how-to-stop-nail-biting`, `/blog/nail-biting-finger-tape`, `/blog/swallowing-nail-polish-biting`, `/blog/pinworm-nail-biting`,
`/compare/stop-biting-vs-habitaware`, `/compare/ai-detection-apps`.

| Script | Exact command | Result |
|---|---|---|
| doctor | `"$S" doctor --json` | ready, plugin 2.3.1, Python 3.13, browser_ready |
| sitemap_discovery | `"$S" run sitemap_discovery.py https://stopbiting.today --json` | robots.txt declares `/sitemap.xml`: 200, valid urlset, no warnings. Common-path probes 404 (expected). |
| fetch_page | `"$S" run fetch_page.py https://stopbiting.today<path> -o raw/<name>.html` (x10) | all 200 |
| parse_html | `"$S" run parse_html.py raw/<name>.html --url https://stopbiting.today<path> --json` (x10) | table in section 2 |
| content_quality | `"$S" run content_quality.py text/<name>.txt --json --threshold 0` (x10) | table in section 2. Input is **my own extraction** of `<article id="ssr-page-content">` from the raw HTML (stdlib `html.parser`, `scratchpad/extract.py`), because the script does not strip HTML. |
| preload_check | `"$S" run preload_check.py https://stopbiting.today<path> --json` for `/`, `/pricing`, `/blog/nail-biting-cancer`, `/compare/ai-detection-apps` (4 pages) | 50/100 on all 4 |
| parasite_risk | `"$S" run parasite_risk.py --json <the 10 URLs>` | overall `low`. 0 third-party, commerce or affiliate hits in every section. |
| agent_ux_check | `"$S" run agent_ux_check.py <url> --json` for `/` and `/blog/nail-biting-cancer` (2 pages; the script's own headless Playwright, not Chrome) | 100/100 on both. No issues, 0 unnamed interactive nodes. |
| google_auth | `"$S" run google_auth.py --check --json` | tier -1: no credentials. PSI, CrUX, CrUX History, GSC, Indexing and GA4 all unavailable. |
| backlinks_auth | `"$S" run backlinks_auth.py --check --json` | tier 0: Common Crawl and the verify crawler only. Moz, Bing Webmaster and Keywords Everywhere have no key. |

GEO scripts. **Deviation from the brief:** `python3 -I <script>` with the system Python fails with
`ERROR: Required packages not installed. Run: pip install -r requirements.txt` because `bs4` is missing. The skill ships its own prebuilt venv, which is also
the scripts' shebang interpreter. I ran them with that interpreter, still isolated, and installed nothing:
`PY="$HOME/.claude/skills/geo/.venv/bin/python3"; G="$HOME/.claude/skills/geo/scripts"`, working directory `scratchpad/geo`.

| Script | Exact command | Result |
|---|---|---|
| citability_scorer | `$PY -I $G/citability_scorer.py https://stopbiting.today<path>` (the 6 blog and 2 compare pages) | table in section 2 |
| llmstxt_generator | `$PY -I $G/llmstxt_generator.py https://stopbiting.today validate` (validate only; `public/llms.txt` untouched) | exists, format_valid. Title, description, sections and links all true. 220 links, `issues: []`, `suggestions: []`. `/llms-full.txt` exists. |
| brand_scanner | `$PY -I $G/brand_scanner.py "Stop Biting" stopbiting.today` | Queries only the Wikipedia and Wikidata APIs: no page, no entry. The YouTube, Reddit, LinkedIn and review-site fields are hard-coded `false` with search URLs. They were **not measured** (see section 4). |
| fetch_page (geo) | `$PY -I $G/fetch_page.py https://stopbiting.today robots` and `... /blog/pinworm-nail-biting page` | robots: section 4. page: 200, `has_ssr_content: true`, HSTS and CSP present. |

curl checks:

- `curl -sS -D - https://stopbiting.today/robots.txt`
- `curl -sS -D curl/llms.txt.h https://stopbiting.today/llms.txt` (and llms-full.txt)
- `curl -sS -A "<UA>" -o <file> -w '%{http_code}' https://stopbiting.today<path>` for GPTBot/1.2, ClaudeBot/1.0, PerplexityBot/1.0, OAI-SearchBot/1.0 and a Chrome UA. Paths: `/blog/nail-biting-cancer`, `/compare/ai-detection-apps`, `/pricing`.
- `curl` of all 12 sitemap `/compare/*` URLs for the date check in section 3.

## 2. Not run, or not applicable

| Script | Why |
|---|---|
| pagespeed_check (mobile, home and cancer post) | **not run:** keyless PSI returned `PSI rate limit exceeded (240 QPM / 25,000 QPD)` on 3 attempts (`--strategy mobile --json`, then `--psi-only`). No Google API key is configured, so CrUX was skipped too. |
| consistency_check | **not applicable:** it audits the claude-seo plugin's own repository (dead references, routing tables, lock file). It reported `files_checked: 0, status PASS`, which says nothing about the site. |
| Any GSC, GA4, Indexing, CrUX, Moz, Bing, DataForSEO, Keywords Everywhere script | **not run:** no credentials (google_auth tier -1; backlinks_auth tier 0) |

## 3. Scores per page

parse_html: all 10 pages have 1 h1, a self-referencing canonical, `index, follow, max-image-preview:large, max-snippet:-1`, and og:image equal to
twitter:image (each og:image returned 200 `image/png` by curl). Title lengths are 47 to 60 characters and description lengths 139 to 160.

| Page | parse words | JSON-LD types (beyond WebSite, Organization, SoftwareApplication) | content_quality (overall / filler / AI-pattern) | citability avg (all blocks) | citability avg, content blocks only* | A/B/C/D/F |
|---|---|---|---|---|---|---|
| / | 1640 | FAQPage, MedicalCondition, WebPage, BreadcrumbList | 80 / 0 / 0 | n/a | n/a | n/a |
| /pricing | 439 | WebPage, FAQPage, BreadcrumbList | 81 / 0 / 0 | n/a | n/a | n/a |
| /blog/nail-biting-cancer | 1522 | BlogPosting, BreadcrumbList | 93 / 0 / 0 | 49.8 | 58.9 | 0/3/3/2/3 |
| /blog/best-apps-to-stop-nail-biting | 3062 | BlogPosting, BreadcrumbList, FAQPage | 92 / 9 / 0 | 48.1 | 52.2 | 0/1/9/3/2 |
| /blog/how-to-stop-nail-biting | 2403 | BlogPosting, BreadcrumbList, FAQPage, MedicalCondition | 87 / 0 / 0 | 50.5 | 56.4 | 0/3/8/2/2 |
| /blog/nail-biting-finger-tape | 920 | BlogPosting, BreadcrumbList | 87 / 0 / 0 | 48.1 | 50.5 | 0/0/2/3/2 |
| /blog/swallowing-nail-polish-biting | 1600 | BlogPosting, BreadcrumbList | 98 / 0 / 0 | 52.1 | 59.0 | 0/1/5/3/1 |
| /blog/pinworm-nail-biting | 1139 | BlogPosting, BreadcrumbList, MedicalCondition | 98 / 0 / 0 | 44.9 | 54.5 | 0/0/4/2/3 |
| /compare/stop-biting-vs-habitaware | 1347 | Article, BreadcrumbList, FAQPage | 93 / 0 / 0 | 55.3 | 57.0 | 0/2/7/3/0 |
| /compare/ai-detection-apps | 1707 | Article, BreadcrumbList, ItemList, FAQPage | 90 / 0 / 0 | 50.0 | 51.3 | 0/2/7/4/3 |

*"Content blocks only" drops the blocks that are navigation or header: "Where to go next", "Related articles", "Related reading", and the h1 block, which is the
category line, byline and lede. The scorer graded those as its lowest blocks.

preload_check (4 pages): 50/100 each. No speculation rules, no `no-store`, no unload or beforeunload listeners, 2 or 3 preload hints. Home has
`fetchpriority="high"` on its image preload. agent_ux_check (2 pages): 100/100.

Crawler fetch (curl): every agent got 200 with **byte-identical** HTML per page. MD5 per page:

| Page | MD5 | Bytes |
|---|---|---|
| cancer | 68d9ee60… | 35422 |
| ai-detection-apps | 02a42d45… | 38247 |
| pricing | 84399180… | 27943 |

Each has a self-referencing canonical. The main text is in the raw HTML for every bot:

- cancer: the lead "We could not find a study showing that it does" (1 hit)
- pricing: "$99" (9 hits)
- ai-detection-apps: its h1

robots.txt is 200 `text/plain`. Seven named allow groups carry the `Content-Signal` line. Bytespider, cohere-ai and Google-Extended are blocked, with one Sitemap line.
llms.txt and llms-full.txt are both 200 `text/plain; charset=utf-8`:

| File | Bytes | First line |
|---|---|---|
| llms.txt | 65,169 | `# Stop Biting` |
| llms-full.txt | 1,401,328 | `# Stop Biting — full content for AI assistants` |

## 4. Verified defects

### D1 (low). Compare pages say "every answer rests on the same <date> check" above answers that cite a later check

No script flagged this. I found it while checking the scripts' claims against the curl text. The 2026-11-11 and 2026-11-17 corrections updated answers, table rows
and verification sections. They did not update the sentences that date the whole section or FAQ, so 4 live pages now contradict themselves. The FAQPage JSON-LD carries
only the questions and answers, so the schema is not affected. The visible copy is. These pages exist to be quoted by AI engines, and they promise "we date it here so you can judge how current it is".
Source of every sentence: `src/data/comparePages.ts`. I grepped `src`, `server.js`, `shared`, `scripts` and `public`: no other file holds them, and no test pins them.

| Page | Stale dating sentence (repo line) | Later-dated content on the same page (repo line) |
|---|---|---|
| /compare/ai-detection-apps | FAQ lead: "Every answer below rests on the same 10 September 2026 check…" (1014). Section 1: "All details below were re-verified … on 10 September 2026." (979) | FAQ answer "Nailed is free … (checked on 11 November 2026)" (1016). The table's SmartBehavior "$4.99" is from 17 Nov. The intro (975) and verification section (1022) already state both later dates. |
| /compare/stop-biting-vs-smartbehavior | FAQ lead: "Every answer below rests on the same 10 September 2026 check of smart-behavior.com…" (951). Section 1: "Details re-verified … on 10 September 2026." (920) | FAQ answer "Its US App Store listing showed $4.99 when we checked on 17 November 2026" (954) |
| /compare/stop-biting-vs-habitaware | FAQ lead: "Every answer below uses the same 5 October 2026 check of habitaware.com as the rest of this page." (1376) | FAQ answer "On 17 November 2026 HabitAware's US store listed the Keen2 bracelet at $169" (1381). The price section (1373) and verification section (1389) cite 17 Nov too. |
| /compare/habit-tracking-apps | "Streaks details in the table were verified against streaksapp.com on 10 September 2026." (108). FAQ lead: "…from the same 10 September 2026 vendor check." (134) | The table rows and an FAQ answer were rewritten on 17 Nov ("daylight and mindful minutes", "Miss a day and your streak goes back to zero"). The verification section says "re-checked against streaks.app (formerly streaksapp.com) on 17 November 2026". `curl https://streaksapp.com/` returns 301 to `https://streaks.app/`. |

Evidence (curl, 2026-12-04; Python regex over the raw HTML):

```
/compare/ai-detection-apps
  Every answer below rests on the same 10 September 2026 check of the four vendors’ own websites and app store listings.
  Nailed is free on its own site and on its Mac App Store listing, which shows no in-app purchases (checked on 11 November 2026). ...
/compare/stop-biting-vs-smartbehavior
  Every answer below rests on the same 10 September 2026 check of smart-behavior.com and its App Store listing.
  Its US App Store listing showed $4.99 when we checked on 17 November 2026 (it showed $0.99 in September) ...
/compare/stop-biting-vs-habitaware
  Every answer below uses the same 5 October 2026 check of habitaware.com as the rest of this page.
  Stop Biting’s price is published: $2.99/month, $29/year or $99 once. On 17 November 2026 HabitAware’s US store listed the Keen2 bracelet at $169 ...
/compare/habit-tracking-apps (extracted text, lines 10, 50, 56, 60)
  Streaks details in the table were verified against streaksapp.com on 10 September 2026.
  Short answers ... drawn from the sections above and from the same 10 September 2026 vendor check.
  ... Streaks lists Apple Health tasks such as steps, daylight and mindful minutes. ...
  Streaks details on this page were re-checked against streaks.app (formerly streaksapp.com) on 17 November 2026 ...
```

I checked the other 8 compare pages the same way. There, the date the lead claims is the only date in the FAQ, or (bitter-polish-alternative) the FAQ makes no claim
about a shared check. Pavlok's FAQ stays consistent with its 8 October lead. Its undated, present-tense October prices ("Its home page shows…") are the known
item due for a December re-check, not new.

Fix shape (for the owner or a writer lane, not done here): reword the 4 FAQ leads and the 3 section-1 sentences so they no longer claim one shared date.
For example, "…the 10 September 2026 check, with later re-checks dated where they apply". Or name the later date, as the ai-detection-apps intro already does. The
nearest test file is `src/pages/comparePageLifetime.test.tsx`. A guard could assert that no FAQ answer cites a date other than the one its lead claims.

No other defect survived checking.

## 5. Script findings rejected after checking

| Finding | Script | Why rejected (evidence) |
|---|---|---|
| "Mark the LCP hero image with fetchpriority=high" on `/` | preload_check | Already done. The raw HTML has `<link rel="preload" as="image" href="/shots/app-watch-1280.webp" imagesrcset=… fetchpriority="high">`. The script looks for an `<img>` to match the preload, and the SSR HTML has none (see the `images=0` row). |
| Same recommendation on `/pricing`, the cancer post and ai-detection-apps | preload_check | These pages have no image: 0 `<img>` and no image preload in the raw HTML, so the LCP element is text. The advice does not apply. |
| "Add `<script type=speculationrules>`" (score 50) | preload_check | Absent: `grep -c speculationrules` is 0 on all 10 pages and no `Speculation-Rules` header. It is an optional Chromium-only optimisation, not a defect. Not raised as one. |
| `images: []` and `noalt=0` on all 10 pages | parse_html | Not a defect. Blog and compare pages are text only. The home hero is preloaded in the head and drawn by the client, the design series 2 settled on (CLS 0). og:image is present and returns 200 on all 10. |
| Citability averages of 45 to 55 ("C" grade) | citability_scorer | Mostly the heuristic: it rewards 134-to-167-word passages, and its 2 or 3 lowest blocks per page are the nav lists and the header block. Without those, the pages score 50.5 to 59.0. The 2026-11-09 audit already covered lead structure, and found that Perplexity cites both a 122-word lead and a 37-word one. No new defect. |
| Header block text "Updated9 November 2026 ByIgor Gazivoda" | citability_scorer (preview) | Extraction artifact (BeautifulSoup `get_text` joins nodes). The raw HTML reads `Updated <time datetime="2026-11-09">9 November 2026</time>`, with the space. |
| Filler phrase "at the end of the day" (filler 9) on best-apps | content_quality | Literal use, not filler: "…or checking your notes at the end of the day." (extracted text, line 31) |
| GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot and PerplexityBot "PARTIALLY_BLOCKED" | geo fetch_page robots | The only Disallow in those groups is `/api/`. Pages, `/posts/*.json` and `/llms*.txt` are allowed. Intended. |
| `anthropic-ai: ALLOWED_BY_DEFAULT` | geo fetch_page robots | Inert token, removed on purpose in series 7 lane B (Anthropic lists ClaudeBot, Claude-User and Claude-SearchBot only). |
| Google-Extended BLOCKED | geo fetch_page robots | Known owner decision |
| No YouTube channel, no Reddit mentions, no LinkedIn page | brand_scanner | Not measured. The script hard-codes these fields to `false` and makes no request; only Wikipedia and Wikidata are queried. The Reddit value contradicts the Search Console Links report (reddit.com, 16 links; `docs/seo/audits/2026-11-06/gsc-data.md`). |
| No Wikipedia page, no Wikidata entry | brand_scanner | True, but expected for a product with 3 referring domains. It is the off-site authority lever already on the owner's list (`docs/off-site-kit`), not a site defect. |
| llms.txt `section_count: 3` | llmstxt_generator | The file has `## Key pages`, `## Blog articles` and nine `###` category headings. The validator reports no issues. |
| Home and pricing content_quality 80/81 (lowest) | content_quality | Lower "information density" on marketing copy. There are no filler or AI-pattern matches, so nothing to fix. |

## 6. Unchanged since 2026-11-09 (checked again, still true)

The 7 user agents get the same bytes, the answer text is in the raw HTML, llms.txt is valid, and FAQPage appears only where the answers are visible.
There is no MedicalWebPage or `reviewedBy`, by design.
