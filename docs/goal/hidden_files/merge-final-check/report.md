# Merge Final Check — Independent Whole-Page Verification (v59)

**Verdict: FAIL — one precise defect (item (c), Learn card 2). Everything else PASS.**

**Live version checked: v59** — `live` file reads `v59`; `~/workspace/space-versions/seo-quick-check/v59/tree/index.html`
sha256 `b27b1e30486fc96615084376cf97288a07da29c3ad6e3cacf4ee672da736c55d`, identical to the mirror
`~/workspace/ts-spaces/seo-quick-check/index.html`. No build running: no version directory newer than
v59 exists, and the live pointer and the mirror hash agree. Inspect only — no artifact edits made.

**Method:** static diffs (v54→v59, v50→v59) + headless Chromium renders (desktop 1280×900, mobile
390×844, console capture, screenshots) via `driver.js`, `driver2.js`, and a small close-toggle probe.
Live Microlink calls spent by this check: **6** (Guardian ×2 runs, Netflix ×1 run) — all 200, zero 429.
The blocked-state mobile-390 audit is synthetic (real Guardian robots.txt fetched via curl, 0 Microlink
calls). The dashboard guard/next-check line needed a second history point, so two prior points were
seeded into localStorage for theguardian.com only — disclosed as synthetic; the audit, scores, failing
labels, badge, card and keywords in that run are all real.

## THE DEFECT (item (c)) — quoted precisely

Learn card 2, "How your score works", has **no Further reading / Sources line at all**. Its body runs
"One thing to try today" → "Try it on your site" heading → the "Try it on your site — free" CTA
button, with nothing between. Verified three ways: live-DOM textContent probe of all 21 cards
(card 2: `furtherIdx: -1`, every other card `furtherBeforeCta: true`); raw v59 source segment for
card 2 (between its title and card 3's title) contains 0 × "Sources" and 0 × "Further reading";
and the lesson source `hidden_files/learn/02-how-your-score-works.md` also ends without one.
**Pre-existing, not merge-introduced:** v54 is byte-identical on this point (same 0 occurrences),
and the Step 1 merge applied the lesson as written. It still fails the stated requirement for the
merged build — every card is to carry a Further reading/Sources line before its CTA — so the
overall verdict is FAIL on this one point. Fix (not applied by this checker): add one Sources line
to card 2, e.g. "Sources: Google Search Central, SEO Starter Guide.", before its CTA button.

## (a) Sample audit — PASS
"Sample audit Sunrise Bakery · sunrisebakery.example/birthday-cakes", score **60**, **Grade C**,
score-how strip (textContent): "What Google reads on your page — 53 of 100 points / How quick and
easy your site is to use — 14 / What your pages say about your business — 18 / Links and trust —
15", "53 + 14 + 18 + 15 = 100" present; 2 free fixes **+6 / +8**; "60 → about 74 once your free
fixes are done."; "$49 once. No subscription, no trial, no card stored, no auto-renewal" verbatim;
"26 checks" honesty line intact ("This score is our own measure of your page — 26 checks, all run
on this one page."). Eight help strips in order: "What happens next" → "If Google doesn't show your
pages yet — check these three first" → "Good to know" (5 details: Your first links / What you can
skip for now / If your visitors dropped / What this score can — and can't — tell you / Can AI
assistants find you yet?) → "Your first visitors — while Google takes its time". Same eight, same
order as v54. Sample has no badge/note/card (correct: no live robots.txt). Desktop 0px overflow,
zero console errors, zero page errors.

## (b) Section order and compact layout — PASS
`#results` children in order: verdict-card (score), what-next strips, good-to-know, aiFixFirst
(empty on sample), freeFixes, reportActions, lockedSec (5 locked), unlockBanner ($49), orderCard,
plan (7-day), dashboard, example-grid, checksFold, check-another; then How it works, "What people
are actually asking", "Three numbers that run this tool", Common questions (FAQ), Reviews, Learn.
Note: the task's shorthand order lists Learn → Reviews → FAQ, but the actual page order is
FAQ → Reviews → Learn — and that order is **unchanged from v54** (all section markers in the same
relative order; "Learn SEO", "Reviews", "How it works" at byte-identical positions in v54 and v59),
so "same order as before, nothing duplicated, nothing missing" holds. Nothing duplicated, nothing
missing; 21 cards, no 22nd.

## (c) All 21 Learn lessons — FAIL (card 2 only; see defect above)
Header: "Twenty-one short lessons, in plain words. Free forever — no account, no email, no card, no
paywall." Exactly 21 `.learn-card` elements, numbers 1–21 in order, titles in order (1 How Google
finds your website … 18 Google Business Profile … 21 7 mistakes every new website makes). Every
card: byline as first body line (`<p><em>…</em></p>`, level + minutes + "Free forever — no account,
no email, no card."), last element is the "Try it on your site — free" CTA linking to `#siteUrl`.
Cards 1, 3–21: Further reading/Sources line before the CTA — verified. **Card 2: no such line
(see defect).** Blue "Local business" tag on 18 and 19 (tag text "Local business" on both). Opened
and read: card 1 (v2, "You built a website. You typed its name into Google. Nothing came up…"),
card 2 (old, "You pasted your link, and the tool gave you a number: 60 out of 100, Grade C…"),
card 18 (new local, "Someone in your town types \"bakery near me\" into Google…") — all read
correctly, bylines intact.

## (d) Honest empty Reviews — PASS
"Reviews ☆☆☆☆☆ No reviews yet — be the first. This tool is new, and we're not going to make any
up: no made-up names, no borrowed quotes, just an empty space waiting for the first real review."
Real form `#reviewForm` (reviewName, reviewSite, 5× reviewRating, reviewWords) behind a
"Leave a review" details toggle. Fake-name/testimonial scan of the whole page body: no hits
("testimonial" occurs once only inside a checks-list rule about trust signals, not a review).

## (e) Builds 1–3 present in code — PASS
v59 file contains: Build 1 — `historyKeyFor`, `loadHistory`, `saveHistory`, `recordHistoryPoint`,
`historyBlockHtml`, `nextCheckLineFor`, `fmtNextCheckDate`, `.history-guard` CSS + guard branches;
Build 2 — `aiDoorHtml`, `aiBlockHtml`, `aiLogHtml`, `loadAiLog`, `saveAiLog`, `buildAiQuestions`,
`cleanAiTopic`, `AI_LOG_KEY="sqc-ai-log-v1"`; Build 3 — `keywordsBlockHtml`, `kwPagePhrases`,
`kwPageWords`, `KW_ADVERBS` and the verb/adverb guards. v50→v59 diff: the only lines mentioning
"keyword" are Learn-lesson prose (HTML-entity decoding); no Build 3 code line changed.

## (f) DASHBOARD UNLOCK — PASS (seen rendered for the first time)
Clicked the real `#btnUnlock` ("Get the full report — $49") on the sample audit: `#dashboard`
went from `display:none` to `display:block`, "Your dashboard — Sunrise Bakery ·
sunrisebakery.example/birthday-cakes", 60/100 Grade C, "0 of 7 fixed · 0%", "Next step for today
Day 1", all 7 fixes with points. Screenshot `f4-desktop-dashboard-top.png` (visually confirmed).
- **Build 1:** history block "Your score over time — Each dot is a real check of this site",
  "17 Dec 2026 — 60 out of 100", "Saved on this device only — we don't keep your scores anywhere
  else." Guard and next-check line are correctly absent on the sample by design
  (`nextCheckLineFor` returns "" for the sample URL; guard needs ≥2 points) — both were then
  verified on the live Guardian audit (below).
- **Build 2:** "Does AI name you? Checked 17 Dec 2026", door line "Can AI assistants read this
  page? Not checked here — this audit did not read a live robots.txt file." (correct for the
  sample), 5 buyer questions with per-question assistant/outcome forms, "Your answer log — No
  answers recorded yet."
