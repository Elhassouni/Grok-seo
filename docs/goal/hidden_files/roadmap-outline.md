# SEO Quick Check — Roadmap Outline (Miro-style, for an engineer)

**Date:** 17 December 2026. **Live version:** v75 in preview / v73 on the public link (public link NOT re-shared since v73, 11:34). **Status note on every item below:** the version and date in this file are 17 Dec 2026, v75 preview / v73 public — anything built after that date is not in this outline.
**Tool:** SEO Quick Check (artifact slug `seo-quick-check`). **Goal:** first $1 from SEO SaaS (`first-1-from-seo-saas`). **Owner:** Ayoub. **Order:** Ayoub, 2026-12-17 12:40 — show everything we are doing (agents, tools, articles) so a software engineer understands the whole system at a glance.
**Standing rules (apply to every lane):** one-link only — the customer gives only their website link, never keywords, description, location, interests or signup; inspiration only — never copy a competitor's service, numbers, testimonials or text; no invented numbers, no fake reviews; warm human vibrant look (dotted paper, coral/marigold/teal/plum — never dark futuristic 3D); $49 Fix-It Report is ONE quiet card at the end of the page.

## How to read this outline

- **Lanes:** Done (live in the tool or finished as a file, with the version it landed in) / Building now (in flight at 17 Dec 2026, or a finished spec waiting for a free window) / Next (queued, specced or only an idea).
- **Tracks:** (1) Agents & teams — who does the work; (2) Tools & features — what the website does; (3) Content — what the website teaches and what Ayoub sends to customers.
- Every item has ONE plain-English line: what it is and what it does. An item marked **unverified — ask the team** could not be confirmed from the files read for this outline.
- **"Needs a server"** = cannot run on the current static page; it needs a host, an API key, a scheduler or storage. **"Never — dishonest"** = refused even with a server, because no honest version exists.

---

# TRACK 1 — AGENTS & TEAMS

## Done

1. **Hourly 4-role sprint team (Coordinator → Researcher → Builder → Checker)** — one team per hour runs the whole sprint: the Coordinator owns the hour and logs decisions on the shared board, the Researcher finds one dated competitor fact and proposes one change, the Builder applies only that change, the Checker verifies it with desktop + 390px mobile screenshots before it counts as done. (Source: `team-charter.md`; board: `team-board.md`.)
2. **Coordinator role** — owns each hour, reads the board and past hour logs, assigns tasks in order, resolves disagreements and writes the hour log. (Source: `team-charter.md`.)
3. **Researcher role** — finds competitor facts with sources and dates and suggests exactly one concrete change per hour. (Source: `role-brief-researcher.md`.)
4. **Builder role** — applies the Coordinator-approved change to the tool, nothing more, nothing less. (Source: `team-charter.md`.)
5. **Checker role** — verifies every Builder change with screenshots, confirms the sample audit (Sunrise Bakery, 60/100, Grade C) is intact and the one-link rule still holds, and signs off PASS/FAIL on the board. (Source: `role-brief-checker.md`.)
6. **Sales role (dormant)** — stays asleep until a paid-report or outreach task appears, such as the first $49 sale or finding customers. (Source: `team-charter.md`.)
7. **Competitor watch team (Coordinator + Scout + Tailor + Verifier)** — watches 14 named competitors every 4 hours, re-verifies their prices and features live on vendor pages, and tailors what they offer into changes that fit a brand-new site owner. (Source: `competitor-team/competitor-watch.md`.)
8. **Blog team (Writer + Editor)** — writes the Learn SEO articles in plain words from public sources and second-eyes each one against an editor checklist before it goes on the site. (Source: `learn/editor-checklist.md`, `learn/sources.md`, blog cycles `blog-cycle-2026-12-16-2319.md`, `blog-cycle-2026-12-17-0519.md`, `blog-cycle-2026-12-17-1119.md`.)
9. **Free-tool team (Coordinator + Hook Auditor + 6 edit Builders/Checkers)** — audited all 19 marketing hooks in live v59, then rebuilt the tool as a free tool in 6 edits (v60–v66), each with its own Checker sign-off. (Source: `free-tool-hooks-audit.md`, `team-board.md` free-tool section.)
10. **Merge team (Merge Coordinator + Checkers 1b/2/3b/F)** — merged all pending updates (Learn 21 articles, one-link rule, Hour 23 AI-blocked badge) into the final product as live v59, with a whole-page final verification. (Source: `team-board.md` merge section.)
11. **Template team (14 agents)** — studied 14 competitor templates (SEOmator, Seobility, Sitechecker, SEOptimer, Ubersuggest, Semrush, Ahrefs, Moz, SE Ranking, Screaming Frog, Surfer, Yoast, SpyFu, Mangools) and wrote a shared direction: show the score as a journey, plain words next to numbers, lead with what already works, never hide the result behind a signup. (Source: `competitor-templates/`, `best-template-brief.md`.)
12. **GitHub researcher 1** — searched GitHub for the fastest usable open-source solutions for queue items #1–#5 and for a server answer, and ranked the top 5 repos. (Source: `github-repos-top-solutions.md`, 2026-12-17 11:48.)
13. **GitHub researcher 2** — searched GitHub in parallel for audit tools, AI-visibility trackers and single-job checkers the first researcher had not covered. (Source: `github-repos-researcher-2.md`, 2026-12-17 11:50.)
14. **Phase 2 first team (Competitor-Match Coordinator + Builder team)** — mapped all 38 competitor solutions against our tool (gap map), ordered the 14 buildable ones into a queue, and specced queue #2–#5. (Source: `competitor-match-gap-map.md`.)
15. **Phase 2 second team** — specced queue #6, #8 and #9, each with an independent Checker PASS, while the artifact stayed locked. (Source: `phase2-second-team-report.md`.)
16. **Hourly sprint, Hours 1–41** — 41 hourly runs from 15 Dec 19:39 to 17 Dec 12:10, each logged in `hour-01.md`–`hour-41.md` (with researcher/spec/checker-note files alongside); the sprint runs to Fri 18 Dec 19:39 and then stops unless Ayoub says keep going. (Source: `team-board.md`.)

## Building now

17. **Hourly team, Hours 41–44 block (in flight)** — Hour 41 is done (thin-page line live v75, Checker PASS); Hour 42 starts 12:41 and builds the "Share my score" button; Hours 43–44 follow the same rotation (sales, then deeper). (Source: `team-board.md`, To do.)
18. **Phase 2 build window team** — builds gap-map queue #2–#5 one change at a time in free windows between hourly builds, each with its own Checker sign-off, and never edits while an hourly build is in flight. (Source: `team-board.md`, Phase 2 free-window note 12:10.)
19. **Blog team, next cycle (~17:19)** — next cycle spot-checks article 25 against the editor checklist and applies articles 22–25 to the site when the board says the artifact is free. (Source: `blog-cycle-2026-12-17-1119.md`.)

## Next

