# Roadmap Checker Note — SPEC CHECK (not a live-page check)

**Date:** 2026-12-17 ~13:00. **Spec under check:** `hidden_files/roadmap-build-spec.md` (460 lines, written ~12:50).
**Source outline:** `hidden_files/roadmap-outline.md` (371 lines, 114 items).
**Mirror checked:** `~/workspace/ts-spaces/seo-quick-check/index.html` — now **5,433 lines, modified 2026-12-17 12:46:27** (spec grounded it at 5,404 lines / 11:52).
**Verdict: FAIL** — 6 defects, all small and fixable. No artifact edit was made (spec-only, Hour 42 owns the artifact). Re-check the spec after the fixes; no re-check of the live page is needed for this verdict.

## What was verified and PASSED

1. **Anchors (text, not line numbers).** The verbatim `<footer>` line exists in the mirror (now line **2418**, was 2417 in the spec) and is unique (1 hit); the `</style>` anchor is still line **1213**, with the `@media (max-width:620px){ .keywords-block{padding:14px} }` rule directly above it (lines 1210–1212) verbatim. The Learn close `</section>` + `learn-try` CTA sit directly above the footer (lines 2414–2416). All spec line numbers are +1 stale for everything below the share button — expected drift, see observation 1.
2. **Placement decision CORRECT — premise correction verified.** `#audit` starts line 1270; `#orderCard` is inside it at line **1476** (spec said 1475); `#audit` closes line 1494. Page order confirmed: `#audit` → `#how` (1497) → `#research` (1570) → Three-numbers (1617) → `#faq` (1630) → `#reviews` (1665) → `#learn` (1729, closes 2416) → `<footer>` (2418). The $49 card does NOT close the page — five sections follow it — so putting the Roadmap after Learn does not newly bury it, and putting it before `#orderCard` would wedge ~800 lines into the audit flow. The spec's rejection of the before-`#orderCard` option is correct.
3. **Card counts — all match.** Counted the spec §4 inventory by its own numbering: Done 16+26+27 = **69**; Building now 3+5+4 = **12**; Next 3+9+16+3 = **31**; Never **2**; total **114**. The outline's TOTALS table agrees (69/12/31/2 = 114). Outline numbered titles = 114 (plus the 9 "How this website works" steps = 123 bold numbered items in the outline file, consistent).
4. **Titles — 110 of 114 verbatim.** Substring check of every outline card title against the spec text: 110 present character-for-character. The 4 exceptions are defect 3 below.
5. **"How this website works" copy.** 9 steps, 9-row data table, storage (`sqc-history-v1` — confirmed in the mirror at line 2995), 5 NOT-measured items, 8 known limits — all present and matching the outline. Spot-checked 12 facts verbatim against the spec: 8-second / 25-second fetch, 53 + 14 + 18 + 15 = 100, "No checks saved yet for this site", Microlink 25 requests/day, 94px history-label overflow, Google's llms.txt line (full sentence verbatim), 170+ AI-bot list, compromise 12,180 stars / v14.21.0, changedetection ~32,000 stars, serpbear "bus factor one" — all OK. Condensation is faithful; no invented number found.
6. **Sources list.** Competitor pages: 24 bullets in both outline §1 and spec §6a ✓. Docs: 13 bullets in both ✓. The 6 unverified URLs are all marked, none guessed (IMVASA, GTmetrix pricing, PageSpeed Insights, HubSpot AI Search Grader, AI SEO Tracker, uptime-kuma) — but two use variant wording, see defect 2. No copied competitor text found: competitor entries are the outline's own summaries; the Google llms.txt line is a quoted vendor sentence, correctly attributed.
7. **Rules hold.** One-link rule (no new `<input>`/form in the new section; only the existing `#siteUrl` CTA referenced), sample untouched (spec touches nothing in `#audit`), $49 card byte-identical and position unchanged, HELD lines (Hour 29 sequencing, Hour 30 "first check") appear only as board items, playbook named only as a file path in §6d with no contents beyond the outline's one Never-strip line, no new fetch/JS (static HTML + CSS, no lane filter). Mirror sample still intact (Sunrise Bakery 11 hits, Grade C, 53+14+18+15).
8. **CSS.** Reuse claims verified: `--coral/--teal/--plum/--sun` variables at mirror line 468 (not redefined in the dark-mode block, which keeps the warm look in both modes); dotted-paper background at line 487; `.sec-head`, `.learn-kicker` (line 1016), `.pill` + `.pill.pass/.warn/.info` (lines 110–114), `.learn-card` sticker shadows (lines 1018–1020) all exist as cited. No class collision: `.roadmap` / `.rm-*` = 0 hits in the mirror; `.count` is unused as a CSS class (only `.counts` and JS `sitemap.count`). New CSS stays warm/human, no dark futuristic. One dead selector — defect 4.
9. **Apply steps.** Sequenced sanely: precondition 1 (Hour 42 Checker PASS + no build running), precondition 2 (re-ground anchors), Edit 1 HTML then Edit 2 CSS in one free window, split fallback (1a/1b, not by lane), post-edit verification greps. Sane — except the §9 grep in defect 2 will fail as written.

