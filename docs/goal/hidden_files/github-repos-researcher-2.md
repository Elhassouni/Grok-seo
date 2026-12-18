# GitHub repos — Researcher 2 (parallel, different ground)

Checked: Thu 2026-12-17, Africa/Casablanca. Ayoub's order (11:46): search the best
GitHub repos for top-notch solutions that let us launch quickly, and get inspirations
from them. Inspiration only — never copy code, text, design or a competitor's service.

## What this file does NOT repeat

Already covered by the first GitHub researcher / the GitHub trends files
(`github-trends-agents-seo-2026-12-16.md`, `github-trends-agents-seo-2026-12-17.md`):
Lighthouse, OpenSEO, Unlighthouse, SEOnaut, IMVASA, Shipwork,
loophalt/seo-agent-tools, Ryze open-seo-mcp-claude-skills,
marketing-engineering-skills, hatamoto, marketingskills, claude-seo,
geo-seo-claude, seo-skills, awesome-seo lists, Firecrawl, Jina Reader,
Paperclip / CrewAI / LangGraph / Edict / Brigade. This file covers different
ground. Where a star count is not in a source I read, I say so — no invented
numbers.

Our tool's shape, for the usability verdict on every repo below: SEO Quick Check
is ONE static HTML page, no server, no API key, no account. It reads the
customer's page through Microlink (25 free calls/day) and does everything else
in the visitor's browser. "Usable on our static page" means: it can run in a
browser with no server and no key. "Owner-side only" means: it needs Node, a
server, a browser automation, or the owner's own accounts — useful as an idea
for us, not as code we can drop into the page.

---

## 1. Open-source SEO audit / checker tools

### OpenGSO — sherwinvishesh/OpenGSO
- URL: https://github.com/sherwinvishesh/OpenGSO
- Stars: 398 (ranked 22 Nov 2026; a separate listing on 8 Dec 2026 gave 369 — the
  count moves; treat as ~400). Licence: Apache-2.0.
- What it does, in plain words: a free command-line tool that scores any website
  0–100 on 22 checks (robots.txt, sitemap, speed, HTTPS, server-rendered
  content, AI-crawler access, JSON-LD and more), then writes a clean Markdown
  copy of every page plus a robots.txt, an llms.txt and a sitemap.xml — and can
  serve that Markdown copy to AI agents at the same URL while browsers keep
  getting the normal HTML. Its demo went from 65 to 100 after generating those
  files. Only 7 of the 22 checks make the score; the other 15 (llms.txt,
  JSON-LD, the Markdown copy) are tracked as suggestions and never padded
  into the number. Every failed row names what was observed, the fix, and how
  many points the fix is worth.
- Inspiration for us: the two ideas we should steal are (a) "suggestions never
  padded into the score" — our honesty lines already do this, keep it; and
  (b) one command that writes all three root files (robots.txt, llms.txt,
  sitemap.xml) from the page itself. That is exactly Phase 2 queue #4
  (llms.txt generator) plus a sitemap generator as a later shelf item.
- Usable on our static page? PARTLY. The scoring logic and the file-writing
  shape are plain text we can copy as an idea. The tool itself needs Node 22+
  and a server to run — owner-side only as code. It cannot run inside our
  one static page.

### search-visibility — shaul1991/search-visibility
- URL: https://github.com/shaul1991/search-visibility
- Stars: 6. Licence: MIT. Checked 14 Dec 2026.
- What it does, in plain words: an open-source CLI and MCP server for SEO, AEO
  and GEO audits. It checks AI-crawler rules in robots.txt, llms.txt, indexing
  and JSON-LD, and can look at Search Console data and citations in AI answers
  the owner records. It also has a web checklist (search-visibility.js.org)
  where you audit any public URL in the browser, toggle search/AI/social
  crawlers on and off to build a custom robots.txt, and copy a tailored
  "AI fix prompt" for Claude Code, Cursor or Codex.