20. **Hour 43 queued change (needs Ayoub's call)** — rewrite the $49 card's "You get" bullets to name what the $49 file actually contains, led by the score-over-time record; gap-map E1 says card wording is Ayoub's call, so it applies only on his yes. (Source: `hour-41.md` / `hour-41-competitors-research.md`.)
21. **Competitor watch, cycle 6 (due ~14:45, final summary 17:17)** — the last watch cycle, then the team stops and writes a final summary. (Source: `competitor-team/competitor-watch.md` — cycle 5 done 10:45; cycle 6 time inferred from the 4-hourly rhythm, **unverified — ask the team**.)
22. **A server team (not formed)** — only needed if Ayoub picks "the full match" (server items S1–S16); no host, API keys or budget have been decided. (Source: `competitor-match-gap-map.md` §8.)

**Track 1 counts: Done 16 / Building now 3 / Next 3 — 22 items.**

---

# TRACK 2 — TOOLS & FEATURES

## Done — live in the tool (v75 preview / v73 public, 17 Dec 2026)

1. **One-link audit** — the customer pastes only their website link into one input (`#siteUrl`) and the tool reads the page itself; no keywords, description, location, interest or signup fields exist anywhere. (Source: `team-board.md` one-link check; `free-tool-hooks-audit.md`.)
2. **Score out of 100 with a grade** — the audit adds up to a 0–100 score and a letter grade; the sample audit is Sunrise Bakery, 60/100, Grade C. (Source: `role-brief-checker.md`; `learn/02-how-your-score-works.md`.)
3. **Score explained (53/14/18/15 = 100)** — a strip shows the four areas the score is made of: what Google reads on the page (53), and three smaller areas (14, 18, 15); fixing something wins its points back. (Source: `learn/02-how-your-score-works.md`.)
4. **26–27 checks, in plain English** — the audit runs 26 checks on the sample (27 on some pages — two address rows only run when they apply) across four groups, each row saying pass, improve or fix in plain words. (Source: `hour-36.md`; `hour-38.md` honest-counts fix.)
5. **7 fixes, all free, with points won back** — the 7 biggest fixes are fully shown with steps and copy-paste text; the first two win back +6 and +8 points (60 → about 74), and every fix shows its points, effort in minutes and High/Medium impact. (Source: `competitor-match-gap-map.md` KEEP list; `free-tool-hooks-audit.md`.)
6. **"Hand it to whoever fixes it" download panel** — one panel downloads or copies the free report and says "Re-check after fixing", so the owner can hand the work to someone else. (Source: MEMORY / Hour 4 SEOmator change; `free-tool-hooks-audit.md` "not a hook".)
7. **7-day plan** — one small job a day for 7 days, every day tickable, matching the 7 fixes. (Source: `free-tool-hooks-audit.md` hooks #10–#11, freed in free-tool Edit 2, v61.)
8. **Free dashboard, three parts** — (a) score over time with a guard ("what changed") and a next-check date; (b) "Does AI name me?" AI checker with 5 buyer questions and a manual answer log; (c) first keywords, 5 winnable phrases from the site's own pages with no invented volumes. (Source: `competitor-match-gap-map.md` KEEP list; `build-1-2-3-specs.md`.)
9. **Google preview (unblurred)** — shows how the site's title and description look in Google search results, using the site's own words. (Source: free-tool Edit 3, v62.)
10. **Title/description drafter** — writes 2 titles + 2 descriptions from the audited page's own words only, length-checked, with copy buttons; it refuses to invent copy on near-empty pages. (Source: free-tool Edit 4, v63.)
11. **Severity tiers on the check rows** — rows are grouped "Fix first / Fix soon / Nice to have / Already good" with recomputed totals. (Source: free-tool Edit 5, v64.)
12. **Robots.txt tester (4 crawlers)** — reads the site's robots.txt and says which of 4 crawlers (Googlebot, GPTBot, ClaudeBot, PerplexityBot) may fetch the site, with copy-paste corrected lines and a starter file when none exists. (Source: free-tool Edit 6, v65→v66, Checker 6b PASS.)
13. **AI-crawler check row** — one audit row says whether AI search crawlers are blocked, with a "Fix this first" card (+0 points) when they are. (Source: Hour 16 row; Hour 23 badge/card, merged v59.)
14. **Sitemap check row** — one audit row says whether the site has a sitemap Google can read, with the real page count when it can be counted. (Source: Hour 32 spec, live v67.)
15. **JSON-LD / schema check row** — one audit row reports whether the page has structured-data markup and whether it is missing or broken. (Source: Hour 22, live v59-era build.)
16. **X-Robots-Tag header check** — the audit also reads the page's HTTP headers, so a `noindex` sent as a header (not just in the page) is caught. (Source: Hour 35, live v70.)
17. **"What happens next" timeline strip** — plain-English strip under the score: Week 1 Google finds your pages, Weeks 2–6 you start appearing in searches, Months 3–6 your first real visitors arrive. (Source: Hour 8.)
18. **Help strips under the score** — five plain-English help strips explaining the score in the owner's own terms. (Source: Hours 9–12.)
19. **Three honesty lines (+ conditional thin-page line)** — the page says plainly: how many checks ran; that it does not check rankings, traffic or backlinks; that a perfect score still means no visitors on day one; and on near-empty pages (`wc<40`) that the score is about that one thin page, not the whole business. (Source: Hours 33, 38, 39/41 — thin-page line live v75.)
20. **"Doesn't check" honesty (Hour 33 line)** — one line names what the audit does not measure (rankings, traffic, backlinks), so the owner is never misled. (Source: Hour 33, live v68.)
21. **Free report download (.txt) + copy** — the visitor downloads or copies a plain-text report of their audit, free, with no account. (Source: `free-tool-hooks-audit.md` hook #16, freed in Edit 3.)
22. **$49 Fix-It Report (one quiet card, end of page)** — one card at the end of the page offers the Fix-It Report for $49 once (no subscription, no trial, no card stored); the button takes no money until payments are connected, and the $49 file's only exclusive job is the record (score history). (Source: `competitor-match-gap-map.md` KEEP list + E1; MEMORY: payments parked 17 Dec.)
23. **Reviews section (honest, empty)** — a Reviews section with a form for real reviews; no fake reviews and no AI-generated photos of fake customers, ever. (Source: `free-tool-hooks-audit.md` "not a hook"; MEMORY.)
24. **Learn SEO path on the page** — 21 lessons live on the page (articles 1–21), free, no account. (Source: merge Edit 1, v56; `learn/index.md`.)
25. **Live audit badge + "Your live audit" URL** — on a real-link result the page shows a badge with the audited URL, so the owner can see the audit ran on their site, not the sample. (Source: Hour 1 SEOptimer change.)
26. **FAQ (trimmed)** — a short FAQ answering the questions a brand-new owner actually asks. (Source: `team-board.md` merge section.)

## Building now

27. **Hour 42 — "Share my score" button (queued, builds 12:41)** — one button in the re-check prompt opens the phone's share sheet with one line ("I checked [URL] with SEO Quick Check — it scored [SCORE]/100. Free audit, no signup, no email: [public link]"), falling back to copy ("Copied — paste it anywhere") where sharing is stripped, e.g. in-app browsers. (Source: `hour-40-build-test-research.md`; `competitor-match-gap-map.md` queue #1.)
28. **Queue #2 — copy-paste JSON-LD generator (spec done 12:05, unapplied)** — builds a LocalBusiness/Organization JSON-LD block only from facts the page itself states, with a copy button; any fact the page does not state is left out and named; a validator step was added from the GitHub research. (Source: `match-2-jsonld-spec.md`; `github-repos-top-solutions.md` §11.)
29. **Queue #3 — "What to write next", one article idea (spec done, unapplied)** — one question-shaped article title + a 4–5 point outline from the site's own headings, with one plain line saying why; no volumes shown; noun-phrase extraction added from the GitHub research (tokenizer-only tier). (Source: `match-3-article-idea-spec.md`; `github-repos-top-solutions.md` §11.)
30. **Queue #4 — llms.txt generator + quality verdict (spec done 12:05, unapplied)** — a starter llms.txt from the page's own facts with a copy button, plus a plain-words verdict if the site already has one, carrying Google's own line (2 Dec 2026) that Google Search doesn't use llms.txt; a concrete verdict checklist was added from the GitHub research. (Source: `match-4-llms-spec.md`; `github-repos-top-solutions.md` §11.)
31. **Queue #5 — 14-crawler AI access check (spec done, unapplied)** — the robots.txt tester grows from 4 to 14 crawlers, picked by purpose from a maintained 170+ AI-bot list refreshed weekly, cross-checked against a second bot table. (Source: `match-5-crawlers-spec.md`; `github-repos-top-solutions.md` §11.)

## Next — queued, specced (Phase 2 queue #6–#14)

32. **Queue #6 — standalone sitemap checker (spec, Checker PASS on revision)** — a "Check a sitemap" box reusing the same sitemap fetch, saying found (real count) / not found / couldn't check; it reads the audit box's link directly and adds no second link input. (Source: `match-6-sitemap-checker-spec.md`; `phase2-second-team-report.md`.)
33. **Queue #7 — per-page GEO score, formula printed (spec stage)** — a second 0–100 score ("How citable is this page to AI?") with its formula printed, built only from data already read; never mixed into the 0–100 SEO score; block-level citability is NOT included (needs an LLM judgement, said plainly). (Source: `competitor-match-gap-map.md` queue #7.)
34. **Queue #8 — failed-read recovery copy (spec, Checker PASS)** — the failed-read error names the likeliest cause for a brand-new owner (unpublished, password-locked, hidden from search engines, or builder bot protection) and the next step, with no paste fallback. (Source: `match-8-failed-read-spec.md`; `phase2-second-team-report.md`.)
35. **Queue #9 — download feedback on phones (spec, Checker PASS)** — after tapping Download, a note shows for 5 seconds ("Download started — check your Downloads folder…") because phone in-app browsers give no feedback today; it says "started", never "saved", because the page cannot verify a save. (Source: `match-9-download-feedback-spec.md`; `phase2-second-team-report.md`.)
36. **Queue #10 — "What we don't check" full table** — the Hour 33 one-liner grows into a small published table (rankings / traffic / backlinks / content quality / AI mentions — "No", with where to look instead). (Source: `competitor-match-gap-map.md` queue #10.)
37. **Queue #11 — printable 26-check checklist** — a printable list of our own 26 checks, tickable, progress saved in the visitor's browser; honestly 26, never 160. (Source: `competitor-match-gap-map.md` queue #11.)
38. **Queue #12 — "See what Google itself says" pointer** — one dashboard line pointing the owner at their own free Search Console Generative AI report and OpenAI Business Hub; directions only, no data claimed, no connection. (Source: `competitor-match-gap-map.md` queue #12.)
39. **Queue #13 — jargon-free wording pass** — flip the remaining rows to plain words first, technical term in parentheses after; a wording pass, not a new feature. (Source: `competitor-match-gap-map.md` queue #13.)
40. **Queue #14 — embed snippet** — a copy-paste iframe snippet so another site can show this check; no lead capture (that needs a server). Lowest priority — a sales channel for agencies, not a tool for a brand-new owner. (Source: `competitor-match-gap-map.md` queue #14.)

## Next — needs a server (S1–S16, "the full match")

41. **S1 — real lab speed test** — run Lighthouse or call Google's PageSpeed Insights API and show lab + 28-day field data; cheapest server path, free quota with an API key. (Source: `competitor-match-gap-map.md` §4 S1.)
42. **S2 — live "does AI name me?" weekly check** — ask ChatGPT, Perplexity, Google AI Overviews and Gemini the owner's real questions on a schedule and record whether the site is named, cited or absent. (Source: gap map S2.)
43. **S3 — hallucination / fact check** — grade AI answers against facts the owner enters (minor/moderate/critical); honest static cousin (owner enters 3 facts, tool checks whether the page states them) is buildable but must never be called an AI fact check. (Source: gap map S3.)
44. **S4 — cross-device score history + shareable report link** — store a report under a public id so it survives a change of device and travels as a link, no account to open it. (Source: gap map S4.)
45. **S5 — keyword volumes / difficulty** — look a phrase up in a keyword database and return volume, difficulty and the pages that rank; volumes are estimates, always labelled, never exact. (Source: gap map S5.)
46. **S6 — rank tracking (daily, by keyword/place/device)** — read the search results for the owner's keywords every day and store the positions. (Source: gap map S6.)
47. **S7 — Google Business Profile grade** — read a business profile from Google and grade it (claimed? hours? photos? reviews?). (Source: gap map S7.)
48. **S8 — backlink data** — answer "who links to you" and "who links to rivals but not you" from a backlink index; no free keyless source exists. (Source: gap map S8.)
49. **S9 — monitoring / change alerts / uptime** — crawl on a schedule, notice a noindex appearing, a page deleted or SSL breaking, and tell the owner by email or push; needs an email field, which the one-link rule currently forbids — a rule change Ayoub must approve. (Source: gap map S9.)
50. **S10 — live content score vs top-ranking pages** — fetch the top-ranking pages for the owner's keyword and score a draft against their word use and structure. (Source: gap map S10.)
51. **S11 — whole-site sitemap generator** — crawl the site's own pages and list them as a sitemap (a static page cannot honestly do this in one fetch). (Source: gap map S11.)
52. **S12 — white-label PDF reports** — render the report as a PDF with the owner's name on it; browser print-to-PDF is free and already possible. (Source: gap map S12.)
53. **S13 — MCP server / AI-assistant integration** — answer an AI assistant's questions about the site's rankings and checks through a hosted MCP endpoint. (Source: gap map S13.)
54. **S14 — Chrome extension / toolbar** — a browser-store listing plus a backend for the checks it runs. (Source: gap map S14.)
55. **S15 — TF-IDF content tool** — read the top-ranking pages' word use and compare it with the owner's page. (Source: gap map S15.)
56. **S16 — citation intelligence** — ask the AI engines, capture which page they cited, and look up that page's Google rank. (Source: gap map S16.)

## Never — dishonest (refused even with a server)

57. **A guaranteed score rise / "10-point promise" — NEVER** — no tool can promise a score rise or a ranking, so this is refused outright. (Source: gap map §5 item 1; Hour 37 research on SEOGrade.ai.)
58. **Done-for-you fixes as a page feature — NEVER (as a build)** — someone else doing the fixes is a human service, not a page feature; it is Ayoub's $149–$299 done-for-you offer in the private owner playbook, an owner decision, not a build. (Source: gap map §2 D6.)
- **Standing honesty rules (also never):** exact keyword volumes presented as exact (every volume is an estimate, labelled or not shown); AI mentions presented as measured when unobserved (the manual answer log is the honest version until a server asks the engines for real); a "whole-site" audit from one link without crawling the site (our audit is honestly one page). (Source: gap map §5 items 2–4.)

**Track 2 counts: Done 26 / Building now 5 / Next (queued) 9 / Next (server) 16 / Never 2 — 58 items.**

---

# TRACK 3 — CONTENT

## Done

1. **Learn SEO 101 — "How Google finds your website" (article 1)** — how Google discovers, reads and shows a page, in plain words for someone who just made their website. (Source: `learn/index.md`; `learn/01-how-google-finds-your-website-v2.md`.)
2. **Learn SEO 101 — "How your score works" (article 2)** — what the 0–100 score means, the 53/14/18/15 areas, what to fix first. (Source: `learn/02-how-your-score-works.md`.)
3. **Learn SEO 101 — "What is SEO, really?" (article 12)** — what SEO actually is, for a brand-new owner. (Source: `learn/index.md`.)
4. **Learn Beginner — "Your title and description" (article 3)** — the words Google shows for your page. (Source: `learn/03-title-and-description.md`.)
5. **Learn Beginner — "Headings that tell Google what your page is about" (article 4)** — headings as signposts for readers and Google. (Source: `learn/04-headings-v2.md`.)
6. **Learn Beginner — "Get Google to find you: Search Console and your sitemap" (article 5)** — submitting your site to Google and giving it a sitemap. (Source: `learn/05-search-console-and-sitemap.md`.)
7. **Learn Beginner — "Your first 5 pages" (article 10)** — which five pages a new site should have first. (Source: `learn/10-your-first-5-pages.md`.)
8. **Learn Beginner — "Your first week" (article 11)** — what to do in the first seven days after launching. (Source: `learn/11-your-first-week.md`.)
9. **Learn Intermediate — "Words people search for" (article 6)** — picking the search phrases you can actually win. (Source: `learn/06-words-people-search-for-v2.md`.)
10. **Learn Intermediate — "Links that help, links that hurt" (article 7)** — which links help your site and which hurt it. (Source: `learn/07-links-that-help-hurt-v2.md`.)
11. **Learn Intermediate — "How long does SEO take?" (article 13)** — honest timing: weeks to months, not days. (Source: `learn/13-how-long-does-seo-take.md`.)
12. **Learn Intermediate — "Why your pages aren't showing up" (article 14)** — the common reasons Google has not shown a page yet. (Source: `learn/14-why-your-pages-arent-showing-up.md`.)
13. **Learn Intermediate — "Internal links" (article 15)** — linking your own pages to each other so Google can follow them. (Source: `learn/15-internal-links.md`.)
14. **Learn Intermediate — "Seven mistakes every new website makes" (article 21)** — the seven most common beginner mistakes in one list. (Source: `learn/21-seven-mistakes-every-new-website-makes.md`.)
15. **Learn Professional — "Speed and phones" (article 8)** — the checks that lose visitors when a site is slow or broken on phones. (Source: `learn/08-speed-and-phones-v2.md`.)
16. **Learn Professional — "Can AI assistants find you?" (article 9)** — whether AI assistants can read and recommend your site. (Source: `learn/09-ai-assistants-v2.md`.)
17. **Learn Professional — "Core Web Vitals, in plain words" (article 16)** — Google's speed and stability measures, explained without jargon. (Source: `learn/16-core-web-vitals.md`.)
18. **Learn Professional — "When to hire help — and what it should cost" (article 17)** — how to tell when to pay someone, and what fair prices look like. (Source: `learn/17-when-to-hire-help.md`.)
19. **Learn Professional — "Will ChatGPT recommend my business?" (article 20)** — what makes an AI assistant name your business in an answer. (Source: `learn/20-will-chatgpt-recommend-my-business.md`.)
20. **Learn Local — "Your Google Business Profile" (article 18)** — the free Google listing people see first for a local business. (Source: `learn/18-google-business-profile.md`.)
21. **Learn Local — "Local SEO for a new business" (article 19)** — getting found by people nearby when you are brand new. (Source: `learn/19-local-seo-for-a-new-business.md`.)
22. **Hour 18 — Outreach pack (20 free checks)** — copy-ready messages Ayoub can send today (Reddit help-first reply, WhatsApp/DM), max 10 a day, help first, never paste the tool link in the first message, run the audit himself and send back the real score + 2 free fixes. (Source: `hour-18-outreach-pack.md`.)
23. **Hour 19 — Reply-handling pack** — copy-ready replies for when an owner answers: the score message (under 100 words, real score and real fixes filled in), the $49 offered once, a no is a no. (Source: `hour-19-reply-pack.md`.)
24. **Hour 20 — List-building pack** — a phone-only method for finding the 20 local businesses to message, from Google Maps, keeping only businesses with 3+ weak-listing signals; about one in five listings is missing something basic (a guide, not a promise). (Source: `hour-20-list-building-pack.md`.)
25. **Hour 25 — Follow-up funnel spec** — what competitors do after the free audit (follow-up messages, next-check date); spec only, artifact was locked that hour. (Source: `hour-25-followup-funnel.md`; `hour-25-next-check-date-spec.md`.)
26. **Hour 34 — Reply-ask line (live v69)** — after the fixes, the page asks the owner to tell the person who sent them the check their new score, because that reply is the proof the fixes worked. (Source: `hour-34.md`; `hour-36.md`.)
27. **Hour 29 / Hour 37 — Sales outreach research + $49-file record (live v72, download unconfirmed)** — deeper outreach research, and the $49 file gained a "YOUR SCORE OVER TIME" section so the file itself is the record of the fixes working; no $49/free report download was ever captured, so this is open, not proven. (Source: `hour-29.md`; `hour-39.md`.)

## Building now

28. **Learn article 22 — December 2026 core update (written, Editor-passed, not yet on the site)** — Google's December 2026 core update (released 2 Dec, confirmed 16 Dec): what it is, why not to rebuild mid-rollout, and how to check whether it hit you. (Source: `learn/22-google-december-core-update.md`; `blog-cycle-2026-12-17-1119.md`.)
29. **Learn article 23 — January 2027 core update (written, Editor-passed, not yet on the site)** — Google's next core update, preannounced 16 Dec: what freshness means and the one job to do before January. (Source: `learn/23-google-january-core-update.md`.)
30. **Learn article 24 — How to get into Google's AI answers (written, Editor-passed, not yet on the site)** — Google's own 1 Dec 2026 advice on being heard in AI Overviews and AI Mode, including the file that does not work. (Source: `learn/24-how-to-get-into-ai-answers.md`.)
31. **Learn article 25 — "Your site looks live — but Google can't see it" (written, NOT yet Editor-checked)** — the four switches that hide a builder site from Google (not published, password, indexing off, robots.txt block), and the one case with no switch. (Source: `learn/25-your-site-looks-live.md`; `blog-cycle-2026-12-17-1119.md`.)

## Next

32. **Apply articles 22–25 to the site** — waiting for a free artifact window (Hour 41/42 builds own it first) and for article 25's Editor check. (Source: `blog-cycle-2026-12-17-1119.md`.)
33. **Hour 30 "first check" sentence — HELD, do not apply** — a queued line about the first check, held as a marketing hook under the free-tool brief. (Source: `team-board.md` free-tool section.)
34. **Hour 29 sequencing line — HELD, do not apply** — "Do the 2 free fixes first, re-check your site, then decide on the $49 report", held as a marketing hook under the free-tool brief. (Source: `team-board.md` free-tool section.)

**Track 3 counts: Done 27 / Building now 4 / Next 3 — 34 items.**

---

# HOW THIS WEBSITE WORKS

Plain engineer-readable description of the live tool (v75 preview / v73 public, 17 Dec 2026). Each claim names where it lives or where it was verified, so an engineer can check it from this roadmap.

## 1. The audit flow, step by step

1. **One link in.** The visitor pastes one website link into the single visible input `#siteUrl` in `#auditForm`; there are no other audit inputs (no keywords, description, location, interest or signup fields). Verify: `free-tool-hooks-audit.md` (v59, one input); Checker brief (`role-brief-checker.md`) re-checks this on every build.
2. **The page is fetched.** The tool's `readPage` function tries a direct fetch of the page first (about an 8-second timeout), then falls back to the Microlink reader proxy (about 25 seconds) — a browser cannot fetch another site directly because of CORS, so the proxy is the route that gets the HTML. Verify: `hour-17-robots-fetch.md` ("readPage is direct fetch (8s) → Microlink proxy (25s) → paste fallback; static artifact, no backend").
3. **The HTML is parsed in the browser.** Title, description, headings, words, images, links and JSON-LD are read from the fetched page itself; the topic is guessed from the page's own words (`detectTopic`) when the page does not state it plainly. Verify: `hour-39.md` (near-empty page research — "up to 6 content rows measure one fact, topic guessed by `detectTopic`"); `hour-22-jsonld.md` (JSON-LD parsing).
4. **robots.txt is fetched the same way.** The robots.txt fetch rides the same two-stage pattern (direct, then Microlink proxy) with no new dependency, and is parsed under RFC 9309 rules (most specific group wins, longest rule wins, Allow wins ties). Verify: `hour-17-robots-fetch.md`; `match-5-crawlers-spec.md`.
5. **The sitemap is fetched.** The sitemap named in robots.txt, or `/sitemap.xml`, is fetched and its page count read when it can be counted. Verify: `hour-32-sitemap-row-spec.md`; `match-6-sitemap-checker-spec.md` ("reusing `fetchSitemap`").
6. **Headers are checked.** The page's HTTP headers are read (via the Microlink reader, which exposes them) so an `X-Robots-Tag: noindex` header is caught even when the page itself has no noindex tag. Verify: `hour-35.md` ("Microlink reader exposes headers"); live v70.
7. **The checks run and the score is added up.** 26–27 checks run (the sample runs 26; two conditional address rows only run when they apply) and the score is the sum of four areas: 53 + 14 + 18 + 15 = 100. Verify: `hour-36.md` (honest counts — sample 26 rows: G1 9, G2 6, G3 8, G4 3); `learn/02-how-your-score-works.md` (53/14/18/15).
8. **Results render.** Score ring + grade, the 7 fixes with points/effort/impact, the 7-day plan, the free dashboard, the Google preview, the drafter, the detailed check rows, the honesty lines and the $49 card — all rendered by `renderResults` in the same single static page. Verify: `hour-40-build-test-research.md` (mirror line numbers for `renderResults`, `copyText`, report builders).
9. **The owner acts, then re-checks.** The "Hand it to whoever fixes it" panel downloads/copies the free report; "Re-check after fixing" (`#btnRecheck`) runs the audit again and the dashboard compares the new score with the old one. Verify: `hour-34.md` / `hour-36.md` (reply-ask line, live v69).

## 2. Where each check's data actually comes from

| Data | Source | Verified in |
|---|---|---|
| Page title, description, headings, words, images, links | The fetched page's own HTML, via `readPage` (direct fetch → Microlink proxy) | `hour-17-robots-fetch.md` |
| Robots.txt rules + AI-crawler access | The site's own `/robots.txt`, fetched the same two-stage way, parsed under RFC 9309 | `hour-17-robots-fetch.md`; `match-5-crawlers-spec.md` |
| Sitemap presence + page count | The sitemap named in robots.txt or `/sitemap.xml`, via `fetchSitemap` | `hour-32-sitemap-row-spec.md`; `match-6-sitemap-checker-spec.md` |
| Structured data (schema) | JSON-LD parsed out of the fetched page | `hour-22-jsonld.md` |
| Header noindex | The page's HTTP `X-Robots-Tag` header, exposed by the Microlink reader | `hour-35.md` |
| Title/description drafts | Words from the audited page only — nothing invented; the drafter refuses on near-empty pages | free-tool Edit 4, v63 (`free-tool-edit-4-checker/report.md`) |
| First keywords (5 phrases) | Words from the site's own pages, easiest first — no volumes, because the tool has no keyword database | `hour-24-first-keywords.md`; gap map A6 |
| AI checker ("Does AI name me?") | The owner's own manual answers, logged by hand — the tool does NOT ask any AI engine | gap map A3 / Build 2 (`build-1-2-3-specs.md`) |
| Score over time | Past scores the visitor ran themselves, stored in their own browser (see §3) | `hour-31.md`; gap map C1 |

## 3. Where things are stored

- **Score history lives in the visitor's own browser only.** History is kept in `localStorage` under the key `sqc-history-v1`, per browser per device; there is no server, no account, no email and no database. Verify: `hour-40-build-test-research.md` ("History lives in `localStorage` key `sqc-history-v1`, per browser per device"); `hour-31.md`.
- **Consequence an engineer must know:** audit on the phone Monday, re-check on the laptop Thursday → no history, dashboard says "No checks saved yet for this site"; private browsing, cleared cache, a new phone or a different browser resets it the same way. Verify: `hour-40-build-test-research.md` finding 3.
- **The $49 file carries the history out of the browser.** The $49 Fix-It Report file includes a "YOUR SCORE OVER TIME" section (v72) so the record travels as a file — but the file must never be sold as a record that follows the owner across devices. Verify: `hour-39.md`; `hour-40-build-test-research.md` open question 5.
- **Reports are plain-text downloads.** Both reports are `.txt` files built in the browser (`freeLines` / full report builders); the downloaded free report contains no link back to the tool. Verify: `hour-40-build-test-research.md` ("free report builder contains zero links to the tool"); `free-tool-hooks-audit.md` hook #16.
- **No tracking of shares or audits.** The planned "Share my score" button sends nothing to us and records nothing; sharing happens only on the owner's tap. Verify: `hour-40-build-test-research.md` ("no share tracking").

## 4. What is NOT measured

- **Rankings, traffic, backlinks** — the audit never checks them, and the page says so in its honesty line ("This audit doesn't check your rankings, traffic or backlinks…"). Verify: Hour 33 line, live v68; gap map A7/B10.
- **Real-visitor speed** — there is no speed check row; the page says speed is "not measured" rather than inventing a number. Verify: `hour-36.md` ("there is NO speed check row"); gap map B9.
- **AI mentions** — the AI checker is a manual log of answers the owner checked themselves, not a live measurement; nothing is presented as an AI mention unless the owner observed it. Verify: gap map §5 item 3.
- **Keyword volumes** — no volumes are shown anywhere, because the tool has no keyword database; the 5 first-keyword phrases carry no numbers. Verify: `hour-24-first-keywords.md`; gap map A6.
- **Whole-site health** — the audit is honestly one page; a whole-site crawl needs a server and is not claimed. Verify: gap map §5 item 4.

## 5. Known limits

- **Microlink free tier: 25 requests/day.** A live audit usually takes 4 calls (page + robots.txt + sitemap + llms.txt once queue #4 lands), so the tier covers about 6 full audits a day; the 20 free checks need spreading over about 4 days, not 2. Verify: `team-board.md` Phase 2 free-window note (12:10).
- **Live audits fall back honestly when a page cannot be read.** If the page cannot be fetched, the audit fails with a plain error and no score — it never invents a pass, and since merge Edit 2 there is no paste fallback (the one-link rule forbids it). Verify: `team-board.md` merge section (Edit 2); `match-8-failed-read-spec.md`.
- **The sandbox cannot verify live audits.** Every Checker note records live-audit rendering as UNDETERMINED (sandbox network blocks external requests, no Microlink quota spent in checks); only a real tap by Ayoub on his phone, or a live-browser run, proves a live audit end to end. Verify: `free-tool-hooks-audit.md` method note; `hour-39.md`; `hour-40-checker-note.md`.
- **The $49-file download was never captured.** The v72 $49-file "YOUR SCORE OVER TIME" section has no Checker sign-off because no $49/free report download was ever captured — only a real tap on the $49 demo unlock proves it. Verify: gap map §6 OPEN; `phase2-second-team-report.md`.
- **History-chart date labels can overflow on desktop.** With a single history point the "17 Dec 2026" label truncated (94px overflow) on v60–v63; with 2 points it did not reproduce on v64 — reproduction depends on history state, and it needs a live check or a fix. Verify: `free-tool-hooks-audit.md` follow-up note; `team-board.md` Checker 5 verdict.
- **File downloads do not work in in-app WebViews.** Download gives no feedback after the tap on phones today (queue #9 fixes the feedback, not the download itself). Verify: `hour-40-build-test-research.md` finding 4; `match-9-download-feedback-spec.md`.
- **Static-vs-rendered count gap.** The static HTML honesty line says "27 checks" as pre-JavaScript text; the rendered page sets it from `checks.length` (sample: "26 checks"). This is per the Hour 36 spec, not a defect. Verify: `hour-38.md`; `hour-40-checker-note.md`.
- **No version label on the page.** There is no version number shown on the page itself; build timestamps are the only identifier, so "v75" is the team's label, not something a visitor sees. Verify: `hour-40.md` builder note.

---

# SOURCES & RESOURCES

Everything below is something a team actually read (vendor page, repo, doc or file) while building this tool. Only resources the teams genuinely saw are listed; nothing is invented. Where a date is given, it is the date the team checked it. Where a detail could not be verified from the files, it is marked **unverified**.

## 1. Competitor pages the teams verified live (vendor pages, checked 2026-12-16/17)

- **SEOmator** — free audit (251 checks, 20 categories), 29 free tools, GEO Audit; https://seomator.com/free-tools and https://seomator.com/pricing ; docs https://docs.seomator.com/getting-started/plans — verified 2026-12-17 (gap map §7).
- **IMVASA** — free 210-check audit, shareable report link, ~12 free single-job checkers, free MCP server — verified 2026-12-17 (gap map §7). **Unverified:** the exact IMVASA vendor URL was not recorded in the files read; ask the team.
- **Ahrefs Free** — Site Audit 170+ checks, Health Score over time, 5,000 crawl credits/project/month; https://ahrefs.com/pricing — verified 2026-12-17 (gap map §7).
- **Seobility** — free SEO Checker, 3 checks/day no account; https://www.seobility.net/en/pricing/ — verified 2026-12-17, with a caveat: one Oct 2026 hands-on review found the free Basic audit shows only the first 3 rows of each report (gap map §7).
- **SEOptimer** — free one-page audit, letter grades, free generators; https://www.seoptimer.com/pricing/ — verified 2026-12-16/17 (gap map §7).
- **Sitechecker** — no free plan, $99/mo Basic; free Schema Markup Checker https://sitechecker.pro/schema-markup/ ; free Chrome extension https://sitechecker.pro/seo-chrome-extension/ ; AI visibility tracker https://sitechecker.pro/ai-visibility-tracker/ — verified 2026-12-16/17.
- **Ubersuggest** — free account 3 searches/day; https://neilpatel.com/ubersuggest/ — help article dated Jul 2025, re-check before quoting to a customer (gap map §7).
- **Semrush** — https://www.semrush.com/prices — checked 2026-12-15/16 (Hour 6).
- **Moz** — https://moz.com/products/pro/pricing — checked 2026-12-16 (competitor watch).
- **SpyFu** — https://www.spyfu.com/pricing — checked 2026-12-16 (competitor watch).
- **SE Ranking** — https://seranking.com/subscription.html — checked 2026-12-16 (competitor watch).
- **Screaming Frog** — https://www.screamingfrog.co.uk/seo-spider/ — checked 2026-12-16 (competitor watch).
- **Surfer** — https://surfer.ai/pricing — checked 2026-12-16 (competitor watch).
- **Mangools** — https://mangools.com/plans-and-pricing — checked 2026-12-16 (competitor watch).
- **99Visibility** — free $0/mo plan, hallucination detection from Starter $49/mo; https://www.99visibility.com/pricing , https://www.99visibility.com/compare , https://www.99visibility.com/docs/billing-and-plans — verified 2026-12-17 (gap map §7; `free-tool-competitor-solutions.md`).
- **Rank.ai** — free grade (12 questions), GBP audit; https://www.rank.ai/grade , https://www.rank.ai/gbp-audit — verified 2026-12-16/17 (watch cycles 2–3).
- **Trackbase** — free AI visibility checker (email-gated); https://trackbase.ai/free-ai-visibility-checker — verified 2026-12-16 (watch cycle 2).
- **Vekteur** — free SEO audit (email-gated); https://www.vekteur.com/en/tools/free-seo-audit and https://www.vekteur.com/en/insights/free-seo-audit-tools — verified 2026-12-17 (`free-tool-competitor-solutions.md`).
- **Otterly** — 7-day trial only, Lite $29/mo; https://otterly.ai — prices re-confirmed 2026-12-17 (watch cycle 4).
- **Sitebulb** — no free plan, Lite $18/mo; https://sitebulb.com/pricing — checked 2026-12-16.
- **GTmetrix** — free Basic $0, login now required, 5 tests/mo for 3 months; Lite $5.99/mo — verified 2026-12-17 (gap map §7). **Unverified:** the exact GTmetrix pricing URL was not recorded in the files read; ask the team.
- **PageSpeed Insights** — free, unlimited, no account, no history, no field data for a new page — noted 2026-12-16/17, not re-checked this hour (gap map §7). **Unverified:** URL not recorded in the files read; ask the team.
- **HubSpot AI Search Grader** — free one-time check — found in watch cycle 4 (2026-12-17 06:45). **Unverified:** URL and verification date not recorded in the files read; ask the team.
- **AI SEO Tracker** — $49 ONCE for a 7-day 6-engine AI baseline — found in watch cycle 4. **Unverified:** URL not recorded in the files read; ask the team.

## 2. GitHub repos the researchers actually opened (checked 2026-12-17)

Top 5 (ranked by how much they speed up our launch — `github-repos-top-solutions.md` §9):

- **robots-dot-txt/robots.txt** — MIT, 1 star, created 2026-12-02; RFC 9309 rules + weekly-refreshed 170+ AI-bot database with purposes, browser-ready, no dependencies. https://github.com/robots-dot-txt/robots.txt/ — opened 2026-12-17 11:48.
- **denverseo robots-ai-check + jsonld-lint** — MIT, 0 dependencies, browser-ready; 18-agent list and JSON-LD lint. https://denverseo.io/open-source/ — checked 2026-12-17.
- **bilalnaseer/seo-schema-markup** — MIT, 2 stars, 178 commits, created 2026-06-20; 9 static tools, one shared rules file for required/recommended props. https://github.com/bilalnaseer/seo-schema-markup — opened 2026-12-17 11:48.
- **spencermountain/compromise** — MIT, 12,180 stars, last commit 2026-12-15, v14.21.0; browser NLP, tokenizer-only tier for noun extraction. https://github.com/spencermountain/compromise — opened 2026-12-17 11:48.
- **4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz** — MIT, 20 single-file zero-dependency tools incl. llms.txt generator/validator. https://github.com/4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz — checked 2026-12-17.

Server fast paths (same file, §7):

- **every-app/open-seo** — MIT, ~30,800 stars, last commit 2026-12-15; Docker one image (Postgres + API + MCP + worker + dashboard), DataForSEO pay-as-you-go. https://github.com/every-app/open-seo
- **danishashko/geo-aeo-tracker** — MIT, 295 stars; local-first AI-visibility dashboard, IndexedDB, owner's own API keys. https://github.com/danishashko/geo-aeo-tracker
- **dgtlmoon/changedetection.io** — Apache-2.0, ~32,000–35,000 stars, v0.60.10; scheduled page-change detection + alerts. https://github.com/dgtlmoon/changedetection.io
- **louislam/uptime-kuma** — MIT, ~96k stars, last commit 2026-12-17; uptime + SSL checks. (URL not recorded in the files read — **unverified**, ask the team.)
- **GoogleChrome/lighthouse** — Apache-2.0, ~31k stars, v13.8.0 (2026-12-09). https://github.com/GoogleChrome/lighthouse
- **towfiqi/serpbear** — MIT, ~2,200 stars, v3.1.2, last commit 2026-10-30; rank tracking, single maintainer (bus factor one). https://github.com/towfiqi/serpbear
- **Alexanderhe1212/open-backlink-kit** — MIT, created 2026-12-07; zero-dependency SEO/GEO auditor + local MCP server. https://github.com/Alexanderhe1212/open-backlink-kit
- **pieroxy/lz-string** — MIT, 4,445 stars; URL-safe compression for shareable links. https://github.com/pieroxy/lz-string
- **AnswerDotAI/llms-txt** — Apache-2.0, 2,699 stars; the llms.txt specification itself. https://github.com/AnswerDotAI/llms-txt
- **maxheadroom/ai.robots.txt** — MIT, v2.3 released 2026-12-06; maintained AI-crawler table. https://github.com/maxheadroom/ai.robots.txt
- **sherwinvishesh/OpenGSO** — Apache-2.0, 398 stars; audit 0–100 outputting llms.txt + robots.txt + sitemaps. https://github.com/sherwinvishesh/OpenGSO
- **rishu685/BrandRadar** — MIT, 16 stars, created 2026-10-27; GEO platform with llms.txt generator/validator (server app, inspiration only). https://github.com/rishu685/BrandRadar
- **ibtiprogramming/IbtiCleanText** — MIT, created 2026-10-31; in-browser TF-IDF word ranking. https://github.com/ibtiprogramming/IbtiCleanText/
- **adobe/structured-data-validator** — Apache-2.0, created 2025-05-08; structured-data validation library. https://github.com/adobe/structured-data-validator
- **ksanyok/schema-validator** — MIT; Node CLI/library/Action validating JSON-LD, Microdata, RDFa. https://github.com/ksanyok/schema-validator

Second researcher's finds (`github-repos-researcher-2.md`, 2026-12-17 11:50) — repos listed there, not re-verified in this outline:

- **shaul1991/search-visibility** — https://github.com/shaul1991/search-visibility
- **umutxyp/Seo-Promt-Master** — https://github.com/umutxyp/Seo-Promt-Master
- **nirholas/AuditKit** — https://github.com/nirholas/AuditKit
- **omerbatutandogan/seekwide** — https://github.com/omerbatutandogan/seekwide
- **Charismax99/Testro** — https://github.com/Charismax99/Testro
- **codefrydev/WebsiteProfiling** — https://github.com/codefrydev/WebsiteProfiling
- **tmolavi/siteprobe** — https://github.com/tmolavi/siteprobe
- **wespreadjam/openaeo** and **xenetdev/openaeo** — https://github.com/wespreadjam/openaeo , https://github.com/xenetdev/openaeo
- **ai-robots-txt/ai.robots.txt** — https://github.com/ai-robots-txt/ai.robots.txt
- **microlinkhq/metascraper** — https://github.com/microlinkhq/metascraper
- **jshemas/openGraphScraper** — https://github.com/jshemas/openGraphScraper
- **ekalinin/sitemap.js** — https://github.com/ekalinin/sitemap.js
- **samber/the-great-gpt-firewall** — licence not confirmed, inspiration only. https://github.com/samber/the-great-gpt-firewall/
- **llms-txt-io/llms-txt-validator** and **aiamatrix/llms-txt-validator** — licences not confirmed, inspiration only. https://github.com/llms-txt-io/llms-txt-validator , https://github.com/aiamatrix/llms-txt-validator

Licence rule the researchers kept: MIT/Apache-2.0/BSD usable with attribution; GPL/AGPL inspiration-only, never in our page; anything unconfirmed is inspiration-only until checked. Star counts are dated snapshots (17 Dec 2026), not quality scores.

## 3. Docs and guides the teams actually read

- **Google Search Central — SEO Starter Guide.** https://developers.google.com/search/docs/fundamentals/seo-starter-guide (source for Learn articles; `learn/sources.md` §1).
- **Google Search Central Blog, 30 Oct 2026 — "Supporting a shared AI training control for websites".** https://developers.google.com/search/blog/2026/10/ai-training-control (`learn/sources.md` §16).
- **Google Search Central Blog, 1 Dec 2026 — "How to be heard within the AI search conversation" (Danny Sullivan).** https://developers.google.com/search/blog/2026/12/the-ai-search-conversation (`learn/sources.md` §15).
- **Google's Guide to Optimizing for Generative AI Features, updated 2 Dec 2026** — the line the llms.txt card must carry: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them." https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (`learn/sources.md`).
- **Google Search Central Blog.** https://developers.google.com/search/blog (`learn/sources.md`).
- **Search Engine Journal — December 2026 core update rollout.** https://www.searchenginejournal.com/google-december-2026-core-update-rollout/601825/ (`learn/sources.md`).
- **Search Engine Journal — January 2027 core update.** https://www.searchenginejournal.com/google-january-2027-core-update/601905/ (`learn/sources.md`).
- **Search Engine Roundtable — December 2026 core update.** https://www.seroundtable.com/google-december-2026-core-update-42666.html ; **January 2027 preannouncement.** https://www.seroundtable.com/google-preannounces-january-2027-core-update-42786.html (`learn/sources.md`).
- **Search Engine Land — December 2026 core update began 2 Dec.** https://searchengineland.com/google-december-2026-core-update-began-rolling-out-december-2nd-503537 (`learn/sources.md`).
- **Web Share API ladder (for queue #1):** https://www.10loc.dev/posts/web-share-api-for-a-native-share-sheet ; https://www.webshareapi.com/permission-flows-progressive-enhancement/copy-to-clipboard-fallback-patterns/ ; https://github.com/yankeeinlondon/obsidian-kind-model/blob/HEAD/.claude/skills/browser/web-share.md (`github-repos-top-solutions.md` §5).
- **Builder-site visibility (for Learn article 25):** https://seoaudit.software/help/fix-shopify-wix-squarespace-crawl/ ; https://figment.so/blog/website-builder-site-not-on-google ; https://support.wix.com/en/article/preventing-search-engines-from-indexing-your-site ; https://support.squarespace.com/hc/en-us/articles/360022365512-Controlling-who-can-access-your-site-s-pages ; https://digitalwiz.io/blog/why-is-my-new-website-not-showing-up-on-google (`learn/sources.md` §16).
- **Search Console AI reporting (for queue #12):** https://digidot.io/insights/search-console-ai-clicks-ctr ; https://ipand.io/blog/search-console-generative-ai-report (`learn/sources.md`).
- **Ahrefs / Backlinko / Semrush / Moz public SEO guides** — used as Learn sources; full list with per-article notes in `learn/sources.md` (e.g. https://ahrefs.com/blog/seo-tips/ , https://ahrefs.com/seo/seo-basics , https://backlinko.com/hub/seo/moz-pro , https://www.semrush.com/blog/how-can-i-start-seo-as-a-beginner/ , https://www.searchenginejournal.com/seo/learn-seo/).

## 4. Internal files an engineer can open to verify this roadmap

- Sprint board and rules: `hidden_files/team-board.md`, `hidden_files/team-charter.md`, `hidden_files/role-brief-researcher.md`, `hidden_files/role-brief-checker.md`.
- Gap map (KEEP list, queue #1–#14, server S1–S16, refused items): `hidden_files/competitor-match-gap-map.md`.
- Phase 2 specs: `hidden_files/match-2-jsonld-spec.md`, `match-3-article-idea-spec.md`, `match-4-llms-spec.md`, `match-5-crawlers-spec.md`, `match-6-sitemap-checker-spec.md`, `match-8-failed-read-spec.md`, `match-9-download-feedback-spec.md`, `hidden_files/phase2-second-team-report.md`.
- GitHub research: `hidden_files/github-repos-top-solutions.md`, `hidden_files/github-repos-researcher-2.md`, `hidden_files/github-trends-agents-seo-2026-12-17.md`.
- Competitor watch: `hidden_files/competitor-team/competitor-watch.md` (cycles 1–5), `hidden_files/competitor-team/scout-findings.md`, `hidden_files/competitor-team/tailor-proposals.md`.
- Free-tool rebuild: `hidden_files/free-tool-hooks-audit.md`, `hidden_files/free-tool-competitor-solutions.md`, `hidden_files/free-tool-edit-1-check/` … `free-tool-edit-6b-checker/` (per-edit Checker evidence).
- Hour logs: `hidden_files/hour-01.md` … `hour-41.md` (plus per-hour research/spec/checker-note files).
- Learn articles + sources: `hidden_files/learn/index.md`, `hidden_files/learn/01-…-25-….md`, `hidden_files/learn/sources.md`, `hidden_files/learn/editor-checklist.md`.
- Outreach packs: `hidden_files/hour-18-outreach-pack.md`, `hour-19-reply-pack.md`, `hour-20-list-building-pack.md`.
- Owner playbook (private, NOT for the public roadmap): `workspace/proactivity/seo-owner-playbook-private.md` — the $149–$299 done-for-you offer lives here, not on the site.

---

# TOTALS

| Track | Done | Building now | Next | Never | Total |
|---|---|---|---|---|---|
| 1 — Agents & teams | 16 | 3 | 3 | — | 22 |
| 2 — Tools & features | 26 | 5 | 25 (9 queued + 16 server) | 2 | 58 |
| 3 — Content | 27 | 4 | 3 | — | 34 |
| **Whole roadmap** | **69** | **12** | **31** | **2** | **114** |

Plus: "How this website works" (5 sub-sections, 9 flow steps, 9-row data table, 8 known limits) and "Sources & resources" (4 sub-sections, ~60 external sources listed).

## Items left out, and why

- **Per-hour detail for Hours 1–14** — the hour files were skimmed by title/topic only (per the brief: do not re-read every file word for word); their individual builds are summarised in Track 2 where they landed in the tool (Hours 1, 8, 9–12) and in the sprint count in Track 1 item 16. Anything about a single early hour's exact change that is not in Track 2 is **unverified — ask the team**.
- **Competitor prices beyond those in §Sources** — prices are facts that change; only the prices the gap map and watch file verified on 2026-12-16/17 are quoted in this outline, and none are re-quoted as current beyond their check date.
- **The 14 competitor-template studies** — counted once as one team item (Track 1 #11); the 14 individual studies are listed by name in `competitor-templates/` and not repeated here.
- **Per-edit Checker screenshot folders** (free-tool edits 1–6b, merge edits, build 1–3 checks) — listed as evidence folders in §Sources 4, not as roadmap items; they are verification artefacts, not features.
- **The owner playbook ($149–$299 done-for-you, pricing and customer-finding plan)** — deliberately left out of the public-facing roadmap detail: it is private to Ayoub and is referenced only by file path in §Sources 4, so an engineer knows it exists without seeing its contents.
- **Hour 21/22 live verification** — both hours are PARTIAL PASS (code verified, live verification blocked pending re-share); they are not claimed as fully done anywhere in this outline.
- **Watch cycle 6 time (~14:45)** — inferred from the 4-hourly rhythm, marked unverified in Track 1 #21.
- **IMVASA, GTmetrix, PageSpeed Insights, HubSpot Grader, AI SEO Tracker and Uptime Kuma URLs** — the teams verified the products but the exact URLs were not recorded in the files read; marked **unverified** in §Sources 1–2 rather than guessed.
- **The v72 $49-file download and all live-audit renders** — recorded as open/unverified in "How this website works" §5, not claimed as done.