## DEFECTS (fix these, then re-check)

### D1. §3c source counts are wrong: repos "(28)" and internal files "(12)"
- Spec §3c says: GitHub repos actually opened **(28)**; internal files an engineer can open **(12)**.
- Counted: spec §6b lists **34** bullets; outline §2 lists **34** bullets (34 unique github.com URLs). Spec §6d lists **10** bullets; outline §4 lists **10** bullets.
- 28 = 34 − 6 (the maxheadroom/OpenGSO/BrandRadar/IbtiCleanText/adobe/ksanyok group), but that group IS listed in §6b, so §3c contradicts the spec's own §6b. Fix: change §3c to (34) and (12) → (10). (Competitor pages (24) and docs (~13) are correct.)
- Nit, same area: §3c says "~65 sources" while the outline TOTALS says "~60 external sources"; counted external bullets are 24 + 34 + 13 = 71. Align to one number or keep it as "~70".

### D2. Unverified-marker wording is inconsistent — the §9 verification grep would fail
- §8 rule 5, §9 ("`grep -c 'URL not recorded'` = 6") and §10 ("all 6 unverified entries read exactly 'URL not recorded — ask the team'") all demand the exact phrase.
- But §6a writes two variants: GTmetrix "**Pricing URL not recorded — ask the team.**" and HubSpot "**URL and verification date not recorded — ask the team.**"
- On the built page the §9 grep would return **5, not 6** (HubSpot's line does not contain the substring "URL not recorded"; GTmetrix's does contain it, but is not the exact phrase §10 demands).
- Fix: make all 6 entries read exactly "**URL not recorded — ask the team.**" (keep the extra detail — e.g. that it is the pricing URL / verification date — as a separate clause outside the marker, if wanted).

### D3. Four card titles shortened against the verbatim rule
- Spec §4 rule: "copy the outline's bold title as the card title … verbatim." Four Next/queued titles drop their status parenthetical:
  - #6 "Queue #6 — standalone sitemap checker **(spec, Checker PASS on revision)**" → spec lists it without the parenthetical.
  - #7 "Queue #7 — per-page GEO score, formula printed **(spec stage)**" → parenthetical dropped.
  - #8 "Queue #8 — failed-read recovery copy **(spec, Checker PASS)**" → dropped.
  - #9 "Queue #9 — download feedback on phones **(spec, Checker PASS)**" → dropped.
