# Top Competitor Structure Research — SEO Quick Check

**Researcher:** Top Competitor Structure Researcher (research only — no artifact edits, no spec).
**Date fetched:** 2026-12-17, ~18:29–18:31 UTC (19:29–19:31 Africa/Casablanca).
**Method:** `browser.search` to find each exact page, then `browser.open` text fetch of the live page. Text fetch only — no live browser, no clicks, no sign-in, no runs of any tool. Nothing below is claimed as a website visit. Where a page is a JS app shell and the text fetch returned almost nothing, that is recorded as a fetch limit and the structure is taken from search-result guides instead, labelled as such.
**Rules kept:** structure only, never words/design/branding/numbers/testimonials/pricing copied. Headlines below are paraphrased; only short labels are quoted. One-link rule and the $49-quiet-card rule are untouched by this research.
**Prior work read first:** `competitor-match-gap-map.md` (38 rows; top competitors verified 2026-12-17) and `competitor-team/competitor-watch.md` (24h watch, ended 17:17 today).

## DECISION LOGGED 2026-12-17 18:30 (Ayoub) — affects the "our page" baseline only

The Legend question is **decided**: the `Legend` nav item will link to a **separate page** — https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo (the Imran artifact, being rebuilt in parallel as Miro flow diagrams) — **not** to a section on the same page, and the inline Imran review section (114 tiles) will be **removed from seo-quick-check entirely** in the restructure. Competitor research below is unchanged. The "our page" baseline (§7) still records the section as it stands in live v82, with its removal costed: **−384 lines, −4,072 visible characters** (6.4% of lines, 3.7% of visible text). Removing it alone does **not** fix the length problem — the Learn section is the real length driver (see §7).

---

## §1 — Ahrefs (Free audit)

**Fetched:** https://ahrefs.com/seo-audit-tool (89 lines of fetched text) and https://ahrefs.com/free (170 lines), 2026-12-17 ~18:29 UTC.
**Note:** there is **no input box on the audit landing page itself**. The page is a marketing page for the audit; the audit runs inside the app after signup + site verification. The fetch shows no URL form at all — the "tool" on this page is a promise, not a runnable widget.

### Length
- Tool page: 89 lines of fetched text — the second-shortest page in this set. Free-account page: 170 lines. Both feel short: one idea per section, each with a single screenshot, no long-form guide text on the tool page.

### Section order, top to bottom (seo-audit-tool)
1. Hero — headline paraphrase: find and fix 170+ common SEO issues; no install, no advanced knowledge needed. Subline only; no input, no button in the fetched text (signup CTA is in the page chrome / end).
2. "See how well your site is performing" — Health Score overview, one screenshot.
3. "Get a breakdown of all SEO issues" — all-issues report; each issue categorised, importance shown, pages affected counted; one screenshot.
4. "Get help fixing your SEO issues" — per-issue descriptions + affected-URL lists; one screenshot.
5. "Monitor your website with automated SEO audits" — scheduled crawls, email alerts when done, compare crawls over time; one screenshot.
6. "Check who links to you" — backlinks with authority/traffic metrics; one screenshot.
7. "See what keywords you rank for" — keyword rankings vs competitors; one screenshot.
8. FAQ ("Questions? We have answers") — 4 questions, incl. why there is no instant on-page audit (whole-site crawl takes minutes to hours) and the crawl-credit limit.
9. Final CTA — sign up for the free account.

### Free-account page (ahrefs.com/free) — section order
1. Hero — free account; get found in search and AI; "not a trial".
2. "Six tools. Yours to keep." — six tool cards (Site Explorer, Site Audit, Web Analytics, Social Media Manager, AI Content Helper, SEO Toolbar); three need site verification, three do not.
3. Comparison table: Free vs a typical free trial (expiry, card, access, what happens after) + signup button.
4. "Ahrefs Free limits" — plain number list per tool.
5. Paid nudge — Starter plan, one line.
6. Social-proof line — users joined in the last 7 days.
7. FAQ — 4 questions (really free? what is a verified website? upgrade? Webmaster Tools rename?).

### Hero / input / button
- Tool page hero: headline + one-line subline, **no input on the page**. The only action is signing up.
- Free page hero: headline + subline + (in layout, not in fetched text) a signup form/button. No URL input anywhere on either page.

