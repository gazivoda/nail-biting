# Search Console read, 2026-12-04 (the ledger read that was due 2026-11-24)

Source: Google Search Console, domain property `stopbiting.today`, read through the owner's signed-in Chrome on
2026-12-04, read only (nothing submitted, validated or requested). Search type: Web. The Performance report's latest
complete day was **2026-12-02** (chart ends 12/2/26; "last update 3.5 hours ago"). Numbers are what the UI showed;
scorecard impressions over 1,000 are rounded by Search Console ("21K"), so page rows are taken from table rows,
which are exact. Nothing is estimated.

**Push date used for the 2026-10-27 ledger rows.** The ledger still says "not yet known". The snippet commit
(d1f2f36) was merged into `main` on 2026-10-27 16:26 +0100 (39aefce); `main` auto-deploys. `git reflog` of
`origin/main` only reaches back to 2026-11-06, so the push time is not recorded locally. **Assumption: pushed
2026-10-27.** The push day is excluded from both windows.

| Ledger row | Push date | After window (28 complete days) | Before window (28 complete days) |
|---|---|---|---|
| pinworm, toenails, acrylics, fingerprints, alternatives | 2026-10-27 (assumed) | 2026-10-28 to 2026-11-24 | 2026-09-29 to 2026-10-26 |
| finger-tape (description, 10-30) | 2026-10-30 (59b56ff, on main same day) | 2026-10-31 to 2026-11-27 | 2026-10-02 to 2026-10-29 |
| swallowing-fingernails (description, 11-09) | 2026-11-09 (01c0d10, pushed 19:09 +0100 per reflog) | **partial**: 2026-11-10 to 2026-12-02 (23 days) | 2026-10-17 to 2026-11-08 (23 days) |

## a) Site totals

| Window | Clicks | Impressions | CTR | Avg position |
|---|---|---|---|---|
| Last 28 days, 2026-11-05 to 2026-12-02 | 130 | 21K (rounded) | 0.6% | 9.2 |
| Previous 28 days, 2026-10-08 to 2026-11-04 | 81 | 12.2K (rounded) | 0.7% | 9.1 |
| Ledger after window, 2026-10-28 to 2026-11-24 | 139 | 19.5K (rounded) | 0.7% | 8.7 |
| Ledger before window, 2026-09-29 to 2026-10-26 | 53 | 8.24K (rounded) | 0.6% | 9.3 |

Pages with impressions, last 28 days: 217 (the compare table has 222 rows; 5 of them had impressions only in the previous 28 days). Queries listed: 525 (only 7 of them show a click; the other 123 clicks
are on queries Search Console does not list).

## b) Ledger pages, after vs before

### The four pooled pages (push 2026-10-27; after 10-28 to 11-24, before 09-29 to 10-26)

| Page | Clicks after / before | Impressions after / before | CTR after / before | Position after / before (change) |
|---|---|---|---|---|
| `/blog/pinworm-nail-biting` | 1 / 1 | 1,804 / 286 | 0.1% / 0.3% | 8.5 / 9.0 (-0.5) |
| `/blog/nail-biting-toenails` | 3 / 3 | 374 / 249 | 0.8% / 1.2% | 7.1 / 7.6 (-0.4) |
| `/blog/acrylics-to-stop-nail-biting` | 2 / 1 | 255 / 224 | 0.8% / 0.4% | 7.5 / 8.0 (-0.6) |
| `/blog/nail-biting-fingerprints` | 1 / 2 | 89 / 129 | 1.1% / 1.6% | 5.2 / 5.8 (-0.6) |
| **Pooled (four pages)** | **7 / 7** | **2,522 / 888** | **0.28% / 0.79%** | n/a (no page moved more than 0.6) |

Pooled CTR is computed as summed clicks over summed impressions. Position change is as Search Console printed it.

### Per-query rows named in the ledger (rule 3), same windows

Pinworm, the five ledger queries (all 0 clicks in both windows):

