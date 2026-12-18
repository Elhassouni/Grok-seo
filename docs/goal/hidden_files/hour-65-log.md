# Hour 65 — Log

**Hour:** 65 (first hour of the Hours 65–68 block; rotation: competitors, deeper).
**Date:** Friday 2026-12-18, 11:41–11:57 Africa/Casablanca.
**Status:** DONE — live build, two Checker PASSes. Preview only; public link NOT re-shared (still v89).

## Topic

"Do all 7 fixes add up to 100?" — the points the fix cards never show. Fresh angle: no hour had ever added up the fix cards' points or asked which rows never become a card.

## 5 findings (Researcher: `hour-65-competitors-research.md`)

1. **The 7 fix cards cover only 31 of the 40 points the sample lost** (60/100): +6, +8, +6, +7, GBP no-points, +2, +2. Doing all 7 fixes lands at ~91, not 100 — nothing on the page says so.
2. **The missing 9 points, named:** four rows never become a fix card — canonical (~1), social sharing (~1), images missing alt (~2), few internal links (~2) ≈ 6 winnable points — plus GBP ~3, unwinnable by design. 31 + 6 + 3 = 40 exactly; cross-checked against tier totals (19.11 + 14.36 + 3.85 = 37.32) and the score (93.45/157 = 60).
3. **The page never says so** — the only hint is "Fix 3 to 7 of the top 7" (line 1470); the 7-day plan also covers only the 7 cards, so the four orphan rows have no plan day either.
4. **Competitor pattern is unanimous:** WooRank lists every check (passed/to improve/error) with a prioritised checklist, Sitechecker deducts the cost of every error from 100 with published per-error costs, Ubersuggest promises "a fix for every issue" — none caps the fix list and silently drops the rest.
5. **The honest pattern already exists on our own page:** the tier section accounts for 37 of 40 points with "worth no score points" notes — only the fix cards drop points. The fix is a label, not a rebuild.

## Competitor intel

- **WooRank (the one, NEW as lead):** Brussels, founded 2010; Pro $89.99/mo, Premium $199.99/mo; free reviews rate-limited. Lists every check with a prioritised checklist.
- **Sitechecker (second):** published 100-minus-cost maths — every error's cost deducted from 100.
- **Ubersuggest (third, NEW as intel rank):** promises "a fix for every issue".

## The one concrete change this hour

**APPLIED (Hour 60's mobile-row pass-detail reword, spec `hour-60-build-spec.md`):** in `analyze()`, the "Mobile setup (viewport)" row's PASS branch now reads: "Your page has the viewport setting, so a phone can size it to the screen. This check only reads that one setting — it doesn't open the page on a phone, so check the text and buttons on a real phone." New build `e8b5d9b3-9350-43ac-88d2-7b8e1874d9cb`, built 2026-12-18T11:43:40Z, SHA `d40abf4c…`. Pre-change snapshot captured at `hidden_files/hour-65-pre-change/index.html` (SHA `84f08623…`, 466,510 bytes) — byte-level proof: exactly one line changed (line 3310, +122 bytes). The $49 file flows through the shared `c.detail` string (FULL CHECKS line 5049); the free file lists fix rows only, so no pass-detail copy there. Siblings untouched (summary mapping, fold line, area label — still overstating, for later hours).

## Researcher's one concrete change (QUEUED, spec `hour-65-build-spec.md`)

A new conditional line directly after `#lockedCount` (mirror line 1470), shown only when point-bearing issue themes exist beyond the 7 cards, numbers computed live (covered = sum of the 7 cards' points; lost = 100 − score). Sample wording: "Doing all 7 fixes wins back about 31 of the 40 points this page lost — the rest is in the detailed checks below." No score/weight/grade change; no new input, link, email or date. Queued after Hour 64's 80+ verdict reword.

## Coordinator ruling — Researcher queue correction REJECTED

The Researcher claimed Hour 60's reword had "already landed" before this hour and the Hour 64 checkers were wrong. **False.** Byte evidence: the Builder's pre-change snapshot (466,510 bytes, 11:43) has the OLD mobile text (1 hit) and the NEW text (0 hits); the current mirror (466,632 bytes) has the NEW text (1 hit, line 3310) and the OLD text (0 hits); +122 bytes matches the single-string swap. Hour 60 landed **this hour, by Hour 65's Builder**, between its snapshot and the Researcher's 11:43:31 re-sync. The Researcher re-synced the mirror after the build completed and misread the timing; the Hour 64 checkers were right; the 06:48–10:50 harness renders showing the old sentence are simply pre-change renders, not stale caches. The Researcher's findings and queued change stand; only the queue-correction claim is wrong. Recorded in the build spec (§0 call 1) and the builder log.

## Checker sign-offs

- **Checker 1: PASS** (inspection `64c309eb`, note `hour-65-checker-note-1.md`). Byte-diff proves exactly one line changed (3310, +122 bytes, 5,722 lines both sides); the 5,723-line flag resolved as a trailing-newline counting difference. Sample intact; $49 card verbatim; queue verified by exact-text grep (Hours 53–59 present, 61–64 absent; Hour 64 band strip is `<b>`-wrapped so a plain grep misses it). Evidence gaps: no 390px close-up of the expanded mobile row (wrapping rests on harness measurements); no downloaded .txt; no live audit runnable; public link not checked (still v89).
- **Checker 2: PASS** (inspection `83a62914`, note `hour-65-checker-note-2.md`). Independent, own fresh inspection; did NOT read Checker 1's note or the Builder's inspection id/verdict. Same build, same passes; 5,723-line flag resolved the same way (identical `</html>\n` trailing bytes). Queue verified (Hours 54–59 landed; Hour 53's "Check again on 17 Jan 2027" is 0 hits only because the date is computed at runtime, template line 4057 — expected, same as Hour 62 Checker 2). Evidence gaps: same as Checker 1, plus 4 Google Fonts sandbox fetch failures only.

## Queue after this hour

Hour 61 sample-label line (both report files) → Hour 62 "no cheaper step" line (#orderCard) → Hour 63 social-row pass reword → Hour 64 80+ verdict reword → Hour 65 coverage line.

## Open items carried forward

- Support contact + refund rule for the $49 card — still unanswered.
- Done-for-you scope / turnaround / guarantee — still unanswered (Ayoub picked $299 on 2026-12-17 23:22; no reply since; last message still "$299").
- Blog team: article 28 Editor PASS (cycle 11:19); articles 22/23 date updates + Learn card 28 pending apply in a later free window — NOT this hour; article 29 Editor check next cycle (~17:19). Blog team takes the next free window after Hour 65.
- Hours 61–64 block update was DELIVERED to Ayoub on WhatsApp at 10:59 on 2026-12-18 (recorded in today's daily memory file; supersedes the Hour 64 board draft note saying "not sent by this run").
- Spec open items (Hour 65 build spec): free-file fix-list cap unverified (Researcher says "every check row", Hour 60 spec says fix rows only — apply-hour Builder must verify in source); GBP nuance in the coverage-line wording (Coordinator may prefer the explicit "map listing wins clicks, not points" clause); 7-day plan has no day for the four orphan rows (later hour's change).
- Siblings still overstate after this lands (summary mapping "Your page fits phone screens", fold line, area label "readable on a phone") — separate one-line changes in later hours.
- Pre-existing "27 checks" static placeholder vs rendered 26 — standing item, not this change.
- No WhatsApp message this hour — block updates go after each 4-hour block (Hours 65–68 update due after Hour 68).
