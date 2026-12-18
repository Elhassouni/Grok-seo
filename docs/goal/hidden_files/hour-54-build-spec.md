# Hour 54 — Build Spec: Free-to-Paid Bridge Sentence

**Status:** SPEC ONLY — NOT applied. Written for the apply-hour Builder.
**Date:** 2026-12-18 ~00:56 Africa/Casablanca
**Source research:** `hidden_files/hour-54-how-they-sell-research.md` (Hour 54, "how they sell, deeper — the bridge")
**Artifact:** `seo-quick-check`

---

## 1. Grounding — the build this spec is written against

- **Inspection:** `20c39874-7886-4a8c-9759-2e382639e6e0` (repair_authorized: false, 2026-12-18 ~00:52–00:55)
- **Build id:** `c3b06b46-d615-4f42-988d-0fff2e09425e`
- **Manifest built_at:** `2026-12-18T00:51:51.172420406+00:00`
- **Content SHA-256:** `57a06fcebfd734759a94137ca374dcc84aff027ec1f97b5ecf5e0339d83b6018`
- **Previous build:** `8f4404a1` (2026-12-18T00:11:43Z, SHA `88adbe9b…`) — superseded by this build.
- **Inspection verdict:** PASS with two noted caveats (see §6).
- **Public link:** NOT re-shared — still serves v89. Do not re-share.

The Hour 49 teaser fix has already landed in this build and was verified in the grounding inspection: the hero `.example-teaser` now reads "…Its score, all 7 fixes and 7-day plan are shown below…" (index.html line 1298). The research file's open question 2 ("if the Hour 49 teaser fix does not land, this bridge line reads oddly") is therefore resolved in favour of applying — the teaser and this bridge line now agree that all 7 fixes are free.

---

## 2. The change (one paragraph, nothing else)

Add one new plain paragraph immediately before the $49 card (`#orderCard`), directly after the "Check another website" button. No other element moves.

**Old text:** (nothing — the "Check another website" button is immediately followed by the "Get the full report — $49" heading)

**New text (verbatim, exactly once):**

> Everything above is free and stays free — the $49 Fix-It Report is the same score, 7 fixes and 7-day plan in one file to keep.

---

## 3. Exact insertion point

- **Anchor before:** the "Check another website" button — the last element of the free section, immediately after the dashboard. The new paragraph goes directly after this button.
- **Anchor after:** `#orderCard`, whose heading is "Get the full report — $49". The new paragraph goes directly before this card.
- **Page order after the change:** … 7-day plan → dashboard → "Check another website" button → **new bridge paragraph** → `#orderCard` ("Get the full report — $49").
- The Builder must confirm the exact element markup of both anchors from the source of build `c3b06b46` at apply time (the research and inspection captured the button text and card heading verbatim; the surrounding tag markup was not quoted line-by-line in either). Do not invent markup — read it from the build source first.

---

## 4. What stays untouched

- **Sample audit:** Sunrise Bakery, 60/100 Grade C, 26 checks (4 fix / 10 improve / 12 good), all 7 fix cards, 7-day plan — unchanged.
- **$49 card wording:** heading "Get the full report — $49", the "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not" line, its four bullets, and the reassure line "No signup. No email. No password. No payment now — this demo just unlocks your report" — all unchanged, byte for byte.
- **Hero teaser:** the landed "all 7 fixes" line (line 1298) — unchanged.
- **Fixes, dashboard, formula strip (53+14+18+15=100), Learn row, 4-chip strip, tier tags, Legend link** — unchanged.
- **One-link rule:** no new input, no keyword/description/location/signup field, no email field.
- **No new CSS, id, JS, link, or styling class.** The paragraph uses existing body styling only.
- **No score, points, price, or fix-count change.** The sentence does not claim the report contains only those three items (it also carries score-over-time); it says what the paid step is in plain words.

---

## 5. Queue interaction — INDEPENDENT, queues after the done-for-you line