- **Build 3:** "Your first keywords" — five phrases, all real: 1 daily bread Austin, 2 birthday
  cakes Austin, 3 celebration cakes Austin, 4 Sunrise Bakery Austin, 5 bakery Austin.
- Live Guardian unlock (after a real audit, 0 extra Microlink calls): history line with 3 dots
  (10 Dec 2026 — 70, 16 Dec 2026 — 75, 17 Dec 2026 — 80; first two seeded, third real), guard
  rendered in a `.history-guard` box: **"Your score went up from 75 to 80 — but something new is
  failing. What changed: AI assistants can read this page, the page looking broken when shared and
  5 more are now failing. Look at the fixes marked 'to fix' below — start with the first one."**,
  next-check line: **"Check again on Thursday 24 December — that's when your 7-day plan finishes.
  Come back then and watch the line move."** Door line with real data: "ChatGPT search
  (OAI-SearchBot) — allowed in / Claude search (Claude-SearchBot) — blocked / Perplexity search
  (PerplexityBot) — blocked". Keywords block: 5 phrases from the live page (1 main contentskip,
  2 latest news sport, 3 navigationprint subscriptionsnewsletters, 4 meryl streep,
  5 theguardian.com) — these are the live page's own nav/skip-link words; Build 3 code is
  unchanged by the merge (see (e)), so this is pre-existing Build 3 behaviour on a news homepage,
  not a merge defect; the sample's five phrases are clean.
  Screenshots `g2/g3/g4/g5/g6-live-guardian-dashboard-*` (history block visually confirmed).
  Note: the build's internal name "Did it work?" does not appear as a heading; the UI heading is
  "Your score over time" and the guard says "It worked — your score went up…" — pre-existing from
  Build 1 (v40), not a merge change.

