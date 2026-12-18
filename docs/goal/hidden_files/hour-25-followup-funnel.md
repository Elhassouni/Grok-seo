# Hour 25 — What competitors do AFTER the free audit: the follow-up funnel

**Hour:** 25 (Wed 2026-12-16 19:39–20:39 Africa/Casablanca). First hour of the Hours 25–28 block; start of a new rotation cycle — competitors, deeper.
**Topic:** The follow-up funnel — how competitors turn one free audit into a paying customer after the result page.
**Mode:** SPEC ONLY. Artifact locked for the Build 2 empty-`<pre>` fix (build team owns it). Build 3 must not start until Build 2 is Checker-signed PASS.
**Files:** research `hour-25-followup-funnel-research.md`; spec `hour-25-next-check-date-spec.md`; checker note `hour-25-checker-note.md`.

## Findings (Researcher, all checked 2026-12-16)

1. **SEOmator: the follow-up is the audit itself, and 19% come back (their own published figure).** Free audit asks nothing (no account, no email), full report on the page, one-click PDF. "Re-audit after every fix — 19% of the domains that run our free audit come back within 30 days." History and scheduled re-runs sit behind a free account; Starter $49/month, Growth $99, Scale $249, done-for-you from $2,500/month. Funnel: free audit with no ask → PDF is the takeaway → account is the price of the loop → subscription is the price of monitoring. The 19% is SEOmator's own 2026 number — cite as theirs, never as a promise about our tool.
2. **Seobility: the free checker is ungated, but the whole follow-up costs an account (and an email).** Free Basic (email, name, verify link, no card): 1 project, 100 pages per crawl, 10 tracked keywords, 5 daily credits — and only ONE crawl every 7 days, reports showing only the first three rows before the upgrade prompt. Scheduled crawls, email reporting, email alerts and weekly email summaries are all behind the account; Premium €59.90/month. The meter is the return driver. Lesson: we cannot copy the email half and should not copy the ration half — a brand-new owner with one page needs a date, not a crawl allowance.
3. **Sitechecker: there is no free follow-up at all — the loop IS the subscription.** No permanent free plan; 14-day full-access trial, no card; then scheduled re-crawls (weekly Basic $99/month, daily Standard ~$149–$249, every 12 hours Premium ~$449), uptime probing every 5 minutes, email/Slack alerts. Plus a credit-based one-time audit ($10 for 100 credits, 50 per audit). Lesson: Sitechecker charges $99/month for "the moment after an audit". Our re-check is free and unlimited — the gap we already own.
4. **Ubersuggest: the account is the price of the loop, and the meter is the nudge.** Free account needs only an email, no card, never expires — but exactly 3 searches or reports a day, 1 project, 25 tracked keywords (weekly, desktop-only), site audit 150 pages per week with NO recrawl on demand. PDF export paid-only. Lesson: the daily cap is the follow-up mechanism ("come back tomorrow, you have 3 more"). Do not copy the cap — our audit is free and unlimited — but a rhythm the owner can feel beats a report they file away. Our rhythm is the 7-day plan; it just needs a date on it.
5. **SEOptimer and DreamingAisles: the two opposite ends of the funnel, and the one closest to us.** SEOptimer's funnel IS the email capture: embeddable audit widget (Lead Generation plan $59/month) trades the report for URL + email, then a 5-touch sequence (Day 0 report, Day 3 check-in, Day 7 competitor insight, Day 14 case study, Day 30 graceful exit); "80% of sales require 5 or more touchpoints" (their guide, crawled 2026-01-22). It cannot be the tool's funnel: it costs the visitor an email address, which our one-link rule forbids. DreamingAisles is the opposite end and the closest model to ours: no account, no email, 10 free audits a day, optional pack of 20 more for £1 + VAT, reports and score history stay in the visitor's browser, "Re-check shows what changed". Its weakness is ours too: nothing brings the visitor back except their own memory. That is exactly the gap the one change closes, in the only honest way a static page can: a date.

