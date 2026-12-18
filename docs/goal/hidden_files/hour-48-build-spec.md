# Hour 48 — Builder spec: "Yours to keep" line in the $49 card (SPEC ONLY — do not apply this hour)

**Hour:** 48 (fourth hour of the Hours 45–48 block; rotation: sales, deeper).
**Date:** Thursday 2026-12-17.
**Status:** SPEC ONLY. This change is QUEUED after Hour 47's failed-read error reword. It was NOT applied this hour — Hour 48's Builder applied Hour 43's "Do this first" line instead (live build 2026-12-17T18:50:53Z, SHA `33f828ee8f9f632b997cdb41fb4183b26b79c098ada6cd6e19408efa67d6d81e`, build `a5569fdd`).
**Source:** `hidden_files/hour-48-sales-research.md` (Researcher, Hour 48).

## Grounding — re-grounded against the POST-Job-1 build (live, after Hour 43's line landed)

Inspection `ad2707a0-2862-421e-88b6-9ba531258f25` (2026-12-17 ~18:54), build 2026-12-17T18:50:53Z, SHA `33f828ee8f9f632b997cdb41fb4183b26b79c098ada6cd6e19408efa67d6d81e` — **no v-number exists in the build evidence**, so this spec cites timestamp + SHA (the board calls it v83; the public link still serves v82).

All anchors confirmed before Job 1's edit (grep of the live mirror, build 2026-12-17T17:51:44Z, SHA `8406bf6d…`, build `af85205a`) and re-confirmed by the post-Job-1 inspection:

