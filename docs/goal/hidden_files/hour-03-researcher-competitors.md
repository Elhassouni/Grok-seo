# Hour 03 — Researcher Log: Competitors (Sitechecker, SEOmator, Ubersuggest, Semrush, Ahrefs) + Reddit pains + One-page audit anatomy

- **Sprint:** First $1 from SEO SaaS (goal_9843887b9a09), Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
- **Researched:** Tue 2026-12-15, ~21:47 UTC, via live web search and page-text reads (no live browser visits; no prices/scores invented)
- **Rule honoured:** inspiration only — nothing copied from any competitor's service, numbers, testimonials or text. SEO Quick Check stays one-link only: the customer gives only their website link.
- **Note:** a parallel hour-03 file on Sitechecker already exists in this folder (`hour-03-sitechecker.md`); the Sitechecker section below is kept short and cross-refers to it.

---

## 1. Sitechecker (sitechecker.pro)

1. **Free one-page checker, no signup needed for the single-page scan.** Paste a URL, it crawls that page and reports an SEO score (100 minus the cost of each error found), issues grouped by category and importance, with step-by-step fix guides per issue. Full-site audit (300+ issues across all pages) needs a free trial / account. — https://sitechecker.pro/on-page-seo-checker/ (accessed 2026-12-15)
2. **Issues are ranked Critical vs Warnings** — Criticals and Warnings move the Website Score; Notices and Opportunities do not. That severity split is what makes the fix list readable for a non-expert. — https://help.sitechecker.pro/article/70-how-to-use-site-audit (help page, last updated ~568 days before 2026-12-15)
3. **PageSpeed Insights data is built in** — mobile and desktop scores plus lab metrics (FCP, LCP, TBT, CLS, Speed Index) on the same report page. — https://sitechecker.pro/on-page-seo-checker/
4. **Shows first:** the SEO score, then the issues overview, then content optimisation, structured data and PageSpeed. The full-site crawl, affected-URL lists and Search Console metrics are the paywalled depth. — https://sitechecker.pro/on-page-seo-checker/ ; https://help.sitechecker.pro/article/70-how-to-use-site-audit
5. **Lesson for us:** severity labels (Critical/Warning) + a per-issue "how to fix" line are the two things that turn a score into action. Sitechecker proves a free one-page scan can be genuinely useful while the whole-site crawl stays the upsell.

## 2. SEOmator (seomator.com)

1. **Free audit, no signup, no email — the strongest free offer found this hour.** Enter a URL; it renders the page in a real headless browser, runs 172 on-page checks across 16 weighted categories (technical SEO, content, links, structured data, AI visibility, etc.) plus Google Lighthouse scores, in 15–30 seconds. Output: 0–100 score, per-category grades, every failed check explained, one-click PDF report. — https://seomator.com/free-seo-audit-tool (page updated ~91 days before 2026-12-15)
2. **AI visibility is scored in the same run, not a separate product.** Five GEO checks: semantic HTML, parseable content structure, AI-crawler access in robots.txt, an llms.txt reference, and whether JSON-LD matches the visible text. — https://seomator.com/free-seo-audit-tool
3. **Rendering matters:** because it uses a headless browser, JavaScript-injected titles, links and schema are seen — unlike raw-HTML-only checkers, which miss JS-rendered content. A rendered screenshot of the audited page is included. — https://seomator.com/free-seo-audit-tool
4. **What it hides:** full-site crawls (251 checks), the full 398-rule CLI engine, history/comparison and deeper checks sit behind a free account / the CLI tool. The free web audit is one page, deeply. — https://seomator.com/free-seo-audit-tool ; https://funcoding.ai/en/skills/seo-skills/seo-audit-skill/seo-audit-skill/
5. **Lesson for us:** SEOmator is the closest direct model for SEO Quick Check — free, instant, no signup, PDF export, and AI visibility as a first-class section. Its edge over us today: real rendering + Lighthouse + per-category grades. Its honesty note worth copying: the free audit reads one page deeply; whole-site crawling is a different product.