- The parenthetical is the status tag the card is supposed to carry (§3a: "a small status tag naming the version/date where the outline gives one"). Fix: restore the parentheticals in §4 (as titles or as the card's status tag).

### D4. Dead CSS selector: `.roadmap` never applies
- §7 defines `.roadmap{border-top:2px dashed var(--line)}`, but §3a's section tag is `<section id="roadmap" aria-labelledby="roadmap-h">` — no `class="roadmap"`. The rule would never match.
- Fix: change the selector to `#roadmap` or add `class="roadmap"` to the section tag in §3a.

### D5. Card title "$49 Fix-It Report (one quiet card, end of page)" is stale — contradicts the spec's own §1 grounding
- The title is transcribed verbatim from the outline, but §1 proves the card is NOT at the end of the page: it sits inside `#audit` (mirror line 1476) with five sections after it.
- Publishing that title puts a false claim on the page. Fix needs a Coordinator call: reword the card title (e.g. "one quiet card, inside the audit") and note the deviation from verbatim, rather than carrying a claim the spec itself disproves.

### D6. Hour 42 cards will be stale on arrival — the apply window is after Hour 42 PASS
- Spec §4 lists #27 as 'Hour 42 — "Share my score" button **(queued, builds 12:41)**' and Track 1 #17's body says "Hour 42 starts 12:41 and builds the 'Share my score' button".
- The apply window is defined as *after* Hour 42's Checker PASS, so by apply time the button is live, not queued. The board's date note ("dated 17 December 2026, describes live v75") does not cover it — Hour 42 builds on 17 Dec too.
- Fix: add an apply-time rule to §9 — if Hour 42 has passed, move #27 to Done with a "live v76" (or actual version) tag and update #17's body line, or explicitly record that the board is a 17 Dec 12:40 snapshot and the staleness is accepted. Do not publish "queued" for a live feature without that decision.

## Observations (not defects — no fix required)

- **O1. Mirror drift is real and already handled.** The mirror is now 5,433 lines (modified 12:46:27), not the 5,404 / 11:52 the spec grounded against. Cause identified: Hour 42's share button has landed in the mirror — `btnShareScore` at line 1421, `navigator.share` handler at line 5272 (+1 line before `#orderCard`, ~28 JS lines after the footer). All spec line numbers below the button are +1 stale (footer 2418, `#orderCard` 1476, `#learn` 1729, thin-page line 3232); the CSS anchor `</style>` is still line 1213. The spec already says "anchor on the verbatim text, not line numbers" and §9 precondition 2 requires re-grounding — that instruction is correct and sufficient. Note: the mirror landing is NOT Hour 42 Checker PASS; the board still shows Hour 42 IN PROGRESS, so the apply hour must still wait for the posted PASS.
- **O2. Spec-authored framing copy.** The §3a kicker ("for the engineers — everything we are doing, in one place") and intro lines are Builder-written, not outline copy. Harmless framing, no facts asserted — accepted.
- **O3. Minor descriptive nits.** §7 calls `.pill.info` "teal-soft"; the mirror defines it as `background:var(--accent-soft)` (peachy), not teal — reuse is correct, description is slightly off. The dotted-paper gradient is at mirror line 487, not 486 as cited (pre-Hour-42 drift). Neither affects the build.
- **O4. Ayoub's 12:48 order (MEMORY.md update during this check):** double the effort/agents — Phase 2 now runs three teams and requires **TWO independent Checker sign-offs per applied build**; single-writer lock unchanged. The roadmap apply hour should plan for two Checker sign-offs, not one. The §10 checklist is written for a single Checker — the Coordinator should confirm whether the two-sign-off rule applies to this build too.

## Checker sign-off
**Checker sign-off: FAIL — spec needs the 6 defects above fixed (D1 counts, D2 marker wording/grep, D3 four titles, D4 dead selector, D5 stale "$49 end of page" title, D6 Hour 42 staleness rule). Everything else verified as listed: anchors verbatim, placement correct, counts 69/12/31/2 = 114, 110/114 titles verbatim, How-it-works and sources faithful, rules held, CSS reuse clean, apply steps sane. No artifact edit made; Hour 42 lock respected.**