| Query | Impr after @ pos | Impr before @ pos |
|---|---|---|
| does biting your nails give you worms | 65 @ 8.6 | 33 @ 9.3 |
| can you get pinworms from biting your nails | 62 @ 9.2 | 20 @ 10.2 |
| can you get worms from biting your nails | 161 @ 10.6 | 15 @ 11.5 |
| can biting your nails give you worms | 75 @ 8.8 | 17 @ 9.6 |
| pinworms nail biting | 18 @ 8.5 | 11 @ 8.0 |
| **Five queries pooled** | **381 impr, 0 clicks** | **96 impr, 0 clicks** |

Other pinworm queries in the after window, all 0 clicks: "if you bite your nails can you get worms" 46 @ 6.8,
"can biting nails cause worms" 32 @ 7.3, "can you get worms from chewing your nails" 27 @ 7.6, "do you get worms from
biting your nails" 26 @ 9.8, "does biting nails cause worms" 18 @ 7.9 (55 queries with impressions in either window).

Toenails (24 queries with impressions in either window):

| Query | Clicks / impr after @ pos | Clicks / impr before @ pos |
|---|---|---|
| do people bite their toenails | 0 / 47 @ 5.5 | 0 / 19 @ 6.3 |
| toe nail biting | 1 / 12 @ 9.5 | 0 / 5 @ 13.4 |
| biting toenails | 0 / 9 @ 10.4 | 0 / 8 @ 17.0 |
| bitten toenails | 0 / 4 @ 39.3 | 0 / 6 @ 9.3 |
| how many people bite their toenails | 0 / 3 @ 9.7 | none |
| biting toe nails | 0 / 2 @ 16.0 | 0 / 2 @ 9.0 |

### Other rows with an evaluation date

| Page | Windows | Clicks after / before | Impressions after / before | CTR after / before | Position after / before (change) |
|---|---|---|---|---|---|
| `/blog/nail-biting-alternatives` (indexed by 2026-11-06) | 10-28 to 11-24 vs 09-29 to 10-26 | 1 / 0 | 39 / 2 | 2.6% / 0% | 7.0 / 10.0 (-3) |
| `/blog/nail-biting-finger-tape` | 10-31 to 11-27 vs 10-02 to 10-29 | 11 / 2 | 405 / 95 | 2.7% / 2.1% | 6.3 / 8.3 (-2.0) |
| `/blog/swallowing-fingernails` (partial, 23 + 23 days) | 11-10 to 12-02 vs 10-17 to 11-08 | 2 / 0 | 1,305 / 723 | 0.2% / 0% | 9.1 / 11.9 (-2.7) |

## c) Cancer and nail polish pages, last 28 days (2026-11-05 to 2026-12-02)

| Page | Clicks | Impressions | CTR | Position | Previous 28 days (10-08 to 11-04) |
|---|---|---|---|---|---|
| `/blog/nail-biting-cancer` | 1 | 1,295 | 0.1% | 7.2 | 1 / 782 / 0.1% / 6.3 |
| `/blog/swallowing-nail-polish-biting` | 19 | 4,001 | 0.5% | 8.7 | 4 / 1,056 / 0.4% / 9.8 |

### `/blog/nail-biting-cancer` queries (22 in total; sorted by clicks, then impressions)

No listed query has a click; the page's 1 click (on 2026-12-01, Days tab) is on an unlisted query.

| Query | Clicks | Impressions | Position |
|---|---|---|---|
| can biting nails cause cancer | 0 | 174 | 7.8 |
| does biting nails cause cancer | 0 | 104 | 7.8 |
| can you get cancer from biting your nails | 0 | 58 | 8.6 |
| does biting your nails cause cancer | 0 | 55 | 7.9 |
| does nipping cause cancer | 0 | 49 | 8.3 |
| can nail biting cause cancer | 0 | 46 | 8.6 |
| does nail biting cause cancer | 0 | 40 | 6.8 |
| can biting your nails cause cancer | 0 | 36 | 7.7 |
| can biting your nails give you cancer | 0 | 16 | 7.1 |
| does biting your nails give you cancer | 0 | 12 | 7.7 |
| can u get cancer from biting your nails | 0 | 9 | 8.2 |
| biting nails cause cancer | 0 | 5 | 8.4 |
| can it cause cancer | 0 | 2 | 7.0 |
| seven queries of 1 impression each (Spanish, Portuguese, Arabic, Turkish, "cancer risk", "i bite my nails alot") | 0 | 7 | 1.0 to 8.0 |

