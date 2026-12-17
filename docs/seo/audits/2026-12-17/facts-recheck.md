# Competitor facts re-check, 2026-12-17

Read-only. Tools: `curl -sL --compressed` with a desktop Chrome 143 User-Agent, Shopify `products.json` feeds, Apple's lookup API (`https://itunes.apple.com/lookup?id=<id>&country=us`) and the `apps.apple.com/us/app/id<id>` listing HTML for in-app purchase prices. No browser. Line numbers are as of commit `1bdd0d1`. Method follows `docs/seo/audits/2026-12-04/facts-recheck.md`.

Labels:
- **CHANGED**: the source today gives a different figure or state from our text. If our text carries its own check date it is not false, but it is now out of date and needs a re-date or rewrite when the page is next edited.
- **SAME**: our text and the source agree.

Rate limits: `pavlok.com/products/shock-clock-3`, `pavlok.com/products/pavlok-ring`, the HabitAware Keen2 product page and its `.js` endpoint, and `mavala.co.uk/products/mavala-stop` all answered **429** today. Product-page display text was therefore not read, and the feeds are the source for those prices and stock states.

## Summary of CHANGED

| # | File:line | Our text | Source today (raw) |
|---|---|---|---|
| 1 | `src/data/comparePages.ts:1247` (Pavlok table) | "On 4 Dec 2026, during a sale, its store listed the Shock Clock 3 and the Pavlok Ring from $105.99 (regular $159.99)" | `pavlok.com/products.json`: `{"handle": "shock-clock-3", "price": "159.99", "compare_at_price": "159.99"}` and `{"handle": "pavlok-ring", "variants[0]": {"title": "9 / No AI Coach", "price": "159.99", "compare_at_price": "159.99"}}` (AI Coach variants "209.99" / "209.99"). The Cyber Monday discount is over for both devices. |
| 2 | `src/data/comparePages.ts:1265` (Pavlok price section) | "on 4 December 2026, during a Cyber Monday sale, its store listed the Shock Clock 3 and the Pavlok Ring from $105.99 each (regular $159.99)" | Same as #1. |
| 3 | `src/data/comparePages.ts:1273` (Pavlok FAQ) | "On 4 December 2026, during a sale, Pavlok's store listed the ring and the Shock Clock 3 from $105.99 (regular $159.99)." | Same as #1. |
| 4 | `src/data/blogPosts.ts:1102` (best-apps roundup row) | "From $105.99 in a sale (regular $159.99), plus a $19/mo option (4 Dec 2026)" | Same as #1. |
| 5 | `src/data/comparePages.ts:1358` (HabitAware intro) | "on 4 December 2026 HabitAware's US store listed the Keen2 bracelet at $169 (regular $179, shown as sold out)" | `habitaware.com/products.json`: `{"handle": "trichotillomania-bracelet-dermatillomania-smartwatch-keen2-nail-biting-awareness", "title": "Keen2 Bracelet", "variants[0]": {"title": "Charcoal / L / New", "price": "169.00", "compare_at_price": "179.00", "available": true}}`. On 12-04 the feed had `available: false`. The price is the same; the "sold out" state is not. Feed only, the product page was 429. |

