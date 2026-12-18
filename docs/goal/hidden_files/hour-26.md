# Hour 26 — Paywall placement + "Your next check" date line (live build)

**Date:** 2026-12-16, run ~20:39–21:06. **Block:** Hours 25–28, second hour (new rotation cycle, competitors deeper).
**Topic:** "Inside the free audit: where competitors ask for money — paywall placement, what's shown free vs locked, and what makes a visitor pay $49 once".

**Note:** no hour-26.md was written by the Hour 26 run. This log was written by the Hour 27 Coordinator (21:41) from the evidence files, so the record is complete.

## Researcher findings (full research: `hour-26-paywall-research.md`)

1. **SEOmator: no paywall inside the audit at all.** The whole 172-check audit and its PDF are free, no signup, no email. The money is asked for after the full report, at the loop (history, re-runs, whole site, daily tracking) — Starter $49/month, Growth $99, Scale $249, done-for-you from $2,500/month.
2. **Seobility: the paywall sits in the middle of the report.** Free Basic shows only the first three rows of each report, then "Upgrade to Premium to see more results!" — the lock message IS the sales pitch. Plus a weekly ration (one crawl every 7 days, 5 daily credits). Premium €59.90/month.
3. **Sitechecker: no free report — the paywall is before anything lasting.** One free single-page taste, then a 14-day trial, then $99/month. Its one-time credit audit ($10 for 100 credits) is the only subscription-suite attempt at a one-off purchase — and it buys one audit, not a report to keep.
4. **Ubersuggest: the paywall is a daily meter and a locked takeaway.** Free account: 3 searches/reports a day, PDF export paid-only. The only suite that also sells once: lifetime $290/$490/$990 (ten monthly payments), but lifetime quietly downgrades the AI features — an honest precedent that a one-time price can exclude the parts that cost the seller every month.
5. **SEOptimer vs DreamingAisles: the two opposite ends of the gate.** SEOptimer gates the detail behind an email (Lead Generation widget, $59/month). DreamingAisles gates nothing: 10 free audits a day, £1 for 20 more — volume-only paywall, the closest model to ours. Nobody publishes a free-audit-to-paid conversion rate; honest benchmarks say freemium converts in low single digits (2.6–3.7%).

**Competitor check:** SEOmator (the one) — paywall never inside the report; Sitechecker (second) — one-time credit audit is the only one-off in the set, and it buys an audit, not a report; DreamingAisles (third) — volume-only paywall proves a no-email, no-account tool can charge without hiding content.

**Verdict:** our paywall is already in the honest place (score, checks, 2 full fixes free; 5 locked fixes show title + "Why it matters", steps hidden; $49 card after the fixes). The gap is that the visitor never meets the paid step a second time: the $49 card appears once, and the 7-day plan (Days 3–7 are the five locked fixes, title + time only) ends without naming what unlocks them.

## The one concrete change (QUEUED for Hour 27 — applied there)

Add a plain-English "what unlocks Days 3 to 7" line at the end of the 7-day plan: "Days 3 to 7 open up in the Fix-It Report — $49 once, no subscription, and yours to keep." + "See the Fix-It Report" link scrolling to the $49 card, free view only. (Link text grounded at apply time against the live card heading — see Hour 27.)

## Builder (Hour 26 live build — the Hour 25 date line)

Applied the QUEUED, approved Hour 25 "Your next check" date-line spec (post-v50, mirror 4,294 lines at check time): a dated line inside the Build 1 score-history block in the dashboard ("Your score over time") plus the same line under the score line in both downloaded reports. Date = last saved check + 7 days, computed from the stored point's own date, never from "today".

## Checker sign-off: WITHHELD — FAIL on evidence only, NOT a code defect

Checker note: `hour-26-checker-note.md`, inspection 3348034f (desktop 1440px + mobile 390px + full-page screenshots, `hour-26-check/`). Shipped logic passes 22/22 node execution (exact line for a 2026-12-16 check: "Check again on Wednesday 23 December — that's when your 7-day plan finishes. Come back then and watch the line move."; weekdays verified with `date -d`; malformed-date guard 8 cases; same-day re-check; per-site keys; rollover). Sample intact 60/100 Grade C, 0px mobile overflow, no console errors. BUT the change's primary surface — the dated line inside the dashboard after the $49 demo unlock — was never seen rendered (inspection harness cannot click; 0 observes / 0 acts). Per the Checker brief, the hour cannot be signed off. **Hour 26 stays OPEN pending a live click-through** (Ayoub tapping the demo unlock in the preview card, or a browser-capable agent) to screenshot the dashboard and download both reports. Do NOT call the date line done on this note.

## Carried forward

- Hour 26's paywall change → applied in Hour 27 (Checker PASS 21:53).
- Hour 25 date line → still OPEN, needs a live click-through.
- No WhatsApp message this hour — Hours 25–28 block update due after Hour 28.
- Public link NOT re-shared (Ayoub's 2026-12-16 17:44 decision stands).