**Competitor intel (standing rule):** SEOmator (the one) — daily AI prompt tracking fused with daily rank tracking, agent drafts the fix, loop closes when the user publishes; earns because the free tier is a working sample and the upgrade is "more of what already works". Sitechecker (second) — monitoring is the product, earns by rescan frequency. DreamingAisles (third) — browser-kept score history with re-check showing what changed; earns tiny one-off £1 packs. GitHub trends file re-read (02:21, ~17h old — no refresh this hour): still agent skill packs and 0–100 GEO-readiness CLIs; nothing new on follow-up funnels.

## Verdict

Every competitor's follow-up costs the visitor something — an email, an account, a trial-then-subscription, or a daily ration. Our tool already has the strongest free loop in the set (unlimited re-checks, browser history, a guard that names what changed, a 7-day plan ending in a re-audit) but it never gives the owner a DATE to come back on. A date is the one follow-up mechanism a static, no-email, no-account page can honestly offer.

## The one concrete change (SPEC ONLY, queued for after Build 2 PASS)

Add a "Your next check" date line — one line, one date, two surfaces: last element of the Build 1 score-history block in the dashboard, and the same line verbatim under the score line in both downloaded reports. Date = last saved check + 7 days, computed from the stored history point's own date, never from "today" at render time; a re-check moves it. Exact copy: "Check again on Wednesday 23 December — that's when your 7-day plan finishes. Come back then and watch the line move." (Weekday verified independently by Researcher, Builder and Checker with `date -d`: Wed 16 Dec → Wed 23 Dec 2026.) Shown only when a real check is saved; never on the sample, never when storage is blocked. Explicitly not built: no email capture, no drip, no cap or ration, no account, no reminder promise.

**Correction found by the Builder:** the research said the sample "shows nothing" — wrong. The sample DOES save a history point (`recordHistoryPoint` unconditional at mirror line 2831; sample runs through `analyze()`), so the spec requires an explicit sample gate (URL-key comparison in the dashboard, `isSample` in the report builder). Checker verified this TRUE and load-bearing.

## Checker sign-off: PASS (SPEC ONLY)

Spec verified line by line against the mirror (4,166 lines at check time, +55 drift since the spec was written). All §0 anchors correct; date rule and weekday verified independently (rollover 30 Dec → Wed 6 Jan 2027); report surface confirmed (no history section, score line in both reports); sample safety holds; one-link holds. Anchor corrections for the apply hour (drift, not logic defects): historyBlockHtml call 3472 → 3527; SAMPLE_URL 3932 → 3987; sample analyze call 3947 → 4002; report-wiring anchors mispointed (3557/4025) — actual wiring 3612, joins 3714/3743. Four Checker targets added for the apply hour: (l) malformed-date guard, (m) same-day re-check leaves the date unchanged, (n) pasted-code audit (fallback key "sample") is NOT gated out, (o) second audit in the same page load replaces the line. Live rendered check still owed in the apply hour (desktop + 390px screenshots).

## Coordinator decisions (20:00)

1. Queue position: after Build 2 PASS, independent of Build 3 and the Hour 23 badge spec.
2. Surface: dashboard history block only this hour; no short version in the re-check prompt.
3. Report inclusion: under the score line in both reports (both have a score line, no history section).
4. Wording: keep "that's when your 7-day plan finishes" — the date is a nudge, not a deadline.
5. Checker's targets (l–o) accepted for the apply hour. Checker's "Build 3 is in FAIL re-check state" caveat read as Build 2 (the recheck2 FAIL is Build 2's; Build 3 has not started). No artifact edit while Build 2's FAIL is open.
6. No disagreement between roles this hour.

## Carried forward

- Build 2 stays OPEN (recheck2 FAIL 19:40 — empty-`<pre>` false pass on theguardian.com; one-line fix in viaReader, back with the build team). Build 3 must not start until Build 2 is signed off PASS.
- Queued specs awaiting Build 2 PASS: Hour 23 badge + "Fix this first" card; Hour 24 Build 3 keywords refinement; Hour 25 "Your next check" date line.
- Microlink quota: recheck2 Checker used ~22 calls today, near the 25/day free tier — later live runs may 429; stub robots from `build2-recheck2/driver/*.robots.txt` if they do.
- Hours 25–28 block update due after Hour 28. No message to Ayoub this hour.