- Inspiration for us: the browser checklist is the closest thing to our tool in
  this whole file — one URL in, plain checks out, plus a copy-paste fix prompt.
  Its crawler toggle (pick which AI crawlers you want, get the robots.txt
  lines) is a better version of our robots.txt tester: ours tests 4 crawlers
  and drafts fixes; theirs lets the owner choose. That toggle shape is the
  fastest usable idea in this file (see "Fastest usable idea" below).
- Usable on our static page? YES, as an idea — the toggle + copy-paste draft is
  pure browser JavaScript with no server. The CLI/MCP half needs Node 18+ —
  owner-side only.

### Seo-Promt-Master — umutxyp/Seo-Promt-Master
- URL: https://github.com/umutxyp/Seo-Promt-Master
- Stars: 609. Licence: MIT. Checked 16 Dec 2026.
- What it does, in plain words: a zero-dependency command-line audit (one
  command, no account, no API key) plus an agent skill for Claude Code, Cursor,
  Codex, Gemini and Copilot, with 47 SEO prompts and a cited knowledge base of
  Google's rules. It checks robots.txt, sitemaps, canonicals, hreflang,
  structured data, Core Web Vitals and AI crawlers (GPTBot, ClaudeBot,
  PerplexityBot), then fixes them. It found live blockers source review had
  missed, e.g. a `Disallow: /_next/` breaking rendering.
- Inspiration for us: the cited knowledge base — every rule traced to Google's
  own words — is the honest version of our Learn SEO lessons. And its
  "zero dependencies, no API key" rule is the same promise our tool makes.
- Usable on our static page? NO as code — it is a Node CLI that runs against
  the owner's own project. Owner-side only. The check list and the cited-rules
  shape are usable as inspiration.

### AuditKit — nirholas/AuditKit
- URL: https://github.com/nirholas/AuditKit
- Stars: not verified in the sources I read — no number given here. Licence:
  not verified in the sources I read (its own site says no API keys needed).
- What it does, in plain words: paste a URL or a GitHub repo URL and get a
  score per pillar from 0 to 100 (performance, SEO, security, structured data,
  AI readiness), with issues ranked critical / warning / info and a one-line
  fix each. It then makes a ZIP of ready-to-use AI agent files (AGENTS.md,
  CLAUDE.md, GEMINI.md, checklists) that tell a coding agent how to fix each
  issue. No database — each audit lives only in the HTTP response.
- Inspiration for us: the ZIP-of-fix-files idea is a bigger version of our
  $49 Fix-It Report — a file the owner hands to whoever fixes the site. Our
  report already does this in plain text; AuditKit shows the "hand it to an
  agent" version.
- Usable on our static page? NO — it is a Next.js app with API routes, needs
  a server. Owner-side only.

### seekwide — omerbatutandogan/seekwide
- URL: https://github.com/omerbatutandogan/seekwide
- Stars: 6. Licence: MIT. Checked 15 Dec 2026.
- What it does, in plain words: site audits you can re-run and trust, inside
  Claude Code, Claude Desktop, VS Code, Gemini CLI, Cursor and Codex (an MCP
  server / npm package). Nine modules: SEO, links, security, media, social
  sharing, app links, AI access and readiness, forms, and search experience —
  with evidence for every finding, repeatable scores, and a client-ready
  report. It does not run JavaScript, so content that only appears after
  scripts run is not seen.
- Inspiration for us: "evidence for every finding, repeatable scores" — the
  same honesty rule our tool follows. Its AI-access module is the same job as
  our robots.txt tester.
- Usable on our static page? NO — it is an MCP server needing Node 22+.
  Owner-side only.

### Testro — Charismax99/Testro
- URL: https://github.com/Charismax99/Testro
- Stars: not verified in the sources I read. Licence: not verified in the
  sources I read.
- What it does, in plain words: checks static sites before and after
  deployment. It scans a local folder for exposed files, broken links and SEO
  issues, checks a live site for broken pages and assets, and compares the
  live site with the local build. It includes Arabic/English (RTL, hreflang)
  checks. Needs Node 18+.
- Inspiration for us: the "before and after" comparison — check the site,
  fix it, check again and show what changed — is exactly our "Did it work?"
  re-check. Testro does it for deploys; ours does it for fixes.
