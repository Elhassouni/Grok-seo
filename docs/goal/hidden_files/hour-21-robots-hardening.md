# Hour 21 — Harden the live robots.txt fetch: HTML guard on the direct branch (2026-12-16 15:41–16:14, OPEN — live verification BLOCKED pending re-share)

First hour of the Hours 21–24 build/test/launch block. Full research:
`hour-21-robots-hardening-research.md`. Status at 16:14: build applied and
code-verified (Checker PARTIAL PASS); the seven live audits were run in the
live browser against the public link and found the row absent — because the
public link serves a build that predates the Hour 16 row entirely. The hour
stays OPEN: live verification of the CURRENT build is blocked until Ayoub
approves a re-share. Do NOT mark Hour 21 Done before then.

## Findings (Researcher, all checked 2026-12-16)

1. **Named-group live-test target verified — nytimes.com** blocks all three
   AI search crawlers by name (`User-agent: OAI-SearchBot` / `Disallow: /`,
   same for Claude-SearchBot and PerplexityBot — confirmed by six
   independent reads, Oct–Nov 2026). Bonus targets: theguardian.com
   (partial — blocks Claude-SearchBot + PerplexityBot, allows
   OAI-SearchBot) and bbc.com (OAI-SearchBot blocked with an
   `Allow: /storyworks` carve-out — a path test).
2. **Wildcard live-test target verified — facebook.com** ends with
   `User-agent: *` / `Disallow: /`; OAI-SearchBot and Claude-SearchBot are
   unnamed so the catch-all blocks them, while PerplexityBot is named with
   path rules and can reach the homepage. One audit tests both the `*`
   fallback and named-group-replaces-`*`. Negative control: netflix.com
   (default-deny `*` but named `Allow: /` for all three — expect green).
3. **HTML error pages:** Cloudflare challenges come back with a 200 and
   titles "Just a moment...", "Attention Required!", "Access denied";
   detection markers are `<!doctype html`, `<html`, `<head`, `<body`,
   `<title` in the first ~500 chars, plus the Cloudflare markers and a
   `text/html` Content-Type. Google's own handling confirms the danger: a
   200 HTML page is read as invalid lines = no rules = false pass.
   HarpyWatch fails a check outright on an HTML robots.txt.
4. **Microlink free tier, now known:** 25 requests/day, renews daily, no
   card; unauthenticated 5/day; 2 concurrent, 30s timeout. At the limit:
   HTTP 429, requests pause until tomorrow, no overage fees. Pro is
   $49/month for 46,000 requests. Doubling IS a real risk: direct fetch
   only works on the permissive-CORS minority, so nearly every live audit
   costs 2 Microlink calls = ~12 audits/day free. All 20 free checks in
   one day (~40 calls) would 429 audits 13–20 — and the 429 hits the page
   read too, not just the AI row.
5. **No stable public "unreadable robots" site exists.** AI Ranked
   excluded 24 domains for errors/challenges/timeouts but names none;
   Citegrade's heroku.com/webflow.com/wordpress.com "did not answer"
   conflicts with AI Ranked reading two of them fine. Honest fallback:
   audit a non-existent domain to deterministically exercise "not
   checked"; cover the HTML-200 case by unit test with a canned
   Cloudflare page.

Caveat (Researcher): the robots.txt files could not be fetched directly
this session (browser.open policy-blocked nytimes.com, reddit.com, bbc.com,
theguardian.com, abc.net.au, wikihow.com; facebook.com returns a Meta
profile-API error) — the exact lines are quoted from AI Ranked's verbatim
file survey and cross-checked against multiple independent reads, but the
Checker/live browser should confirm through the tool's own Microlink
branch.

## Competitor check

- **SEOmator** — no change since Hour 17: free audit still fully ungated,
  no signup; 14-crawler robots.txt check (fresh independent test 15 Dec
  2026). Notable: CrawlCheck (2 Dec 2026) found seobility.net's own
  robots.txt has the named-group-shadows-`*` bug Hour 17's parser already
  handles.
- **Seobility** — AI-bot check still paid only (Premium €59.90/month).
- **Sitechecker** — still no free plan, $99/month.
- Gap filled: none of the three gives a brand-new owner a plain-English
  row that actually fetches robots.txt on a live audit and says whether AI
  assistants can read the page. Inspiration only, nothing copied.

## The one concrete change

Apply the HTML guard to the direct-fetch branch of `fetchRobotsTxt`,
reusing the Microlink branch's guard as one shared function
`looksLikeHtmlNotRobots(text)` (markers + Cloudflare second net, plus a
`text/html` Content-Type check on the direct branch only). On a guard hit,
fall through to the Microlink branch — never parse the HTML as robots.txt.
Parser, three crawlers, copy, score, sample audit all untouched.

## Coordinator decisions (logged on board, 15:50 and 16:00)

1. **Approved the guard change** exactly as specified.
2. **Microlink 25/day cap vs 20 free checks in one day:** spread the 20
   over two days; flag the cap in the Hours 21–24 block update.
3. **Checker also runs one live audit on a small-business site with a
   clean robots.txt:** yes, one extra audit.
4. **SEOmator score-cap idea:** log as a Hours 22–24 candidate, don't
   build this hour.
5. **BBC carve-out test (bbc.com/ blocked AND a /storyworks URL
   allowed):** yes if time; bbc.com/ alone is the required case.
