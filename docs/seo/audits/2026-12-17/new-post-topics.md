# New blog post topics, 2026-12-17

Read-only research. Google Search Console (property `sc-domain:stopbiting.today`, Web search) was read in the owner's Chrome on 2026-12-17. Nothing was changed, submitted or requested in Search Console.

## Data read

- **Queries, last 3 months** (2026-09-16 to 2026-12-15): 305 clicks, 48.1K impressions, CTR 0.6%, average position 9.4, 932 query rows. The table was set to 500 rows and sorted by clicks then impressions. Page 1 ran down to queries with 1 impression, so every query with 3 or more impressions is in `gsc-queries-3m.tsv` (295 rows). That file is complete for that threshold.
- **Queries, last 28 days** (2026-11-18 to 2026-12-15): 118 clicks, 22.6K impressions, CTR 0.5%, average position 9.9, 645 query rows. Read at 500 rows. It shows the same clusters as the 3-month table and no new topic cluster. The one notable trend is that "scratching gums with nails" had 44 of its 88 three-month impressions in these 28 days, at position 41.6.
- **Pages, last 3 months**: 225 URLs, read at 500 rows (figures quoted below).
- **Ranking URL per cluster**: Performance was filtered with `query=*<term>` and broken down by page.
- **Caveat**: the named queries add up to a small fraction of the 48.1K impressions, because Google hides anonymised queries. Every count below is a floor.

### /blog/swallowing-fingernails, 28 days vs previous 28 days

From the Compare view, filtered to the page:

| | Clicks | Impressions | CTR | Avg position |
|---|---|---|---|---|
| Last 28 days | 3 | 1.28K | 0.2% | 9.5 |
| Previous 28 days | 0 | 1.14K | 0% | 10.8 |

Over 3 months the page had 4 clicks, 2.55K impressions (the Pages tab shows 2,551) and position 10.3, across 115 queries.

## Method

1. Grouped the GSC queries (impressions ≥ 3) into clusters.
2. Checked each cluster against all 188 posts in `src/data/blogPosts.ts`. The check covered post bodies as well as titles (grep for the key terms). It also covered `/compare/*` (12 pages), `/solutions/*`, `/features/*` and `/tools/*`.
3. Kept only clusters whose intent no existing page answers directly.
4. Added People Also Ask (PAA) questions only where I read the question text on a Google results page in the owner's Chrome. Those results pages were personalised (signed in, `hl=en`).
5. Added buyer-intent topics only where they are not already covered by a compare page or the apps/products posts.

**Evidence labels:** **GSC** = the query appears in the 3-month table. **PAA** = I read the question on Google. **SERP** = visible on a Google results page (organic result or "People also search for"). Where there is no GSC evidence, the row says so.

## Honest summary

The site is saturated: 188 posts already cover almost every GSC cluster.

- **Strong (GSC-backed gap):** rows 1 to 4.
- **Moderate:** rows 5 to 7.
- **Weak, kept to fill the 14:** rows 8 to 14. Each has a real duplicate or thin-evidence risk.

If 10 must be written, write 1 to 7 and pick three from 8 to 10. Rows 11 to 14 should become sections in existing posts, not new posts. The bigger traffic lever is refreshing on-topic posts that rank badly (see "Refresh notes" at the end), not adding new ones.

## Ranked candidates

