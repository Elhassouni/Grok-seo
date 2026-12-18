# Hour 3 Log — Sitechecker (competitors, how they work)

**Sprint:** 24-hour SEO SaaS sprint, Tue 2026-12-15 19:39 → Wed 2026-12-16 19:39 Africa/Casablanca
**Run time:** Tue 2026-12-15 21:41 Africa/Casablanca
**Topic:** Sitechecker — what a visitor sees first, what is free, what is hidden behind signup
**Sources (checked 2026-12-15):**
- https://sitechecker.pro/on-page-seo-checker/ (own free checker page, read live 2026-12-15 21:42 UTC)
- https://help.sitechecker.pro/article/70-how-to-use-site-audit (help centre, updated 26 May 2025)
- https://sitechecker.pro/seo-site-audit/ (audit tool page)
- https://www.serplark.com/blog/best-seo-checker-tools/ (comparison, prices verified 30 Nov 2026)
- https://reviewgalore.com/reviews/sitechecker (review, prices from Sitechecker homepage captured 6 Nov 2026)
- https://aff.cmz.web.id/reviews/sitechecker-review-2026 (review, updated 28 May 2026)

## Findings

1. **One URL in, no signup, free one-page check.** The free SEO checker runs on a single pasted URL with no account. The full-site audit (300+ issues, affected URL list) is behind a trial — the free check is the funnel, depth is the paywall, same pattern as SEOptimer and Seobility.
2. **The score is explained as plain arithmetic on the page itself.** "Each page has 100 points. And we deduct the cost of each error from those 100 points." The visitor is told exactly how the number is worked out — no black box.
3. **Issues split into four tiers, and only two move the score.** Criticals and Warnings affect the Website Score; Notices and Opportunities do not. A visitor instantly knows which problems actually cost points and which are just nice-to-haves.
4. **Every issue comes with a step-by-step solution, not just a label.** The report gives "detailed, step-by-step solutions for each one", plus a "View issue in code" view showing the exact location of the problem. The fix is the product, not the diagnosis.
5. **The paid plans are the most expensive of the three checked so far, with no free plan.** Basic is $99/month ($83 annual) for 3 sites, Standard $249/month, Premium $449/month (prices from Sitechecker homepage, Nov 2026). One-time audits cost $5 per crawl. The free checker and a 14-day trial are the only free entry — a reminder that our tool's always-free audit is itself a competitive advantage for small businesses.
6. **Free report is still shareable.** Even the free check can be downloaded as a PDF summary and its issues copied in one click — the free result is designed to travel (our tool already has Copy/Download report, so this is confirmed, not new).

## What NOT to copy
Sitechecker's service, numbers, testimonials, text, prices-as-claims, and its "300+ issues" framing. Inspiration only.

## Concrete change suggested for SEO Quick Check
**Make each of the top 3 fixes a short step-by-step.** Keep the score out of 100 and the top 3 fixes first with their red "High impact" tags, but under each fix show a "Do this:" list of 2–3 short numbered steps in plain English that a non-technical owner can follow (e.g. open the page editor, change the title, save and check Google). Sitechecker's edge over a one-line "Fix:" is that the visitor leaves knowing exactly what to click. This fits the one-link rule: no new inputs, no signup, same single link in.

**Status:** Edit applied and verified. Inspection d763cb36 (2026-12-15 21:47) confirmed on the sample audit: all 3 top-fix cards each show a red "High impact" tag plus a "Do this:" list of 3 numbered plain-English steps (thin content, city not mentioned, generic description — with the suggested description pasted into step 2). Score 60/100 Grade C, area bars, Google preview, full check list, 7-day plan and Copy/Download buttons all intact; no console errors, no mobile overflow. Screenshot captured in the inspection bundle (captures/render/screenshot-full.png). Not verified in a live render: whether a real-link audit shows the same steps (builder states the steps share the analyze() path used by both sample and real-link audits). Public link still serves the previous version — re-sharing needs Ayoub's explicit ask. No WhatsApp update due this hour (updates go after each 4-hour block; next one after hour 4).
