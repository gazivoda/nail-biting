// Content for the /compare/* and /solutions/* landing pages.
//
// Extracted from ComparePage.tsx so it has one home: scripts/sync-seo.mjs reads
// it to generate the server-side copy in server.js, which is what crawlers that
// never run JS receive. If this lived inside the component, the server copy
// would be hand-maintained and would drift from what visitors actually see.

import { TRIAL_DAYS_TEXT, TRIAL_HYPHEN } from '../../shared/plans.js';

export interface PageContent {
  title: string;
  subtitle: string;
  intro: string;
  // `html` is optional raw markup rendered after the body paragraphs (e.g.
  // comparison tables) — same convention as blog post sections in blogPosts.ts.
  sections: { heading: string; body: string; html?: string }[];
  relatedPosts: { href: string; label: string }[];
  // Set on pages whose competitor facts have not been checked by a human yet
  // (the flagged pages in competitorPages.ts). Never rendered; read by tests and
  // by docs/agents/ws11a-notes.md. Flip it to false only after someone has
  // opened every source URL in the page's facts and confirmed the wording.
  needsVerification?: boolean;
}

/**
 * Verbatim copy of MEDICAL_DISCLAIMER_SECTION in src/data/blogPosts.ts.
 *
 * These pages make the same class of health claim the blog posts do (BFRBs,
 * ADHD and stimulant medication, infection risk), so they carry the same
 * wording rather than a second, subtly different one. It is duplicated rather
 * than imported because scripts/generate-seo-content.mjs loads this module on
 * its own; keep the two strings in step if either is edited.
 */
const MEDICAL_DISCLAIMER_SECTION = {
  heading: 'A note on medical advice',
  body: `This article is for general information only and is not medical advice. Nail biting and related body-focused repetitive behaviours (BFRBs) can have medical and psychological dimensions that deserve individual attention. For diagnosis or treatment — of BFRBs, infections, or any condition discussed here — consult a qualified professional: a GP or dermatologist for physical symptoms, or a therapist experienced with BFRBs for the habit itself. The International OCD Foundation’s directory (iocdf.org/find-help) lists therapists who treat OCD and related disorders; ask each one about their experience with BFRBs.`,
};

