# Off-site kit check, 2026-12-17

Read-only check of `docs/off-site-kit/*.md` against the live site and `src/data/comparePages.ts`. Nothing was sent, submitted or edited outside this report.

## Live facts (curl -sL, 2026-12-17)

From https://stopbiting.today/pricing and https://stopbiting.today/llms.txt:

- 3-day free trial, no credit card, full detection and tracking.
- Monthly $2.99/month. Yearly $29.00/year (about $2.42/month, 19% less than monthly), adds priority support. Lifetime $99.00 paid once, no renewals, "for as long as Stop Biting is offered", chosen in the app after the trial.
- Payments through Paddle. Cancel anytime; full refund on request within 14 days of first payment.
- Platforms: "any modern browser with a webcam, as a no-install PWA, on Mac or Windows". No OS version minimum is stated anywhere on the site.
- Phone: `/features/phone-companion` is live and in llms.txt. On a phone you sign in and log "I bit" / "I feel an urge" in two taps, see streak and recent entries, add to home screen. No camera and no detection on the phone; "The alarm needs a laptop or desktop with a webcam".
- Accounts: home page says "Sign in with Google"; FAQ "Do I need a Google account?" says accounts are created through Google sign-in.
- Founder: /about says Igor "bit his nails for over 20 years".

Every Stop Biting price line in the kit ($2.99/mo, $29/yr, $99 once, 3-day trial, no card) matches the live site. The stale lines are about the phone, platform minimums, the trial's sign-in requirement, and competitor facts.

## Stale or inaccurate lines

| # | File:line | Kit text | Live / repo source of truth | Severity |
|---|---|---|---|---|
| 1 | alternativeto-listing.md:71-72 | "Mac (macOS 12+)", "Windows (Windows 10+)" | Site states no OS minimum: "any modern browser with a webcam ... on Mac or Windows" (llms.txt:20). Unsourced requirement in a public listing. Use "Web / Mac / Windows (browser)" | Medium |
| 2 | reddit-and-community-drafts.md:10 (fact sheet) | "Web app / PWA only ... It does not work away from a computer." | Phone companion is live: log bites and urges on a phone, no detection there. Suggest "The alarm needs a computer with a webcam; on a phone you can only log." | Medium |
| 3 | reddit-and-community-drafts.md:82 | "If you bite on the train, in bed on your phone ... it does nothing for you there." | Same: the alarm does nothing there, but the phone view logs those bites. | Medium |
| 4 | reddit-and-community-drafts.md:105 | "computer-only (no phone use, no away-from-desk biting)" | "no phone use" is now wrong; phone logging exists. | Medium |
| 5 | reddit-and-community-drafts.md:127 | "It does nothing on your phone or away from a screen." | Phone view logs bites/urges and shows the streak. | Medium |
| 6 | roundup-targets-2026-11-11.md:79, 83, 87, 91, 95 | "It does nothing away from a computer" | True for detection, not for logging. Suggest "The alarm only works at a computer". | Low |
| 7 | reddit-and-community-drafts.md:93, 187; product-hunt-launch.md:81, 130; directories.md:14; alternativeto-listing.md:58 | "3-day free trial, no credit card" (no mention of sign-in) | Trial needs a Google sign-in (home page, FAQ). reddit-and-community-drafts.md:171 itself says Show HN wants "what the trial requires" stated, so the Show HN draft (187) should add "Google sign-in". | Low (Show HN: Medium) |
| 8 | outreach-templates.md:86 | "It's freemium: there's a free 3-day trial (no card), then paid plans" | There is no free tier; it is a free trial then paid. Drop "freemium". | Low |
| 9 | outreach-templates.md:117 | "subscription app with a free trial" | A $99 one-time Lifetime plan also exists. "paid app with a free trial" is accurate. | Low |
| 10 | reddit-and-community-drafts.md:13, 73, 79, 103, 118 | "20 years" | /about: "over 20 years". Other drafts say "about 20" or "over 20". Harmless, but align to "over 20". | Low |
| 11 | product-hunt-launch.md, directories.md, alternativeto-listing.md (descriptions) | No mention of the phone companion or refund policy | Omission, not an error: the phone log and 14-day refund are now selling points on the live site. | Low |

### Competitor facts vs `src/data/comparePages.ts`

