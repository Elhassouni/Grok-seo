# Top Competitor Structure Spec — SEO Quick Check

**Coordinator:** Top Competitor Structure Coordinator (dispatched 2026-12-17 18:29, Ayoub's order: "The page is very long. Go to the top-notch competitors, the best ones, analyze how their websites work, and structure our website exactly like theirs, so we are the best competitor out there.")
**Date:** 2026-12-17. Live version at spec time: v82 (preview AND public link — public link verified by Ayoub's phone screenshots 18:26).
**Research:** `hidden_files/top-structure-research.md` (fetched live 2026-12-17 ~18:29–18:31; six competitors: Ahrefs, SEOmator, IMVASA, PageSpeed Insights, GTmetrix, Seobility). **Gap map:** `hidden_files/competitor-match-gap-map.md` (38 rows, verified 2026-12-17).
**Status:** SPEC ONLY — no artifact edit made. Spec Checker PASS 18:36. AMENDED 2026-12-17 ~18:45 (Ayoub 18:43); amendment re-check FAILed 18:47 on S6 (block subheads mislabel 4 of 7 fixes — impact rank ≠ tier). RE-AMENDED ~18:47: S6 rewritten as per-card tier tags; S4 example fixed to all five levels; S3 fallback list fixed (+ S6). Second re-check pending. Apply happens in preview ONLY, two Checker sign-offs, NO re-share.

## Rules kept (never broken by this restructure)

- One-link only: the customer gives only their website link — no keywords, description, location, interest or signup, ever.
- Inspiration only — never copy a competitor's text, design, branding, numbers, testimonials or pricing. "Exactly like theirs" means their proven STRUCTURE (section order, what folds, what stays visible), not their words.
- $49 Fix-It Report stays ONE quiet card at the end of the audit section, wording and position unchanged (Ayoub's 01:49 pick).
- Warm human vibrant look (dotted paper, coral/marigold/teal/plum) — never dark futuristic 3D.
- Sample audit (Sunrise Bakery 60/100 Grade C, 26 checks, 53/14/18/15 = 100) stays byte-identical.
- **Design boundary (Ayoub, 18:43, confirmed):** NOT their wording, NOT their design — design INSPIRED by them (layout, rhythm, hierarchy); warm human look stays, never dark futuristic 3D, never generic AI-made.
- **Legend decision (Ayoub, 18:30, DECIDED — not open):** the `Legend` nav item links to a SEPARATE page — https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo (the Imran artifact, being rebuilt in parallel by another agent as Miro flow diagrams; same URL, content will change) — NOT to a section on this page. The inline Imran review section leaves seo-quick-check entirely.

## Baseline (v82, from the research — Builder re-grounds at apply time)

- Live mirror `~/workspace/ts-spaces/seo-quick-check/index.html`: **5,974 lines, 459,087 bytes, 111,237 visible characters**. Our page carries more visible text than all six competitors' fetched pages combined (~1,950 lines).
- Section order: sticky nav (Audit · How · Research · Questions · Reviews · Legend · "Check my site — free") → hero → #audit (score, areas, formula strip in a collapsible, honesty lines, What happens next, check these three first, Good to know, Your first visitors, 2 free fixes, Hand it to whoever fixes it, fixes 3–7, 7-day plan, dashboard, detailed checks, copy-paste improvements, $49 card ~line 1634) → #how → #research → Three numbers → #faq → #reviews → #learn (21 lessons, 689 lines, 92,348 visible chars = 83% of all visible text, each lesson a collapsed card) → #imran-review (384 lines, 4,072 chars = 3.7%, 114 tiles) → footer.
- 37 `<details>` elements already exist (formula strip, Good to know rows, detailed checks, FAQ, all 21 lessons). The page still feels long because the audit section is one continuous scroll (score → fixes → plan → dashboard → drafter → tester → AI checker → keywords) with no tabs and no second view, and Learn ships 92,348 characters even though folded.
- Nav on Ayoub's phone (screenshots 18:26) shows all six items — the research's note that mobile CSS hides middle links is superseded by his screenshots. Nav stays as-is except the Legend href (S1).

## The 5 patterns adopted (each change below cites its pattern)

1. **Tool first, no preamble** (SEOmator, IMVASA, PSI, GTmetrix, Seobility) — already ours; hero unchanged.
2. **Results are a separate view, or the landing page stays short** (PSI one-screen landing + separate report view; GTmetrix short homepage + tabbed report; Ahrefs short landing + in-app report) — our static cousin: the audit results get a summary-first tabbed layout (S3) and the course folds to one row (S4). We cannot build a separate app view on a static page; tabs + folds are the honest version.
3. **Summary first, detail behind a tap** (GTmetrix tabs: Summary / Performance / Structure / Waterfall / Video / History; PSI: field verdict → four category scores → expandable groups; IMVASA: score + per-area scores, then failed checks first) — S3.
4. **The score is explained on the page, not just shown** (SEOmator prints its weights table; IMVASA prints score bands + caps + pass/warning/fail rule; Seobility prints its three bands) — S3b: our 53/14/18/15 strip comes out of the collapsible into the open.
5. **The page teaches the report's shape before you run it** (Seobility's five sections ARE its five sub-scores; IMVASA's "What is inside your report" lists the six report parts; SEOmator's "What does the audit check" lists the eight parts) — S5: a short "what your audit shows" strip under the hero.

## The changes

### S1. Legend → separate page (DECIDED 18:30) + remove the inline board

- **Nav:** change the Legend link from `href="#imran-review"` to `href="https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo"` (same tab — no `target="_blank"`). Anchor: the nav link line reading `<a class="link" href="#imran-review">Legend</a>` (re-ground verbatim at apply time; it sits after the Reviews link in `<nav class="nav">`).
- **Section:** delete the entire `<section id="imran-review" aria-labelledby="imran-review-h">` … `</section>` block (research: mirror lines 2576–2959, 384 lines) plus the single blank line around it, so the page order becomes … Learn `</section>`, footer — exactly as before the board was added.
- **CSS/JS:** delete all `im-` prefixed CSS rules and the `IM_LANES` / `IM_QUEUE` board arrays and their render code. After deletion, grep must return 0 hits for `imran-review`, `im-` (as a class/id prefix — the pre-existing `form-intro` / `form-error` strings contain `rm-`, not `im-`; the Builder greps for `id="imran-review"`, `im-` class prefixes and `IM_` identifiers), and `describes live v`.
- **Effect:** −384 lines, −4,072 visible characters. The board lives on the Imran page now; nothing customer-facing is deleted by this change (the board was never customer content — it was the project board).
- **Must not touch:** any other nav link, the footer line, #learn, the $49 card, the sample audit, one-link rule.

### S2. (covered by S1 — no separate change)

### S3. Audit section: tab the dashboard tools (pattern 3 — GTmetrix tabs, PSI expandables)

- **What:** the six dashboard tool blocks — Google preview, title/description drafter, robots.txt tester, AI checker ("Does AI name me?"), first keywords, score over time — currently stack vertically inside the dashboard. Wrap each block in a tab panel and add one tab bar above them: tabs labelled `Preview` · `Titles` · `Robots` · `AI check` · `Keywords` · `History` (short labels only; the blocks' own headings stay byte-identical inside the panels).
- **Behaviour:** one panel visible at a time; default tab = Preview (first tab). Switching a tab sets `hidden` on the other panels and removes it from the chosen one — the same `hidden`-attribute mechanism the page already uses elsewhere. No tool's own JavaScript is touched except the addition of one small tab-switching function (button click → set active tab + panel visibility). No tool is reworded, rescored or reordered.
- **Summary line above the tabs (design inspiration — GTmetrix summary strip):** directly above the tab bar, one line carrying the verdict from the existing rendered values — score, grade and counts (sample: `60/100 · Grade C · 4 to fix · 10 to improve · 12 already good`). The Builder takes the values from the page's own rendered strings at apply time (no new numbers, no invented text); the line updates with the audit like the existing counts do. The verdict stays visible above the detail even after the visitor taps into a tab.
- **Anchors:** Builder re-grounds the six tool blocks from the live mirror at apply time (their existing headings: Google preview, title/description drafter, robots.txt tester, AI checker, first keywords, score over time) and records the exact anchors in its build note. Do NOT invent element ids — reuse the blocks' existing ids/classes.
- **Risk (flagged, not hidden):** a tool that measures its container at load (offsetWidth / chart sizing) can mis-render if its panel starts hidden. The history chart is SVG with a viewBox (sized by viewBox, not by measured width) and the other five tools are text/DOM — expected safe. **If the Builder finds a tool that breaks when its panel starts hidden, it keeps that tool OUT of the tabs (left stacked, as now) and records it in the build note — never ship a broken tool.** The Checker opens every tab and verifies each tool renders (see Verification).
- **Effect:** the dashboard stops being six stacked blocks of scroll and becomes one tab row; the audit section's continuous scroll is broken into summary + tabs, like GTmetrix's report.
- **Must not touch:** the score dial, area bars, honesty lines, fixes, 7-day plan, detailed checks, $49 card, one-link rule, any tool's wording or wiring, the history data (`sqc-history-v1`).

### S3b. Score formula strip comes out of the collapsible into the open (pattern 4)

- **What:** the "How your score is worked out" strip (53/14/18/15 = 100) currently sits inside a collapsible `<details>`. Render it open by default (add the `open` attribute to that `<details>`, or unwrap it — Builder's call, whichever is the smaller diff). Content byte-identical; the strip's wording, numbers and position under the score do not change.
- **Effect:** the score is explained in the open, like SEOmator's printed weights and IMVASA's printed bands. One fewer tap between the visitor and understanding the number.
- **Must not touch:** the weights (53/14/18/15), the score, the sample.

### S4. Learn SEO folds as ONE section (the headline length fix)

- **What:** wrap the whole `#learn` section in a single collapsed container — one summary row reading `Learn SEO — free · 21 short lessons` (the existing section heading text, kept verbatim) that expands on tap to show the 21 lesson cards exactly as they are now (each lesson remains its own collapsed card; lesson order, titles, summaries, bodies and Further-reading lines byte-identical).
- **Mechanics:** Builder's call — either wrap the section content in one outer `<details>` (summary = the existing section header) or hide the lesson list behind one toggle button using the page's existing `hidden` mechanism. Whichever is the smaller diff and keeps the existing per-lesson `<details>` working. The section must be closed by default on load (a first-time visitor sees one row, not 21 rows).
- **Contents preview (design inspiration — IMVASA/SEOmator):** the folded row also shows the level split counted from the 21 lesson cards in `#learn` only — e.g. `SEO 101 ×4 · Beginner ×6 · Intermediate ×4 · Professional ×5 · Local ×2` (expected split, counted by the Amendment Checker from the rendered v82 mirror — 4+6+4+5+2 = 21; the Builder verifies the count on the lesson cards in #learn at apply time and uses the counted values if they differ). The Builder counts the level tags on the lesson cards themselves (NOT a whole-file grep — the same words appear elsewhere in the file, including the Imran board arrays); no numbers are invented. The row reads: existing heading verbatim + `· 21 short lessons` (new copy, flagged by the Spec Checker) + the counted split.
- **Effect:** Learn goes from 689 lines of scroll (21 rows even when folded) to ONE row until opened. Nothing is deleted — all 21 lessons stay on the page, one tap away, exactly as competitors keep long guides on the page (SEOmator's 10-chapter guide sits below the tool with a table of contents; ours folds instead, which is shorter).
- **Must not touch:** any lesson's content, order, or level tags; the nav (no new nav item); the footer.

### S5. "What your audit shows" strip under the hero (pattern 5)

- **What:** one compact strip directly under the hero's 3-step strip, four plain chips in order: `Your score /100` · `Your 7 fixes` · `Your 7-day plan` · `Your free report`. No new claims, no numbers beyond the ones already on the page, no link. It teaches the report's shape before the visitor runs anything — the same job as Seobility's five sections and IMVASA's "What is inside your report".
- **Anchors:** insert directly after the 3-step strip in the hero (research: hero lines 1389–1426; Builder re-grounds the strip's exact closing line verbatim).
- **Must not touch:** the hero headline, subline, input, buttons, sample teaser.

### S6. Tier tag on each fix card (design inspiration — IMVASA 3 tiers) — REWRITTEN 18:47, block subheads refused by the Amendment Checker

- **What (rewritten):** each of the 7 fix cards gets a small tier tag (pill) carrying its OWN tier from the detailed-checks table — `Fix first`, `Fix soon` or `Nice to have`, title verbatim from the page's tier strings. No block-level subheads: impact rank ≠ tier membership, so a block label would mislabel cards (Amendment Checker, jsdom render of v82: fix 1 'Title too long' is Fix soon, fixes 3–4 'City not mentioned' / 'Short page' are Fix first, fix 7 'Subheadings' is Nice to have — 4 of 7 would have been mislabelled by block subheads).
- **How the tier is derived:** the same rule the detailed-checks table already uses (script: fail → Fix first; warn with weight ≥ 6 → Fix soon; warn with weight < 6 → Nice to have). The Builder wires each card's tag from its source check's status/weight using that rule — no hard-coded tiers, no new strings. The tag sits on the card (placement: Builder's call, next to the card's headline or points line, smallest diff).
- **Verification case (sample, rendered v82, counted by the Amendment Checker):** fix 1 Fix soon, fix 2 Fix first, fix 3 Fix first, fix 4 Fix first, fix 5 Fix soon, fix 6 Fix soon, fix 7 Nice to have. The apply Checkers verify these seven tags on the sample.
- **Why:** IMVASA presents fixes in three time tiers (today / this week / when you can); our tiers exist only as row labels in the detailed checks — the fix cards themselves carry no tier. Per-card tags make the tier visible on the cards themselves, honestly.
- **Must not touch:** the fix cards' headlines, points, copy, order, or the 'free forever' line; the tier definitions and rule in the script; the detailed-checks rows.

## Target section order (after the restructure)

1. Sticky nav (Audit · How · Research · Questions · Reviews · Legend → Imran page URL · "Check my site — free") — unchanged except Legend href.
2. Hero (unchanged) + S5 four-chip strip.
3. #audit: score dial + area bars + formula strip OPEN (S3b) + honesty lines + What happens next + check these three first + Good to know + Your first visitors + 2 free fixes + Hand it to whoever fixes it + 7 fixes + 7-day plan + dashboard TABBED (S3) + detailed checks + copy-paste improvements + $49 card (unchanged position/wording).
4. #how, #research, Three numbers, #faq, #reviews — unchanged.
5. #learn — folded to one row (S4), lessons unchanged inside.
6. Footer — unchanged.
7. #imran-review — GONE (S1).

## Length: before vs after (honest — folding is not deleting)

- **Before (v82):** 5,974 lines, 111,237 visible characters shipped. Learn 92,348 chars (83%), Imran board 4,072 chars (3.7%), audit section 7,844 chars (7.1%).
- **After (file):** ~5,590 lines (Imran section out; S3 tabs + S4 wrapper + S5 strip add a few lines back), ~107,000 visible characters shipped. The file barely shrinks — folding hides text, it does not delete it. **Say this plainly to Ayoub: the page still ships ~107k characters; what changes is how much of it you must scroll through.**
- **After (what a visitor scrolls):** Learn = 1 row until opened (was 21 rows); dashboard tools = 1 tab row (was 6 stacked blocks); Imran board = 0 rows on this page (was 11 frames). The first screenfuls are now: hero → score → fixes → plan → tabs → $49 card → How → Research → Three numbers → FAQ → Reviews → Learn (1 row) → footer.
- **Measurement for the apply Checkers:** record document scroll height at 390px and desktop with all folds closed (Learn closed, first tab active) on the new build, and the number of screenfuls at 390px; compare against the research baseline (5,974 lines / 111,237 chars shipped, 21 Learn rows + 6 stacked tool blocks + 11 board frames). The win is measured in scroll, not bytes.

## Design inspiration (Ayoub 18:43 — inspired, never copied)

**Boundary (Ayoub, 18:43, confirmed):** NOT their wording, NOT their design — but the design should be INSPIRED by them, since they have the best designs. Layout, rhythm and hierarchy are borrowed; palette, voice and branding stay ours (warm human: dotted paper, coral/marigold/teal/plum; never dark futuristic 3D, never generic AI-made).

- **Summary always above detail (GTmetrix/PSI):** the verdict rides above the tabs (S3 summary line) and the formula sits open under the score (S3b) — a visitor never loses the number while reading detail.
- **One idea per block (Ahrefs):** each audit block keeps one job and one header; the Builder applies consistent spacing/rhythm only where a block boundary is already being touched (S3 tabs, S4 fold, S5 strip) — no separate redesign pass, no new sections.
- **Contents before long content (IMVASA/SEOmator):** the Learn fold previews what is inside (S4 level split); the hero strip previews the report (S5).
- **Comparison verdict:** every section where ours was worse now has a change (see `hidden_files/top-structure-comparison.md`): Results→S3, Fixes→S6, Dashboard→S3, Learn→S4, Length→S1+S3+S4, Score explanation→S3b, Report-shape teaching→S5. Hero, Input, $49 card were equal or better — unchanged. Trust/comparison is already queued as Phase 2 #10 ('doesn't check' table) — not duplicated here.

## What moves, what folds, what is cut

- **Moves:** nothing, except the Legend link target (nav href → Imran page URL) and the formula strip out of its collapsible (S3b). The $49 card does not move.
- **Folds:** Learn section → one row (S4); dashboard tools → six tabs (S3).
- **Cut:** #imran-review section + im- CSS/JS only (S1) — the board now lives on its own page; no customer-facing content is deleted. **Nothing else is deleted:** all 21 lessons, all 6 dashboard tools, all 7 fixes, the 7-day plan, detailed checks, FAQ, Reviews, How, Research, Three numbers, the $49 card and the footer stay on the page.
- **Added:** S3 summary line, S4 level split, S5 strip, S6 tier tags (one per fix card) — all using the page's own words/values, no new claims.

## Verification (apply Checkers — two independent sign-offs, doubling order)

Desktop + 390px mobile, 0px overflow, no console errors, and:
- Legend nav item present, href = the Imran page URL exactly, same tab (no `target="_blank"`); clicking it leaves this page for the Imran page (anchor target verified in source; live click-through is a browser job, not an inspection job).
- Zero hits for `id="imran-review"`, `im-` class prefixes, `IM_` identifiers, `describes live v` in the new build (grep the built file).
- Sample intact (Sunrise Bakery 60/100 Grade C, 26 checks, +6/+8, 60 → about 74); exactly one audit input (`#siteUrl`); $49 card wording and position unchanged.
- Formula strip visible without a tap; its numbers byte-identical (53/14/18/15 = 100).
- Learn section closed by default (one row visible); opening it shows all 21 lessons in order, byte-identical content; each lesson still opens individually.
- All six dashboard tabs render their tool when tapped (Preview / Titles / Robots / AI check / Keywords / History); default tab = Preview; drafter copy buttons and robots tester still work (render + click where the inspection route allows; record honestly what could not be clicked).
- S5 strip present under the hero with the four chips, no new claims.
- S3 summary line present above the tab bar with the sample's values (60/100 · Grade C · 4/10/12); S4 folded row shows the counted level split (Builder's count recorded in the build note — expected SEO 101×4 · Beginner×6 · Intermediate×4 · Professional×5 · Local×2); S6 tier tags present on all 7 fix cards, one per card, matching the detailed-checks tiers (sample: fix 1 Fix soon, fix 2 Fix first, fix 3 Fix first, fix 4 Fix first, fix 5 Fix soon, fix 6 Fix soon, fix 7 Nice to have).
- Scroll-height measurement recorded (390px + desktop, folds closed) vs the research baseline.
- No customer content lost: How, Research, Three numbers, FAQ, Reviews, footer all present and unchanged.

## Apply rules

- **Lock:** check `hidden_files/team-board.md` FIRST and announce on the board. Apply only in a free window — Hour 48 owns the artifact from 18:41 (applies Hour 43's line); Team A #2 JSON-LD is also queued. Do NOT edit over another build. Single-writer rule is absolute.
- **Re-grounding:** re-ground every anchor from the live mirror at apply time (verbatim text, never stale line numbers). The research's line numbers are v82; the build will have moved.
- **Preview only:** do NOT re-share the public link. Public link stays on v82 until Ayoub says so.
- **If a Checker fails it:** fix once or report it — never ship an unchecked build. If the tab change (S3) breaks a tool and cannot be fixed in one attempt, drop S3 (leave the tools stacked, as now) and ship S1 + S3b + S4 + S5 + S6 with the drop recorded — do not hold the whole restructure for one risky change.
