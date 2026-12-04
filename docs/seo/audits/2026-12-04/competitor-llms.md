# Competitor llms.txt claim map, 2026-12-04

Read-only. Method: `curl -sL --compressed` with a Chrome User-Agent, `https://<domain>/llms.txt` and `/llms-full.txt`, recording HTTP status, Content-Type and the first bytes. A file counts as REAL only if it is text/plain or markdown and its first line starts with `#`. An HTML page answered with 200 is a SOFT_404 and is not read as a file.

Roundup domains: the two 2026 roundups are recorded in `docs/off-site-kit/roundup-targets-2026-11-11.md` (rows 1 and 2): SkinAware (`www.skinawareapp.com/blog/nail-biting-app`) and Calm Nails (`www.calmnails.com/best/apps-to-stop-biting-nails`). A web search on 2026-12-04 returned only store listings, so the domains come from that file.

Our side was compared with the live `https://stopbiting.today/llms.txt` (fetched 2026-12-04). The live file has the Lifetime $99 lines and the repo's `public/llms.txt` does not, because `server/marketing/lifetimeCopy.js` adds them when the file is served (asserted in `scripts/lifetimeCopy.test.mjs`). The refund and phone checks below were run on both copies, with the same result.

## Classification

| Domain | /llms.txt | /llms-full.txt | Notes |
|---|---|---|---|
| nailedapp.io | 404 (text/html) | 404 (text/html) | Real 404 status. HTML body not read. |
| nailkeeper.app | 404 (text/html) | 404 (text/html) | WordPress 404 page. |
| habitaware.com | **REAL** (200, text/markdown, `# Agent Instructions — HabitAware`) | **REAL** (same content) | Shopify-generated. The two files differ by one word ("llms.txt" vs "llms-full.txt"). |
| pavlok.com | **REAL** (200, text/markdown, `# Agent Instructions — Pavlok Store`) | **REAL** (same content) | Shopify-generated. Same template as HabitAware. |
| nailguard.pro | UNRESOLVABLE (DNS: "Could not resolve host: nailguard.pro"; not a block, there is no server to answer) | UNRESOLVABLE | `www.nailguard.pro` doesn't resolve either. The live site our pages cite is `try.nailguard.pro`, see the next row. |
| try.nailguard.pro | 404 (text/plain, body "Not found") | 404 (same) | |
| www.skinawareapp.com | **REAL** (200, text/plain, `# SkinAware`) | 404 (text/html) | `skinawareapp.com` redirects to www. |
| skinaware.app | Not an llms.txt: 200 text/plain, but the first line is `User-agent: *` (robots.txt content, plus `Disallow-Training: /`) | not fetched | Fails the `#` test, so it is not a REAL file. Not investigated further. |
| www.calmnails.com | 404 (text/plain, Vercel "NOT_FOUND") | 404 (same) | `calmnails.com` redirects to www. |

## Claims in the REAL files

### habitaware.com and pavlok.com (identical Shopify template)

Neither file contains a product claim. There is no price, platform, efficacy figure, "best" or "only" claim, or comparison. What they give an AI agent:
- A live commerce endpoint: "`GET https://habitaware.com/.well-known/ucp` returns its UCP profile", with an MCP endpoint at `/api/ucp/mcp` (Pavlok has the same at `pavlok.com`). An agent that uses it gets current prices and stock from the store instead of from a page.
- Store policy links. HabitAware: "**Refund policy**: https://habitaware.com/policies/refund-policy" and terms. Pavlok: privacy, terms, "**Refund policy**: https://pavlok.com/policies/refund-policy" and shipping.
- Pointers to `/sitemap.xml`, `/products/{handle}` and `/collections/all`.

So both files are store-agent plumbing that Shopify adds automatically. They aren't a marketing channel. The claims an AI repeats about Pavlok and HabitAware come from their HTML pages: Pavlok's "6 month money back guarantee", HabitAware's "90% show improvement with Keen2" and "50,000+ Users Trust HabitAware", and their product prices.

### www.skinawareapp.com/llms.txt

SkinAware makes a competing BFRB tracking app. The file is a curated index with a one-line summary per link.

