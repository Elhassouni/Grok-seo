# Hour 21 — Robots.txt hardening research: live-test targets, the HTML guard, and the Microlink quota (2026-12-16 15:43–16:05)

First hour of the Hours 21–24 build/test/launch block. Topic: test + harden the
live robots.txt fetch Hour 17 built. Full context: `hour-17-robots-fetch.md`,
`hour-20-local-list-building.md`, `team-board.md`, `top-competitors-templates-brief.md`,
`github-trends-agents-seo-2026-12-16.md` (02:21 today, <1 day old — no refresh needed).

## The 5 findings

### 1. Named-group live-test target, verified: nytimes.com blocks all three AI search crawlers by name
- **nytimes.com** — each search crawler gets its own group ending in `Disallow: /`.
  Exact lines, quoted verbatim from a read of the live file on 11 Nov 2026
  (whywontai.com, "GPTBot, OAI-SearchBot and ChatGPT-User explained"):
  ```
  User-agent: ChatGPT-User
  Disallow: /
  User-agent: GPTBot
  Disallow: /
  User-agent: OAI-SearchBot
  Disallow: /
  ```
  The same read puts OAI-SearchBot's block at line 266, GPTBot's at line 233,
  ChatGPT-User's at line 177. Independently confirmed by AI Crawler Check's
  case study (file fetched 17 Oct 2026: "OAI-SearchBot | Blocked | Disallow: /
  | named group"), by AI Ranked's 261-site study (data collected Oct 2026:
  nytimes.com blocks all 3 search bots and all 3 user fetchers), by The GEO
  Directory (20 files read 21 Nov 2026: "each of the five sampled agents and
  controls is named with Disallow: /"), and by Rankora (22 Nov 2026: "The New
  York Times is the only site in the set that disallows all 9 AI user agents…
  Each one gets its own group with `Disallow: /`, and Googlebot stays allowed").
  **Checker expectation:** a live audit of nytimes.com must show the row as
  "to fix", naming OAI-SearchBot, Claude-SearchBot and PerplexityBot.
- Two more named-group targets, same sources (AI Ranked, Oct 2026):
  - **theguardian.com** — PARTIAL block, the best test of per-crawler
    distinction: one single group of ~30 agents ending in `Disallow: /`
    names ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot,
    Applebot-Extended, meta-externalagent, Amazonbot and others — but NOT
    GPTBot, OAI-SearchBot or ChatGPT-User, which fall back to the permissive
    `*` rules and can crawl. Expect "to fix" naming Claude-SearchBot and
    PerplexityBot only; OAI-SearchBot must NOT be flagged.
  - **bbc.com** — OAI-SearchBot blocked with a carve-out: `Disallow: /` plus
    `Allow: /storyworks`; Claude-SearchBot and Claude-User are never named,
    so both are allowed through the `*` group. Expect blocked at `/`, and
    (per Hour 17's "test the audited page's own path" decision) allowed on a
    /storyworks URL — a longest-match / Allow-wins test.
- Caveat: robots.txt files change without notice. economist.com, listed as
  blocking all three search bots in AI Ranked's October data, STOPPED blocking
  them on 12 Dec 2026 (searchlink.namubase.com change feed) — do not use it as
  a target. Re-verify each target's file on the day the Checker runs.

### 2. Wildcard live-test target, verified: facebook.com blocks OAI-SearchBot and Claude-SearchBot via `User-agent: *`
- **facebook.com** (and instagram.com, same shape) ends its robots.txt with:
  ```
  User-agent: *
  Disallow: /
  ```
  It names GPTBot, ClaudeBot and PerplexityBot with path-level rules, so those
  three can reach the homepage — but OAI-SearchBot, Claude-SearchBot and even
  Meta's own meta-externalagent are NOT named, so the catch-all `*` group
  blocks them (AI Ranked, Oct 2026, "Nine real robots.txt files" section; also
  its per-site table: facebook.com AI search blocked = OAI-SearchBot,
  Claude-SearchBot). **Checker expectation:** a live audit of facebook.com must
  show "to fix" naming OAI-SearchBot and Claude-SearchBot only — PerplexityBot
  must NOT be flagged at `/`. This single audit tests both the `*` fallback
  AND the named-group-replaces-`*` rule in the other direction.
- AI Ranked's counts: 15 of 261 sites run a default-deny `*` group; the `*`
  fallback accounts for 8 of the 30 OAI-SearchBot blocks, 11 of the 38
  Claude-SearchBot blocks and 8 of the 50 PerplexityBot blocks. A parser that
  ignores `*` would miss roughly a quarter of real search-crawler blocks.
- **Negative control — netflix.com:** default-deny `User-agent: *` /
  `Disallow: /`, then a named group opens GPTBot, ChatGPT-User,
  OAI-SearchBot, Google-Extended, ClaudeBot, Claude-User, Claude-SearchBot
  and PerplexityBot with `Allow: /`. Expect a green pass. **Training-only
  controls — canva.com, figma.com:** block training crawlers by name, leave
  all three search crawlers open (AI Ranked Oct 2026; Citegrade 22 Nov 2026).
  Expect green + the training-only note.
- Note: I could not fetch facebook.com/robots.txt directly in this session —
  browser.open returns a Meta profile-API error for facebook.com URLs, and
  nytimes.com, reddit.com, bbc.com, theguardian.com, abc.net.au and
  wikihow.com robots.txt fetches were all blocked by policy or unavailable.
  The exact lines above are quoted from AI Ranked's verbatim file survey and
  cross-checked against the independent reads in finding 1. The Checker
  should confirm the live file through the tool itself (its Microlink branch
  is the route that reaches these hosts) rather than through my browser.

### 3. What HTML error pages for /robots.txt look like, and what the guard must detect
- **The four shapes a "block" takes, two of them with a 200 status** (dev.to,
  script run 14 Dec 2026, "Your Scraper Thinks a Cloudflare Challenge Is a
  200"): status codes 401/403/429/503 (Cloudflare often answers a script with
  403 + `server: cloudflare`); the `cf-mitigated: challenge` response header;
  a challenge `<title>` — "Just a moment...", "Attention Required!", "Access
  denied" (some challenge pages come back with a 200); and a suspiciously
  small HTML body (a real page is rarely under 2 KB; a challenge or "enable
  JavaScript" stub often is). Its detection regex, verbatim:
  `Just a moment|cf-challenge|Attention Required|captcha|Access denied|Enable JavaScript and cookies` (case-insensitive).
- **The 200-with-HTML trap is the dangerous one for us.** Google's own
  handling (via aiwebpageseo.com, checked 2026-12-16): "A robots.txt that
  redirects to your home page or returns an HTML error page with status 200
  is read as a text file full of invalid lines. Google ignores lines it
  cannot parse, so the effect is usually no rules at all." That is exactly
  our Hour 17 failure mode: an HTML page parses as an empty robots.txt and
  renders a false green pass. Common causes: bot protection/WAF challenging
  crawlers (403 or 503, or a challenge page instead of text); a CMS that is
  down (500/502/504); a redirect to the login page or home page; a
  single-page-app fallback that returns the app's HTML with status 200.
- **What the standard says about status:** RFC 9309, section 2.3.1 — 4xx
  (404/410/403/401, except 429) = no robots.txt exists, crawl without
  restriction (full access, green pass); 5xx = unreachable, crawler should
  assume everything disallowed / stop crawling and retry (aiscan.site, 3 days
  ago: "for the first 12 hours of a 5xx the crawler stops crawling… after
  that it uses its last good copy for up to 30 days"). Our Hour 17 decision
  already maps 5xx to neutral "not checked" rather than a pass — that is the
  honest mapping for a one-link audit tool, and it must stay.
- **How other tools detect a non-robots.txt response:** HarpyWatch's
  robots.txt check (read 2026-12-16) FAILS the check when the file "returns
  an HTML page instead of rule text", when it answers 5xx or 429, and warns
  on "a content type that is not text" — i.e. it checks BOTH the body and
  the `Content-Type` header. Google reads only the first 500 KiB and ignores
  unparseable lines. The dev.to pattern checks status, the cf-mitigated
  header, the title, and body size — "none of these is perfect on its own.
  Together they catch most cases without parsing the whole page."
- **What our guard must detect (minimum):** a body that is HTML, not rules —
  case-insensitive markers `<!doctype html`, `<html`, `<head`, `<body`,
  `<title` in the first ~500 characters of the trimmed body (this is what
  Hour 17's Microlink guard already does), PLUS the Cloudflare challenge
  markers ("just a moment", "attention required", "cf-challenge", "enable
  javascript and cookies") as a second net, PLUS the `Content-Type` header
  when the fetch exposes it (`text/html` = not a robots.txt) on the direct
  branch. A body that contains no `User-agent:` line at all and no rule-like
  lines is also not a robots.txt — but the HTML markers are the reliable
  test; a plain-text 404 page ("Not Found") with no HTML markers parses as
  zero rules, which is the correct RFC 9309 outcome for a 4xx anyway.

### 4. Microlink free-tier quota — now known, from Microlink's own pages and two trackers
- **Free tier: 25 requests/day, renews daily, no credit card, free API key**
  (microlink.io's own alternative pages, last verified Nov 2026; exabase.io
  comparison, checked 3 Dec 2026; freetier.wiki, checked 14 Dec 2026).
  Unauthenticated access is 5 requests/day. Free limits: 2 concurrent
  requests, 30-second timeout (reduced from 60s in Nov 2026), community
  support, best-effort SLA. **Pro: $49/month for 46,000 requests/month**
  (~$1.07 per 1,000), no daily quota, no rate limit on paid plans, 90-second
  timeout, 99.9% SLA.
- **What happens at the limit:** no overage fees and no surprise bill —
  requests pause, and exhausted quotas return HTTP 429 with an
  `x-rate-limit-reset` header giving the reset time; Microlink notifies at
  80% of usage (freetier.wiki, 14 Dec 2026). The quota resets daily, not
  monthly, so one heavy day never locks the tool out until the next billing
  cycle — but it does lock it out until tomorrow.
- **Is doubling calls per live audit a real risk at zero users? Yes, sooner
  than it looks.** Hour 17 finding 3: a direct browser fetch works only on
  the minority of sites that send permissive CORS headers, so in practice
  nearly every live audit costs TWO Microlink calls (page + robots.txt), not
  one. 25/day therefore means ~12 live audits a day on the free tier. The
  plan's own gate is 20 free checks — if Ayoub runs all 20 in one day
  through the tool, that is 40 calls, and audits 13–20 that day would hit
  429s. Worse, the 429 would hit the PAGE read too, not just the robots row,
  so the whole audit could fail, not just the AI row. At zero users today
  this is not yet biting, and a single day's testing stays under the cap —
  but it is a real, dated ceiling on the exact push Hours 21–24 are making
  (the first 20 free checks). Worth a Coordinator decision: spread the 20
  checks over two days, or accept that day 2 of a heavy day is a "not
  checked" day. No spend is proposed — Pro is $49/month and needs Ayoub's
  yes; do not buy it on this research.

### 5. The "not checked" path has no stable public test site — document the honest fallback
- AI Ranked (Oct 2026, methodology section): of 285 domains, 24 were
  excluded — 17 refused the fetcher with an HTTP error (403, 405, 418 or
  429), 3 returned an HTML challenge or redirect page instead of a text
  file, 3 timed out and 1 refused the connection. The study does NOT name
  which sites fell in which bucket, so none of them can be used as a named
  target.
- Citegrade's SaaS study (22 Nov 2026) is the closest thing to names:
  heroku.com, webflow.com and wordpress.com "did not answer our requests at
  all, which no robots.txt reading can explain". But AI Ranked read
  webflow.com and wordpress.com successfully a month earlier and lists both
  as blocking nothing — so the failure is user-agent / method / moment
  dependent, not a property of the site. Naming any of the three as "the
  unreadable site" would be dishonest; the Checker would likely get a clean
  read and learn nothing.
- **Honest fallback test (recommended):** audit a URL on a domain that does
  not resolve — e.g. `https://no-such-site-12345.example` — where the
  direct fetch fails AND Microlink fails. That deterministically exercises
  the "not checked" path with no dependence on a third party's mood. A
  second, softer test: audit a site during a known outage window (not
  schedulable, don't wait for one). The Cloudflare-challenge-200 case is
  covered by the guard unit test (finding 3), not by a live site.

## Competitor check (briefing re-read + fresh checks 2026-12-16)

- **SEOmator** — no change since Hour 17 on AI-crawler handling, still the
  strongest free check. GEO audit: free, no signup, up to 50 pages, robots.txt
  check against 14 AI crawlers, six weighted categories (Pixis, official docs
  reviewed 10 Dec 2026; aiseotracker, vendor pages re-verified 16 Dec 2026).
  Fresh independent test: DidYouSEO ran nine free GEO tools on 15 Dec 2026 —
  SEOmator crawled 24 and 41 pages in 4–7 minutes each with no account, "five
  platform scores, robots.txt checks for 14 AI crawlers and JSON-LD you can
  paste". CLI pipeline still "Enrich: Fetches robots.txt and sitemap once per
  audit" (skillselion, synced 10–11 Dec 2026); the CLI now also ships an MCP
  server so an AI agent can run audits (stackora, fetched 10 Dec 2026) — the
  machine-readable-audit trend continues, still a post-first-$1 candidate,
  not this hour. One idea worth stealing later, not now: SEOmator caps a
  page's score at 20 when robots.txt blocks it — a score cap, not a silent
  pass, for a blocked page.
- **Seobility** — no change: AI-bot robots.txt check still paid only.
  KrawlOps (vendor pages read 25 Nov 2026): free Basic = 1 project, 100
  pages/crawl; "All three [paid plans] check robots.txt for AI bots such as
  PerplexityBot and Claude-SearchBot"; Premium €59.90/month + VAT. No
  lead-capture form, no widget. New colour this hour, not a change:
  CrawlCheck's 2 Dec 2026 report on seobility.net's OWN robots.txt found the
  exact trap Hour 17's parser handles — 15 named User-agent groups do not
  repeat 16 Disallow rules the `*` group carries, so "a crawler obeys only
  its own most-specific group and ignores `*` entirely". Real-world proof
  that the named-group-replaces-`*` rule matters, and that even a top
  competitor ships a file with this bug.
- **Sitechecker** — no change: still no free plan, 14-day trial only, Basic
  $99/month ($83 billed annually); AI Visibility Tracker (ChatGPT, Gemini,
  Google AI Mode, Perplexity, Copilot) is paid daily monitoring; conversion
  is monitoring + alerts + API/MCP (krawlops, pages read 6 Dec 2026).
  Nothing new on robots.txt handling in the free one-page checker.
- Gap this hour fills: none of the three publishes named live-test targets
  or a guard story for HTML-200 robots.txt responses — their server-side
  fetchers never meet the browser's version of the problem. Our hardening
  (one shared guard, both branches) is the piece a one-link browser tool
  has to get right that they never had to think about. Inspiration only,
  nothing copied.

## THE ONE concrete change (for Builder)

**Apply the HTML guard to the direct-fetch branch of `fetchRobotsTxt`, reusing
the Microlink branch's guard — one shared check, both branches.**

Exact spec:
1. Find the HTML-marker guard Hour 17 added to the Microlink branch
   (case-insensitive check for HTML markers, plus the "no `<pre>` = could not
   read" rule). Extract it into one shared function, e.g.
   `looksLikeHtml(text)`, and call it from BOTH branches. Do not write a
   second, divergent check — one function, two call sites.
2. In the direct-fetch branch, after `fetch(origin + '/robots.txt')` returns
   a 200: read the text, then run `looksLikeHtml(text)` BEFORE parsing.
   Minimum markers (case-insensitive, checked in the first ~500 characters
   of the trimmed body): `<!doctype html`, `<html`, `<head`, `<body`,
   `<title`. Second net in the same function: the Cloudflare challenge
   markers `just a moment`, `attention required`, `cf-challenge`,
   `enable javascript and cookies`.
3. Also use the response's `Content-Type` header on the direct branch when
   present: if it contains `text/html`, treat the body as unreadable even if
   no marker matched (fetch exposes response headers on the direct branch;
   do not add this to the Microlink branch, where the body check is the
   guard).
4. On a guard hit in the direct branch, do NOT parse the body as robots.txt:
   fall through to the Microlink branch exactly as a failed direct fetch
   does today (Microlink's own guard then decides; if it also fails, the row
   is "not checked", never a pass). Keep the existing status mapping
   untouched: 4xx/404 = full access (green), 5xx = "not checked".
5. Do NOT change: the parser, the three checked crawlers
   (OAI-SearchBot, Claude-SearchBot, PerplexityBot), the row copy, the score
   or the 53/14/18/15 weights, the sample audit (Sunrise Bakery, 60/100),
   or any other row. One-link rule holds — no new input, no signup.
6. Checker live-test targets (from findings 1, 2 and 5 — run these after the
   build): nytimes.com (named block, all 3 — expect "to fix" naming all
   three); facebook.com (wildcard block — expect "to fix" naming
   OAI-SearchBot + Claude-SearchBot only, PerplexityBot NOT flagged);
   theguardian.com (partial — expect Claude-SearchBot + PerplexityBot only);
   netflix.com (negative control — named `Allow: /`, expect green);
   a non-existent domain (expect "not checked"). The HTML-200 case itself
   is verified by unit test with a canned Cloudflare challenge page, since
   no stable public site serves one on demand.

Why this change and not the quota: the guard closes the last known false-pass
hole Hour 17's Checker named, it is a one-function edit, and every live audit
until it lands can silently tell a blocking site's owner that AI assistants
can read their page. The quota (finding 4) is a real ceiling but it bites
only when the first 20 checks land in a single day — a scheduling decision,
not a code change, and Pro costs $49/month, which needs Ayoub's yes.

## Open questions for Coordinator
1. Microlink 25/day cap vs the 20-free-checks push: if Ayoub runs all 20 in
   one day that is ~40 calls and audits 13–20 would 429 (page read included).
   Spread the 20 over two days, or accept a "not checked" day? Recommended:
   spread over two days; flag the cap in the Hours 21–24 block update.
2. Live-test targets are big US publishers, not small businesses — fine for
   a parser test, but should the Checker ALSO run one live audit on a small
   business site with a clean robots.txt (e.g. a site from the Hour 20 list)
   to prove the green pass on a real customer-shaped site? Recommended: yes,
   one extra audit, cheap.
3. SEOmator's score-cap idea (cap a blocked page's score instead of only
   flagging a row): log as a Hours 22–24 candidate, or leave it? Recommended:
   log it, don't build this hour — the row already carries the signal at
   weight 0.
4. The direct-fetch robots.txt URL for the BBC carve-out test: audit
   bbc.com/ (expect blocked) AND a /storyworks URL (expect allowed)? That
   tests path-dependent parsing. Recommended: yes if the Checker has time;
   bbc.com/ alone is the required case.