- Usable on our static page? NO — a Node CLI for the owner's own site.
  Owner-side only.

### WebsiteProfiling / Site Audit — codefrydev/WebsiteProfiling
- URL: https://github.com/codefrydev/WebsiteProfiling
- Stars: not verified in the sources I read. Licence: MIT (per the author's
  own blog, 18 Jun 2026).
- What it does, in plain words: a self-hosted SEO audit platform. It crawls
  sites (static HTML or JavaScript rendering via headless Chromium), audits
  technical SEO, on-page elements, accessibility (axe) and performance
  (Lighthouse), and can fix issues with AI agents via MCP. Built with
  Next.js, Python, PostgreSQL and Docker.
- Inspiration for us: the crawl-then-report-then-fix loop, and the honest
  scope ("not trying to be every paid SEO SaaS product"). Nothing to copy
  into a static page.
- Usable on our static page? NO — needs a server, a database and a browser.
  Owner-side only.

### SiteProbe — tmolavi/siteprobe
- URL: https://github.com/tmolavi/siteprobe
- Stars: not verified in the sources I read. Licence: MIT (badge in its
  README, v0.2.0).
- What it does, in plain words: one Python file, zero dependencies, standard
  library only. Point it at a URL and in about five seconds it audits speed,
  security headers, TLS certificate and on-page SEO, and writes an HTML
  report. A fuller version adds GEO, performance and accessibility.
- Inspiration for us: the "one file, zero dependencies, five seconds" shape —
  our whole tool is one file too, and speed is part of the promise.
- Usable on our static page? NO as code — Python, owner-side. The shape is
  the inspiration.

---

## 2. AI-visibility / GEO trackers and prompt-checkers

### OpenAEO (Jam) — wespreadjam/openaeo
- URL: https://github.com/wespreadjam/openaeo
- Stars: 754 (as of 2 Dec 2026, 79 forks). Licence: MIT.
- What it does, in plain words: a free Claude Code plugin / agent skill that
  runs a 13-step AI-visibility audit. It lists 20–30 questions real buyers
  would ask an AI, asks the AI those questions for real, and splits the
  result three ways — mentions (the AI names you), citations (the AI links
  your site as a source), recommendations (the AI picks you as the choice).
  It then checks whether the prices and features the AI cites are correct,
  traces wrong claims to their source page, checks whether AI crawlers can
  reach your pages (robots.txt, CDN, JavaScript-only pages, schema,
  llms.txt), and looks at why competitors get recommended (listicles, Reddit,
  YouTube). No API key, no sign-up; it runs on the Claude subscription the
  owner already has. Continuous tracking stays in Jam's paid platform
  ($144/month entry tier).
- Inspiration for us: the three-way split — mention vs citation vs
  recommendation — is the sharpest idea in this file. Our AI checker asks
  "does AI name you?" (a mention). OpenAEO shows the next two rungs:
  does it LINK you, and does it RECOMMEND you. That is the natural
  growth path for our AI checker, in plain words, with no invented score.
  Also its "fact-check the AI's claims against your live site" is the
  honest version of a hallucination check.
- Usable on our static page? NO as code — it needs a coding agent and the
  owner's Claude subscription to actually ask the AI. Our static page cannot
  ask ChatGPT/Claude/Perplexity for the visitor. The three-way split and the
  buyer-questions shape are usable as inspiration. Do NOT copy its numbers:
  its vendor-reported "29,025 AI answers across 40 audits" has not been
  independently audited.

### OpenAEO (Xenet, separate product) — xenetdev/openaeo
- URL: https://github.com/xenetdev/openaeo
- Stars: not verified in the sources I read. Licence: MIT.
- What it does, in plain words: a separate product with the same name, made by
  Xenet — a local app (macOS/Linux) that asks ChatGPT, Claude, Gemini, Grok
  and Perplexity your questions through accounts you already have, saves every
  answer, and reports how often you were mentioned, your position, your share
  against competitors, whether your site was cited, and which other sites the
  engines relied on. It also audits the site and writes a fix plan. Free and
  open source; the hosted version is paid.
