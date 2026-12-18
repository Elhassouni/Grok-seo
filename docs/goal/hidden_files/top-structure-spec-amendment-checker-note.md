# Amendment Checker Note — Top Structure Spec (amended ~18:45, Ayoub 18:43)

**Checker:** Top Structure Amendment Checker.
**Date:** 2026-12-17 ~18:50.
**Scope:** ONLY the amendment (S3 summary line, S4 level-split preview, NEW S6 tier subheads, new "Design inspiration" section, updated status/rules/verification). The original spec already has a Checker PASS (18:36); not re-litigated except where the amendment touches it.
**Method:** read the amended spec, the comparison and the research; verified every anchor by grep AND by executing the live v82 mirror (`~/workspace/ts-spaces/seo-quick-check/index.html`, 5,974 lines) in jsdom and reading the rendered sample audit (score, grade, counts, tier table, fix cards, learn levels). Scratch run scripts in `/tmp/sqc-check/` (not part of the deliverable).

## VERDICT: FAIL

One check fails (Check 1 — S6 grounding). Checks 2, 4, 5, 6 pass clean. Checks 3 and 7 pass with flagged one-line fixes noted below. The build must not proceed until S6 is fixed (see "What must change").

---

## Check 1 — S6 GROUNDING: FAIL

**What verified clean:**
- Tier titles/subs exist verbatim in the mirror's tier table, exactly where the spec cites them: lines 5199–5200 — `{title:"Fix first",sub:"these are holding your score back"}` and `{title:"Fix soon",sub:"worth doing this week"}` (full table 5199–5202, incl. "Nice to have"/"small wins for later" and "Already good"/"nothing to do here"). ✓
- Fix headings exist exactly where cited: line 1559 `<h3 id="freeFixesHeading">Your 2 free fixes</h3>` and line 1583 `<h3 id="lockedHeading">Your 7 fixes</h3>`. ✓
- Impact order as such is the page's own claim: line 1561, "Fixes are in impact order — the ones that make the biggest difference first. Start with No. 1." The Hour 44 grounding for impact order stands. ✓

**The defect — impact rank is not tier membership, and the page's own tier table contradicts the block labels:**
Tier membership is status/weight-based (script 5189–5191: fail → tier 0 "Fix first"; warn with weight ≥ 6 → tier 1 "Fix soon"; warn with weight < 6 → tier 2 "Nice to have"; pass → tier 3 "Already good"). The spec's grounding paragraph claims: "the 2 free fixes are fixes 1–2 (highest impact, +6/+8); fixes 3–7 are the next-highest-impact issues in order. `Fix first` and `Fix soon` are therefore honest labels for the two blocks, not new claims." That inference is false. Running the v82 mirror, the sample's own rendered tier table assigns the 7 fix cards as follows (fix order from the rendered fix lists, tiers from the rendered detailed-checks tier groups):

| Fix | Check | Points | Page's own tier | S6 block label | Match? |
|---|---|---|---|---|---|
| 1 (free) | Title too long (62 chars) | +6 | Fix soon (warn) | Fix first | **NO** |
| 2 (free) | Description sounds generic | +8 | Fix first (fail) | Fix first | Yes |
| 3 | City not mentioned on the page | +6 | Fix first (fail) | Fix soon | **NO** |
| 4 | Short page (133 words) | +7 | Fix first (fail) | Fix soon | **NO** |
| 5 | Google Business Profile | +2 | Fix soon (warn) | Fix soon | Yes |
| 6 | No trust signals | +2 | Fix soon (warn) | Fix soon | Yes |
| 7 | Subheadings | — | Nice to have (warn, w<6) | Fix soon | **NO** |

- 4 of the 7 fixes would be mislabelled. A visitor who scrolls from the fix cards to the detailed checks sees the contradiction directly ("Title too long" under "Fix first" on its card, under "Fix soon" in the table).
- The tier counts mismatch too: the rendered table says Fix first = 4 checks and Fix soon = 7 checks, while the blocks hold 2 and 5 fixes respectively.
- The subheads therefore DO add a new claim — tier membership per block — and it is false for the sample. This violates the amendment's own rule ("The subheads must add no new claim") and the spec's standing rule (no invented claims).

