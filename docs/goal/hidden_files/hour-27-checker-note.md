# Hour 27 Checker Note — Paywall pointer line at the end of the 7-day plan

**Hour:** 27 (third hour of the Hours 25–28 block; rotation: Reddit/social pains, deeper).
**Change checked:** one plain-English line + link after the Day 7 card at the end of the "Your 7-day plan" block, free (locked) view only.
**Inspection:** 8fc40e2d-2d99-417d-bf17-4ac5cd94dd5d, snapshot df3faf1a-6efa-4deb-b84e-1f10e5750606 (same build the Builder verified, inspection 814fc6fb).
**Date:** Wednesday 2026-12-16, ~21:53 Africa/Casablanca.
**Verdict: PASS** — with targets (b) and (c) code-verified only (no live click possible in the inspection harness), and target (e) wrapping/tappability resting on the measured 0px overflow, not a cropped 390px screenshot of the plan block (see caveats).

## What was seen rendered

- In the sample audit (Sunrise Bakery, 60/100, Grade C), the rendered aria snapshot shows, immediately after the Day 7 article ("Day 7 Your page is one long block… About 15 min · wins back about +2 pts / 🔒 In the full report"), a paragraph reading exactly:
  > "Days 3 to 7 open up in the Fix-It Report — $49 once, no subscription, and yours to keep." + link "See the full report" → `#orderCard`
- The full rendered document text (69,651 chars, untruncated) shows the same line exactly once, immediately after the Day 7 card and before the "What Google shows" block. No second occurrence anywhere in the captured text or aria snapshot.
- Link text is "See the full report", NOT the research draft "See the Fix-It Report" — correct per research open question 3: the live $49 card's heading is "Get the full report — $49", and the link matches that heading.
- Source `renderPlan()` appends the line once, after the joined Day 1–7 cards, only while locked: `auditState.unlocked ? '' : '<p class="plan-paywall-note">Days 3 to 7 open up in the Fix-It Report — $49 once, no subscription, and yours to keep. <a class="fix-link" href="#orderCard">See the full report</a></p>'` — one insertion point, existing `fix-link` class, no new CSS.

## Target-by-target

- (a) Line verbatim after the Day 7 card, free view, sample audit — **PASS, seen rendered** (aria snapshot + document text). Real-audit run not attempted this hour: the line is rendered by the same `renderPlan()` path for sample and real audits, and the sample shows it; a real audit would cost Microlink quota and adds nothing for this line.
- (b) Link scrolls to the $49 card — **PASS, code-verified only.** No live click/tap is possible in the inspection harness. `href="#orderCard"` resolves to an existing element: `<div class="order-card" id="orderCard">`. No click was observed, so scroll behaviour itself is unverified.
- (c) Line absent in the unlocked view, Days 3–7 open — **PASS, code-verified only.** The conditional is in `renderPlan()` (`auditState.unlocked ? '' : …line…`) and `setUnlocked()` re-runs the plan render; the unlocked dashboard was never observed rendered (same limitation as Hour 26 — inspection harness cannot click the $49 demo unlock). Note: after unlock, `#orderCard` itself is hidden (`display:none`), so the line and its target both disappear — consistent with the design (nothing left to point at), not a defect.
- (d) Exactly one instance on the page, nowhere else — **PASS, seen rendered** (one occurrence in full document text and aria snapshot).
- (e) 390px mobile: wraps, 0px overflow, link tappable — **PASS with a caveat.** Measured: overflow 0px, scroll_width 390, viewport 390, no horizontal scrollers, no unreachable controls on either viewport, no console errors. NOT directly seen: no cropped 390px screenshot of the plan block was in the evidence bundle (only a top-of-page mobile shot of the hero), so the line's visual wrapping and the link's rendered appearance at 390px were not eyeballed, and no live tap was observed. Tappability is inferred from the link being a normal anchor in the accessibility tree with no unreachable controls. The `.plan-paywall-note` CSS was not separately verified; the 0px page-level overflow measurement is the evidence for wrapping.
- (f) No email/account/signup/card wording near the line — **PASS.** The line says "$49 once, no subscription" (approved copy); no email, account, signup, trial or card-capture wording anywhere near it.
- (g) Exactly one instance in source; absent pre-edit — **PASS.** Single insertion point in `renderPlan()`; Builder confirmed absence pre-edit; one occurrence in the rendered page.
- (h) $49 card wording byte-identical before and after — **PASS.** Heading "Get the full report — $49", sub-line "Fix-It Report (test price)", and "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not." all present unchanged in source, aria snapshot and document text.
- (i) Builds 1–3 intact — **PASS as far as observable; Hour 25 date line NOT re-signed off.** The change touched only `renderPlan()` (plan block). No evidence of any change to the dashboard history block, Build 2 AI block or Build 3 keywords block. The Hour 25 "Your next check" date line remains in its own withheld state from Hour 26 (pending a live click-through to see the unlocked dashboard); nothing in this hour disturbs it and nothing here re-signs it.

## Always-on checks

- Sample audit intact: Sunrise Bakery, 60/100, Grade C; "60 → about 74 once your free fixes are done"; 3 to fix / 10 to improve / 12 already good.
- 53/14/18/15 = 100 intact ("How your score is worked out: 53 + 14 + 18 + 15 = 100").
- Free fixes intact: Fix 1 +6, Fix 2 +8, "Together, your 2 free fixes are worth about +14 points — done fully, they would take your score from 60 to about 74."
- 2-free / 5-locked split unchanged; 5 locked fixes (articles 3–7) intact; plan Days 3–7 mirror the same titles, times and points, all "🔒 In the full report".
- One-link rule holds for the audit form: single visible website-link input (`#siteUrl`, "Your website link") + "Check my website — free" button; no keywords, description, location or signup field; page copy repeats "No keywords to pick, no description to write, no city, no business type, no account" / "Just your website link."
- No console errors in the render capture.

## Notes (not defects)

- The rendered "5 more fixes" heading reads "5 more fixes in the full report" (set dynamically by `renderLocked()`), while the static source heading is "5 more fixes waiting". Content and count unchanged; pre-existing dynamic heading behaviour, not an Hour 27 change.
- Strictly counting every input on the page, there is a second URL input inside the collapsed Reviews form ("Your website link", hidden in a `<details>`) and a hidden fallback paste textarea that only appears if a live fetch fails. The "only one website-link input" claim holds for the audit form itself, which is what the one-link rule governs; the review-form input is a separate, hidden form.
- Confidence is "probable" rather than "confirmed" only because the evidence bundle had no cropped desktop/mobile screenshot of the plan block itself and no live tap test of the link at 390px. Nothing in the page needs to change to close those two sub-points: a cropped screenshot of the plan block and a live tap of "See the full report" at 390px (confirming it scrolls to the $49 card) would do it — both need a live browser, which the inspection harness cannot provide.

## Sign-off

**Checker sign-off: PASS** — Hour 27 paywall line present verbatim, exactly once, after the Day 7 card, link to the existing `#orderCard`, $49 card wording unchanged, sample/53/14/18/15/free fixes/locked split/one-link rule all intact, 0px mobile overflow. Targets (b) and (c) code-verified only (no live click possible); target (e) wrapping/tappability measured, not eyeballed at 390px. No defect found; nothing sent back to the Builder. Hour 25 date line still withheld pending a live click-through — untouched by this hour.
