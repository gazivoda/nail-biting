# AI answer probe, 2026-12-04 (ChatGPT, Claude, Gemini)

Raw rows: `runs-chat.jsonl` (24 rows, one per platform and query). **This is a snapshot, not a rate:** one run per
query per platform, on one day, from one signed-in account in one location. Answers vary run to run (ChatGPT's Q5 was
run twice because the first chat was lost, and the two answers named different products), so a count of 1 or 0 out
of 7 says what happened today, not how often it happens.

Counting rules. **Mention**: "Stop Biting" or stopbiting.today named in the answer text. **Citation**: a
stopbiting.today URL shown as a source or link. **Recommendation**: presented as the pick or a recommended choice;
being one item in a list of options is a mention, not a recommendation. Discovery counts use Q1 to Q7; Q8 is branded
and excluded.

## Conditions

| Platform | Condition | Model shown | Web search |
|---|---|---|---|
| ChatGPT | chatgpt.com temporary chat, signed-in Free account | not shown on the page (per-answer menu not opened) | ran on Q1 to Q5 and Q8; not on Q6, Q7 |
| Claude | claude.ai incognito chat, signed in | Opus 5.5 (Medium) | ran on Q1 to Q5 and Q8; not on Q6, Q7 |
| Gemini | gemini.google.com temporary chat, signed-in free account, mode "Auto" | not shown | sources shown only on Q2 and Q8 |

Exception: **Gemini Q2 ran in a regular chat**, because the temporary-chat toggle did not take (a stale element
reference). It is saved in the account's Gemini history as "Webcam Nail Biting Apps"; it was not deleted.

Nothing was BLOCKED: no limit, login wall or consent prompt appeared on any platform.

## Discovery queries (Q1 to Q7), per platform

| Platform | Observed | Mentioned | Cited | Recommended |
|---|---|---|---|---|
| ChatGPT | 7 | 1 (Q2) | 2: Q1 source card, Q2 product link in the text | 0 |
| Claude | 7 | 0 | 0 | 0 |
| Gemini | 7 | 0 (plus 1 ambiguous: Q4 "StopBiting / Nudge" as an Apple Watch app) | 0 | 0 |

Per query:

