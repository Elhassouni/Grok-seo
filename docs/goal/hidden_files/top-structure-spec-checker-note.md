# Top Structure Spec — Checker Note

**Checker:** Top Structure Spec Checker (review only — no artifact edit, no spec edit).
**Date:** 2026-12-17, ~18:36 UTC.
**Spec reviewed:** `hidden_files/top-structure-spec.md` (v82 baseline).
**Grounded against:** `hidden_files/top-structure-research.md` (six competitors fetched live 2026-12-17) and `hidden_files/competitor-match-gap-map.md` (38 rows; rules: one-link only, $49 quiet card, inspiration only).
**Mirror cross-check:** `~/workspace/ts-spaces/seo-quick-check/index.html` grepped directly (5,974 lines confirmed).

## VERDICT: PASS

All seven checks hold. Four minor notes below are flagged, not failed — none blocks the build, but the Builder should carry notes (a) and (b) into the apply.

---

## 1. GROUNDING — PASS

Every change cites a real competitor pattern from the research, verified section by section:

| Change | Pattern cited | Competitor + research section |
|---|---|---|
| S1 Legend → separate page | Ayoub's 18:30 decision (not a competitor pattern; correctly presented as a decision, not a steal) | Research decision log (top) + §7; URL matches verbatim |
| S3 Audit tabs | Summary first, detail behind a tap; tabbed report | GTmetrix tabs Summary / Performance / Structure / Waterfall / Video / History — research §5; PSI field verdict → four category scores → expandable groups — research §4 |
| S3b Formula strip open | Score explained on the page | SEOmator published weights table — research §2; IMVASA score bands + caps + pass/warning/fail rule — research §3; Seobility three bands — research §6 |
| S4 Learn folds to one row | Tool first / long teaching content delimited below the tool; summary first | SEOmator 10-chapter guide below the tool with "On this page" TOC — research §2. The spec is honest that ours folds instead of using a TOC ("which is shorter") — the fold is our variant of the pattern, not a copied mechanism |
| S5 "What your audit shows" strip | Page teaches the report's shape before you run it | Seobility's five sections ARE its five sub-scores — research §6; IMVASA "What is inside your report" six parts — research §3; SEOmator "What does the audit check" eight parts — research §2 |

No research claim is misstated. Spot-checked figures: 37 `<details>` (mirror: 37), hero lines 1389–1426 (mirror: hero opens 1389), $49 card ~line 1634 (mirror: `<h3>Get the full report — $49</h3>` at 1634), Learn 689 lines / 92,348 chars / 83% (research §7 table), Imran 384 lines / 4,072 chars / 3.7% (research §7), audit section 7,844 chars / 7.1% (research §7 table), 11 frames / 114 tiles (research §7; mirror: 11 `im-frame` sections, lines 2590–2831).

Minor note (not a fail): S3's GTmetrix-tab and PSI-expandable grounding is guide-sourced, not fetch-sourced — research §9 says so explicitly (tabs from third-party guides; PSI expandables unverified from the fetch). The spec cites the patterns accurately and never claims a live run was observed. Acceptable.

Minor note (not a fail): the spec's line "Nav on Ayoub's phone (screenshots 18:26) shows all six items — the research's note that mobile CSS hides middle links is superseded" corrects research §7 from MEMORY (Ayoub's verified phone screenshots), not from the research file itself. The correction is sourced, just not sourced in the research file. Fine.

## 2. LEGEND DECISION — PASS

The spec states the 18:30 decision exactly: Legend nav links to the separate Imran page URL `https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo`, same tab (explicitly no `target="_blank"`), and the inline `#imran-review` section plus all `im-` CSS/JS is removed entirely. URL matches the research decision log character for character. No "fold/behind one tap" option for the board survives anywhere in the spec — S1 is delete-only, and the target order lists `#imran-review — GONE (S1)`. The zero-hit grep check (`id="imran-review"`, `im-` class prefixes, `IM_` identifiers, `describes live v`) is specified in both S1 and Verification.

## 3. NO CUSTOMER CONTENT DELETED — PASS

Confirmed against the spec's "What moves, what folds, what is cut" section and Verification list: all 21 lessons, all 6 dashboard tools, all 7 fixes, 7-day plan, detailed checks, FAQ, Reviews, How, Research, Three numbers, $49 card and footer all stay. The only removal is the Imran board, which was project content, never customer content. S3 tabs (not deletes) the tools; S4 folds (not deletes) Learn; S3b opens a collapsible; S5 adds a strip. Nothing else is cut.

## 4. HONEST LENGTH CLAIMS — PASS

- Before: 5,974 lines / 111,237 visible chars — matches research §7 exactly (mirror: 5,974 lines confirmed by `wc -l`).
- Imran removal: −384 lines, −4,072 chars — arithmetic: 5,974 − 384 = 5,590; 111,237 − 4,072 = 107,165 ≈ ~107,000. Both match the spec's after-figures.
- Learn 92,348 chars = 83% of visible text; Imran 4,072 = 3.7%; audit 7,844 = 7.1% — all match research §7.
- The spec says plainly, twice, that folding hides text rather than deleting it, that the file still ships ~107k characters, and that the win is scroll length, not bytes. No inflated or unbacked length claim found.