### Where results appear / how long results are handled
- Results live **in the app, not on the landing page**. In-app the report is a dashboard: an overview with the Health Score, an "All issues" list (categorised, severity-ranked, with affected-page counts), per-issue detail pages with fix guidance and affected URLs, and a history view comparing crawls. The landing page shows none of this — only screenshots of it. Length is handled by the app's navigation (separate report views), not by folding on one page.

### CTAs
- Sign up for the free account (repeated: comparison table, end of tool page, end of free page). One paid nudge (Starter plan) on the free page. One "contact us" link inside the FAQ. No download/share CTA on the landing pages.

### Above the fold on a phone (390px) — inferred from source order, not measured
- Tool page: headline + subline + (presumably) signup button; first screenshot below. Free page: headline + subline + signup. **Caveat:** text fetch gives no layout; this is an inference from document order, not a measured fold.

### What makes it feel short
- One idea per screen, one screenshot each, no guide text, no data band, no reviews. The page sells six capabilities in six short blocks and stops.

### Structural steal (structure only)
- **Screenshot-led capability tour:** score → issues list → fix help → monitoring/history → backlinks → keywords, one short block + one image each, in the order a user actually uses them.
- **Free-vs-trial comparison table** as the signup argument (expiry / card / access / what happens after).
- **Results live in a separate app view, not on the landing page** — the landing page stays short because the long report lives elsewhere.

---

## §2 — SEOmator (free audit)

**Fetched:** https://seomator.com/free-seo-audit-tool — **583 lines of fetched text**, 2026-12-17 ~18:29 UTC. The longest competitor page in this set by a wide margin.

### Length
- 583 lines. Feels long because the tool is followed by a full guide: a data band, a 10-chapter numbered guide, audience blocks, a reasons block, a stats band, reviews, a 12-question FAQ and related guides. The tool itself is at the top; everything after it is editorial.

### Section order, top to bottom
1. Hero + tool — headline paraphrase: free audit, check count + AI visibility, in about 30 seconds. Subline: renders the page in a real browser, runs checks across weighted categories, pulls Lighthouse scores, 0–100 score, every failed check explained, PDF report; free, no signup. Trust line: reviewer credit + "no account, no email — the full report renders right here" + aggregate network stats. New GEO-audit promo strip.
2. "How does the free SEO audit work?" — 3 numbered steps (enter URL → render/check/measure → read report, export PDF).
3. Report screenshot with caption (a real audit example, score shown, PDF button visible).
4. "What does the free SEO audit check?" — 8 sub-blocks: check count across weighted categories; AI visibility scored in the same run; Lighthouse scores included; rendered screenshot; every check explained; PDF export; then 3 items marked as free-account unlocks (full-site crawls, history + scheduled re-runs, Search Console integration) + signup button.
5. "Expert review" — founder review, then 6 numbered reading tips (read the grade before the number; start with majority failures; AI-visibility failures; audit the template; re-audit after every fix; benchmark by vertical).
6. Data band — "What 100,000+ audits show": score-distribution chart + ranked list of the ten most-failed checks.
7. "On this page" — table of contents, 10 numbered chapters.
8. Long guide — 10 numbered chapters: what an audit is and isn't; the 16 categories + published weights table; why the audit is free; how to read your score; which issues fail most; AI visibility; turning a report into a fix list; what a single-page audit cannot see; how often to re-audit; from audit score to rankings.
9. "Who is this SEO audit for?" — 3 audiences (agencies, in-house teams, site owners/freelancers).
10. "Why use this free audit tool?" — 5 reasons (report before any ask; AI visibility inside the audit; rendered like Google sees it; readable weighted scoring; a deliverable, not just a dashboard).
11. "How widely is this audit used?" — stats band (sites audited, share of runs that are audits, median score).
12. Reviews — 2 quoted reviews + link to all reviews.
13. FAQ — 12 questions.
14. "Related guides" — 3 article cards.
15. Final CTA band — "See how your website scores" + Get Started button.

### Hero / input / button
- Headline + subline + URL input at the top, run button; report renders **inline on the same page, directly under the input**. The page states this explicitly ("the full report renders right here"). No signup, no email.

### Where results appear / how long results are handled
- Results render in place on the same page: 0–100 score with per-category grades, every failed check explained with what to change, Lighthouse data in the same report, one-click PDF export. No folding/tabs evidenced in the fetch — the report is shown in full, and the page's own length comes from the editorial guide *around* the tool, not from the report. The guide is navigated by the "On this page" table of contents (10 numbered chapters).