| Kind | Exact line fed to AI |
|---|---|
| What it is / audience | "SkinAware is an app for people who pick their skin, pull their hair or bite their nails. Track urges, identify triggers, and build healthier habits. A compassionate app for skin picking, hair pulling, and nail biting." |
| Price + platforms (in the summary blockquote) | "Free to download for iPhone and Android." |
| Store links | App Store `id6754027225`, Google Play `com.aurelius5.SkinAware`, and a `/app` link that "opens the right store" |
| Directories | "BFRB therapists ... by state and country"; "Support groups" |
| Comparison (nail biting) | "Best Apps to Stop Nail Biting (2026 Comparison): Nail biting apps split into three types, and the store headers hide what they really cost. A side-by-side of the 2026 options, ours included." |
| Comparison (BFRB) | "Best BFRB Apps ... what each really costs, and the best-evidenced option that costs nothing." |
| Comparison (hair pulling, price attack) | "Two of the best-known hair pulling apps show a Free badge and cost $60–90 a week or $169 up front." ($169 matches the Keen2 bracelet price.) |
| Evidence numbers | NAC: "47% improved versus 19% on placebo"; "About 8.8% of people pull their hair, but 1.1% have trichotillomania"; "Only two randomized trials have tested an SSRI against placebo for skin picking"; onychophagia has "one treatment with 40 years of trial data behind it"; "About half of people who pick are also depressed"; "about 15% of adults who pull also have [ADHD]" |
| "Best/only" | "best-evidenced treatment for trichotillomania" (about HRT, not the app). There is no "best app" or "only app" claim about itself. |
| Names Stop Biting? | **No.** The linked nail-biting roundup (fetched 2026-12-04, dated Aug 22, 2026, "Prices and ratings are a July 2026 snapshot") names Hands Off ("Mac, Windows desktop 3 days free, then €2.99/mo ... Webcam watches for the gesture"), SmartBehavior ("$4.99 upfront (iOS)"), Keen2 and NailKeeper, but not Stop Biting. |

## Our live llms.txt against these files

We already give AI a quotable line for: what it does (webcam, on-device AI, alarm); platforms ("any modern browser with a webcam, as a no-install PWA, on Mac or Windows"); every price, including "Lifetime: $99.00, paid once"; "Free trial: 3 days, no credit card required"; "Igor Gazivoda, a software developer, not a clinician"; and a link to every comparison page, including `/blog/best-apps-to-stop-nail-biting` and `/compare/ai-detection-apps`. Our file is more detailed than any competitor's.

## Gaps: buyer questions where a competitor gives AI a quotable line and we give none

Ranked by how often a buyer is likely to ask. Every suggested fix uses only the approved facts (webcam and on-device AI alarm when the hand reaches the mouth; Mac, Windows and browser; $2.99/month, $29/year, $99 once Lifetime; free trial, no card; made by a developer, not a clinician) or links to a page that already exists.

1. **No refund or policy link.** Pavlok's and HabitAware's files both list "Refund policy: …/policies/refund-policy". Pavlok's nail-biting page adds "6 month money back guarantee" and HabitAware advertises 90 days. "Can I get my money back?" is a standard buyer question. Our llms.txt, live and repo copies alike, contains neither "refund" nor "terms". It says only "a monthly or yearly plan can be cancelled at any time; the Lifetime plan is one payment". We have a refund page (`src/pages/RefundPage.tsx`; `https://stopbiting.today/refund-policy` answers 200, while `/refunds` answers 404) and a terms page (`src/pages/TermsPage.tsx`). Fix: link both under Pricing. Don't paraphrase refund terms into the file without the owner's sign-off.
2. **No direct answer to "is there an iPhone or Android app?"** SkinAware answers it in its summary block ("Free to download for iPhone and Android", with store links). Ours answers it only indirectly: "Competing apps … run on phones", the platforms line, and a phone-companion link far down the live file ("Log nail biting from your phone in two taps"). The approved facts support "detection runs on Mac, Windows and in a browser" next to the platforms line. Any wording about what the phone companion does or doesn't do is beyond the approved list and needs the owner.
3. **Price and trial are missing from the summary blockquote.** This is a placement gap: price and trial are already in the file, under "Pricing:". SkinAware puts its price and platforms in the `>` summary. Ours (`> An app that uses on-device AI ... on a Mac or Windows computer with a webcam.`) has platforms but no price or trial, so a reader of the summary alone, a human or a tool, sees no price. Fix with approved facts: add "$2.99/month, $29/year or $99 once (Lifetime), after a free trial with no card" to the blockquote. The Lifetime part must follow the same mechanism as the Pricing block (`server/marketing/lifetimeCopy.js`).

Not gaps we can or should close:
- **Efficacy numbers** (SkinAware's NAC and prevalence figures; HabitAware's "90% show improvement"). Our file already carries sourced HRT and prevalence figures, and the approved list has no efficacy claim about Stop Biting, so none should be added.
- **Live commerce endpoint (Shopify UCP).** This is a Shopify platform feature, not a claim. Our pricing lines already give exact prices.
- **"Ours included" roundup.** We already link our best-apps post and `/compare/ai-detection-apps`, both disclosed as ours.

Observation: SkinAware's roundup, which AI tools can reach through its llms.txt, names two webcam/camera detectors (Hands Off, SmartBehavior) and leaves out Stop Biting. That is an off-site roundup inclusion issue, already tracked in `docs/off-site-kit/roundup-targets-2026-11-11.md`. It is not an llms.txt problem.