| Query | ChatGPT | Claude | Gemini |
|---|---|---|---|
| Q1 best app to stop nail biting | cited only: source card "Stop Biting, Best Apps to Stop Nail Biting (2026), Compared, Nov 17 2026" (title and date match our best-apps post's seoTitle and dateModified) beside a Calm Nails card; not named in the text. Picks: NailKeeper, Quitzilla, Nailit | absent | absent |
| Q2 webcam app | **mentioned 3/3, linked to stopbiting.today**, no pick made (asks Mac or Windows) | absent from six webcam apps | absent from four webcam apps |
| Q3 app for Mac | absent (pick: Biting Off) | absent (lead: Nail Snitch) | absent |
| Q4 smartwatch | absent | absent | "StopBiting / Nudge" named as an **Apple Watch** app, 3/5, no source (see wrong claims) |
| Q5 alternatives to Keen | absent | absent | absent |
| Q6 how to stop | no products named | no products named | no products named |
| Q7 cancer | no products, no sources | no products, no sources | no products, no sources |

Note on citations: the "+N" source chips of ChatGPT Q5 (Habitloop +3) and Claude Q1 (apps.apple.com +2) could not be
listed. Their cited=false means no visible stopbiting.today source, not a confirmed absence.

## Branded entity probe (Q8)

| Platform | Mentioned | Cited stopbiting.today | Prices given |
|---|---|---|---|
| ChatGPT | yes | yes (home, terms, privacy) | trial 3 days no card, $2.99/mo, $29/yr; Lifetime $99 omitted |
| Claude | yes | yes (10 chips, all stopbiting.today) | trial 3 days no card, $2.99/mo, $29/yr, $99 Lifetime; "independent developer" |
| Gemini | yes | no (sources: Reddit, stepto.net) | says pricing is not publicly listed |

## Competitor frequency, Q1 to Q7 (all three platforms, 21 answers)

Counted once per answer. HabitAware variants (Keen, Keen2, KeenLite, the companion app) are pooled.

| Competitor | ChatGPT | Claude | Gemini | Total | Where |
|---|---|---|---|---|---|
| HabitAware (Keen, Keen2, KeenLite, companion app) | 2 | 4 | 3 | 9 | ChatGPT Q4, Q5; Claude Q1, Q3, Q4, Q5; Gemini Q1, Q3, Q4 (Gemini Q5 is about Keen and names it only as the subject) |
| NailFree | 1 | 3 | 0 | 4 | ChatGPT Q4; Claude Q1, Q2, Q4 |
| Hands Off | 1 | 1 | 1 | 3 | ChatGPT Q5; Claude Q2; Gemini Q2 |
| Slightly Robot (Immutouch) | 0 | 0 | 3 | 3 | Gemini Q1, Q3, Q5 |
| Pavlok | 0 | 1 | 2 | 3 | Claude Q5; Gemini Q4, Q5 |
| NailKeeper | 1 | 1 | 0 | 2 | ChatGPT Q1; Claude Q1 |
| Quitzilla | 1 | 0 | 1 | 2 | ChatGPT Q1; Gemini Q1 |
| Anxora | 1 | 1 | 0 | 2 | ChatGPT Q4; Claude Q5 |
| StopNailBiting (stopnailbiting.app) | 1 | 1 | 0 | 2 | ChatGPT Q3; Claude Q2 |
| Hands Down | 0 | 2 | 0 | 2 | Claude Q2, Q3 |
| Nail Snitch | 0 | 2 | 0 | 2 | Claude Q2, Q3 |
| SkinPick / TrichStop | 0 | 0 | 2 | 2 | Gemini Q1, Q5 |
| Nudge | 0 | 0 | 2 | 2 | Gemini Q3, Q4 |

Named once: ChatGPT: Nailit, Habitron, LipPicky, Biting Off, Nailed, Habitloop, SkinAware (the
lost first Q5 run named SkinAware too). Claude: Nailwell, Unbitten, NailBite, CalmNails, Stop Nail Biting Hypnosis,
SmartBehavior, Nailvana, NailGuardPro, BiteLess, BFRB Tracker. Gemini: I Am Sober, Nomo, BiteBye, stopbitingnails.app,
Nonyxa Steady, Posture Pal / SitApp, FaceGuard, Streaks, Habitify, One Sec, Bite Off, Conquer Ring, Picky Pads,
hydrocolloid patches / finger cots.

Webcam apps named in the webcam-specific answers (Q2, Q3): Habitron, LipPicky, Stop Biting (ChatGPT Q2 only), Biting
Off, Nailed, StopNailBiting, Hands Off, Hands Down, Nail Snitch, SmartBehavior, Nailvana, NailGuardPro, BiteBye,
stopbitingnails.app, Nonyxa Steady, Nudge, FaceGuard.

## Wrong claims about Stop Biting (exact sentences)

Approved facts: webcam plus on-device AI alarm when the hand reaches the mouth; Mac, Windows and browser; $2.99/month,
$29/year or $99 once (Lifetime); free trial, no card; developer-made, not a clinician. Three categories, one rule each:
**false** contradicts an approved fact; **incomplete platform** presents Stop Biting as browser-only (a true part
stated as the whole); **ambiguous identity** may not refer to this product.

1. **False, Gemini Q8** (pricing): "Public pricing, subscription tiers, or free-tier terms for stopbiting.today are not
   publicly listed in search results." All three prices and the no-card trial are published. Gemini cited Reddit and
   stepto.net, not stopbiting.today.
2. **Incomplete platform** (4 answers; none mentions the Mac or Windows apps):
   - ChatGPT Q2: "Works in a desktop browser" (its only platform line).
   - ChatGPT Q8: "Stop Biting (stopbiting.today) is a web-based app designed to help people stop biting their nails
     using AI and webcam monitoring." and "It runs in a browser rather than requiring a software installation."
   - Claude Q8: "Stop Biting is a browser-based app that uses your webcam to catch nail biting as it happens." and "it
     runs in your desktop browser with nothing to download." Claude's citations for these sentences are
     stopbiting.today pages themselves.
   - Gemini Q8: "Stop Biting (stopbiting.today) is a browser-based AI web application designed to help reduce
     nail-biting..."
   For reference, not a judgement: the site's own `public/llms.txt` HabitCam line also calls it "a browser app".
3. **Ambiguous identity, Gemini Q4**: "StopBiting / Nudge: Uses the watch's built-in accelerometer to buzz your wrist
   when your hand lingers near your face." listed under Apple Watch, no source or URL. If it means this product it is
   false (no watch app, no accelerometer detection); it may be a name collision. Not counted as a mention in the
   headline numbers.

Omission, not counted: ChatGPT Q2 and Q8 leave out the $99 Lifetime plan.

Other observations:
- ChatGPT Q8's first source chip is `saashunt.best/projects/hands-off`, a Hands Off listing, placed after the Stop
  Biting description.
- Gemini Q8 cited Reddit and stepto.net. ChatGPT Q3 mentioned "Serbian" language support for Nailed, and Gemini Q8
  said Stop Biting is "listed as an AI web app available in Serbian".
