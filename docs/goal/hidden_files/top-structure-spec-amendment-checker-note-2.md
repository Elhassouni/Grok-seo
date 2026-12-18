# Second Amendment Checker Note — Top Structure Spec (re-amended ~18:47)

**Checker:** Top Structure Second Amendment Checker.
**Date:** 2026-12-17 ~18:52.
**Scope:** ONLY the re-amendment — S6 rewritten as per-card tier tags, S4 example fixed to five levels, S3 fallback list now includes S6, status line updated. The original spec holds a Checker PASS (18:36) and the first amendment's other checks passed; not re-litigated except where the re-amendment touches them.
**Method:** read the re-amended spec, the first amendment checker's note (the defect being fixed) and the comparison; verified every anchor by grep AND by executing the live v82 mirror (`~/workspace/ts-spaces/seo-quick-check/index.html`, 5,974 lines) in jsdom and reading the rendered sample audit (fix cards, rendered tier groups, source check status/weight, learn levels). Reused the first checker's jsdom harness in `/tmp/sqc-check/` (run.js / run2.js / run3.js) and independently cross-checked the tier mapping a second way, from the source `add()` weights in the mirror script.

## VERDICT: PASS

All five checks hold. No defect. Two minor notes flagged below (not failures).

---

## Check 1 — S6 REWRITE (the defect is fixed): PASS

**No block-level tier subhead remains.** Grep of the spec:
- `subheads over` — 0 hits.
- `over the 2 free` — 0 hits.
- `over fixes 3` — 0 hits.
- The only remaining uses of the word "subheads" are historical/explicit refusals, not operative instructions: status line (line 6, records the 18:47 FAIL), S6 heading (line 75, "block subheads refused by the Amendment Checker"), S6 body (line 77, "No block-level subheads: impact rank ≠ tier membership, so a block label would mislabel cards"). No Builder following this spec could build a block subhead from it.

**The derivation rule is stated correctly and matches the mirror's tier code verbatim.** Spec line 78: "fail → Fix first; warn with weight ≥ 6 → Fix soon; warn with weight < 6 → Nice to have." Mirror `tierOf` (lines 5189–5191):
```
if(c.status==="fail")return 0;                  /* Fix first */
if(c.status==="warn")return c.weight>=6?1:2;    /* Fix soon / Nice to have */
return 3;                                       /* Already good */
```
Exact match, including the ≥ 6 boundary. Tier titles are verbatim from `tierDefs` (lines 5199–5202): "Fix first", "Fix soon", "Nice to have", "Already good".

**The sample mapping was verified independently from the rendered sample audit, two ways — not taken on the spec's word:**
- (a) Rendered tier groups (jsdom run3): the detailed-checks table places each fix's check in its tier directly.
- (b) Source status/weight (mirror `add()` calls) run through the rule:

| Fix | Check | Status / weight (source) | Rule result | Spec says | Match? |
|---|---|---|---|---|---|
| 1 | Title too long (62 chars) | warn / 8 (line 3630) | Fix soon | Fix soon | Yes |
| 2 | Description sounds generic | fail / 9 (line 3642) | Fix first | Fix first | Yes |
| 3 | City not mentioned on the page | fail / 10 (line 3680) | Fix first | Fix first | Yes |
| 4 | Short page (133 words) | fail / 11 (line 3656) | Fix first | Fix first | Yes |
| 5 | Google Business Profile | warn / 9 (line 3683) | Fix soon | Fix soon | Yes |
| 6 | No trust signals | warn / 6 (line 3669) | Fix soon (boundary, ≥ 6) | Fix soon | Yes |
| 7 | Subheadings | warn / 5 (line 3650) | Nice to have | Nice to have | Yes |

All 7 tags correct. Note fix 6 sits exactly on the boundary (weight 6, rule ≥ 6 → Fix soon) and the spec's mapping gets it right; the rendered tier group agrees (No trust signals is in "Fix soon").

**No hard-coding:** spec line 78 orders the Builder to wire "each card's tag from its source check's status/weight using that rule — no hard-coded tiers, no new strings." The seven sample tags appear only in the Verification case (line 79) and the Verification list (line 126) as the check case, not as values to paste in.

## Check 2 — S4 FIVE LEVELS: PASS

Spec line 65 example now reads `SEO 101 ×4 · Beginner ×6 · Intermediate ×4 · Professional ×5 · Local ×2` — all five levels, and 4+6+4+5+2 = 21. Verified against the rendered mirror (jsdom run1): `data-level` counts on the 21 `#learn .learn-card` elements are seo-101: 4, beginner: 6, intermediate: 4, professional: 5, local: 2 (total 21); visible tags are SEO 101 ×4, Beginner ×6, Intermediate ×4, Professional ×5, Local business ×2. Every level and every count matches. The "count the tags on the lesson cards in #learn only, NOT a whole-file grep" instruction is retained.

## Check 3 — S3 FALLBACK: PASS

Spec line 135 (Apply rules) now reads: "drop S3 (leave the tools stacked, as now) and ship **S1 + S3b + S4 + S5 + S6** with the drop recorded". S6 is included, exactly as the first checker required.

## Check 4 — STATUS + REST: PASS