- **Verdict: INDEPENDENT.** This change touches a different surface from every queued item and shares no code with any of them:
  - Queued Hours 51/52/53 lines and the done-for-you $149–$299 line live on other surfaces (sample/low-score area, progress sub-line, upsell offer); this paragraph sits in the gap between the "Check another website" button and `#orderCard`, a stretch of page no queued change touches.
  - The Hour 49 teaser fix (already landed in build `c3b06b46`) is a static line in `.example-teaser`; this paragraph is a new element elsewhere. No shared markup, no shared text, no shared JS.
  - Applying this change does not require any queued change to land first, and it does not block any queued change from landing later.
- **Queue order (for the record, not a dependency):** Hour 49 teaser (LANDED, build `c3b06b46`) → Hour 51 low-score → Hour 52 no-change → Hour 53 progress sub-line → done-for-you line → **this bridge paragraph**. The ordering is sequencing only; each item is independently applicable.
- **Interaction to flag, not fix here:** the audit section heading still says "Your 2 free fixes" (verified present in build `c3b06b46`, along with the meta description, `.cta-final` strip "One link, one score, 2 free fixes, 7 days", and Learn lesson 2 "your two free fixes shown in full"). The bridge line now agrees with the hero teaser ("all 7 fixes") but still sits below that stale heading. That heading is Hour 49's queued teaser change — do NOT fix it in this change.

---

## 6. Grounding caveats carried from inspection `20c39874`

1. **Absence check only partially verified:** the rendered-text capture was truncated before Learn lessons 17–21 and the footer, and the middle of the 7,947-line script was not read line-by-line, so the absence of Hours 51/52/53 and $149–$299 lines is "probable", not exhaustively proven. The apply-hour Checker should re-run the absence check on the new build.
2. **Static source says "27 checks"** ("This score is our own measure of your page — 27 checks…") while the rendered page says "26 checks" (JS corrects it at runtime). Not part of this change; flagged as a follow-up fix, not a fail.
3. **"2 free fixes" vs "all 7 fixes" inconsistency** remains across the page (four places still say "2 free fixes" while the hero teaser now says "all 7 fixes"). This bridge sentence is the guard against that inconsistency making the $49 card look like the price of fixes 3–7 — it does not resolve the underlying wording split. Do not ship a wording change to those four instances until the owner picks a direction.

---

## 7. Verification checklist for the apply-hour Checker

1. The bridge line appears **exactly once**, verbatim, directly after the "Check another website" button and directly before `#orderCard`, in desktop and 390px renders.
2. Sample intact: Sunrise Bakery, 60/100 Grade C, 26 checks (4 fix / 10 improve / 12 good), all 7 fixes, 7-day plan.
3. $49 card wording unchanged (heading, price line, four bullets, reassure line) — compare against §4.
4. Hero teaser "all 7 fixes" line unchanged.
5. Exactly one visible `#siteUrl`; 0px horizontal overflow at 390px; no console errors (page JS).
6. Top Structure intact: Legend external link, dashboard tabs, open formula strip 53+14+18+15=100, folded Learn row, 4-chip strip, tier tags.
7. No Hours 51/52/53 lines and no done-for-you $149–$299 line present.
8. No new CSS, id, JS, link, input, or signup/email wording introduced; no other element moved.
9. Record the new build id, manifest timestamp and content SHA from the fresh inspection.
10. Checker sign-off: PASS/FAIL + what was seen, on the team board. FAIL goes back to the Builder with the defect written on the board; do not call the hour done on a FAIL.

---

## 8. Open items

1. Should the bridge line also name the one thing the free page does *not* give — "score over time, dated, in one file" — or is that clear enough from the card's bullet 1? Kept out of this change to keep it one sentence; a later hour can test the longer version.
2. The four remaining "2 free fixes" instances (audit heading, meta description, `.cta-final` strip, Learn lesson 2) still contradict the hero teaser. Owner decision needed: update them to "7 free fixes" (or "your free fixes") or revert the teaser. Do not decide this inside the apply hour.
3. The static "27 checks" placeholder (see §6.2) needs a one-word fix so the page is correct even if JavaScript does not run.
4. Public link still serves v89 — re-share only on Ayoub's explicit ask.
