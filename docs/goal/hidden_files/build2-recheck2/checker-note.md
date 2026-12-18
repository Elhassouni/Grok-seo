# Checker re-verification Build 2 — SECOND fix (v2, applied 2026-12-16 ~19:28)

Verdict: **FAIL — one defect, Layer 1 (Door row). Layer 3 is FIXED.**

The v2 fix clears all three FAIL #2 Layer 3 defects, live. But the Door row now
fails live on one of the five required sites: theguardian.com reads as "all
allowed" when its real robots.txt blocks Claude-SearchBot and PerplexityBot.
Build 3 must NOT start until this is fixed and re-verified.

## The defect (Layer 1 — robots.txt reader)

Observed live in headless Chromium against the shipped mirror
(~/workspace/ts-spaces/seo-quick-check/index.html, 3,979 lines; new code
confirmed present: AI_STOP_WORDS with CTA words line 3188, cleanAiTopic
slug-trusted-as-is + 3-word title cap lines 3196–3220, aiFactsLine word-by-word
lines 3250–3262):

- Live audit https://www.theguardian.com/ (page stubbed with canned HTML,
  robots FULLY LIVE via Microlink, 200): Door reads
  "ChatGPT search (OAI-SearchBot) — allowed in / Claude search
  (Claude-SearchBot) — allowed in / Perplexity search (PerplexityBot) —
  allowed in" and the check row is the pass copy ("Nothing on your site
  blocks the AI assistants…").
- Ground truth, today's real file (fetched direct via curl 2026-12-16 ~19:35,
  saved as driver/theguardian.com.robots.txt, and parsed with the mirror's
  own parseRobotsTxt in Node): OAI-SearchBot allowed, Claude-SearchBot
  BLOCKED, PerplexityBot BLOCKED (both in one named group with
  `Disallow: /`). The tool's answer is wrong for 2 of 3 crawlers.
- Root cause: Microlink returns an EMPTY `<pre></pre>` for
  theguardian.com/robots.txt (verified 3 times: twice via curl, once live
  in-browser; response 200, wrapper names theguardian.com/robots.txt, body
  empty — Guardian evidently blocks Microlink's fetcher). The tool's
  viaReader treats an empty `<pre>` as "an empty file, which allows
  everything" (code comment, fetchRobotsTxt) and returns
  {state:"ok", text:""}; parseRobotsTxt("") finds no rules, so all three
  crawlers read allowed. An empty reader response is indistinguishable from
  a genuinely empty file, and the code defaults to the permissive reading —
  a false green pass. The tool's own design rule (Hour 17/21) is "a failed
  read is 'unreadable', never a pass"; an empty `<pre>` is effectively a
  failed read.
- Dashboard per-crawler lines agree with the row (both wrong the same way),
  so the agreement check passes but the correctness check fails.

SMALLEST FIX (one place, in viaReader inside fetchRobotsTxt): treat an empty
`<pre>` as unreadable — after extracting `text`, if `!text.trim()` throw
(or return {state:"unreadable"}). Guardian then shows "not checked" instead
of a false pass. Trade-off to note: a genuinely empty robots.txt file
(rare) would also read "not checked" instead of "allowed" — the safe
direction, and consistent with the "never a pass on a failed read" rule.
Re-check target after the fix: live Guardian audit → Door "couldn't read
your robots.txt" line (or per-crawler rows ONLY if the reader ever returns
real text), row "not checked", never the all-allowed pass. Also re-check
Netflix still reads all-allowed (its file is non-empty) and NYT/Facebook/
BBC still read blocked.

## What PASSED — Layer 3 re-check targets (all observed live)

- (d) Slug paste — Example Plumbing, https://exampleplumbing.example/plumbing-services,
  schema Plumber + Denver → 5 questions, incl. "Where can I find plumbing
  services in Denver?", "Best plumbing services in Denver?",
  "Example Plumbing Denver — what do they sell?",
  "Where can I get plumbing services near me?",
  "Is there a plumber in Denver open now?". Facts "says this clearly" ×5.
- (b) Green Leaf Yoga paste, no schema → 3 questions:
  "Where can I find Green Leaf Yoga?", "What does Green Leaf Yoga offer?",
  "Where can I find a business like this near me?". NO "every body"
  question anywhere. Generic note shown.
- (c) Blue River Plumbers paste, NO url, schema city Denver → 3 questions:
  "Blue River Plumbers Denver — what do they sell?",
  "Where can I find Blue River Plumbers?",
  "What does Blue River Plumbers offer?". NO "call today", NO duplicated
  city, NO "order" verb. Facts "hints" ×3.
