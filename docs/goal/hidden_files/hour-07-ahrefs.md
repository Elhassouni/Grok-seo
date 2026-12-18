# Hour 7 Log — Ahrefs (competitors, how they sell)

**Sprint:** Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
**Run time:** Wed 2026-12-16 01:41– Africa/Casablanca
**Topic:** Ahrefs — the 3rd competitor in Hours 5–8 (Ubersuggest, Semrush, Ahrefs)
**Sources (checked 2026-12-16):**
- https://ahrefs.com/pricing?initialInterval=annual (Ahrefs pricing page, crawled <7h before this run)
- https://ursy.com/guides/is-ahrefs-free/ (updated 23 Nov 2026, limits checked 23 Nov 2026)
- https://marketingshot.com/blog/how-to-get-ahrefs-for-free (prices read 10 Oct 2026)
- https://saascritique.com/reviews/ahrefs-webmaster-tools/ (desk review, pages checked 24 Nov 2026)
- https://dev.to/tombakerbuilds/ahrefs-webmaster-tools-in-2026-whats-free-the-limits-and-how-to-set-it-up-24ma (checked against Ahrefs pages 11 Dec 2026)
- https://www.greenred.fr/en/tools/ahrefs-free/ (published 16 Oct 2026)
- https://www.softdesk.io/software/ahrefs (facts checked 10 Dec 2026)
- https://parible.co/tools/ahrefs/pricing (Ahrefs pricing page read 4 Dec 2026)
- https://www.kikomono.com/guides/ahrefs-free-seo-tools-check/ (checked on Ahrefs site 9 Dec 2026)

## Findings

1. **No free trial, no discounts — ever.** Ahrefs' own pricing FAQ: "We never run discounts" and "Ahrefs provides no free trials." The free tier is permanent and capped, not a clock. Our tool already works this way (2 free fixes, no expiry, no signup) — the lesson is the same as Hours 5–6: say the free bit plainly and never copy a trial trap.
2. **Ahrefs Free only works on sites you prove you own.** Site Explorer, Site Audit and Web Analytics in the free account need verification (Google Search Console, DNS TXT, HTML file or meta tag). It never looks at a competitor's site — researching any unverified site needs a paid plan, from $29/month Starter. Our tool checks any link with no verification at all, and never said so in the hero. That is a genuine difference worth one plain line.
3. **18 single-question free tools sit outside the paywall, no signup.** Backlink Checker, SERP Checker, AI Visibility Checker, Website Traffic Checker and others answer one question about one domain, no account. Same model as ours: one link in, one answer out, no account — and it confirms the free check itself is the marketing, with no email gate before the answer.
4. **The paywall is depth, history and tracking — the diagnosis is free.** Free: 5,000 crawl credits/project/month, 1,000 backlinks and keywords visible at once, 1M Web Analytics events. Paid ($29 Starter / $129 Lite / $249 Standard / $449 Advanced, monthly, up to 17% off annually) adds competitor projects, rank tracking, history (6 months to 5 years), credits and add-ons (Brand Radar AI from $199/mo, Traffic Explorer $99/mo, Report Builder $99/mo). Our $49 is a single payment, not a subscription — genuinely cheaper than one month of Lite — and that contrast is the selling point, noted in Hours 5–6 for a later sales hour, not built now.
5. **The audit's Health Score is tracked over time, and every issue carries fix advice.** Ahrefs Free's Site Audit checks 170+ issues, explains how to fix each one, and tracks the Health Score over time. Our tool has fix advice and points won back (Hour 4) and a "Re-check after fixing" prompt, but no score history — that belongs to the dashboard/audit-quality hours, noted here, not built now.
6. **The free tier's data is the same data as paid — subscribers get more of it, not different data.** Ahrefs' FAQ says the tools and data in Ahrefs Free are the same as on paid plans. Our equivalent honest line is the "How your score is worked out" strip (Hour 4): the free audit is the real audit, not a watered-down sample.

## What NOT to copy
Ahrefs' service, numbers (170+ checks, 623M prompts, 16+ years of data), testimonials, text, its "We never run discounts" line, or its verification mechanics. Inspiration only.

## Concrete change suggested for SEO Quick Check
**One trust line under the input: "Works on any website — yours or a competitor's. No account, no email, no verification."** Inspired by Ahrefs Free's verification wall: our tool checks any link with no verification, but the hero never said so. Copy only, no new inputs, no signup, same single link in.

## Status
- Inspection 3e8b41ee (completed 01:43) confirmed the gap: hero says "Paste your link. Find out why Google isn't showing you." with trust line "Just one box. Paste your link, press the button, and get your check in about a minute. No account. No email." — no "any website", "competitor" or "verification" wording anywhere in hero, input area, FAQ or $49 card.
- Edit dispatched via artifact.edit 2026-12-16 ~01:44 (builder pending_init). **Change applied and verified:** edit succeeded (only index.html changed — the line added as a second .reassure paragraph after the "Just one box…" line). Inspection fce87fa5 (completed 01:46) confirmed the line renders verbatim directly under the input, in ARIA snapshot, rendered text and desktop hero screenshot (1440x900); document-text grew 89 bytes, matching the single added line. Hero, input, button, $49 card, 2 free fixes (+6/+8, about +14) and Sunrise Bakery 60/100 Grade C sample all unchanged; clean render, no console errors, no horizontal overflow on desktop or mobile.
- Public link still serves the previous version — re-sharing needs Ayoub's explicit ask.

## Still open
- Hour 5/6 open items: no post-unlock visual capture of the current build exists yet; sticky "Copy 2 free fixes" button overlays bottom dashboard rows on mobile (minor, for a later hour).
- Price-anchor line ("$49 once" vs monthly subscriptions) noted in Hours 5–6 for a later sales hour — not built now.
- AI visibility checks and score history belong to Hours 13–16 — noted, not built now.
- Hours 5–8 close with this hour; Hours 9–12 (Reddit/social pains) are next.