| 6 (most important) | `src/data/comparePages.ts:1261` (present tense) | "We found no automatic nail biting detection described on Pavlok’s pages, but we make no claim about every Pavlok model." | `https://shop.pavlok.com/pages/nail-biting` → 200 at `https://pavlok.com/pages/nail-biting` (title "Quit Nail Biting", canonical `https://pavlok.com/pages/nail-biting`). This is where the "Quit Nail Biting" link in Pavlok's site menu goes, on the home page and on the old nail page. Its text: "Effective Deterrent Against Nail Biting" / "Pavlok automatically detects nail-biting in real-time and delivers gentle zaps to instantly combat the habit." and "Activate the Nail Biting Habit Pavlok will detect if your hand is raised and vibrate or zap automatically." Pavlok's own pages now describe automatic nail-biting detection. |
| 7 | `src/data/comparePages.ts:1236` (intro), `:1240`, `:1271` (FAQ "Does Pavlok detect nail biting automatically?"), `:1280` (verification); `src/data/blogPosts.ts:1102` ("Its nail-biting page describes triggering the shock yourself") | All rest on `pavlok.com/pages/habit-nail-biting` describing the user triggering the shock. `:1240`, `:1271` and `:1280` carry the 8 October date (`:1268` says the FAQ uses the 8 October check); `:1236` and `blogPosts.ts:1102` are undated. | `https://pavlok.com/pages/habit-nail-biting` → 200, `<title>Nail Biting</title>`, canonical unchanged, but the only heading in the body is `<h2 class="h2">Pavlok Collective Affiliate FAQ`. The raw HTML (scripts included) has 0 matches for "shock yourself", "6 month" and "money back". The text series 8 quoted ("Shock yourself via tapping the wristband or using the remote in the app…") is gone from that URL, and the menu now points to the page in #6, which says the opposite. |
| 8 | `src/data/comparePages.ts:1280` quotes "We also offer a 6 month money back guarantee" (confirmed 17 Nov); `:1265` "Its nail-biting page, read on 17 November 2026, offers a 6-month money-back guarantee" | The quoted sentence no longer appears on `/pages/habit-nail-biting` (see #7). Same substance, new wording, on `https://pavlok.com/pages/nail-biting`: "What is the return policy and warranty for Pavlok? We offer a 6-month return policy for purchases made directly from pavlok.com. If you're not satisfied, you can return the device within this period fora full refund." | CHANGED source and wording. The 6-month refund itself is SAME. |

Caveat on #6 and #7: series 8 read only `/pages/habit-nail-biting`. I cannot tell from today's fetch whether `/pages/nail-biting` is new or was already there and missed. It has no JSON-LD date. Either way, Pavlok's site today describes automatic detection, so the "no automatic detection" claim and the "triggering the shock yourself" framing need rewriting. The home-page customer review still says "really helped me to stop picking at my face using the hand to face detection." That fits #6.

Notes on #1-#4: the $159.99 we recorded as "regular" is confirmed, since it is now the price with no discount. Pavlok's site still runs a different promotion: every page's announcement bar reads "👉 🎅🏻 🎄 Ho-ho-holiday sale is here 🎁 ⛄️ 👈" (linking to `https://pavlok.com/pages/holiday2026`), and the home hero says "Holiday Sale is here!". That sale is on new bundles, not the standalone devices: feed `shock-clock-3-holiday-bundle` "Shock Clock 3 Holiday Bundle" price "149.99", compare_at "219.99". Our pages do not mention bundles.

## 1. Pavlok

Sources fetched 2026-12-17: `https://pavlok.com/` (200), `https://pavlok.com/pages/habit-nail-biting` (200), `https://pavlok.com/pages/shock-clock-3-subscribe` (200), `https://shop.pavlok.com/pages/nail-biting` → `https://pavlok.com/pages/nail-biting` (200), `https://pavlok.com/products.json?limit=250` (200, every product `updated_at` 2026-12-17T08:31:16-05:00). Product pages 429.

| Item | Our text (file:line) | Source today | Status |
|---|---|---|---|
| Shock Clock 3 and Ring price | `comparePages.ts:1247`, `:1265`, `:1273`; `blogPosts.ts:1102` "from $105.99 (regular $159.99)", dated 4 Dec | feed: `shock-clock-3` "159.99"/"159.99"; `pavlok-ring` "159.99"/"159.99" | **CHANGED** (#1-#4) |
| 8 Oct home-page prices | `comparePages.ts:1265` "On 8 October 2026 its home page had shown $134.99 and $99.99." | Historical, dated. Home page dollar strings today: $19 (x2), $19.99 (x32), $29.99 (x8) only. | SAME (historical statement) |
| SC3 subscription | `comparePages.ts:1247`, `:1265`; `blogPosts.ts:1102` "$19/month" / "$19/mo" | Home and nail page nav: "‣ Try SC3 for $19/mo". Subscribe page: "Get Shock Clock 3 for $19.99", "After the first month, you can continue to pay $19.99 monthly", "Make a one-off payment of $99 at any time to make it yours", "Make it yours forever for a one time payment of $159.99!" | SAME (nav). Pavlok's own pages still disagree ($19 vs $19.99), as on 12-04. |
| Pavlok 3 price | `comparePages.ts:1265` "It did not state a price for the Pavlok 3." | Home page still shows no Pavlok 3 device price (only "Pavlok 3 Pro for $29.99/mo" review labels). Feed `pavlok3` "Pavlok 3 Pro": Sports "184.99"/"184.99", Deluxe "209.99". On 12-04 in the sale it was 121.99 / 138.99. | SAME for the home-page claim. We quote no Pavlok 3 figure. |
| 6-month money-back guarantee | `comparePages.ts:1265`, `:1280` | See #8: the quote is gone from `/pages/habit-nail-biting`; `/pages/nail-biting` gives "a 6-month return policy … for a full refund" | CHANGED wording and source, SAME substance (#8) |
| User triggers the shock / no automatic detection | `comparePages.ts:1236`, `:1240`, `:1261`, `:1271`, `:1280`; `blogPosts.ts:1102` | See #6 and #7 | **CHANGED** (#6, #7) |
| "hand to face detection" review | watch item from 12-04 | Home page still carries the customer review: "Great fit, comfortable, and really helped me to stop picking at my face using the hand to face detection." Customer text, not a Pavlok claim. | Watch item, unchanged |

## 2. HabitAware (Keen2, Keen3)

Sources: `https://habitaware.com/` (200), `https://habitaware.com/products.json?limit=250` (200, `updated_at` 2026-12-17T07:31:16-06:00). Keen2 product page and its `.js` endpoint: 429.

| Item | Our text (file:line) | Source today | Status |
|---|---|---|---|
| Keen2 price | `comparePages.ts:1358`, `:1368`, `:1386`, `:1394`; `blogPosts.ts:1101` "$169 (regular $179)" | feed: "169.00" / compare_at "179.00" | SAME |
| Keen2 stock | `comparePages.ts:1358` "shown as sold out" (4 Dec) | feed: `available: true` | **CHANGED** (#5) |
| Keen2 System bundle | not quoted on pages (comment only) | feed `behavior-change-bundle`: "199.00" / "378.00", `available: false` (was available on 12-04) | n/a |
| Keen3 price | `comparePages.ts:1358`, `:1368`, `:1386`; `blogPosts.ts:1101`; `server.js:2746` "$199" / "$199.00 with a year of Pro", regular $249 | feed "Keen3 + Pro App": Raven and Frost "199.00" / "249.00", available | SAME |
| Keen3 ship date | `comparePages.ts:1386`; `server.js:2746` "shipping January 2027" | Home: "Preorder Keen3" / "Shipping January 2027". Feed body: "Estimated to ship in January 2027" | SAME |
| Keen3 Pro renewal | `competitorPages.ts` (gated) "$99 a year for Pro" | Feed body: "After that, Pro is $99/year" | SAME |
| Sale name | `comparePages.ts:1386` "It was running a Black Friday sale" (past tense, 17 Nov) | Home bar now: "Holiday Sale 🎉 Pre-Order with Code GETBETTER for $30 off Keen3 plus add a FREE Strap" | SAME (past-tense statement; a sale is still running under a new name) |

## 3. App Store (lookup API and listing in-app purchases)

All lookups 200, `country=us`. All listings 200.

| App (id) | Our text (file:line) | Source today | Status |
|---|---|---|---|
| Nailed (6761733224, mac-software) | `comparePages.ts:870`, `:891`, `:988` free, no IAP | API "Free", v1.5.0 (2026-10-20), minimumOsVersion "13.0"; listing has no In-App Purchases block. nailedapp.io: "Free · macOS only" | SAME |
| SmartBehavior (6752805381) | `comparePages.ts:929`, `:967`, `:988` "$4.99" (17 Nov) | API "$4.99", v1.4 (2025-09-25) | SAME |
| BiteLess (6743394450) | `comparePages.ts:1199`, `:1203`, `:1211`; `blogPosts.ts:1103` "$9.99" monthly, "$69.99" annual | Listing: "Monthly Subscription $9.99", "Annual Subscription $69.99"; API "Free" | SAME |
| NailKeeper (1579004361) | `comparePages.ts:1325`, `:1330`; `blogPosts.ts:1100` "$4.99, $9.99, $19.99" | Listing: "NailKeeper Pro $19.99", "Unlimited Access $4.99", "NailKeeper Pro Annual $9.99" | SAME |
| Unbite (6748577284) | fact-check log only | Listing: "Annual Full Access $17.99", "Weekly Full Access $2.99" | SAME |
| Nailit (6751842893) | `blogPosts.ts:1070` "$4.99 to $79.99" | Listing: $4.99, $39.99, $49.99, "Lifetime Premium $79.99", $39.99, $4.99 | SAME |
| Nonyxa (6778487881) | `blogPosts.ts:1071` "$9.99 and $59.99" | Listing: "Nonyxa Pro (Monthly) $9.99", "Nonyxa Pro (Annual) $59.99" | SAME |
| NailFree, Strnadel (6759039376) | `blogPosts.ts:1072` "$3.99" | Listing: "NailFree Premium $3.99" | SAME |
| NailFree, Culbertson (6761150154) | `blogPosts.ts:1073` "$4.99 and $29.99" | Listing: "NailFree Pro Annual $29.99", "NailFree Pro $4.99" | SAME |
| CalmNails, Starkovich (6746272768) | `blogPosts.ts:1074` "$3.99 to $9.99" | Listing: $3.99, "Commit to Quit - Lifetime (Special) $9.99", $3.99 | SAME |
| Calm Nails, Moxyz (6740338626) | `blogPosts.ts:1075` "$6.99 and $19.99" | Listing: "Premium Features $6.99", "Premium Features $19.99" | SAME |
| NoBite (6760501258) | `blogPosts.ts:1076` "$2.99 and $29.99" | Listing: "NoBite Pro Annual $29.99", "NoBite Pro Weekly $2.99" | SAME |
| StopBite (6755230351) | `blogPosts.ts:1077` "$3.99 to $24.49" | Listing: $7.99, $3.99, "StopBite Pro Lifetime $24.49" | SAME |
| NailBite (6785554150) | `blogPosts.ts:1078` "$4.99" | Listing: "NailBite Pro $4.99" | SAME |
| Quitzilla (1533076568) | `blogPosts.ts:1079` "$5.99 to $89.99" | Listing: "1 Month $5.99" … "Lifetime $89.99" | SAME |
| KeenLite (1673593723), Habitica (994882113) | not priced | API "Free" | n/a |

Ratings (informational, the post dates them 9 November): NailKeeper 282 / 4.45 (12-04: 280), Quitzilla 1,590 / 4.78 (12-04: 1,579), Nailit 15 / 4.53 (unchanged).

## 4. Other vendor sites

| Vendor | Our text (file:line) | Source today | Status |
|---|---|---|---|
| Hands Off | `comparePages.ts:791`, `:816`, `:820`, `:831` "€2.99/month", "3-day free trial", Mac/Windows download | `https://handsoffapp.com/` (200): "3 days free, then", "€2.99", "Download for Mac", "Download for Windows". (`/pricing` is 404; no annual option seen on the home page.) | SAME |
| HabitCam | `comparePages.ts:1113`, `:1119`, `:1141`, `:1146`, `:1147`; `blogPosts.ts:1105` "$19.99" launch lifetime, "regularly $39.99", 7-day trial, Windows and Linux, no Mac download | `https://habitcam.app/` (200): "$19.99", "Lifetime License", "$39.99", "Launch Special - $20 off", "7-day free trial", "For Windows 10 and above", "AppImage for Ubuntu, Debian, and other distributions". Download links are only `HabitCam-setup.exe` and `habitcam-latest.AppImage`. (A help line mentions "top-right on Mac", but there is no Mac download.) | SAME |
| Mavala Stop (US) | `blogPosts.ts:1151` "$19 a bottle on Mavala's US site (17 November 2026)" | `https://mavala.us/products/mavala-stop` (200, title "Mavala Stop \| Mavala USA"): `"price":19`, `"priceCurrency":"USD"` | SAME |
| Mavala Stop (UK) | `blogPosts.ts:1151` "£14.60 on its UK site" | `mavala.co.uk/products/mavala-stop`: 429 | Not re-read |
| SmartBehavior site | `comparePages.ts:967` "Its website publishes no pricing" | `https://smart-behavior.com/` (200) is script-rendered; no price text in the static HTML | SAME (no price found) |
| Streaks | no competitor price found in `src/data` | n/a | n/a |

## Raw evidence for the CHANGED items

```
pavlok.com/products.json?limit=250 (2026-12-17)
{"handle": "shock-clock-3", "title": "Shock Clock 3", "variants[0]": {"title": "Default Title", "price": "159.99", "compare_at_price": "159.99", "available": true, "updated_at": "2026-12-17T08:31:16-05:00"}}
{"handle": "pavlok-ring", "title": "Pavlok Ring", "variants[0]": {"title": "9 / No AI Coach", "price": "159.99", "compare_at_price": "159.99", "available": true, "updated_at": "2026-12-17T08:31:16-05:00"}}
{"handle": "shock-clock-3-holiday-bundle", "title": "Shock Clock 3 Holiday Bundle", "variants[0]": {"title": "Pink Cream", "price": "149.99", "compare_at_price": "219.99", "available": true}}
pavlok.com/pages/nail-biting (2026-12-17, reached via the site menu link https://shop.pavlok.com/pages/nail-biting)
<title>Quit Nail Biting</title> <link rel="canonical" href="https://pavlok.com/pages/nail-biting">
"Effective Deterrent Against Nail Biting", "Pavlok automatically detects nail-biting in real-time and delivers gentle zaps to instantly combat the habit."
"Activate the Nail Biting Habit Pavlok will detect if your hand is raised and vibrate or zap automatically."
"We offer a 6-month return policy for purchases made directly from pavlok.com. If you're not satisfied, you can return the device within this period fora full refund."

pavlok.com/pages/habit-nail-biting (2026-12-17)
<title>Nail Biting</title> <link rel="canonical" href="https://pavlok.com/pages/habit-nail-biting">
only heading: <h2 class="h2">Pavlok Collective Affiliate FAQ
raw-HTML matches: "shock yourself" 0, "6 month" 0, "money back" 0

pavlok.com home: <a href="https://pavlok.com/pages/holiday2026">👉 🎅🏻 🎄 Ho-ho-holiday sale is here 🎁 ⛄️ 👈</a>

habitaware.com/products.json?limit=250 (2026-12-17)
{"handle": "trichotillomania-bracelet-dermatillomania-smartwatch-keen2-nail-biting-awareness", "title": "Keen2 Bracelet", "variants[0]": {"title": "Charcoal / L / New", "price": "169.00", "compare_at_price": "179.00", "available": true, "updated_at": "2026-12-17T07:31:16-06:00"}}
{"handle": "behavior-change-bundle", "title": "The Keen2 System: Smart Bracelet & Recovery Course", "variants[0]": {"price": "199.00", "compare_at_price": "378.00", "available": false}}
habitaware.com home: Holiday Sale 🎉 Pre-Order with Code GETBETTER for $30 off Keen3 plus add a FREE Strap
```

## Suggested follow-up (not done here, read-only lane)

- Pavlok (#6-#8), highest priority: the compare page and the best-apps row now tell AI answer engines that Pavlok has no automatic detection, and Pavlok's own page says it has. Rewrite `comparePages.ts:1236`, `:1240`, `:1261`, `:1271`, `:1280` and `blogPosts.ts:1102` against `https://pavlok.com/pages/nail-biting`. Attribute it ("Pavlok's nail-biting page says it 'automatically detects nail-biting in real-time'…"), keep the difference that matters (wrist hand-raise sensing versus webcam hand-to-mouth detection), and move the guarantee citation to the new page's "6-month return policy" wording. Check `public/llms.txt` and `server.js:2712` for framing (neither states "no detection" today). Also read `src/data/competitorPages.ts` if it has a Pavlok entry.
- Pavlok (#1-#4): replace the 4 Dec sale figures with the current $159.99 for both the Shock Clock 3 and the Ring, dated 17 Dec 2026, keeping the $19/mo nav option. The FACT-CHECK LOG comment near `comparePages.ts:667` should get a 2026-12-17 entry. `public/llms.txt:46` and `server.js:2712` carry no Pavlok price, so they need no change.
- HabitAware (#5): drop "shown as sold out" from `comparePages.ts:1358`, or re-date it. Ideally confirm on the product page once it stops answering 429.
