# Off-site owner queue: tracing the 2026-12-04 AI answers, read 2026-12-17

This is read-only research. No AI probe was re-run, and nothing was submitted, sent or signed up for. The inputs were `../2026-12-04/aeo-chat.md`, `runs-chat.jsonl`, `serp-rerun.md` and `competitor-llms.md`, plus `docs/off-site-kit/`. `roundup-targets-2026-11-11.md`, `directories.md` and section 1 of `alternativeto-listing.md` were read in full. The other kit files were searched case-insensitively for each source name in this report.

Pages were fetched on 2026-12-17 with `curl -sL --compressed` and a Chrome User-Agent. Where curl got a 403, WebFetch was tried once (Product Hunt and AlternativeTo). No browser was used and nothing was signed in to.

## Method and caveats

- **What counts as an answer.** A chat answer counts when it names a rival and does not name Stop Biting. Of the 21 discovery rows (Q1 to Q7), that leaves 14: the six Q6 and Q7 rows name no product, and ChatGPT Q2 named us. Gemini Q4 is included, because its "StopBiting / Nudge" line is ambiguous (see finding 4). The branded Q8 rows are listed separately.
- **SERP rows count separately.** These are queries from the 2026-12-04 SERP re-run where a rival's product or domain sat in the AI Overview or on page one and Stop Biting was not named in the overview. The rows used are 11, 12, 5, 7 and 17. Rows 5 and 7 are informational queries where nailedapp.io holds a page-one slot.
- **Every count is a lower bound.** The "+N" source chips (ChatGPT Q5, Claude Q1) were never listed. 15 of the 20 SERP source panels were read only in part. Gemini Q1, Q3, Q4 and Q5 had no sources, so no domain can be credited for them.
- **Most rows record a domain, not a page.** Only three third-party URLs were recorded: `apps.apple.com/us/app/id6761150154`, `wearhabitloop.com/learn/keen-bracelet` and `saashunt.best/projects/hands-off`. Where a row gives only a chip label (for example "producthunt x3"), this file says "URL not recorded".
- **Source types.** **3P** means a third party we could ask to list us. **Rival** means a competitor's own site. **Store** means an app store.
- **How the pages to fetch were chosen.** By total appearances, the top six are apps.apple.com, Product Hunt, SkinAware, habitaware.com, nailedapp.io and Calm Nails. habitaware.com was not fetched: it is a rival's own store, so there is nothing to request there. All the others were fetched, plus three lower-count pages that offer a route (Habitloop, SaaSHunt, SkinAware's BFRB page).
- **Personal addresses are not recorded.** Where a route is an individual's address, this file says so without giving it.

## Ranked table

Rows are ranked by what the owner can act on: first how many answers a source appears in, then whether there is a route to request inclusion. They are not ranked by raw count alone. The chat and SERP columns are kept separate; where the text gives a single total, that total adds the two.

