# Hour 66 — Log

**Hour:** 66 (second hour of the Hours 65–68 block; rotation: how they sell, deeper).
**Date:** Friday 2026-12-18, 12:41–13:23 Africa/Casablanca.
**Status:** DONE — live build, two Checker PASSes. Preview only; public link NOT re-shared (still v89).

## Topic

"The upgrade path — what each competitor's free audit withholds, and where its paywall sits." Fresh angle: no hour had studied the free-vs-paid boundary as a shape (Hour 58 did urgency, Hour 62 the cheapest first paid step, Hour 61 the file itself).

## 5 findings (Researcher: `hour-66-how-they-sell-research.md`)

1. **Serpstat rations free to 10 searches/day and 10 audit pages** — and whether a permanent free plan even exists is disputed between December 2026 reviews (freemium, no card) and its own pricing page (7-day card-verified trial only, $1 charge); Individual is $69/mo ($50 annual).
2. **Ryte publishes no price at all** — quote-only Enterprise/Partner, no free tier, no published trial; only a standalone single-page Website Checker is free; acquired by Semrush.
3. **Wincher has no free plan, a 7-day trial, from $49/mo for 500 keywords** — the paywall sits at the keyword count, and it states a 7-day refund on first purchase on its pricing page.
4. **The pattern is unanimous:** every competitor names what paid adds on the free page itself (a counter, a locked row, a trial clock, a refund rule) — nobody hides the boundary.
5. **Verified live on our build:** the free .txt and the $49 file are never compared — the free file has score + all 7 fixes; the $49 file adds exactly four things (score-over-time history, full checks, suggested title/description/heading, 7-day plan); the $49 card's four bullets list those four but one bullet ("All 7 fixes") is already in the free file, so a buyer can't tell what's new.

## Competitor intel

- **Serpstat (the one, NEW as lead):** sells volume (same tools, rising limits); strongest solution is the priority-ranked site audit at ~half Semrush/Ahrefs price; earns on monthly subscriptions from $69/mo.
- **Ryte (second, NEW):** quote-only website-quality platform, free single-page check only.
- **Wincher (third, NEW):** daily rank tracker, no free plan, $49/mo for 500 keywords, 7-day refund stated.

## The one concrete change this hour

**APPLIED (Hour 61's sample-label line, spec `hour-61-build-spec.md`):** both downloadable report files now carry "Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like." directly after the "Page:" line, sample only. New build `7f308463-fcff-409c-a5c0-6b9f543a0cf6`, built 2026-12-18T12:57:39Z, SHA `72f47bd8…07cd`. Pre-change snapshot captured at `hidden_files/hour-66-pre-change/index.html` (466,632 bytes, 5,722 lines, SHA `5cf8ac92…`). Byte-diff: exactly three splice sites changed, net +2 lines, nothing else.

## Researcher's one concrete change (QUEUED, spec `hour-66-build-spec.md`)

One new `.order-once` paragraph in `#orderCard`, directly after Hour 62's queued "No cheaper step" paragraph and before "Yours to keep" (fallback: directly after the "$49 once" paragraph if Hour 62 slips): "Your free report above already has your score and all 7 fixes. This one adds your score over time, every check, the suggested title, description and heading, and the 7-day plan." Queued after Hour 65's coverage line.

## Coordinator ruling — Builder's conditional-index deviation ACCEPTED

The Builder did NOT apply the spec's literal plain indices (ncLine 4→5, history 4→5, free 6→7). It implemented conditional indices (`isSample?5:4` / `isSample?7:6`) because the label splice runs only when `isSample`, so on live audits a plain 5/7 would have moved the dated line and history block one line down — directly violating the spec's own §6 item 4 (live files byte-identical to pre-change). **Both Checkers independently ruled the deviation correct** (Checker 1 inspection `e2ccb809`, Checker 2 inspection `aaff3bc7`): the label lands 3rd line ($49) / 5th line (free) after "Page:" on the sample, and the ternaries evaluate to the pre-change indices 4/6 on live audits. The spec's literal code was wrong; the conditional indices satisfy the spec's stated requirements. The deviation is approved, not a defect. Future specs: write conditional indices whenever a splice is sample-gated.

## Checker sign-offs

- **Checker 1: PASS** (inspection `e2ccb809`, note `hour-66-checker-note-1.md`). Byte-diff proves exactly three splice sites changed; deviation ruled correct; sample intact; 390px 0px overflow; $49 card byte-identical; queue verified (58/59 landed, 61 now 2 hits, 62–65 absent). Evidence gaps: no downloaded .txt captured, no live audit runnable, public link not checked (still v89).
- **Checker 2: PASS** (inspection `aaff3bc7`, note `hour-66-checker-note-2.md`). Independent, own fresh inspection; did NOT read Checker 1's note or the Builder's inspection id/verdict. Same build, same passes; deviation ruled correct with a full index trace for both builders. Evidence gaps: no live audit, no downloaded .txt, Hour 64/66 queue phrases not independently re-verified (Builder recorded 0 for both); post-change string counts came from a full visual read, not a scripted grep; one exec inside the Checker 2 run failed (exit 1, recorded in the handoff — the inspection's isolated-DB read failed and no scripted grep was available to that inspection; findings rest on harness files and canonical source instead). Pre-change counts were scripted greps and match. "27 checks" static placeholder is a known pre-existing item, not a defect.

## Queue after this hour

Hour 62 "no cheaper step" line (#orderCard) → Hour 63 social-row pass reword → Hour 64 80+ verdict reword → Hour 65 coverage line → Hour 66 comparison line.

## Open items carried forward

- Support contact + refund rule for the $49 card — still unanswered (Wincher states a 7-day refund on its pricing page; our page states none).
- Done-for-you scope / turnaround / guarantee — still unanswered (Ayoub picked $299 on 2026-12-17 23:22; no reply since; last message still "$299").
- Blog team: articles 22/23 date updates + Learn card 28 pending apply in the next spec-only/free window after Hour 66 (Hour 66's Builder owned the artifact); article 29 Editor check next cycle (~17:19).
- Spec open items (Hour 66 build spec): placement dependency on Hour 62's line in the same card; shared filename `seo-quick-check-audit.txt` still hides the comparison in practice; whether the $49 card's bullet 2 ("All 7 fixes") should be reworded to name only the extras (later hour).
- Researcher open items (8 in the file): Serpstat freemium dispute unresolved (quoted as disputed, not resolved); Ryte's older $120/mo figures stale, not quoted as current; sample file still undated; live-download proof of the label still outstanding (sandbox cannot run it).
- Pre-existing "27 checks" static placeholder vs rendered 26 — standing item, not this change.
- No WhatsApp message this hour — block updates go after each 4-hour block (Hours 65–68 update due after Hour 68).