### CTAs
- Free-account signup (after the check list, and in the final band). Cross-links to the GEO audit and the AI brand-visibility checker. Related-guide cards. Reviews link. No paywall inside the report; the paid step is depth (full-site crawl, history, scheduling).

### Above the fold on a phone (390px) — inferred from source order, not measured
- Headline, subline, URL input + run button, trust line, GEO promo strip. The "how it works" steps start below.

### What makes it feel long
- The 10-chapter guide + data band + FAQ after the tool. It is a tool page with a full article attached underneath. The tool itself is compact; the page is long because it also teaches.

### Structural steal (structure only)
- **Tool first, guide after:** the runnable tool is the first thing on the page; the long teaching content sits *below* it and never delays the first run.
- **"On this page" table of contents** with numbered chapters — makes a very long page navigable instead of endless.
- **Own-data band:** aggregate findings from the tool's own runs, presented as a chart + ranked list, placed between the tool and the guide as proof.
- **Published weights table:** the score formula is printed on the page (category weights), so the number is explainable.
- **"What it cannot see" section:** an honest limits block inside the guide (orphan pages, site-wide duplicates, link architecture, index coverage).

---

## §3 — IMVASA (free audit)

**Fetched:** https://seoaudit.imvasa.dev/free-seo-audit — **339 lines of fetched text**, 2026-12-17 ~18:29 UTC.

### Length
- 339 lines — mid-long. Feels structured and scannable rather than endless: short sections, tables, numbered 3-step and 3-tier groupings, and a long FAQ at the end. Roughly half the fetched length of SEOmator.

### Section order, top to bottom
1. Hero + tool — badge ("Free, no account needed") + headline paraphrase: free audit and website checker; scan against 210 standards; actionable scored report, fixes ranked by impact. Four tick bullets (60-second scan; 210 checks; no email/signup; 100% free, no daily limit). URL input + run button. Sample-report teaser directly under the tool (illustrative data labelled as such: example domain, per-area scores, priority fixes, executive summary).
2. "See what your SEO audit delivers" — sample report detail; every finding shows evidence + fix; share by link or PDF.
3. "Fix every issue with one AI prompt" — copy one prompt with every failed check, its evidence and the fix; formats for chat, code diffs, or a task punchlist.
4. "How to run a free SEO audit in 3 steps" — numbered 01/02/03 (paste URL → run scan, Deep mode crawls up to 20 pages → fix what matters first).
5. "What does a complete SEO audit cover?" — 4 areas, each with bullet detail: Technical SEO; On-page SEO; Core Web Vitals & speed; AI search & GEO visibility. Plus a line naming the check count/groups and links to two single-job checkers.
6. "What is inside your free SEO audit report?" — 6 items: executive score 0–100 (+ per-area scores); fixes with AI help; content analysis; Core Web Vitals analysis (real-user data + 25-week trend); GEO & AI readiness; shareable link + downloadable PDF.
7. "What is a good SEO audit score?" — score-bands table (90–100 / 80–89 / 65–79 / 40–64 / 0–39) + score caps (noindex/robots block caps the score; missing title/thin page caps it).
8. "How to prioritize SEO fixes after running an audit" — 3 tiers: fix today (critical blockers) / fix this week (medium impact) / fix when you can (low impact).
9. "Why choose this free SEO audit tool?" — comparison table vs a typical free checker vs paid suites, 5 rows (signup, fixes shown, AI/GEO checks, client PDF, scan limits).
10. "Checklists and guides to check your own site" — author intro + links to the checklists behind the audit.
11. FAQ — 11 questions (how to run it; really free?; how is the score calculated — pass earns full weight, warning half, failure nothing, unmeasurable left out; why audit; are free tools any good; can AI fix the issues; free vs paid; what it looks at; GEO readiness; sharing; scan limits; agencies).
12. "Need an expert to implement these fixes?" — optional done-for-you offer (send site + email, personal review, no sales sequence).
13. Metadata block (tool name/description).

### Hero / input / button
- Badge + headline + 4 tick bullets + URL input + run button, all at the top. The sample report teaser sits immediately under the tool so a visitor sees what the output looks like before running anything.

### Where results appear / how long results are handled
- Results render on the page after a run; every report gets a permanent public share link (no account to open) + PDF export. Fixes are ranked by impact, failed checks first, each with evidence + fix. The report is described (in their docs, via search results) as long because it is thorough — length is handled by ranking (worst first) and by the share link travelling instead of the visitor re-reading the page. A "Fix with AI" one-prompt copy turns the whole failed list into a single paste.