**What must change (S6 — pick one):**
- **Preferred:** label tier per fix CARD, not per block — each of the 7 fix cards carries its own tier title/sub from the detailed-checks tier table (fix 1 "Fix soon", fix 2 "Fix first", fixes 3–4 "Fix first", fixes 5–6 "Fix soon", fix 7 "Nice to have"). Fully grounded in the page's own table, delivers the IMVASA-style tier presentation the comparison asks for, still one edit. The spec's S6 text, "Why" and "Grounding" paragraphs and the Verification line for S6 must be rewritten to the per-card form.
- **Alternative:** drop S6 entirely. The tier table already on the page does the grouping job; the fix cards keep reading as "free vs the rest", which the comparison already calls "content is strong".
- Block-level tier subheads cannot be made honest — no wording tweak fixes it, because any reuse of the tier titles inherits the tier meaning defined 20 lines below in the same audit section.

## Check 2 — S3 SUMMARY LINE: PASS

- Executed mirror renders exactly the spec's sample values: score `60`, `gradeText` = "Grade C", `counts` / `checksCounts` = "4 to fix · 10 to improve · 12 already good". Detail badges: 26 rows — 4 fail / 10 warn / 12 pass (4+10+12 = 26, all tallied).
- The older Hour 29 note ("3 to fix / 10 to improve / 12 already good", 26th row untallied) is stale: Hours 34–40 added a failing check (the sitemap row is the 4th fail in the rendered tier table), so the spec's "4 to fix" is correct for v82, not an invention.
- No new numbers, no invented text; the spec correctly orders the Builder to take values from the page's own rendered strings at apply time. The Verification line's sample values (60/100 · Grade C · 4/10/12) match the rendered strings exactly.

## Check 3 — S4 LEVEL SPLIT: PASS, with one flagged fix (not a fail)

- The spec states NO split numbers — only `N` placeholders in the example `Beginner N · Intermediate N · Professional N` — and orders the Builder to count the level tags on the 21 lesson cards in `#learn` only, explicitly warning against a whole-file grep (valid warning: the words appear elsewhere, e.g. Imran board arrays). ✓
- **Flagged (fix before apply, one line):** the example format lists only THREE levels, but the mirror has FIVE distinct level tags on the 21 lesson cards (jsdom `data-level` counts: seo-101: 4, beginner: 6, intermediate: 4, professional: 5, local: 2; visible tags SEO 101 ×4, Beginner ×6, Intermediate ×4, Professional ×5, Local business ×2). A Builder following the example literally would omit 6 of 21 lessons (SEO 101 + Local business) and the split would sum to 15, not 21. Fix: change the example to all five levels, e.g. `SEO 101 N · Beginner N · Intermediate N · Professional N · Local N`. The "count the tags" instruction itself is correct; only the example format is incomplete.

## Check 4 — DESIGN BOUNDARY: PASS

- The amendment keeps Ayoub's 18:43 boundary in full: spec "Rules kept" + "Design boundary (Ayoub, 18:43, confirmed)" + new "Design inspiration" section — NOT their wording, NOT their design; design INSPIRED (layout, rhythm, hierarchy); warm human look stays; never dark futuristic 3D, never generic AI-made; "no separate redesign pass, no new sections" (applied as judgment inside S3/S4/S5 only).
- Nothing in the amendment copies competitor wording or design: S3 line uses the page's own rendered values; S4 split uses the page's own level tags; S5 chips use the page's own words ("Your 7 fixes" = heading at 1583; "Your 7-day plan" = heading "Your 7-day plan — one small job a day"; "Your free report" = "Download free report"); S6 reuses the page's own tier strings. No new sections are added (S5 is a strip under the hero; S3/S3b/S4/S6 modify existing blocks).

## Check 5 — COMPARISON VERDICTS: PASS