| # | Slug | Working title | Evidence | Primary query (3m GSC) | Current ranking URL | Duplicate risk |
|---|---|---|---|---|---|---|
| 1 | `scratching-gums-with-fingernails` | Scratching or Picking Your Gums With Your Fingernails: What It Does and How to Stop | GSC + PAA | "scratching gums with nails" 88 impr, pos 55.5 (28d: 44 impr, pos 41.6) | /blog/nail-biting-gum-disease (cluster 108 impr, pos 52.0) | Low |
| 2 | `nail-glue-in-mouth` | Nail Glue in Your Mouth or Swallowed: Is It Dangerous and What to Do | GSC + PAA | "what happens if you eat nail glue" 6 impr, pos 12.0 | /blog/swallowing-nail-polish-biting (cluster 37 impr) | Low |
| 3 | `toenail-picking` | Picking Your Toenails: Why It Happens, What It Damages, How to Stop | GSC + PAA + SERP | "toe picking" 4 impr, pos 66.2; "picking toenails" 3, pos 62.7 | /blog/nail-and-cuticle-picking (pos 58 to 73) | Low to medium |
| 4 | `bitten-nail-too-short-hurts` | Bit Your Nail Too Short and It Hurts? What to Do Today | GSC + PAA | "short bitten nails" 5 impr, pos 24.8 | /blog/nail-biting-short-nails-trimming (pos 46) | Low |
| 5 | `how-long-toenails-take-to-grow-back` | How Long Do Toenails Take to Grow Back After Biting or Picking? | GSC | "how long does it take for a nail to regrow" 11 impr, pos 7.8 | /tools/nail-growth-timeline-calculator | Medium (tool page) |
| 6 | `raylex-pen-nail-biting` | Raylex Pen for Nail Biting: What It Is, What It Contains, How It Compares | SERP only (buyer) | No GSC impressions in the 3-month table | none | Low |
| 7 | `free-vs-paid-ways-to-stop-nail-biting` | Free Ways to Stop Nail Biting vs Paid Tools: What You Get for the Money | Weak GSC + SERP (buyer) | "best product to stop nail biting" 2 impr, pos 14.5 | homepage / best-apps | Medium to high |
| 8 | `nail-picking-adhd-autism` | Is Nail Picking an ADHD or Autism Trait? What Is and Is Not Known | PAA only | No GSC impressions in the 3-month table | none | Medium |
| 9 | `shortened-nail-bed-after-biting` | Can a Shortened Nail Bed Grow Back After Years of Biting? | Weak GSC | "nail bed regrowth after biting" 2 impr, pos 21.0 | grow-nails / tool | Medium to high |
| 10 | `bitten-nails-recovery-stages` | Nail Biting Recovery: What Your Nails Look Like Week by Week | Weak GSC + SERP | "nail biter recovery" 5 impr, pos 7.2 | /blog/grow-nails-after-nail-biting | High |
| 11 | (section) fingernail stuck in throat | Fingernail Stuck in Your Throat: What to Do | Weak GSC | "fingernail stuck in throat" 2 impr, pos 26.5 | /blog/swallowing-fingernails | High: make it a section |
| 12 | (section) scraping teeth with fingernails | Is It Bad to Scrape Your Teeth With Your Fingernails? | PAA only | none | none | Merge into #1 |
| 13 | (section) fingernail picking and OCD | Is Fingernail Picking OCD? | PAA only | none | none | Merge into #3 / ocd-connection |
| 14 | (section) nail glue on teeth and lips | Getting Nail Glue Off Teeth and Lips | SERP only | none | none | Merge into #2 |

## Candidate details

### 1. `scratching-gums-with-fingernails`
- **GSC evidence:** "scratching gums with nails" 88 impressions, position 55.5 (3 months); 44 impressions, position 41.6 (28 days). The whole `*gum` cluster is 108 impressions, all landing on /blog/nail-biting-gum-disease at average position 52.0.
- **Related queries:** "fingernails in gums" 6 (35.3), "picking gums with fingernail" 4 (47.0), "scratched my gums with fingernail" 4 (48.5), "fingernail stuck in gum" 2 (25.0), "fingernail stuck in gums" 2 (29.5).
- **PAA (read):**
  - "I scratched my gums with my fingernail. What should I do?"
  - "Is fingernail picking OCD?"
  - "Is it okay to scrape your teeth with your fingernails?"
