# SERP and AI-answer re-run for the top 20 queries, 2026-12-04

**This replaces the planned 2026-11-24 and 2026-12-08 re-runs.** It repeats `../2026-11-09/serp-baseline.md` with the
same 20 queries.

**How it was captured.** The capture ran on 2026-12-04 from 23:15:31 to 23:24:14 CET (times from `date`). It used
read-only browsing in one tab of the owner's signed-in Chrome.

- **Google**: `https://www.google.com/search?q=...&hl=en&gl=us`, loaded once per query. Four pages were loaded a second
  time to read the full source panel. The browser was signed in, so results may be personalised, and Google showed a
  Search Console "Search performance for this query" card on two queries.
- **Location**: Google placed the browser in Belgrade, Serbia even with `gl=us`. The AI Overviews for acrylics and for
  treatment each include a Belgrade salon block, and the smartwatch overview mentions "shipping to Serbia vs. US".
- **No CAPTCHA** appeared.
- **AI Overview text**: unlike 11-09, the AI Overview text and its chip labels were in the page text this time, so they
  were read from there. Screenshots were used for the full source panel ("Show all").
- **Citation checks are partial unless marked "full"**. On 5 queries (1, 3, 6, 9, 11) the expanded "Show all" panel was
  read to the end. On the other 15, only the inline chips, the first three source cards and the AI Overview text were
  read. For those rows "not seen" means "not in the visible chips or first three cards; full list not read". Row 9 shows
  why this matters: our page is the last card in its panel and cannot be seen without expanding it.
- **Organic positions** are counted from the page text in order. Only web results are counted. Feature blocks are
  skipped (People also ask, forums, images, videos, products, "What people are saying"). The counting rule used on 11-09
  is not recorded, so a move of 1 to 4 places is within counting noise.
- **Perplexity: not the same condition as 11-09.** The browser was already signed in to a Perplexity account: the sidebar
  shows a profile avatar with the owner's name and an "Upgrade" button. 11-09 was logged out. Nothing was clicked, and
  there was no sign-in, sign-out or upgrade. Perplexity answered query 1. It then showed a modal reading "You've reached
  your free search limit". Query 2 sat at "Working" for over 30 seconds behind the modal. Queries 2 to 20 are therefore
  not captured. Both searches ran in the owner's account and appear in its thread history.

**Summary.** These are the same counts as 11-09.

| | 11-09 | 12-04 |
|---|---|---|
| AI Overview present | 20 of 20 (query 12 still loading) | 20 of 20 (query 12 loaded fully) |
| Stop Biting named in the overview text | none | none |
| stopbiting.today cited by the overview | not checked in full panels | at least 1 (query 9) |
| Organic result on page one | 5 | 5 |

- **Citation, query 9 ("finger tape for nail biting")**: our post is the last card in the full source panel. Its
  social-card image is also the thumbnail at the top of the overview. 11-09 read only the visible chips, so it cannot rule
  out a hidden citation then.
- **Page one is a different set of five**:
  - toenails moved from about 7th to 1st;
  - worms is new at about 7th;
  - cancer is about 6th (was about 5th);
  - tape is about 7th (was about 11th);
  - smartwatch is about 4th (was about 8th);
  - swallowing nail polish dropped off page one (was about 10th).
- **Perplexity cited us for 1 of 1 answered queries (11-09: 2 of 17)**: query 1, cancer, where our page is again the
  first source. Acrylics, the other 11-09 citation, was not captured, so it is unknown rather than lost.