- Inspiration for us: same three-way idea (mention / position / citation), and
  the "save every answer so you can compare later" habit — our score-over-time
  does the same for the audit score.
- Usable on our static page? NO — a local app, owner-side only. Not to be
  confused with Jam's OpenAEO above.

### Suede Open GEO — JasonColapietro/suede-creator-skills (Open GEO pack)
- URL: https://github.com/JasonColapietro/suede-creator-skills
- Stars: the pack lives in suede-creator-skills, 120 stars (8 Nov 2026, per
  M8ven); the standalone open-geo repo had 0 stars as of 2 Dec 2026.
  Licence: MIT.
- What it does, in plain words: 23 open-source agent skills for Claude Code
  and Codex covering GEO/AEO — audit technical SEO, check which sources AI
  answers cite, and plan what to improve. Two skills to start with:
  `suede-seo-audit` (A–F lanes with exact fixes) and `suede-ai-seo` (AI
  citations, GEO, AEO).
- Inspiration for us: the A–F lanes with exact fixes — a grade per lane, not
  one number — is a cousin of our severity tiers. And its "which sources do
  AI answers cite" check is the citation rung of OpenAEO's split.
- Usable on our static page? NO — agent skills need a coding agent.
  Owner-side only.

### ai.robots.txt — ai-robots-txt/ai.robots.txt
- URL: https://github.com/ai-robots-txt/ai.robots.txt
- Stars: 4,100 (verified 15 Dec 2026; a Sep 2026 ranking gave 4,138).
  Licence: MIT. Latest release v2.3, 6 Dec 2026.
- What it does, in plain words: a maintained list of AI crawler user-agents —
  about 180–209 tokens, including OAI-SearchBot, PerplexityBot and
  Claude-SearchBot — published as ready-made rules for robots.txt, Apache
  .htaccess, Nginx, Caddy, HAProxy and lighttpd, plus a table of what each
  bot does. It groups bots three ways: training crawlers (GPTBot, ClaudeBot,
  CCBot — collect pages that may train future models), AI search crawlers
  (OAI-SearchBot, Claude-SearchBot, PerplexityBot — index pages so AI
  assistants can cite them), and user-triggered fetchers (ChatGPT-User,
  Claude-User — open one page because a person asked right now). New bots are
  added as they are spotted, each batch tagged as a release. It is a request,
  not a wall: well-behaved crawlers obey robots.txt, badly behaved ones
  ignore it.
- Inspiration for us: this is the verified source list for Phase 2 queue #5
  (14-crawler AI access check). Our tester covers 4 crawlers today; this list
  is how we pick the next 10 honestly, with the training/search/fetcher
  grouping in plain words — and the warning that blocking a search crawler
  removes the site from AI answers entirely.
- Usable on our static page? YES — as data, not code. The token list is a
  plain list we can embed (with its date shown) and test against the
  robots.txt we already fetched. No fetch, no key, no server.

---

## 3. Single-job checkers (sitemap, robots.txt, schema, headings, speed)

### robots-parser — npm `robots-parser` (repo: github.com/samclarke/robots-parser — name as given by npm/Snyk listings)
- URL: https://www.npmjs.com/package/robots-parser
- Stars: 167–170. Licence: MIT. Version 3.1.2 (published ~Nov–Dec 2026);
  3.1.0 passed 55 of 55 RFC 9309 test vectors (21 Nov 2026 run).
- What it does, in plain words: a tiny, dependency-free JavaScript library
  that reads a robots.txt file and answers, for any URL and any crawler name,
  "is this allowed?" — with wildcard (*) and end-of-line ($) matching, per
  the RFC 9309 specification. About 490 lines, one file.
- Inspiration for us: its RFC 9309 test vectors are the honest test for our
  own robots.txt parser — if our tester disagrees with it on a rule, ours is
  wrong. Do not copy its code; use its vectors to check ours.
- Usable on our static page? YES, in principle — it is plain JavaScript with
  zero dependencies and uses the standard URL API. Our tool already has its
  own parser, so the value is the test vectors, not the library.