### CTAs
- Run the audit (hero input). Share link / PDF (inside results). Free account (save work — mentioned on the home page, not pushed inside the report). Expert help by email (soft, optional, last section). Links to the free-tools hub, the comparison page and the checklists.

### Above the fold on a phone (390px) — inferred from source order, not measured
- Badge, headline, tick bullets, URL input + run button, start of the sample-report teaser.

### What makes it feel long
- The FAQ (11 questions) and the four-area coverage section carry most of the length; the rest is short blocks. The comparison table and score-bands table break up the text.

### Structural steal (structure only)
- **Sample report shown before you run anything** (labelled illustrative) — the visitor sees the output's shape first.
- **3 steps + 3 tiers:** the how-to is three numbered steps; the fix priority is three time tiers (today / this week / when you can). Both are one screen each.
- **Score-bands table** that teaches how to read the number, including what caps it.
- **Comparison table vs alternatives** (signup / fixes shown / AI checks / PDF / limits) as the trust argument, placed after the report description.
- **One-prompt fix export:** the whole failed list collapses into a single copy-paste prompt for an AI assistant.

---

## §4 — PageSpeed Insights (Google)

**Fetched:** https://pagespeed.web.dev/ — **12 lines of fetched text only**, 2026-12-17 ~18:30 UTC. The page is a JavaScript app shell; the text fetch cannot see the tool, the input, or any results. Structure below for the landing page is what the fetch shows; report structure is from third-party guides in search results (dev.to guide 2026-11-04; digiaccion guide Dec 2026; vitalswow glossary), labelled as such.

