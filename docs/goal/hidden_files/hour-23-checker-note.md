# Hour 23 — Checker verification note (SPEC ONLY)

Checker, 2026-12-16 ~18:00. Verdict: **PASS on the spec** (`hidden_files/hour-23-score-cap-spec.md`).
This is NOT a live-build PASS: the artifact was not touched this hour (Build 2
lock), nothing new rendered, no screenshots exist for this hour. The live
badge/card still needs a rendered check (desktop + 390px mobile) in the apply hour.

## What was verified (read-only, local mirror `~/workspace/ts-spaces/seo-quick-check/index.html`, never edited)

### 1. Mirror state and Build 2 presence — confirmed
- Mirror was 3,937 lines at spec-writing time; it moved to **3,965 lines (+28)
  during this verification** (Build 2 work landing). Full Build 2 implementation
  present: `aiBlockHtml`, `aiSignalFor`, `buildAiQuestions`, `sqc-ai-log-v1`,
  `aiRobots` carried on `auditState`.
- The +28 shift landed after ~line 3400 (Build 2 dashboard region):
  aiBlockHtml 3239→3267, aiDoorHtml 3222→3249, tick observer 3812→3840,
  Promise.all 3737→3765, report block 3498→3527, parseRobotsTxt 3649→3677.
  All score/fix anchors below did NOT move. The spec's §0 warning is already
  live fact: the applying agent MUST re-ground every anchor after Builds 2 and 3.

### 2. Anchors — all found verbatim
- aiRobots states: `notchecked` 2380, `unreadable` 2390, `ok` 2397, `allowed` 2411;
  `aiBlocked` filter 2396; `parseRobotsTxt` call 2394; `auditState` carries
  `aiRobots` 2809.
- Score area HTML, grade pill 1220, `scoreAfter` 1223; `setScoreAfter` now 1987
  (spec said 1988 — content verbatim, off by one); grade render block 2538–2540;
  `esc` 1995; red vars line 17 (`--red:#b3261e; --red-bg:#fde7e4`);
  `.score-line` 123/552; `.score-side` 562; `.score-after` 1055–1056.
- `fixCardHtml` 3021; `renderFree` 3035; `impactTag` 2338 / `pointsTag` 2347 /
  `effortTag` 2353; free-fixes block 1320–1325; $49 card 1351–1354;
  noindex check 2370 (verbatim, as §9 claims).
- Only the Build 2-region line numbers in the spec are stale, as §0 anticipates.

### 3. Trigger logic — confirmed by running the mirror's own parser
Extracted `parseRobotsTxt` from the mirror and ran it in node against the
Hour 21 target shapes. Results exactly as the spec's badge condition needs:
- nytimes shape → all three `false` (blocked) ✓
- facebook Oct-2026 shape → OAI + Claude blocked, Perplexity allowed ✓
- guardian shape → Claude + Perplexity blocked, OAI allowed ✓
- netflix shape → all allowed ✓ (negative control)
- clean site → all allowed ✓; one-crawler-only → that one only ✓
- `Disallow: /private/` at path `/` → allowed ✓ (path scoping works)
- Return value keys are exactly `search, trainingBlocked` — no deciding rule.

Badge condition (`state==="ok"` + `blocked.length>=1`) reads the same
`aiRobots` the AI row uses. "Never on notchecked / unreadable / allowed"
holds: sample/paste never leave `notchecked` (every branch requires `isLive`);
`unreadable` is its own state; `allowed` only on 404-missing; state `"ok"`
with `blocked:[]` correctly shows nothing.

### 4. Parser gap — confirmed, extension is decision-preserving
`parseRobotsTxt` returns only `{search, trainingBlocked}`; `isAllowed` picks
the deciding rule (`best`) and discards it; stored rules `{allow, pattern}`
carry no group. The §6 extension (record group per rule, return deciding rule
per token, carry on `aiRobots`) is genuinely required for the card's quoted
lines, and is purely additive — `isAllowed`'s longest-match / Allow-wins-ties
comparison is untouched, and the probe above shows current decisions are
exactly the ones the badge would read. Two notes for the applying agent
(not defects): (a) the parser lowercases `User-agent` values, so render the
`User-agent:` line from the canonical token (or `*`), not the stored
lowercase value; (b) record deciding for search tokens only — `isAllowed`
is also called for training tokens.

### 5. Score maths and sample — untouched
The spec changes no scoring code. Sample path (`isLive=false`) keeps
`aiRobots` `"notchecked"` → no badge/card on Sunrise Bakery 60/100, Grade C.
53/14/18/15, free +6/+8, 60 → about 74 all untouched.

### 6. One-link rule — holds
Badge is a `<p>`, card container a `<div>`; no new input, keyword,
description, location or signup field.

### 7. Internal consistency — no hole found
- Badge as first child of `.score-side` above the grade pill is the only
  workable reading of "under the ring, above the grade" in the flex layout;
  §10.2 names the full-width-row fallback.
- `aiScoreNote` after `#scoreAfter` lands between `scoreAfter` and
  `honestyText` — fine, and the spec correctly keeps it out of
  `setScoreAfter` (also called by `renderFree` and the dashboard tick flow).
- Card container above `#freeFixes`, rendered from `renderFree()` inside
  `analyze()` (so `aiRobots` is in scope), never inside `#fixList`, no tick,
  no `fix-N` id, not in `issues`/`freeIssues`/`lockedIssues` — the
  2-free/5-locked split and `freePointsSummary` survive.
- Door vs badge: NO race/ordering hole. Both render in the same `analyze()`
  run from the same `aiRobots` object (badge from the local var, Door from
  `auditState.aiRobots`), and history stores only `{d, s, f}` points, never
  a full `auditState`, so no restore path can make them diverge. The Door's
  `||{state:"allowed"}` fallback is dead code for fresh audits.

### 8. Checker targets (§7) — right, with two corrections
- **Stale:** the facebook.com expectation in §7.5 ("OAI+Claude only,
  Perplexity NOT flagged") is wrong as of this evening — Build 2's Checker
  observed live today (~17:57) that Facebook's file now blocks ALL THREE
  crawlers at `/`. The apply-hour Checker must re-read the live file on the
  day; the spec's own "re-verify on the day" instruction covers this, but
  the printed expectation is now stale.
- **Missing — add at apply time:** (i) a path-scoped block test (audited URL
  under a blocked path vs homepage; Hour 21's bbc.com `Allow: /storyworks`
  shape is the model); (ii) a stale-badge test (blocked audit then clean
  audit in the same page load — badge/card must clear, as §4 requires);
  (iii) a training-only block (GPTBot/ClaudeBot blocked, all three search
  bots allowed — expect NO badge).

## Caveats that still stand
(a) Anchors must be re-grounded against the live artifact after Builds 2 and
3 land — the mirror already moved +28 lines during this check.
(b) The live badge/card still needs a rendered check (screenshots, desktop +
390px mobile) in the later apply hour — this PASS covers the spec only.

Build 2's own Checker FAIL (Layer 3 buyer questions, ~17:57) is a separate
defect and does not touch this spec.
