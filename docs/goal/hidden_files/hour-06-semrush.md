# Hour 6 Log — Semrush (competitors, how they sell)

**Sprint:** Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
**Run time:** Wed 2026-12-16 00:41– Africa/Casablanca
**Topic:** Semrush — the 2nd competitor in Hours 5–8 (Ubersuggest, Semrush, Ahrefs)
**Sources (checked 2026-12-16):**
- https://www.semrush.com/lp/website-audit-1-ent/en/ (Semrush free website audit landing page, crawled <2h before 00:41)
- https://fruitpunch.ai/review/semrush (review, prices quoted from vendor page 30 Nov 2026)
- https://www.singlegrain.com/resources/semrush-review/ (review, updated 10 Dec 2026)
- https://hypergl.com/blog/semrush-pricing (pricing read on semrush.com 16 Nov 2026, re-checked 13 Dec 2026)
- https://thestacknotes.com/posts/semrush-free-tools/ (published 21 Nov 2026)
- https://okalance.com/en/semrush-free-account/ (free account tested 19 Nov 2026, limits re-read 27 Nov 2026)
- https://marcodiversi.com/blog/semrush-site-audit/ (walkthrough, crawl limits read 17 Oct 2026)
- https://briskpick.com/semrush-site-audit-review-2026-i-ran-it-on-12-websites-heres-what-happened/ (ran on 12 sites)

## Findings

1. **Free is a permanent capped slice, never a clock.** Semrush's free account is $0, no card, no expiry: 1 demo project, 10 reports a day across the main tools, a 100-page site audit a month. The paid conversion comes from hitting a limit, not from a timer running out. The 7-day trial is a separate thing: it needs a card and auto-converts to paid unless cancelled through a form with an emailed confirmation link that expires after 24 hours. Our tool already works the free way (2 free fixes, no expiry, no signup) — the lesson is to keep saying so plainly, and never to copy the trial trap.
2. **Sixteen single-question checkers sit outside the paywall with no signup at all.** Semrush keeps no-account tools for one question each: SEO Checker, Website Authority Checker, Traffic Checker, Backlink Checker, plus three AI-search checkers (ChatGPT / Perplexity / Gemini exposure, Google AI Overviews, AI traffic). Each answers one question about one domain and saves nothing between visits. That is exactly our model — one link in, one answer out, no account — and it confirms the free audit itself is the marketing: every check is a lead magnet, with no email gate before the answer.
3. **The score comes with a plain-English meaning table, not just a number.** Semrush's own getting-started checklist explains Site Health in words: below 50% is dangerous technical issues, 50–70% is below the industry average, 70–90% has potential for improvement, over 90% is the top 10%. Our tool shows 60/100 and Grade C, plus the "How your score is worked out" strip from Hour 4 — but nothing that translates the grade into what it means for the owner's business in one sentence. That translation is the missing line.
4. **Every issue carries "why it matters" and "how to fix it".** Semrush sorts issues into Errors / Warnings / Notices, each with a why-it-matters and a how-to-fix, so the report reads as a to-do list, not a wall of jargon. Our fix cards already have "Do this:" steps (and points won back from Hour 4, effort labels from Hour 5); the gap is only on the score itself, which has no "why it matters" line.
5. **The paywall is depth, history and tracking — the diagnosis is free, and the ladder is priced by size, not features.** Free $0 → SEO $139/month → Starter $199 → Pro+ $299 → Advanced $549 (monthly; annual billing saves up to 17%), sized by websites monitored (5 / 5 / 15 / 40) and keywords tracked daily (500 / 500 / 1,500 / 5,000). Extra users cost $45–$100 a month each. The jump from free to paid is $0 to $139 a month. Our $49 is a single payment, not a subscription — genuinely cheaper than one month of Semrush — and that contrast is the selling point, already noted in Hour 5 for a later sales hour, not built now.
6. **Two scores side by side: Site Health and AI Search Health.** Semrush's 2026 audit page shows both scores together, including whether AI crawlers (OAI-SearchBot, PerplexityBot) are blocked and whether llms.txt exists. AI visibility checks belong to Hours 13–16 ("what makes a good audit") — noted here, not built now.

## What NOT to copy
Semrush's service, numbers (10M marketers, 140+ checks, 29.2B keywords, $139–$549 prices), testimonials, text, its "10M marketers" trust line, or its trial mechanics. Inspiration only.

## Concrete change suggested for SEO Quick Check
**A one-line "What your score means" sentence under the score and grade.** Inspired by Semrush's Site Health meaning table: one plain-English sentence that translates the grade for the owner (e.g. for the 60/100 Grade C sample: "An average site — a few things are holding it back. Fix the 2 things below first."). One line, no new inputs, no signup, same single link in. It makes the score feel real to a non-specialist instead of leaving them to guess whether C is good or bad.

## Status
- Inspection 19f90ffc (completed 00:47) found the score area ALREADY has the plain-English meaning line: "OK, but Google is missing you. Fix the 2 things below first." under 60/100 Grade C, plus a 4-band scale (60–79 band highlighted) and a "What this score means" section. So the Semrush-inspired change suggested above is already in the tool — no duplicate edit.
- Same inspection: dashboard effort labels are in the current source (renderDashboard emits impact + "About N min" + "Quick win" tags on every row) but NOT visually confirmed — last dashboard captures (23:35) predate the labels. Ticking Day 1 has a correct code path (predicted 1 of 7 · 14%) but no captured screenshot shows a ticked box or moved bar. The inspection subagent could not operate a live browser for the click/tick/scroll sequence.
- Same inspection: mobile sticky "Copy 2 free fixes" bar transiently covers dashboard rows at the viewport bottom while scrolling (Day 3 and Day 6 rows, a "How to check it worked" box, in 23:35 mobile captures). Source has 96px bottom padding on .results.show vs ~68px bar, so content at the very end should clear it; no max-scroll capture proves a row is never permanently hidden. Fix only if proven hidden at max scroll.
- Inspection ab90be15 (completed 00:49) confirmed: the page does NOT state, attached to the 2 free fixes, that they never expire / need no account / no card / are free forever. Closest assurances are scattered (hero "No account. No email.", hand-off "No signup, no email wall", hidden FAQ "Yes, free, with no signup and no card."). The "What this score means" section already exists, so no duplicate was added.
- **Change applied and verified:** edit succeeded (only index.html line 545 changed). Inspection 9c7350a0 (00:49 audit) confirmed the sentence renders directly under "Your 2 free fixes", before "Fixes are in impact order…", in rendered text, ARIA snapshot and full-page screenshot (audits/2026-12-16T00-49-41Z-905424479/screenshot-full.png). Document grew by only 83 characters. Sample audit still Sunrise Bakery 60/100 Grade C, +6/+8 = about +14 points, $49 card unchanged, one-link-only input unchanged.
- Public link still serves the previous version — re-sharing needs Ayoub's explicit ask.

## Still open
- Hour 5 open item: no post-unlock visual capture of the current build exists yet; inspection 19f90ffc should close this.
- Sticky "Copy 2 free fixes" button overlays bottom dashboard rows on mobile (Hour 5) — minor, for a later hour.
- Price-anchor line ("$49 once" vs monthly subscriptions) noted in Hour 5 for a later sales hour — not built now.
- AI visibility checks belong to Hours 13–16 — noted, not built now.
- Ahrefs is next (Hour 7).