- **Link from:** nail-biting-gum-disease, nail-biting-teeth-damage, nail-biting-braces.
- **Link to:** bfrb-guide, nail-biting-dermatophagia, nail-biting-vs-cheek-biting, nail-and-cuticle-picking, habit-reversal-training-guide.
- **Why not a duplicate:** nail-biting-gum-disease asks whether biting causes gum disease. It mentions scratching in a single sentence (the 2024 case). This intent is a self-inflicted gum injury from scratching or picking, a BFRB, plus first aid. Google already ranks the gum-disease page for it, but only around position 50.
- **Sources (opened):**
  - Dilsiz A, Aydin T. Self-Inflicted Gingival Injury Due to Habitual Fingernail Scratching: A Case Report with a 1-Year Follow Up. Eur J Dent 2009. https://pmc.ncbi.nlm.nih.gov/articles/PMC2676076/
  - Ghanim D, Llewellyn SR, Khodaee M. Embedded fingernail in the gingival sulcus of a boy. BMJ Case Rep 2020. PMID 32513771, https://doi.org/10.1136/bcr-2020-235746 (metadata read via PubMed; no abstract).
  - Maalem D et al. Gingival Recession in Primary Maxillary Incisors due to Fingernail Scratching: A Rare Case Report. Case Rep Dent 2024. PMID 39104910, https://doi.org/10.1155/2024/2278083

### 2. `nail-glue-in-mouth`
- **GSC evidence:** the `*glue` cluster is 37 impressions over 3 months, all landing on /blog/swallowing-nail-polish-biting.
  - "what happens if you eat nail glue" 6 (12.0)
  - "what happens if u eat nail glue" 5 (9.4)
  - "can nail glue kill you if you eat it" 5 (10.4)
  - "can nail glue kill you if it gets in your mouth" 4 (10.0)
  - "is nail glue toxic to eat" 3 (10.7)
  - "what do i do if i get nail glue in my mouth" 2
  - "swallowed nail glue" 2 (20.5)
- **PAA (read):**
  - "Is nail glue toxic in your mouth?"
  - "What to do if you got nail glue in your mouth?"
  - "What happens if you ingest a little bit of nail glue?"
  - "What happens if nail glue gets on your lips?"
- **Audience:** biters who switched to press-on or acrylic nails as a barrier.
- **Link from:** press-on-nails-to-stop-nail-biting, acrylics-to-stop-nail-biting, swallowing-nail-polish-biting.
- **Link to:** uv-nail-lamps-safety, nail-biting-gel-manicure, products-to-stop-nail-biting.
- **Why not a duplicate:** swallowing-nail-polish-biting covers dried polish, acetone remover and acetonitrile glue *remover*. It does not cover cyanoacrylate glue itself. The 7 "glue" mentions in blogPosts.ts are about remover, acrylate allergy or glue overlays as a barrier.
- **Sources (opened):**
  - Poison Control (National Capital Poison Center). Is super glue toxic? https://www.poison.org/articles/super-glue (it does not discuss nail glue specifically).
  - Carstairs SD et al. Sticky situations: cyanoacrylate exposures reported to a poison control system. Clin Toxicol 2017. PMID 28535077, https://doi.org/10.1080/15563650.2017.1327067 (893 cases, 337 ingestions, no major effects or deaths).
  - Yilmaz T, Yilmaz G. Accidental cyanoacrylate glue ingestion. Int J Pediatr Otorhinolaryngol 2005. PMID 15885341, https://doi.org/10.1016/j.ijporl.2005.01.008
- **Writer caution:** a separate case report (PMID 21324579, laryngeal cast) involved an intentional ingestion. Use it only as a red-flag example.

### 3. `toenail-picking`
- **GSC evidence:**
  - "toe picking" 4 (66.2)
  - "picking toenails" 3 (62.7)
  - "picking toenails off" 3 (58.0)
  - "toe nail picking" 3 (73.0)
  - The wider `*picking` cluster is 98 impressions, of which /blog/nail-and-cuticle-picking has 86 at position 59.9. That post contains zero mentions of "toe".