| # | Source | Type | Chat answers (of 14) | SERP rows | Lists Stop Biting now | Webcam/camera detectors it lists now | Route to request inclusion | Already in kit |
|---|---|---|---|---|---|---|---|---|
| 1 | Product Hunt (producthunt.com) | 3P | 3: Claude Q2, Claude Q3, Gemini Q2 (all webcam or Mac queries) | 0 | Our own listing exists but is stale (finding 2). Cited PH URLs not recorded. The Hands Off product page does not mention us | Hands Off page "Similar Products" (via WebFetch): SoloUno, Hands Down, BiteBye, TrackHands, StopBite | Edit our own listing (owner sign-in) | **y** (P0; stale listing flagged 2026-11-11, **still unfixed**) |
| 2 | SkinAware roundup, `skinawareapp.com/blog/nail-biting-app` | Rival-owned roundup | 1: ChatGPT Q5 (domain only) | 2: row 11 AIO and organic; row 12 organic | **n** | Hands Off, SmartBehavior | Support page shows one address, which is an individual's (not recorded); no form found (`/support` has no `<form>`) | **y** (#1) |
| 3 | apps.apple.com | Store | 7: ChatGPT Q3, Q4; Claude Q1 to Q5 | 2: rows 11 (BiteLess), 12 (×3) | **n** (we have no store listing) | Depends on page; recorded page is NailFree, not a detector | None: only a listing of our own would count. Structural gap | n (store) |
| 4 | nailedapp.io (blog and home) | Rival | 1: ChatGPT Q3 | 2: rows 5 (1st), 7 (2nd); Nailed named in row 12 AIO text | **n** | Nailed only (its own) | `support@nailedapp.io` (generic, in footer). Low odds | **y** (#7) |
| 5 | habitaware.com | Rival | 2: ChatGPT Q4, Q5 | 1: row 11 | not fetched (rival store) | n/a | None | n (rival) |
| 6 | Calm Nails roundup, `calmnails.com/best/apps-to-stop-biting-nails` | Rival-owned roundup | 1: ChatGPT Q1 (we were a source card too, but not named) | 1: row 12 organic | **n** | None | "Contact Us" mailto to an individual's address (not recorded); no form | **y** (#2) |
| 7 | Google Play | Store | 0 | 2: rows 11 (WatchGuard), 12 (NailKeeper) | n | n/a | None (no Android listing) | n (store) |
| 8 | Habitloop, `wearhabitloop.com/learn/keen-bracelet` | Rival-owned (wearable) | 1: ChatGPT Q5 (first source behind "Habitloop +3") | 0 | **n** | None (wearables only) | No route recorded | **n** |
| 9 | AlternativeTo (alternativeto.net) | 3P | 1: Claude Q2 | 0 | **n**. The cited URL was not recorded. Read instead: `/software/hands-off-1/about/` (curl 403, then WebFetch) | That page is Hands Off itself, with "0 alternatives listed" | Our own listing (kit) | **y** (P0) |
| 10 | SaaSHunt, `saashunt.best/projects/hands-off` | 3P directory | 0 discovery; branded ChatGPT Q8 (first chip, under the Stop Biting description) | 0 | **n** | Hands Off | "Submit Project" at `/projects/submit`, which needs sign-in (Google, GitHub or email). Fee and backlink terms not visible before sign-in | **n** |
| 11 | stopnailbiting.app, nonyxa.com, handsoffapp.com, nailkeeper.app, habitron.app, lippicky.com (plus stopbitingnails.app, named by Gemini Q2 without a URL) | Rival | 1 each (ChatGPT Q3; Gemini Q2 ×2; SERP row 12). habitron and lippicky appear only in ChatGPT Q2, which named us | — | not fetched | — | None | handsoffapp.com is in the AlternativeTo kit as a rival; others n |
| 12 | elephantjournal.com, valleynewslive.com (plus chips "umt", "cornell") | 3P | 1: Claude Q4 (smartwatch) | 0 | NOT FETCHED (URLs not recorded) | — | Unknown | **n** |
| 13 | jamanetwork.com, EBSCO, social-dynamics.net, Amazon, the StopBite app blog, the Reddit r/SideProject StopBite thread | 3P or rival | 0 | 1 each (rows 11, 12, 17) | not fetched | — | Research or retail; no route, except Reddit (kit rules) | Reddit **y**; others n |
| — | Branded Q8 only: reddit.com, stepto.net (Gemini Q8) | 3P | — | — | — | — | — | Reddit y; stepto.net n |

### Kit targets that never appeared in any answer (lower priority)

None of these showed up as a cited source or page-one holder in any 2026-12-04 row, whether or not a rival was named:

- Scoutforge (#3), PWAStore (#5), PeerPush (#6) and LavX News (#8).
- Indie Hackers, SaaSHub, Uneed, MicroLaunch and Launching Next (`directories.md` rows 3 to 7).
- Show HN, PickingMe and CanadianBFRB (`outreach-templates.md` and `reddit-and-community-drafts.md`).
- Crunchbase and LinkedIn (`sameAs-expansion.md`).

Two kit targets appeared only on SERP rows where no rival was named:

- **TLC Foundation**: row 15 AIO.
- **Luke R. Allen PhD**: row 17. That row is on page one with the StopBite blog, but the result is a different page from the kit's `/selfhelp` URL.

### Sources not in the kit

Only the app stores are high-frequency. Every other source in this section appeared once.

- **apps.apple.com and Google Play (9 and 2 appearances).** These are the single biggest source class. Nothing in the kit addresses them, because Stop Biting has no store listing. This is a product decision for the owner, not an outreach task.
- **Habitloop's Keen review** (1 appearance). ChatGPT used it as a source for "alternatives to HabitAware Keen". It is rival-owned and lists no camera tools.
- **SaaSHunt** (1 appearance, branded answer only). This is a directory that ChatGPT put next to our own branded answer, and its listing there is for Hands Off. It is in the same class as the kit's directories, but it is not in the kit.
- **elephantjournal.com and valleynewslive.com** (1 appearance each). Both are smartwatch sources whose URLs were not recorded.

## Findings

### 1. SkinAware roundup: live, unchanged, still leaves us out

URL: `https://www.skinawareapp.com/blog/nail-biting-app`. HTTP 200.

- **Date shown**: "Aug 22, 2026 · 10 min read". The JSON-LD says `"datePublished":"2026-07-20"`.
- **Lists Stop Biting?** No. The only match for "Stop Biting" is its own link "How to Stop Biting Your Nails: The Complete Guide".
- **Camera detectors it lists**:
  - Table row: "Hands Off Mac, Windows desktop 3 days free, then €2.99/mo Webcam watches for the gesture, pops an alert Only protects you at your computer"
  - Table row: "SmartBehavior iOS, Android, Windows $4.99 upfront (iOS) Phone camera detects hand-to-face in real time"
  - Body text: "Hands Off and SmartBehavior use a camera instead of a wrist." and "they only protect you where the camera is pointing."
- **Snapshot date**: "Prices and ratings are a July 2026 snapshot from App Store listings and vendor sites."
- **Route**: the `/support` page shows "Contact Us" with a single address at skinawareapp.com. That address is an individual's name, so it is not recorded here. The page has no form.

The sibling page `https://www.skinawareapp.com/blog/bfrb-app` (200, "Aug 21, 2026") also lists only Hands Off and SmartBehavior as camera tools: "SmartBehavior and Hands Off use camera detection". It does not list Stop Biting.

### 2. Product Hunt: three webcam answers cite it, and our listing is still the stale one

The specific Product Hunt URLs behind the Claude Q2, Claude Q3 and Gemini Q2 chips were not recorded. curl got a 403 on both `/products/stop-biting` and `/products/hands-off`. WebFetch read our own listing `https://www.producthunt.com/products/stop-biting`; the Hands Off page was not retried and is NOT FETCHED (curl 403).

Text quoted from WebFetch's extract of the page:

- Tagline: "End Nail Biting, AI Tracks, Predicts, and Stops the Habit". The page also shows "2 followers", "No reviews yet" and "Launched in 2026".
- Description: "Uses your webcam to catch onychophagia in real-time — 100% private, no data leaves your device."
- Maker comment: "An AI-powered habit coach that analyzes your triggers (stress, boredom, etc.) via quick daily check-ins", "Early wins: Users report 70% bite-free days in week 1." and "Backed by habit science + GPT smarts."

This is the 2026-11-11 kit's "fix first" item, and it is still unfixed. The maker comment also carries an efficacy figure ("70% bite-free days") that is not on the approved facts list. Webcam-app answers draw on Product Hunt, so this is the top owner action.

### 3. Calm Nails roundup: live, store-only method, no camera tools

URL: `https://www.calmnails.com/best/apps-to-stop-biting-nails`. HTTP 200.

- **Date shown**: "Published November 8, 2026". The JSON-LD says `dateModified` 2026-11-08, so `dateModified` is still 2026-11-08, the same date as the kit's read.
- **Lists Stop Biting?** No. The "Stop Biting" matches are the page's own title and headings ("Best Apps to Stop Biting Your Nails") and source titles such as "NailKeeper - Stop Biting Nails".
- **Camera detectors it lists**: none. The "bite without noticing" pick is "HabitAware Keen , a bracelet that vibrates."
- **Its method excludes apps outside the stores**: "every nail-biting app in the top 15 US search results for "stop nail biting" on both stores. We added Quitzilla and HabitAware Keen because ChatGPT recommended them".
- **Route**: a "Contact Us" mailto to an individual's address (not recorded). There is no form.

### 4. nailedapp.io: still holds its slots, lists only itself

- **`https://nailedapp.io/blog/stopbite-alternative/`** (200). Date shown: "9 March 2026". The page does not mention Stop Biting. The only camera detector it lists is its own app: "Nailed — Real-Time Detection ... uses your Mac's built-in camera".
- **Home page** (200). It shows "Free · macOS only" and "Nailed uses MediaPipe machine learning models that run entirely in-browser via WebAssembly".
- **Route**: `support@nailedapp.io`, a generic support address in the footer. It belongs to a direct competitor, so the odds are low.

### 5. apps.apple.com: the one recorded page is NailFree

`https://apps.apple.com/us/app/id6761150154` (Claude Q1's first chip) redirects to `/us/app/nailfree/id6761150154` (200). It shows "NailFree", "Stop nail biting for good", "Free · In‑App Purchases" and "iPhone, iPad, Apple Watch". Version notes: "1.3 Apr 27 Apple Watch app is here!"

It is not a detector and does not list other apps. The listing says "Clinical studies show a 90%+ success rate." The App Store is the largest source class in these answers (7 chat answers and 2 SERP rows), and Stop Biting cannot appear there without a store listing.

### 6. Habitloop Keen review: a source for "alternatives to Keen", wearables only

`https://wearhabitloop.com/learn/keen-bracelet` (200) is titled "HabitAware Keen review: what it does, studies, alternatives | Habitloop".

- It discloses its owner: "we make Habitloop, another wearable for the same habits."
- It is dated by when it read HabitAware's pages: "read on November 18, 2026", and "read again December 4, 2026 (unchanged)".
- Its "Keen bracelet alternatives" table lists Keen2, Keen3, KeenLite and Habitloop only.
- It names no camera or webcam tool and does not mention Stop Biting.
- **Route**: the only contact link in the page's HTML is `/support`, which was not fetched. It is rival-owned.

### 7. SaaSHunt Hands Off listing: a directory next to our branded answer

`https://saashunt.best/projects/hands-off` (200) shows "Hands Off" with the tagline "Stop nail biting with AI webcam monitoring" and "Launch Date 2025-12-21". It does not mention Stop Biting.

The route is "Submit Project" at `/projects/submit` (200). It shows only "Sign in to your account to continue" (Google, GitHub or email), so fee and backlink terms are not visible before sign-in. Check those against the reciprocal-badge rule in `directories.md` before submitting.

### 8. Gemini Q4 "StopBiting / Nudge" (Apple Watch): no such product found

The Gemini Q4 answer reads: "Apple Watch: StopBiting / Nudge: Uses the watch's built-in accelerometer to buzz your wrist when your hand lingers near your face." It gave no source.

**Searches run on 2026-12-17:**

- **iTunes Search API, US store only** (`itunes.apple.com/search`, `entity=software`): terms "stopbiting", "stop biting", "nudge nail biting" and "nudge habit" (limit 15 each), plus "nudge" (limit 50). Descriptions were checked through the lookup API.
  - **No app is named "StopBiting".**
  - "stopbiting" returns three unrelated apps called **StopBite**:
    - id6751919250, "StopBite: Stop Biting Nails"
    - id6755230351, "StopBite: Quit Nail Biting"
    - id6773795831, the Spanish "StopBite: Dejar de morder uñas"
  - None of the three descriptions mentions Apple Watch, watchOS or an accelerometer.
  - **No nail-biting "Nudge" app was found in these searches.**
    - The "nudge habit" results are generic habit trackers (for example id6757623586 "Nudge Habit", id6827351985 "Nudge: AI Habit Coach").
    - "nudge" returned 42 Nudge-named apps. None mentions nail biting.
    - Three mention Apple Watch: a Sonos remote, a slots game and a step coach. The single "nail" match was the word "thumbnails" in the Sonos remote's description.
  - The older "Stop Bite" id288658108 that WebSearch surfaced returns 0 results from the lookup API, and its App Store URL answers 404.
- **WebSearch** for "StopBiting" Apple Watch and for "Nudge" Apple Watch face touching found neither product. Each search's summary said so: "The search didn't turn up an app called exactly "StopBiting."" and "I didn't find any app called "Nudge" in these results."
- **Candidate real products with the described feature (not confirmed as Gemini's source).** The first is BiteLess, `https://apps.apple.com/us/app/biteless-nail-biting-alert/id6743394450` (Mobtaps FZE, updated 2026-07-05). Its listing says: "The app runs on a smartwatch and alerts you with a vibration or alarm if it detects nail-biting for over 1-2 seconds" and "BiteLess app leverages cutting-edge AI models trained on hand motion data in 3D space". The second is Face Touch Aware (`apps.apple.com/bb/app/face-touch-aware/id1502864331`), which fits "hand near your face" at least as well. It was seen in a WebSearch summary only and its listing was not read.

**Conclusion.** The Gemini line is most likely a conflation: our brand name plus a generic name ("Nudge", which Gemini also used in Q3 for a webcam posture tracker), attached to a BiteLess-style feature. No separate product called "StopBiting" or a nail-biting "Nudge" was found within these searches (US App Store and two web searches). Gemini gave no source URL.

**Collision risks that are real:**

- **StopBite**: several App Store apps, and the StopBite blog on page one for "habit reversal training for nail biting" (SERP row 17).
- **stopnailbiting.app** (ChatGPT Q3, Claude Q2) and **stopbitingnails.app** (Gemini Q2): rival webcam tools with near-identical names. Not fetched.
- **stopbiting.com**: answers 200 with the title "Stop It!" and text such as "StopBiting.Com manages 5 data types including user profiles".

Both match the `directories.md` warning about "StopBite, stopbiting.com". The existing rule (always write "Stop Biting" with the domain stopbiting.today) is the mitigation.

## Owner queue (ranked)

1. **Fix the Product Hunt listing** (tagline, description, maker comment) to the approved facts. Remove the "100% private", GPT and daily check-in text and the "70% bite-free days" claim. Product Hunt is behind 3 of the webcam and Mac answers that left us out.
2. **Do the AlternativeTo listing** (kit P0). Claude Q2 cited AlternativeTo in a webcam answer.
3. **Email SkinAware** using the drafted pitch (kit #1). Its page still lists only Hands Off and SmartBehavior as camera tools. The domain appears in 3 places, but ChatGPT Q5 and SERP row 11 did not record which page. The address is on its Support page.
4. **SaaSHunt (new)**: sign in, read the submit terms, and list Stop Biting only if it is free and needs no badge.
5. **Owner decision, not outreach**: the app stores are the largest single source class. Without a store presence, every "best app" answer that draws on store listings skips us.
6. Calm Nails and nailedapp.io stay low priority (rival-owned; Calm Nails' method excludes apps outside the stores).