### metascraper — microlinkhq/metascraper
- URL: https://github.com/microlinkhq/metascraper
- Stars: 2,754–2,757 (checked 13 Dec 2026). Licence: MIT.
- What it does, in plain words: a JavaScript library that pulls a page's
  title, description, image, author, date and publisher out of its HTML. It
  reads six sources in a fixed order of preference: Open Graph tags, Twitter
  Cards, JSON-LD, Microdata, RDFa, then plain HTML. In its own benchmark it
  got 95.54% of metadata right, ahead of html-metadata (74.56%),
  open-graph-scraper (66.52%) and unfluff (70.90%).
- Inspiration for us: the fixed fallback order (Open Graph → Twitter → JSON-LD
  → Microdata → RDFa → plain HTML) is the honest order for reading a page's
  title and description — our drafter already uses the page's own words, and
  this order is how it should prefer them. It is also the same family as
  Microlink, which our tool already uses to fetch pages.
- Usable on our static page? NO as code — Node.js only, needs the HTML fed
  to it. The fallback order is usable as inspiration.

### open-graph-scraper — jshemas/openGraphScraper
- URL: https://github.com/jshemas/openGraphScraper
- Stars: not verified in the sources I read. Licence: MIT.
- What it does, in plain words: a TypeScript module that fetches a page and
  returns its Open Graph, Twitter Card and JSON-LD metadata as a plain typed
  object, with custom meta-tag extraction. Needs Node 22+. There is a
  `-lite` variant for when you already have the HTML.
- Inspiration for us: same as metascraper — the metadata fallback order — but
  smaller and typed. The `-lite` variant is the interesting one: it works on
  HTML you already have, which is exactly what our tool has after Microlink
  returns a page.
- Usable on our static page? PARTLY — the `-lite` shape (HTML in, metadata
  out, no fetch) could run in a browser; the main module needs Node.
  Inspiration only; our tool already reads these tags itself.

### sitemap.js — ekalinin/sitemap.js
- URL: https://github.com/ekalinin/sitemap.js
- Stars: 1,710 (GitHub snapshot 24 Nov 2026). Licence: MIT.
- What it does, in plain words: a high-level streaming library and CLI for
  generating sitemap XML files in Node.js — including image, video and news
  extensions, and splitting large URL lists into index files. Version 10.0.0
  (19 Oct 2026) is ESM-only and needs Node 22+.
- Inspiration for us: it is the reference for what a correct sitemap.xml looks
  like — useful when we write the sitemap generator shelf item (a later build,
  after the sitemap check row). Our tool reads sitemaps; this writes them.
- Usable on our static page? NO — it generates sitemaps on a server, it does
  not read them in a browser. Owner-side only.

### lychee — lycheeverse/lychee
- URL: https://github.com/lycheeverse/lychee
- Stars: 4,202 (checked 12 Dec 2026; other listings give 3.9k). Licence:
  Apache-2.0 OR MIT.
- What it does, in plain words: a fast link checker written in Rust. Point it
  at a website, a folder or a file and it opens every link and reports the
  broken ones — including links inside Markdown, HTML and plain text, and
  email addresses too. Built for CI on every deploy.
- Inspiration for us: a "broken links" check is the one single-job checker
  our audit does not have yet. Our tool already has the page's HTML, so it
  can list the page's own links; checking each one live would cost one fetch
  per link, so the honest version is a same-page link list first, live
  checking later.
- Usable on our static page? NO as code — a Rust binary, owner-side / CI
  only. The check itself is a later shelf item.

### broken-link-checker — stevenvachon/broken-link-checker
- URL: https://github.com/stevenvachon/broken-link-checker
- Stars: 2,084 (28 Nov 2026). Licence: MIT.
- What it does, in plain words: finds broken links, missing images and other
  invalid resources in HTML, and can crawl a whole site. The classic Node
  tool for this job.
- Inspiration for us: same as lychee — the broken-links check, with the
  extra idea of checking images too (missing images are a real new-site
  fault).
- Usable on our static page? NO, and with a warning: its last npm release is
  from 2018 (0.7.8); version 0.8.0 on GitHub is unreleased and its API is
  different. Do not build on it — use lychee's shape instead, or our own
  in-browser check later.