### Length
- Landing page: effectively one screen — the shortest landing page in this set. The fetch returned only a headline, a cookie line, and three links (What's new, Documentation, Learn about Web Performance).

### Section order, top to bottom (landing page, from fetch + guides)
1. Hero — headline paraphrase: make your pages fast on all devices. Single URL box + Analyze button. Nothing else on the page — no features, no guide, no FAQ, no footer marketing.

### Hero / input / button
- One URL input, one Analyze button, no account, no signup, no email, unlimited runs. The whole landing page *is* the tool.

### Where results appear / how long results are handled (from guides, not the fetch)
- The report is a separate view reached after Analyze. Order in the report: **Mobile/Desktop tabs at the top** (mobile first) → field data first (28-day real-user data: Core Web Vitals pass/fail assessment) → lab score second (Lighthouse 0–100, four category scores: Performance, Accessibility, Best Practices, SEO) → Core Web Vitals & metrics → opportunities/diagnostics → passed audits. One long single-column report; the guides describe audit groups that expand for detail. Whether groups are collapsed by default could **not** be verified from the text fetch. No history, no scheduling, no alerts, no export button (guides note: save a screenshot to keep a record).

### CTAs
- None commercial. No signup, no paid upgrade, no share/download button on the page. Only docs links.

### Above the fold on a phone (390px) — inferred from source order, not measured
- Headline + URL box + Analyze button. That is the entire page.

### What makes it feel short
- There is nothing on the landing page except the tool. All explanation lives in docs elsewhere. The report page is long, but it is *results*, not marketing — and it is a different view from the landing page.

### Structural steal (structure only)
- **The landing page is only the tool** — zero preamble, zero guide, zero FAQ on the entry page.
- **Real-user data first, lab score second:** the verdict that matters (what visitors actually experienced) sits above the simulated score.
- **Mobile/Desktop tabs:** one report, two views, mobile first.
- **Four category scores at a glance** (performance / accessibility / best practice / SEO) as the summary strip.

---

## §5 — GTmetrix

**Fetched:** https://gtmetrix.com/ — **159 lines of fetched text**, 2026-12-17 ~18:30 UTC.
**Fetch note:** the fetched copy carries a stale "Analysis Error" block for a non-existent domain embedded in the page (a failed test from the crawler's session). The rest of the homepage rendered normally; the error block is not part of the designed homepage and is ignored for structure.

### Length
- 159 lines — short homepage. Four feature sections, each with one image, plus a locations band and five testimonial cards. Feels short and visual.

### Section order, top to bottom
1. Hero + tool — headline paraphrase: find out why it's slow, then fix it. Subline: tests speed and shows how to optimise. URL box + test button + Analysis Options (location, browser, connection shown). Line: 33 test locations, real Chrome, Lighthouse + Core Web Vitals.
2. "Deep Insights" — 4-step strip: Test → Monitor → Collaborate → Integrate with AI.
3. "Gain a clear, complete view" — Lighthouse reports with Web Vitals + structure audits; Real User Metrics from CrUX; waterfall, video and filmstrip views; 33 global locations; 55+ simulated mobile/tablet devices.
4. "Catch performance problems before your users do" — scheduled recurring tests (hourly/daily/weekly/monthly), instant email alerts on regression, trend graphs over time.
5. "Bring performance data into your team's workflow" — team logins with roles, CSV export, shareable report links, PDF exports.
6. "Bring performance data straight into your AI workflow" — MCP connection to AI coding tools, ask in plain language, apply a fix then re-run the test in the same conversation.
7. "Leverage Real World Testing Across the Globe" — 33 locations, 6 continents + "Start Testing Globally" CTA.
8. "Trusted since 2010" — user types + 5 testimonial cards (name + role + quote + company logo each).

### Hero / input / button
- Headline + subline + URL box + test button at the top, with Analysis Options visible beside/under it. Guest tests run from one default location on desktop; a free account unlocks location/device choice and history (per the gap map, verified 2026-12-17: login now required, free allowance is a 3-month trial).

### Where results appear / how long results are handled (report structure from third-party guides in search results, not the homepage fetch)
- The report opens with a **summary strip**: a letter grade (A–F) + Performance score + Structure score + Web Vitals, then the detail sits behind **tabs** — Summary (speed visualisation, top issues, page size/requests/fully-loaded time), Performance (metrics), Structure (recommendations labelled High→Low impact), Waterfall (per-file timings), Video (filmstrip of the load), History (past reports + trend graphs). Free/guest tests show a summary-level report; full detail needs a free account. Tabs are the length mechanism: one report, many views, summary first.

### CTAs
- Test your site (hero). "Start Testing Globally" (locations band). Signup (top-right, per guides). Monitoring/alerts and the MCP integration are the upsell directions. Shareable links + PDF exports are framed as team features.

### Above the fold on a phone (390px) — inferred from source order, not measured
- Headline, subline, URL box + options, test button.

### What makes it feel short
- Four feature sections, each one job, each one image; the 4-step strip tells the product story in one line; testimonials close the page. No guide, no FAQ on the homepage.

### Structural steal (structure only)
- **Tabbed results:** one report, many views, summary first — the long detail never lengthens the first screen.
- **A letter grade as the glanceable verdict** (A–F) above the two numeric scores.
- **4-step strip** (Test / Monitor / Collaborate / Integrate) as a one-line product story under the hero.
- **One job per feature section:** view it / catch regressions / share it with a team / ask an AI about it.

---

## §6 — Seobility (free SEO Checker)

**Fetched:** https://www.seobility.net/en/seocheck/ — **214 lines of fetched text**, 2026-12-17 ~18:29 UTC.

### Length
- 214 lines — short-to-mid. Feels short because each of the five category sections is a few bullets + one image; the page is mostly five short explainers, a Premium card, a free-tools grid and a FAQ.

### Section order, top to bottom
1. Hero + tool — "Free SEO Checker" + subline (test your website) + intro paragraph (checker analyses the site, gives recommendations for search engines and AI answer engines). Daily-checks counter displayed ("You have 0 of max checks left today" in this fetch — the counter shows the remaining allowance). Trial CTA ("Start your 14-day trial now!") immediately under the counter.
2. Premium upsell card — full-site audit, keyword ranking monitoring, backlink tracking, competitor comparison, exportable PDF reports; 14-day trial; monthly price shown; "Start free trial" button.
3. "Free website checker" — what you get: overall SEO score, individual sub-scores (meta-information, page quality, page & link structure, server configuration, external signals), prioritised task list; highest-impact issues first.
4. Five illustrated category sections, in report order: **Meta information** → **Page quality** → **Page and link structure** → **Server configuration** → **External factors**. Each: a one-line job-to-do + one image + a bullet list of what the checker flags.
5. FAQ — first block, 6 questions (what the checker is; how it works — 200+ factors; what the score means — 80%+ strong / 30–79% potential / under 30% critical; can the report be downloaded — Premium branded PDF; how to improve — follow the prioritised list, red = high impact; keyword rankings — use the Ranking Checker).
6. "More free SEO tools" — grid of free tools, usable without registration.
7. FAQ — second block, the same 6 questions repeated in schema form.
8. End.

### Hero / input / button
- Headline + intro + counter + trial CTA at the top; the URL input itself is a JS form (its text is not in the fetch, but the page's function and the counter make its position clear: top of page, under the headline). Free use is capped per day (3 checks/day no account, 5/day with a free account, per the gap map); the counter is visible on the page.

### Where results appear / how long results are handled
- The results page (not fetched — needs a run) gives an overall score + 5 sub-scores + a prioritised task list, highest impact first (red = high impact, per the FAQ). One page per run; whole-site crawl is a trial/paid feature. Length handling in the *report* is the priority ordering itself. **Unverified from this fetch:** one Oct 2026 hands-on review (noted in the gap map) found the free Basic audit shows only the first 3 rows of each report section behind an upgrade prompt — disputed, not confirmed here; do not treat it as fact.

### CTAs
- 14-day Premium trial (twice: right under the counter and in the Premium card). Free-tools grid at the end (keeps free users on the site). Ranking Checker link inside the FAQ. Pricing page link.

### Above the fold on a phone (390px) — inferred from source order, not measured
- Headline, intro, checks-left counter, trial CTA, URL input.

### What makes it feel short
- Five short category sections, each a handful of bullets; no long guide; the FAQ is short; the page ends on a tools grid rather than a sales pitch.

### Structural steal (structure only)
- **The page teaches the report's shape before you run it:** the five sub-scores *are* the five sections — a visitor who reads the page already knows how to read the result.
- **A visible daily-checks counter** creates the reason to sign up (more checks), without hiding the result.
- **Free-tools grid at the end** — instead of a paywall, the page hands free users more free tools.

---

## §7 — OUR PAGE (before/after baseline) — SEO Quick Check, live v82

**Source:** live mirror `~/workspace/ts-spaces/seo-quick-check/index.html` — **5,974 lines, 459,087 bytes**. Visible text (HTML tags, scripts and styles stripped): **111,237 characters**. Measured 2026-12-17 ~18:30 UTC by grep/Python over the mirror.
**Status note:** live v82 in preview; public link still serves v73 at the time of this research (per MEMORY.md). The mirror is the v82 preview.

### Section order, top to bottom
1. **Sticky nav** — Audit · How it works · Research · Questions · Reviews · Legend · "Check my site — free" button. On mobile (390px) the How/Research/Questions/Reviews links are hidden by CSS — only Audit + Legend + the button remain visible.
2. **Hero** (lines 1389–1426) — headline paraphrase: paste your link, find out why Google isn't showing you. Subline: score + 7 fixes in plain English. One URL input + "Check my website — free" button; "See the example" ghost button; 3-step strip (paste link → we read your page → score + first fix); sample score 60/100 teaser.
3. **#audit — "Your audit"** (lines 1427–1654) — score dial + "out of 100"; "Your score, area by area"; "How your score is worked out" strip (53/14/18/15 = 100, in a collapsible); honesty lines; "What happens next"; "check these three first"; "Good to know" (collapsible rows); "Your first visitors"; "Your 2 free fixes"; "Hand it to whoever fixes it" (download/copy free report, re-check, Share my score); "Your 7 fixes" (fixes 3–7); 7-day plan; dashboard (Google preview, title/description drafter, robots.txt tester, AI checker, first keywords, score over time); detailed checks (collapsible); copy-paste improvements; **$49 Fix-It Report card near the end of the section** (line ~1634).
4. **#how — "How it works"** (1655–1727) — 4 step articles.
5. **#research — "What people are actually asking"** (1728–1775) — 4 pain-point articles.
6. **"Three numbers that run this tool"** (1776–1787) — 1 link / 7 free fixes / (third number) strip.
7. **#faq — "Questions"** (1788–1822) — collapsible FAQ.
8. **#reviews — "Reviews"** (1823–1886) — honest empty state + write-a-review form.
9. **#learn — "Learn SEO — free"** (1887–2575) — **21 lessons, each a collapsed card** (number + level tag + title + one-line summary; full lesson text inside, folded by default). 689 lines.
10. **#imran-review — "Imran review" / Legend board** (2576–2959) — 11 frames: roadmap, audit, pipeline, sprint, microlink, competitors, teams, files, queue, open, sources. Board header: 114 cards · 3 tracks (lanes 70/11/31/2). 384 lines.
11. **Footer** (2960) — honesty disclaimer (scores are guidance, not a ranking guarantee; results take weeks to months).

### Length, measured
| Block | Lines | Visible chars | Share of visible text |
|---|---|---|---|
| Hero | 38 | 760 | 0.7% |
| Audit (#audit) | 228 | 7,844 | 7.1% |
| How + Research + Three numbers + FAQ + Reviews | ~232 | ~5,500 | ~4.9% |
| Learn (21 lessons) | 689 | 92,348 | **83.0%** |
| Imran review board | 384 | 4,072 | 3.7% |
| **Whole page** | **5,974** | **111,237** | 100% |

- Our page is by far the longest in this set by rendered text: **111,237 visible characters**, vs the longest competitor fetch (SEOmator, 583 lines of fetched text — roughly an order of magnitude less visible text). Even the audit section's static shell (7,844 chars) understates it: much of the audit UI (checks, fixes, dashboard, drafter) is rendered by JavaScript from templates, so the live rendered length is larger still.
- **Folding already exists and helps:** 37 `<details>` elements in the file — the score-formula strip, "Good to know" rows, detailed checks, FAQ and all 21 lessons are collapsed by default. The Learn section *reads* as 21 short rows until opened; its 92,348 characters are folded away. The page still feels long because the audit section itself is one continuous scroll (score → areas → honesty → fixes → plan → dashboard → drafter → tester → AI checker → keywords → detailed checks → $49 card) with no tabs and no second view.

### Legend / Imran review — size and decided removal
- The section is **384 lines (2576–2959), 4,072 visible characters — 6.4% of lines, 3.7% of visible text**. Its 114 cards are data in board arrays (header: "Roadmap lanes 114 cards · 3 tracks"; lanes 70/11/31/2); the static HTML holds 11 frames + 158 `im-` prefixed elements.
- **Decided 2026-12-17 18:30 (Ayoub):** the `Legend` nav item will link to the separate Imran page (URL at the top of this file), **not** to this section, and this whole section leaves seo-quick-check in the restructure. **After-length effect: −384 lines, −4,072 visible characters.** That alone does not fix the length: after removal the page is still ~5,590 lines / ~107,000 visible characters, of which Learn is ~86%. The restructure's length win has to come from the Learn section and/or the audit section, not from removing this board.

### Our CTAs (for comparison)
- Check my website — free (hero + nav); See the example; Download free report / Copy free report; Re-check after fixing; Share my score; Check another website; Get the full report — $49 (one quiet card at the end of the audit section); Copy 7 fixes; Write my review / Copy my review. No signup, no email, no trial, no daily cap anywhere.

---

## §8 — CROSS-COMPETITOR PATTERNS (what the best ones share)

Ranked by how many of the six do it; the top 5 are the structural patterns to steal.

1. **The tool is the first thing on the page — no preamble.** SEOmator, IMVASA, PageSpeed Insights, GTmetrix and Seobility all put the URL input at the top, under a one-line headline. Ahrefs is the exception (no input on the landing page at all — the audit lives in the app). Our hero already does this; the problem is everything *below* the hero, not the hero.
2. **Results are a separate view from the landing page, or the landing page is short because the long report lives elsewhere.** PageSpeed Insights: landing page is one screen; the report is a different view. GTmetrix: homepage is short; the report is tabbed. Ahrefs: landing page is short; the report is in the app. SEOmator/IMVASA/Seobility render results in place — but their *landing* pages still keep the tool compact and put the long teaching content in clearly delimited blocks below it. **Nobody puts a full audit, a full dashboard, a 21-lesson course and a project board on one scrolling page.**
3. **Summary first, detail behind a tap.** GTmetrix: grade + two scores + vitals, then tabs (Summary / Performance / Structure / Waterfall / Video / History). PageSpeed Insights: field-data verdict, then four category scores, then expandable audit groups; Mobile/Desktop tabs. IMVASA: score + per-area scores, then failed checks first, each expandable for evidence + fix. SEOmator: score + per-category grades, then the explained failed list. Our page already folds the detailed checks, FAQ and lessons — but the audit section's main flow (score → fixes → plan → dashboard → drafter → tester → AI checker → keywords) is still one continuous scroll with no summary strip or tabbing.
4. **The score is explained on the page, not just shown.** SEOmator prints its category weights table. IMVASA prints score bands + what caps the score, and its pass = full weight / warning = half / failure = nothing rule. Seobility prints its three score bands (80%+ / 30–79% / under 30%). PageSpeed Insights prints its three colour bands. Our "How your score is worked out" strip (53/14/18/15) is the same instinct — it is currently inside a collapsible; every competitor that prints a formula prints it in the open.
5. **The page teaches the report's shape before you run it.** Seobility's five sections *are* its five sub-scores. IMVASA's "What is inside your report" lists the six report parts in order. SEOmator's "What does the audit check" lists the eight report parts. GTmetrix's homepage sections mirror the report tabs. A first-time visitor knows what they will get before they paste a link.
6. **One quiet paid step, placed once, after the free value — never inside the results.** SEOmator: free-account unlocks listed after the free check list; full-site crawl/history are the paid direction. IMVASA: the only money mention is an optional expert-help email at the very end; the report itself has no upgrade prompt. GTmetrix: monitoring/alerts are a feature section, not a gate on the free result. Seobility: one Premium card near the top + trial CTAs, but the checker itself is free. Our $49 card (one quiet card at the end of the audit section) already matches this pattern — it should stay exactly where it is in any restructure.
7. **A comparison or "what it cannot do" block builds trust instead of length.** SEOmator: "What a single-page audit cannot see" + free-vs-trial framing. IMVASA: comparison table vs typical checkers vs paid suites. Ahrefs Free: Free-vs-trial table + limits list. Our three honesty lines are the same instinct in shorter form.

### Longest / shortest competitor page
- **Longest: SEOmator** — 583 lines of fetched text (tool + 3-step how-to + check list + expert review + data band + 10-chapter guide + audiences + reasons + stats + reviews + 12-question FAQ + related guides). The length is editorial, not the tool.
- **Shortest: PageSpeed Insights** — 12 lines fetched (JS shell; the real landing page is one screen: headline + URL box + Analyze button). Shortest *fully rendered* competitor page: **Ahrefs' audit tool page, 89 lines**.
- **Our page is longer than all six combined in visible text** (111,237 chars; the six competitors' fetched pages total ~1,950 lines, and none of them carries a full-text course or a project board).

---

## §9 — WHAT COULD NOT BE VERIFIED

- **Above-the-fold (390px) for every competitor:** text fetch returns document order, not layout. All "above the fold" notes above are inferences from source order, not measured folds. A live-browser check (390px screenshots) is needed to confirm what actually shows before scrolling on each page.
- **PageSpeed Insights:** the fetch returned only a 12-line JS shell — no input, no report, no CTAs were visible in the fetch. Its report structure above comes from third-party guides in search results (Nov–Dec 2026), not from the live page. Whether its audit groups are collapsed by default could not be verified.
- **GTmetrix report tabs:** the homepage fetch shows the landing page only. The tabbed report structure (Summary / Performance / Structure / Waterfall / Video / History) and the guest-vs-account detail limits come from third-party guides in search results, not from a fetched report. The stale "Analysis Error" block in the GTmetrix fetch is a crawler-session artefact, not homepage content.
- **Ahrefs:** no URL input exists on the fetched audit landing page, so there is no on-page hero/input/button structure to record for Ahrefs — the audit entry is signup + verification + in-app crawl. The in-app report structure (All issues list, per-issue detail, history comparison) comes from the vendor page text + prior verification (gap map), not from running an audit.
- **Seobility free-report gating:** one Oct 2026 hands-on review says the free Basic audit shows only the first 3 rows per report section behind an upgrade prompt. The gap map marks this disputed; this fetch could not confirm or refute it (no audit was run — running one needs a live browser and would spend the daily allowance).
- **IMVASA / SEOmator report folding:** neither fetch shows a live report (no audit was run). Whether their rendered reports fold, paginate or tab long check lists could not be verified from the landing pages.
- **Our page, rendered length:** the 111,237 visible-character count is static HTML (tags/scripts/styles stripped). The audit UI is largely JavaScript-rendered, so the live rendered length is larger; and the 21 lessons, though folded by default, still ship all 92,348 characters in the page. A live-browser measurement (scroll height / rendered text at 390px) would pin the true length down.
- **No audit was run on any competitor** (no live browser, no sign-in). All results-handling notes describe the *landing page's account* of the report, plus guides — not an observed run.
