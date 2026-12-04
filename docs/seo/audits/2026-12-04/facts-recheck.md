# Competitor facts re-check (Task A) and finger-tape source (Task B), 2026-12-04

Read-only. Tools: `curl -sL --compressed` with a Chrome User-Agent, Shopify `products.json` feeds, and Apple's lookup API (`https://itunes.apple.com/lookup?id=<id>&country=us`). In-app purchase prices aren't in the lookup API, so they were read from the `apps.apple.com/us/app/id<id>` listing HTML. No browser was used. Line numbers are as of commit `b4ca2ce`.

How items are labelled:
- **DIFFERS**: our text states something in the present tense, and the source quoted today says otherwise.
- **DATED**: our text carries its own check date, so it is not wrong, but the current value differs. It needs a re-date if the page is edited.
- **MATCH**: our text and the source agree.

## Summary of DIFFERS

| # | File:line | Our text | Source today |
|---|---|---|---|
| 1 | `src/data/comparePages.ts:1234` (Pavlok table, undated) | "Its home page shows a Shock Clock 3 at $134.99, a Pavlok Ring at $99.99, and a $19/month subscription option" | pavlok.com home HTML has no "$134.99" or "$99.99". The only dollar strings are $19, $19.99, $20 and $29.99. The banner reads "Cyber Monday is here! 👉 40% OFF + $20 in credit 👈". `pavlok.com/products.json` (during the sale): `shock-clock-3` price "105.99", compare_at "159.99"; `pavlok-ring` price "105.99", compare_at "159.99" (with AI Coach: "154.99" / "209.99"). The "$19/mo" part still matches the nav: "Try SC3 for $19/mo". |
| 2 | `src/data/comparePages.ts:1260` (Pavlok FAQ, undated) | "Pavlok’s home page shows $99.99 for the ring and $134.99 for the Shock Clock 3." | Same as #1. Neither figure is on the home page, and the feed shows 105.99 for both. |
| 3 | `src/data/comparePages.ts:1345` (HabitAware intro) | "HabitAware’s own pages we checked do not state a bracelet price, so this page does not quote one." | Keen2 product page: "Regular price $179.00 USD Sale price $169.00 USD … Sold out". `habitaware.com/products.json`: Keen3 "199.00" / compare_at "249.00". The line also contradicts our own lines 1355, 1373 and 1381, which quote those prices. |
| 4 (gated page, outside the named scope) | `src/data/competitorPages.ts:170` (and the comment at :55) | Quotes the product title "Preorder: Keen3 + 1 Year Pro Membership" | `habitaware.com/products.json` now titles the product "Keen3 + Pro App" (handle `keen3-bracelet-trichotillomania-dermatillomania-smartwatch-nail-biting-hair-pulling-awareness-treatment-skin-picking`). The product page itself (`/products/keen3-bracelet`) answered 429, so this rests on the feed only and the page title is unverified. The price ($199.00) and "Estimated to ship in January 2027" still match. |

No App Store price differs (section 3).

## 1. Pavlok

Sources fetched 2026-12-04: `https://pavlok.com/` (200), `https://pavlok.com/pages/habit-nail-biting` (200), `https://pavlok.com/products.json?limit=250` (200, JSON) and `https://pavlok.com/pages/shock-clock-3-subscribe` (200). `/products/shock-clock-3` and `/products/pavlok-ring` answered **429** to curl three times and to WebFetch once ("Retry-After: 60"), so product-page display text was not read and the feed is the source for device prices.

**Is a sale still running? Yes.** Home and nail-biting page announcement bar: "Cyber Monday is here! 👉 40% OFF + $20 in credit 👈". Home hero: "Cyber Monday is here! Biggest sale of the year GET 40% OFF + $20 in credit", linking to `https://pavlok.com/pages/cybermonday2026`. Every feed price below was read **during this sale**. They are the store's `price` field, not a post-sale regular price, and `compare_at_price` is the strike-through figure, which is not necessarily the regular price. For example, the Ring's feed price in the sale (105.99) is higher than the $99.99 our pages recorded in October. **So the question held over for December, what Pavlok charges outside a sale, is still open.** Re-check after the sale ends.