- **PAA (read on "picking toenails"):**
  - "Why do I compulsively pick my toenails?"
  - "Is picking nails an autistic trait?"
  - "Do I have ADHD if I pick my nails?"
  - "Is onychotillomania a mental illness?"
- **People also search for:** "picking toenails until they bleed", "how to stop picking toenails", "onychotillomania toenails".
- **Link from:** nail-and-cuticle-picking, nail-biting-toenails.
- **Link to:** nail-biting-fungal-infection, nail-biting-paronychia, bfrb-guide, nail-biting-vs-skin-picking.
- **Why not a duplicate:** the onychotillomania post is about fingers and cuticles. The toenail-biting post is about biting, not picking or tearing.
- **Sources (opened):**
  - Snorrason I, Woods DW. Nail picking disorder (onychotillomania): a case report. J Anxiety Disord 2014. PMID 24291396, https://doi.org/10.1016/j.janxdis.2013.10.004 (the abstract defines it as finger- or toenail picking).
  - Sidiropoulou P et al. Onychotillomania: A Chameleon-Like Disorder. Skin Appendage Disord 2019. PMID 30815444, https://doi.org/10.1159/000489941
  - NHS. Ingrown toenail. https://www.nhs.uk/conditions/ingrown-toenail/ ("do not pick at your toe or toenail").
  - TLC Foundation for BFRBs. Nail Picking. https://www.bfrb.org/nail-picking (no toenail mention).

### 4. `bitten-nail-too-short-hurts`
- **GSC evidence:**
  - "short bitten nails" 5 (24.8)
  - "stubby nails from biting" 3 (38.7)
  - "nails bitten to the quick" 3 (46.0), landing on nail-biting-short-nails-trimming, which has no "quick", "hurt" or "pain" mentions
  - "bite my nails too short and hurts" 2 (38.5)
- **PAA (read on "bitten nails"):**
  - "How to cure bitten nails?"
  - "Are bitten nails permanently damaged?"
  - On that results page, the AI Overview leads with protecting the raw nail bed.
- **Link from:** nail-biting-short-nails-trimming, grow-nails-after-nail-biting, nail-biting-cuticle-damage.
- **Link to:** nail-biting-paronychia, nail-biting-hangnails, nail-biting-finger-tape, nail-care-routine-for-nail-biters.
- **Why not a duplicate:** existing posts treat short nails as a deterrent or discuss long-term damage. None gives same-day care for a painful, over-bitten nail, or the signs of infection.
- **Sources (opened):**
  - Baghchechi M, Pelletier JL, Jacob SE. Art of Prevention: The importance of tackling the nail biting habit. Int J Womens Dermatol 2020. https://pmc.ncbi.nlm.nih.gov/articles/PMC7497389/ (covers protective bandaging for damaged fingers and prompt treatment of paronychia).
  - American Academy of Dermatology. How to stop biting your nails. https://www.aad.org/public/everyday-care/nail-care-secrets/basics/stop-biting-nails
  - DermNet. Onychophagia. https://dermnetnz.org/topics/onychophagia

