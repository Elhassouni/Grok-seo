# Top Structure — Build Plan (Apply Builder prep)

**Builder:** Top Structure Apply Builder (subagent session d1c17fca).
**Date:** 2026-12-17, ~18:36–18:50 UTC (19:36–19:50 Africa/Casablanca).
**Spec:** `hidden_files/top-structure-spec.md` — RE-AMENDED ~18:47 (see §0b). Checker PASS on the original spec 18:36 (note `hidden_files/top-structure-spec-checker-note.md` — 4 minor notes (a)–(d) carried below).
**Status:** SPEC CLEARED TO BUILD — second re-check PASS posted on the board 18:48 (note `hidden_files/top-structure-spec-amendment-checker-note-2.md`). PREP ONLY. No artifact edit made. No board claim posted yet.

## 0. Lock state (checked 18:50)

- **Hour 48 owns the artifact from 18:41** (applies Hour 43's "Do this first" line). Board: `team-board.md`, "TOP STRUCTURE — SPEC PASS" section + Hour 47 entry ("Next: Hour 48 at 18:41").
- **Gate 1 (re-check PASS): CLEAR.** Second re-check PASS posted on the board 18:48 ("TOP STRUCTURE — SECOND RE-CHECK PASS 2026-12-17 ~18:48 — SPEC CLEARED TO BUILD"). S6 per-card tags verified independently two ways (rendered tier groups + source status/weights — all 7 correct, incl. fix 6 warn/6 exactly on the ≥ 6 boundary); S4 five levels sum to 21; S3 fallback includes S6; no defects.
- **Gate 2 (free window): NOT YET OPEN.** No free window has been posted on the board as of ~18:50. Do NOT edit until the board announces a free window after Hour 48.
- Also queued: Team A #2 JSON-LD (re-grounds against post-Hour-47 build) and blog team (cards 22–26) after Team A #2. The coordinator decides the order; this build waits for its named window.
- **Watch:** re-check the board every ~10 min; if no window opens within 2 hours of the original 18:38 watch start, report "still queued" with this prep. (First watcher exited 18:48:55 on a FALSE POSITIVE — its regex matched "Hour 48" + "DONE" on the same long Hour 47 line and "APPLY QUEUED"/"Apply still queued" for the window signal. The replacement watcher uses tight signals: a `## HOUR 48 … DONE` header or an explicit Top Structure free-window line.)
- **Session limit (confirmed 18:40):** this subagent session loads only `artifact.restore` / `artifact.share` / `artifact.unshare` — **no `artifact.edit`, no `artifact.status`, no `artifact.inspect`**. The edit must go through the parent session (same lesson as the $49-bullets round 1 FAIL, board 17:42). Do NOT hand-edit the mirror (`~/workspace/ts-spaces/seo-quick-check/index.html`) or `.space-build/` — see that folder's `AGENTS.md`.

## 0a. Amendment history (why this plan has superseded sections)

- **~18:45 (Ayoub 18:43):** spec amended — S3 gained a summary line above the tabs; S4 gained a level-split contents preview; NEW S6 was tier subheads on the two fix blocks; new Design inspiration section (inspired, never copied; warm look stays). Comparison filed: `hidden_files/top-structure-comparison.md` (12 sections; worse → results, fixes presentation, dashboard, Learn, length, score explanation, report-shape; equal/better → hero, input, $49 card, unchanged; trust/comparison already queued as Phase 2 #10, not duplicated). Nothing customer-facing is removed.
- **~18:47: first amendment re-check FAILED on S6** (note `hidden_files/top-structure-spec-amendment-checker-note.md`). The block subheads were dishonest — impact rank ≠ tier membership (Amendment Checker jsdom render of v82: fix 1 'Title too long' is Fix soon, fixes 3–4 'City not mentioned' / 'Short page' are Fix first, fix 7 'Subheadings' is Nice to have — 4 of 7 would have been mislabelled). **The block-subhead version of S6 is SUPERSEDED — do not build it.** All other amendment checks passed (S3 summary line values exact; S4 split flagged — page has 5 levels, spec example listed 3; design boundary kept; comparison verdicts grounded; nothing removed; feasibility PASS with fallback list missing S6).
- **~18:47: spec RE-AMENDED.** S6 rewritten as per-card tier tags (see §6b); S4 example fixed to all five levels; S3 fallback list fixed to include S6.
- **~18:48: second re-check PASS** (note `hidden_files/top-structure-spec-amendment-checker-note-2.md`, board section "SECOND RE-CHECK PASS"). No defects. Minor notes: (1) comparison row 4 updated by the coordinator to the per-card tags (spec was already clean); (2) the fifth Learn level's visible tag reads "Local business" (data-level `local`) — the spec example abbreviates it as "Local"; count the tags.

## 1. Baseline re-grounded (live mirror, v82)

- Mirror: `~/workspace/ts-spaces/seo-quick-check/index.html` — **5,974 lines, 459,087 bytes, mtime 2026-12-17 17:51** — matches the spec's v82 baseline exactly.
- **Hour 48's build will move line numbers. Re-ground every anchor again against the then-current mirror before applying.** Line numbers below are v82; the verbatim text is the anchor.

## 2. S1 — Legend → separate page + delete the inline board

### S1a. Nav href (line 1380, verbatim)
- OLD: `    <a class="link" href="#imran-review">Legend</a>`
- NEW: `    <a class="link" href="https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo">Legend</a>`
- Same tab — **no `target="_blank"`**. No other nav link touched.

### S1b. im- CSS block — delete lines 1215–1367 inclusive
- Opens line 1215 (verbatim): `/* Imran review board (Legend) — transplanted graph board, fully im- prefixed */`
- Next line 1216: `#imran-review{` (defines all `--im-*` vars; used only inside this block).
- Closes line 1367: the `@media(max-width:480px){...}` block's closing `}` — immediately before `</style>` (1368), `</head>` (1369).
- Last `.im-` CSS lines are 1365–1367; nothing im- follows before `</style>`.

### S1c. Section — delete lines 2576–2846 inclusive
- Opens line 2576 (verbatim): `<section id="imran-review" aria-labelledby="imran-review-h">`
- Header line 2579: `    <p class="im-board-date">Board dated 17 Dec 2026 · describes live v82 · public link v82</p>` (this is the only `describes live v` hit in the file).
- Last frame closes line 2845; outer `</section>` is line 2846 (checker note (b) — do NOT stop at 2846 alone; the script follows).

### S1d. Render script — delete lines 2848–2958 inclusive
- `<script>` line 2848; `var IM_LANES = [` line 2849; `var IM_TAG = {...}` line 2908; `IM_LANES.forEach(...)` line 2910; `var IM_QUEUE = [` line 2931; `IM_QUEUE.forEach(...)` line 2948; `</script>` line 2958.
- Also delete the surrounding blank lines 2575 (between Learn `</section>` and the section) and 2959 (between `</script>` and `<footer>`), leaving exactly one blank line between Learn's `</section>` (2574) and `<footer>` (2960) — page order back to Learn → footer, as before the board was added.

### S1e. Zero-hit verification (all verified against v82 mirror)
- `im-` class/id prefixes: **zero hits outside 1215–1367 and 2576–2958** (grep-verified). All `im-` lives in exactly the two deleted regions.
- `IM_` identifiers: only `IM_LANES`, `IM_TAG`, `IM_lanesEl`, `IM_QUEUE`, `IM_qEl` — all inside the deleted script (2849–2956).
- `imran-review`: 18 hits total — CSS 1216–1242, nav 1380, section 2576/2578. After S1a–S1d the count must be **0**.
- `describes live v`: 1 hit (2579, inside the section). After deletion: **0**.

## 3. S3 — Audit dashboard tabs ⚠️ STRUCTURAL FLAG — READ FIRST

### The spec's premise is inaccurate against the live mirror
The spec says "the six dashboard tool blocks ... currently stack vertically inside the dashboard". **They do not.** Only 3 of the 6 are inside `#dashboard`; the other 3 live in different parents. "Wrap each block in a tab panel" cannot be applied literally without moving blocks across parents — a bigger change than the spec describes, with real wiring risk. The apply builder / coordinator must pick one of the two options in §3.7 before applying S3.

### True locations (all re-grounded v82)
1. **Preview ("What Google shows")** — STATIC, **not** in the dashboard. `#serpCard`, lines 1601–1610, inside `<div class="example-grid">` **after** `#dashboard` (1594–1597). Sibling is the "What we read from your link" card (`#readRows`). Heading label (verbatim): `<div class="label">What Google shows</div>`.
2. **Titles (title/description drafter)** — rendered by JS into `#suggestList` (line 5249: `$("suggestList").innerHTML=drafterThin ? ... : ...`). Static container `#suggestBox`, heading (verbatim): `<h3>Copy-paste improvements</h3>` (~line 1623), inside `<details class="fold-block" id="checksFold">` (line 1617, "Detailed checks" fold) — i.e. **inside a collapsed-by-default details, not the dashboard**.
3. **Robots.txt tester** — `robotsTesterHtml(st)`, line 4587; heading (verbatim): `<div class="k">Robots.txt tester</div>`. Called from **inside** `aiBlockHtml` (line 4748: `+robotsTesterHtml(st)`), so it is **nested within the AI checker block**, not a standalone block.
4. **AI check** — `aiBlockHtml(st)`, line 4739; heading (verbatim): `<h4>Does AI name you?</h4>`. Concatenated into `#dashBody` by `renderDashboard()` (line 5068).
5. **Keywords** — `keywordsBlockHtml(st)`, line 4952; heading (verbatim): `<h4>Your first keywords</h4>`. Into `#dashBody` (line 5069).
6. **History ("Your score over time")** — `historyBlockHtml(st.url)`, line 4357; heading (verbatim): `<h4>Your score over time</h4>`. Into `#dashBody` (line 5067).

### Wiring that constrains any move
- **AI save buttons are bound directly inside `#dashBody`**: `renderDashboard()` line 5084 — `$("dashBody").querySelectorAll('[data-ai-save]')` + `addEventListener("click", ...)`, re-bound on every render. **The AI block must stay inside `#dashBody` or that binding breaks.**
- **Copy buttons are document-delegated** (line 5800: `document.addEventListener("click", ... closest("[data-copy]"))`) — they survive moving nodes.
- **serpDoodle**: `IntersectionObserver` watches `#serpCard` (line 5874). If the preview card starts hidden in a tab, the doodle just draws late when the tab opens — cosmetic only.
- **History chart**: SVG with a viewBox (spec's expectation: safe when starting hidden). The dashboard score summary (`dash-score`, `dash-bar`, `dash-list`, lines 5053–5065) stays ABOVE any tabs, untabbed.
- Dash checkboxes re-bind on every `renderDashboard()` (line 5071) — tabs must not break re-render (re-render replaces `#dashBody` innerHTML; the tab bar must live OUTSIDE `#dashBody` or be rebuilt by renderDashboard).

### §3.7 Decision needed (coordinator / parent session)
- **Option A (recommended): tab only the three true `#dashBody` blocks** — History / AI check / Keywords — with the tab bar inserted by `renderDashboard()` (or as static markup above `#dashBody`); default tab should be the first tab in the bar; pick the order History · AI check · Keywords and default to the first. Leave Preview (`#serpCard`) and Titles (`#suggestBox`) stacked where they are, Robots nested inside the AI tab. Record the partial S3 in the build note.
  - Note: with Option A there is no "Preview" tab (the Google preview is not in the dashboard). Tab labels become `History` · `AI check` · `Keywords` — or, if the coordinator wants the spec's six labels, S3 cannot be done as specced.
- **Option B: drop S3 entirely** (spec's own fallback, now reading "drop S3 ... and ship S1 + S3b + S4 + S5 + S6" — S6 included per the re-amendment). Ship the other five changes.
- **Do NOT attempt the cross-parent move** (serpCard out of `.example-grid`, drafter out of `#checksFold`, robots tester out of `aiBlockHtml`) inside the same single edit without explicit coordinator approval — it is a bigger change than the spec describes and the Checker cannot verify it in one pass.
- Tab mechanics if Option A is taken: one panel visible at a time; `hidden`-attribute switching (same mechanism the page already uses, e.g. `#aiBlockedBadge` line 1443); one small tab-switching function; no tool JS touched otherwise; no tool reworded, rescored or reordered. If any of the three breaks when its panel starts hidden, keep that tool OUT of the tabs (stacked, as now) and record it — never ship a broken tool.

### §3.6 S3 summary line above the tab bar (amended 18:45)
- **What:** directly above the tab bar, one line carrying the verdict from the existing rendered values — score, grade and counts. Sample (verified below): `60/100 · Grade C · 4 to fix · 10 to improve · 12 already good`. The verdict stays visible above the detail even after the visitor taps into a tab. The line updates with the audit like the existing counts do.
- **Values source (grounded v82 — no new numbers, no invented text):**
  - Score + grade: `renderDashboard()` line 5053 — `st.score` / `st.grade` (dash-score: `<b>'+st.score+'<span ...>/100</span></b>...Grade '+st.grade`).
  - Counts: computed lines 3769–3771 — `nPass` / `nWarn` / `nFail` from `checks.filter(status)`. Already rendered twice: `#counts` pills (line 3775) and `#checksCounts` fold summary (line 3776): `$("checksCounts").textContent=nFail+" to fix · "+nWarn+" to improve · "+nPass+" already good"` (+ optional `" · "+nNot+" not checked"` when `nNot>0`). The summary line reuses exactly those values with score/grade prepended.
  - Update point (builder's call, smaller diff): set the summary line alongside line 3776 (where `checksCounts` is set) or inside `renderDashboard()` — it must update on every audit, sample and real, like the existing counts do. Do not hard-code the sample values.
- **"4 to fix" VERIFIED correct for v82 (not a spec error):** the sample's fold summary was `3 to fix · 10 to improve · 12 already good` through Hour 33, but Hour 34's sitemap row landed as a weight-0 fail in "Fix first" (Hour 32 checker predicted it; Hour 34 checker recorded rendered "4 to fix · 10 to improve · 12 already good", Fix first 4 + Fix soon 7 + Nice to have 3 = 10 to improve + Already good 12 = 26 tier rows; tier header "4 checks · worth about 19 points · these are holding your score back"). Hour 35/37/38 checkers re-confirmed the rendered "4 to fix · 10 to improve · 12 already good". The Amendment Checker (jsdom render of v82) re-confirmed the exact values (Check 2 PASS). Sample has 0 not-checked rows (Hour 38), so no fourth segment on the sample.
- **Count nuance (pre-existing, do not "fix" here):** 26 tier rows + 1 "Real-visitor speed — not measured" box = 27 visible rows (Hour 37); the static `#honestyLine` says "27 checks" (line 1479). The summary line uses the tier counts (4/10/12), same as the fold summary — no new counting.
- **Placement note:** the summary line sits above the tab bar — i.e. above `#dashBody`'s tabbed blocks. If Option A is taken, the line is static markup (or set by `renderDashboard()`) directly above the tab bar inside `#dashboard` (lines 1594–1597). If S3 is dropped (Option B), the summary line goes with it — it is part of S3, not a standalone change.

## 4. S3b — Score formula strip comes out of the collapsible

- Anchor (verbatim): line 1459 `        <details class="score-how">`, summary line 1460 `          <summary><span id="scoreHowLine">How your score is worked out</span></summary>`, closes line 1478 `        </details>`.
- Change: add the `open` attribute → `<details class="score-how" open>`. Content byte-identical.
- Numbers proof (static): lesson text line 1938 — `53 + 14 + 18 + 15 = 100.` The strip's list (`<ul id="scoreHowList">`) is populated by JS (line 3792 sets `scoreHowLine` text from `roundedShares`); opening the details changes no numbers.
- Must not touch: weights (53/14/18/15), score, sample.

## 5. S4 — Learn SEO folds as ONE section

- Section anchor (verbatim): line 1887 `  <section class="learn" id="learn" aria-labelledby="learn-h">`
- Header (verbatim, lines 1888–1892):
  - `<p class="learn-kicker">a free course, right here</p>`
  - `<h2 id="learn-h">Learn SEO — free</h2>`
  - `<p>Twenty-one short lessons, in plain words. Free forever — no account, no email, no card, no paywall.</p>`
- List anchor: line 1893 `    <div class="learn-list">`; first lesson line 1894 `<details class="learn-card" data-level="seo-101">` (lesson 1, "How Google finds your website").
- Count verified: **exactly 21** `<details class="learn-card"` in the file.
- Close: last lesson `</details>` line 2572; learn-list `</div>` line 2573; section `</section>` line 2574.
- Change (builder's call, smaller diff): wrap the section content in one outer `<details>` (or one toggle using the page's existing `hidden` mechanism) so the closed state shows ONE summary row. Summary row text: `Learn SEO — free · 21 short lessons`.
  - **Checker note (a): only "Learn SEO — free" is verbatim heading text; "· 21 short lessons" is NEW label copy — treat the suffix as added, not verbatim.**
  - Closed by default. Kicker + intro paragraph go inside the fold (below the summary) so the closed row is exactly one line. All 21 lessons byte-identical inside, each still its own collapsed card, order/titles/summaries/bodies/Further-reading lines unchanged.
  - Must not touch: any lesson's content, order, or level tags; the nav (no new nav item); the footer.

### §5.6 S4 level-split contents preview on the folded row (amended 18:45, example fixed 18:47)
- **What:** the folded row also shows the level split counted from the 21 lesson cards in `#learn` only — spec example (fixed 18:47): `SEO 101 ×4 · Beginner ×6 · Intermediate ×4 · Professional ×5 · Local ×2` (4+6+4+5+2 = 21). The row reads: existing heading verbatim + `· 21 short lessons` (new copy) + the counted split.
- **Count (grounded v82 — counted on the #learn section only, lines 1887–2574, by `data-level` attribute and visible `<span class="learn-tag">` text; both agree):**
  - SEO 101: 4 · Beginner: 6 · Intermediate: 4 · Local business: 2 · Professional: 5 — total 21 ✓
  - **Matches the spec's fixed example exactly.** The Amendment Checker independently counted the same split by jsdom `data-level` (seo-101 4, beginner 6, intermediate 4, professional 5, local 2) and the second re-check confirmed the five levels sum to 21.
  - **Label note (second re-check, minor note 2):** the fifth level's visible tag reads "Local business" (data-level `local`); the spec example abbreviates it as "Local". Follow the spec example format (`Local ×2`); count the tags. A whole-file grep would inflate the counts (the same words appear elsewhere, including the Imran board arrays — hence the spec's "in #learn only" rule, followed here).
- No numbers are invented; the split is a static count of the 21 cards (it does not change per audit). The apply builder verifies the count on the lesson cards in #learn at apply time and uses the counted values if they differ.

## 6. S5 — "What your audit shows" strip under the hero

- Anchor (verbatim): the 3-step strip closes at line 1415 `     </ol>` — full context lines 1411–1416:
  - 1411: `    <ol class="hero-steps" aria-label="How it works in three steps">`
  - 1412: `       <li><span class="step-n" aria-hidden="true">1</span>Paste your link</li>`
  - 1413: `       <li><span class="step-n" aria-hidden="true">2</span>We read your page</li>`
  - 1414: `       <li><span class="step-n" aria-hidden="true">3</span>Your score + first fix</li>`
  - 1415: `     </ol>`
  - 1416: `     <div class="example-teaser">` (the sample teaser follows inside the hero)
- Insert the strip **directly after `</ol>` (1415)**, before the example-teaser. (If that placement looks wrong at apply time, the only alternative is after `</header>` line 1424 — record the choice; the spec's anchor is after the 3-step strip.)
- Four chips, in order, exact text: `Your score /100` · `Your 7 fixes` · `Your 7-day plan` · `Your free report`. No new claims, no numbers beyond the ones already on the page, no link. Style: reuse an existing pill/chip style (`.hero-steps li` pill or `.pill`) — builder's call, warm look kept.
- Must not touch: hero headline, subline, input, buttons, sample teaser.

## 6b. (REWRITTEN 18:47) S6 — Tier tag on each fix card (per-card, NOT block subheads)

- **What (rewritten):** each of the 7 fix cards gets a small tier tag (pill) carrying its OWN tier from the detailed-checks table — `Fix first`, `Fix soon` or `Nice to have`, title verbatim from the page's tier strings. **No block-level subheads** — the 18:45 subhead version FAILED re-check (impact rank ≠ tier membership; 4 of 7 fixes would have been mislabelled) and is superseded. Do not build subheads.
- **How the tier is derived:** the same rule the detailed-checks table already uses (lines 5188–5192, `tierOf`): fail → Fix first (tier 0); warn with weight ≥ 6 → Fix soon (tier 1); warn with weight < 6 → Nice to have (tier 2). Titles verbatim from the tier table (lines 5199–5202): `title:"Fix first"`, `title:"Fix soon"`, `title:"Nice to have"` (tier 3 "Already good" never occurs on a fix card — fixes are non-pass issues). The Builder wires each card's tag from its source check's status/weight using that rule — **no hard-coded tiers, no new strings**.
- **Implementation anchors (grounded v82):**
  - Card renderer: `fixCardHtml(c,i)`, lines 4255–4262. The card template already has a tag row: `<span class="fix-tags">'+impactTag(c,priorityFor(c)>=78)+effortTag(timeFor(c))+pointsTag(c)+'</span>` (line 4257, inside `<div class="fix-card-top">`). **Smallest diff: add the tier tag inside that existing `fix-tags` span** (one more tag call), next to the card's headline/points tags. Placement inside the span is the Builder's call.
  - Rule + titles in scope: `tierOf` (5188–5192) and `tierDefs` (5199–5202) are both defined inside `analyze()` (starts line 3538), and `fixCardHtml` (4255) is also nested inside `analyze()` — so `tierDefs[tierOf(c)].title` is callable from `fixCardHtml` with no hoisting. (`impactTag`/`pointsTag`/`effortTag` are top-level helpers at 3472–3490; a tier helper, if the Builder prefers one, must live inside `analyze()` near `fixCardHtml` or be inlined there — do not put it top-level where `tierOf` is out of scope.)
  - Card sources: free fixes render via `renderFree()` line 4275 (`$("fixList").innerHTML=freeIssues.map(...fixCardHtml(c,i))` — fixes 1–2); fixes 3–7 via `renderLocked()` line 4285 (`$("lockedList").innerHTML=lockedIssues.map(...fixCardHtml(c,i+2))`). Both lists call the same `fixCardHtml`, so one change tags all 7 cards.
  - Exclusions (no tag): the "No major fixes" fallback article (line 4275, no source check) and the Hour 23 `#aiFixFirst` card (`aiFixFirstHtml`, line 3505 — a separate card, not one of the 7 fixes).
  - Styling: reuse an existing pill class (e.g. `.impact`, line 208, or `.pill`) or add one small `.tier-tag` rule — Builder's call, warm look kept. No new strings; the tag text is the tier title only.
- **Verification case — sample mapping (Amendment Checker jsdom render of v82; second re-check verified independently two ways — rendered tier groups + source status/weights):**

  | Fix | Check (headline) | Points | Tier tag |
  |---|---|---|---|
  | 1 (free) | Title too long (62 chars) | +6 | Fix soon |
  | 2 (free) | Description sounds generic | +8 | Fix first |
  | 3 | City not mentioned on the page | +6 | Fix first |
  | 4 | Short page (133 words) | +7 | Fix first |
  | 5 | Google Business Profile | +2 | Fix soon |
  | 6 | No trust signals | +2 | Fix soon |
  | 7 | Subheadings | — | Nice to have |

  - Note fix 6 sits exactly on the ≥ 6 boundary (warn, weight 6 → Fix soon) — second re-check confirmed. Fix 7 has no points (warn, weight < 6 → Nice to have). The tier groups behind this: Fix first 4 (Short page, City, Description generic, Sitemap — Sitemap is a weight-0 fail with `.noIssue=true`, so it is in Fix first but never a fix card, which is why only 3 of the 4 Fix-first checks are cards); Fix soon 7; Nice to have 3; Already good 12.
  - The apply Checkers verify these seven tags on the sample. On a real audit the tags follow the same rule from that audit's own checks — never hard-coded.
- **Why:** IMVASA presents fixes in three time tiers (today / this week / when you can); our tiers exist only as row labels in the detailed checks — the fix cards themselves carry no tier. Per-card tags make the tier visible on the cards themselves, honestly.
- **Must not touch:** the fix cards' headlines, points, copy, order, or the 'free forever' line (line 1560); the tier definitions and rule in the script (5188–5202); the detailed-checks rows.

## 7. Regression anchors (verify after the edit — all v82 verbatim)

- Sample intact: teaser line 1419 `Example: a bakery's result, 60/100`; lesson lines 1926/1929 `60 out of 100, Grade C`; fix values line 1940 `worth +6 and +8 points: about +14 together, taking the sample from 60 to about 74`; 26 checks (rendered). NOTE pre-existing: `#honestyLine` (line 1479) statically says "27 checks" vs rendered 26 — pre-existing, NOT this build's defect, do not bundle a fix.
- Exactly one audit input: `#siteUrl` line 1398 `<input id="siteUrl" type="url" ... placeholder="yoursite.com">`. No new input/keyword/location/signup field anywhere.
- $49 card unchanged: `<div class="order-card" id="orderCard">` line 1633; `<h3>Get the full report — $49</h3>` line 1634; `<button class="btn btn-primary" id="btnUnlock" type="button">Get the full report — $49</button>` line 1646. Position: end of `#audit`, after `#checksFold` + `check-another` (~line 1631). Wording and position unchanged.
- S3 summary line present above the tab bar with the sample's values: `60/100 · Grade C · 4 to fix · 10 to improve · 12 already good` (values from the page's own rendered strings, §3.6 — never hard-coded; verify it updates on a real audit like `#checksCounts` does).
- S4 folded row shows the counted level split: SEO 101 ×4 · Beginner ×6 · Intermediate ×4 · Professional ×5 · Local ×2 (total 21; see §5.6 — "Local" abbreviates the visible tag "Local business").
- (REWRITTEN) S6 tier tags present on all 7 fix cards, one per card, matching the detailed-checks tiers — sample: fix 1 Fix soon, fix 2 Fix first, fix 3 Fix first, fix 4 Fix first, fix 5 Fix soon, fix 6 Fix soon, fix 7 Nice to have. No block subheads anywhere.
- One-link rule: nothing in this build adds an input.
- After-length expectation (checker note (c)): ~5,600 lines with S3/S4/S5 additions (5,590 is the pre-addition figure); ~107,000 visible characters shipped. Say plainly: the file barely shrinks — folding hides text, it does not delete it. The win is scroll length, not bytes.

## 8. Apply protocol (for the parent-session builder)

1. Re-ground ALL anchors above against the then-current mirror (Hour 48's build will have moved line numbers) — anchor on verbatim text, never stale line numbers.
2. Confirm the free window on the board and post the claim there first. Single-writer rule is absolute. (Gate 1 — second re-check PASS — already posted on the board 18:48; only the window gate remains.)
3. Apply in ONE `artifact.edit` (verbatim_request: Ayoub's 18:28 order + the six changes S1/S3/S3b/S4/S5/S6 + the spec file path + this build-plan file path). Preview only. Do NOT re-share the public link. Do not touch the Imran artifact.
4. S3 decision (§3.7) must be settled before the edit — Option A (tab the 3 true dashBody blocks) or Option B (drop S3). If the coordinator picks neither, ship S1 + S3b + S4 + S5 + S6 and record S3 as dropped with the reason in §3. (If S3 is dropped, its summary line goes with it — it is part of S3. S6 ships in the fallback — it does not depend on S3.)
5. Verify per the spec's Verification list (desktop + 390px, 0px overflow, no console errors): sample intact; one `#siteUrl`; $49 wording/position; Legend href exact, same tab; zero `id="imran-review"` / `im-` / `IM_` / `describes live v` hits; formula strip visible without a tap, numbers byte-identical; Learn closed by default with all 21 lessons present; all tabs render their tool when tapped (Option A: 3 tabs); S5 strip present; S3 summary line with the sample's values; S4 folded row with the counted level split; S6 tier tags on all 7 cards per the sample mapping; scroll height at 390px and desktop with all folds closed, vs the research baseline (5,974 lines / 111,237 chars shipped, 21 Learn rows + 6 stacked tool blocks + 11 board frames).
6. Two independent Checker sign-offs before anything is called done.

## 9. Open items for the coordinator

- S3 as specced cannot be applied literally (six blocks are not siblings in the dashboard — §3). Decision needed: Option A or Option B.
- Second re-check PASS posted on the board 18:48 — spec cleared to build; only the free window is outstanding.
- This subagent session cannot run `artifact.edit` — the apply must happen in the parent session.
- No window had opened as of ~18:50. Hour 48 started 18:41.

## 10. RE-GROUNDED POST-HOUR-48 — window open, ready to apply (19:10–19:12)

- **Window:** OPEN. Board "FREE WINDOW — OPEN 2026-12-17 ~19:03 (Hour 48 done, lock released)": "Top Structure apply is next in the free window". Hour 49 starts 19:41 and owns the artifact next — **the apply must land before 19:41** (if the build is still running at 19:41, Hour 49 goes spec-only).
- **Hour 48's build:** build `a5569fdd`, built 2026-12-17T18:50:53Z, SHA `33f828ee…`, two Checker PASSes. Mirror now **5,975 lines, 459,251 bytes, mtime 18:50** (was 5,974 / 459,087).
- **Hour 48's change (do NOT touch):** one line added at 1483 (verbatim): `<p class="score-honesty-line">Do this first: start with fix 1 below — it wins back the most points. Then re-check your site and watch the score move.</p>` — after `#thinPageLine` (1482), before "What happens next". `.score-honesty-line` count now 5.
- **Line-number shift: uniform +1 for every anchor after line 1483** (single inserted line). Anchors before 1483 are unchanged. Re-grounded 19:10–19:12 by grep (not assumed):

  | Anchor | v82 line | Post-Hour-48 line |
  |---|---|---|
  | Nav Legend `<a class="link" href="#imran-review">` | 1380 | 1380 (unchanged) |
  | im- CSS block (comment → media-query close) | 1215–1367 | 1215–1367 (unchanged) |
  | Hero 3-step `<ol class="hero-steps">` / `</ol>` | 1411 / 1415 | 1411 / 1415 (unchanged) |
  | Score-how `<details class="score-how">` / summary | 1459 / 1460 | 1459 / 1460 (unchanged) |
  | Hour 48 "Do this first" line (NEW — do not touch) | — | 1483 |
  | `freeFixesHeading` h3 | 1559 | 1560 |
  | `lockedHeading` h3 | 1583 | 1584 |
  | `#dashboard` div | 1594 | 1595 |
  | `#serpCard` | 1601 | 1602 |
  | `#checksFold` details | 1617 | 1618 |
  | `#orderCard` div / $49 h3 / `#btnUnlock` | 1633 / 1634 / 1646 | 1634 / 1635 / 1647 |
  | `checksCounts` set / `scoreHowLine` set | 3776 / 3792 | 3777 / 3793 |
  | `fixCardHtml(c,i)` | 4255 | 4256 |
  | `historyBlockHtml` / `robotsTesterHtml` / `aiBlockHtml` / `keywordsBlockHtml` / `renderDashboard` | 4357 / 4587 / 4739 / 4952 / 5047 | 4358 / 4588 / 4740 / 4953 / 5048 |
  | `tierOf` / `tierDefs` "Fix first" | 5188 / 5199 | 5189 / 5200 |
  | `#learn` section open / close (`</details>` last lesson / `</div>` list / `</section>`) | 1887 / 2572 / 2573 / 2574 | 1888 / 2573 / 2574 / 2575 |
  | `#imran-review` section open / board-date line | 2576 / 2579 | 2577 / 2580 |
  | Imran section close (last frame / outer `</section>`) | 2845 / 2846 | 2846 / 2847 |
  | Render script (`<script>` / IM_LANES / IM_QUEUE / `</script>`) | 2848 / 2849 / 2931 / 2958 | 2849 / 2850 / 2932 / 2959 |
  | `<footer>` | 2960 | 2961 |

- **S1 delete ranges on the CURRENT build:** CSS 1215–1367; section 2577–2847; script 2849–2959; blank lines 2576 and 2960. Zero-hit check re-verified: 321 `im-` hits total, **zero outside 1215–1367 and 2577–2959**.
- **All other anchors unchanged in text** (only line numbers moved): S3 summary-line sources (§3.6), S4 level split (SEO 101 4 · Beginner 6 · Intermediate 4 · Local business 2 · Professional 5 — still 21 lessons, count re-verified), S6 `fixCardHtml`/`tierOf`/`tierDefs` and the sample mapping (fix 1 Fix soon, fix 2 Fix first, fix 3 Fix first, fix 4 Fix first, fix 5 Fix soon, fix 6 Fix soon, fix 7 Nice to have), S5 insert after hero `</ol>` (1415), S3b `open` on the score-how details (1459).
- **Claim:** posted on the board ~19:12 ("TOP STRUCTURE — CLAIMS FREE WINDOW"). The claim holds the window for the parent-session edit.
- **⚠️ APPLY BLOCKER — this session cannot run the edit:** this subagent session loads only `artifact.restore` / `artifact.share` / `artifact.unshare` — **no `artifact.edit`**. The single `artifact.edit` MUST run in the parent session, now, inside the window (before 19:41). Do NOT hand-edit the mirror. Everything above is the re-grounded input for that edit.
- **S3 decision still open at apply time (§3.7):** Option A (tab the 3 true `#dashBody` blocks: History · AI check · Keywords) or Option B (drop S3, ship S1 + S3b + S4 + S5 + S6). Recommendation: Option A. The coordinator picks when running the edit; if S3 cannot be done cleanly in the single edit, fall back to Option B and record the drop.
