# Hour 5 Log — Ubersuggest / Neil Patel (competitors, how they sell)

**Sprint:** Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
**Run time:** Tue 2026-12-15 23:41–23:47 Africa/Casablanca
**Topic:** Ubersuggest — the 1st competitor in Hours 5–8 (Ubersuggest, Semrush, Ahrefs)
**Sources (checked 2026-12-15):**
- https://ubersuggest.com/en/pricing (read live 2026-12-15 23:42 UTC)
- https://professionalstoolkit.com/articles/ubersuggest-review (review, prices verified Oct–Nov 2026)
- https://professionalstoolkit.com/articles/is-ubersuggest-free (free-plan limits, help article updated Jul 2025)
- https://seomake.com/ubersuggest-pricing (pricing page read 23 Aug 2026)
- https://app-duo.com/en/apps/ubersuggest (updated 17 Nov 2026)
- https://neilpatel.com/blog/is-ubersuggest-worth-it/ (Neil Patel's own review, updated 2026-07-09)

## Findings

1. **The free tier never expires — the limit is volume, not time.** Ubersuggest's free account has no time limit: 3 searches/reports a day, 1 project, 25 tracked keywords (weekly, desktop only), a 150-page weekly site audit, 100 backlinks per site. The paywall is how much you can do, not whether you can start. Our tool already works this way (2 free fixes, no expiry, no signup) — the lesson is to say so plainly, so a visitor never wonders when the free bit runs out.
2. **The paywall is depth, tracking and history, never the diagnosis.** Free users see the audit and the ranked fixes; paid adds more pages crawled (1,000–10,000/week), mobile rank tracking, historical data, PDF export and more projects. The diagnosis itself is free. Our $49 one-off Fix-It Report already follows this shape — the fix, not the check, is what costs.
3. **Fixes are ranked by impact AND effort.** Ubersuggest's dashboard opens on a prioritised list of quick wins, content gaps and code fixes "scored by impact and effort", so a non-specialist gets a backlog, not a wall of errors. Our tool ranks by impact only; a visitor cannot tell at a glance which fix is a 10-minute job and which is an afternoon. Effort is the missing half of the ranking.
4. **A one-time payment is a selling point in itself.** Ubersuggest sells lifetime licences ($290/$490/$990 once) alongside $29/$49/$99 a month, and its pricing page anchors against rivals at $139–$499 a month with the line "Stop paying too much for features that you never use". Our $49 is a single payment, not a subscription — that is a genuine difference from every monthly SEO tool, and worth one plain line, not a comparison table.
5. **Education is bundled with the tool, not sold separately.** Every paid plan includes a 20-hour step-by-step SEO training course plus email support. The tool teaches while it checks. Our 7-day plan and "Do this:" steps already do a light version of this; the gap is only that the plan's times and steps are not visible on the fix cards themselves.
6. **Trust signals sit on the pricing page, not just the homepage.** "Trusted by over 250,000 users" plus Trustpilot reviews (541+ reviews) appear above the price grid. For us, the honest equivalent is not a borrowed number — it is the score strip and "How your score is worked out" already added in Hour 4. No invented user counts.

## What NOT to copy
Ubersuggest's service, numbers (250,000 users, 2.2B keywords, $29–$99 prices), testimonials, Trustpilot quotes, text, or its "Stop paying too much" line. Inspiration only.

## Concrete change applied to SEO Quick Check
**Effort labels on every fix card and dashboard row.** Inspired by Ubersuggest's impact-and-effort ranking: each fix card (2 free + 5 locked) and each dashboard checklist row now shows a small effort label next to the impact tag, using the time already shown in that fix's 7-day-plan day (e.g. "About 10 min"), with "Quick win" on fixes of about 15 minutes or less. Fits the one-link rule: no new inputs, no signup, same single link in. No prices, copy or check names changed.

**Status:** Edit dispatched via artifact.edit 2026-12-15 ~23:47 (builder pending_init). Verification: inspection d0c22e82 (23:48) confirmed on the 23:44 rendered build that all 7 fix cards show "About X min" next to the impact tag, "Quick win" only on the ≤15-min fixes (1, 2, 3, 7), and mobile 390px 0px overflow, no clipped text. A second interaction inspection (3778c140, 23:53) confirmed unlock works (dashboard opens at "0 of 7 fixed · 0%", Day 1 next step) but could NOT visually confirm the dashboard checklist rows' effort tags or the Day 1 tick advancing the bar on the latest build — its only unlocked capture (23:35) predates the labels, and no capture shows a ticked box. Builder verification and source confirm renderDashboard() uses the same shared effortTag() as the fix cards, so the dashboard tags are code-confirmed, not screen-confirmed. Also noted: the sticky "Copy 2 free fixes" button overlays bottom dashboard rows on mobile — minor, for a later hour. Public link still serves the previous version — re-sharing needs Ayoub's explicit ask.

## Still open
- Hour 4 open item carried forward: no post-unlock visual capture of the current build exists yet; a fresh artifact.inspect with an unlock click would close this.
- Price-anchor line ("one payment, not a monthly subscription") noted for a later sales hour — not built now, to keep this hour to one change.
- Semrush is next (Hour 6).