| Product our pages mention | Our text (file:line) | Source today | Status |
|---|---|---|---|
| Shock Clock 3 | `comparePages.ts:1234` "$134.99" (undated) | feed `shock-clock-3`: price "105.99", compare_at "159.99" | DIFFERS (#1) |
| Shock Clock 3 | `comparePages.ts:1252` "its home page on 8 October 2026 showed a Shock Clock 3 at $134.99" | as above | DATED |
| Shock Clock 3 | `comparePages.ts:1260` "$134.99 for the Shock Clock 3" (undated) | as above | DIFFERS (#2) |
| Pavlok Ring | `comparePages.ts:1234` / `:1260` "$99.99" (undated) | feed `pavlok-ring`: price "105.99", compare_at "159.99"; "Yes AI Coach (+$49.99)" variants "154.99" / "209.99" | DIFFERS (#1, #2) |
| Pavlok Ring | `comparePages.ts:1252` "a Pavlok Ring at $99.99" (8 October) | as above | DATED |
| SC3 subscription | `comparePages.ts:1234` "a $19/month subscription option"; `:1252` "a $19/month subscription option for the Shock Clock 3" | Home nav: "Try SC3 for $19/mo" (links to `/pages/shock-clock-3-subscribe`). The subscribe page itself says "Get Shock Clock 3 for $19.99 After the first month, you can continue to pay $19.99 monthly OR Make a one-off payment of $99 at any time" and "Make it yours forever for a one time payment of $159.99!". Home reviews are labelled "Shock Clock 3 for $19.99/mo". | MATCH with the nav. Pavlok's own pages disagree with each other ($19 vs $19.99). |
| Pavlok 3 | `comparePages.ts:1252` "It did not state a price for the Pavlok 3." (8 October); `:1267` "We looked for … a Pavlok 3 price, did not find them" | Not on the home page. Feed `pavlok3` "Pavlok 3 Pro": Sports "121.99" (compare_at "184.99"), Deluxe "138.99" (compare_at "199.99"/"209.99"). Reviews are labelled "Pavlok 3 Pro for $29.99/mo". | DATED. Still true of the home page. |
| Roundup row | `src/data/blogPosts.ts:1102` "$99.99–$134.99 devices shown, plus a $19/mo option (8 Oct 2026)" | as above | DATED |
| Money-back guarantee | `comparePages.ts:1252` "offers a 6-month money-back guarantee"; `:1267` quotes "We also offer a 6 month money back guarantee" | Nail-biting page: "We also offer a 6 month money back guarantee, so if for some reason Pavlok does not help you kick your nail biting habit, we will refund your purchase no questions asked!" (The subscribe page separately says "No risk, only results: You don't like it, you send it back!") | MATCH |
| User triggers the shock | `comparePages.ts:1223`, `:1227`, `:1248`, `:1258` | Nail-biting page: "Shock yourself via tapping the wristband or using the remote in the app while performing the behavior." and "every time that you catch yourself biting or picking at your nails, shock yourself using the wristband or in app remote." | MATCH |

Watch item, not a DIFFERS: a customer review on the Pavlok home page, labelled "Flexiknit Band" and verified July 13, 2026, says "really helped me to stop picking at my face using the hand to face detection." This is customer text, not Pavlok's own claim. Our line 1248 already says "we make no claim about every Pavlok model", so it is covered. A future check should look for a Pavlok-authored "hand to face" feature page before restating "no automatic detection".

## 2. HabitAware (Keen2, Keen3)

Sources fetched 2026-12-04: `https://habitaware.com/` (200 this time; it was 429 to curl on 11-17), `https://habitaware.com/products.json?limit=250` (200) and the Keen2 product page `https://habitaware.com/products/trichotillomania-bracelet-dermatillomania-smartwatch-keen2-nail-biting-awareness` (200). `/products/keen3-bracelet` answered 429.

**Sale:** still running. Home announcement: "Black Friday Starts Now 🎉 Pre-Order with Code GETBETTER for $30 off Keen3 plus add a FREE Strap". Home also says "Preorder Bonus: Get a FREE Keen3 Strap!" and "Got Keen2? Get $50 Back!".

| Item | Our text (file:line) | Source today | Status |
|---|---|---|---|
| Keen2 price | `comparePages.ts:1355` "Keen2 bracelet $169 (regular $179) … 17 Nov 2026"; `:1373`, `:1381`; `blogPosts.ts:1059`, `:1101` "$169 (regular $179) on its US store, 17 Nov 2026" | Keen2 page: "Regular price $179.00 USD Sale price $169.00 USD". Feed: price "169.00", compare_at "179.00". | MATCH |
| Keen2 availability | We make no stock claim. `:1378` "the Keen2, with a newer Keen3 on preorder". | Keen2 page: "Sale Sold out … Variant sold out or unavailable". Feed: `available: false` (only variant: Charcoal / L / New). The bundle "The Keen2 System: Smart Bracelet & Recovery Course" is available at "199.00" (compare_at "378.00"). | New fact. Our text is not wrong, but Keen2 can't be bought on its own today. |
| Keen3 price | `comparePages.ts:1355` "a Keen3 preorder with a year of Pro $199"; `:1373` "$199 (regular $249)"; `server.js:2746` "$199.00 with a year of Pro" | Feed "Keen3 + Pro App": Raven and Frost both "199.00", compare_at "249.00", available. | MATCH |
| Keen3 preorder / ship date | `comparePages.ts:1373`, `:1389` "shipping January 2027"; `server.js:2746` "shipping January 2027 per its site" | Home: "Preorder Keen3 Shipping January 2027 Includes one year of Keen3 Pro". Feed body: "Estimated to ship in January 2027". Strap products are titled "… (Strap Only) Preorder". | MATCH |
| Keen3 Pro renewal | `competitorPages.ts:163`, `:190`, `:196` "then $99 a year for Pro" (gated page) | Feed body: "After that, Pro is $99/year. … Keen3's awareness vibrations and lessons keep working without Pro." | MATCH |
| Keen3 product title | `competitorPages.ts:170` quotes "Preorder: Keen3 + 1 Year Pro Membership" | Feed title: "Keen3 + Pro App" | DIFFERS (#4, feed only) |
| "no bracelet price" | `comparePages.ts:1345` | see #3 | DIFFERS (#3) |

## 3. App Store prices (compare pages and the best-apps post)

Lookup API, `country=us`, 2026-12-04. "API" means the `formattedPrice` field. "Listing" means the In-App Purchases block of `https://apps.apple.com/us/app/id<id>` (all 200; NailFree Culbertson returned 429 once, then 200).

| App (id) | Our text (file:line) | Source today | Status |
|---|---|---|---|
| Nailed (6761733224, mac-software) | `comparePages.ts:857`, `:878`, `:888`, `:984`, `:1016` free, no in-app purchases; `blogPosts.ts:1034`, `:1094` free | API "Free", price 0.0, version 1.5.0 (2026-10-20), minimumOsVersion "13.0". Listing has no In-App Purchases block. | MATCH |
| SmartBehavior (6752805381) | `comparePages.ts:926`, `:954`, `:984`, `:1007`; `blogPosts.ts:1034` "$4.99 on 17 November 2026" | API "$4.99", version 1.4 (2025-09-25). No In-App Purchases block. | MATCH |
| BiteLess (6743394450) | `comparePages.ts:1190` free download, "$9.99 … monthly … $69.99 … annual"; `:1198` | API "Free". Listing: "Monthly Subscription $9.99 Annual Subscription $69.99" | MATCH |
| NailKeeper (1579004361) | `comparePages.ts:1293`, `:1317` "$4.99, $9.99 and $19.99"; `blogPosts.ts:1059`, `:1064`, `:1100` | API "Free". Listing: "NailKeeper Pro $19.99 Unlimited Access $4.99 NailKeeper Pro Annual $9.99" | MATCH |
| Unbite (6748577284) | fact-check log only (`comparePages.ts` comment): "Annual Full Access $17.99, Weekly Full Access $2.99" | API "Free". Listing: "Annual Full Access $17.99 Weekly Full Access $2.99" | MATCH |
| Nailit (6751842893) | `blogPosts.ts:1070` "Free download; in-app purchases listed from $4.99 to $79.99" | API "Free". Listing: $4.99, $39.99, $49.99, "Lifetime Premium $79.99", $39.99, $4.99 | MATCH |
| Nonyxa (6778487881) | `blogPosts.ts:1071` "$9.99 and $59.99" | API "Free". Listing: "Nonyxa Pro (Monthly) $9.99 Nonyxa Pro (Annual) $59.99" | MATCH |
| NailFree, Strnadel (6759039376) | `blogPosts.ts:1072` "one in-app purchase listed at $3.99" | API "Free". Listing: "NailFree Premium $3.99" | MATCH |
| NailFree, Culbertson (6761150154) | `blogPosts.ts:1073` "$4.99 and $29.99" | API "Free". Listing: "NailFree Pro Annual $29.99 NailFree Pro $4.99" | MATCH |
| CalmNails, Starkovich (6746272768) | `blogPosts.ts:1074` "from $3.99 to $9.99" | API "Free". Listing: $3.99, $3.99, "Lifetime (Special) $9.99" | MATCH |
| Calm Nails, Moxyz (6740338626) | `blogPosts.ts:1075` "$6.99 and $19.99" | API "Free". Listing: "Premium Features $6.99 Premium Features $19.99" | MATCH |
| NoBite (6760501258) | `blogPosts.ts:1076` "$2.99 and $29.99" | API "Free". Listing: "NoBite Pro Annual $29.99 NoBite Pro Weekly $2.99" | MATCH |
| StopBite (6755230351) | `blogPosts.ts:1077` "from $3.99 to $24.49" | API "Free". Listing: $3.99, $7.99, "StopBite Pro Lifetime $24.49" | MATCH |
| NailBite (6785554150) | `blogPosts.ts:1078` "one in-app purchase listed at $4.99" | API "Free". Listing: "NailBite Pro $4.99" | MATCH |
| Quitzilla (1533076568) | `blogPosts.ts:1079` "from $5.99 to $89.99" | API "Free". Listing: $5.99 … "Lifetime $89.99" | MATCH |
| KeenLite (1673593723) | Not priced on the compare pages or the best-apps post. Cited by the smartwatch post (`blogPosts.ts:4721`). | API "Free". Listing: $4.99, $49.99, $29.99, $29.99, $79.99, $79.99 | n/a, for reference |

Ratings (not prices, and dated "9 November" in the post, so informational only): NailKeeper 280 ratings, average 4.45 (post: 277 / 4.5); Nailit 15 / 4.53 (post: "4.5 from 14 ratings"); Quitzilla 1,579 / 4.78 (post: "4.8 from 1,565"). The others are unchanged.

## 4. Task B: AAD finger-tape source

URL: `https://www.aad.org/public/everyday-care/nail-care-secrets/basics/stop-biting-nails`. It answered HTTP 200 to curl with a Chrome UA and was not blocked. Page title "How to stop biting your nails", heading "How to stop biting your nails: Dermatologists' tips".

The tips list is introduced with "dermatologists recommend the following tips:". The tape sentence sits under the tip "Paint or cover your nails.":

> "Paint or cover your nails. You are less likely to bite your nails if they look nice, or your spend money to get them done in a salon. Alternatively, you can also cover your nails with tape or wear gloves to prevent biting."

The sentence verbatim: **"Alternatively, you can also cover your nails with tape or wear gloves to prevent biting."** ("your spend money" is the AAD's own typo, in the sentence before.)

Date: **"Last updated: 12/4/24"**. Byline: "Written by: Loren Bullock". Reviewers: "Roopal Kundu, MD, FAAD", "Sanna Ronkainen, MD, FAAD", "Ata Moshiri, MD, MPH, FAAD", "Desmond Shipp, MD, FAAD", "Darrell S Rigel, MD, FAAD", "William Warren Kwan, MD, FAAD", "Omolara Olowoyeye, MD, FAAD". The page has no JSON-LD datePublished or dateModified.

The held edit's wording, "The American Academy of Dermatology lists covering your nails with tape or wearing gloves among its tips", is supported by the source.