### 5. `how-long-toenails-take-to-grow-back`
- **GSC evidence:** "how long does it take for a nail to regrow" 11 (7.8); "rate of toenail growth" 2 (7.5). The `*regrow` cluster is 14 impressions, 12 of them on /tools/nail-growth-timeline-calculator (9.1). The audience is large: the `*toe` cluster is 271 impressions, 236 of them on /blog/nail-biting-toenails.
- **Related queries:** "how long does it take for nails to grow after biting" 2, "nail growth timeline" 2, "how long to grow nails out" 2.
- **Link from:** nail-biting-toenails, toenail-picking (#3).
- **Link to:** /tools/nail-growth-timeline-calculator, grow-nails-after-nail-biting.
- **Why not a duplicate:** grow-nails-after-nail-biting uses only the fingernail rate (3.47 mm a month). Toenails grow at about half that, and nothing on the site addresses them.
- **Risk:** it could compete with the tool page. One alternative is a toenail mode in the calculator; that is an owner decision.
- **Sources (opened):**
  - Yaemsiri S et al. Growth rate of human fingernails and toenails in healthy American young adults. JEADV 2010. PMID 19744178, https://doi.org/10.1111/j.1468-3083.2009.03426.x (toenails 1.62 mm a month vs fingernails 3.47).
  - NHS. Ingrown toenail. https://www.nhs.uk/conditions/ingrown-toenail/

### 6. `raylex-pen-nail-biting` (buyer intent)
- **GSC evidence:** no GSC impressions in the 3-month table.
- **SERP evidence:** raylex.com is an organic result on page 1 for "nail biting app", a query with 44 GSC impressions at position 24.8. Its "People also search for" list includes "Raylex nail biting pen review", "…price" and "…how to use". Pharmacy listings show prices of about EUR 20 to 23.
- **Link from:** best-apps-to-stop-nail-biting, bitter-nail-polish-review, products-to-stop-nail-biting.
- **Link to:** /compare/bitter-polish-alternative, stop-biting-vs-mavala-stop.
- **Why not a duplicate:** Raylex has zero mentions anywhere in src/data. The site already has a blog-format "vs" post for a polish brand (stop-biting-vs-mavala-stop), so there is precedent. The owner could instead make it a /compare page.
- **Sources (opened):**
  - Raylex. https://www.raylex.com/ (the manufacturer, not authoritative; its homepage lists no ingredients; product pages seen in the results mention denatonium benzoate and biotin, but I did not open them).
  - Baghchechi 2020, PMC7497389 (bitter agents; avoid aversive methods where a compulsive disorder underlies the habit).
  - AAD stop-biting page (above).

### 7. `free-vs-paid-ways-to-stop-nail-biting` (buyer intent)
- **GSC evidence:** "best product to stop nail biting" 2 (14.5), "best way to stop biting nails" 3 (21.7), "nail biting app" 44 (24.8). The `*biting app` cluster is 71 impressions: homepage 40 at 22.7, best-apps 29 at 13.3.
- **SERP evidence:** "nail biting app free" appears in "People also search for".
- **Link from:** best-apps-to-stop-nail-biting, how-to-choose-nail-biting-treatment.
- **Link to:** /pricing, /tools/nail-biting-tracker-printable, nail-biting-fsa-hsa, nail-biting-app-vs-therapy.
- **Duplicate risk:** medium to high. It overlaps how-to-choose-nail-biting-treatment (a decision framework), nail-biting-cost (the cost of the habit) and best-nail-biting-remedies. Write it only with a strict cost-per-method angle.
- **Sources (opened):**
  - AAD stop-biting page.
  - Baghchechi 2020, PMC7497389.
  - NHS. Skin picking disorder. https://www.nhs.uk/mental-health/conditions/skin-picking-disorder/ (CBT with habit reversal is available through NHS services).

### 8. `nail-picking-adhd-autism`
- **Evidence:** PAA only; no GSC impressions in the 3-month table. Questions read: "Is picking nails an autistic trait?" and "Do I have ADHD if I pick my nails?" A PubMed search for BFRB + ADHD + autism + nail returned 0 results, so the evidence is thin.
- **Duplicate risk:** medium. nail-biting-adhd, nail-biting-autism and nail-biting-stimming cover biting. This post would cover picking only. Consider making it a section of #3 instead.
- **Sources (opened):** bfrb.org/nail-picking, Snorrason & Woods 2014 (PMID 24291396), NHS skin picking disorder.

### 9. `shortened-nail-bed-after-biting`
- **GSC evidence:** "nail bed regrowth after biting" 2 (21.0), "nails grow upwards after biting" 2 (26.0), "short bitten nails" 5 (24.8).
- **Evidence gap:** a PubMed search for hyponychium + onychophagia returned 0 results. DermNet's onychophagia page does not list nail-bed shortening.
- **Duplicate risk:** medium to high. It overlaps grow-nails-after-nail-biting (which cites Lee & Lipner on nail-bed keratinisation) and does-nail-biting-cause-permanent-damage.
- **Sources (opened):** DermNet onychophagia, Yaemsiri 2010, Baghchechi 2020.

### 10. `bitten-nails-recovery-stages`
- **GSC evidence:** "nail biter recovery" 5 (7.2), "biting nails recovery" 3 (56.0), "nail biting progress" 2 (62.5).
- **SERP evidence:** "Bitten nails before and after" appears in related searches.
- **Duplicate risk:** high. grow-nails-after-nail-biting has 2,575 impressions at 0.4% CTR, so improving that post is the better move. Any photos must be of nails only, with no biting shown.
- **Sources (opened):** Yaemsiri 2010, AAD stop-biting page, DermNet.

### 11 to 14. Sections, not posts
- **11. Fingernail stuck in throat:** 2 impressions, position 26.5, on /blog/swallowing-fingernails. That post has no "throat" or "choke" mention. Add a short section there.
- **12. Scraping teeth with fingernails:** a PAA question. Answer it inside #1.
- **13. Is fingernail picking OCD?:** a PAA question. Answer it inside #3, and link to nail-biting-ocd-connection.
- **14. Nail glue on teeth and lips:** answer it inside #2. Poison Control says saliva loosens the glue over hours to a couple of days.

## Rejected (covered or junk)

- **Worms and pinworms, cancer, self-harm, eating nail polish, swallowing fingernails, toenail biting, vitamin deficiency, finger tape, smartwatch, UV lamps, onycholysis, habit tic, herpetic whitlow, germs under nails:** each has a dedicated post that ranks around positions 5 to 12. These need CTR work, not new posts.
- **Drinking nail polish remover** (~25 impressions, position 35, on swallowing-nail-polish-biting): already covered at length inside that post (acetone and acetonitrile case reports).
- **Appendicitis from swallowed nails:** covered inside swallowing-fingernails (Pagacz 2020 case).
- **Biting a toenail with fungus** (11 impressions, position 10.6): covered in nail-biting-toenails and nail-biting-fungal-infection.
- **Junk:** "bitesolgemokz" (~103 impressions; Google reads it as a typo, and no real entity exists); "does nipping cause cancer" (92 impressions; unclear meaning, and it already lands on nail-biting-cancer); brand and name queries; one-impression AI-mode follow-up fragments; non-English queries.
- **"habitual bitten review", "disarm/interrupt/annoy bite online":** a Google check for "habitual bitten review" returned results about oral-mucosa (cheek) biting, not a product. Not a topic.

## Refresh notes (on-topic pages that rank badly; not new-post gaps)

| Page | 3-month figures | Note |
|---|---|---|
| nail-biting-in-children | 296 impressions, position 21.0; "childhood nail biting" 22 at 76.8; "nail biting in children" 12 at 74.8 | Head-term mismatch; rework the title and H1 |
| nail-and-cuticle-picking | 203 impressions, position 42.3; "onychotillomania" 32 at 23.1; "nail picking" 23 at 63.7 | Add "nail picking" phrasing |
| how-to-stop-nail-biting | 203 impressions, position 32.9 | The pillar page ranks below its spokes |
| nail-biting-anxiety-treatment, best-nail-biting-remedies | Therapy queries ("nail biting therapy" 24 at 46.2) land here | online-therapy, cbt and finding-a-therapist exist; strengthen internal links to them |
| habit-reversal-training-guide | 469 impressions, position 17.0; "habit reversal training for nail biting" 15 at 31.7 | |
| nail-biting-gum-disease | 216 impressions, position 32.1 | Will improve once #1 takes the scratching intent |
| grow-nails-after-nail-biting | 2,575 impressions, CTR 0.4% | Title and description CTR |
| swallowing-nail-polish-biting | 7,585 impressions, CTR 0.4% | The biggest page on the site; title and description CTR |