Rows 21 and 22 were not opened (sorted below 1-impression rows, so 1 impression or fewer each).

Weekly view of the cancer page (Days tab, first impressions 2026-10-21):

| Week | Clicks | Impressions | Position (impression-weighted from daily rows) |
|---|---|---|---|
| 10-22 to 10-28 | 0 | 388 | 6.6 |
| 10-29 to 11-04 | 1 | 368 | 6.0 |
| 11-05 to 11-11 | 0 | 405 | 6.4 |
| 11-12 to 11-18 | 0 | 265 | 7.4 |
| 11-19 to 11-25 | 0 | 275 | 7.8 |
| 11-26 to 12-02 | 1 | 350 | 7.5 |

### `/blog/swallowing-nail-polish-biting` queries (69 in total; top 20 by clicks, then impressions)

| Query | Clicks | Impressions | Position |
|---|---|---|---|
| what happens if you lick nail polish | 1 | 7 | 9.1 |
| what happens if you eat nail polish | 0 | 72 | 9.9 |
| can you eat nail polish | 0 | 21 | 10.1 |
| what happens if i eat nail polish | 0 | 19 | 8.7 |
| what happens if you swallow nail polish | 0 | 19 | 9.3 |
| if you eat nail polish will you die | 0 | 19 | 9.3 |
| what happens if u eat nail polish | 0 | 17 | 9.5 |
| is nail polish toxic to eat | 0 | 17 | 11.0 |
| what happens if nail polish gets in your mouth | 0 | 16 | 8.5 |
| is it bad to eat nail polish | 0 | 16 | 9.8 |
| will you die if you eat nail polish | 0 | 11 | 10.4 |
| eating nail polish | 0 | 11 | 12.0 |
| what happens when you eat nail polish | 0 | 9 | 9.4 |
| how much nail polish is toxic if ingested | 0 | 9 | 10.2 |
| eating nail polish effects | 0 | 8 | 9.0 |
| what is bitesolgemokz chemical | 0 | 8 | 25.6 |
| is gel nail polish toxic if ingested | 0 | 7 | 10.6 |
| can u die from eating nail polish | 0 | 6 | 9.2 |
| is eating nail polish bad | 0 | 6 | 9.3 |
| is nail polish harmful if swallowed | 0 | 6 | 11.2 |

The other 49 queries have 6 impressions or fewer each, 0 clicks. 18 of the page's 19 clicks are on unlisted queries.

## d) Top pages and queries, last 28 days (2026-11-05 to 2026-12-02)

### Top 15 pages, sorted by clicks (ties in Search Console's order)

| Page | Clicks | Impressions | CTR | Position |
|---|---|---|---|---|
| `/blog/swallowing-nail-polish-biting` | 19 | 4,001 | 0.5% | 8.7 |
| `/blog/nail-biting-finger-tape` | 11 | 408 | 2.7% | 6.5 |
| `/blog/nail-biting-adhd` | 6 | 435 | 1.4% | 8.0 |
| `/` (home) | 5 | 322 | 1.6% | 6.3 |
| `/blog/grow-nails-after-nail-biting` | 4 | 997 | 0.4% | 8.5 |
| `/blog/nail-biting-reward-chart-children` | 4 | 77 | 5.2% | 8.7 |
| `/blog/is-nail-biting-self-harm` | 3 | 471 | 0.6% | 8.2 |
| `/blog/nail-biting-toenails` | 3 | 449 | 0.7% | 7.1 |
| `/blog/nail-biting-vitamin-deficiency` | 3 | 306 | 1.0% | 8.2 |
| `/blog/nail-biting-autism` | 3 | 278 | 1.1% | 8.3 |
| `/blog/nail-biting-dating-relationships` | 3 | 244 | 1.2% | 6.7 |
| `/blog/nail-biting-seniors-elderly` | 3 | 176 | 1.7% | 6.4 |
| `/blog/nail-biting-gut-health` | 3 | 107 | 2.8% | 7.0 |
| `/blog/nail-biting-vs-tics-tourette` | 3 | 76 | 3.9% | 13.8 |
| `/blog/pinworm-nail-biting` | 2 | 2,057 | 0.1% | 8.5 |