## (g) Hour 23 badge/card live — PASS
- **LIVE theguardian.com** (2× Microlink 200, no 429): "Your live audit theguardian.com/",
  score 80 Grade B. Badge exact: "AI search blocked — Claude search and Perplexity search can't
  read this page yet." Note exact: "Fixing the AI block adds no points, but it lets AI assistants
  read your page — the score can't show that yet." Card first, above the 2 free fixes; flag
  "Fix this first ↓"; heading "Let AI assistants read your page"; tags "High impact / About 5 min /
  Quick win"; points line "+0 points — this fix adds no points, it opens a door. Until it's fixed,
  Claude search and Perplexity search can't quote your page at all." Quoted code block, exactly
  the two blocked crawlers' pairs and nothing else: "User-agent: Claude-SearchBot\nDisallow: /\n\n
  User-agent: PerplexityBot\nDisallow: /". Screenshot `f10-live-guardian-card.png` (visually
  confirmed). AI checks row agrees (fail, names Claude-SearchBot + PerplexityBot only).
- **LIVE netflix.com** (2× Microlink 200, no 429): "Your live audit netflix.com/", score 84
  Grade B, badge hidden/empty, note hidden/empty, `#aiFixFirst` empty, no card; AI row a pass
  ("Nothing on your site blocks the AI assistants… ChatGPT, Claude and Perplexity can all read
  this page.").
- Quota: 6 Microlink calls spent by this check (Guardian ×2 runs, Netflix ×1), all 200, no 429
  anywhere. No live testing was stopped.

## (h) One-link rule — PASS
`#auditForm` contains exactly one input (`#siteUrl`), zero textareas, zero selects. Zero occurrences
of `pasteHtml`, "paste your page code", "use the backup", "Pasted page code" anywhere in the file or
rendered page. "city / keyword / description / location" appear only in prose ("No keywords to
pick, no description to write, no city, no business type, no account.") and Learn lesson text —
not as fields, in the audit flow or anywhere else.

## (i) Mobile 390px — PASS
Sample: `documentElement.scrollWidth` 390, overflow **0px**, zero elements past the viewport.
Blocked state (synthetic Guardian, real robots.txt): 390 / **0px**, zero elements past. Console on
both: zero `console.error`, zero page errors. Live audits show only the expected direct-fetch CORS
fallback noise (`Access to fetch … blocked by CORS policy`, `ERR_FAILED` for the direct fetch —
the page's designed fallback to Microlink, same as prior checkers); Microlink calls then return 200.

## (j) Every new control works — PASS
Learn cards open/close: cards 1, 2, 18 opened (native `<details>`, `open` attribute set, body
reads correctly); separate probe on card 5: closed → open → closed
(`{"initiallyOpen":false,"afterOpen":true,"afterClose":false}`). "Try it on your site" CTA on
card 18: click sets `location.hash` to `#siteUrl`, focuses `#siteUrl` (`document.activeElement`
is `#siteUrl`), scrolls to it (scrollY 519). `$49` demo unlock responds (see (f)). Re-check
control present: `#btnRecheck` "Re-check after fixing", visible, enabled.

## (k) Hour 22 Schema — PASS (code untouched) + Hour 22 paste test NOT POSSIBLE
v54→v59 diff: **zero** added/removed lines mention Schema/JSON-LD; the 82 schema-related lines are
content-identical and in the same order in v54 and v59 (only their line numbers shifted as other
code was inserted around them); counts identical (`schema` 94/94, `Schema` 20/20, `ld+json` 3/3).
The Schema/JSON-LD row code was **not touched by any merge edit**. The Hour 22 live PASTE test
cannot be re-run: the paste input was removed in Edit 2 by Ayoub's one-link order — recorded as
**NOT POSSIBLE** (a consequence of that order, not a regression).

## Evidence
All in `~/workspace/goals/first-1-from-seo-saas/hidden_files/merge-final-check/`:
- `report.md` (this file), `observations.json` (driver 1: sample, dashboard unlock, mobile,
  live Guardian, live Netflix, synthetic Guardian mobile), `observations2.json` (driver 2: Learn
  textContent probe, live Guardian unlock with seeded history), `driver.js`, `driver2.js`
- Screenshots: `f1/f2` sample desktop, `f3` cards 1/2/18 open, `f4/f5/f6` sample dashboard,
  `f7` mobile 390 sample, `f8/f9/f10` live Guardian (+ card), `f11/f12` live Netflix,
  `f13/f14` synthetic Guardian mobile 390, `g1` cards 1/2/18 open (text probe),
  `g2/g3/g4/g5/g6` live Guardian dashboard (history/guard/next-check, AI block, keywords, full)

## Defects found
1. Learn card 2 ("How your score works") has no Further reading/Sources line before its
   "Try it on your site — free" CTA button. Pre-existing in v54 and in the lesson source file;
   not introduced by any merge edit. Nothing else failed.
