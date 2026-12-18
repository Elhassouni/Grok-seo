# Hour 2 Log — Seobility (competitors, how they work)

**Sprint:** 24-hour SEO SaaS sprint, Tue 2026-12-15 19:39 → Wed 2026-12-16 19:39 Africa/Casablanca
**Run time:** Tue 2026-12-15 20:41 Africa/Casablanca
**Topic:** Seobility — what a visitor sees first, what is free, what is hidden behind signup
**Sources (checked 2026-12-15):**
- https://www.seobility.net/en/seocheck/ (own checker page, read live 2026-12-15 20:42 UTC)
- https://bunnypick.com/tools/seobility (review, tested on free plan 2 Dec 2026)
- https://saastracker.org/products/seobility (review, prices verified 2026)
- https://utilityseo.com/blog/utilityseo-vs-seobility-seo-checker-comparison (facts from Seobility site, checked Nov 2026)
- https://behindrankings.com/seobility-review/ (review, Jul 2026)
- https://deploysaga.com/posts/seobility-review-audit-rankings-and-ai-visibility-priced-out/ (pricing re-verified 27 Nov 2026)
- https://ranktoolguide.com/seobility-pricing/ (pricing read 20 Nov 2026)

## Findings

1. **One URL in, no registration, ~20 seconds.** The free SEO Checker runs on a single pasted URL with no account — 3 checks a day anonymous, 5 a day with a free account, resetting daily. The free check IS the discovery channel; Seobility has run it ungated for a decade.
2. **Score shown as % with six sub-scores, then a prioritised task list.** Overall score plus sub-scores for meta information, page quality, page & link structure, server configuration and external factors (a test page scored 83% overall, with links at 30% and server at 100%). Tasks are sorted by priority and the highest-impact issues are marked in red.
3. **The score bands are published in plain English on the page itself.** 80%+ = "Strong SEO foundation", 30–79% = "Optimization potential", below 30% = "Critical issues requiring action". A visitor never has to guess what their number means.
4. **AI visibility is now front and centre.** The checker page says it analyses the page for "search engines and AI answer engines" (ChatGPT, Perplexity) — LLM accessibility and citability are a headline feature, not a footnote. Same direction as SEOptimer in hour 1.
5. **The real free plan is generous; the paywall is depth, not the demo.** Basic is free forever: 1 project, 100 pages per crawl, 10 tracked keywords. Premium is $69.90/month (or €59.90) for a full-site audit, rank tracking, backlinks and branded PDF export; PDF export of the checker report is Premium-only. The free check stays fully useful — the paid step is doing it for the whole site, repeatedly.
6. **Scarcity sells the trial, right on the checker page.** When the daily free checks run out the page shows "You have 0 of max checks left today. Start your 14-day trial now!" — the limit itself is the upsell.

## What NOT to copy
Seobility's service, numbers, testimonials, text, prices-as-claims, and its trial/scarcity wording. Inspiration only.

## Concrete change suggested for SEO Quick Check
**Mark every fix with its impact, in red for the highest-impact ones.** Keep the score out of 100 and the top 3 fixes first, but give the top 3 a clear "High impact" tag (red, like Seobility's red-flagged tasks) and give each failing check in the full list its own impact label (High / Medium). A user scanning the report should see instantly which fixes move the score most, without reading every line. This fits the one-link rule: no new inputs, no signup, same single link in.

**Status:** Edit applied and verified. Inspection b64e627d (20:47) confirmed on the sample audit: all 3 top-3 cards show a red "High impact" tag; all 13 failing/needs-improvement checks carry a label (6 High, 7 Medium); all 11 passing checks show no label. Score 60/100 Grade C, counts and 7-day plan intact; no console errors, clipping or overflow. Screenshot captured in the inspection bundle (captures/render/screenshot-full.png). Public link still serves the previous version — re-sharing needs Ayoub's explicit ask.
