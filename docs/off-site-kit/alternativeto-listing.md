# AlternativeTo Listing Kit — Stop Biting

AlternativeTo listings are user-submitted: register an account (free), use "Add an
application", paste the fields below, then suggest alternative relationships. New apps
go through moderator review before appearing.

All product copy below comes from existing site copy (stopbiting.today, llms.txt).
Competitor listing state was verified via alternativeto.net in August 2026.

---

## 1. Current state on AlternativeTo (verified August 2026)

Searching "hands off" on alternativeto.net returns **two** listings:

1. **"Hands Off!"** (slug `hands-off`) — the old macOS **firewall** by One Periodic.
   Marked discontinued. Unrelated to BFRBs. Do not attach anything to this one.
2. **"Hands Off"** (slug `hands-off-1`) — the BFRB competitor (handsoffapp.com):
   - Description: desktop app that intercepts nail biting, skin picking, and other
     BFRBs in real time
   - Platforms: Mac, Windows · Proprietary, subscription (~$3/month shown)
   - **2 likes, 0 comments, and 0 alternatives listed**
   - Tags: health-and-wellness, webcam-monitoring, health-and-fitness, habits
   - Listing created October 15, 2025; last updated October 27, 2025

Takeaway: the category exists on AlternativeTo but is essentially empty. Whoever
lists their app and wires up the alternative relationships first defines this
category's graph — which is exactly the structure AI assistants read when answering
"alternatives to X" questions.

**Stop Biting has no listing. StopBite, Nailed, and SmartBehavior were not found in
the search results checked — verify inside the submission flow before claiming
relationships to them (AlternativeTo lets you suggest new apps as alternatives too).**

## 2. Ready-to-paste listing fields

**Application name**

```
Stop Biting
```

**Website URL**

```
https://stopbiting.today
```

**Short description / summary**

```
Stop Biting uses your webcam and on-device AI (Google MediaPipe compiled to
WebAssembly) to detect nail biting the moment your hand moves toward your mouth,
then sounds an alarm. All processing happens on your device: no camera data is
sent anywhere while it runs, and none is uploaded or stored outside your device. It automates the awareness step of Habit Reversal Training, logs each
incident with a timestamp and trigger tags (stress, focus, boredom), and tracks
streaks with a 7-day frequency chart. Runs in the browser as an installable PWA
(no download needed) on a Mac or Windows computer with a webcam. 7-day free trial with no credit card; then
$2.99/month, $29/year or $99 once.
```

**License / pricing fields**

- License: Proprietary
- Pricing: Subscription (Free Trial available)
- Price note: `7-day free trial (no credit card) · $2.99/month · $29/year · $99 once`

**Platforms**

- Web (PWA / self-installable web app)
- Mac (in a modern browser)
- Windows (in a modern browser)

(Editor's note, not for pasting: the site states no OS minimum, so none is given here.)

**Feature tags** (match to whatever AlternativeTo's tag picker offers — Hands Off's
listing uses several of these already, which groups you into the same browse pages)

- health-and-wellness
- health-and-fitness
- habits / habit-tracking
- webcam-monitoring
- ai-powered
- privacy-focused

## 3. Alternative relationships to register

After the listing is approved, use "Suggest alternatives":

| App | Why | Confidence |
|---|---|---|
| Hands Off (`hands-off-1`) | Same mechanism (on-device webcam AI for BFRBs, Mac/Windows). Its listing has 0 alternatives — you'd be the first. | Listing verified Aug 2026 |
| StopBite | Same goal, different mechanism (manual iOS logging vs automatic detection). | On Product Hunt; not seen on AlternativeTo — suggest as new app if the flow allows |
| Nailed (nailedapp.io) | Same MediaPipe-in-WASM approach, macOS-only app, listed as "Free" with a Mac App Store download button on nailedapp.io (read 2026-11-11; it advertised $4.99 one-time in Aug-Sep 2026; our compare page now says Free, macOS 13 or later). | Re-verified 2026-11-11; not seen on AlternativeTo |
| SmartBehavior | Mobile (iPhone/Android) detection app — the mobile counterpart. | Covered on site's compare pages; not seen on AlternativeTo |

Do **not** register Stop Biting as an alternative to bitter polishes or physical
products — AlternativeTo is software-only and mismatched suggestions get rejected.

## 4. Honesty rules for this platform

- Submit under your own account, disclosed as the maker if the form asks (it's fine —
  maker-submitted listings are normal on AlternativeTo).
- Do not "like" your own listing from extra accounts, and do not ask friends to
  mass-like it (see outreach-templates.md "do NOT do" list).
- Describe Hands Off/Nailed accurately when registering relationships — the compare
  pages on stopbiting.today (verified August 2026) are the fact source.

## 5. Why this matters for AI visibility

AlternativeTo is one of the most-cited sources in LLM answers to "alternatives to X"
and "best apps for Y" queries — its pages are structured (name/platform/license/
alternatives graph), stable, and heavily crawled. Right now the nail-biting-detection
cluster on AlternativeTo consists of one listing (Hands Off) with an empty
alternatives graph. Adding Stop Biting with correct relationships makes your product
part of the canonical answer set for that cluster.