| # | File:line | Kit text | comparePages.ts | Severity |
|---|---|---|---|---|
| 12 | roundup-targets-2026-11-11.md:17 | "our compare page (src/data/comparePages.ts, verified 2026-09-10) still says nailedapp.io advertises $4.99, so re-verify that row" | Done. Compare now says Nailed is free on nailedapp.io and the Mac App Store, checked 11 Nov 2026, macOS 13+ and Apple M1 or later (comparePages.ts:863-906, 988-997). Note is obsolete. | Medium (contradicts repo) |
| 13 | roundup-targets-2026-11-11.md:100 | "Nailed: ... the kit and compare pages say $4.99 one-time. Re-check on the App Store listing." | Same as 12: compare pages say free. | Medium |
| 14 | alternativeto-listing.md:92 | Nailed "... it advertised $4.99 one-time in Aug-Sep 2026, and our compare page says so" | Compare page no longer says $4.99; it says free. Also omit-worthy: kit lacks the macOS 13 / Apple M1 requirement that compare now states. | Medium |
| 15 | roundup-targets-2026-11-11.md:102 | HabitCam "(Windows and Linux, 7-day trial then a one-time $69 per a search listing)" | comparePages.ts:627, 1113-1147: lifetime license $19.99 launch special, regularly $39.99, one device, 7-day trial, no card (site read 13 Oct 2026). $69 conflicts. | Medium if quoted |
| 16 | alternativeto-listing.md:93 | SmartBehavior "Mobile (iPhone/Android) detection app" | comparePages.ts:929-949: native iOS, Android and Windows apps; iPad app runs on Apple Silicon Macs; US App Store $4.99 (17 Nov 2026). Kit leaves out Windows. | Low |
| 17 | alternativeto-listing.md:21; roundup-targets-2026-11-11.md:101 | Hands Off "subscription (~$3/month shown)"; "the kit says about $3/month" | comparePages.ts:517, 791-831: €2.99/month, 3 days free, no annual plan. Line 21 quotes AlternativeTo's display, so fine as a quote, but do not repeat "$3" in outward copy. | Low |
| 18 | sameAs-expansion.md:14-20 ("Where the schemas live today") | Person sameAs `['https://github.com/gazivoda/nail-biting']`; /about personSchema has "NO sameAs property at all" | Live: Organization sameAs `github.com/gazivoda/nail-biting`; Person (blog and /about) sameAs `github.com/gazivoda` (server.js:1255, 2226). Table is stale. | Low (internal) |

Matches, no action: SkinAware/Calm Nails quotes in roundup-targets (Keen2 $169, NailKeeper $4.99 / $9.99 / $19.99, SmartBehavior $4.99) agree with comparePages.ts. product-hunt-launch.md:33 (StopBite, iPhone manual logging) has no compare-page counterpart to check.

## Status per kit file (outstanding owner actions)

No kit file records that anything was sent, submitted or posted. Two files say so explicitly; the rest have no status line at all, so the owner cannot tell from the kit what is done.

| Kit file | Status line in file | Evidence elsewhere | Outstanding owner action |
|---|---|---|---|
| product-hunt-launch.md | None. Asset table marks 5 assets "NEEDS CREATING"; launch checklist all `[ ]` | roundup-targets:13-15: a PH listing already exists (`producthunt.com/products/stop-biting`) with stale copy ("AI habit coach", "100% private", "GPT smarts"). GSC shows 4 links from producthunt.com. Live listing returned 403 today, so whether it was fixed is unverified | 1) Edit the existing PH listing to approved wording (fix first). 2) Create the 5 screenshots/video. 3) Launch. Add a status line to the file |
| alternativeto-listing.md | None ("verified August 2026", Nailed re-verified 2026-11-11) | Not seen as submitted anywhere | Fix lines 71-72, 92, 93, then register and submit; suggest alternatives to Hands Off (`hands-off-1`). Add a status line |
| directories.md | None (header "checked ... in August 2026") | None | Submit to the 7 listed directories (re-check free paths; they were verified 4 months ago). Add per-row submitted dates |
| outreach-templates.md | None | None | Fix line 86 ("freemium") and 117; send Reddit modmail and the press/organisation emails when ready. Add a sent log |
| reddit-and-community-drafts.md | "DRAFTS ONLY. Nothing here has been posted." (line 3) | GSC shows 16 links from reddit.com, origin not recorded in the kit | Update fact sheet and drafts A-C for the phone companion and Google sign-in, then modmail first, post per phase plan |
| roundup-targets-2026-11-11.md | "READ-ONLY research. Nothing was sent, submitted, or signed up for." (line 3) | competitor-llms.md (2026-12-04) still lists SkinAware omission as open | Fix notes at 17, 100, 102; decide the "[owner: confirm]" trial/reviewer code; send the 5 drafts (SkinAware, Calm Nails, Scoutforge, Dr. Allen, PeerPush) |
| sameAs-expansion.md | "DO-NOT-DEPLOY-UNTIL-REAL"; validation checklist `[ ]` | Live sameAs is GitHub only; every REPLACE-ME slot still unfilled | Add the PH product URL once its copy is fixed; LinkedIn, AlternativeTo, Crunchbase after they exist. Refresh the "today" table |

Suggestion for the kit: one shared ledger (a table at the top of each file, or one `docs/off-site-kit/STATUS.md`) with date sent, URL and outcome per target, so later checks can tell outstanding from done.