### axe-core — dequelabs/axe-core
- URL: https://github.com/dequelabs/axe-core
- Stars: 7,830–7,891 (Nov 2026 listings). Licence: MPL-2.0 (file-level
  copyleft — changes to its own files must be shared; commercial use is
  allowed).
- What it does, in plain words: the accessibility testing engine for websites.
  It runs rules for WCAG 2.0, 2.1 and 2.2 (levels A, AA, AAA) plus best
  practices — including "every page has an h1 heading" — and finds on
  average 57% of WCAG issues automatically, with a near-zero false-positive
  rate. It powers Lighthouse's accessibility audits and Deque's paid tools.
  Zero runtime dependencies.
- Inspiration for us: the h1 rule and the "zero false positives" discipline
  are directly usable — our audit already checks headings, and axe-core's
  rule list is the reference for which heading faults matter. An
  accessibility row (one plain check, e.g. "every image has alt text") is a
  natural later row.
- Usable on our static page? PARTLY — axe-core runs in a browser, but it
  runs on the LIVE page in front of it, not on HTML fetched from another
  site. Our tool fetches other people's pages, so axe-core cannot run on
  them from our static page. Owner-side only for a real audit; the rule
  list is usable as inspiration.

### webhint — webhintio/hint
- URL: https://github.com/webhintio/hint
- Stars: not verified in the sources I read. Licence: Apache 2.0.
- What it does, in plain words: a linting tool for the web (Microsoft Edge
  team, now OpenJS Foundation) that checks a site's accessibility, speed,
  security, browser compatibility and best practices, as a CLI or a browser
  extension.
- Inspiration for us: NONE to take — and that is the finding. Its online
  scanner is gone, Edge DevTools dropped it, and it has had no release since
  2024. Do not build on it. Lighthouse (already covered by researcher 1)
  is the tool that filled the gap.
- Usable on our static page? NO — and not recommended at all.

---

## 4. llms.txt / JSON-LD generators

### llms.txt specification — AnswerDotAI/llms-txt
- URL: https://github.com/AnswerDotAI/llms-txt
- Stars: 2,699 (22 Nov 2026). Licence: Apache-2.0.
- What it does, in plain words: the authoritative reference for the llms.txt
  format — a plain-text Markdown file at a site's root that gives AI a
  curated map of the site's most important pages. Companion hub: llmstxt.org.
- Inspiration for us: this is the spec Phase 2 queue #4 (llms.txt generator)
  must follow — and the honest line that goes with it (Google Search doesn't
  use llms.txt, 2 Dec 2026) is already in the queue.
- Usable on our static page? YES — as a spec. The file itself is plain text
  our tool can draft from the page's own words, with no fetch and no key.

### OpenGSO — see §1. It also generates llms.txt + robots.txt + sitemap.xml
  in one command (Apache-2.0, ~400 stars). The "one command writes all three
  root files" shape is the model for our generator shelf.

### plainsignal/llmstxt — plainsignal/llmstxt
- URL: https://github.com/plainsignal/llmstxt
- Stars: not verified in the sources I read. Licence: Apache 2.0.
- What it does, in plain words: a Chrome extension that scans a site's
  sitemap.xml, converts pages and live sites to LLM-optimised Markdown, and
  exports them in one ZIP — plus an overall llms.txt and one llms-full.txt
  per page. 100% local conversion, no external servers, no tracking.
- Inspiration for us: "100% local, no server" is our promise too, and the
  ZIP export is the same shape as our report download.
- Usable on our static page? NO as code — a Chrome extension, owner-side.
  The local-only shape is the inspiration.

### aio-surfaces — thatdevpro/aio-surfaces (Python `aio-surfaces`, JS `@thatdevpro/aio-surfaces`)
- URL: https://www.thatdevpro.com/tools/aio-surfaces/ (tool page; repo linked
  from there as "Star on GitHub")
- Stars: not verified in the sources I read. Licence: MIT.
- What it does, in plain words: generates the four canonical AI-citation
  files — llms.txt, aeo.json, entity.json, brand.json — from a single typed
  site config, and can verify a live site against them.