Minor note (not a fail): "After (file): ~5,590 lines (Imran section out; S3 tabs + S4 wrapper + S5 strip add a few lines back)" — 5,590 is the figure *before* the additions; with a few lines added back the honest figure is ~5,600. Trivial (single-digit lines), and the spec's own parenthetical acknowledges the additions.

## 5. ANCHORS — PASS

All anchors verified verbatim in the live mirror; the spec instructs the Builder to re-ground at apply time rather than trusting v82 line numbers (Apply rules + S1/S3/S5 anchors). Verified:

- Nav: `<a class="link" href="#imran-review">Legend</a>` — mirror line 1380, verbatim.
- Section: `<section id="imran-review" aria-labelledby="imran-review-h">` — mirror line 2576, verbatim.
- `IM_LANES` (mirror line 2849) and `IM_QUEUE` (mirror line 2931) — real identifiers, not invented.
- `describes live v` — mirror line 2579 ("describes live v82 · public link v82").
- Score strip: "How your score is worked out" inside a `<details>` — mirror line 1460.
- Learn heading: "Learn SEO — free" — mirror line 1890.
- $49 card at line 1634; hero lines 1389–1426; 37 `<details>`.
- No invented element ids/classes: S3 explicitly forbids inventing tab panel ids ("reuse the blocks' existing ids/classes"); S4/S5 give the Builder a choice of mechanism with the smaller diff.

Minor note (a) — flagged, not failed: S4's summary row reads `Learn SEO — free · 21 short lessons`, described as "(the existing section heading text, kept verbatim)". Only "Learn SEO — free" is the existing heading (mirror line 1890); "· 21 short lessons" is new label copy. The Builder should treat the suffix as new copy, not as verbatim heading text. One-word fix in the spec would be to drop "kept verbatim" for the full string or mark the suffix as added.

Minor note (b) — flagged, not failed: S1 says "delete the entire `<section id="imran-review"...>` … `</section>` block (research: mirror lines 2576–2959, 384 lines)". The outer `</section>` is actually at mirror line 2846 (2845 closes the last frame, 2846 closes the section); lines 2848–2958 are the trailing `<script>` render block (`IM_LANES`/`IM_QUEUE`), and 2959 is blank. The 2576–2959 range is the research's block range (section + script), and the spec's separate CSS/JS bullet explicitly deletes the `IM_LANES`/`IM_QUEUE` arrays and render code, with the zero-hit grep as the backstop — so the full deletion is specified and verifiable. But a Builder reading only the section bullet could stop at `</section>` (2846) and leave the script. Recommend the spec clarify: "section 2576–2846 plus render script 2848–2958".

## 6. FEASIBILITY IN ONE EDIT — PASS

Each change is a single, bounded edit: S1 two blocks (nav href + section/script deletion, grep-verified); S3 one tab wrapper + one small switching function, with the risk explicitly flagged (a tool measuring its container at load can mis-render if its panel starts hidden) and a drop-S3 fallback specified (keep the tool stacked, record it, ship the rest); S4 one wrapper/toggle; S3b one attribute (`open`) or an unwrap, Builder's call; S5 one strip inserted after the hero's 3-step strip. Nothing silently depends on another team's work: the Apply rules name the lock explicitly (check `team-board.md` first; Hour 48 owns the artifact from 18:41; Team A #2 JSON-LD queued; single-writer rule absolute) — that is sequencing, not a dependency of the changes themselves.

## 7. RULES KEPT — PASS

- One-link only: stated in Rules and in the must-not-touch lists of S1/S3; no new input, keyword, location or signup field is added anywhere.
- $49 card: wording and position unchanged (S1/S3 must-not-touch; target order keeps it at the end of #audit; Verification checks wording and position).
- Warm look: no design change proposed; all changes are structural (tabs, folds, one strip, one href).
- Sample byte-identical: Sunrise Bakery 60/100 Grade C, 26 checks, 53/14/18/15 = 100, +6/+8, 60 → about 74 — stated in Rules and re-checked in Verification.
- No copied competitor text/design/numbers: S5's four chips (`Your score /100` · `Your 7 fixes` · `Your 7-day plan` · `Your free report`) use only numbers already on our page; tab labels are generic short labels; the spec's Rules state inspiration-only explicitly.

---

## Defect list

None. No FAIL defect.

## Minor notes for the Builder (flagged, not failed)

1. (a) S4 label: only "Learn SEO — free" is verbatim heading text; "· 21 short lessons" is new copy. Treat the suffix as added, not verbatim.
2. (b) S1 deletion range: outer `</section>` is at mirror line 2846; the render script runs 2848–2958 and is deleted under the JS bullet. Delete section + script, not just to `</section>`.
3. (c) After-length "~5,590 lines" is the pre-addition figure; with S3/S4/S5 additions the file will be ~5,600 lines. Immaterial.
4. (d) S3's GTmetrix/PSI grounding is guide-sourced per research §9, cited accurately; no live-run claim is made.

## Inspection id

No inspection id was issued by this review (review-only note; no artifact touched, no inspection tool used). Note file: `hidden_files/top-structure-spec-checker-note.md`.