## 3. Ubersuggest / Neil Patel (neilpatel.com/seo-analyzer)

1. **Free audit = URL + a short form, no account creation — but it opts you into marketing emails.** Output: an SEO score, key technical issues, optimisation recommendations, and an introductory view of brand visibility on AI platforms (ChatGPT, Gemini). It is explicitly a one-time snapshot. — https://neilpatel.com/seo-analyzer/ (page updated ~104 days before 2026-12-15)
2. **Site Audit scores 0–100 and sorts problems into errors, warnings and recommendations, ranked by SEO impact and fix difficulty.** Ubersuggest's own guide says aim for 80+ on larger sites, not 100. — https://bizflowai.io/blog/neil-patels-free-website-audit-what-it-does-and-whats (published 2026-12-06)
3. **Free plan (account): 3 searches a day, 1 project, 25 tracked keywords, 150-page weekly site audit.** Paid plans start at Individual $29/month (per multiple 2026 reviews); 7-day free trial requires a card. — https://findalternative.to/ubersuggest/about ; https://getclarityhub.com/ubersuggest-free-plan-review-2026-is-it-enough-for-real-seo-work/ (updated 2026-10-24)
4. **What it hides behind signup:** recurring audits, keyword rankings, backlink monitoring, competitor insights, historical trends and expanded AI visibility data. The free report is a snapshot; continuity is the upsell. — https://neilpatel.com/seo-analyzer/
5. **Lesson for us:** two things to steal (as ideas, not copy): (a) ranking fixes by impact AND difficulty — "quick wins first" is friendlier than impact alone; (b) telling the user plainly that 80+ is a good target, so a 60/100 doesn't feel like failure. And one thing to avoid: the hidden email opt-in — our no-signup promise is a trust advantage, keep it visible.

## 4. Semrush (semrush.com)

1. **No true no-signup audit.** The "free website audit" landing page asks for a domain, then pushes account creation; the full Site Audit (140+ issues incl. AI-search checks, site-health score, prioritised actions) is part of the paid SEO Toolkit, reached via a 7-day trial (card required). — https://www.semrush.com/lp/product-website-audit-1/en/ (accessed 2026-12-15)
2. **But a permanent free account exists, quietly:** $0/month, no card, 1 project, 10 reports a day shared across tools, 10 tracked keywords, 100-page Site Audit per month, limited AI Visibility features. Tested hands-on 2026-11-19. The interface constantly pushes the paid trial — staying free means never clicking those buttons. — https://okalance.com/en/semrush-free-account/ (tested 2026-11-19, limits re-read 2026-11-27) ; https://chatseo.app/blog/is-semrush-free (limits checked 2026-10-31)
3. **16+ single-query tools need no account at all** (SEO Checker, Website Authority Checker, Traffic Checker, Backlink Checker, AI Visibility checkers for ChatGPT/Perplexity/Gemini, AI Overviews). These are samples, not the suite. — https://thestacknotes.com/posts/semrush-free-tools/ (published 2026-11-21)
4. **First paid plan: Pro $139.95/month** (7 days free, then $139.95/mo). That price gap is the whole opportunity for a small, cheap tool: Semrush is built for teams/agencies, not a bakery owner. — https://www.semrush.com/lp/product-website-audit-1/en/ ; https://okalance.com/en/semrush-free-account/
5. **Lesson for us:** Semrush shows first a "site health score + prioritised action items" — same shape as ours — but everything real needs an account and the funnel is trial-heavy. Our positioning writes itself: the audit Semrush teases, with no account, no card, no trial trap. Do not try to match its depth (backlinks, rankings, keywords need its index); win on instant + honest.

## 5. Ahrefs — Ahrefs Free (formerly Ahrefs Webmaster Tools)