- Inspiration for us: the "four files, one config" shape shows what comes
  AFTER llms.txt — entity/brand files that tell AI who the business is.
  That is a later shelf item, not now. Note: aeo.json / entity.json are not
  standards the way llms.txt is; do not present them as such.
- Usable on our static page? PARTLY — the llms.txt half is plain text we
  can draft; the config-driven generation needs the owner's own config file.
  Owner-side for the full set.

### Yoast SEO — Yoast/wordpress-seo
- URL: https://github.com/Yoast/wordpress-seo
- Stars: 1,991–2,030 (checked 13 Dec 2026). Licence: GPLv3 (license.txt;
  composer.json says GPL-2.0-or-later — the licence text is untidy, and the
  GitHub sidebar names no licence at all).
- What it does, in plain words: the most-used WordPress SEO plugin. It writes
  the metadata search engines read — titles, descriptions, canonicals,
  breadcrumbs, schema.org structured data as one deduplicated JSON-LD graph
  (WebSite, Organization, LocalBusiness, WebPage, Article, BreadcrumbList,
  FAQPage, Product), builds the XML sitemap, grades writing as you type, and
  now manages llms.txt and schema aggregation. Premium features (AI titles,
  redirect manager, bot blocker, most schema types) are NOT in this repo.
- Inspiration for us: the deduplicated JSON-LD graph — ONE graph per page,
  no duplicates — is the model for Phase 2 queue #2 (JSON-LD generator).
  Our generator must emit one clean graph from facts on the page only, never
  invent a fact, and name missing facts instead.
- Usable on our static page? NO — it is a WordPress plugin (PHP), owner-side
  only. And GPL is copyleft: do NOT copy its code into our page. Inspiration
  only, for the graph shape.

---

## 5. What to build first — ranked for OUR tool

1. **Crawler toggle for the robots.txt tester (from search-visibility).**
   Let the owner tick which AI crawlers they want reading their site, then
   show the copy-paste robots.txt lines. Pure browser JavaScript, no fetch,
   no key — the fastest usable idea in this file. Builds on Edit 6's tester.
2. **14-crawler expansion, grounded in ai.robots.txt (Phase 2 queue #5).**
   Use its token list (training / search / fetcher groups, with the plain
   warning that blocking a search crawler removes the site from AI answers).
   No new fetch — same robots.txt we already read.
3. **JSON-LD generator, one deduplicated graph (Phase 2 queue #2).**
   Model it on Yoast's one-graph-per-page shape and OpenGSO's "write the
   root files" idea; facts from the page only, missing facts named, never
   invented.
4. **llms.txt generator (Phase 2 queue #4).** Follow the AnswerDotAI spec,
   draft from the page's own words, keep Google's "Search doesn't use
   llms.txt" line next to it.
5. **Mention → citation → recommendation (from OpenAEO).** The growth path
   for our AI checker: today it asks "does AI name you?" (mention). Next,
   "does it link you?" (citation), then "does it recommend you?" — in plain
   words, no invented score, and only when the visitor asks AI themselves
   (our static page cannot ask the AI for them).

## Not recommended

- **webhint** — no release since 2024, scanner gone. Skip.
- **broken-link-checker (npm)** — last release 2018, 0.8 unreleased. Use
  lychee's shape instead if a broken-links check is ever built.
- **Yoast code** — GPL copyleft. Take the graph shape only, never the code.
- **Anything that asks the AI for the visitor** (OpenAEO's live prompting,
  AuditKit's API calls) — our static page has no key and no server, so
  that job belongs to the visitor, not to us. Say so on the page.

## Sources

All repos checked 2026-12-17 via web search and vendor/project pages as cited
in each entry (search-visibility.js.org, OpenGSO docs, agent-engine-optimization.com
OpenAEO reviews, grasppy Repo Radar checks 12–15 Dec 2026, Snyk / npm listings,
llms.txt ranking 22 Nov 2026). Star counts are as dated in each entry; where
two listings disagreed I gave both figures rather than picking one silently.
Nothing in this file is copied code, text or design from any repo.
