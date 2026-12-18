# Spec — Match #11: Printable 26-check checklist (tickable, saved in browser)

**Queue item:** gap-map §3 #11 ("Printable 26-check checklist (browser-saved ticks)"), map row B11.
**Artifact:** `seo-quick-check` (live v76 at spec time; mirror `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,433 lines, modified 2026-12-17 12:46).
**Status:** SPEC-ONLY. Do NOT edit the artifact. The artifact is locked — Hour 42 Checker sign-off not yet posted. Apply in a free window, in queue order, after Team A's #2 is dual-signed or when Team A announces nothing.
**Size:** SMALL–MEDIUM. List render from the audit's own checks + tick storage + print style. No new fetch, no new input that asks the customer for anything, no score change.

---

## 1. WHAT + exact copy

A printable list of the checks the audit actually ran — tickable, with progress saved in the browser — so the owner can print it, work through it away from the screen, and tick each check off as it is fixed. It is the audit's own checklist, not a generic SEO list: it lists exactly the checks on screen, in the same words, with the same result each one got.

**The count is honest and dynamic — read this first:**
- The gap map calls it "our own 26 checks" because the sample audit renders 26 checks (fold count "4 to fix · 10 to improve · 12 already good", 4+10+12 = 26, Hour 38). But the number is NOT fixed: `analyze()` builds the `checks` array (line 3004) per site — conditional rows appear only when they apply (e.g. "Underscores in the address" and "Very long page address", lines 3075–3076, are added only when the problem exists; the three local rows, lines 3137–3141, only when the site is local). A non-local site runs fewer checks; a local site runs more.
- **The checklist heading therefore uses the real count from the audit on screen — never a hardcoded "26".** The heading reads `Your [N] checks — print it and work through it`, where N is `checks.length` for the audit on screen. The name "26-check checklist" is the queue name (the sample's count); the built heading never hardcodes it.
- **Never 160.** IMVASA's checklist has 160 checks (gap-map B11). Ours lists only the checks this audit ran. Do not pad the list to look bigger, do not borrow checks from anywhere else.

**Copy — our own plain-English words, no copied competitor text:**

- Checklist heading: `Your [N] checks — print it and work through it` (N = real count, see above)
- Checklist intro (verbatim): `Tick a check off when you've fixed it. Your ticks are saved on this device only — the same as your score history. They never change your score.`
- Print button: `Print my checklist`
- Per-row text: the check's own plain label (`plainLabel(c)`, line 3509) + its result in plain words: `Already good` (pass) / `To improve` (warn) / `To fix` (fail) / `Not checked` (notchecked) — followed, where the check has one, by its one-line fix (`c.fix`, same text as the check row shows).
- Empty state (no audit on screen — verbatim): `Run an audit first — your checklist is the checks from your audit.`
- Saved line (verbatim, shown once under the list): `Saved on this device only. Clear your browser data and the ticks go with it.`

**Copy rules:**
- Row labels are the audit's own labels (`plainLabel`), never reworded for the checklist. The checklist and the audit on screen must agree word for word.
- Tick state is per check, per site: the same label on a different site is a different tick (see §3).
- No competitor names, no copied IMVASA wording. No "160 checks", no invented checks, no check the audit did not run.
- No account, no email, no signup — the ticks live in the browser, like the history (`HISTORY_KEY "sqc-history-v1"`, line 2995).

---

## 2. PLACEMENT (grounded anchors, live v76)

The checklist lives **inside the "Detailed checks" fold, directly after the check groups** — it IS the detailed checks, in printable form. It exists only after an audit has run, because it lists that audit's checks.

**Exact anchors (verified by grep in the live v76 mirror):**

- The fold opens at line 1460: `<details class="fold-block" id="checksFold">`, summary line 1461 (`<span>Detailed checks</span><span class="fold-count" id="checksCounts"></span>`).
- Inside the fold body: `<div class="groups tiers" id="groups"></div>` (line 1463), then `#suggestBox` (line 1465, "Copy-paste improvements").
- **Insert the checklist block after `#groups` and before `#suggestBox`** — i.e. after the line `<div class="groups tiers" id="groups"></div>` and before `<div class="suggest" id="suggestBox">`.

**Markup shape (follow the page's existing patterns; reuse existing classes only):**

```html
<div class="checklist" id="checklist">
  <h3>Your [N] checks — print it and work through it</h3>
  <p>Tick a check off when you've fixed it. Your ticks are saved on this device only — the same as your score history. They never change your score.</p>
  <button class="btn btn-ghost" id="btnPrintChecklist" type="button">Print my checklist</button>
  <ul id="checklistItems"></ul>
  <p>Saved on this device only. Clear your browser data and the ticks go with it.</p>
</div>
```

Notes on the markup:
- `#checklistItems` is rendered by JS from the same `checks` array that renders `#groups` (see §3). Each row is a `<li>` with a real `<input type="checkbox">` (same pattern as the dashboard's fix checkboxes, lines ~4522–4523: `<input type="checkbox" data-idx="…">`), the plain label, the result word, and the fix line where one exists.
- The checklist is inside `#checksFold`, so it is hidden until the owner opens "Detailed checks" — that is correct: it is a printout of the detailed checks. The Print button must open the fold first if it is closed (see §3 print behaviour) — a printed page must show the list.
- Styling: reuse existing classes only (`.btn`, `.btn-ghost`, plain list). No new CSS file, no new colour, no new font. The one new CSS is a `@media print` block (see §3) — **there is no `@media print` on the page today** (grep returns zero hits), so this block is genuinely new and must be minimal: hide everything except `#checklist` when printing.
- IDs: new and unique — `#checklist`, `#btnPrintChecklist`, `#checklistItems`. Nothing reuses an existing id.

**Why inside the fold and not a new section after the audit:**
- The checklist is not a second tool (unlike the #6 sitemap box, which sits after the audit section as its own door). It is a different view of the checks the owner is already looking at. Putting it anywhere else would duplicate the check list in a second place that could drift from the audit.
- The fold already groups the checks (`#groups`) and the drafter (`#suggestBox`); the checklist sits between them as the "take this away" step.

---

## 3. BEHAVIOUR (render, ticks, storage, print)

**Render — from the same array, never a second list:**
- The checklist renders in the same `renderResults` pass that renders `#groups`, from the same `checks` array (line 3004). One row per check in the array, in the same order as `#groups` shows them.
- Each row shows: checkbox + `plainLabel(c)` (line 3509) + result word (`Already good` / `To improve` / `To fix` / `Not checked`, from `c.status`) + `c.fix` where one exists (same text as the check row). No jargon note, no detail paragraph — the row is a working list, not a second audit.
- Heading count: `checks.length` for the audit on screen (sample: 26). Never hardcoded.
- On the sample audit the checklist lists the sample's checks. On a live audit it lists that audit's checks. Re-running the audit re-renders the list from the new `checks` array.

**Ticks — saved in the browser, per site, per check:**
- Storage: `localStorage`, new key `sqc-checklist-v1` (same pattern as history, `HISTORY_KEY "sqc-history-v1"`, line 2995). One entry per audited URL: `{url, ticks: {label: true}}`.
- Tick key: the check's plain label (`plainLabel(c)`) + the audited URL. A tick on "Your sitemap — the map Google reads" for one site never appears on another site's list.
- Toggling a checkbox writes immediately (same pattern as the dashboard fix checkboxes, which write `auditState.fixed[idx]` on change, lines ~4531–4535). Ticks never change the score, the grade, the area bars, the fixes, or either report file.
- If an audit re-runs and a label is gone (a conditional row no longer applies), its stored tick is dropped silently — the list shows only the checks that ran this time.
- No server, no account, no sync. The "saved on this device only" lines (§1) are mandatory and verbatim.

**Print — the button prints only the checklist:**
- Tapping `Print my checklist` opens `#checksFold` if it is closed (the list must be visible to print), then calls `window.print()`.
- `@media print` (new, minimal): hide everything on the page except `#checklist` — the header, score, fixes, dashboard, Learn, footer and the rest do not print. The printed page shows the heading (with the real count and the audited URL), the rows with their tick boxes (ticked ones print ticked), the result word and fix line per row, and the "Saved on this device only" line.
- No PDF is generated (the reports stay .txt; a PDF needs a server — gap-map S12). Print-to-PDF from the browser is the free path, and the copy never promises a PDF file.
- The print button does not change any other button. It is a plain button, not a download.

**Empty state:**
- Before any audit runs, `#checklist` is not rendered (same as `#groups` — the fold body is empty until an audit runs). If the Builder renders the block with no checks, it shows the §1 empty-state line and no Print button.

---

## 4. UNTOUCHED (must not change in this build)

- **Check rows** — `analyze()` lines 3010–3141, `#groups` rendering, `plainLabel` (line 3509), `jargonNote` (lines 3526–3538). No row added, removed, reworded or reweighted. The checklist reads them; it does not change them.
- **Score, weights, grade, area bars** — `53 + 14 + 18 + 15 = 100` (line 1780), `#catScores` (line 1300), grade pill. Ticks never move the score.
- **All 7 fixes** — `#freeFixes` (line 1401) / `#fixList` (line 1406), `#lockedSec` (line 1425) / `#lockedList` (line 1428). Untouched. The checklist's fix lines are copies of the check rows' fixes, not the fix cards.
- **Drafter** — `#suggestBox` (line 1465). Untouched; the checklist sits before it in the fold.
- **Dashboard** — `#dashboard` (line 1437): history + guard, AI checker, first keywords. Untouched. The checklist's storage key is new (`sqc-checklist-v1`) and never touches `sqc-history-v1`.
- **Honesty lines, honest counts** — lines 1322–1325, `#counts` (line 1293). Untouched. The checklist heading count is `checks.length` — the same number the first honesty line already prints dynamically (JS line ~3228).
- **$49 card** — `#orderCard` lines 1476–1491, `#btnUnlock` line 1489, fineprint line 1490. Wording and position unchanged. The checklist never mentions the $49 report.
- **Reports** — `lastReport` / `fullReportText` byte-identical. The checklist is not added to either report file.
- **One-link rule** — no new input that asks the customer for anything. The checkboxes are ticks on the owner's own audit, not fields.
- **Sample audit** — Sunrise Bakery, 60/100, Grade C (`SAMPLE_URL` line 5228). The sample's checklist lists the sample's 26 checks.

---

## 5. CHECKER TARGETS (apply hour)

1. **List matches the audit exactly:** on the sample, the checklist lists 26 rows, labels word-for-word identical to the "Detailed checks" rows on screen, in the same order, with the correct result word per row. On a live audit, the list matches that audit's checks (count = `checks.length`, heading count matches).
2. **Heading count is real:** the heading shows the real count (sample: 26). Grep the built artifact for a hardcoded "26 checks" in the checklist code — zero hits; the number comes from `checks.length`.
3. **Ticks save and survive:** tick two boxes, reload the page, run the same audit again — the ticks are still ticked. Tick a box on one site, audit a different site — the tick does not appear there.
4. **Ticks never move the score:** tick all boxes, re-check — score, grade, area bars and fixes unchanged.
5. **Print works:** tap "Print my checklist" — the print view shows only the checklist (heading + URL + rows with tick boxes + result + fix + saved line), everything else hidden. At 390px the checklist itself has 0px overflow.
6. **No console errors** on load, on sample audit, on tick, on print.
7. **Sample intact:** Sunrise Bakery still 60/100, Grade C, 7 fixes free.
8. **$49 card unchanged:** wording, position, `#btnUnlock` behaviour identical to v76.
9. **Reports byte-identical:** neither report file gains the checklist.
10. **No other diff:** the edit touches only the checklist block HTML, its render code beside `#groups`, the tick storage, the Print button handler, and the minimal `@media print` block. No check row, no score code, no dashboard code changed.

---

## 6. EXPLICITLY NOT BUILT

- No generic 160-check list (IMVASA's count is theirs; ours is the audit's own checks only).
- No hardcoded "26" anywhere in the code or copy — the count is always `checks.length`.
- No PDF generation, no PDF download button (print-to-PDF from the browser is the path).
- No cross-device sync, no account, no email, no server storage.
- No tick that changes the score, the grade, or any fix.
- No checklist section outside the fold (no second copy of the list that could drift).
- No change to any other queue item (#2–#10, #12–#14).

---

## 7. CONFLICT CLAUSE

- **Superseded if built first:** if the hourly team or another Phase 2 team builds a printable checklist before this spec is applied, this spec is superseded — compare the two, keep the honest one (dynamic count, same labels as the audit, device-only storage), and record which shipped. Do not build a second checklist.
- **Artifact lock:** do not apply while an hourly build is in flight or the board shows the artifact locked. Apply only in a free window, one change at a time, with TWO independent Checker sign-offs (Team C rule, Ayoub 12:48) before the next queue item starts.
- **Scope:** if Ayoub picks a scope that excludes this item (gap-map §8), it waits.

---

## Appendix — grounded anchors (live v76, verified by grep)

| Anchor | Location in `~/workspace/ts-spaces/seo-quick-check/index.html` |
|---|---|
| `#checksFold` / summary / `#checksCounts` | lines 1460 / 1461 |
| `#groups` (check list render target) | line 1463 |
| `#suggestBox` ("Copy-paste improvements") | line 1465 |
| `checks` array | line 3004 |
| Check rows (conditional + local) | lines 3010–3141 (underscores 3075, long address 3076, local rows 3137–3141) |
| `plainLabel(c)` | line 3509 |
| `jargonNote(c)` | lines 3526–3538 |
| Dashboard fix checkboxes (pattern) | lines ~4522–4523, change handler ~4531–4535 |
| History key `sqc-history-v1` | line 2995 |
| No `@media print` on the page | grep: zero hits |
| Honesty line count (dynamic `checks.length`) | JS line ~3228 |
| `#counts` | line 1293 |
| `#freeFixes` / `#fixList` | lines 1401 / 1406 |
| `#lockedSec` / `#lockedList` | lines 1425 / 1428 |
| `#dashboard` | line 1437 |
| `#orderCard` / `#btnUnlock` / fineprint | lines 1476–1491 / 1489 / 1490 |
| Weights `53 + 14 + 18 + 15 = 100` | line 1780 |
| `SAMPLE_URL` | line 5228 |