1. **The most generous genuinely-free audit, but with a hard gate: it only works on sites you can prove you own** (DNS record, HTML file, meta tag, or Google Search Console connection). You cannot audit a competitor's or a client's site without access. — https://ahrefs.com/blog/awt-website-crawler/ (updated ~4 days before 2026-12-15) ; https://finodeal.com/ahrefs-webmaster-tools-review/ (hands-on test 2026-10-08)
2. **Site Audit: 170+ technical and on-page issue types, 5,000 crawl credits per project per month, unlimited projects.** Issues split into Errors / Warnings / Notices; the Overview page shows a health score and the top issues first. Extras: 3 months of crawl history, crawl comparison, internal-link opportunities, and real backlink/keyword/traffic metrics per URL. — https://ahrefs.com/blog/awt-website-crawler/ ; https://www.cysoro.com/blog/ahrefs-webmaster-tools/
3. **A real-site test scored 80/100 ("Good")** after crawling 148 URLs and finding 429 issues (37 errors, 297 warnings, 95 notices) — a reminder that a big issue count and a decent score coexist, and that raw counts scare owners needlessly. — https://finodeal.com/ahrefs-webmaster-tools-review/
4. **What it hides:** everything about other people's sites (Keywords Explorer, Content Explorer, competitor data, rank tracking) needs a paid plan; cheapest paid plan is Starter $29/month (Lite $129/month per pricing page checked 2026-11-24). — https://saascritique.com/reviews/ahrefs-webmaster-tools/ (checked 2026-11-24)
5. **Lesson for us:** Ahrefs Free is the tool a site owner graduates to once they verify ownership — it is not a competitor for a first, instant, no-signup check of any URL. The gap we own: "check any site in seconds, no verification, no account." Also note its Overview-page pattern — health score + top issues first, detail below — which matches our top-3-fixes-first design and validates it.

---

## 6. Reddit pains — r/SEO, r/smallbusiness, r/marketing (via round-ups of the actual threads)

1. **The #1 question is "how long does SEO take?" and the #1 mistake is quitting too early.** Consensus across threads and guides: first movement around month 3, meaningful results in 3–6 months, steady leads in 6–12 months; Google itself says 4 months to a year. Owners who expect leads in weeks conclude "SEO doesn't work" and stop at month 2–3, just before compounding starts. — https://sorttheclicks.com/is-seo-worth-it-reddit/ ; https://rushilo.com/blog/how-long-seo-new-website ; https://www.workwithjojo.com/blog/5-milestones-showing-how-long-seo-takes-to-work-for-a-small-business (2026-12-12)
2. **Deep cynicism about SEO sellers.** r/SEO and r/smallbusiness threads are full of owners "five months and thousands in with nothing to show"; standing advice is "never hire anyone who approaches you on Reddit". Red flags named repeatedly: guaranteed rankings/deadlines, bought-link packages, vague monthly reports, upselling after failure. Green flags: realistic timelines stated up front, itemised monthly reporting, case studies with numbers. — https://sorttheclicks.com/is-seo-worth-it-reddit/
3. **The most common on-site mistakes owners keep making:** targeting keywords too competitive for their site's authority; putting every service on one page instead of one page per service; slow, heavy sites (especially on mobile); missing/duplicate titles and meta descriptions; inconsistent business name/address/phone across the web; buying cheap backlinks; changing URLs in a redesign without redirects; and a badly built site that no amount of "SEO sprinkled on top" can rescue. — https://ahdigital.org/blog/seo-for-small-business/ ; https://thingsofmarketing.com/blog/seo-for-small-business/ ; https://contestudios.com/small-business-seo-strategies/
4. **What owners actually want to measure early:** in the first 90 days, track crawl coverage and indexing in Search Console, impressions (even without clicks), and technical errors fixed — not revenue. Impressions move before clicks, clicks before enquiries. Judging by enquiries only makes months 2–6 feel like failure. — https://www.aergos.ai/blog/why-small-business-seo-fails-first-90-days ; https://zenweb.my/blog/seo-expectations-owners/
5. **Local is where small businesses can win fast:** local trades/services outside big metros see first meaningful results in 2–4 months; long-tail, low-competition keywords (~1,000 searches/month) are the ones small sites can rank for in 3–6 months without big link budgets. — https://authenticdigitalsolutions.com/blog/how-long-does-seo-take ; https://www.strategyc.io/blog/does-seo-work-for-small-business