function getBitterPolishContent(): PageContent {
  return {
    title: 'Bitter Nail Polish Alternatives: What to Try Instead',
    subtitle: 'Five other ways to stop biting your nails, what the trials say, and how our webcam alarm compares with polish',
    intro: 'If bitter polish wears off, tastes awful at lunch or has stopped bothering you, the alternative depends on where you bite. At a computer, a webcam alarm can catch your hand on the way up. Away from one, a wristband, a fidget or tape goes with you. With any of them, practising something else to do with your hands is the part with the most research behind it. Stop Biting is our own webcam alarm, so read what we say about it with that in mind.',
    sections: [
      {
        heading: 'What can you use instead of bitter nail polish?',
        body: 'Match it to where you bite and what bothers you about the polish.',
        html: '<table><thead><tr><th>Alternative</th><th>Suits you if</th><th>What the evidence says</th></tr></thead><tbody>' +
          '<tr><td>Habit reversal: notice, then do something else with your hands</td><td>You want the habit gone, not blocked</td><td>In a trial of 30 adults, nails grew 22% longer, against 3% in the comparison group</td></tr>' +
          '<tr><td>Webcam alarm, such as Stop Biting</td><td>You bite at a computer without noticing</td><td>No trial has tested one for nail biting that we know of</td></tr>' +
          '<tr><td>Wristband you do not take off</td><td>You forget your plan during the day</td><td>In a trial of 80 adults it did about as well as bitter polish overall, and fewer people gave up (12% against 26%)</td></tr>' +
          '<tr><td>Tape, plasters or gloves</td><td>One or two fingers, or one risky hour</td><td>We found no trial for nail biting</td></tr>' +
          '<tr><td>Manicure or artificial nails</td><td>You would hate to spoil them</td><td>A 2022 review says manicures can help motivated people; acrylics can weaken nails</td></tr>' +
          '</tbody></table><p>The trial figures are in <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8953487/" target="_blank" rel="noopener noreferrer">Lee DK, Lipner SR. Update on Diagnosis and Management of Onychophagia and Onychotillomania. Int J Environ Res Public Health. 2022;19(6):3392.</a></p><p>Read more: <a href="/blog/habit-reversal-training-guide">habit reversal</a>, <a href="/blog/nail-biting-finger-tape">finger tape</a>, <a href="/blog/acrylics-to-stop-nail-biting">acrylic nails</a>, <a href="/compare/ai-detection-apps">webcam apps</a>. Or <a href="/#live-demo">try our alarm for 60 seconds</a>, no account needed.</p>',
      },
      {
        heading: 'Why doesn\'t bitter nail polish stop unconscious nail biting?',
        body: 'Because tasting it requires the awareness the habit bypasses: the polish can only act once your finger has reached your mouth, and most chronic biting starts and finishes below conscious attention.\n\nBitter polish works through aversive taste conditioning: the bitter flavor creates an unpleasant association with biting. This works for conscious biting — episodes where your hand is deliberately moving to your mouth and you can taste the polish.\n\nThe problem: most nail biting is automatic. BFRB research distinguishes "automatic" from "focused" biting, and for many chronic biters a large share of episodes happens entirely outside conscious awareness — self-monitoring simply misses them. Bitter polish cannot interrupt an episode you didn\'t know was happening — because the awareness required to taste the polish is the same awareness that was absent when the biting started.\n\nStop Biting\'s AI detection works differently: it provides awareness from outside. The alarm fires before you\'ve bitten, creating the conscious moment that bitter polish requires but cannot generate.',
      },
      {
        heading: 'Which has better evidence: habit reversal training or bitter polish?',
        body: 'Habit reversal training, on the weight of the evidence — but the gap is narrower than the usual framing suggests, and bitter polish has been tested in controlled trials.\n\nHabit Reversal Training (HRT) — the approach whose awareness component Stop Biting automates — is the best-studied behavioural treatment for nail biting. In the landmark trial (Azrin, Nunn & Frantz, 1980), the self-recorded biting episodes of participants fell by roughly 99% over five months — five months being the study duration, not a follow-up after treatment ended — and a 2011 meta-analysis of 18 habit reversal studies covering 575 participants found a large pooled effect from pre-treatment to final post-treatment assessment, across habit disorders generally rather than nail biting alone (Bate et al., Clinical Psychology Review). The Azrin paper has no abstract in PubMed and is paywalled, so those numbers are quoted here from Table 1 of the 2022 review by Lee and Lipner, which is openly readable. All three are linked below.\n\nBitter polish has a real if thin trial record, and it cuts both ways. In a 1992 three-arm comparison of 21 students, mild aversion (bitter polish) and a competing response both improved nail length over self-monitoring alone, with the competing response coming out ahead on skin damage and on how much control participants felt they had. A 1996 replication with 45 non-student chronic biters and an 8-week follow-up found the reverse ordering on nail length: mild aversion reached significance and the competing response just failed to. Anyone who tells you the evidence clearly favours one over the other has read only one of those two papers.\n\nWhat is fair to say: habit reversal has far more studies behind it and is the only approach with a placebo-controlled trial and a genuine post-treatment follow-up, while bitter polish depends on consistent reapplication and is explicitly discouraged in younger children by the standard clinical review. HRT has never been tested head-to-head against physical barriers at all. Bitter polish product details in the table were verified against mavala.com on 27 December 2026.',
        html: '<table><thead><tr><th></th><th>Bitter nail polish</th><th>Stop Biting</th></tr></thead><tbody>' +
          '<tr><td>Mechanism</td><td>Aversive taste — Mavala describes Mavala Stop as a “bitter-tasting, colourless formula that discourages putting fingers in your mouth”</td><td>Real-time on-device AI detection: an alarm fires as the hand approaches the mouth, automating the awareness-training component of habit reversal</td></tr>' +
          '<tr><td>Point in the episode it can act</td><td>Once the finger reaches the mouth and the taste registers</td><td>As the hand approaches, before contact</td></tr>' +
          '<tr><td>Clinical trial evidence</td><td>Two small controlled comparisons: Silber &amp; Haynes 1992 (n=21) favoured a competing response on nail length; Allen 1996 (n=45, 8-week follow-up) found mild aversion significant and the competing response not. No trial has tested durability beyond those</td><td>For habit reversal, the method it automates: Azrin, Nunn &amp; Frantz 1980 (Behav Res Ther 18(4):281–285) and Bate et al. 2011 — 18 studies, 575 participants, large pooled effect (d = 0.80)</td></tr>' +
          '<tr><td>Data it produces</td><td>None</td><td>Timestamped incident log — time of day, frequency, and context of each detected episode</td></tr>' +
          '<tr><td>Main limitation</td><td>Effectiveness typically decreases as taste habituation occurs and the formula wears off</td><td>Only covers the time you spend in front of the camera</td></tr>' +
          '</tbody></table>' +
          '<p><strong>Sources:</strong></p><ul>' +
          '<li>Azrin NH, Nunn RG, Frantz SE. Habit reversal vs. negative practice treatment of nailbiting. <a href="https://pubmed.ncbi.nlm.nih.gov/7436976/" target="_blank" rel="noopener noreferrer">Behav Res Ther. 1980;18(4):281–285</a>. PubMed holds no abstract for this record and the full text is paywalled, so the 99% and 60% figures quoted on this page are taken from Table 1 of <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8953487/" target="_blank" rel="noopener noreferrer">Lee DK, Lipner SR. Int J Environ Res Public Health. 2022;19(6):3392</a>, which is open access.</li>' +
          '<li><a href="https://pubmed.ncbi.nlm.nih.gov/21549664/" target="_blank" rel="noopener noreferrer">Bate KS, Malouff JM, Thorsteinsson ET, Bhullar N. The efficacy of habit reversal therapy for tics, habit disorders, and stuttering: a meta-analytic review. Clin Psychol Rev. 2011;31(5):865–871.</a></li>' +
          '<li><a href="https://pubmed.ncbi.nlm.nih.gov/1540108/" target="_blank" rel="noopener noreferrer">Silber KP, Haynes CE. Treating nailbiting: a comparative analysis of mild aversion and competing response therapies. Behav Res Ther. 1992;30(1):15–22.</a></li>' +
          '<li><a href="https://pubmed.ncbi.nlm.nih.gov/8881096/" target="_blank" rel="noopener noreferrer">Allen KW. Chronic nailbiting: a controlled comparison of competing response and mild aversion treatments. Behav Res Ther. 1996;34(3):269–272.</a></li>' +
          '<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8953487/" target="_blank" rel="noopener noreferrer">Lee DK, Lipner SR. Update on Diagnosis and Management of Onychophagia and Onychotillomania. Int J Environ Res Public Health. 2022;19(6):3392.</a></li>' +
          '</ul>',
      },
      {
        heading: 'When is bitter nail polish worth using?',
        body: 'When the biting is conscious and the timeframe is short: before a high-stakes event, for children who bite deliberately, or for mild, occasional biters.\n\nBitter polish is useful as a short-term physical barrier before high-stakes situations: job interviews, presentations, social events where you\'d particularly notice your nail condition. It provides an aversive signal during the awareness window — after the hand has reached the mouth but before the bite completes.\n\nFor children whose biting is primarily conscious and deliberate rather than automatic, bitter polish can interrupt the habit effectively, particularly when combined with positive reinforcement.\n\nFor mild, occasional nail biters who bite consciously, bitter polish may be sufficient.',
      },
      {
        heading: 'What can AI detection do that bitter polish can\'t?',
        body: 'Stop Biting catches unconscious episodes — the majority of biting for most chronic biters. It generates incident data (how often, what time, what context) that makes treatment targeted rather than generic. It provides the external awareness signal that is the cornerstone of HRT.\n\nIt also has nothing to wear off when you wash your hands, and nothing to taste when you eat.\n\nThe two approaches aren\'t mutually exclusive. Some users use Stop Biting for computer-context biting and bitter polish as a backup for other contexts.',
      },
      {
        heading: 'Should I use bitter polish or an AI detection app?',
        body: 'Bitter polish if your biting is occasional and conscious; AI detection if it is chronic and automatic.\n\nBitter polish is the right starting point for: occasional conscious biters, children, situations requiring a simple physical barrier, or as an adjunct to other approaches.\n\nStop Biting is the right choice for: chronic automatic biters, desk workers who bite during focus, people who\'ve tried bitter polish and it didn\'t stick, anyone who wants the evidence-based HRT approach with automated awareness rather than willpower.',
      },
      faqSection(
        'Short answers to the questions this comparison is most often asked. Each one restates what the sections above argue in full.',
        [
          ['Does bitter nail polish actually stop nail biting?', 'It stops conscious biting while the taste lasts. It cannot interrupt an episode you didn’t know was happening, and effectiveness typically decreases as taste habituation occurs and the formula wears off.'],
          ['Why does bitter polish stop working after a while?', 'Taste habituation, plus the formula wearing off. No large-scale clinical trial has established lasting efficacy beyond the initial novelty period.'],
          ['Is bitter nail polish a good option for children?', 'It can be. For children whose biting is primarily conscious and deliberate rather than automatic, bitter polish can interrupt the habit effectively, particularly when combined with positive reinforcement.'],
          ['Can you use bitter polish and an AI detection app together?', 'Yes — the two approaches aren’t mutually exclusive. Some users run Stop Biting for computer-context biting and keep bitter polish as a backup for other contexts.'],
        ],
      ),
      verificationSection('Product details on this page were verified against Mavala\'s own product page (mavala.com) on 27 December 2026 — the description quoted in the table is Mavala\'s own wording. The habit reversal figures come from the two peer-reviewed papers linked in full in the evidence comparison above; we re-check competitor details quarterly and date them here so you can see how fresh they are. Formulations and packaging change — confirm on the vendor\'s own site before buying.', ['https://mavala.com']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/blog/habit-reversal-training-guide', label: 'Habit Reversal Training: the gold-standard treatment' },
      { href: '/blog/stop-biting-vs-mavala-stop', label: 'Stop Biting vs Mavala Stop: detailed comparison' },
      { href: '/blog/bitter-nail-polish-review', label: 'Bitter nail polish review: does it work?' },
      { href: '/how-it-works', label: 'How Stop Biting\'s AI detection works' },
    ],
  };
}

function getHabitTrackingContent(): PageContent {
  return {
    title: 'Why Habit Tracking Apps Don\'t Work for Nail Biting',
    subtitle: 'Manual logging vs automatic AI detection: why automation changes outcomes',
    intro: 'Habit tracking apps don’t work well for nail biting because you can only log the episodes you notice, so a manual log records the episodes you caught, not necessarily the whole habit. They are popular, and they work well for deliberate behaviors you want to build or break consciously. Automatic detection writes the entry instead: after 7 days the log shows actual peak times, actual context patterns and actual frequency, measured in bite-free hours and minutes rather than the whole days a daily streak counts.',
    sections: [
      {
        heading: 'Why can’t a habit tracker log nail biting accurately?',
        body: 'Because logging requires noticing first: a manual log only records the episodes you noticed.\n\nHabit tracking apps like Habitica and Streaks require you to log each biting episode manually. Habitica’s own App Store listing describes the loop plainly: “When you do something in real life, check it off in the app.” This creates an immediate problem: you can only log episodes you notice.\n\nHow many episodes go unnoticed is not established. We found no study that measures it for nail biting, and a 2022 dermatology case report says nail biters are usually aware of the behavior (Cohen, Cureus 2022), so how much a manual log misses is unknown.\n\nManual tracking records the episodes you noticed. It provides no data on the ones you didn\'t, whatever their number.\n\nStreaks details in the table were re-checked against streaks.app (formerly streaksapp.com) on 17 November 2026.',
        html: '<table><thead><tr><th></th><th>Manual habit trackers</th><th>Stop Biting</th></tr></thead><tbody>' +
          '<tr><td>How an episode gets recorded</td><td>You notice it, then log it yourself</td><td>Detected automatically by on-device AI and written to a timestamped log</td></tr>' +
          '<tr><td>Episodes it can capture</td><td>Only the ones that reached your conscious attention</td><td>Episodes that happen in front of the camera, whether or not you noticed them</td></tr>' +
          '<tr><td>Automatic tracking</td><td>Limited to what a phone or watch already measures — Streaks lists Apple Health tasks such as steps, daylight and mindful minutes</td><td>The target behaviour itself is what gets detected</td></tr>' +
          '<tr><td>Streak unit</td><td>Whole days — Streaks states “Miss a day and your streak goes back to zero”</td><td>Bite-free hours and minutes</td></tr>' +
          '<tr><td>Best suited to</td><td>Deliberate, scheduled behaviours: exercise, meditation, reading, water intake</td><td>Automatic behaviours that begin and finish below conscious awareness</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'Why is my real nail biting frequency higher than I think?',
        body: 'Because episodes that never reach consciousness never reach self-report. When users start Stop Biting, detected frequency is typically much higher than they expected before they measured it.\n\nThis isn\'t a calibration error — it\'s a fundamental feature of automatic habits. The episodes that don\'t reach consciousness don\'t register in self-report. Manual tracking enforces this gap into the data by design.\n\nThe implication for treatment: if your data captures only a fraction of your actual biting episodes, your awareness of the pattern is distorted, your triggers are misidentified, and your sense of progress is wrong.',
      },
      {
        heading: 'What are habit tracking apps actually good for?',
        body: 'Habit trackers work well for behaviors that are deliberate and scheduled: exercise, meditation, reading, water intake. These behaviors happen with full awareness and can be recorded in real time.\n\nFor nail biting, habit trackers can still provide value as a journaling tool — recording the episodes you do notice, along with context and emotional state. This is useful data. It\'s just incomplete data.\n\nSome nail biters use a hybrid approach: Stop Biting for automatic detection during computer use (where most biting occurs for desk workers), and a habit diary for off-screen episodes.',
      },
      {
        heading: 'How does automatic detection change the data you get?',
        body: 'It replaces a sample with a complete record. Stop Biting generates the incident log automatically. Each time the AI detects a biting episode and sounds the alarm, a timestamped entry is created. After each session, incidents can be tagged with trigger categories.\n\nThis produces a complete data set — not a sample of the episodes you happened to notice. After 7 days, the log shows actual peak times, actual context patterns, and actual frequency. The difference between estimated and actual frequency is often the insight that makes users finally commit to structured treatment.',
      },
      {
        heading: 'Why don’t daily streaks work for nail biting?',
        body: 'Because a daily yes-or-no streak breaks immediately — it’s nearly impossible to go a full day without any biting in the first weeks of treatment — so it gives you no useful feedback.\n\nMost habit trackers measure streaks in days: did you complete the habit today? For nail biting cessation, a daily binary isn\'t useful — it\'s nearly impossible to go a full day without any biting in the first weeks of treatment, so the streak breaks immediately and provides no useful feedback.\n\nStop Biting tracks bite-free periods in hours and minutes. A 3-hour streak while working, then an alarm, then a 4-hour streak — this is the granularity that makes progress visible and gives users something to extend rather than something they\'ve already failed.',
      },
      faqSection(
        'Short answers to the questions this page is most often asked, drawn from the sections above and from the vendor checks dated in them (Streaks last re-checked on 17 November 2026).',
        [
          ['Can I use a habit tracker to quit nail biting?', 'You can, as a journaling tool: it records the episodes you do notice, along with context and emotional state. That is useful data — it is just incomplete data for a habit that mostly runs below awareness.'],
          ['What’s the difference between manual logging and AI detection?', 'Manual logging captures only the episodes that reached your conscious attention. On-device AI detection writes a timestamped entry whenever it sees the behaviour in front of the camera, whether or not you noticed it.'],
          ['Do Habitica or Streaks track nail biting automatically?', 'Their automatic tracking covers what a phone or watch already measures — Streaks lists Apple Health tasks such as steps, daylight and mindful minutes. Habitica’s own App Store listing describes the loop as checking a task off yourself.'],
          ['Can I use a habit tracker and a detection app together?', 'Yes. Some nail biters run Stop Biting for automatic detection during computer use and keep a habit diary for off-screen episodes.'],
        ],
      ),
      verificationSection('Streaks details on this page were re-checked against streaks.app (formerly streaksapp.com) on 17 November 2026, and the Streaks quotation is its own wording. An earlier version of this page said Streaks lists heart rate and blood pressure goals and quoted a different line about the streak resetting; the site no longer says either, so we cite what it shows today. The Habitica quotation comes from Habitica’s App Store listing rather than habitica.com, because habitica.com serves almost no text to anything that doesn’t run JavaScript — we would rather name the source we could actually read than imply a check we couldn’t perform. We re-check these details quarterly and date them here. Features change — confirm on the vendor’s own site before deciding.', ['https://streaks.app']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/blog/nail-biting-habit-tracking', label: 'Tracking your nail biting: why data beats willpower' },
      { href: '/blog/habit-reversal-training-guide', label: 'Habit Reversal Training: the evidence-based approach' },
      { href: '/blog/stop-biting-app-review', label: 'Stop Biting app review: what to expect' },
      { href: '/how-it-works', label: 'How AI detection works' },
    ],
  };
}

function getDeskWorkersContent(): PageContent {
  // Rewritten 2026-12-27: the earlier version explained desk biting with uncited brain mechanisms and an uncited
  // "20 to 60 seconds" urge length. Every figure below is in the linked review. Keep it that way.
  return {
    title: 'An App to Stop Biting Your Nails While You Work',
    subtitle: 'What works at a desk, what does not, and how a webcam alarm catches the biting you do not notice',
    intro: `For nail biting at a computer, the closest fit is a webcam app, because it notices your hand while your attention is on the work. Stop Biting is one: it runs in a browser tab on Mac or Windows, sounds an alarm when your hand reaches your mouth, and needs no install. It is our product, so this page also says when something else suits you better. There is a ${TRIAL_HYPHEN} free trial with no credit card.`,
    sections: [
      {
        heading: 'Which tools work while you are at a computer?',
        body: 'It depends on whether the tool has to be noticed by you, or does the noticing. If you often find out afterwards that you have been biting, pick one that does the noticing.',
        html: '<table><thead><tr><th>Tool</th><th>What it does at a desk</th><th>Where it falls short</th></tr></thead><tbody>' +
          '<tr><td>Webcam app</td><td>Sounds or shows an alert when a hand reaches your mouth</td><td>Does nothing away from the computer, and can alert when you rest your chin on your hand</td></tr>' +
          '<tr><td>Wrist sensor</td><td>Vibrates on the movement, at the desk and away from it</td><td>You have to buy and wear it, and it covers the hand it is on</td></tr>' +
          '<tr><td>Bitter polish</td><td>Tastes bad once the nail is in your mouth</td><td>Acts after the bite starts, and needs putting on again</td></tr>' +
          '<tr><td>Paper log or tracker app</td><td>Shows you when and where you bite</td><td>Records only what you notice</td></tr>' +
          '</tbody></table><p>Several webcam apps exist. We compare <a href="/compare/ai-detection-apps">them on platform, price and privacy</a>, including a free one.</p>',
      },
      {
        heading: 'Why do I bite my nails while working?',
        body: 'Being alone and doing hard mental work both seem to matter. In a study of 40 student nail biters, they bit most when left alone, 6.48 times on average, and next most while doing maths problems, 3.15 times. In conversation it fell to 0.25. A desk job often combines the first two.\n\nFor some people the biting is automatic: a 2022 review says it can happen without notice during activities such as reading or waiting. That is why deciding to stop often does not help at a desk. You cannot act on something you have not noticed.',
        html: `<p><strong>Source for this section:</strong> <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8953487/" target="_blank" rel="noopener noreferrer">Lee DK, Lipner SR. Update on Diagnosis and Management of Onychophagia and Onychotillomania. Int J Environ Res Public Health. 2022;19(6):3392.</a></p>`,
      },
      {
        heading: 'How does Stop Biting work during a workday?',
        body: 'You open it in a browser tab, allow the camera and start detection. Then you go back to work with the tab open. When a fingertip stays close to your mouth, it sounds an alarm, and the time is saved so you can see which hours are worst.\n\nDetection runs on your device. No camera data is sent while it runs. There is nothing to install, which helps on a work laptop where you cannot add software. Check your employer’s rules on camera use first.',
        html: '<p>You can <a href="/#live-demo">try the detector for 60 seconds</a> without an account. What it costs is on the <a href="/pricing">pricing page</a>. Setup by computer: <a href="/solutions/for-windows">Windows</a> or <a href="/solutions/for-mac">Mac</a>.</p>',
      },
      {
        heading: 'What should you do when the alarm goes off?',
        body: 'Do something with your hands that makes biting impossible, and hold it for about a minute. This is called a competing response, and it is one part of habit reversal training. In a trial of 30 adults, that training led to 22% longer nails, against 3% for a comparison group that only talked about their habit. The training was tested, not our app.',
        html: '<table><thead><tr><th>Competing response</th><th>When it suits</th></tr></thead><tbody>' +
          '<tr><td>Both palms flat on the desk</td><td>Reading or thinking</td></tr>' +
          '<tr><td>Fingers interlaced under the desk</td><td>Video calls, because nobody sees it</td></tr>' +
          '<tr><td>Holding a pen or a stress ball</td><td>Calls and long documents</td></tr>' +
          `</tbody></table><p><strong>Source for this section:</strong> <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8953487/" target="_blank" rel="noopener noreferrer">Lee DK, Lipner SR. Update on Diagnosis and Management of Onychophagia and Onychotillomania. Int J Environ Res Public Health. 2022;19(6):3392.</a></p>`,
      },
      {
        heading: 'When is a webcam app the wrong choice?',
        body: 'If most of your biting happens on the sofa, in the car or in bed, a webcam will miss it. A wrist sensor or a phone app fits better. The same goes if you do not want a camera on while you work, or if a sudden sound would make your day harder. We have not measured how often our detection is right, and no study has tested the app.',
        html: '<p>See <a href="/compare/stop-biting-vs-habitaware">wrist sensor or webcam</a> for the closest alternative.</p>',
      },
      faqSection(
        'Short answers, each from the sections above.',
        [
          ['What is the best app to stop biting nails while working?', 'For biting that happens at a computer, a webcam app, because it notices the movement for you. Which one depends on your computer, your budget and whether you want other habits covered.'],
          ['Does Stop Biting work on a work laptop?', 'It runs in a browser tab with no install, using the webcam already in the laptop. Your employer may have rules about camera use, so check first.'],
          ['Is my webcam footage sent anywhere?', 'No. Detection runs on your device, and no camera data is sent while it runs.'],
          ['Can I use it during video calls?', 'It depends on whether your browser and call software can share the camera, so test it before a meeting that matters.'],
        ],
      ),
      verificationSection('This page was last reviewed on 27 December 2026. The study figures are quoted from the 2022 review by Lee and Lipner, which is free to read. It names no competitor product; our comparison pages do, with the date each detail was checked.', ['https://pmc.ncbi.nlm.nih.gov/articles/PMC8953487/']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/ai-detection-apps', label: 'Webcam apps that detect nail biting, compared' },
      { href: '/blog/nail-biting-laptop-working-from-home', label: 'Nail biting while working from home: the complete guide' },
      { href: '/blog/nail-biting-at-work-meetings', label: 'How to stop nail biting at work and in meetings' },
      { href: '/how-it-works', label: 'How Stop Biting\'s detection works' },
    ],
  };
}

function getAdhdContent(): PageContent {
  // Rewritten 2026-12-27: dopamine, hyperfocus and medication-rebound claims had no source and are gone. Do not
  // bring them back without one.
  return {
    title: 'Nail Biting and ADHD: Let Something Else Do the Noticing',
    subtitle: 'What research says about ADHD and nail biting, and how to set up an alarm that does not rely on you remembering',
    intro: `If you have ADHD and keep finding out afterwards that you have been biting, use a tool that notices for you. Stop Biting watches through your webcam while you are at a computer and sounds an alarm when your hand reaches your mouth, so you do not have to remember to check yourself. It has not been tested in people with ADHD, and it does nothing away from the computer. There is a ${TRIAL_HYPHEN} free trial with no credit card.`,
    sections: [
      {
        heading: 'Is nail biting linked to ADHD?',
        body: 'They often appear together in clinic studies, but that is not proof that one causes the other. Among 63 children who bit their nails and had been referred to a psychiatric clinic, 74.6% had ADHD. The study had no group of children without nail biting to compare with, and clinic patients are not typical of everyone.\n\nA 2026 study looked at 250 children aged 8 to 12 who all had ADHD. The 100 who bit their nails had higher anxiety and depression scores than the 150 who did not, but their hyperactivity scores were no different. So worry may matter as much as restlessness. We found no comparable study in adults.',
        html: `<p><strong>Sources for this section:</strong></p><ul><li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2435519/" target="_blank" rel="noopener noreferrer">Ghanizadeh A. Association of nail biting and psychiatric disorders in children and their parents in a psychiatrically referred sample of children. Child Adolesc Psychiatry Ment Health. 2008.</a></li><li><a href="https://www.researchsquare.com/article/rs-10132371" target="_blank" rel="noopener noreferrer">Devecioğlu and Öksüzoğlu. Nail Biting in Children With ADHD: Exploring Its Clinical Correlates, Psychiatric Comorbidities and Association With Other Body-focused Repetitive Behaviors. 2026.</a> Preprint read 27 December 2026; the page says the final version is in BMC Psychology.</li></ul>`,
      },
      {
        heading: 'Why might an alarm suit someone with ADHD?',
        body: 'Most methods for nail biting start by asking you to notice each time it happens. That is a lot to ask of someone who finds it hard to keep track of several things at once. An alarm from outside takes over that one step. This is our reasoning, not a tested result.\n\nThe rest is still yours. When it sounds, you put your hand somewhere else and carry on.',
      },
      {
        heading: 'How do you set it up?',
        body: 'Keep it simple enough that you will still be doing it next week.',
        html: '<ol><li>Open the app at the start of a work or study session, before you get absorbed.</li><li>Set the alarm loud enough to hear over your headphones.</li><li>Put one thing to hold next to the keyboard, such as a fidget, a pen or a stress ball. When the alarm sounds, pick it up for about a minute.</li><li>After a week, look at which hours have the most alarms and start there.</li></ol><p><a href="/#live-demo">Try the 60-second demo</a> first. It needs no account.</p>',
      },
      {
        heading: 'Is fidgeting instead of biting a good swap?',
        body: 'It is a reasonable one to try. In a UC Davis study of 70 adults with ADHD, people did better on thinking tasks when they fidgeted. That study was about fidgeting in general. It did not test swapping nail biting for a fidget toy.',
        html: `<p><strong>Source for this section:</strong> <a href="https://health.ucdavis.edu/mind-institute/news/headlines/does-fidgeting-help-people-with-adhd-focus-/2024/10" target="_blank" rel="noopener noreferrer">UC Davis Health. Does fidgeting help people with ADHD focus? October 2024.</a></p>`,
      },
      {
        heading: 'When will this not help?',
        body: 'An alarm is a poor fit if sudden sounds throw you off, if you mostly bite away from a screen, or if you will switch it off after two days. A wrist sensor covers more of the day. If biting is causing pain, infection or distress, or if anxiety is part of it, talk to a clinician. Do not change ADHD medication because of nail biting without asking whoever prescribes it.',
        html: '<p>Compare: <a href="/compare/stop-biting-vs-habitaware">wrist sensor or webcam</a>, and <a href="/compare/ai-detection-apps">all the webcam apps we found</a>.</p>',
      },
      faqSection(
        'Short answers, each from the sections above. None of it is medical advice.',
        [
          ['Is nail biting a sign of ADHD?', 'Not on its own. Many people bite their nails and do not have ADHD. Studies in clinics find the two together often, which is not the same as one being a sign of the other.'],
          ['Does habit reversal training work for people with ADHD?', 'It has been tested for nail biting in general. We found no trial of it for nail biting in people with ADHD.'],
          ['Does bitter nail polish work if you have ADHD?', 'We found no study on that. Bitter polish only acts once the nail is in your mouth, so it does not help you notice sooner.'],
          ['What should I do when the alarm sounds?', 'Pick up something to hold, or press your palms flat on the desk, for about a minute.'],
        ],
      ),
      verificationSection('This page was last reviewed on 27 December 2026, when we removed explanations about brain chemistry and medication timing that had no source.', ['https://pmc.ncbi.nlm.nih.gov/articles/PMC2435519/', 'https://www.researchsquare.com/article/rs-10132371']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/blog/nail-biting-adhd', label: 'Nail biting and ADHD: the complete guide' },
      { href: '/blog/nail-biting-stimming', label: 'Is nail biting stimming? ADHD and sensory regulation' },
      { href: '/solutions/for-desk-workers', label: 'An app to stop biting your nails while you work' },
      { href: '/how-it-works', label: 'How Stop Biting\'s detection works' },
    ],
  };
}

function getGamersContent(): PageContent {
  return {
    title: 'Stop Nail Biting While Gaming',
    subtitle: 'Gaming flow state makes the habit invisible, and AI detection works in the background',
    intro: 'Gaming is one of the worst nail biting contexts because it\'s designed to capture exactly the cognitive state that makes automatic habits invisible: in flow, self-monitoring goes offline, and the highest-risk windows are loading screens and queue waits, high-stakes competitive moments, and the frustration after a death or loss. Bitter polish, gloves and phone reminders each need something gaming takes away — taste, finger precision, audibility, or spare attention. Stop Biting runs in a browser tab beside the game, on the webcam you already have, with the alarm volume set loud enough to cut through headphones.',
    sections: [
      {
        heading: 'Why do I bite my nails while gaming?',
        body: 'Gaming creates a constellation of nail biting conditions simultaneously: sustained deep focus (awareness offline), repeated micro-stress moments (loading screens, competitive pressure), hands near the keyboard and face, and an activity compelling enough that no other behavior gets conscious attention.\n\nThe flow state that makes gaming enjoyable is the same state that makes nail biting invisible. During a raid, a ranked match, or a puzzle sequence, the prefrontal cortex is entirely occupied. Self-monitoring isn\'t running. By the time you notice you\'ve been biting, you\'re already minutes into an episode.',
      },
      {
        heading: 'When is nail biting most likely during a gaming session?',
        body: 'The highest-risk windows are loading screens and queue waits (boredom plus anticipation anxiety), high-stakes competitive moments (acute stress without physical outlet), frustration after a death or loss, and passive spectating of cutscenes. Not all gaming moments carry equal risk.\n\nLoading screens deserve specific attention: they\'re short enough that a full biting episode can complete before the screen returns, but frequent enough to add up across a session.',
      },
      {
        heading: 'Why don\'t bitter polish, gloves or phone reminders work while gaming?',
        body: 'Each one needs something gaming takes away — taste, finger precision, audibility, or spare attention.\n\nBitter polish: loses effectiveness if you eat or drink during sessions. Physical barriers: gloves and finger wraps interfere with keyboard and mouse precision. Phone reminders: inaudible with headphones, break flow. Willpower: gaming\'s attentional demands are specifically calibrated to exclude self-monitoring.\n\nAny solution requiring you to generate awareness internally will fail. Gaming exports all available awareness to the game.',
        html: '<table><thead><tr><th>Approach</th><th>How it behaves during a gaming session</th></tr></thead><tbody>' +
          '<tr><td>Bitter nail polish</td><td>Loses effectiveness if you eat or drink during the session</td></tr>' +
          '<tr><td>Gloves or finger wraps</td><td>Interfere with keyboard and mouse precision</td></tr>' +
          '<tr><td>Phone reminders</td><td>Inaudible under headphones, and they break flow</td></tr>' +
          '<tr><td>Willpower and self-monitoring</td><td>Gaming’s attentional demands are calibrated to exclude self-monitoring</td></tr>' +
          '<tr><td>Stop Biting (webcam AI detection)</td><td>Runs in a browser tab beside the game; alarm volume is adjustable so it cuts through headphones, and you return to play immediately</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'Can an app detect nail biting while you play?',
        body: 'Yes — if you\'re gaming on a computer, you already have the webcam it needs. Stop Biting runs in a browser tab alongside your game, using that webcam to detect nail biting and fire an audible alarm — without interrupting gameplay.\n\nThe alarm is loud enough to cut through headphones (adjust your alarm volume in settings). It breaks the automatic habit chain at the moment of occurrence, then you return to the game immediately. No interruption, no context switch required.\n\nOver several weeks of consistent alarm-based interruption during gaming sessions, the habit\'s automaticity in that specific context weakens.',
      },
      faqSection(
        'Short answers to the questions gamers ask most, each one restating what the sections above explain in full.',
        [
          ['Will the alarm interrupt my game?', 'It breaks the automatic habit chain at the moment of occurrence, then you return to the game immediately — no interruption and no context switch. The app runs in a browser tab beside the game.'],
          ['Can I hear the alarm through headphones?', 'Yes. The alarm is loud enough to cut through headphones, and you set the volume in settings.'],
          ['Do I have to stop gaming to stop biting my nails?', 'No. Over several weeks of consistent alarm-based interruption during gaming sessions, the habit’s automaticity in that specific context weakens.'],
        ],
      ),
      verificationSection('This page was last reviewed on 10 September 2026. The remedies compared above — bitter polish, gloves and finger wraps, phone reminders — are general categories rather than named competitor products, so this page carries no vendor pricing or feature claims to check. Where we do name a competitor, on our comparison pages, every detail is re-verified against that vendor’s own site quarterly and dated on the page.'),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/blog/nail-biting-gaming', label: 'Nail biting while gaming: why it happens and how to stop' },
      { href: '/blog/nail-biting-screen-time', label: 'How screens and phones make nail biting worse' },
      { href: '/blog/habit-reversal-training-guide', label: 'Habit Reversal Training: the evidence-based approach' },
      { href: '/how-it-works', label: 'How Stop Biting\'s detection works' },
    ],
  };
}

function getStudentsContent(): PageContent {
  return {
    title: 'Stop Nail Biting as a Student: Exams, Laptops and Late Nights',
    subtitle: 'Studying is long, screen-heavy and stressful, which is when automatic biting runs unnoticed: how webcam detection fits a student’s week',
    intro: `Students bite most where studying puts them: alone, at a laptop, working through hard problems for hours. In one study of 40 undergraduate biters, participants bit most when left alone and while working on maths problems, which are better-evidenced triggers than stress alone. Bitter polish wears off between study sessions and a phone reminder needs attention you are spending on the exam, so the useful fix is an interruption that does not depend on remembering. Stop Biting uses your laptop webcam and on-device AI to sound an alarm the moment your hand reaches your mouth, with a ${TRIAL_HYPHEN} free trial and no card, then $2.99/month or $29/year.`,
    sections: [
      {
        heading: 'Why do I bite my nails while studying?',
        body: 'Studying stacks the conditions that run an automatic habit: you are alone, your attention is fully on the page, and your hands are idle near your face. Biting needs no decision, so it carries on while your awareness is on the material. Our exam-season guide covers the evidence in detail, including the 40-undergraduate study above.\n\nThat is also why willpower fails during revision: self-monitoring is the thing the work is using up.',
      },
      {
        heading: 'Where do students bite the most?',
        body: 'The highest-risk moments are the long solo stretches: a revision block at your desk, a problem set that is not working, reading a dense chapter, and the hour before a deadline. Lecture halls and libraries matter less than your own room, because being alone raised biting in the study above.',
      },
      {
        heading: 'Why don’t bitter polish and reminders work for students?',
        body: 'Each one needs something a student cannot spare during exam weeks: reapplication, a working taste barrier, or spare attention.',
        html: '<table><thead><tr><th>Approach</th><th>How it behaves in a student week</th></tr></thead><tbody>' +
          '<tr><td>Bitter nail polish</td><td>Needs reapplying, and stops working once you eat or drink during a session</td></tr>' +
          '<tr><td>Phone reminders</td><td>Rely on you noticing them, and phones are a distraction during revision</td></tr>' +
          '<tr><td>Willpower and self-monitoring</td><td>Compete with the focus the exam work needs</td></tr>' +
          '<tr><td>Stop Biting (webcam AI detection)</td><td>Runs in a browser tab on your laptop and interrupts the moment your hand nears your mouth, so you do not have to remember</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'Can an app detect nail biting while I revise?',
        body: 'Yes, if you study on a laptop or desktop with a webcam. Stop Biting runs in a browser tab or as a Mac or Windows app, uses the webcam to detect nail biting, and fires an audible alarm. Detection runs on your device, and no camera data is sent anywhere while it runs, which you can check in your browser’s network monitor.\n\nThe honest limit: it only works where a webcam can see your hand. In a quiet library, turn the alarm volume down or keep detection for your own room, and it will not see biting on your phone or in lectures.',
      },
      faqSection(
        'Short answers to what students ask most, each restating what the sections above explain.',
        [
          ['Will it work on a shared or quiet study space?', 'The alarm volume is adjustable, but it is audible by design. Many students keep detection for their own room and desk, where most solo studying happens.'],
          ['Does it send my webcam video anywhere?', 'No. Detection runs on your device and no camera data is sent while it runs.'],
          ['What does it cost?', `A ${TRIAL_HYPHEN} free trial with no credit card, then $2.99/month or $29/year.`],
          ['Will it catch biting during lectures or on my phone?', 'No. It only sees what your laptop webcam can see.'],
        ],
      ),
      verificationSection('This page was last reviewed on 5 October 2026. The remedies compared above, bitter polish and phone reminders, are general categories rather than named competitor products, so this page carries no vendor pricing or feature claims to check. The undergraduate study is described in our exam-season guide, which lists its source.'),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/blog/nail-biting-during-exams', label: 'Nail biting during exams: why stress season makes it worse' },
      { href: '/blog/nail-biting-college-students', label: 'Nail biting in college students' },
      { href: '/solutions/for-desk-workers', label: 'Stop nail biting at your desk' },
      { href: '/blog/habit-reversal-training-guide', label: 'Habit Reversal Training: the evidence-based approach' },
      { href: '/how-it-works', label: 'How Stop Biting’s detection works' },
    ],
  };
}

function getRemoteWorkersContent(): PageContent {
  return {
    title: 'Stop Nail Biting Working From Home: Laptops, Calls and Home Offices',
    subtitle: 'Working from home removes the audience that used to stop you biting: how webcam detection fits a remote workday',
    intro: `Remote work puts the three biggest nail biting conditions in one place: long stretches of focused screen work, idle hands near your face and nobody around to notice. Bitter polish is washed off by lunch and a phone reminder asks for attention you are spending on the work, so the fix that holds up is an interruption that does not depend on remembering. Stop Biting uses the webcam you already have and on-device AI to sound an alarm the moment your hand reaches your mouth, with a ${TRIAL_HYPHEN} free trial and no card, then $2.99/month or $29/year. One honest limit up front: whether detection can run while a video call is using your camera depends on your operating system and call software, so test that before you rely on it.`,
    sections: [
      {
        heading: 'Why do I bite my nails more when I work from home?',
        body: 'At home the conditions line up: hours of deep focus, hands resting by the keyboard and a mouth within reach, with no colleagues in view. Biting is automatic, so it continues while your attention is on the task. Our working-from-home and screen-time guides cover the pattern in more detail.\n\nIn an office, being seen is a quiet brake on the habit. A home office has no such brake, and willpower is the thing the work is already using up.',
      },
      {
        heading: 'Which parts of a remote workday are the riskiest?',
        body: 'The common high-risk stretches are solo deep-work blocks, reading long documents or email, waiting on a build, a download or a slow page, and the lull between meetings. Video calls and meetings are their own case, which our meetings guide covers separately.',
      },
      {
        heading: 'Why don’t bitter polish and reminders work for remote workers?',
        body: 'Each one needs something a working day takes away: a taste barrier that survives meals and handwashing, or attention you can spare.',
        html: '<table><thead><tr><th>Approach</th><th>How it behaves across a remote workday</th></tr></thead><tbody>' +
          '<tr><td>Bitter nail polish</td><td>Wears off with eating, drinking and handwashing, and needs reapplying</td></tr>' +
          '<tr><td>Phone reminders</td><td>Rely on you noticing them, and a phone on the desk is a distraction</td></tr>' +
          '<tr><td>Willpower and self-monitoring</td><td>Compete with the focus the work needs</td></tr>' +
          '<tr><td>Stop Biting (webcam AI detection)</td><td>Runs in a browser tab or as a Mac or Windows app on the laptop you already work on, and interrupts the moment your hand nears your mouth</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'Can an app detect nail biting while I work?',
        body: 'Yes, on a laptop or desktop with a webcam. Stop Biting runs in a browser tab or as a Mac or Windows app, uses the webcam to detect nail biting and fires an audible alarm. Detection runs on your device and no camera data is sent anywhere while it runs, which you can check in your browser’s network monitor.\n\nThe limits: it only sees what your webcam sees, so it will not catch biting on your phone or away from the desk. During a video call, whether another app can use the camera at the same time varies by operating system and call software, so check that on your own setup before counting on it.',
      },
      faqSection(
        'Short answers to what remote workers ask most, each restating what the sections above explain.',
        [
          ['Does it work during video calls?', 'It depends on your operating system and call software, because both want the camera. Test it on your own setup first. It does not depend on the call itself: it works alongside your normal screen work.'],
          ['Does it send my webcam video anywhere?', 'No. Detection runs on your device and no camera data is sent while it runs.'],
          ['What does it cost?', `A ${TRIAL_HYPHEN} free trial with no credit card, then $2.99/month or $29/year.`],
          ['Will it catch biting away from my desk?', 'No. It only sees what your laptop webcam can see.'],
        ],
      ),
      verificationSection('This page was last reviewed on 5 October 2026. The remedies compared above, bitter polish and phone reminders, are general categories rather than named competitor products, so this page carries no vendor pricing or feature claims to check. We have not made a claim about running detection and a video call at the same time, because that depends on the user’s own setup.'),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/blog/nail-biting-laptop-working-from-home', label: 'Nail biting on your laptop while working from home' },
      { href: '/blog/nail-biting-at-work-meetings', label: 'Nail biting during meetings and video calls' },
      { href: '/blog/nail-biting-screen-time', label: 'How screens and phones make nail biting worse' },
      { href: '/solutions/for-desk-workers', label: 'Stop nail biting at your desk' },
      { href: '/how-it-works', label: 'How Stop Biting’s detection works' },
    ],
  };
}

function getMacContent(): PageContent {
  return {
    title: 'Stop Nail Biting on a Mac: Webcam Detection in Your Browser',
    subtitle: 'Your Mac already has the sensor this needs: how on-device webcam detection works in a browser tab, and where it stops',
    intro: `Stop Biting runs on a Mac in a browser tab, with no install: you allow the camera, keep the tab open while you work, and an alarm sounds the moment your hand reaches your mouth. Most Macs have a built-in camera; a Mac mini or Mac Studio needs an external webcam. Detection runs on your device and no camera data is sent anywhere while it runs, which you can check in your browser’s network monitor. There is a ${TRIAL_HYPHEN} free trial with no credit card, then $2.99/month or $29/year.`,
    sections: [
      {
        heading: 'Can I use Stop Biting on a Mac?',
        body: 'Yes. Open stopbiting.today in a modern browser on your Mac, sign in, allow camera access and start detection. It works as a web app (PWA), so there is nothing to download or install, and you can add it to your Dock or home screen from the browser if you want it one click away.\n\nKeep the tab open while you work. Detection only runs while the page is open and the camera is on.',
      },
      {
        heading: 'What does a Mac need to run it?',
        body: 'A modern browser, a camera that can see your hands and your face, and a few minutes for the AI models to download the first time (about 20 MB, once). A MacBook or iMac has a built-in camera. A Mac mini or Mac Studio has none, so you would plug in an external webcam.\n\nPlace the camera so your hands are in view when they rise towards your mouth. A camera that only sees your face will miss the hand.',
      },
      {
        heading: 'How is a webcam app different from a Mac menu bar app?',
        body: 'Both watch for the same moment. The difference is where they live and what else they do. A menu bar app sits in the system bar; Stop Biting is a web app that also runs on Windows and in any browser, keeps bite-free streaks and a timestamped incident history, and pairs the alarm with habit reversal guides.\n\nWe compare the Mac-specific options honestly on their own pages, with every competitor detail checked against the vendor’s site.',
        html: '<p>See <a href="/compare/stop-biting-vs-nailed">Stop Biting vs Nailed</a> and <a href="/compare/stop-biting-vs-hands-off">Stop Biting vs Hands Off</a>.</p>',
      },
      {
        heading: 'Which other nail biting apps work on a Mac?',
        body: 'Eleven others do, going by each vendor’s own pages. We have not tested them. If you want something free, look at Habitron or BitingOff, which you install, or Nonyxa Steady, which runs in the browser. If you would rather pay once than subscribe, look at Nailed’s Mac app, BiteBye, NoFingo or Awaira. If you want other habits covered too, look at Hands Off, Awaira or SmartBehavior.',
        html: '<table><thead><tr><th>App</th><th>How it runs on a Mac</th><th>Price</th><th>Checked</th></tr></thead><tbody>' +
          '<tr><td>Awaira</td><td>Mac app or browser version</td><td>$4.99/mo, $19.99/yr or $39.99 one-time, shown as discounted prices</td><td>26 December 2026</td></tr>' +
          '<tr><td>BiteBye</td><td>Installed app</td><td>$19 one-time, shown as a launch price</td><td>26 December 2026</td></tr>' +
          '<tr><td>Habitron</td><td>Installed app, Apple silicon, macOS 11 or later</td><td>Free</td><td>30 December 2026</td></tr>' +
          '<tr><td>Habit Guard</td><td>Installed app, Apple silicon, macOS 14 or later; an early version</td><td>Free, open source</td><td>30 December 2026</td></tr>' +
          '<tr><td>BitingOff</td><td>Mac App Store app, macOS 12 or later</td><td>Free on the US App Store</td><td>29 December 2026</td></tr>' +
          '<tr><td>Hands Off</td><td>Installed app</td><td>€2.99/mo</td><td>27 December 2026</td></tr>' +
          '<tr><td>NailBiteMenu</td><td>Open-source menu bar app, macOS 15.6 or later</td><td>No price found</td><td>13 October 2026</td></tr>' +
          '<tr><td>Nailed</td><td>In the browser, or a menu bar app for macOS 13 or later on Apple M1 or newer</td><td>Browser: free for 30 minutes a day, then $2.99/mo, $24.99/yr or $49.99 one-time. Mac app: $2.99</td><td>26 December 2026</td></tr>' +
          '<tr><td>NoFingo</td><td>Installed app</td><td>$30 one-time</td><td>26 December 2026</td></tr>' +
          '<tr><td>Nonyxa Steady</td><td>In the browser, no sign-in, no saved history</td><td>Free</td><td>29 December 2026</td></tr>' +
          '<tr><td>SmartBehavior</td><td>Its iPad app, on a Mac with an Apple M1 chip or later</td><td>$4.99 on the US App Store</td><td>27 December 2026</td></tr>' +
          '</tbody></table><p>Trials, privacy and tracking are in the <a href="/compare/ai-detection-apps">full comparison</a>.</p>',
      },
      {
        heading: 'Where does webcam detection stop working?',
        body: 'It only sees what the camera sees. It will not catch biting on your phone, in a lecture hall or away from the Mac. If a video call is using your camera, whether the two can share it depends on your browser and call software, so test it before relying on it.',
      },
      faqSection(
        'Short answers to what Mac users ask most, each restating what the sections above explain.',
        [
          ['Do I need to install anything on my Mac?', 'No. It runs in a browser tab as a web app. You can add it to your Dock from the browser if you like.'],
          ['Does it send my webcam video anywhere?', 'No. Detection runs on your device and no camera data is sent while it runs.'],
          ['Does my Mac need a camera?', 'Yes. MacBooks and iMacs have one built in; a Mac mini or Mac Studio needs an external webcam.'],
          ['What does it cost?', `A ${TRIAL_HYPHEN} free trial with no credit card, then $2.99/month or $29/year.`],
        ],
      ),
      verificationSection('This page was last reviewed on 30 December 2026. It describes the browser version of Stop Biting only. Each other app in the table was read on its own website or App Store listing on the date shown beside it, and none was tested. Prices and features change, so confirm on the vendor’s own site before buying.'),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-nailbitemenu', label: 'Stop Biting vs NailBiteMenu: browser app or open-source Mac menu bar app?' },
      { href: '/solutions/for-windows', label: 'Stop nail biting on Windows' },
      { href: '/compare/stop-biting-vs-nailed', label: 'Stop Biting vs Nailed: price, tracking and setup' },
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/solutions/for-remote-workers', label: 'Stop nail biting working from home' },
      { href: '/how-it-works', label: 'How Stop Biting’s detection works' },
    ],
  };
}

function getWindowsContent(): PageContent {
  return {
    title: 'Nail Biting App for Windows: No Install, Runs in Your Browser',
    subtitle: 'A Windows laptop or desktop with a webcam is all this needs: how on-device detection works in a browser tab, and where it stops',
    intro: `Stop Biting runs on Windows in a browser tab, with no install: you allow the camera, keep the tab open while you work, and an alarm sounds the moment your hand reaches your mouth. Most Windows laptops have a built-in webcam; a desktop PC usually needs an external one. Detection runs on your device and no camera data is sent anywhere while it runs, which you can check in your browser’s network monitor. There is a ${TRIAL_HYPHEN} free trial with no credit card, then $2.99/month or $29/year.`,
    sections: [
      {
        heading: 'Can I use Stop Biting on Windows?',
        body: 'Yes. Open stopbiting.today in a modern browser on your Windows PC, sign in, allow camera access and start detection. It works as a web app (PWA), so there is nothing to download or install, and you can pin it from the browser if you want it one click away.\n\nKeep the tab open while you work. Detection only runs while the page is open and the camera is on.',
      },
      {
        heading: 'What does a Windows PC need to run it?',
        body: 'A modern browser, a camera that can see your hands and your face, and a few minutes for the AI models to download the first time (about 20 MB, once). Most laptops have a built-in webcam. A desktop PC usually does not, so you would plug in an external webcam.\n\nPlace the camera so your hands are in view when they rise towards your mouth. A camera that only sees your face will miss the hand.',
      },
      {
        heading: 'How is a browser app different from installed Windows software?',
        body: 'Both watch for the same moment. The difference is setup: a web app needs no installer and no admin rights, which matters on a locked-down work laptop, and it runs the same way on a Mac. Stop Biting also keeps bite-free streaks and a timestamped incident history, and pairs the alarm with habit reversal guides.\n\nWe compare the desktop-app alternatives honestly on their own pages, with every competitor detail checked against the vendor’s site.',
        html: '<p>See <a href="/compare/stop-biting-vs-hands-off">Stop Biting vs Hands Off</a> and <a href="/compare/ai-detection-apps">every AI nail biting detection app compared</a>.</p>',
      },
      {
        heading: 'Which other nail biting apps work on Windows?',
        body: 'Nine others do, going by each vendor’s own pages. We have not tested them. If you want something free, look at Habitron, which you install, or Nonyxa Steady, which runs in the browser. If you would rather pay once than subscribe, look at BiteBye, HabitCam or Awaira. If you want other habits covered too, look at Hands Off, Awaira or SmartBehavior.',
        html: '<table><thead><tr><th>App</th><th>How it runs on Windows</th><th>Price</th><th>Checked</th></tr></thead><tbody>' +
          '<tr><td>Awaira</td><td>Windows app or browser version</td><td>$4.99/mo, $19.99/yr or $39.99 one-time, shown as discounted prices</td><td>26 December 2026</td></tr>' +
          '<tr><td>BiteBye</td><td>Installed app, Windows 10 and 11</td><td>$19 one-time, shown as a launch price</td><td>26 December 2026</td></tr>' +
          '<tr><td>HabitCam</td><td>Installed app</td><td>$19.99 one-time at launch, regularly $39.99</td><td>13 October 2026</td></tr>' +
          '<tr><td>Habitron</td><td>Installed app, Windows 10 and 11</td><td>Free</td><td>30 December 2026</td></tr>' +
          '<tr><td>Habit Guard</td><td>Installed app, Windows 10 and 11; an early version</td><td>Free, open source</td><td>30 December 2026</td></tr>' +
          '<tr><td>Hands Off</td><td>Installed app</td><td>€2.99/mo</td><td>27 December 2026</td></tr>' +
          '<tr><td>Nailed</td><td>In the browser</td><td>Free for 30 minutes a day, then $2.99/mo, $24.99/yr or $49.99 one-time</td><td>26 December 2026</td></tr>' +
          '<tr><td>Nonyxa Steady</td><td>In the browser, no sign-in, no saved history</td><td>Free</td><td>27 December 2026</td></tr>' +
          '<tr><td>SmartBehavior</td><td>Microsoft Store app</td><td>Not published on its website</td><td>27 December 2026</td></tr>' +
          '</tbody></table><p>Trials, privacy and tracking are in the <a href="/compare/ai-detection-apps">full comparison</a>.</p>',
      },
      {
        heading: 'Where does webcam detection stop working?',
        body: 'It only sees what the camera sees. It will not catch biting on your phone, in a meeting room without your PC or away from the desk. If a video call is using your camera, whether the two can share it depends on your browser and call software, so test it before relying on it.',
      },
      faqSection(
        'Short answers to what Windows users ask most, each restating what the sections above explain.',
        [
          ['Do I need to install anything on Windows?', 'No. It runs in a browser tab as a web app, with no installer.'],
          ['Does it send my webcam video anywhere?', 'No. Detection runs on your device and no camera data is sent while it runs.'],
          ['Does my PC need a webcam?', 'Yes. Most laptops have one built in; a desktop PC usually needs an external webcam.'],
          ['What does it cost?', `A ${TRIAL_HYPHEN} free trial with no credit card, then $2.99/month or $29/year.`],
        ],
      ),
      verificationSection('This page was last reviewed on 30 December 2026. The table of other apps uses details we read on each vendor’s own site or store listing on the date in its row, and the comparison page links to those sources. Prices change, so confirm before buying.'),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-habitcam', label: 'Stop Biting vs HabitCam: browser subscription or installed lifetime license?' },
      { href: '/solutions/for-mac', label: 'Stop nail biting on a Mac' },
      { href: '/compare/stop-biting-vs-hands-off', label: 'Stop Biting vs Hands Off: which should you pick?' },
      { href: '/solutions/for-remote-workers', label: 'Stop nail biting working from home' },
      { href: '/how-it-works', label: 'How Stop Biting’s detection works' },
    ],
  };
}

// ─── Competitor comparison pages ─────────────────────────────────────────────
// FACT-CHECK LOG — every competitor claim below is verified against the
// competitor's own public website and, where a vendor's site and the store
// listing it links to disagree, against that store listing too.
//
// Re-verify quarterly. When you do, update BOTH the dates in the visible copy
// and the "How we verified this page" section that closes each page — this
// comment is invisible to readers and to crawlers, so it earns the site
// nothing on its own. Never write a visible date on which a check did not run.
//
// AND UPDATE THE META DESCRIPTION. Each page's SERP/og:/twitter: copy is a
// hand-written string in COMPARE_META in server.js. It is not derived from
// anything in this file, it never appears on the page, and llms.txt quotes the
// `subtitle` below instead — so nothing fails when it contradicts the body it
// summarises. Four corrections in a row have landed in a body while that copy
// kept the retracted claim, which is the version most people read: the
// $4.99-one-time price on /compare/stop-biting-vs-nailed outlived the body's
// refusal to name a price at all. A correction here is not finished until the
// matching COMPARE_META entry has been re-read in the same edit.
//
// Last full re-verification: 2026-09-10. Previous pass: 2026-08-11. Nailed alone re-checked 2026-11-11 (below).
// 2026-12-27: Hands Off (home page), SmartBehavior (/en and the US App Store listing: $4.99, Mac needs macOS 13.5
//   and an M1) and Mavala Stop (product page) read in a browser; every claim below still held. Next: by 2027-03-27.
//
//   Hands Off     https://handsoffapp.com  (HTTP 200, re-fetched 2026-09-10)
//     CONFIRMED: "Download for Mac" and "Download for Windows", no web version;
//       "All processing happens locally on your device, no webcam data ever
//       leaves your computer"; "No video gets recorded"; "Fully GDPR
//       compliant"; "No personal data is collected, stored, or shared with
//       third parties"; interrupts "with a full-screen alert"; "3 days free,
//       then €2.99 monthly", still the only plan listed and still no annual or
//       lifetime option (pricing lives at the #pricing anchor on the home page;
//       /pricing itself returns 404); built by Lennert Soffers, who writes "I've
//       been struggling with nail biting for over 20 years".
//     CORRECTED 2026-09-10 — fifth behaviour: the site names all five BFRBs it
//       covers, "nail biting, skin picking, eyebrow/eyelash pulling, ear
//       picking, and nose picking". Our pages listed four and omitted ear
//       picking, understating its coverage.
//     CORRECTED 2026-09-10 — tracking: Hands Off now ships progress tracking.
//       "It also includes a statistics tracker to show your progress over
//       time." Our comparison table previously said "Not listed on site", and
//       our copy implied tracking was a Stop Biting exclusive. Both fixed.
//     NOT REPEATED: its FAQ asserts "70-90% reduction in episodes within the
//       first week for most users". Uncited vendor marketing — we do not cite
//       it for or against them.
//
//   Nailed        https://nailedapp.io     (HTTP 200, re-fetched 2026-09-10 and again 2026-11-11)
//     CONFIRMED: "A tiny macOS menu bar app", macOS only; "MediaPipe machine
//       learning models that run entirely in-browser via WebAssembly"; "Your
//       camera feed is processed in memory and immediately discarded"; "We have
//       no servers, no analytics, no tracking"; "No internet required"; the
//       alert is "A quick red flash and optional beep"; no free trial named
//       anywhere on the site or the store listing.
//     CORRECTED 2026-09-10 — price: nailedapp.io still advertises "$4.99 ·
//       macOS only", but the Mac App Store listing that is its only download
//       button — apps.apple.com/us/app/nailed-stop-biting-nails/id6761733224
//       (HTTP 200) — now shows the app as "Free" with the action "Get",
//       schema.org offers.price 0 USD and hasInAppPurchases false. The two
//       vendor-controlled sources disagree, so we no longer assert $4.99 as the
//       price a buyer pays; both figures are reported with their source. Do not
//       collapse this back to one number without re-checking the store listing.
//     CORRECTED 2026-09-10 — tracking: the same listing subtitles the app
//       "Offline nail-biting tracking" and states "Nailed helps you track your
//       nail biting habit". Our pages said tracking was not listed. Fixed.
//     ADDED 2026-09-10: "Requires macOS 12.0 or later and a Mac with Apple M1
//       chip or later" — a real hardware limit we had never stated.
//     RE-CHECKED 2026-11-11 (home page, US Mac App Store listing; every other
//       Nailed claim above was read again and still holds):
//       CORRECTED — price: nailedapp.io now reads "Free · macOS only" and no
//         longer contains "$4.99" anywhere; the store listing is still Free
//         (schema.org offers.price 0 USD, hasInAppPurchases false). The two
//         sources now agree, so the page states one price. Our best-apps post
//         already recorded both as free on 2026-10-23, so the site changed
//         between 2026-09-10 and 2026-10-23.
//       CORRECTED — compatibility: the listing now says "Requires macOS 13.0
//         or later and a Mac with Apple M1 chip or later" (was 12.0).
//       Listing is now titled "Nailed: Quit Nail Biting" (apps.apple.com/us/app/
//         nailed-quit-nail-biting/id6761733224, version 1.5.0 dated Oct 20).
//       If either source changes again, re-check both before editing one line.
//
//   SmartBehavior https://smart-behavior.com/en (HTTP 200, re-fetched 2026-09-10)
//     CONFIRMED: App Store, Google Play and Microsoft Store links all present;
//       treats "nail biting, skin picking, and body-focused repetitive
//       behaviors (BFRBs)", naming onychophagia, dermatillomania and
//       trichotillomania; "85% Accuracy"; "Works 100% Offline"; "All data is
//       processed exclusively on your device"; "No registration required";
//       "daily, weekly, and monthly trends"; "Installation takes only 2
//       minutes". Its website still publishes no pricing — the footer "Pricing"
//       link is href="#" and no price string appears anywhere on the page.
//     CORRECTED 2026-09-10 — macOS: its App Store listing
//       apps.apple.com/us/app/smartbehavior/id6752805381 (HTTP 200) lists
//       compatibility "Mac — Requires macOS 13.5 or later and a Mac with Apple
//       M1 chip or later", i.e. the iPad app runs on Apple Silicon Macs. We had
//       used a flat "no macOS version" as a Stop Biting differentiator, which
//       understated them; corrected to say the website lists no dedicated Mac
//       app while the iPad app runs on Apple Silicon.
//     ADDED 2026-09-10 — price: that same US listing shows "$0.99". Reported
//       explicitly as a US App Store price, because storefront prices vary and
//       the vendor's own site still publishes none.
//     CORRECTED 2026-11-17 — price: Apple's lookup API (id 6752805381, country=us)
//       returns formattedPrice "$4.99", version 1.4 dated 2025-09-25, so only the
//       price moved. The vendor's own site still publishes none.
//
//   Unbite        Apple's own lookup API for the US App Store listing, id
//     6748577284 (fetched 2026-10-13; the listing page itself rate-limited us)
//     CONFIRMED: "Unbite: Stop Nail Biting", free to download, iOS 16.4 or later,
//       version 1.2.1; "Log nail biting urges and episodes with just a tap";
//       premium features "unlock with subscription after free trial"; "All data
//       is stored locally on your device"; "No cloud sync, no tracking, no ads".
//       The words "camera" and "detect" do not appear in the description.
//     NOT VERIFIED BY US on 2026-10-13: the in-app purchase prices (the API does not
//       return them). READ 2026-11-17 on the listing page: "In-App Purchases Yes,
//       Annual Full Access $17.99, Weekly Full Access $2.99".
//
//   NailBiteMenu  https://github.com/killian31/NailBiteMenu and
//     https://killian31.github.io/NailBiteMenu/ (both fetched 2026-10-13)
//     CONFIRMED verbatim: "A menu bar app that uses your Mac's camera to detect
//       nail-biting in real time, locally and privately."; requires macOS 15.6
//       Sequoia or later; bundled Core ML models with a sensitivity threshold
//       slider; on detection "A compact overlay with a countdown and 'Stay
//       mindful' action" that dismisses after three seconds or on Enter, plus an
//       optional macOS notification with sound; "All processing happens
//       on-device. The camera feed never leaves your Mac."; "No accounts, no
//       cloud, 100% local processing"; distributed as a DMG from GitHub
//       releases (may need Open Anyway in System Settings for an unidentified
//       developer warning); the "Swift source and Core ML models" are described
//       as "now open source".
//     NOT FOUND: a price or the word "free", a licence name, an accuracy figure,
//       a Windows or browser version.
//
//   HabitCam      https://habitcam.app (fetched 2026-10-13)
//     CONFIRMED verbatim: "Monitors your webcam to help you become aware of
//       repetitive behaviors including hair pulling, skin picking, and nail
//       biting."; behaviours "Hair pulling (from scalp, eyebrows, eyelashes),
//       face-focused skin picking, and nail biting behaviors that occur within
//       your webcam's view"; downloads for Windows 10 and above and a Linux
//       AppImage; "All video processing happens locally on your device - no
//       webcam data is ever transmitted, stored, or shared"; "only connects to
//       the internet for initial license validation and when you choose to
//       check for updates"; 7-day free trial, no credit card; lifetime license
//       $19.99 (launch special, regularly $39.99), "Use on 1 Device", "No
//       Subscription".
//     NOT FOUND: a Mac download, who makes it, any accuracy figure.
//
//   BiteLess      https://apps.apple.com/us/app/biteless-nail-biting-alert/id6743394450
//     (US App Store listing, fetched 2026-10-08; no separate vendor site found)
//     CONFIRMED verbatim: "Automatically monitors your nail-biting actions and
//       provides real-time alerts on your watch"; AI models "trained on hand
//       motion data in 3D space" detecting "hand movements towards the face";
//       "Alerts you with a vibration or alarm if it detects nail-biting for over
//       1-2 seconds"; "Each session lasts up to one hour, and you can start
//       unlimited sessions"; needs an Apple Watch and an iPhone (iOS 16.0+,
//       watchOS 9.0+); in-app purchases Monthly $9.99 and Annual $69.99;
//       "Currently, the app supports watches worn on the left wrist ... Right-
//       wrist support will be available in an upcoming update."
//     NOT FOUND: any free trial, any accuracy figure. The listing's rating (1
//       rating at the check date) is deliberately not used.
//
//   Pavlok        https://pavlok.com and https://pavlok.com/pages/habit-nail-biting
//     (both fetched 2026-10-08)
//     CONFIRMED (home): "World's #1 Habit Breaking Wearable"; it "uses aversion
//       technology"; feedback is an electric shock, vibration or a chime; "Quit
//       Nail Biting" is listed as a use case; a dedicated app syncs with the
//       device; shown prices: Shock Clock 3 $134.99, Pavlok Ring $99.99, and a
//       $19/month subscription option for the Shock Clock 3.
//     CONFIRMED (nail-biting page): the user triggers the shock themselves:
//       "Shock yourself via tapping the wristband or using the remote in the app
//       while performing the behavior" and "Every time that you catch yourself
//       biting or picking at your nails, shock yourself".
//     NOT FOUND on the pages fetched: automatic detection of nail biting, a
//       refund or guarantee, a price for the Pavlok 3. The page states what
//       Pavlok describes and never says what a product lacks. Search snippets
//       about study results or success rates were NOT used.
//     CORRECTED 2026-11-17 — guarantee: the nail-biting page says "We also offer a
//       6 month money back guarantee, so if for some reason Pavlok does not help
//       you kick your nail biting habit, we will refund your purchase no questions
//       asked!" Our 2026-10-08 read missed it and the page said none was stated,
//       which favoured us. Prices are NOT re-stated: on 2026-11-17 the store was
//       in a Black Friday sale and the home page no longer shows device prices,
//       so the dated 8 October prices stay dated; re-check after the sale.
//     CORRECTED 2026-12-04 — prices: a "Cyber Monday is here! 40% OFF + $20 in
//       credit" sale was still running and the home page showed no device price.
//       https://pavlok.com/products.json listed shock-clock-3 at 105.99
//       (compare_at 159.99) and pavlok-ring from 105.99 (compare_at 159.99; a
//       second variant 154.99 / 209.99); the menu reads "Try SC3 for $19/mo".
//       The page now gives the 4 December sale prices with their date and keeps
//       the October figures as history. Regular (non-sale) prices: re-check.
//     CORRECTED 2026-12-17 — detection: the "Quit Nail Biting" link in Pavlok's
//       menu (shop.pavlok.com/pages/nail-biting) lands on
//       https://pavlok.com/pages/nail-biting, which says "Pavlok automatically
//       detects nail-biting in real-time and delivers gentle zaps" and "Pavlok
//       will detect if your hand is raised and vibrate or zap automatically",
//       and "We offer a 6-month return policy for purchases made directly from
//       pavlok.com ... for a full refund". pavlok.com/pages/habit-nail-biting now
//       holds only an affiliate FAQ, without the "shock yourself" text. The page
//       no longer says the user triggers the shock. Prices: the sale is over for
//       the devices; products.json lists shock-clock-3 at 159.99 and pavlok-ring
//       from 159.99 (compare_at equal; a second ring variant 209.99); the
//       menu still reads "Try SC3 for $19/mo".
//
//   NailKeeper    https://nailkeeper.app and its App Store listing
//     apps.apple.com/us/app/nailkeeper-stop-biting-nails/id1579004361 (both
//     fetched 2026-10-06)
//     CONFIRMED verbatim (site): "Take photos to track how your nails grow and
//       change over time."; "Monitor how much time has passed since you quit.
//       Restart the timer if you relapse."; "Set up notifications to take photos
//       and log your progress."; App Store and Google Play download buttons;
//       price shown as "Free".
//     CONFIRMED (App Store): "Free" with in-app purchases listed as NailKeeper
//       Pro $19.99, Unlimited Access $4.99, NailKeeper Pro Annual $9.99;
//       compatibility iPhone, iPad and Mac (Mac needs macOS 12.0+ and an Apple
//       M1 chip or later). Prices are the US storefront's at the check date.
//     NOT FOUND on either page: any mention of real-time detection or of using a
//       camera to detect biting, and any trial length. The page therefore says
//       what they describe and never says what the app lacks.
//
//   Mavala Stop   https://www.mavala.com/products/mavala-stop (200, 2026-09-10)
//     CONFIRMED verbatim: "MAVALA Stop helps you regain healthy nails with its
//       bitter-tasting, colourless formula that discourages putting fingers in
//       your mouth."
//
//   HabitAware    https://habitaware.com (429 to curl; read through a browser, 2026-11-17)
//     CORRECTED 2026-11-17 — price: the US store page and its products feed list
//       the Keen2 Bracelet at $169.00 (compare-at $179.00) and "Preorder: Keen3 +
//       1 Year Pro Membership" at $199.00 (compare-at $249.00); the home page says
//       "Preorder Keen3 Shipping January 2027. Includes one year of Keen3 Pro".
//       Our pages said no price was stated. Black Friday sale prices: re-check.
//     RE-CHECKED 2026-12-04 (products feed; product pages answered 429 to curl):
//       Keen2 Bracelet 169.00 (compare_at 179.00, available false, home page
//       shows "Sold out"); "Keen3 + Pro App" 199.00 (compare_at 249.00); home
//       page still says "Shipping January 2027" and "one year of Keen3 Pro".
//       The intro of /compare/stop-biting-vs-habitaware still said no bracelet
//       price was stated, contradicting its own table; fixed.
//
//   Streaks       https://streaks.app      (streaksapp.com now answers 301 to it; re-fetched 2026-09-10 and 2026-11-17)
//     CORRECTED 2026-11-17: the site was redesigned. Its Apple Health tasks are
//       steps, water, medication, daylight, mindful minutes and Activity rings;
//       "heart rate" and "blood pressure" appear nowhere in its text (the page
//       said both). The streak line now reads "Miss a day and your streak goes
//       back to zero" (the page quoted "…or your streak will reset to zero
//       days" as Streaks' own wording). Site: "A one-time purchase, with no
//       subscription"; our pages state no Streaks price.
//     CONFIRMED verbatim: "Don't break the chain, or your streak will reset to
//       zero days"; "With the iOS Health app, Streaks can automatically track
//       certain goals", listing steps, heart rate and blood pressure.
//
//   Habitica      https://habitica.com     (HTTP 200 but NOT RE-VERIFIABLE)
//     Could not be re-verified from the vendor's own site on 2026-09-10:
//       habitica.com returns a JS-only shell with five words of extractable
//       text ("Habitica - Gamify Your Life"). The manual-logging claim was
//       instead confirmed from Habitica's own App Store listing (id994882113,
//       HTTP 200): "When you do something in real life, check it off in the
//       app". The visible copy now attributes it that way rather than to the
//       site. If the site becomes crawlable again, move the attribution back.
//
//   "Tally"       REMOVED 2026-09-10 — the name was ambiguous (several habit
//     trackers ship under it), no specific vendor page could be identified, and
//     so the claim could not be re-verified. The name is no longer used.
//
// Stop Biting facts come from our own published pages (llms.txt, /pricing,
// /how-it-works).

/**
 * Visible, dated provenance line that closes every compare/solutions page.
 *
 * The FACT-CHECK LOG above is exactly the kind of work that earns trust — and
 * as a code comment it earned none, because neither readers nor crawlers ever
 * saw it. This surfaces the same fact in the page body using the file's native
 * `sections` shape, so it survives into the server-side copy that non-JS
 * crawlers receive without any change to PageContent or its consumers.
 *
 * Keep each note honest about scope: state only the vendors actually checked,
 * and only on a date the check actually ran.
 */
function verificationSection(body: string, sources: string[] = []): { heading: string; body: string; html?: string } {
  // The vendor pages the check was run against, as links, so a reader can open
  // the same source. The date in `body` is the date of the check; adding a link
  // does not re-verify anything.
  const html = sources.length
    ? `<p class="sg-note"><strong>Sources checked:</strong> ${sources
        .map(u => `<a class="sg-link" style="display:inline-block;padding-block:.35rem" href="${u}" target="_blank" rel="noopener noreferrer">${u.replace(/^https:\/\//, '')}</a>`)
        .join(' ')}</p>`
    : undefined;
  return html ? { heading: 'How we verified this page', body, html } : { heading: 'How we verified this page', body };
}

/**
 * The FAQ block every compare/solutions page closes its argument with.
 *
 * A question-shaped heading with a short answer directly under it is the unit
 * AI answer engines extract — a heading that states a topic ("Price breakdown")
 * gives them nothing to match a query against. The heading string is fixed here
 * rather than repeated at nine call sites so the shape stays identical across
 * pages: one <h3> question, one <p> answer, nothing nested.
 *
 * `.blog-html-block` in src/index.css has no h3 rule and Tailwind's preflight
 * resets headings to body size, so the weight and spacing are inline; drop them
 * if a shared h3 rule is ever added there.
 *
 * Every answer must restate something the page already argues above. These
 * blocks are a second, more extractable presentation of the page's own copy —
 * never a place to introduce a claim the body does not make and the fact-check
 * log above has not verified.
 */
function faqSection(body: string, pairs: [string, string][]): { heading: string; body: string; html: string } {
  return {
    heading: 'Frequently asked questions',
    body,
    html: pairs.map(([q, a]) => `<h3 style="font-weight:600;margin-top:1rem">${q}</h3><p>${a}</p>`).join(''),
  };
}

function getVsHandsOffContent(): PageContent {
  return {
    title: 'Stop Biting vs Hands Off: Which Should You Pick?',
    subtitle: 'Two on-device AI apps that catch nail biting through your webcam, compared honestly on platforms, coverage, price, and privacy',
    intro: 'Pick Hands Off if you have several body-focused repetitive behaviours and live on the desktop; pick Stop Biting if nail biting is your specific problem, or you want a browser version or an annual plan. Monthly they cost the same — $2.99 for Stop Biting, €2.99 for Hands Off, each after a free trial — but Hands Off’s site lists no annual option, while Stop Biting’s is $29/year, about $2.42/month. Stop Biting and Hands Off solve the same core problem the same way: on-device AI watches your webcam and interrupts nail biting the moment it starts, without sending camera data anywhere. The real differences are coverage and platform. Hands Off covers five body-focused repetitive behaviors on Mac and Windows; Stop Biting focuses on nail biting, adds a no-install web app and a large habit-reversal content library. Disclosure: Stop Biting is our product — this is our honest attempt at a fair comparison, with every Hands Off claim re-verified against handsoffapp.com on 27 December 2026.',
    sections: [
      {
        heading: 'Stop Biting vs Hands Off: what’s the difference?',
        body: 'Both are on-device webcam detectors. Hands Off covers five behaviours on Mac and Windows; Stop Biting focuses on nail biting and adds a no-install web app and an annual plan.\n\nBoth apps were checked side by side on 27 December 2026. Pricing and features change — always confirm on the vendor’s own site before buying.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>Hands Off</th></tr></thead><tbody>' +
          '<tr><td>Platforms</td><td>Web app (PWA) in a browser on Mac or Windows</td><td>Mac, Windows desktop</td></tr>' +
          '<tr><td>Behaviors detected</td><td>Nail biting (focused)</td><td>Five BFRBs — its site lists nail biting, skin picking, eyebrow or eyelash pulling, ear picking, and nose picking</td></tr>' +
          '<tr><td>Detection</td><td>On-device AI (MediaPipe/WebAssembly)</td><td>On-device AI — all processing local</td></tr>' +
          '<tr><td>Price</td><td>$2.99/month or $29/year</td><td>€2.99/month (monthly plan only listed)</td></tr>' +
          `<tr><td>Free trial</td><td>${TRIAL_DAYS_TEXT}, no credit card</td><td>3 days</td></tr>` +
          '<tr><td>Progress tracking</td><td>Bite-free streaks and a timestamped incident history</td><td>Yes — its site says it “includes a statistics tracker to show your progress over time”</td></tr>' +
          '<tr><td>Privacy</td><td>Detection runs on your device; no camera data is sent while it runs</td><td>States no video is recorded, GDPR compliant, no personal data collected</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'What do Stop Biting and Hands Off have in common?',
        body: 'The overlap is bigger than the differences, and it’s worth saying so. Both apps use real-time AI on your webcam feed, both process everything locally on your machine, and both fire an alert the moment your hand approaches your mouth — the external awareness signal that habit reversal research identifies as the key ingredient for stopping automatic biting.\n\nBoth also price the entry point almost identically: about three dollars or euros a month, after a free trial. Neither records video or uploads camera data. If your only question is "does the core mechanism work the same way?", the answer is essentially yes.',
      },
      {
        heading: 'What does Hands Off do better than Stop Biting?',
        body: 'Hands Off covers more behaviors. Its site markets detection for five common body-focused repetitive behaviors, listing nail biting, skin picking, eyebrow or eyelash pulling, ear picking, and nose picking. If you have multiple BFRBs — say you bite your nails and pick at skin — one Hands Off subscription addresses contexts Stop Biting simply doesn’t attempt to cover.\n\nIt also tracks progress. Its site states that Hands Off “includes a statistics tracker to show your progress over time”, so measurement is not a reason to choose us over them — an earlier version of this page implied it was, and that was wrong.\n\nIt’s also a credible, personal product: Hands Off is built by a founder who describes his own twenty-year struggle with nail biting, states GDPR compliance explicitly, and interrupts episodes with a full-screen alert. For a desktop-only, multi-behavior use case, it’s a genuinely strong choice.',
      },
      {
        heading: 'What does Stop Biting do better than Hands Off?',
        body: 'Stop Biting runs in the browser. Hands Off is a Mac/Windows download; Stop Biting works as a no-install web app (PWA), which matters on locked-down work laptops where you can’t install software.\n\nStop Biting has an annual plan. Hands Off’s site lists a single €2.99/month subscription. Stop Biting is $2.99/month or $29/year — about $2.42/month if you commit, roughly 19% cheaper than paying monthly.\n\nStop Biting pairs detection with treatment content. The alarm is the awareness trigger; the library of over 100 science-backed guides on habit reversal training, competing responses, and trigger mapping turns that trigger into a method. Stop Biting also tracks bite-free streaks and keeps a timestamped incident history — but Hands Off ships a statistics tracker of its own, so treat this as a difference in what gets measured, not as a feature they lack.\n\nThe honest counterpoint: if your problem is skin picking or hair pulling rather than nail biting, Stop Biting is the wrong tool — it detects nail biting only.',
      },
      {
        heading: 'How much do Stop Biting and Hands Off cost?',
        body: `Stop Biting: $2.99/month or $29/year (about $2.42/month), with a ${TRIAL_HYPHEN} free trial and no credit card required to start.\n\nHands Off: €2.99/month with a 3-day free trial, cancel anytime. No yearly or lifetime option is listed on its pricing page.\n\nOver one year at these listed prices, Stop Biting’s annual plan costs $29 versus roughly €35.88 for twelve months of Hands Off. If you only need an app for a month or two, the two are effectively the same price. Pricing verified on both sites on 27 December 2026 and subject to change.`,
      },
      {
        heading: 'How does each app handle your camera data?',
        body: 'Neither sends it anywhere — both process the webcam feed entirely on your device. This is a tie, and that’s good news. Hands Off states that all processing happens locally, no video gets recorded, and no personal data is collected — it is explicitly GDPR compliant. Stop Biting runs MediaPipe models compiled to WebAssembly directly on your device: detection runs on your device and no camera data is sent while it runs, which you can verify yourself with your browser’s network monitor.\n\nWhichever app you choose here, you are not trading privacy for the feature.',
      },
      {
        heading: 'What are the alternatives to Hands Off?',
        body: 'It depends on why you are looking. These are webcam apps that do the same job, going by each vendor’s own pages. Apart from Stop Biting, which is ours, we have not tested them.\n\nIf you cannot install software, pick one that runs in the browser: Stop Biting, Nailed’s web app, Awaira or Nonyxa Steady. If you want to pay once, look at BiteBye or Awaira. If you want something free, Nonyxa Steady runs in the browser and BitingOff runs on a Mac. If you need skin picking or hair pulling covered too, Awaira is the closest match, and Hands Off itself may still be the right choice.',
        html: '<table><thead><tr><th>Alternative</th><th>Runs on</th><th>Price</th><th>Checked</th></tr></thead><tbody>' +
          '<tr><td>Stop Biting (ours)</td><td>Browser on Mac or Windows</td><td>$2.99/month or $29/year</td><td>29 December 2026</td></tr>' +
          '<tr><td>Nailed</td><td>Browser on Windows, Mac or Linux; separate Mac app</td><td>Free for 30 minutes a day, then $2.99/mo, $24.99/yr or $49.99 one-time; Mac app $2.99</td><td>26 December 2026</td></tr>' +
          '<tr><td>Awaira</td><td>Mac, Windows, Linux, Android, iPhone and a browser version</td><td>$4.99/mo, $19.99/yr or $39.99 one-time, shown as discounted prices</td><td>26 December 2026</td></tr>' +
          '<tr><td>BiteBye</td><td>Mac, Windows 10 and 11</td><td>$19 one-time, shown as a launch price</td><td>26 December 2026</td></tr>' +
          '<tr><td>Nonyxa Steady</td><td>Computer browser, no sign-in, no saved history</td><td>Free</td><td>29 December 2026</td></tr>' +
          '<tr><td>Habitron</td><td>Mac (Apple silicon), Windows, Android</td><td>Free</td><td>30 December 2026</td></tr>' +
          '<tr><td>BitingOff</td><td>Mac, macOS 12 or later</td><td>Free on the US App Store</td><td>29 December 2026</td></tr>' +
          '</tbody></table><p>Behaviours, trials and more apps are in the <a href="/compare/ai-detection-apps">full comparison of AI detection apps</a>.</p>',
      },
      faqSection(
        'Unless an answer names another date, it uses the same 27 December 2026 verification against handsoffapp.com as the rest of this page.',
        [
          ['Is there a free alternative to Hands Off?', `Yes. Habitron is free for Mac, Windows and Android and also covers hair pulling and skin picking (checked on 30 December 2026). Nonyxa Steady is a free sound reminder in the browser, and BitingOff is a free Mac app on the US App Store (both checked on 29 December 2026). Stop Biting is paid after a ${TRIAL_HYPHEN} free trial with no credit card.`],
          ['Is Stop Biting or Hands Off more private?', 'Both process the webcam feed entirely on your device and neither transmits camera data. Stop Biting publishes a technical explainer of its on-device detection; Hands Off states it records no video and is GDPR compliant.'],
          ['Does Hands Off have a web version?', 'No — as of 27 December 2026 it’s a Mac and Windows download. Stop Biting additionally runs in the browser as a PWA.'],
          ['Which is cheaper?', 'Monthly, they’re effectively the same (~$/€2.99). Stop Biting’s $29/year annual plan is about 19% cheaper over a year; Hands Off lists no annual option.'],
          ['Does Hands Off track your progress?', 'Yes. Its site states the app includes a statistics tracker that shows your progress over time. Stop Biting tracks bite-free streaks and a timestamped incident history. Both measure progress, so decide on what you want measured rather than on whether measurement exists at all.'],
          ['Can either detect skin picking or hair pulling?', 'Hands Off markets coverage of five BFRBs — nail biting, skin picking, eyebrow or eyelash pulling, ear picking and nose picking. Stop Biting focuses on nail biting only.'],
          ['Do both work on Windows?', 'Yes. Both support Windows and Mac; only Stop Biting also runs in a browser.'],
        ],
      ),
      {
        heading: 'Which should you pick: Stop Biting or Hands Off?',
        body: 'Pick Hands Off if you have multiple body-focused repetitive behaviors and live on the desktop — one subscription covering five behaviors is the better fit.\n\nPick Stop Biting if nail biting is your specific problem, you want to run detection in a browser without installing anything, you’d rather pay ~$2.42/month on the annual plan, or you want bite-free streaks, a timestamped incident history and habit-reversal coaching around the detector.\n\nBoth offer a free trial, so the cheapest way to decide is to try the one that matches your situation.',
      },
      verificationSection('Every Hands Off detail on this page — platforms, the five behaviours it lists, price, trial length, privacy statements and its statistics tracker — was read again on handsoffapp.com on 27 December 2026 and none of it had changed since our check on 10 September 2026. Each quotation is Hands Off’s own wording. The September check corrected two things in our favour that were not true: Hands Off lists a fifth behaviour, ear picking, that we had omitted, and it ships a statistics tracker that an earlier version of this page treated as something only we offered. The other apps in the alternatives table were read on their own pages on the dates shown there. We re-verify competitor details quarterly and date them here rather than leaving you to guess how old they are. Prices and features change — confirm on handsoffapp.com before buying.', ['https://handsoffapp.com']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-habitcam', label: 'Stop Biting vs HabitCam: browser subscription or installed lifetime license?' },
      { href: '/solutions/for-windows', label: 'Stop nail biting on Windows: webcam detection in your browser' },
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/compare/stop-biting-vs-nailed', label: 'Stop Biting vs Nailed: price, tracking and setup' },
      { href: '/compare/stop-biting-vs-smartbehavior', label: 'Stop Biting vs SmartBehavior: which fits where you bite' },
      { href: '/blog/best-apps-to-stop-nail-biting', label: 'Best tools to stop nail biting, ranked by evidence' },
      { href: '/how-it-works', label: 'How Stop Biting’s AI detection works' },
    ],
  };
}

function getVsNailedContent(): PageContent {
  return {
    // Rewritten 2026-12-26: Nailed stopped being free and stopped being Mac-only. nailedapp.io (copy of 2026-12-25) sells a
    // web app with 30 free minutes a day, then $2.99/mo, $24.99/yr or $49.99 one-time; the Mac app is $2.99 on the US Mac
    // App Store. Write its lifetime price as "one-time": "$N once" is how our own Lifetime plan is written (lifetimePages.test).
    title: 'Stop Biting vs Nailed: Price, Tracking and Setup Compared',
    subtitle: 'Two browser apps built on the same detection engine: a minimal alert with a free half hour a day, or an alarm with streaks and a history',
    intro: 'Choose Nailed if you want the lower price, no account, or a small Mac menu bar app; choose Stop Biting, at $2.99/month or $29/year, if you want streaks, a history of when you bite and habit-reversal content around the alarm. Both use Google’s MediaPipe models running via WebAssembly on your own device, and both now run in a browser on Mac or Windows. Nailed’s web app is free for 30 minutes a day, then $2.99/month, $24.99/year or $49.99 one-time for all-day use. Its Mac app is a separate purchase, $2.99 on the US Mac App Store. Stop Biting is a subscription that adds streak tracking, incident history and a habit-reversal content library. Disclosure: Stop Biting is our product. We checked every Nailed claim here against nailedapp.io and its App Store listing on 26 December 2026 and tried to represent it fairly.',
    sections: [
      {
        heading: 'Stop Biting vs Nailed: what’s the difference?',
        body: 'Same detection engine, different scope: Nailed is a deliberately minimal alert; Stop Biting puts streak tracking, incident history and a habit-reversal content library around it.\n\nChecked against nailedapp.io and Nailed’s US Mac App Store listing on 26 December 2026. Pricing and features change, so confirm on the vendor’s site before buying.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>Nailed</th></tr></thead><tbody>' +
          '<tr><td>Platforms</td><td>Web app (PWA) in a browser on Mac or Windows</td><td>Web app in Chrome, Edge or Firefox on Windows, Mac or Linux; separate Mac menu bar app for macOS 13 or later on an Apple M1 chip or later</td></tr>' +
          '<tr><td>Price</td><td>$2.99/month or $29/year</td><td>Web app: $2.99/month, $24.99/year or $49.99 one-time. Mac app: $2.99 on the US Mac App Store, not included in the web plans</td></tr>' +
          `<tr><td>Free use</td><td>${TRIAL_DAYS_TEXT} with no daily limit, no credit card</td><td>30 minutes a day in the web app</td></tr>` +
          '<tr><td>Account</td><td>Google sign-in required</td><td>None needed for the web app</td></tr>' +
          '<tr><td>Detection engine</td><td>MediaPipe models via WebAssembly, on-device</td><td>MediaPipe models via WebAssembly, on-device</td></tr>' +
          '<tr><td>Alerts</td><td>Audible alarm, multiple alert types</td><td>Red screen flash, optional beep</td></tr>' +
          '<tr><td>Tracking</td><td>Bite-free streaks and a timestamped incident history</td><td>The Mac listing is subtitled “Offline nail-biting tracking”; we found no streaks or incident history described on its site</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'Do Stop Biting and Nailed use the same detection technology?',
        body: 'Yes. Both run MediaPipe models, compiled to WebAssembly, locally on your own machine.\n\nNailed’s site says camera frames are processed on the device, held in memory and discarded, with no analytics or tracking in either app. Stop Biting’s detection works the same way: it runs on your device and no camera data is sent while it runs. Our website does count page visits with Google Analytics.\n\nSo the honest question isn’t which detector is real. Both are. It’s how much you want around the detector.',
      },
      {
        heading: 'Why choose Nailed over Stop Biting?',
        body: 'It costs less. The monthly price is the same, but its yearly plan is $24.99 against our $29, and its one-time price is $49.99. If half an hour a day is enough, the web app costs nothing.\n\nIt asks for less. The web app needs no account, and its site says neither app has analytics or tracking.\n\nIt has a native Mac app. That one lives in the menu bar and works offline, for $2.99 on the US Mac App Store. If you just want the awareness signal and nothing else, Nailed is a well-made tool.',
      },
      {
        heading: 'Why choose Stop Biting over Nailed?',
        body: `The record. Stop Biting keeps bite-free streaks and a timestamped history, and you can tag each bite with what set it off. After a week you can see when and why you bite. We found no streaks or history described on Nailed’s site.\n\nThe method. It comes with over 100 guides on habit reversal training and a suggested hand exercise after each alarm, so the alert leads somewhere.\n\nA trial that covers a full workday. Stop Biting’s ${TRIAL_HYPHEN} trial has no daily time limit and needs no credit card, so you can test it for as long as you sit at your desk. Nailed’s free use stops at 30 minutes a day, but it never expires.\n\nThe honest counterpoint: if the awareness signal alone fixes your habit, Stop Biting’s subscription buys you things you may not need, and Nailed is cheaper.`,
      },
      {
        heading: 'Which is cheaper, Stop Biting or Nailed?',
        body: 'Nailed web app: free for 30 minutes a day, then $2.99/month, $24.99/year or $49.99 one-time. Nailed Mac app: $2.99 on the US Mac App Store. Stop Biting: $2.99/month, or $29/year (~$2.42/month).\n\nBy the month they cost the same. By the year, or for one payment, Nailed is cheaper.\n\nWhat the subscription pays for is the rest of the system: streaks, a history you can review, trigger tags, alert options and the content library. Whether that is worth it depends on how established your habit is. If a nudge is enough, take the cheaper app. If the habit has survived earlier attempts, the record of when and why you bite is the part worth paying for.',
      },
      {
        heading: 'Should I buy Nailed or subscribe to Stop Biting?',
        body: 'Choose Nailed if: price decides it, you don’t want an account, you want a Mac menu bar app, or you’re confident a red flash and a beep will do it.\n\nChoose Stop Biting if: you want streaks and a history to measure progress, you want to know what sets the habit off, or your habit has survived previous attempts and you want habit-reversal guides beside the detector.\n\nBoth can be tried in a browser without paying, so the quickest way to choose is to use each one at your own desk.',
      },
      faqSection(
        'Every answer below rests on the same 26 December 2026 check of nailedapp.io and its US Mac App Store listing.',
        [
          ['Does Nailed work on Windows?', 'Yes, in the browser. Its web app runs in Chrome, Edge or Firefox on Windows, Mac or Linux. Its installed app is for Mac only. Stop Biting also runs in a browser on Mac or Windows.'],
          ['Is Nailed free?', 'Partly. Its web app is free for 30 minutes a day; all-day use is $2.99/month, $24.99/year or $49.99 one-time. The Mac app was listed at $2.99 on the US Mac App Store. It was free when we checked in November 2026, so older reviews may still say so.'],
          ['Does Nailed track your progress?', 'Its Mac App Store listing is subtitled “Offline nail-biting tracking”. We found no streaks or reviewable incident history described on its site.'],
          ['Does Nailed have a free trial?', `It offers 30 free minutes a day in the web app rather than a trial. Stop Biting has a ${TRIAL_HYPHEN} trial with no daily limit and no credit card.`],
        ],
      ),
      verificationSection('Every Nailed detail on this page was checked on 26 December 2026 against nailedapp.io and its US Mac App Store listing. The page was rewritten that day because Nailed had changed: in November it was a free, Mac-only app, and it now sells a web app with a free daily allowance and charges for the Mac app. Prices and features change, so confirm on its own site before buying.', ['https://nailedapp.io']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-nailbitemenu', label: 'Stop Biting vs NailBiteMenu: browser app or open-source Mac menu bar app?' },
      { href: '/solutions/for-mac', label: 'Stop nail biting on a Mac: webcam detection in your browser' },
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/compare/stop-biting-vs-hands-off', label: 'Stop Biting vs Hands Off: which should you pick?' },
      { href: '/blog/mediapipe-ai-detection-explained', label: 'How MediaPipe detection works: a technical explainer' },
      { href: '/pricing', label: 'Stop Biting pricing — free trial, $2.99/month or $29/year' },
    ],
  };
}

function getVsSmartBehaviorContent(): PageContent {
  return {
    // Not "Desktop and Web vs Mobile": SmartBehavior ships a Windows app and
    // its iPad app runs on Apple Silicon Macs, so a desktop/mobile split puts
    // back the flat "no macOS version" differentiator the body already dropped.
    // The title now states the decision the page actually makes, which no
    // platform correction can falsify.
    title: 'Stop Biting vs SmartBehavior: Which Fits Where You Bite?',
    subtitle: 'The clearest split in the category: where do you actually bite your nails: at a computer, or everywhere else?',
    intro: `Choose SmartBehavior if most of your biting happens away from a computer — it’s the only app here with native iPhone and Android apps, and though its own website publishes no price, its US App Store listing showed $4.99 on 27 December 2026. Choose Stop Biting, at $2.99/month or $29/year with a ${TRIAL_HYPHEN} free trial, if you bite at a desk, on Mac, Windows or in a browser. Both use on-device AI to catch nail biting through a camera, and both keep processing entirely local — SmartBehavior claims 85% accuracy and runs 100% offline. The decision between them is mostly about platform. SmartBehavior has native iPhone and Android apps plus Windows; Stop Biting covers Mac, Windows, and the browser. Disclosure: Stop Biting is our product — this comparison aims to be honest, and every SmartBehavior claim was re-verified against smart-behavior.com and its App Store listing on 27 December 2026.`,
    sections: [
      {
        heading: 'Stop Biting vs SmartBehavior: what’s the difference?',
        body: 'Platform, mostly. SmartBehavior has native iOS and Android apps plus Windows; Stop Biting covers Mac, Windows and the browser, and publishes its pricing.\n\nDetails re-verified against smart-behavior.com and SmartBehavior’s App Store listing on 27 December 2026. Pricing and features change — confirm on the vendor’s site before deciding.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>SmartBehavior</th></tr></thead><tbody>' +
          '<tr><td>Platforms</td><td>Web app (PWA) in a browser on Mac or Windows</td><td>iOS, Android, Windows. No dedicated Mac app, but its App Store listing says the iPad app runs on a Mac with an Apple M1 chip or later</td></tr>' +
          '<tr><td>Native mobile app</td><td>No</td><td>Yes — iPhone and Android</td></tr>' +
          '<tr><td>Behaviors detected</td><td>Nail biting (focused)</td><td>Nail biting, skin picking, hair pulling, and other BFRBs</td></tr>' +
          '<tr><td>Detection</td><td>On-device (MediaPipe/WebAssembly); offline after initial load</td><td>On-device, 100% offline; claims 85% accuracy</td></tr>' +
          `<tr><td>Pricing</td><td>Published: $2.99/month or $29/year, ${TRIAL_HYPHEN} free trial</td><td>Not published on its website; its US App Store listing showed $4.99 (27 Dec 2026)</td></tr>` +
          '<tr><td>Tracking</td><td>Streaks and incident history</td><td>Daily, weekly, and monthly trend analytics</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'What does SmartBehavior do better than Stop Biting?',
        body: 'SmartBehavior is the only app in this comparison with native mobile apps. If a large share of your biting happens away from a computer — on the couch with your phone, commuting, in bed — a detector that lives on your phone addresses contexts a desktop-and-browser app doesn’t. That’s a real gap on our side, and if "on my phone" describes most of your habit, SmartBehavior is the better fit today.\n\nIt also covers more than nail biting — its site names onychophagia, dermatillomania (skin picking) and trichotillomania (hair pulling) — runs 100% offline with all processing on-device, requires no registration to start, and tracks daily, weekly, and monthly trends. Its stated setup time is about two minutes.',
      },
      {
        heading: 'What does Stop Biting do better than SmartBehavior?',
        body: `Desktop coverage. SmartBehavior lists iOS, Android, and Windows apps and no dedicated macOS app — but to be fair to them, its App Store listing states the iPad app runs on a Mac with an Apple M1 chip or later, so Apple Silicon Mac users are not shut out. They get the iPad app rather than something built for a desktop. Stop Biting is built for desktop use on both Mac and Windows, including older Intel Macs, and because it also runs in the browser it works even on machines where you can’t install anything.\n\nPublished pricing. Stop Biting publishes its prices: $2.99/month or $29/year, with a ${TRIAL_HYPHEN} free trial and no credit card required. SmartBehavior publishes none on its own website — the footer’s “Pricing” link doesn’t go anywhere — so you have to open an app store to find out what you’d pay. Its US App Store listing showed $4.99 when we checked on 27 December 2026 (it showed $0.99 in September), and storefront prices vary, so check your own.\n\nDepth of treatment content. Stop Biting surrounds its detector with over 100 science-backed guides on habit reversal training — the method with the strongest clinical evidence for stopping nail biting — plus streak tracking and a full incident history.\n\nWorth stating plainly: for many desk workers, most biting happens during focused computer use, which is exactly the context a webcam app on your work machine covers.`,
      },
      {
        heading: 'Should I use a phone app or a webcam app to stop nail biting?',
        body: 'Webcam-based detection — ours included — only works when you’re in front of the camera. Phone-based detection only works when the phone can see you. Neither watches you everywhere.\n\nSo the practical question isn’t "which app is better" but "where does your biting happen?" If you bite mostly during focused computer work (coding, writing, gaming, meetings), a desktop/browser detector covers the majority of your episodes. If you bite mostly on the couch, in transit, or around the house, a phone app is closer to where the habit lives.\n\nSome people genuinely need both contexts covered — in which case the honest answer is that no single app in this category does it all today.',
      },
      {
        heading: 'How do Stop Biting and SmartBehavior handle your data?',
        body: 'Neither sends your camera data off the device. Both apps make strong, similar commitments. SmartBehavior states that all data is processed exclusively on your device, works 100% offline, collects no data, and requires no registration. Stop Biting runs MediaPipe models via WebAssembly on your device, and transmits no camera data while detection runs — verifiable with a network monitor.\n\nOn privacy, you can choose either app without compromise.',
      },
      {
        heading: 'Should I choose Stop Biting or SmartBehavior?',
        body: 'Choose SmartBehavior if: most of your biting happens away from a computer, you want a native iPhone or Android app, or you also struggle with skin picking or hair pulling on the go.\n\nChoose Stop Biting if: most of your biting happens at a desk, you want a browser app on a Mac rather than an iPad app running on one, you want a browser option for locked-down machines, you want published pricing with a free trial before paying, or you want habit-reversal coaching and incident history around the detector.',
      },
      faqSection(
        'Every answer below rests on the 27 December 2026 check of smart-behavior.com and its App Store listing.',
        [
          ['Does SmartBehavior work on a Mac?', 'Its website lists no dedicated macOS app, but its App Store listing states the iPad app runs on a Mac with an Apple M1 chip or later — so Apple Silicon Mac users get the iPad app rather than something built for a desktop.'],
          ['How much does SmartBehavior cost?', 'Its website publishes no pricing — the footer’s “Pricing” link doesn’t go anywhere. Its US App Store listing showed $4.99 when we checked on 27 December 2026 (it showed $0.99 in September), and storefront prices vary, so check your own.'],
          ['Does Stop Biting have a mobile app?', 'Not a native one: on a phone it runs as a web app. SmartBehavior is the option built for native iPhone and Android detection.'],
          ['Which app detects more behaviours?', 'SmartBehavior — its site names onychophagia, dermatillomania (skin picking) and trichotillomania (hair pulling). Stop Biting focuses on nail biting.'],
        ],
      ),
      verificationSection('Every SmartBehavior detail on this page was read again on 27 December 2026 on smart-behavior.com and its App Store listing, and none had changed since our earlier checks. The check on 10 September 2026 corrected a claim that had favoured us: we previously said flatly that SmartBehavior has no macOS version and used it as a reason to pick Stop Biting, but its App Store listing states the iPad app runs on Apple Silicon Macs, so Mac users do have a route to it. We also added the price its US App Store listing shows, since its own website still publishes none: $0.99 in September and $4.99 on 17 November 2026 and again on 27 December 2026. Storefront prices vary and features change — check your own app store before deciding.', ['https://smart-behavior.com']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/compare/stop-biting-vs-hands-off', label: 'Stop Biting vs Hands Off: which should you pick?' },
      { href: '/solutions/for-desk-workers', label: 'Stop nail biting at your desk' },
      { href: '/blog/nail-biting-screen-time', label: 'How screens and phones make nail biting worse' },
    ],
  };
}

function getAiDetectionAppsContent(): PageContent {
  return {
    title: 'AI Apps That Detect Nail Biting, Compared',
    subtitle: 'Four apps compared in detail and nine more in brief. All use on-device AI to catch nail biting in real time. Here’s the honest head-to-head, including where ours loses.',
    intro: 'Real-time AI nail biting detection went from one app to a real category. This page compares four products in detail that watch for hand-to-mouth movement through a camera and interrupt the habit as it happens — Stop Biting ($2.99/month or $29/year), Hands Off (€2.99/month), Nailed (web app free for 30 minutes a day, then $2.99/month) and SmartBehavior (no price on its website; $4.99 on its US App Store listing). All four process video on-device. Nine more webcam apps, including Awaira, BiteBye and the free Nonyxa Steady, are in a shorter table below. Our per-app pages go deeper on each match-up. Disclosure: Stop Biting is our product. Every claim about the three main competitors was re-verified against the vendors’ own websites and app store listings on 26 December 2026 (Nailed) and 27 December 2026 (Hands Off and SmartBehavior), and we’ve noted honestly where each alternative beats us.',
    sections: [
      {
        heading: 'Which apps detect nail biting in real time?',
        body: 'We compare four in detail: Stop Biting, Hands Off, Nailed and SmartBehavior. All four process video on-device. Nine more are in the next table: Awaira, BiteBye, Nonyxa Steady, BitingOff, Habitron, Habit Guard, NoFingo, HabitCam and NailBiteMenu.\n\nThe details in this first table were re-verified against each vendor’s public website, and their app store listings where those exist: Nailed on 26 December 2026, Hands Off and SmartBehavior on 27 December 2026. Pricing and features change — confirm before buying.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>Hands Off</th><th>Nailed</th><th>SmartBehavior</th></tr></thead><tbody>' +
          '<tr><td>Platforms</td><td>Web app (PWA) in a browser on Mac or Windows</td><td>Mac, Windows</td><td>Web app on Windows, Mac or Linux; separate Mac app for macOS 13+ on Apple M1 or later</td><td>iOS, Android, Windows; iPad app also runs on Apple Silicon Macs</td></tr>' +
          '<tr><td>Behaviors</td><td>Nail biting</td><td>Five BFRBs (nail biting, skin picking, brow/lash pulling, ear picking, nose picking listed)</td><td>Nail biting</td><td>Nail biting, skin picking, hair pulling, other BFRBs</td></tr>' +
          '<tr><td>Detection</td><td>On-device (MediaPipe/WASM)</td><td>On-device, all processing local</td><td>On-device (MediaPipe/WASM)</td><td>On-device, 100% offline</td></tr>' +
          '<tr><td>Price</td><td>$2.99/mo or $29/yr</td><td>€2.99/mo</td><td>Web app $2.99/mo, $24.99/yr or $49.99 one-time; Mac app $2.99</td><td>Not published on site; US App Store listing showed $4.99</td></tr>' +
          `<tr><td>Free trial</td><td>${TRIAL_DAYS_TEXT}, no card</td><td>3 days</td><td>30 minutes a day in the web app</td><td>Not stated on site</td></tr>` +
          '<tr><td>Tracking</td><td>Streaks + incident history</td><td>Statistics tracker showing progress over time</td><td>Store listing describes offline nail-biting tracking</td><td>Daily/weekly/monthly trends</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'What other webcam apps detect nail biting?',
        body: 'Nine more came up in our later checks. We read each vendor’s own page on the date in the table and have not tested the apps. Several cost less over time than our subscription if you want a single payment.\n\nAwaira covers the most devices and also has a browser version. BiteBye is the lowest one-time price here that we found for both Mac and Windows. Nonyxa Steady is free, runs in the browser and needs no sign-in; it plays a sound and keeps no history. BitingOff is free for Mac and does keep a history. NoFingo has a Mac app, with Windows on a waitlist. HabitCam covers Windows and Linux. NailBiteMenu is an open-source Mac app.',
        html: '<table><thead><tr><th>App</th><th>Platforms</th><th>Behaviors</th><th>Price</th><th>Free trial</th><th>Checked</th></tr></thead><tbody>' +
          '<tr><td><a href="https://awaira.app/" target="_blank" rel="noopener noreferrer">Awaira</a></td><td>Mac, Windows, Linux, Android, iPhone and a browser version</td><td>Hair pulling, skin picking, nail biting and other BFRBs</td><td>$4.99/mo, $19.99/yr or $39.99 one-time, shown as discounted prices; iPhone sold separately</td><td>7 days</td><td>26 December 2026</td></tr>' +
          '<tr><td><a href="https://bitebye.app/" target="_blank" rel="noopener noreferrer">BiteBye</a></td><td>Mac, Windows 10 and 11</td><td>Nail biting</td><td>$19 one-time, shown as a launch price</td><td>7 days, no card</td><td>26 December 2026</td></tr>' +
          '<tr><td><a href="https://nonyxa.com/tools/steady/" target="_blank" rel="noopener noreferrer">Nonyxa Steady</a></td><td>Computer browser with a webcam; a separate iPhone app has its own version</td><td>Fingertips near the mouth</td><td>Free in the browser</td><td>Not needed</td><td>29 December 2026</td></tr>' +
          '<tr><td><a href="https://bitingoff.com/" target="_blank" rel="noopener noreferrer">BitingOff</a></td><td>macOS 12 or later</td><td>Nail biting</td><td>Free on the US App Store</td><td>Not needed</td><td>29 December 2026</td></tr>' +
          '<tr><td><a href="https://habitron.app/" target="_blank" rel="noopener noreferrer">Habitron</a></td><td>Mac (Apple silicon), Windows 10 and 11, Android 8 or later</td><td>Nail biting, hair pulling, skin picking, nose picking, face touching</td><td>Free</td><td>Not needed</td><td>30 December 2026</td></tr>' +
          '<tr><td><a href="https://bugraskl.github.io/habit-guard/" target="_blank" rel="noopener noreferrer">Habit Guard</a></td><td>Windows 10 and 11, macOS 14 or later, Linux; an early version</td><td>Nail biting, hair and brow pulling, lip and skin picking</td><td>Free, open source</td><td>Not needed</td><td>30 December 2026</td></tr>' +
          '<tr><td><a href="https://nofingo.com/" target="_blank" rel="noopener noreferrer">NoFingo</a></td><td>Mac; Windows waitlist</td><td>Nail biting</td><td>$30 one-time</td><td>3 days</td><td>26 December 2026</td></tr>' +
          '<tr><td><a href="/compare/stop-biting-vs-habitcam">HabitCam</a></td><td>Windows, Linux</td><td>Hair pulling, skin picking, nail biting</td><td>$19.99 one-time at launch, regularly $39.99</td><td>7 days</td><td>13 October 2026</td></tr>' +
          '<tr><td><a href="/compare/stop-biting-vs-nailbitemenu">NailBiteMenu</a></td><td>macOS 15.6 or later</td><td>Nail biting</td><td>No price found; open source</td><td>Not stated</td><td>13 October 2026</td></tr>' +
          '</tbody></table><p>All nine say the video is processed on your own device.</p>',
      },
      {
        heading: 'Why do AI detectors work when willpower and bitter polish don’t?',
        body: 'Most nail biting is automatic — episodes start and finish below conscious awareness, which is why willpower, bitter polish, and manual habit trackers so often fail: they all require the awareness the habit bypasses. Habit Reversal Training, the best-evidenced behavioural treatment, names awareness training as its first component.\n\nCamera-based AI detection automates exactly that component. A model watches for hand-to-mouth movement and fires an alert at the moment of occurrence, supplying awareness from outside. Every app on this page implements that same insight; they differ in platform, scope, price, and what’s built around the detector.',
      },
      {
        heading: 'Which app is best for nail biting at a computer?',
        body: `Stop Biting — our app, so read this row knowing that. It runs as a no-install PWA in a web browser, on Mac or Windows. Of the other apps on this page, Nailed, Awaira and Nonyxa Steady also run in a browser. Detection uses MediaPipe hand and face models in WebAssembly, fully on-device, with no camera data sent during detection. It tracks bite-free streaks and a timestamped incident history, and pairs the detector with over 100 science-backed guides on habit reversal.\n\nPricing is published: $2.99/month or $29/year (~$2.42/month), with a ${TRIAL_HYPHEN} free trial and no credit card.\n\nHonest limits: it detects nail biting only, and there’s no native phone app — on mobile it runs as a web app, not an installed detector.`,
      },
      {
        heading: 'Which app is best for multiple BFRBs on desktop?',
        body: 'Hands Off (handsoffapp.com) is a Mac and Windows desktop app whose site markets detection for five common body-focused repetitive behaviors — listing nail biting, skin picking, eyebrow or eyelash pulling, ear picking, and nose picking. All processing is local; the site states no video is recorded, no personal data is collected, and the app is GDPR compliant. It also includes a statistics tracker that shows progress over time, so it measures as well as interrupts. It’s €2.99/month with a 3-day trial; no annual plan is listed.\n\nIf you have several BFRBs and work at a desktop, this is a strong option, and Awaira is worth comparing with it. See our full Stop Biting vs Hands Off comparison.',
      },
      {
        heading: 'Which app is best if you only want a simple alert?',
        body: 'Nailed (nailedapp.io) is a minimal detector that comes as a web app and as a Mac menu bar app. It uses the same MediaPipe-via-WebAssembly approach as Stop Biting, on-device, and its site says neither app has analytics. When it detects biting, it flashes the screen red with an optional beep.\n\nThe web app needs no account and is free for 30 minutes a day; all-day use is $2.99/month, $24.99/year or $49.99 one-time. The Mac app is a separate $2.99 on the US Mac App Store and needs macOS 13 or later on an Apple M1 Mac or newer. We found no streaks or incident history described on its site. If you want a flash on the screen as well as a sound, this is the one to try.\n\nNonyxa Steady is simpler still: a free sound reminder in the browser, with no account and no daily limit named on its page (27 December 2026). It does not save your sessions. See our full Stop Biting vs Nailed comparison.',
      },
      {
        heading: 'Which app is best for phone-based detection?',
        body: 'SmartBehavior (smart-behavior.com) has native mobile apps for iOS and Android, plus Windows via the Microsoft Store. Awaira also has Android and iPhone apps; its site says the iPhone app works only while it is open on screen. No dedicated macOS app is listed, though its App Store listing states the iPad app runs on a Mac with an Apple M1 chip or later. It detects nail biting, skin picking, hair pulling and other BFRBs, claims 85% detection accuracy, runs 100% offline on-device, requires no registration, and tracks daily, weekly, and monthly trends. Pricing isn’t published on its website — its US App Store listing showed $4.99 on 27 December 2026 ($0.99 in September), and storefront prices vary, so check yours.\n\nIf most of your biting happens away from a computer, these are the two to compare. See our full Stop Biting vs SmartBehavior comparison.',
      },
      {
        heading: 'How do I choose between these nail biting apps?',
        body: 'Match the app to where your habit lives, not to feature counts.\n\nBite mainly at a computer, want tracking and a method around the alarm: Stop Biting — and the free trial needs no card, so testing it costs nothing.\n\nMultiple BFRBs (skin picking, brow pulling, ear picking) at a desktop: Hands Off or Awaira.\n\nOne payment instead of a subscription, on Mac or Windows: BiteBye or Awaira.\n\nJust an alert, for nothing: Habitron if you can install an app, or in the browser Nonyxa Steady, or Nailed for 30 minutes a day.\n\nBite mainly away from the computer, want it on your phone: SmartBehavior or Awaira.\n\nWhichever you pick, the mechanism is the same evidence-aligned idea: automate the awareness that habit reversal training requires and the habit itself suppresses.',
      },
      {
        heading: 'Why pay when some of these apps are free?',
        body: 'You may not need to. If all you want is a sound when your hand goes up, try a free one first. Habitron, Habit Guard, Nonyxa Steady and BitingOff cost nothing.\n\nWhat a paid plan adds with Stop Biting is that nothing has to be installed, so it can run on a computer where you cannot add software. It also keeps a history of when you bite, counts your streaks, and explains what to do when the alarm sounds. Some free apps keep a history too: BitingOff and Habit Guard both say they do.',
        html: '<p>The quickest way to decide is to try both. Our <a href="/#live-demo">60-second demo</a> needs no account.</p>',
      },
      faqSection(
        'These answers rest on our checks of the vendors’ own websites and app store listings between 26 and 29 December 2026; answers that depend on another check name its date.',
        [
          ['Are there any free nail biting detection apps?', `Yes, several. Habitron is free for Mac, Windows and Android with no account, and Habit Guard is free and open source for Windows, Mac and Linux (both checked on 30 December 2026). Nonyxa Steady is a free sound reminder in the browser, with no sign-in and no saved history, and BitingOff is a free Mac app with an incident history (both checked on 29 December 2026). Nailed’s web app is free for 30 minutes a day (checked on 26 December 2026). NailBiteMenu is an open-source Mac app with no price on its pages (checked on 13 October 2026). Stop Biting has a ${TRIAL_HYPHEN} free trial that needs no credit card.`],
          ['Do these apps upload your camera feed?', 'No. The four main apps process video on-device: Stop Biting and Nailed run MediaPipe models in WebAssembly, Hands Off states all processing is local, and SmartBehavior states it works 100% offline.'],
          ['Which of them detect more than nail biting?', 'Hands Off lists five BFRBs — nail biting, skin picking, brow or lash pulling, ear picking and nose picking — and SmartBehavior covers nail biting, skin picking, hair pulling and other BFRBs. Awaira covers hair pulling, skin picking and nail biting (checked 26 December 2026). Stop Biting and Nailed detect nail biting.'],
          ['Is there a nail biting detection app for iPhone or Android?', 'SmartBehavior has native iOS and Android apps, and so does Awaira (checked 26 December 2026). Stop Biting runs on a phone as a web app rather than an installed detector.'],
        ],
      ),
      verificationSection('Every competitor claim in the first table was re-verified on 10 September 2026 against handsoffapp.com, nailedapp.io, smart-behavior.com and the App Store listings those sites link to, and Hands Off and SmartBehavior were read again on 27 December 2026 with nothing changed. Three of the corrections the September pass produced went against us, and they are worth naming: Hands Off ships a statistics tracker and lists a fifth behaviour, ear picking, that we had left out; Nailed’s App Store listing describes nail-biting tracking, which this page previously denied it; and SmartBehavior’s iPad app runs on Apple Silicon Macs, which we had presented as a gap. Nailed was checked again on 26 December 2026 and had changed: it was free and Mac-only in November, and now has a paid web app with 30 free minutes a day and a $2.99 Mac app. SmartBehavior’s US App Store price was checked again on 17 November 2026 and had moved from $0.99 to $4.99. On 26 December 2026 we added the second table and corrected lines that had gone out of date: we are no longer the only one with a browser version, and SmartBehavior is no longer the only one with phone apps. On 27 December 2026 we added Nonyxa Steady, which is free and which we had missed, and on 29 December 2026 BitingOff, a free Mac app, for the same reason. We re-check quarterly rather than writing a comparison once and leaving it to rot, and we date it here so you can judge how current it is. Prices and features change — confirm on the vendor’s own site before buying.', ['https://handsoffapp.com', 'https://nailedapp.io', 'https://smart-behavior.com', 'https://awaira.app', 'https://bitebye.app', 'https://nofingo.com', 'https://nonyxa.com/tools/steady/', 'https://bitingoff.com']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-hands-off', label: 'Stop Biting vs Hands Off: which should you pick?' },
      { href: '/compare/stop-biting-vs-nailed', label: 'Stop Biting vs Nailed: price, tracking and setup' },
      { href: '/compare/stop-biting-vs-smartbehavior', label: 'Stop Biting vs SmartBehavior: which fits where you bite' },
      { href: '/blog/best-apps-to-stop-nail-biting', label: 'Best tools to stop nail biting, ranked by evidence' },
      { href: '/blog/habit-reversal-training-guide', label: 'Habit Reversal Training: the clinical method' },
    ],
  };
}

function getVsNailBiteMenuContent(): PageContent {
  return {
    title: 'Stop Biting vs NailBiteMenu: Browser App or Open-Source Mac Menu Bar App?',
    subtitle: 'Two webcam detectors that process video on your device: one is a Mac-only menu bar app with open source code, the other runs in a browser on Mac or Windows',
    intro: `NailBiteMenu, by its own pages, is an open-source macOS menu bar app that uses your Mac’s camera to detect nail biting in real time, with no accounts and no cloud, and requires macOS 15.6 or later. Stop Biting is a web app that runs in a browser on a Mac or Windows computer, needs a Google sign-in, and costs $2.99/month or $29/year after a ${TRIAL_HYPHEN} trial with no card. Pick NailBiteMenu if you are on a recent Mac and want a local app with no account; pick Stop Biting if you use Windows or an older Mac, want nothing to install, or want streaks, history and habit reversal guides beside the alarm. Disclosure: Stop Biting is our product, and every NailBiteMenu detail here was checked against its GitHub README and project page on 13 October 2026.`,
    sections: [
      {
        heading: 'Stop Biting vs NailBiteMenu: what’s the difference?',
        body: 'Both watch a camera feed on your own machine. NailBiteMenu is a small native Mac app you install; Stop Biting is a web app you open in a browser. The practical differences are platform, account and price.\n\nBoth were checked on 13 October 2026. Details change, so confirm on the project’s own pages before relying on them.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>NailBiteMenu</th></tr></thead><tbody>' +
          '<tr><td>What it is</td><td>A web app (PWA) in a browser on Mac or Windows</td><td>A macOS menu bar app, installed from a DMG on GitHub releases</td></tr>' +
          '<tr><td>Platform</td><td>Mac or Windows, any modern browser, with a webcam</td><td>macOS 15.6 Sequoia or later</td></tr>' +
          '<tr><td>Account</td><td>Google sign-in required</td><td>“No accounts, no cloud, 100% local processing”</td></tr>' +
          '<tr><td>Alert</td><td>An alarm (sound, flash or both)</td><td>A compact overlay with a countdown and a “Stay mindful” action, plus an optional macOS notification with sound</td></tr>' +
          '<tr><td>Source code</td><td>Not part of this comparison</td><td>Swift source and Core ML models described as open source</td></tr>' +
          '<tr><td>Price</td><td>$2.99/month or $29/year</td><td>Not found on its pages</td></tr>' +
          `<tr><td>Free trial</td><td>${TRIAL_DAYS_TEXT}, no credit card</td><td>Not applicable: no price found</td></tr>` +
          '</tbody></table>',
      },
      {
        heading: 'What do Stop Biting and NailBiteMenu have in common?',
        body: 'Both use a camera to catch the moment your hand nears your mouth, and both say the video is processed on your device. NailBiteMenu states that the camera feed never leaves your Mac; Stop Biting sends no camera data while it runs. Neither is a medical treatment.',
      },
      {
        heading: 'What does NailBiteMenu do better than Stop Biting?',
        body: 'It needs no account. Its pages say no accounts and no cloud, while Stop Biting requires a Google sign-in.\n\nIt describes itself as open source. Its pages say the Swift source and the models are open source, so you can read how it works.\n\nIt is a native Mac menu bar app, which some people prefer to a browser tab.\n\nWe found no price on its pages, so we make no claim about cost.',
      },
      {
        heading: 'What does Stop Biting do better than NailBiteMenu?',
        body: 'It works on Windows and on Macs older than macOS 15.6. NailBiteMenu lists macOS 15.6 or later and nothing for Windows or a browser.\n\nIt needs no installation and no “Open Anyway” step for an unidentified developer warning, which its README describes for installing the DMG. That also helps on a locked-down work laptop.\n\nIt adds bite-free streaks, a timestamped incident history and a library of habit reversal guides around the alarm.\n\nThe honest limits: Stop Biting is a paid subscription after the trial, requires an account, and only sees biting in front of your computer webcam.',
      },
      {
        heading: 'How much do Stop Biting and NailBiteMenu cost?',
        body: `Stop Biting: $2.99/month or $29/year, with a ${TRIAL_HYPHEN} free trial and no credit card required to start.\n\nNailBiteMenu: we found no price and no mention of the word free on its README or project page on 13 October 2026, only a DMG on GitHub releases and a note that the app is open source. We do not know its terms, so check its repository.`,
      },
      faqSection(
        'Every answer below uses the same 13 October 2026 check of the NailBiteMenu README and project page as the rest of this page.',
        [
          ['Does NailBiteMenu work on Windows?', 'We found nothing for Windows on its pages: it is described as a macOS menu bar app that requires macOS 15.6 or later. Stop Biting runs in a browser on Windows.'],
          ['Does NailBiteMenu need an account?', 'Its pages say no accounts, no cloud. Stop Biting requires a Google sign-in.'],
          ['Is NailBiteMenu open source?', 'Its README describes the Swift source and Core ML models as open source. We did not find a licence name.'],
          ['Does either send my camera feed anywhere?', 'NailBiteMenu says the camera feed never leaves your Mac. Stop Biting sends no camera data while it runs.'],
        ],
      ),
      {
        heading: 'Which should you pick: Stop Biting or NailBiteMenu?',
        body: 'Pick NailBiteMenu if you are on a Mac running macOS 15.6 or later, want an app with no account and visible source code, and are comfortable installing a DMG.\n\nPick Stop Biting if you use Windows or an older Mac, want to start in a browser tab, or want history and guides alongside the alarm.\n\nYou could try both on a recent Mac and keep the one that fits how you work.',
      },
      verificationSection('Every NailBiteMenu detail on this page (what it is, the macOS version, how the alert behaves, its privacy statements, its distribution and its open source statement) was checked against github.com/killian31/NailBiteMenu and killian31.github.io/NailBiteMenu on 13 October 2026, and quoted phrases are theirs. We looked for a price, a licence name and an accuracy figure and did not find them, so we state none. We re-verify competitor details quarterly and date them here. Details change: confirm on the project’s pages before relying on them.', ['https://github.com/killian31/NailBiteMenu', 'https://killian31.github.io/NailBiteMenu']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-nailed', label: 'Stop Biting vs Nailed: price, tracking and setup' },
      { href: '/compare/stop-biting-vs-habitcam', label: 'Stop Biting vs HabitCam: browser subscription or installed lifetime license?' },
      { href: '/solutions/for-mac', label: 'Stop nail biting on a Mac' },
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/how-it-works', label: 'How Stop Biting’s AI detection works' },
    ],
  };
}

function getVsHabitCamContent(): PageContent {
  return {
    title: 'Stop Biting vs HabitCam: Browser Subscription or Installed Lifetime License?',
    subtitle: 'Two webcam detectors that process video on your device: one runs in a browser tab, the other is installed on Windows or Linux with a one-time price',
    intro: `Both use your webcam and process the video on your device. HabitCam’s own site describes a Windows and Linux program that watches for hair pulling, skin picking and nail biting, sold as a lifetime license at a launch price of $19.99 (regularly $39.99), with a 7-day trial. Stop Biting is a web app that runs in a browser on a Mac or Windows computer, detects nail biting only, and costs $2.99/month or $29/year after a ${TRIAL_HYPHEN} trial with no card. Pick HabitCam if you are on Windows or Linux, want one purchase instead of a subscription, or have more than one of those behaviours; pick Stop Biting if you want nothing to install, use a Mac, or want to try it in a browser tab first. Disclosure: Stop Biting is our product, and every HabitCam detail here was checked against habitcam.app on 13 October 2026.`,
    sections: [
      {
        heading: 'Stop Biting vs HabitCam: what’s the difference?',
        body: 'The detection idea is the same, a webcam watching for your hand. The differences are how you get it, what it covers and how you pay. HabitCam is software you download for Windows or Linux; Stop Biting runs in the browser.\n\nBoth were checked on 13 October 2026. Prices and features change, so confirm on the vendor’s own site before buying.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>HabitCam</th></tr></thead><tbody>' +
          '<tr><td>How you get it</td><td>A web app (PWA) in a browser on Mac or Windows; nothing to install</td><td>A download for Windows 10 and above, and a Linux AppImage; no Mac download found</td></tr>' +
          '<tr><td>Behaviours</td><td>Nail biting only</td><td>Hair pulling, face-focused skin picking and nail biting, within your webcam’s view</td></tr>' +
          '<tr><td>Detection</td><td>On-device AI on your webcam feed</td><td>Webcam, processed locally on your device, per its site</td></tr>' +
          '<tr><td>Price</td><td>$2.99/month or $29/year</td><td>Lifetime license: $19.99 launch special, regularly $39.99; one device; no subscription</td></tr>' +
          `<tr><td>Free trial</td><td>${TRIAL_DAYS_TEXT}, no credit card</td><td>7 days, no credit card</td></tr>` +
          '<tr><td>Internet use</td><td>No camera data is sent while it runs</td><td>Connects for initial license validation and when you check for updates, per its site</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'What do Stop Biting and HabitCam have in common?',
        body: 'Both put a camera-based alert between you and an automatic habit, and both say the video stays on your device. Both offer a free trial without a card. Neither is a medical treatment.',
      },
      {
        heading: 'What does HabitCam do better than Stop Biting?',
        body: 'It is cheaper over time. At the $19.99 launch price a one-time license costs less than one year of Stop Biting’s $29 annual plan, and at the regular $39.99 it costs less than two, with no subscription, per its site.\n\nIt covers more behaviours. Its site lists hair pulling and face-focused skin picking alongside nail biting. Stop Biting detects nail biting only.\n\nIt is an installed program, which some people prefer. Its site says it connects to the internet only for license validation and updates.',
      },
      {
        heading: 'What does Stop Biting do better than HabitCam?',
        body: 'It works on a Mac. We found no Mac download on HabitCam’s site, while Stop Biting runs in a browser on any Mac or Windows computer with a webcam.\n\nIt needs no installation, so it works on a locked-down work laptop where you cannot install software.\n\nIt pairs detection with a library of habit reversal guides, bite-free streaks and a timestamped incident history.\n\nThe honest limit: Stop Biting detects nail biting only and only in front of your webcam, and it is a subscription.',
      },
      {
        heading: 'How much do Stop Biting and HabitCam cost?',
        body: `Stop Biting: $2.99/month or $29/year, with a ${TRIAL_HYPHEN} free trial and no credit card required to start.\n\nHabitCam: its site on 13 October 2026 showed a lifetime license at a $19.99 launch special price, regularly $39.99, for use on one device with no subscription, and a 7-day free trial with no credit card. Launch prices change, so check habitcam.app.`,
      },
      faqSection(
        'Every answer below uses the same 13 October 2026 check of habitcam.app as the rest of this page.',
        [
          ['Does HabitCam work on a Mac?', 'We found no Mac download on its site, which lists Windows 10 and above and a Linux AppImage. Stop Biting runs in a browser on a Mac.'],
          ['Is HabitCam a subscription?', 'Its site says it is a lifetime license with no subscription, at a $19.99 launch price, regularly $39.99, for one device. Stop Biting is $2.99/month or $29/year.'],
          ['Does HabitCam send my video anywhere?', 'Its site says all video processing happens locally and no webcam data is transmitted, stored or shared. Stop Biting also sends no camera data while it runs.'],
          ['Which detects more than nail biting?', 'HabitCam, per its site: hair pulling and face-focused skin picking as well. Stop Biting detects nail biting only.'],
        ],
      ),
      {
        heading: 'Which should you pick: Stop Biting or HabitCam?',
        body: 'Pick HabitCam if you are on Windows or Linux, want a one-off purchase, or want to cover hair pulling or skin picking too.\n\nPick Stop Biting if you use a Mac, want nothing to install, or want to start in a browser tab with a habit reversal guide beside it.\n\nBoth have a free trial, so the cheapest way to decide is to try the one that fits your computer.',
      },
      verificationSection('Every HabitCam detail on this page (what it detects, its platforms, how it processes video, its internet use, its price and its trial) was checked against habitcam.app on 13 October 2026, and quoted phrases are its own. We looked for a Mac download, who makes it and an accuracy figure and did not find them, so we state none. We re-verify competitor details quarterly and date them here. Prices and features change: confirm on habitcam.app before buying.', ['https://habitcam.app']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-nailbitemenu', label: 'Stop Biting vs NailBiteMenu: browser app or open-source Mac menu bar app?' },
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/compare/stop-biting-vs-hands-off', label: 'Stop Biting vs Hands Off: which should you pick?' },
      { href: '/compare/stop-biting-vs-nailed', label: 'Stop Biting vs Nailed: price, tracking and setup' },
      { href: '/solutions/for-windows', label: 'Stop nail biting on Windows' },
      { href: '/how-it-works', label: 'How Stop Biting’s AI detection works' },
    ],
  };
}

function getVsBiteLessContent(): PageContent {
  return {
    title: 'Stop Biting vs BiteLess: Apple Watch or Webcam?',
    subtitle: 'An Apple Watch app that senses hand movement towards your face versus a webcam app that watches your hand: compared honestly',
    intro: `BiteLess is the better fit if you wear an Apple Watch and bite away from your computer; Stop Biting is the better fit if you bite while you work and would rather not wear anything. BiteLess’s App Store listing describes an Apple Watch and iPhone app that uses AI trained on hand motion data to detect nail biting and alerts you with a vibration or alarm. Stop Biting uses your laptop webcam and on-device AI to sound an alarm the moment your hand reaches your mouth, on Mac or Windows in a browser. Stop Biting costs $2.99/month or $29/year with a ${TRIAL_HYPHEN} free trial and no card. Disclosure: Stop Biting is our product, and every BiteLess detail here was checked against its US App Store listing on 8 October 2026.`,
    sections: [
      {
        heading: 'Stop Biting vs BiteLess: what’s the difference?',
        body: 'The difference is the sensor. BiteLess reads motion from a watch on your wrist; Stop Biting reads a camera feed of your hand and face. Each works where the other cannot: the watch away from a desk, the webcam without anything worn.\n\nBoth were checked on 8 October 2026. Prices and features change, so confirm on the listing before buying.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>BiteLess</th></tr></thead><tbody>' +
          '<tr><td>What you need</td><td>A laptop or desktop with a webcam and a browser</td><td>An Apple Watch and an iPhone (iOS 16.0 and watchOS 9.0 or later)</td></tr>' +
          '<tr><td>How it detects</td><td>On-device AI on webcam video of your hand and face</td><td>AI models on hand motion data, detecting hand movement towards the face</td></tr>' +
          '<tr><td>Alert</td><td>An alarm (sound, flash or both)</td><td>A vibration or alarm on the watch, if it detects nail biting for over 1 to 2 seconds</td></tr>' +
          '<tr><td>Where it works</td><td>Only in front of your computer webcam</td><td>Wherever you wear the watch, in sessions of up to one hour</td></tr>' +
          '<tr><td>Wrist</td><td>Not applicable</td><td>Left wrist at the time of its listing; right wrist listed as an upcoming update</td></tr>' +
          '<tr><td>Price</td><td>$2.99/month or $29/year</td><td>Free to download; in-app purchases of $9.99 monthly and $69.99 annual</td></tr>' +
          `<tr><td>Free trial</td><td>${TRIAL_DAYS_TEXT}, no credit card</td><td>Not stated on its listing</td></tr>` +
          '</tbody></table>',
      },
      {
        heading: 'What do Stop Biting and BiteLess have in common?',
        body: 'Both detect nail biting automatically and alert you at the moment it starts, rather than asking you to notice and log it. That alert is the awareness step habit reversal training depends on. Both sell a subscription.',
      },
      {
        heading: 'What does BiteLess do better than Stop Biting?',
        body: 'It works away from your desk. A watch goes with you to the commute, the sofa and the meeting room, while Stop Biting can only act where a webcam can see your hand.\n\nIt needs no camera pointed at you. If a webcam feels like too much, a motion sensor on your wrist is a different trade-off.\n\nIt is built for people who already own an Apple Watch.',
      },
      {
        heading: 'What does Stop Biting do better than BiteLess?',
        body: `It needs no watch. It runs in a browser tab on a Mac or Windows computer, so there is nothing to buy or wear, and the ${TRIAL_HYPHEN} trial needs no card.\n\nIt does not need an Apple device. BiteLess’s listing requires an Apple Watch and an iPhone, so Android and Windows users are out.\n\nIt costs less over a year: $29 against the $69.99 annual purchase on BiteLess’s listing.\n\nIt is not limited to a wrist. BiteLess’s listing says it currently supports watches worn on the left wrist, with right-wrist support coming. We make no claim about how accurate either approach is, because we found no figure on its listing and have not tested it.\n\nThe honest limit: Stop Biting only sees biting that happens in front of your computer webcam.`,
      },
      {
        heading: 'How much do Stop Biting and BiteLess cost?',
        body: `Stop Biting: $2.99/month or $29/year, with a ${TRIAL_HYPHEN} free trial and no credit card required to start.\n\nBiteLess: free to download. Its US App Store listing on 8 October 2026 showed in-app purchases of $9.99 for a monthly subscription and $69.99 for an annual one. You also need an Apple Watch and an iPhone. App Store prices vary by storefront and change, so check the listing.`,
      },
      faqSection(
        'Every answer below uses the same 8 October 2026 check of the BiteLess App Store listing as the rest of this page.',
        [
          ['Does BiteLess need an Apple Watch?', 'Yes. Its listing says it runs primarily on a smartwatch and requires an Apple Watch and an iPhone, with iOS 16.0 and watchOS 9.0 or later. Stop Biting needs only a computer webcam.'],
          ['Does BiteLess detect nail biting automatically?', 'Its listing says it automatically monitors your nail-biting actions and alerts you on your watch with a vibration or alarm if it detects nail biting for over 1 to 2 seconds. Stop Biting also detects it automatically, through your webcam.'],
          ['Which works away from a computer?', 'BiteLess, because it is worn on your wrist. Stop Biting only works in front of a webcam.'],
          ['Which is cheaper?', `Stop Biting is $2.99/month or $29/year after a ${TRIAL_HYPHEN} free trial. BiteLess’s listing shows $9.99 monthly or $69.99 annual, and does not state a trial.`],
        ],
      ),
      {
        heading: 'Which should you pick: Stop Biting or BiteLess?',
        body: 'Pick BiteLess if you wear an Apple Watch, bite mostly away from a computer, and are fine with a left-wrist watch.\n\nPick Stop Biting if you bite while you work, do not own an Apple Watch, or want to try it free without a card.\n\nSome people could reasonably use both: the watch for the day, the webcam at the desk.',
      },
      verificationSection('Every BiteLess detail on this page (the description, how it alerts, the devices and software versions it needs, session length, the wrist limitation and the in-app purchase prices) was checked against its US App Store listing on 8 October 2026, and quoted phrases are the listing’s own. We looked for a free trial and an accuracy figure and did not find them, so we state none. We did not use its star rating. We re-verify competitor details quarterly and date them here. Prices and features change: confirm on the App Store listing before buying.'),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-habitcam', label: 'Stop Biting vs HabitCam: browser subscription or installed lifetime license?' },
      { href: '/compare/stop-biting-vs-pavlok', label: 'Stop Biting vs Pavlok: an alert or a shock?' },
      { href: '/compare/stop-biting-vs-habitaware', label: 'Stop Biting vs HabitAware (Keen): wrist sensor or webcam?' },
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/blog/nail-biting-wearable-technology', label: 'Wearable technology for nail biting' },
      { href: '/how-it-works', label: 'How Stop Biting’s AI detection works' },
    ],
  };
}

function getVsPavlokContent(): PageContent {
  return {
    title: 'Stop Biting vs Pavlok: An Alert or a Shock?',
    subtitle: 'A wearable that, by its own description, detects a raised hand and answers with a zap or a vibration, versus a webcam app that sounds an alarm: compared honestly',
    intro: `They answer the same moment in opposite ways. Pavlok describes itself as a habit-breaking wearable that uses aversion technology, with an electric shock, vibration or a chime, and its nail biting page says it “will detect if your hand is raised and vibrate or zap automatically”. Stop Biting uses your laptop webcam and on-device AI to sound an alarm the moment your hand reaches your mouth, with no shock, on Mac or Windows in a browser. Pick Pavlok if you want a wearable that works anywhere and are comfortable with aversive feedback; pick Stop Biting if you bite at a computer and want an alarm instead of a shock, with no device to buy. Stop Biting costs $2.99/month or $29/year with a ${TRIAL_HYPHEN} free trial and no card. Disclosure: Stop Biting is our product. Pavlok’s description of itself was checked against pavlok.com on 8 October 2026, and its nail biting page and prices on 17 December 2026.`,
    sections: [
      {
        heading: 'Stop Biting vs Pavlok: what’s the difference?',
        body: 'The core difference is the kind of feedback and where the detection happens. Pavlok’s site describes a wearable with shock, vibration and chime feedback, and its nail biting page says the device detects a raised hand and vibrates or zaps automatically. Stop Biting watches through your webcam for your hand reaching your mouth and sounds an alarm.\n\nPavlok’s feedback types were checked on 8 October 2026 and its nail biting page on 17 December 2026. Prices and features change, so confirm on the vendor’s own site before buying.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>Pavlok</th></tr></thead><tbody>' +
          '<tr><td>What it is</td><td>Software: a web app (PWA) in a browser on Mac or Windows; needs a webcam</td><td>A wearable device with a companion app</td></tr>' +
          '<tr><td>Feedback</td><td>An alarm (sound, flash or both); no shock</td><td>Electric shock, vibration or a chime, as its site describes</td></tr>' +
          '<tr><td>Who triggers it</td><td>The app, when it detects your hand nearing your mouth</td><td>The device: its nail biting page says it detects a raised hand and vibrates or zaps automatically</td></tr>' +
          '<tr><td>Automatic nail biting detection</td><td>Yes, on-device AI through your webcam</td><td>Described on its nail biting page (a raised hand, detected by the wearable); we have not tested it</td></tr>' +
          '<tr><td>Where it works</td><td>Only in front of your computer webcam</td><td>Wherever you wear it</td></tr>' +
          '<tr><td>Price</td><td>$2.99/month or $29/year</td><td>On 17 Dec 2026 its store listed the Shock Clock 3 at $159.99 and the Pavlok Ring from $159.99, and its menu offered the Shock Clock 3 for $19/month</td></tr>' +
          `<tr><td>Free trial</td><td>${TRIAL_DAYS_TEXT}, no credit card</td><td>Not stated on the pages we checked</td></tr>` +
          '</tbody></table>',
      },
      {
        heading: 'What do Stop Biting and Pavlok have in common?',
        body: 'Both put an external signal between you and an automatic habit. Most nail biting happens without a decision, so a cue that makes you notice is the ingredient habit reversal training calls awareness. Both also come with a phone or web interface to follow what you are doing.',
      },
      {
        heading: 'What does Pavlok do better than Stop Biting?',
        body: 'It works away from your desk. A wearable goes with you to the commute, the sofa and the meeting room, while Stop Biting can only act where a webcam can see your hand.\n\nIt covers more habits. Its home page lists many, from waking up late to social media use, alongside nail biting. Stop Biting detects nail biting only.\n\nIt is a stronger deterrent for people who want one. If an aversive shock is what you are looking for, that is what Pavlok describes; Stop Biting deliberately does not use one.',
      },
      {
        heading: 'What does Stop Biting do better than Pavlok?',
        body: `It needs no hardware and no shock. It runs in a browser tab, the ${TRIAL_HYPHEN} trial needs no card, and the alarm is a sound or a flash.\n\nIt costs far less to try: $2.99/month or $29/year, against the device prices in Pavlok’s store.\n\nThe honest limit: it only sees biting that happens in front of your computer webcam.`,
      },
      {
        heading: 'How much do Stop Biting and Pavlok cost?',
        body: `Stop Biting: $2.99/month or $29/year, with a ${TRIAL_HYPHEN} free trial and no credit card required to start.\n\nPavlok: on 17 December 2026 its store listed the Shock Clock 3 at $159.99 and the Pavlok Ring from $159.99, and its menu offered the Shock Clock 3 for $19/month. During a 4 December sale both were $105.99, and on 8 October 2026 its home page had shown $134.99 and $99.99. It did not state a price for the Pavlok 3. Its nail-biting page, read on 17 December 2026, offers a 6-month return policy, for a full refund, on purchases made directly from pavlok.com. Prices change and sales run, so check pavlok.com for current prices.`,
      },
      faqSection(
        'Every answer below uses the 8 October 2026 check of pavlok.com behind the rest of this page; answers about detection, price or the guarantee name their own, later check date.',
        [
          ['Does Pavlok use an electric shock?', 'Its home page describes feedback as an electric shock, vibration or a chime. Stop Biting uses none of these: it sounds an alarm, flashes the screen, or both.'],
          ['Does Pavlok detect nail biting automatically?', 'Its nail biting page, read on 17 December 2026, says Pavlok “will detect if your hand is raised and vibrate or zap automatically”. We have not tested how well it does. Stop Biting’s detection is automatic too, through your webcam, and only works in front of it.'],
          ['Which works away from a computer?', 'Pavlok, because it is a wearable. Stop Biting only works in front of a webcam.'],
          ['Which is cheaper to try?', `Stop Biting: a ${TRIAL_HYPHEN} free trial with no card, then $2.99/month or $29/year. On 17 December 2026 Pavlok’s store listed the Shock Clock 3 at $159.99 and the ring from $159.99.`],
        ],
      ),
      {
        heading: 'Which should you pick: Stop Biting or Pavlok?',
        body: 'Pick Pavlok if you want a wearable that works anywhere, you have several habits to change, and aversive feedback appeals to you.\n\nPick Stop Biting if you bite while you work at a computer, want an alarm rather than a shock, and do not want to buy a device.\n\nNeither is a medical treatment, and if your biting is severe or distressing, speak to a clinician.',
      },
      verificationSection('What Pavlok describes itself as, its feedback types and its app were checked against pavlok.com on 8 October 2026; its nail biting page and prices were last re-read on 17 December 2026, with the dates below; quoted phrases are Pavlok’s own. In October we found no automatic nail biting detection or Pavlok 3 price on those pages. An earlier version of this page also said Pavlok states no refund or guarantee; that was wrong, because its nail-biting page said “We also offer a 6 month money back guarantee”, which we confirmed on 17 November 2026. The prices were re-read on 4 December 2026 from pavlok.com and its store’s product list, during a sale (the October figures were $134.99 for the Shock Clock 3 and $99.99 for the ring). On 17 December 2026 we re-read pavlok.com/pages/nail-biting, the page Pavlok’s menu now links for nail biting: it says Pavlok “automatically detects nail-biting in real-time” and “will detect if your hand is raised and vibrate or zap automatically”, so this page no longer says you trigger the shock yourself, and it describes a 6-month return policy for a full refund. The October page no longer carries the “shock yourself” text. The same day the store listed the Shock Clock 3 at $159.99 and the ring from $159.99. We did not use claims about studies or success rates found in search results. We re-verify competitor details quarterly and date them here. Prices and features change: confirm on pavlok.com before buying.', ['https://pavlok.com/pages/nail-biting', 'https://pavlok.com/pages/habit-nail-biting']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-biteless', label: 'Stop Biting vs BiteLess: Apple Watch or webcam?' },
      { href: '/compare/stop-biting-vs-habitaware', label: 'Stop Biting vs HabitAware (Keen): wrist sensor or webcam?' },
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/blog/nail-biting-wearable-technology', label: 'Wearable technology for nail biting' },
      { href: '/blog/best-apps-to-stop-nail-biting', label: 'Best tools to stop nail biting, ranked by evidence' },
      { href: '/how-it-works', label: 'How Stop Biting’s AI detection works' },
    ],
  };
}

function getVsNailKeeperContent(): PageContent {
  return {
    title: 'Stop Biting vs NailKeeper: Real-Time Detection or Photo Tracking?',
    subtitle: 'A webcam app that interrupts nail biting as it happens versus a phone app built around photos, a quit timer and reminders: compared honestly',
    intro: `They solve different halves of the problem. NailKeeper, by its own description, tracks your nails with photos, a quit timer and reminder notifications on iPhone and Android. Stop Biting uses your laptop webcam and on-device AI to sound an alarm the moment your hand reaches your mouth, on Mac, Windows and in a browser. One records progress; the other tries to interrupt the habit while it is happening, and some people reasonably use both. Stop Biting costs $2.99/month or $29/year with a ${TRIAL_HYPHEN} free trial and no card. Disclosure: Stop Biting is our product, and every NailKeeper detail here was checked against nailkeeper.app and its App Store listing on 6 October 2026.`,
    sections: [
      {
        heading: 'Stop Biting vs NailKeeper: what’s the difference?',
        body: 'NailKeeper describes photo tracking, a timer and reminders. Stop Biting describes real-time detection through a webcam. The two are built around different moments: one around checking in afterwards, the other around the moment of biting.\n\nBoth were checked on 6 October 2026. Prices and features change, so confirm on the vendor’s own pages before buying.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>NailKeeper</th></tr></thead><tbody>' +
          '<tr><td>What it centres on</td><td>Real-time alarm when your hand nears your mouth</td><td>Photo tracking of nail growth, a time-since-quitting timer, and reminders to take photos</td></tr>' +
          '<tr><td>Platforms</td><td>Web app (PWA) in a browser on Mac or Windows; needs a webcam</td><td>iOS and Android; its App Store listing also shows iPad and Mac (Apple M1 or later)</td></tr>' +
          '<tr><td>Price</td><td>$2.99/month or $29/year</td><td>Free to download; its App Store listing shows in-app purchases of $4.99, $9.99 and $19.99</td></tr>' +
          `<tr><td>Free trial</td><td>${TRIAL_DAYS_TEXT}, no credit card</td><td>Not stated on the pages we checked</td></tr>` +
          '<tr><td>Real-time detection</td><td>Yes, on-device AI through your webcam</td><td>Not mentioned on its site or App Store listing</td></tr>' +
          '</tbody></table>',
      },
      {
        heading: 'What do Stop Biting and NailKeeper have in common?',
        body: 'Both aim to help you stop biting and to make progress visible. Both give you a way to see how long you have gone, and both are aimed at people who want an app rather than a polish or a wearable. Stop Biting is not a medical treatment.',
      },
      {
        heading: 'What does NailKeeper do better than Stop Biting?',
        body: `It lives on your phone. Its site and store listings describe an iPhone and Android app, so it goes where you go, while Stop Biting only works at a computer with a webcam.\n\nIt shows your nails recovering. The before-and-after photos and growth tracking it describes give you something visible to hold on to, which Stop Biting does not offer; we track bite-free streaks and logged incidents instead.\n\nIt has a free tier. Its listing shows the app as free to download, with purchases inside. Stop Biting starts with a ${TRIAL_HYPHEN} trial and then charges.`,
      },
      {
        heading: 'What does Stop Biting do better than NailKeeper?',
        body: 'It acts at the moment of biting. The alarm fires when your hand nears your mouth, which is the awareness step habit reversal training depends on. We found no mention of real-time detection on NailKeeper’s pages, so we make no claim about it beyond what they describe.\n\nIt runs on a laptop or desktop and in a browser, with nothing to install. It also pairs detection with a library of habit reversal guides and a timestamped incident history.\n\nThe honest limit: it only sees biting that happens in front of your computer webcam.',
      },
      {
        heading: 'How much do Stop Biting and NailKeeper cost?',
        body: `Stop Biting: $2.99/month or $29/year, with a ${TRIAL_HYPHEN} free trial and no credit card required to start.\n\nNailKeeper: free to download. Its US App Store listing on 6 October 2026 shows in-app purchases named NailKeeper Pro at $19.99, Unlimited Access at $4.99 and NailKeeper Pro Annual at $9.99. App Store prices vary by storefront and change, so check the listing.`,
      },
      faqSection(
        'Every answer below uses the same 6 October 2026 check of nailkeeper.app and its App Store listing as the rest of this page.',
        [
          ['Is NailKeeper free?', `It is free to download, and its US App Store listing on 6 October 2026 shows in-app purchases of $4.99, $9.99 and $19.99. Stop Biting has a ${TRIAL_HYPHEN} free trial, then $2.99/month or $29/year.`],
          ['Does NailKeeper detect nail biting in real time?', 'Its site and App Store listing, as we read them, describe photo tracking, a timer and reminders. They do not mention real-time detection, so we do not say whether it has it. Stop Biting’s whole approach is real-time detection through your webcam.'],
          ['Which works on a phone?', 'NailKeeper has iPhone and Android apps. Stop Biting needs a laptop or desktop webcam.'],
          ['Can I use both?', 'Yes. They cover different moments: NailKeeper describes tracking your progress with photos and a timer, while Stop Biting interrupts biting at your computer.'],
        ],
      ),
      {
        heading: 'Which should you pick: Stop Biting or NailKeeper?',
        body: 'Pick NailKeeper if you want a phone app that tracks your nails and your time since quitting, and you bite away from a computer.\n\nPick Stop Biting if you bite while you work and want an alarm at the moment it happens.\n\nIf you want both, nothing stops you using a photo tracker alongside the alarm.',
      },
      verificationSection('Every NailKeeper detail on this page (what it describes, its platforms, and its prices) was checked against nailkeeper.app and its US App Store listing on 6 October 2026, and quoted phrases are theirs. We looked for any mention of real-time detection, a camera used to detect biting, and a trial length, and did not find them, so we state none and make no claim about what the app lacks. We re-verify competitor details quarterly and date them here. Prices and features change: confirm on nailkeeper.app before buying.', ['https://nailkeeper.app']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-pavlok', label: 'Stop Biting vs Pavlok: an alert or a shock?' },
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/compare/stop-biting-vs-habitaware', label: 'Stop Biting vs HabitAware (Keen): wrist sensor or webcam?' },
      { href: '/compare/habit-tracking-apps', label: 'Why habit tracking apps do not work for nail biting' },
      { href: '/blog/best-apps-to-stop-nail-biting', label: 'Best tools to stop nail biting, ranked by evidence' },
      { href: '/how-it-works', label: 'How Stop Biting’s AI detection works' },
    ],
  };
}

function getVsHabitAwareContent(): PageContent {
  return {
    title: 'Stop Biting vs HabitAware (Keen): Wrist Sensor or Webcam?',
    subtitle: 'A vibrating bracelet that senses hand movement versus an on-device webcam app that watches your hand reach your mouth: compared honestly',
    intro: `Pick HabitAware’s Keen bracelet if you want something worn on your wrist that works away from a screen, or if you also pull hair or pick skin; pick Stop Biting if nail biting is your problem and you spend the hours you bite at a computer. Both interrupt the behavior at the moment it starts, which is the awareness step habit reversal training depends on. Stop Biting costs $2.99/month or $29/year with a ${TRIAL_HYPHEN} free trial and no card; on 4 December 2026 HabitAware’s US store listed the Keen2 bracelet at $169 (regular $179, shown as sold out) and a Keen3 preorder at $199 (regular $249). Disclosure: Stop Biting is our product, and every HabitAware detail here was checked against habitaware.com on 5 October 2026, with prices re-checked on 17 November and 4 December 2026.`,
    sections: [
      {
        heading: 'Stop Biting vs HabitAware: what’s the difference?',
        body: 'HabitAware sells a smart bracelet; Stop Biting is software that uses your webcam. One is worn, the other is only active while a screen is in front of you.\n\nBoth were checked on 5 October 2026. Prices and features change, so confirm on the vendor’s own site before buying.',
        html: '<table><thead><tr><th></th><th>Stop Biting</th><th>HabitAware (Keen2)</th></tr></thead><tbody>' +
          '<tr><td>What it is</td><td>Software: a web app (PWA) in a browser on Mac or Windows</td><td>A smart bracelet; its site also lists a separate “KeenLite: Apple Watch App”</td></tr>' +
          '<tr><td>Behaviors</td><td>Nail biting (focused)</td><td>Hair pulling, skin picking and nail biting, as its site names them</td></tr>' +
          '<tr><td>How it alerts</td><td>On-screen and sound alert when your hand nears your mouth</td><td>The device vibrates on the wrist, “like a ‘hug’”, when it detects the behavior</td></tr>' +
          '<tr><td>Where it works</td><td>Only while you are in front of your computer webcam</td><td>Wherever you wear it</td></tr>' +
          '<tr><td>Price</td><td>$2.99/month or $29/year</td><td>Keen2 bracelet $169 (regular $179) and a Keen3 preorder with a year of Pro $199, on its US store, 17 Nov 2026</td></tr>' +
          `<tr><td>Trial or guarantee</td><td>${TRIAL_DAYS_TEXT}, no credit card</td><td>A “90-Day Guarantee”</td></tr>` +
          '</tbody></table>',
      },
      {
        heading: 'What do Stop Biting and HabitAware have in common?',
        body: 'Both aim at the same moment: the second your hand starts toward your mouth, before the nail is in your teeth. Most nail biting is automatic, so an external signal that makes you notice is the ingredient habit reversal training identifies as the hard part. Neither product relies on willpower or on a taste deterrent.\n\nHabitAware’s own site says behavior change takes about 66 days, which is why it offers 90 days. The same timescale applies to any tool you pick, ours included.',
      },
      {
        heading: 'What does HabitAware do better than Stop Biting?',
        body: `It works away from your desk. A bracelet goes with you to the commute, the sofa and the meeting room, while Stop Biting can only act where a webcam can see your hand. If you bite mostly away from a computer, a wearable is the better fit and we would say so plainly.\n\nIt covers more behaviors. Its site names hair pulling (trichotillomania), skin picking (dermatillomania) and nail biting (onychophagia). Stop Biting detects nail biting only.\n\nIt offers a longer money-back window. HabitAware advertises a 90-day guarantee; our trial is ${TRIAL_DAYS_TEXT}.`,
      },
      {
        heading: 'What does Stop Biting do better than HabitAware?',
        body: `It needs no hardware. There is nothing to buy, charge or wear: it runs on a Mac, a Windows PC or in a browser tab, and the ${TRIAL_HYPHEN} trial needs no credit card.\n\nIt is a subscription with a published price: $2.99/month or $29/year, about $2.42/month on the annual plan.\n\nIt pairs detection with treatment content: a library of over 100 guides on habit reversal training, competing responses and trigger mapping, plus bite-free streaks and a timestamped incident history.\n\nThe honest limit: if you bite on the train, in bed or on the phone, a webcam app will not see it.`,
      },
      {
        heading: 'How much do Stop Biting and HabitAware cost?',
        body: `Stop Biting: $2.99/month or $29/year, with a ${TRIAL_HYPHEN} free trial and no credit card required to start.\n\nHabitAware: the homepage and shop pages we checked on 5 October 2026 did not state a bracelet price. On 17 November 2026 its US store listed the Keen2 bracelet at $169 (regular $179) and a Keen3 preorder, with one year of Keen3 Pro included, at $199 (regular $249), shipping January 2027. It was running a Black Friday sale, so check habitaware.com for the current price. Hardware is normally a larger one-off cost than a $2.99 subscription, but compare the real figures before deciding.`,
      },
      faqSection(
        'Every answer below uses the 5 October 2026 check of habitaware.com behind the rest of this page; the price answer names its own, later check date.',
        [
          ['Is HabitAware an app or a bracelet?', 'Its main product is a smart bracelet that vibrates on your wrist: the Keen2, with a newer Keen3 on preorder. Its site also lists a separate KeenLite Apple Watch app. Stop Biting is software only.'],
          ['Does HabitAware work for nail biting?', 'Yes. Its site names nail biting (onychophagia) alongside hair pulling and skin picking.'],
          ['Does Stop Biting work away from my computer?', 'No. It watches your hand through a webcam, so it only works while you are in front of one.'],
          ['Which is cheaper?', 'Stop Biting’s price is published: $2.99/month or $29/year. On 17 November 2026 HabitAware’s US store listed the Keen2 bracelet at $169 (regular $179), against Stop Biting’s $2.99/month or $29/year. Sales run, so check habitaware.com.'],
          ['Do both interrupt the habit as it happens?', 'Yes. HabitAware vibrates on your wrist; Stop Biting alerts you on screen the moment your hand approaches your mouth.'],
        ],
      ),
      {
        heading: 'Which should you pick: Stop Biting or HabitAware?',
        body: 'Pick HabitAware if you bite away from screens, or if hair pulling or skin picking is part of the picture. A wearable is the right shape for that.\n\nPick Stop Biting if you bite while you work or browse, want to start in minutes without buying hardware, and want the habit-reversal coaching around the alert.\n\nSome people reasonably use a wearable for the day and Stop Biting for the desk; the two do not conflict.',
      },
      verificationSection('Every HabitAware detail on this page (the behaviors it names, the wrist vibration, the KeenLite Apple Watch app and the 90-day guarantee wording) was checked against habitaware.com on 5 October 2026, and quoted phrases are its own. The bracelet prices were added on 17 November 2026 from its US store and home page (Keen2 $169, regular $179; Keen3 preorder with a year of Pro $199, regular $249, shipping January 2027). We looked for battery life, platform support and subscription cost and did not find them on the pages we fetched, so we state none. We re-verify competitor details quarterly and date them here. Prices and features change: confirm on habitaware.com before buying.', ['https://habitaware.com']),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/compare/stop-biting-vs-biteless', label: 'Stop Biting vs BiteLess: Apple Watch or webcam?' },
      { href: '/compare/stop-biting-vs-pavlok', label: 'Stop Biting vs Pavlok: an alert or a shock?' },
      { href: '/compare/stop-biting-vs-nailkeeper', label: 'Stop Biting vs NailKeeper: real-time detection or photo tracking?' },
      { href: '/compare/ai-detection-apps', label: 'All AI nail biting detection apps compared (2026)' },
      { href: '/compare/stop-biting-vs-hands-off', label: 'Stop Biting vs Hands Off: which should you pick?' },
      { href: '/compare/habit-tracking-apps', label: 'Why habit tracking apps do not work for nail biting' },
      { href: '/blog/habit-reversal-training-guide', label: 'Habit Reversal Training: the clinical method' },
      { href: '/how-it-works', label: 'How Stop Biting’s AI detection works' },
    ],
  };
}

function getTherapistsContent(): PageContent {
  return {
    title: 'Free Nail Biting Resources for Therapists',
    subtitle: 'A printable self-monitoring sheet, sourced reading for clients, and a plain account of what a webcam alarm can and cannot do',
    intro: 'If you treat nail biting, the free material here is a one-page 30-day self-monitoring sheet and guides that cite their sources. Both can go to clients without a sign-up. The page also describes Stop Biting, the paid app we make, so you can judge whether it suits a particular client. It is written by the developer, who is not a clinician. The app has not been tested in a study and is not a treatment.',
    sections: [
      {
        heading: 'Is there a free nail biting log I can give to clients?',
        body: 'Yes. It is a single US Letter page covering 30 days. For each day, the client tallies the times they noticed a hand at the mouth, ticks what was going on (stress, deep focus, boredom or something else), and ticks whether they used a competing response. You can print it and hand it out at no cost.\n\nLike any paper log, it records only what the client notices.',
        html: '<p><a href="/tools/nail-biting-tracker-printable">Open the printable 30-day nail biting tracker</a>.</p>',
      },
      {
        heading: 'Which guides can I share with a client?',
        body: 'These are the ones closest to what happens in sessions. Each lists its sources, and says so where we found no study.',
        html: '<ul><li><a href="/blog/habit-reversal-training-guide">Habit reversal training, step by step</a></li>' +
          '<li><a href="/blog/nail-biting-trigger-mapping">Mapping triggers</a></li>' +
          '<li><a href="/blog/nail-biting-stimulus-control">Stimulus control: changing the setting</a></li>' +
          '<li><a href="/blog/nail-biting-shame-self-compassion">Shame and self-compassion</a></li>' +
          '<li><a href="/blog/nail-biting-relapse">What to do after a relapse</a></li>' +
          '<li><a href="/blog/nail-biting-reward-chart-children">Reward charts for children</a></li></ul>',
      },
      {
        heading: 'What does the webcam alarm do between sessions?',
        body: 'It sounds an alarm when the client’s hand reaches their mouth while they are at a computer. The aim is to bring an automatic movement to their attention as it happens, which is close to the purpose of awareness training. What they do next, such as a competing response, is up to them and you.\n\nEach alarm is saved with its time, and the client can tag what set it off. That gives you both something concrete to look at, for the hours spent at that computer only.',
        html: '<p>You can try it yourself first: <a href="/#live-demo">the 60-second demo</a> needs no account. <a href="/how-it-works">How the detection works</a> covers the technical side.</p>',
      },
      {
        heading: 'What are its limits?',
        body: 'It only sees what the webcam sees, so it does nothing in the car, on the sofa or in bed. It responds to a hand near the mouth, so resting a chin on a hand can set it off, and it will miss some biting. We have not measured its accuracy and publish no figure for it.\n\nIt may be a poor fit for someone who finds alarms distressing, whose biting is mostly deliberate, or who does not want a camera on. No study has tested it.',
      },
      {
        heading: 'What happens to a client’s data?',
        body: 'Detection runs on the client’s device. No camera data is sent while it runs. Signing in, payments and website analytics do use the network, and the privacy policy lists what is collected. We do not offer a clinician account, and you cannot see a client’s log unless they show it to you.',
        html: '<p>Read the <a href="/privacy">privacy policy</a> before recommending it.</p>',
      },
      faqSection(
        'Short answers to what clinicians are likely to ask.',
        [
          ['Is Stop Biting evidence-based?', 'The app itself has not been studied. It is built around awareness, one part of habit reversal training, and that evidence belongs to the training, not to the app.'],
          ['What does it cost a client?', `The log and the guides are free. The app has a ${TRIAL_HYPHEN} free trial with no credit card, then $2.99/month or $29/year.`],
          ['Can I link to this page or tell you about a mistake?', 'Yes to both. Write to hello@stopbiting.today, and we correct errors in the open under our editorial policy.'],
        ],
      ),
      MEDICAL_DISCLAIMER_SECTION,
    ],
    relatedPosts: [
      { href: '/tools/nail-biting-tracker-printable', label: 'Printable 30-day nail biting tracker' },
      { href: '/blog/nail-biting-app-vs-therapy', label: 'Nail biting app or therapy: how they differ' },
      { href: '/blog/nail-biting-finding-a-therapist', label: 'Finding a therapist for nail biting' },
      { href: '/editorial-policy', label: 'Who writes this site and how it is sourced' },
    ],
  };
}

export const PAGE_MAP: Record<string, () => PageContent> = {
  '/compare/bitter-polish-alternative': getBitterPolishContent,
  '/compare/habit-tracking-apps': getHabitTrackingContent,
  '/compare/stop-biting-vs-hands-off': getVsHandsOffContent,
  '/compare/stop-biting-vs-nailed': getVsNailedContent,
  '/compare/stop-biting-vs-smartbehavior': getVsSmartBehaviorContent,
  '/compare/stop-biting-vs-habitaware': getVsHabitAwareContent,
  '/compare/stop-biting-vs-nailkeeper': getVsNailKeeperContent,
  '/compare/stop-biting-vs-pavlok': getVsPavlokContent,
  '/compare/stop-biting-vs-biteless': getVsBiteLessContent,
  '/compare/stop-biting-vs-habitcam': getVsHabitCamContent,
  '/compare/stop-biting-vs-nailbitemenu': getVsNailBiteMenuContent,
  '/compare/ai-detection-apps': getAiDetectionAppsContent,
  '/solutions/for-desk-workers': getDeskWorkersContent,
  '/solutions/for-adhd': getAdhdContent,
  '/solutions/for-gamers': getGamersContent,
  '/solutions/for-students': getStudentsContent,
  '/solutions/for-remote-workers': getRemoteWorkersContent,
  '/solutions/for-mac': getMacContent,
  '/solutions/for-windows': getWindowsContent,
  '/solutions/for-therapists': getTherapistsContent,
};

// The page-building helpers, for src/data/competitorPages.ts. A trailing export
// list rather than `export` on each declaration: scripts/sync-seo.mjs follows a
// page's copy to `const NAME =` / `function NAME(` at the start of a line, and an
// `export` prefix would make it stop seeing the shared sections, which would
// move the freshness date of every page that uses them.
export { faqSection, verificationSection, MEDICAL_DISCLAIMER_SECTION };
