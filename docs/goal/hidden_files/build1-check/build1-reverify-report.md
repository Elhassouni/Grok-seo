# Build 1 Checker RE-verification — PASS (2026-12-16 ~17:45)

## Verdict
**Checker re-verification Build 1: PASS — the defect is fixed. Build 1 is done; Build 2 may start.**

## The defect, and the fix (confirmed in source)
- Previous FAIL: `var HISTORY_KEY="sqc-history-v1"` was assigned after its use, so every
  point saved under localStorage key `"undefined"` and the dashboard showed 0 dots.
- Fix verified in the shipped mirror (`~/workspace/ts-spaces/seo-quick-check/index.html`,
  synced 17:38:02, 3,727 lines — line count unchanged): exactly ONE `HISTORY_KEY`
  declaration, at line 2326, immediately before `function analyze(` (line 2327).
  The `recordHistoryPoint(url,score,checks)` call at line 2764 is now inside `analyze()`
  *after* the assignment. No other line changed (per the Coordinator: v42).

## What was driven live (jsdom, shipped mirror, logging localStorage)
Harness: `/tmp/seo-probe/build1-reverify.js` — **60 checks, 60 passed, 0 failed.**
- **Defect re-test:** fresh load, sample auto-runs. localStorage log shows
  `GET sqc-history-v1 -> null` then `SET sqc-history-v1` — the key `"undefined"` is
  never touched. Stored point: `{"sunrisebakery.example/birthday-cakes":[{"d":"2026-12-16","s":60,"f":[…13 failing keys…]}]}`.
- **Dashboard after demo unlock:** "Your score over time", ONE dot, list line
  "16 Dec 2026 — 60 out of 100", "Saved on this device only — we don't keep your
  scores anywhere else. Clearing this browser's data clears the history." No
  server/account/email claim anywhere in the block. No guard for a single point.
- **Re-check unchanged sample:** still 1 stored point, still 1 dot.
- **Tick a fix:** progress "1 of 7 fixed · 14%", still 1 stored point, still 1 dot.
- **Reload (same store):** still 1 dot, "16 Dec 2026 — 60 out of 100".
- **Per-site:** paste-audit of `otherbakery.example` (Test Bakery page, 62/100) creates a
  second key; both keys coexist; each site's dashboard shows only its own dot.
- **Guard cases — all four driven live** (seeded yesterday point + today's sample re-check):
  - A. Same score + newly failing → "Your score stayed the same — but something
    changed. What changed: Google Business Profile is now failing…"
  - B. Clean rise 52→60 → green "It worked — your score went up from 52 to 60 since
    15 Dec 2026. 2 things that failed before now pass…"
  - C. Drop 66→60 + newly failing → "Your score went down — from 66 on 15 Dec 2026 to
    60 on 16 Dec 2026. What changed: City not mentioned on the page, Google Business
    Profile are now failing…"
  - D. Drop 66→60, nothing new failing → "Nothing new is failing — the score moved
    for another reason. … Good news: 1 thing that failed before now passes."

## Sample / page unchanged
- Sunrise Bakery 60/100 Grade C (score ring counts up 0→60, settles in ~700 ms — the
  two first-pass "failures" in the harness were the count-up read at t=0 and a row
  count: 26 rows = 12 pass / 10 warn / 3 fail / 1 "not measured" speed row, the
  pre-existing Hour 15 honesty row; both re-checked and passing).
- 2 free fixes +6/+8, "60 to about 74" projection, $49 wording verbatim
  ("$49 once. No subscription, no trial, no card stored, no auto-renewal"),
  53/14/18/15 strip, order-card line "re-check your score and watch it move over time".
- One link box only; 9 Learn SEO lessons; warm look intact (mobile screenshot viewed);
  Reviews section is the honest empty state only; no competitor names in page text;
  no fake reviews/testimonials/counts/photos.

## Layout (fixed build, fresh-load audit bundle 2026-12-16T17-38-08Z)
- 390px: scroll width 390, **0px overflow**, no clipped nodes (desktop or mobile),
  no console errors, no text issues. Only the 2 pre-existing sandbox-blocked
  Google Fonts fetch failures.

## Method caveat (same as the FAIL pass)
`artifact.inspect` was NOT available in this session — loading the artifact namespace
returned only restore/share/unshare. Verification ran against the shipped mirror
source (synced 17:38:02, matching the v42 fix edit) driven live in jsdom with a
logging localStorage, plus the artifact audit harness's 17:38 fresh-load capture
for layout/screenshots. The defect was deterministic `var`-hoisting semantics and
the fix is a pure move of one declaration — identical in a real browser — but a
browser-capable agent should still screenshot-confirm the dot on the preview build
when one is available. Public link NOT re-shared — still shows the older version.