- **`#orderCard` exists** (`<div class="order-card" id="orderCard">`, mirror line 1633 pre-Job-1). Heading: "Get the full report — $49". Sub: "Fix-It Report (test price)". Price line: "For one website — your top fixes, written so you can do them this week."
- **The "$49 once" line is present verbatim** (`<p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>`, mirror line 1637 pre-Job-1). The `.order-once` class is that line's own class — reusing it needs no new CSS rule.
- **"You get:" follows it** (`<p class="you-get">You get:</p>`, mirror line 1638 pre-Job-1), then the four v82 bullets, the reassure line ("No signup. No email. No password. No payment now — this demo just unlocks your report."), the button ("Get the full report — $49"), `#orderNote` (Hour 42's confirmation line, landed Hour 47, still hidden until the tap), and the fineprint ("Test price. Demo only — no payment is taken.").
- **Job 1's edit shifted `#orderCard` lines by exactly +1:** it inserted one line at mirror line 1483 (the "Do this first" line, directly after `#thinPageLine`), before `#orderCard`. The builder's verification and the independent inspection both confirm the Job 1 diff was that single line only. So in the post-Job-1 build the anchors sit at approximately: `#orderCard` ~1634, "$49 once" ~1638, "You get:" ~1639, bullets ~1641–1644, reassure ~1646, button ~1647, `#orderNote` ~1648, fineprint ~1649. **These are inferred +1 shifts, not re-measured line numbers — the apply-hour Builder must re-ground on the "$49 once" text verbatim, not on a line number.**
- **The claim in the new line is true by construction:** `downloadFullReport` creates a blob download named `seo-quick-check-audit.txt` (mirror line 5150 pre-Job-1) — the file lands on the buyer's device, nothing on our side expires it, and it is the record that survives a change of device (Hour 40 finding 3; Hour 44 finding 2). The page's own "never expire" voice already exists for the free fixes ("Your 2 free fixes are free forever — no account, no card, and they never expire.", mirror line 1560 pre-Job-1) — this line gives the paid file its equivalent.
- **Sample intact** (Sunrise Bakery 60/100 Grade C, 26 checks, one visible `#siteUrl`), **390px 0px overflow, no console errors** — confirmed by the post-Job-1 inspection.

## The change — one static line, one place

Add one new static paragraph reusing the existing `.order-once` class (same style as the "$49 once" line — no new CSS), placed directly after the "$49 once" paragraph and directly before `<p class="you-get">You get:</p>`. Exact copy (our own words; reuses the page's own "never expire" wording, so no new copy to learn):

> "Yours to keep — the file downloads to your device and never expires. Re-read it any time."

**Behaviour:** the line renders on every view of the page — sample, live and re-check — in the same place, directly under the "$49 once" line and above "You get:". It never appears in the $49 report or the free report (it is a card line, not a report line). It does not move with the score and does not change with it. It does not touch the download: the button, `downloadFullReport`, and `#orderNote` behave exactly as today.

**Placement:** directly after the "$49 once" paragraph, inside `#orderCard`, before `<p class="you-get">`. Never in the heading, never in a bullet, never in the reassure line, never in the fineprint, never in a fix card, never in the 7-day plan, never in the dashboard, never in a report file, never in the Learn section, never in the sticky bar. Shown on the sample exactly as on a real audit.

Static HTML, no JavaScript, no new id, no new class, no new fetch, no new check row, no score or points change, no price change, no new input, no email, no account, no signup, no link, no promise about rankings, no date.

## Verdict: INDEPENDENT

- **No shared code with any queued line:** this change is one static paragraph in `#orderCard`. Hour 43's "Do this first" line lives in the score block (landed this hour, Job 1 — different surface). Hour 44's "START HERE" line lives in the $49 file builder (`fixes.forEach`, different surface). Hour 45's dated-return rework lives in `nextCheckLineFor` / the dashboard (different surface). Hour 46's guessed-topic line lives after `#thinPageLine` in the score block (different surface). Hour 47's failed-read error reword lives in the audit submit handler's `.catch` / `showError` (different surface).
- **0-hit checks for the queued lines** (grep of the live mirror before Job 1's edit; Job 1 added only the "Do this first" line, so these counts still hold):
  - "Yours to keep" — 0 hits (this change not landed).
  - "START HERE: Do fix 1 first" — 0 hits (Hour 44 not landed).
  - `guessedTopicLine` / "guessed your page" — 0 hits (Hour 46 not landed).
  - "Check again on" — 1 hit, the existing 7-day return line (Hour 45's rework not landed).
  - "Your report is downloading" — 1 hit, Hour 42's confirmation line (landed Hour 47, different surface — `#orderNote` inside `#orderCard`, directly after `#btnUnlock`; this change does not touch it).
- **Queue position is board discipline, not a technical dependency** — this change can apply without any queued change landing first, but it stays queued after Hour 47's failed-read error reword.
- **Top Structure may land first:** the Top Structure apply (queued for the free window after Hour 48) removes the Legend section and re-labels sections — a different surface, after the card — but the apply-hour Builder must re-ground placement first (anchor on the "$49 once" text verbatim, not line numbers).

## Untouched

Heading ("Get the full report — $49"), sub "Fix-It Report (test price)", price line ("For one website — your top fixes, written so you can do them this week."), "$49 once" line verbatim, all four v82 bullets verbatim (including `id="orderIssuesBullet"`), reassure line verbatim, button text verbatim, `#orderNote` verbatim and still hidden until the tap, fineprint verbatim ("Test price. Demo only — no payment is taken."), both report files byte-identical, score, 53/14/18/15 and the "How your score is worked out" strip, all honesty lines (including Hour 43's "Do this first" line, landed this hour), the thin-page line, the guessed-topic line (Hour 46, queued), all 7 fixes and their copy, the 7-day plan, the dashboard and its three builds, history storage key and guard logic, the drafter, all strips, one-link rule. The HELD Hour 29 sequencing line and the HELD Hour 30 "first check" sentence stay HELD and are NOT applied.

## Checker targets (apply hour)

(a) New line present verbatim, directly after the "$49 once" line and before "You get:", in `.order-once` style.
(b) "$49 once" line, all four bullets (including `id="orderIssuesBullet"`), reassure line, button text, `#orderNote` (still hidden until the tap) and fineprint all byte-identical.
(c) Sub "(test price)" unchanged.
(d) No new CSS rule, no new JS, no new id, no new input, no email/account/signup wording, no link, no promise, no date anywhere in the new line.
(e) Sample intact (60/100, Grade C, 26 checks, one visible #siteUrl).
(f) 390px: line wraps, 0px overflow, no clipped text.
(g) Both report files byte-identical.
(h) Builder first re-verifies the anchors against the live artifact (the Top Structure apply may land first — anchor on the "$49 once" text verbatim, not on a line number).

## Explicitly NOT built

No price change — no cut to $19, no launch price, no founding price, no discount, no percent-off (the Researcher's findings 1–4 say keep $49; a launch price is a later decision for Ayoub once payments exist and the first 20 free checks produce a real price objection). No packs (5-pack/20-pack) — needs accounts and payments, which do not exist; a later sales hour's own topic once payments live. No competitor prices printed on our card — the comparison lives in the research file, not on the page (prices change; our card states our own price only). No refund or guarantee line — still Ayoub's unanswered decision (Hour 42 OQ1, carried in the Hours 41–44 block update and still unanswered). No support-contact line — still Ayoub's unanswered decision. No removal of "(test price)" or the demo fineprint — honest while payments are parked; removing them is Ayoub's call when payments go live. No change to any report file; no applying the HELD lines; no re-suggesting the Hour 41 bullets rewrite (live v82), the Hour 42 confirmation line (live, Hour 47 build), Hour 43's "Do this first" line (landed this hour), Hour 44's "START HERE" line, Hour 45's dated-line rework, Hour 46's guessed-topic line or Hour 47's error reword.

## Open questions for the Coordinator (from the Researcher, logged here)

1. **Queue position** — this change queues after Hour 47's failed-read error reword (Hour 43 → 44 → 45 → 46 → 47 → 48). Independent surface (static card paragraph; no shared code with any queued line), so queue position is board discipline, not a technical dependency. Builder re-grounds first (Top Structure apply may land first).
2. **Price verdict — keep $49.** Recommended: put the one-line verdict ("$49 is the market's settled one-time price — six sellers charge exactly $49; keep it") in the Hours 45–48 block update as a confirmation for Ayoub, not as a build decision — the change itself does not alter the price.
3. **"(test price)" sub + demo fineprint** — leave both until payments go live (Ayoub's call; payments parked 2026-12-17 03:16). The new line does not conflict with them: it describes what the buyer owns, they describe that no payment is taken yet.
4. **Launch price ($19 for the first 20/100, then $49)** — considered and NOT proposed. No evidence $49 is the blocker (zero sales = no payments, not price resistance); a launch price would anchor the tool at $19 publicly. Revisit only after payments live and the first 20 free checks produce a price objection.
5. **Packs (5 audits for less)** — not buildable without accounts and payments. A later sales hour's own topic once payments exist; Custom Web Audits' pack maths ($36/audit at 5, $25 at 20) is the reference shape.
6. **Should the free report get the same "yours to keep" line?** No — its handoff panel already says "the download is yours straight away". This hour is the $49 card only.