By impressions the top five are: swallowing-nail-polish-biting 4,001; pinworm-nail-biting 2,057;
swallowing-fingernails 1,475 (2 clicks, 9.5); nail-biting-cancer 1,295; grow-nails-after-nail-biting 997.

### Top 25 queries, sorted by impressions (all 0 clicks except where noted)

| Query | Clicks | Impressions | Position |
|---|---|---|---|
| can you get worms from biting your nails | 0 | 214 | 10.7 |
| can biting nails cause cancer | 0 | 174 | 7.8 |
| does biting nails cause cancer | 0 | 104 | 7.8 |
| can you get pinworms from biting your nails | 0 | 94 | 10.2 |
| can biting your nails give you worms | 0 | 72 | 8.3 |
| what happens if you eat nail polish | 0 | 72 | 9.9 |
| can you get cancer from biting your nails | 0 | 58 | 8.6 |
| is nail biting self harm | 0 | 58 | 12.9 |
| does biting your nails cause cancer | 0 | 55 | 7.9 |
| scratching gums with nails | 0 | 54 | 56.6 |
| if you bite your nails can you get worms | 0 | 49 | 6.4 |
| does nipping cause cancer | 0 | 49 | 8.3 |
| do people bite their toenails | 0 | 48 | 4.9 |
| can nail biting cause cancer | 0 | 47 | 8.6 |
| is biting your nails self harm | 0 | 47 | 9.0 |
| does nail biting cause cancer | 0 | 40 | 6.8 |
| can biting nails cause worms | 0 | 38 | 7.1 |
| what happens if you swallow a fingernail | 0 | 38 | 8.8 |
| can biting your nails cause cancer | 0 | 36 | 7.7 |
| does biting your nails give you worms | 0 | 35 | 8.0 |
| nail biting tape | **1** | 33 | 7.0 |
| do you get worms from biting your nails | 0 | 32 | 9.1 |
| can you get worms from chewing your nails | 0 | 27 | 7.7 |
| what deficiency causes nail biting | 0 | 27 | 8.1 |
| does biting nails cause worms | 0 | 25 | 7.8 |

The 7 listed queries with a click (1 each): nail biting tape (33 @ 7.0), nail biting relapse (8 @ 9.2), what is under
your nails when you bite them (7 @ 6.4), what happens if you lick nail polish (7 @ 9.1), websie, a 10ans, what is
habit reversal training (1 impression each). Product queries for scale: "biting app" 14 @ 8.8, "nail biting app"
14 @ 29.2.

## e) Indexing and links

**Page indexing** (report "last update 11/30/26"): **220 indexed, 9 not indexed** (5 reasons with pages).

| Reason | Source | Pages |
|---|---|---|
| Alternate page with proper canonical tag | Website | 3 |
| Not found (404) | Website | 2 |
| Blocked by robots.txt | Website | 1 |
| Page with redirect | Website | 1 |
| Crawled - currently not indexed | Google systems | 2 (`/blog/nail-biting-camera-setup`, last crawled 2026-11-15; `/blog/nail-biting-famous-people`, last crawled 2026-11-03) |
| Discovered - currently not indexed | Google systems | 0 |

Example URLs of the four website-side buckets were not opened.