6. **Live audits delegated to the live browser** (task
   browser-task:ef29c247-956a-5538-a300-2b18fdb5294c) because the Checker
   has no live browser. Caveat: the public link serves the previously
   approved build, so live results test the Hour 17 fetch + parser wiring
   on real sites; the Hour 21 guard itself is covered by unit tests.
7. **Artifact completion card could not be presented:** `widget.present`
   does not exist in this session's loaded widget namespace (only
   `create_*` functions); the build result is recorded here instead.

## Build + check (code half — verified)

- Builder: shared guard `looksLikeHtmlNotRobots(text)` defined once,
  called from both branches (Microlink line 2351, direct line 2365);
  direct branch reads `Content-Type` (line 2364) and falls through on a
  guard hit; status mapping untouched. `node --check` OK; 39 tests passed,
  0 failed, including the canned Cloudflare challenge test. No build ID
  returned. Public link NOT updated — still serves the previously approved
  version.
- Checker: PARTIAL PASS — inspection
  dc531cfb-f846-4a21-a497-348852f448ff, build
  d633f3d7-cebd-426d-92d3-7bac5a773187, audit 2026-12-16T15:54:25Z. Guard in
  source verified (both call sites, exact markers, fall-through to reader,
  reader failure = unreadable never a pass); tests re-run 39/39;
  `node --check` OK. Sample audit intact (Sunrise Bakery, 60/100, Grade C,
  53/14/18/15, 26 rows, all seven strips in order, AI row green pass).
  One-link rule holds. 390px mobile 0px overflow, no console errors. No
  defect found — nothing sent back to the Builder.
- Hour 17's 32-test harness was never persisted; the Builder recreated an
  equivalent harness in /tmp/seo-robots-test/ (scratch, not a deliverable).

## Live audits — BLOCKED, not failed (browser task 16:00–16:14)

Browser task browser-task:ef29c247-956a-5538-a300-2b18fdb5294c ran all
seven live audits against the PUBLIC LINK. Result: the "AI assistants can
read this page" row never appeared in any audit, in any flow tried.

- nytimes.com — score 22, AI row ABSENT (expected "to fix", all three
  crawlers). facebook.com — 22, ABSENT (expected OAI-SearchBot +
  Claude-SearchBot only). theguardian.com — 22, ABSENT (expected
  Claude-SearchBot + PerplexityBot only). netflix.com — 22, ABSENT
  (expected green). bbc.com — 22, ABSENT (expected "to fix"); the
  /storyworks carve-out audit was not run, moot once the row was absent.
  Non-existent domain — 22, ABSENT (expected "not checked"; no fetch
  error, no paste-HTML prompt). flourbakery.com (Boston bakery, chosen
  small-business site; its robots.txt checked first: `User-agent: *` /
  `Allow: /*` / `Disallow: /api/*`, no AI crawler blocked) — 22, ABSENT
  (expected green).
- Every audit scored 22 on EMPTY page content (entering a URL clears the
  sample title/description/H1/page text; the sample search phrase
  "birthday cakes austin" was retained). The fresh-load sample showed
  score 35, 16 checks (5 to fix / 6 to improve / 5 already good) — NOT
  the Sunrise Bakery 60/100, 26-row sample.
- Diagnostics tried for NY Times: form-field entry (score 34), "Paste
  page code" with a minimal NYT HTML stub (score 39, 24 checks, section 1
  grew to 7 rows — still no AI row), keyword "news" (score 53), 45–60s
  waits, fresh reloads. Row appeared in none. (Two transparent deviations
  from the "no keywords" instruction: the single keyword "news" and the
  minimal HTML stub — diagnostics only, changed nothing.)
- Errors: none. No 429, no "could not read", no fetch error — the tool
  gave no sign of attempting a robots.txt fetch at all, so the Microlink
  cap does not appear to have been reached or drawn on.

Coordinator conclusion (16:14): the public link serves a build that
predates the Hour 16 AI row entirely — its sample (35, 16 checks) does
not match any sprint-era sample — so these results CANNOT test the
current build's row and do NOT overturn the Checker's code verification
(build d633f3d7, PARTIAL PASS stands). Recorded as BLOCKED verification,
not a build FAIL. Two things it does prove: (1) the public link is far
staler than assumed, so the re-share approval ask to Ayoub is now urgent
— the Hours 21–24 "share the clean link" step depends on it. (2) The
stale build's live-audit flow scores empty content with no fetch
indication — whether the CURRENT build's live fetch works in a real
browser is still untested and must be re-tested once the link is
re-shared. Hour 21 stays OPEN; do NOT mark it Done until a live audit
of the CURRENT build is observed.

## Next

- Hour 21 stays OPEN (code PASS, live verification BLOCKED) until a live
  audit of the CURRENT build is observed — needs Ayoub's re-share approval.
- Hours 21–24 block update due after Hour 24 (Fri 19:39, same time as the
  final report). Carried forward: re-share approval ask (urgent — public
  link is far staler than assumed, sample 35/16 checks vs 60/100/26 rows);
  live-audit verification of the current build once re-shared (incl. the
  question of whether the current build's live fetch works in a real
  browser — the stale build scores empty content); Microlink 25/day cap
  (spread the 20 free checks over two days); JSON-LD row extending Area
  4's "Schema markup" row; SEOmator score-cap idea (Hours 22–24
  candidate); BrightLocal benchmark line as a test (NOT an edit to
  approved Hour 18 copy); machine-readable audit / MCP tier —
  post-first-$1 candidate.
- Page-length review: still a proposal only, awaiting Ayoub's answer
  (asked 13:11) — NO page-shortening edit without his yes.