Checked each verdict against the research (§§1–9) and the mirror:
- Hero equal-or-better: grounded (SEOmator/IMVASA minimal hero+input; PSI bare tool; Ahrefs no input on the landing page; ours adds the IMVASA-style sample teaser). Unchanged. ✓
- Input equal: one URL box + one button everywhere. Unchanged. ✓
- Results worse → S3 + S3b: grounded (ours is one continuous scroll, audit 1427–1654, no tabs/second view; GTmetrix tabs, PSI separate report view, IMVASA failed-first). ✓
- Fixes worse on presentation → S6: the VERDICT is grounded (IMVASA 3 time tiers as the fix presentation itself; ours has tiers only as detailed-checks row labels) — the defect is in the S6 remedy (Check 1), not the verdict. ✓
- Dashboard worse → S3: grounded (six stacked tools vs GTmetrix tabs / PSI separate view). ✓
- Learn worse → S4: grounded (21 cards, 689 lines, 92,348 chars = 83% of visible text, research §7). ✓
- $49 card equal: grounded (research §8 pattern 6 — one quiet paid step after free value). Unchanged. ✓
- Length worse → S1 + S3 + S4: grounded (5,974 lines / 111,237 chars vs ~1,950 lines for all six competitors combined). ✓
- Score explanation worse → S3b: grounded (formula strip inside `<details class="score-how">`, mirror 1459–1460; competitors print weights/bands in the open). ✓
- Report-shape teaching worse → S5: grounded (only the 3-step strip; Seobility's sections ARE its sub-scores, IMVASA lists report parts). ✓
- Trust/comparison: not duplicated — the full "doesn't check" table is already queued as Phase 2 #10 (gap map A7/B10, "doesn't check" table in the buildable queue). ✓
- Every WORSE has a change; nothing judged WORSE is left unchanged in the apply. ✓

## Check 6 — NOTHING REMOVED: PASS

- The only removal in the amendment remains S1's Imran board (decided 18:30, recorded in the research decision log and the spec's Legend decision). S3 tabs (panels hidden, not deleted), S4 folds, S3b unwraps a collapsible, S5/S6 add. No other customer-facing content is cut: all 21 lessons, 6 dashboard tools, 7 fixes, 7-day plan, detailed checks, FAQ, Reviews, How, Research, Three numbers, $49 card and footer stay. ✓

## Check 7 — FEASIBILITY: PASS, with one flagged fix (not a fail)

- Six changes (S1/S3/S3b/S4/S5/S6) are all small, localized edits to the one file — nav href + section delete; tab wrapper + one summary line; one `open` attribute (or unwrap); one Learn wrapper + split; one hero strip insert; two subheads (or per-card labels after the S6 fix) — buildable in one edit by one Builder. No silent dependency on another team. Lock/apply rules unchanged (board check first, free window only, preview only, no re-share, two Checker sign-offs). S3 drop-fallback intact in both places (in-S3 "keep a breaking tool out of the tabs" + Apply-rules "drop S3 and ship the rest"). ✓
- **Flagged (fix before apply, one word):** the Apply-rules fallback reads "drop S3 … and ship S1 + S3b + S4 + S5" — it omits S6, which the amendment added. S6 does not depend on S3, so it should ship in the fallback too; the list needs "+ S6" (or S6's disposition stated) so the Builder is not left guessing at apply time.

## Defect list (for the coordinator)

1. **FAIL — S6 block-level tier subheads are false for the sample (Check 1).** The spec's grounding ("Fix first / Fix soon are honest labels for the two blocks") is wrong: per the page's own rendered tier table, fix 1 is Fix-soon, fixes 3–4 are Fix-first, fix 7 is Nice-to-have. Fix by rewriting S6 to per-card tier labels (preferred) or dropping S6.
2. **Flagged — S4 example lists 3 levels, the page has 5 (Check 3).** Change the example to `SEO 101 N · Beginner N · Intermediate N · Professional N · Local N` so the counted split sums to 21.
3. **Flagged — S3 drop-fallback omits S6 (Check 7).** Change "ship S1 + S3b + S4 + S5" to "ship S1 + S3b + S4 + S5 + S6".

## Evidence log

- Tier table verbatim: mirror 5199–5202 (`Fix first`/`these are holding your score back`; `Fix soon`/`worth doing this week`); tier rule 5189–5191.
- Fix headings: mirror 1559 (`Your 2 free fixes`), 1583 (`Your 7 fixes`); impact-order line 1561.
- Sample render (jsdom run of the v82 mirror): score 60, Grade C, counts "4 to fix · 10 to improve · 12 already good"; 26 detail badges (4 fail / 10 warn / 12 pass); fix order Title too long (+6), Description generic (+8), City (+6), Short page (+7), Google Business Profile (+2), No trust signals (+2), Subheadings; tier groups Fix first 4 (Short page, City, Description generic, Sitemap), Fix soon 7 (Title too long, Title partly, Description short, No trust signals, Images, Few links, GBP), Nice to have 3 (Subheadings, Canonical, Share image), Already good 12.
- Learn levels (jsdom `data-level`): seo-101 4, beginner 6, intermediate 4, professional 5, local 2 = 21.
- Formula strip in collapsible: mirror 1459–1460 (`<details class="score-how">`, "How your score is worked out").
- Phase 2 #10 ("doesn't check" table): gap map A7/B10, buildable queue.