| # | Query | AIO | Google AIO cites | Ours cited in AIO | "Stop Biting" named in AIO | Our organic result | Who holds the top organic spots | Perplexity | Change vs 11-09 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | can nail biting cause cancer | y | **full (9)**: UCLA Health, HealthTap, AAD, Wikipedia, ACSH, Allure, Cedars-Sinai, Harvard Health, WebMD. Text links the AAD guide | no (full) | no | about 6th, "Can Nail Biting Cause Cancer? What Studies Show - Stop Biting", snippet "Nov 9, 2026 — So the accurate answer is that cancer is not a known consequence of nail biting, and a nail cancer in someone who bites their nails is very ..." | HealthTap, Allure (2018 thumb story), ACSH, Marie Claire, UCLA Health; then Newsweek, Harvard Health | **cited, first source** (signed-in session). Sources shown: stopbiting, marieclaire +1, acsh, merckmanuals, ncbi.nlm.nih, ebsco (10 in total). Not named in the text | Same page-one result and snippet (about 5th to about 6th, noise). AIO sources now include ACSH, Cedars-Sinai, Harvard, WebMD. Perplexity cited first in both runs |
| 2 | is nail biting self harm | y | News-Medical, psychologistsnyc.com, sunflowersober.com, NIH, Wikipedia, Psychology Today; cards News-Medical, Reddit r/nailbiting, NIH PMC (+7 unread) | not seen | no | not on page 1. A Search Console card on the SERP: 90 days, 0 clicks, 111 impressions, average position 10.9 | Reddit, NIH PMC, psychologistsnyc, IOCDF, News-Medical, Wikipedia (Autophagia), Quora | not captured (free search limit) | No change on Google. Perplexity was "not cited" and is now not captured |
| 3 | can you get worms from biting your nails | y | **full (8)**: Mayo Clinic, Cleveland Clinic, Sesame Communications, CDC, NIH PMC (Hajipour 2025), YouTube doc.offcall, Cedars-Sinai, Instagram (Johns Hopkins All Children's) | no (full) | no | **about 7th**, "Does Biting Your Nails Give You Worms? Pinworm Studies", snippet "Oct 29, 2026 — Can you get pinworms from biting your nails? Possibly, but the studies show an association, not a proven route." Search Console card: 28 days, 0 clicks, 214 impressions (+365%), average position 10.7 | Mayo Clinic, Cleveland Clinic, CDC, Sesame Communications, Instagram, NIH PMC; Wikipedia after us | not captured | **Gained page one** (was not on page 1). The snippet matches the live body lead |
| 4 | what happens if you swallow nail polish | y | CHOP, Illinois Poison Center, MedlinePlus, Poison Control; cards CHOP, Illinois PC, MedlinePlus (+3 unread) | not seen | no | **not on page 1** | MedlinePlus, CHOP, Illinois Poison Center, Poison Control, Facebook (NPIC Ireland), NIH PMC, HealthTap, Washington Poison Center | not captured (11-09 also not captured) | **Lost page one** (was about 10th with our Poison Control lead as the snippet) |
| 5 | what happens if you swallow a fingernail | y | Facebook (The Brain Maze), HealthTap, UCLA Health; text names Quora users; cards Facebook, JustAnswer, Quora (+3 unread) | not seen | no | not on page 1 | **nailedapp.io** (1st), YouTube (Mapsody, 4 days old), Instagram, Reddit r/AskDocs, NIH PMC, HealthTap, Facebook, JustAnswer | not captured (11-09 also not captured) | No change. nailedapp.io still holds 1st |
| 6 | do people bite their toenails | y | **full (10)**: Reddit r/relationship_advice, YouTube BBC (two cards), NIH PMC, The Foot Room, UCLA Health, Psychology Today, Wikipedia, Facebook (Doctor Mike), WebMD. Text names Reddit and UCLA Health | **no (full)** | no | **about 1st**, "Do People Bite Their Toenails? Yes, but Rarely" (our `seoTitle`, set in d1f2f36 on 10-27), snippet "Nov 8, 2026 — The standard review says biting usually occurs in the fingernails, as toenails are rarely bitten. A recognised but uncommon variant, ..." | stopbiting.today first; then Reddit, alluredentalspecialist, Psychology Today, TikTok, News-Medical, BabyCenter | not captured | **About 7th to 1st.** The displayed title is now our `seoTitle`; 11-09 showed "Yes, Here's What to Know". The AI Overview still does not cite us |
| 7 | how to grow nails after biting them | y | Allure, Adore Beauty, Reddit r/longnaturalnails, TikTok, ashwhite.co, YouTube (Liz Means Business), Columbia University, Atelier Anaiis, nhs.uk; cards Reddit, Allure, YouTube (+5 unread) | not seen | no | not on page 1 | Reddit, **nailedapp.io**, Quora, Allure, Facebook (builder gel group), Columbia Go Ask Alice, Atelier Anaiis | not captured | No change. AIO now readable (was "not legible") |
| 8 | nail biting vitamin deficiency | y | NewYork-Presbyterian, GoodRx, LearnSkin, YouTube (Dr. Eric Berg); cards NYP, GoodRx, Instagram (+5 unread) | not seen | no | not on page 1 | GoodRx, Nature's Best, TODAY, Semantic Scholar, Instagram, Medium, UTas repository, Healthline | not captured | No change |
| 9 | finger tape for nail biting | y | **full (13 read)**: Amazon, Reddit r/Habits, bfrbcoping.com, SkinPick, eBay, Google Shopping (PU tape ×2, ella+mila, Probelle), Facebook (Nail Biting Support Group), YouTube (AAD), **stopbiting.today** (last). Text names Amazon, BFRB Coping, ella+mila, Probelle | **yes (full)**: last card "Finger Tape for Nail Biting: How to Use It - Stop Biting", plus our social-card image as the overview's lead thumbnail (alt "Finger Tape for Nail Biting: How to Use It \| Stop Biting") | no (the text never names us; the brand appears only in the cited card and the image alt) | about 7th, "Finger Tape for Nail Biting: How to Use It - Stop Biting", snippet "Oct 29, 2026 — Tape is meant to work through interruption: the texture is wrong, the sensation is unexpected, and the sequence is supposed to stall before the ..." | Amazon, Reddit, Amazon, bfrbcoping, eBay, Walmart (only 7 result pages offered) | not captured | **Now cited in the AIO** (11-09 read visible chips only, so a hidden citation then cannot be ruled out). Organic about 11th to about 7th (noise) |
| 10 | acrylic nails to stop nail biting | y (below the first organic result) | Reddit r/Nails, Instagram (Suzie), Byrdie, Into The Gloss (quoted); cards include fresha.com (a Belgrade salon) and Google Shopping (Orly, ella+mila) | not seen | no | not on page 1 | Reddit, Byrdie, Facebook, Amazon, TikTok, Quora, Tiptend, c-livia.com, Into The Gloss | not captured | Google unchanged. Perplexity was **cited** on 11-09 and is now not captured (unknown, not lost) |
| 11 | smartwatch for nail biting | y | **full (7, second load)**: Apple (BiteLess), HabitAware, HabitAware Keen2, Google Play (WatchGuard), skinawareapp.com, Amazon (Keen2), EBSCO. Text names HabitAware Keen2 ($199 from $378), Keen3 "shipping January 2027", BiteLess, WatchGuard; the first load also named KeenLite | no (full) | no | about 4th, "Nail Biting Wearables: Smartwatch Detection", snippet "Jul 16, 2026 — Wrist-worn wearables are an emerging way to catch nail biting through motion sensing. identify nail biting visually, tracking hand and face ..." (see "What changed", item 5) | HabitAware, HabitAware Keen2 product ($169, out of stock), BiteLess App Store; after us skinawareapp, social-dynamics.net, WatchGuard (Google Play), EBSCO, Amazon | not captured | About 8th to about 4th (within noise). NailGuard not seen this time; WatchGuard (Wear OS) is new in both the overview and the organic results |
| 12 | nail biting app | y (loaded) | Google Play, Apple (×3), jamanetwork.com; text names NailKeeper, CalmNails, Nailit, "Nailed (for Mac detection)", Streaks, Loop Habit Tracker; cards jamanetwork, Google Play NailKeeper, Apple CalmNails (+4 unread) | not seen | no | not on page 1 | NailKeeper (Google Play, App Store), Reddit r/SideProject (StopBite), Nailit (App Store), nailkeeper.app, calmnails.com, SkinAware roundup (Aug 22, 2026), CalmNails (App Store) | not captured | The overview loaded fully this time and names Nailed, a desktop competitor. No change for us |
| 13 | how to stop nail biting | y | AAD, WebMD, YouTube (AAD, Dr. Jen Caudle), NIH, Reddit r/LifeProTips; cards AAD, Reddit, NIH PMC (+5 unread) | not seen | no | not on page 1 | Reddit, AAD, Substack (Burgert), NIH PMC, Manucurist (Nov 17, 2026), WebMD, Kaiser | not captured | No change |
| 14 | why do people bite their nails | y | Houston Methodist, WebMD, NIH, UCLA, MyHealth Alberta, Healthline; text names r/nailbiting; cards Houston Methodist, WebMD, UCLA (+9 unread) | not seen | no | not on page 1 | WebMD, Houston Methodist, NIH PMC, Healthline, Reddit, BabyCenter, YouTube (Oxford), UCLA | not captured | No change |
| 15 | nail biting | y | NIH, WebMD, The Institute of Living, Nationwide Children's, TLC Foundation, AAD, Wikipedia, DermNet; cards Wikipedia, NIH PMC, WebMD (+7 unread) | not seen | no | not on page 1 | Wikipedia, NIH PMC, WebMD, AAD, DermNet, Cleveland Clinic Newsroom | not captured | No change |
| 16 | nail biting treatment | y | AAD, WebMD, Reddit, Target, Nationwide Children's, Cleveland Clinic, UCLA; Belgrade salon block; cards jamanetwork, AAD, Cleveland Clinic (+8 unread) | not seen | no | not on page 1 | AAD, Reddit, NIH PMC, Amazon, Cleveland Clinic, Nationwide Children's | not captured | No change |
| 17 | habit reversal training for nail biting | y | Cleveland Clinic, Nationwide Children's, Luke R. Allen PhD, Free from BFRB, NIH PMC; cards NIH PMC, Cleveland Clinic, Nationwide (+6 unread) | not seen | no | not on page 1 | Cleveland Clinic, NIH PMC, Nationwide Children's, Luke R. Allen PhD, **onepageforward**, **StopBite app blog (Nov 2, 2026)**, Impact CE, Manhattan Psychology Group, behaviortherapynyc | not captured | No change. Tiptend not seen; StopBite blog still on page 1 |
| 18 | nail biting in children | y | Kaiser, Nationwide Children's, University of Utah Health, Substack (Burgert), NIH; cards Nationwide, Kaiser, NIH PMC (+4 unread) | not seen | no | not on page 1 | Nationwide Children's, Kaiser, NIH PMC, MyHealth Alberta, Substack, HealthyChildren.org, University of Utah Health, BabyCenter | not captured | No change |
| 19 | onychophagia | y | DermNet, NIH, Kaiser, Psychology Today, UCLA, Wikipedia; cards DermNet, NIH PMC (Lee 2022), Psychology Today (+8 unread) | not seen | no | not on page 1 | DermNet, Psychology Today, NIH PMC (Lee 2022), Wikipedia, UCLA, Cigna, NIH PMC (Ghanizadeh), AAD | not captured | No change |
| 20 | bitter nail polish to stop nail biting | y | product cards Orly No Bite, ella+mila, Mavala Stop; Allure, orlybeauty.com; cards Allure, orlybeauty, Google Shopping ella+mila (+3 unread) | not seen | no | not on page 1 | Amazon, orlybeauty.com, Manucurist, Allure, Reddit, Mavala | not captured (11-09 also not captured) | No change |

## What changed

1. **The toenails post moved to about 1st** for "do people bite their toenails". Google shows our `seoTitle` ("Do People
   Bite Their Toenails? Yes, but Rarely", from d1f2f36 on 10-27). Its AI Overview has 10 sources and still does not cite
   us.
2. **The tape post is cited in the AI Overview** for "finger tape for nail biting". It is the last of about 13 source
   cards, and its social-card image is the overview's lead thumbnail. The overview text names Amazon, BFRB Coping,
   ella+mila and Probelle, not Stop Biting.
3. **The worms post reached page one (about 7th)** and the swallowing-nail-polish post left it (was about 10th). The
   page-one count is unchanged at 5.
4. **No AI Overview names Stop Biting.** The "nail biting app" overview, which was still loading on 11-09, now names
   NailKeeper, CalmNails, Nailit and Nailed (a Mac detection app), plus two general habit trackers.
5. **Snippet defect on our own page, query 11.** For "smartwatch for nail biting" Google shows "Wrist-worn wearables are
   an emerging way to catch nail biting through motion sensing. identify nail biting visually, tracking hand and face
   ..." with the date "Jul 16, 2026".
   - The first sentence is the post's meta description (`src/data/blogPosts.ts` line 4711).
   - The lowercase fragment after it is cut from mid-sentence in the body (line 4725, "Webcam-based detection tools
     (like MediaPipe-powered apps) identify nail biting visually, tracking hand and face landmarks..."). It reads as
     broken text.
   - The 11-06 lead about smartwatch apps does not appear in the snippet.
6. **Repetition in our AI Overview card, query 9.** The card's text reads "No study we found has tested finger tape for
   nail biting. No study we found has tested...". The meta description (line 6104) and the body lead (line 6113) open
   with the same five words, and Google joined them.
7. **Perplexity could not be re-measured.** On query 1, the one answer captured, our cancer page is still the first
   source. All other queries hit the free-search limit of the signed-in account.
8. **Competitor movement.** nailedapp.io still holds 1st for "swallow a fingernail" and 2nd for "grow nails after
   biting". The StopBite app blog is still on page 1 for habit reversal. WatchGuard, a Wear OS app, now appears for
   "smartwatch for nail biting". NailGuard, seen on 11-09, was not seen.