- Status line (line 6) accurately records the history: "Spec Checker PASS 18:36. AMENDED 2026-12-17 ~18:45 (Ayoub 18:43); amendment re-check FAILed 18:47 on S6 (block subheads mislabel 4 of 7 fixes — impact rank ≠ tier). RE-AMENDED ~18:47: S6 rewritten as per-card tier tags; S4 example fixed to all five levels; S3 fallback list fixed (+ S6). Second re-check pending. Apply happens in preview ONLY, two Checker sign-offs, NO re-share."
- Legend decision intact (line 16): separate Imran page, same URL, DECIDED — not open; S1 nav/section text unchanged.
- Rules kept, one-link rule, $49 card position, warm look, sample byte-identical — all still present and untouched by the re-amendment.
- Verification list updated for the per-card form (line 126): "S6 tier tags present on all 7 fix cards, one per card, matching the detailed-checks tiers (sample: fix 1 Fix soon, fix 2 Fix first, fix 3 Fix first, fix 4 Fix first, fix 5 Fix soon, fix 6 Fix soon, fix 7 Nice to have)." The "Added" line (line 114) likewise reads "S6 tier tags (one per fix card)".
- Feasibility in one edit still holds: S6 is now one small wiring (tag per card from existing status/weight), no new dependency, no second edit implied.
- Caveat on method: no pre-re-amendment copy of the spec exists to byte-diff against, so "nothing else silently changed" was checked by reading the full spec against the first checker's description of the passing parts (S3, S4 mechanics, S5, design boundary, Legend, apply rules) — all match. No other section shows re-amendment wording.

## Check 5 — NOTHING REMOVED, NOTHING INVENTED: PASS

- The re-amendment deletes no customer-facing content: S6 only adds one tag per fix card; S4 only changes an example string; S3 fallback only adds "+ S6" to a list. The "Must not touch" lines for S6 (fix headlines, points, copy, order, 'free forever' line, tier definitions/rule, detailed-checks rows) are retained.
- No numbers or strings invented: all seven tier tags and all five level counts come from the rendered v82 mirror (tier titles from `tierDefs`, counts from the lesson cards); the spec's "expected split" is explicitly labelled as counted by the Amendment Checker and the Builder is told to re-verify at apply time.

## Minor notes (flagged, not failed)

1. **Comparison file still describes the old S6 (not the spec).** `hidden_files/top-structure-comparison.md` row 4 still says "NEW S6: tier subheads on the two fix blocks … `Fix first` … over the 2 free fixes; `Fix soon` … over fixes 3–7. Honest because the fixes are impact-ordered" — the exact wording the first checker proved false. The spec under check is clean; the comparison was outside this re-amendment's scope, but a Builder reading the comparison could be misled. Recommend the coordinator update comparison row 4 to per-card tier tags before apply. Not a spec defect, not a FAIL.
2. **S4 example abbreviates the fifth level as "Local".** The visible lesson tag on the page is "Local business ×2" (the `data-level` value is `local`). Counts are correct and the Builder is ordered to count the tags, so nothing can go wrong at apply time; the example follows the first checker's own suggested wording ("Local N"). If the coordinator wants the example verbatim, change `Local ×2` to `Local business ×2` in lines 65 and 126. Not a FAIL.
3. **S6 tags carry the tier title only, not the sub.** The first checker's preferred option mentioned "title/sub"; the re-amended spec specifies the title verbatim ("no new strings"). Title-only is fully grounded and the spec is explicit, so this is a design choice, not a defect.

## Defect list (for the coordinator)

None. VERDICT: **PASS** — the re-amendment fixes all three items from the first amendment check (S6 per-card tags, S4 five-level example, S3 fallback + S6) and introduces no new defect. The spec may proceed to apply (preview only, free window, two Checker sign-offs, no re-share) once the coordinator notes the comparison-file staleness in note 1 above.

## Evidence log

- Spec greps: `subheads over` 0; `over the 2 free` 0; `over fixes 3` 0; fallback line 135 "ship S1 + S3b + S4 + S5 + S6"; S4 line 65 "SEO 101 ×4 · Beginner ×6 · Intermediate ×4 · Professional ×5 · Local ×2"; status line 6.
- Mirror tier code: `tierOf` lines 5189–5191; `tierDefs` lines 5199–5202.
- Source weights (mirror `add()` calls): Title too long warn/8 (3630); Description generic fail/9 (3642); City fail/10 (3680); Short page fail/11 (3656); GBP warn/9 (3683); No trust signals warn/6 (3669); Subheadings warn/5 (3650).
- Rendered tier groups (jsdom run3): Fix first = Short page, City, Description generic, Sitemap (4 fail); Fix soon = Title too long, Title partly, Description short, No trust signals, Images, Few links, GBP (7 warn); Nice to have = Subheadings, Canonical, Share image (3 warn); Already good = 12 pass.
- Fix order (jsdom run2): Title too long (+6), Description generic (+8), City (+6), Short page (+7), GBP (+2), No trust signals (+2), Subheadings.
- Learn levels (jsdom run1): data-level seo-101 4, beginner 6, intermediate 4, professional 5, local 2 = 21; visible tags SEO 101 ×4, Beginner ×6, Intermediate ×4, Professional ×5, Local business ×2.
- Sample still 60/100 Grade C, counts "4 to fix · 10 to improve · 12 already good", 26 detail badges (4 fail / 10 warn / 12 pass) — unchanged from the first check.