## 7. What makes a good one-page SEO audit — and what a one-link tool can honestly check

**The standard check set (converging across 2026 checklists):**

1. **Crawlability/indexing:** robots.txt exists and doesn't block important pages; XML sitemap exists, is listed in robots.txt, contains only live canonical 200 URLs; no accidental `noindex`; self-referencing canonical. — https://www.cybx.space/blog/technical-seo-audit-checklist (published 2026-12-09) ; https://www.codeisland.it/guides/seo-audit-checklist/ (updated 2026-12-12) ; https://obelixagency.com/blog/technical-seo-audit-checklist/ (updated 2026-11-21)
2. **On-page:** unique title ~50–60 chars with the main phrase near the start; unique meta description ~140–160 chars that sells the click; exactly one H1 stating the page topic; logical H2/H3 outline; short readable lowercase hyphenated URL. — https://spiderhead.dev/blog/seo-checklist (updated 2026-10-07) ; https://obelixagency.com/blog/technical-seo-audit-checklist/
3. **Speed/mobile/security:** Core Web Vitals pass — LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (mobile measured); viewport meta tag, no horizontal scroll, readable text without zoom; HTTPS everywhere, valid certificate, no mixed content; HTTP→HTTPS and www/non-www 301 in one hop. — https://www.cybx.space/blog/technical-seo-audit-checklist ; https://seo.morevision.ai/blog/technical-seo-audit-checklist-2026
4. **AI visibility (GEO) — the 2026 addition:** AI crawlers allowed in robots.txt (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot — note GPTBot is training, OAI-SearchBot is search; blocking one doesn't block the other); llms.txt present and valid; semantic HTML with one H1; JSON-LD schema that matches visible text; answer-first text in the first 60–80 words; content readable without JavaScript. Honest caveat: llms.txt is optional and there is no solid evidence Google/ChatGPT use it for answer generation — treat as preparation, not a ranking lever. — https://dev.to/uaedesk/the-12-point-ai-search-geo-checklist-why-chatgpt-perplexity-skip-most-sites-efe ; https://getnamedrop.ai/en/blog/geo-audit-checklist-12-checks-before-you-touch-your-content ; https://www.weber-media.com/en/insights/geo-audit-checklist-2026
5. **Fix order (universal):** first anything that blocks indexing (robots.txt, noindex, wrong canonicals, broken redirects), then titles/descriptions/headings, then speed/mobile, then content and links. — https://obelixagency.com/blog/technical-seo-audit-checklist/

**What a one-link tool CAN honestly check (fetch one URL + its robots.txt/sitemap):** title, meta description, H1–H3 structure, canonical, robots meta, HTTPS, redirect chain, robots.txt + sitemap presence, JSON-LD presence/validity, Open Graph/Twitter tags, image alt coverage, word count/readability, viewport tag, AI-crawler rules in robots.txt, llms.txt presence, internal/external link health on that page.

**What it must NOT pretend to check:** actual Google rankings or keywords (needs Search Console / an index), backlinks (needs a link index), whether the page is actually indexed (needs Search Console — a sitemap existing is not proof), real-user speed (lab scores only, without PageSpeed API), whole-site issues (one page ≠ the site), local rankings / Google Business Profile, or whether ChatGPT/Perplexity actually cite the brand (needs prompt testing over time). Every one of these needs data a single URL fetch cannot see — claiming them would be exactly the kind of over-promising Reddit warns owners about.

---

## ONE concrete change suggested for SEO Quick Check

**Add a one-line "What this score means" honesty strip under the score, with a realistic timeline.**

Concretely: under the 0–100 score, add a short plain-English line tied to the score band — e.g. for a mid score: "Your page's basics are mostly in place. Fixing the 3 items above usually takes a day; Google typically needs 3–6 months to show the benefit — check back monthly." Plus a small "We can only see this one page" note listing what the audit cannot see (rankings, backlinks, whether Google has indexed it).

Why this one change: (a) it directly answers Reddit's #1 pain — the timeline question every small business owner asks — and positions the tool as the honest one among sellers who promise page one in 30 days; (b) it costs nothing technically (static text per score band, no new data needed); (c) it fits the one-link rule — no new inputs, no signup; (d) it differentiates from Ubersuggest (which hides behind email opt-in) and Semrush/Ahrefs (which need accounts/verification) by making trust the feature; (e) it sets up the 7-day plan and repeat-audit habit honestly — "check back monthly" is a reason to return.

---

## Sources (all accessed 2026-12-15 via web search / page-text reads)

- Sitechecker free checker: https://sitechecker.pro/on-page-seo-checker/
- Sitechecker Site Audit help: https://help.sitechecker.pro/article/70-how-to-use-site-audit
- SEOmator free audit: https://seomator.com/free-seo-audit-tool
- SEOmator CLI/skill reference: https://funcoding.ai/en/skills/seo-skills/seo-audit-skill/seo-audit-skill/
- Neil Patel free SEO checker: https://neilpatel.com/seo-analyzer/
- Neil Patel audit review: https://bizflowai.io/blog/neil-patels-free-website-audit-what-it-does-and-whats (2026-12-06)
- Ubersuggest review/limits: https://findalternative.to/ubersuggest/about ; https://getclarityhub.com/ubersuggest-free-plan-review-2026-is-it-enough-for-real-seo-work/ (updated 2026-10-24)
- Semrush audit landing page: https://www.semrush.com/lp/product-website-audit-1/en/
- Semrush free account tested: https://okalance.com/en/semrush-free-account/ (tested 2026-11-19)
- Semrush free limits: https://chatseo.app/blog/is-semrush-free (checked 2026-10-31) ; https://thestacknotes.com/posts/semrush-free-tools/ (2026-11-21)
- Ahrefs Free crawler: https://ahrefs.com/blog/awt-website-crawler/
- Ahrefs Free reviews: https://finodeal.com/ahrefs-webmaster-tools-review/ (tested 2026-10-08) ; https://www.cysoro.com/blog/ahrefs-webmaster-tools/ ; https://saascritique.com/reviews/ahrefs-webmaster-tools/ (checked 2026-11-24)
- Reddit sentiment round-up: https://sorttheclicks.com/is-seo-worth-it-reddit/
- SEO timelines: https://rushilo.com/blog/how-long-seo-new-website ; https://www.workwithjojo.com/blog/5-milestones-showing-how-long-seo-takes-to-work-for-a-small-business (2026-12-12) ; https://authenticdigitalsolutions.com/blog/how-long-does-seo-take ; https://zenweb.my/blog/seo-expectations-owners/
- Small-business mistakes: https://ahdigital.org/blog/seo-for-small-business/ ; https://thingsofmarketing.com/blog/seo-for-small-business/ ; https://contestudios.com/small-business-seo-strategies/ ; https://www.aergos.ai/blog/why-small-business-seo-fails-first-90-days ; https://www.strategyc.io/blog/does-seo-work-for-small-business
- Audit checklists: https://spiderhead.dev/blog/seo-checklist (updated 2026-10-07) ; https://www.cybx.space/blog/technical-seo-audit-checklist (2026-12-09) ; https://www.codeisland.it/guides/seo-audit-checklist/ (updated 2026-12-12) ; https://seo.morevision.ai/blog/technical-seo-audit-checklist-2026 ; https://obelixagency.com/blog/technical-seo-audit-checklist/ (updated 2026-11-21)
- AI visibility / GEO: https://dev.to/uaedesk/the-12-point-ai-search-geo-checklist-why-chatgpt-perplexity-skip-most-sites-efe ; https://www.weber-media.com/en/insights/geo-audit-checklist-2026 ; https://getnamedrop.ai/en/blog/geo-audit-checklist-12-checks-before-you-touch-your-content ; https://sanbi.ai/blog/geo-audit-checklist-roadmap ; https://geotoolkitai.com/blog/geo-readiness-checklist (updated 2026-12-05)