**Links report:** 22 external links in total, all to the home page (the 2026-11-09 read said 28). Top linking sites:
reddit.com 16, producthunt.com 4, awaira.app 1, stepto.net 1. Top linking text: "https stopbiting today", "stop
biting", "stopbiting today", "visit website". Internal links: 2,230; the sitewide footer pages are linked from 216 to
217 pages each, `/blog/how-to-stop-nail-biting` from 163, `/features/phone-companion` from 73.

## Ledger verdict

**Four pooled pages (pinworm, toenails, acrylics, fingerprints): no detectable effect.** Rule 4 needs the pooled CTR
to rise and at least three of four pages not to fall. Pooled CTR fell, 0.79% to 0.28% (7 clicks both windows on 888
then 2,522 impressions), and three of four pages fell (pinworm, toenails, fingerprints; acrylics rose 0.4% to 0.8%,
1 click to 2). No page moved more than 2 positions (all moved 0.4 to 0.6 toward the top), so rule 2 does not void any
row. Rule 3: the five pinworm ledger queries went from 96 to 381 impressions with 0 clicks in both windows; the toenails
head query "do people bite their toenails" 19 to 47 impressions, 0 clicks in both. Confounds, stated, not resolved:
the before window includes the impression jump from about 2026-10-20, and body-only edits on 2026-11-09 to pinworm
and toenails fall inside the after window (ledger, "Body-only edits on 2026-11-09").

**`/blog/nail-biting-alternatives`: not readable.** Position moved 3 (10.0 to 7.0) and the before window has 2
impressions. It was a truthfulness fix, not a CTR experiment.

**`/blog/nail-biting-finger-tape`: no detectable effect attributable to the description.** Position moved 2.0
(8.3 to 6.3), at the rule-2 limit, and impressions went from 95 to 405; CTR 2.1% to 2.7% (2 clicks to 11). It is one
page, and the ledger itself says a single page's CTR swing is not distinguishable from noise. It was a correctness
change, not a CTR experiment. A further confound: the ledger records that this page was retitled on 2026-10-20, inside the
before window, so the before window mixes two titles.

**`/blog/swallowing-fingernails`: not yet evaluable.** Its 28-day after window ends 2026-12-07 and Search Console data
ends 2026-12-02. On the 23 days available, position already moved 2.7 (11.9 to 9.1), so by rule 2 its CTR change
(0% to 0.2%, 0 to 2 clicks) would not be read as a snippet effect either way. It was a correctness change.

## Cancer and nail polish: are the `sxo-health-worry.md` conditions to apply the description met?

Neither description has been changed at HEAD (b4ca2ce): `git show HEAD:src/data/blogPosts.ts` still carries the
old text for both, checked 2026-12-04. (The working tree had uncommitted edits to that file from another lane; not
read here.)

**Cancer (`/blog/nail-biting-cancer`).** Condition (ranked list item 3, and section 1a): "After 2026-11-24, only if
the page has finished ramping; stop if it fails." Date part: **met** (2026-12-04). Ramping part: the rule gives no
numeric test. Weekly impressions since the first full week are 388, 368, 405, 265, 275, 350: no upward trend for
six weeks, so on a plain reading the page is no longer ramping, **but this cannot be checked against a stated
threshold**. Also relevant to the later win test: page position has drifted from the 6.3 baseline to 7.2 (last 28
days; 7.4 to 7.8 in the three most recent weeks), still within the test's "within 2 of 6.3". Baseline for that test,
last 28 days: 1 click on 1,295 page impressions (0.08%); the eleven English cancer phrasings listed above (excluding
"does nipping cause cancer") total 555 impressions with 0 listed clicks. The page also had a body edit on 2026-11-09
(ledger), inside the last 28 days.

**Nail polish (`/blog/swallowing-nail-polish-biting`).** Condition (ranked list item 5, and section 4a): "after
2026-11-24", date only. **Met.** Numbers for the test as defined there ("Win: CTR at least doubles with position within
2"): the 11-06 baseline was 4 / 993 / 0.4% / 9.8; the last 28 days are 19 / 4,001 / 0.5% / 8.7, so the pre-change
baseline has moved (impressions about 4x, position 1.1 better) before any description change.
