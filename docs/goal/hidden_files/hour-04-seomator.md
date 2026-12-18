# Hour 4 Log — SEOmator (competitors, how they work)

**Sprint:** Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
**Run time:** Tue 2026-12-15 22:41–22:47 Africa/Casablanca
**Topic:** SEOmator — the 4th competitor in Hours 1–4 (SEOptimer, Seobility, Sitechecker, SEOmator)
**Sources (checked 2026-12-15):**
- https://seomator.com/free-seo-audit-tool (read live 2026-12-15 22:42 UTC)
- https://seomator.com/pricing (search result, crawled <1h before 22:41)
- https://elbeyoglu.com/seomator-seo-audit-open-source/ (founder's post, 20 Nov 2026)
- https://checkengineseo.com/vs/seomator-alternative/ (comparison, sources read 24 Nov 2026)
- https://shila.so/blog/seo-audit-tools (comparison, vendor pages checked 15 Oct 2026)

## Findings

1. **One URL in, free, no signup — and the score is published, not a black box.** The free audit renders the page in a real browser, runs 172 checks across 16 weighted categories, and the category weights are published on the page itself (Core SEO 15%, Content 12%, Performance 12%, Links 8%, Images 8%, Security 8%, Accessibility 6%, Structured data 6%, Social tags 5%, E-E-A-T 5%, URL structure 4%, Mobile 3%, rest split across HTML/redirects/AI/i18n). The visitor is told exactly how the number is worked out.
2. **Fixes are ranked by the points each one wins back.** The founder's rule: "the report must say what to change, not just what your score is", and the fix list is ordered by how many points each fix returns. A warning on every page can outrank a failure on one page. Our tool already orders by impact; SEOmator's extra step is showing the points at stake per fix.
3. **AI visibility is a scored category in the same run, not a separate product.** Five checks: semantic HTML, parseable content structure, AI-crawler access in robots.txt, an llms.txt reference, and whether JSON-LD matches the visible text. It fails on 54.6% of audits in 2026 — the most-failed new category. This is the audit category that did not exist two years ago.
4. **The free report is built to be believed, with its own numbers.** SEOmator publishes aggregates from 100,000+ audits (Jan–Jul 2026): median score 71/100 (C+), only ~7% earn an A; most-failed checks are LCP over 2.5s on mobile (58.4%), missing/duplicate meta description (52.4%), images missing alt text (51.8%). The numbers are theirs, from their own engine — a reminder to never borrow another tool's stats, only the idea of showing your work.
5. **The paywall is depth and tracking, not the diagnosis.** Free: one-page audit (172 checks), Lighthouse scores, PDF export, no account. Paid platform (Free $0 / Starter $49 / Growth $99 / Scale $249 a month, 14-day trial no card) adds AI-prompt and keyword tracking, monthly diagnoses, full-site crawls (251-rule engine), audit history and scheduled re-runs. The open-source engine (398 rules, 20 categories, MIT, v8 released 19 Nov 2026) runs free on your own machine. Our $49 one-off Fix-It Report sits below their $49/month — a genuinely different, cheaper offer for a small business that wants a fix, not a subscription.

## What NOT to copy
SEOmator's service, numbers (71 median, 54.6%, 100,000+ audits), testimonials, text, prices-as-claims, and its "172 checks" framing. Inspiration only.

## Concrete change applied to SEO Quick Check
**"How your score is worked out" strip under the score.** Inspired by SEOmator's published weights: the strip says the score starts at 100 and points come off for failed (and some for partly-done) checks, and lists each of the four areas with its share of the 100 points, computed from the tool's existing check weights (sample: 53, 14, 18, 15 — adds to 100). Fits the one-link rule: no new inputs, no signup, same single link in. Also fixed the copy inconsistencies found in inspection 5e5b310b: one suggested title everywhere ("Sunrise Bakery | Fresh Bread, Cakes & Pastries in Austin"), pre-audit example now shows 2 "Fix first" items with the third marked "Locked", sticky button reads "Copy 2 free fixes".

**Status:** Edit applied and verified by the builder (2026-12-15 22:47). Rendered sample still 60/100 Grade C, 2 free fixes, 5 locked fixes, $49 Fix-It Report unchanged. Mobile 390px: 0px overflow, no clipped nodes, no horizontal scrollers; "How your score is worked out" heading confirmed rendering. Google Fonts failed only under the audit egress lockdown, as expected. Public link still serves the previous version — re-sharing needs Ayoub's explicit ask. Verification inspection 6f7e02cc (22:49) confirmed the strip in the full-page screenshot (53/14/18/15 = 100), mobile pass, and the corrected "Fix the 2 things below first" / "Days 1–2 are your 2 free fixes" copy. Screenshots: audits/2026-12-15T22-46-49Z-688455696/screenshot-mobile.png and screenshot-full.png.

## Still open from this hour
- The unlocked dashboard was only ever captured on the previous build (22:03); the current build's DOM hints at the corrected "Copy 2 free fixes" label and the builder's grep confirms it, but no post-unlock visual capture of the current build exists. A fresh artifact.inspect with an unlock click would close this.
- One unnamed blocking-defect / dark-contrast flag in probe telemetry from inspection 5e5b310b could not be located (no element named). Worth one more look in a later hour, not urgent — no visible defect found.
- AI visibility checks (robots.txt AI-crawler access, llms.txt) belong to Hours 13–16 ("what makes a good audit") — noted here, not built now.