- (a) Maple Street Bakery homepage paste, no schema → 3 questions, first
  "Where can I get fresh bread pastries near me?" (topic "fresh bread
  pastries" — no city word inside the topic, no CTA fragment). Facts
  "hints at it but doesn't say it plainly" on ALL THREE lines (was
  "doesn't say this yet" ×3 in FAIL #2).
- Sample Sunrise Bakery → 5 clean questions incl.
  "Is there a bakery in Austin open now?".
- No-URL paste (plumber) → 3 honest questions. Nothing detected →
  3 generic questions + generic note.

## What PASSED — rest of Build 2

- Door row, other live sites (all with exactly 1 Microlink robots.txt
  request per audit, 200s, no second fetch):
  - Netflix FULLY live (page + robots, re-tested with correct waiting —
    see probe note below): score 84/100 Grade B, Door all three
    "allowed in", row pass. Correct per today's file (Allow: /).
  - NYT live robots 200 (page stubbed): Door all 3 blocked, row fail
    naming all 3. Correct per today's file.
  - Facebook live robots 200 (page stubbed): Door all 3 blocked, row
    fail naming all 3. Correct per today's changed file (named groups
    end with Disallow: /).
  - BBC live robots 200 (page stubbed): Door all 3 blocked, row fail
    naming all 3. Correct per today's file (Disallow: / at /, OAI
    allowed only under /storyworks).
  - Non-existent domain: honest whole-audit error + paste fallback shown,
    no false pass (Microlink 400s).
  - Sample/pasted audits: Door "Not checked here" line. Correct.
- Signals: 7 fix cards, exactly 1 "For AI assistants:" line per card,
  none on check rows or dashboard rows.
- Answer log: save → dated line + "First time named — 16 Dec 2026.
  ChatGPT named you for 'Where can I find birthday cakes in Austin?'"
  immediately; survives reload; per-website (Maple paste starts its own
  empty log while the sample log stays in localStorage under
  sqc-ai-log-v1). Honest-limits line in full (no server, no API keys,
  competitors $29–$99/month, included in the $49 once). No invented
  numbers, no "ChatGPT says…".
- Unchanged: sample 60/100 Grade C; free fixes +6/+8 (Day 1 +6, Day 2 +8
  on screenshots; "60 to about 74" line present); $49 wording verbatim
  ("$49 once. No subscription, no trial, no card stored, no auto-renewal");
  53/14/18/15 strip present; one link box (siteUrl + review form's
  reviewSite only); 9 Learn SEO lessons (counted
  details.learn-card, titles listed in results); warm look intact
  (desktop + 390px screenshots viewed); Build 1 history block directly
  above the AI block, history under sqc-history-v1 key
  "sunrisebakery.example/birthday-cakes", never "undefined"; 7-day plan +
  hand-off panel untouched; reviews honest ("No reviews yet").
- Technical: 390px mobile 0px horizontal overflow, no clipped text, no
  pageerrors. Console errors are only the expected CORS/fetch failures of
  the direct (non-Microlink) attempts from file:// origin — the tool's
  designed fallback path, not tool errors.

## Observations (not defects)

- Yoga facts lines read "doesn't say this yet" ×3: arithmetically correct
  (name on page = 1 of 3 facts; no topic, no city), but slightly harsh
  since the name IS stated. Checklist required no better state for yoga;
  leave as is.
- Probe-method note for the next Checker: the page auto-runs the sample on
  load (line 3975 runSample(false)), so scoreNum is already 60 before any
  click — polling scoreNum alone returns instantly and reads STALE sample
  state. My first live run caught this on Netflix (door read was the
  sample's "Not checked here" while score read 84 — the live analyze
  resets unlocked and re-locks, so an unlock clicked mid-audit renders the
  sample dashboard). Correct wait: poll until btnAudit is enabled again
  AND #progress loses .show; only then unlock and read. The Netflix
  re-test (driver/live2.js) used that wait and is fully live and correct.
  NYT/Facebook/BBC/Guardian readings in the main run are still valid:
  those audits completed before the unlock click (scores 66 ≠ 60, live
  per-crawler doors), and Guardian's empty-pre cause was confirmed
  independently of timing (2× curl + in-browser).

## Caveats

- artifact.inspect unavailable in subagent sessions — verified the shipped
  mirror live in headless Chromium (file:// load + local forward proxy
  for the egress token), not the preview artifact; a browser-capable agent
  should still screenshot-confirm on the preview build when possible.
- Public-link re-verification stays PENDING — Ayoub decided 2026-12-16
  17:44 NOT to go live; do NOT re-share.
- No Microlink 429 hit this run (all live robots calls 200). Quota use
  today by this Checker: ~22 calls incl. curl ground-truth fetches — near
  the 25/day free tier; later live runs may 429. If they do, stub robots
  from today's saved files (driver/*.robots.txt) and say so plainly.

## Evidence

- hidden_files/build2-recheck2/results.json (full run: 5 pastes, sample,
  answer log, mobile, 6 live audits)
- hidden_files/build2-recheck2/live-netflix.json (Netflix re-test, correct wait)
- hidden_files/build2-recheck2/driver/probe.js, live2.js, debug.js
- hidden_files/build2-recheck2/driver/*.robots.txt (today's real files,
  fetched direct via curl 2026-12-16 ~19:35 UTC)
- Screenshots: 00-desktop-sample.png, 01-desktop-ai-log.png,
  02-mobile-sample.png, 03-mobile-full.png, 04-desktop-netflix-live.png
