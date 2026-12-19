# Whole-Site Check — Implementation Plan

**For:** SEO Quick Check (artifact slug: `seo-quick-check`), preview v116
**Asked by:** Ayoub, 2026-12-18 20:41 — "a real check on the whole website with per-page details", called the most powerful feature.
**Type:** PLAN ONLY. Nothing here is built, bought, or linked. The build needs a server; the server costs money; payments are parked by Ayoub's decision (2026-12-17) until he says otherwise.
**Spending rule (Ayoub, 2026-12-18 20:46):** free tiers first; cheapest paid only when a free route genuinely can't do the job; every cost shown with its cheaper alternative; nothing spent or linked without his explicit say-so. Every cost figure below is labelled as an estimate with its source.

## Grounding — what is true today (verified 2026-12-18)

- **The tool checks ONE page.** Customer pastes one link. The page fetches it in the visitor's browser — direct fetch first (8 s timeout), Microlink fallback (25 s) — plus robots.txt, then the sitemap chained after robots.txt. (Inspection `b97abae4`, built source, 2026-12-18 20:45.)
- **Correction to the brief:** a live audit uses **at most 3 Microlink calls** (page + robots.txt + sitemap) when direct fetches fail, and **0 when direct fetches succeed**. There is **no llms.txt fetch** today — the readiness card says so itself ("Your llms.txt file — not checked"). The brief's "~4 calls" figure is wrong; the Microlink free tier (25 calls/day) therefore covers roughly **8 worst-case audits a day**, more when direct fetches succeed.
- **26 checks, sample 60/100 Grade C** (Sunrise Bakery). Four areas: Read 12, Easy 4, Business 5, Trust 5. Sample weights: Read 72, Easy 22, Business 40, Trust 23 (total 157). Score: start at 100, pass = 100% of a check's weight, warn = 45%, fail = 0%, largest-remainder rounding to sum to exactly 100. The "How your score is worked out" strip is **already computed from the real weights per audit** — sample strip 46 + 14 + 25 + 15 = 100.
- **Discrepancy to fix before the count changes:** Learn lesson 2 still states 53 + 14 + 18 + 15 = 100. The computed sample is 46 + 14 + 25 + 15. Lesson 2 is stale and must be reworded to say the strip is computed per audit (or updated to the current computed split). The static HTML honesty line saying "27 checks" (runtime corrects it to 26) is being fixed by the cleanup coordinator.
- **7 fixes**, top 7 non-pass issues, grouped into themes, ranked by priority. Points: +6, +8, +6, +7, 0 (Google Business Profile — wins map clicks, no score points), +2, +2. Not in the top 7: canonical (+1), social sharing (+1), images missing alt text (+2), few links (+2). Sitemap is a Fix-first check but excluded from fixes (weight 0, `noIssue`).
- **Sitemap handling today:** first same-origin `Sitemap:` line from robots.txt, else `/sitemap.xml`; a sitemap index sums the **first 5** child sitemaps (direct fetches only, same origin) or reports found with count null. The count is the real number of `<loc>` entries.
- **robots.txt** is parsed per RFC 9309 for OAI-SearchBot, Claude-SearchBot, PerplexityBot (search) plus GPTBot/ClaudeBot (training only).
- **History** is browser-only localStorage (`sqc-history-v1`). No cross-device history, no shareable report link — both need a server (gap map C1/C4, S4).
- **Ruling (Ayoub, 2026-12-18 20:37):** new checks MAY change the "26 checks" headline and the score weighting — re-weight openly and honestly; the headline count must always equal the checks actually shown and scored.
- **Competitor anchors (cycle-1 watch brief, 2026-12-18):** SEOmator's free GEO audit crawls up to 50 pages; StitchSEO does 49 checks with an A–F grade; IMVASA does 210 checks with a shareable report (rate limit 20 runs/hour per network); FreeCrawl's 200-check taxonomy across 34 tabs is a desktop Electron app (reference only — nothing in it runs on a static page); OpenSEO is the fastest-growing open SEO tool (~31k stars) but needs Docker + a DataForSEO key; SitePulse is the closest static-page cousin (single-file, browser-local, DOMParser JSON-LD `@graph` validation, live social-card previews, MIT). **No free keyless backlink index exists** (gap map §5, established) — the crawl does not include backlinks.

---

## 1. How the crawl works

### 1.1 Seed
The customer pastes **one link** — usually the homepage, but any page works. That URL is the seed and is always checked first. Nothing else is asked for: no sitemap URL, no page list, no signup, no email.

### 1.2 Sitemap-first discovery (the page list)
1. Read `robots.txt` (the page already does this). Collect **all** same-origin `Sitemap:` lines — today it takes the first only; the crawl must take every one.
2. Fetch each sitemap. Fallback is `/sitemap.xml` when no `Sitemap:` line exists.
3. A sitemap index is read **fully, not just the first 5 children** (today's limit is 5 — it must go). Indexes of indexes are followed, as the sitemap spec allows. Compressed sitemaps (`sitemap.xml.gz`) are decompressed.
4. Collect every `<loc>` entry, dedupe, same-origin only. Record `<lastmod>` where present — it drives prioritisation.
5. The sitemap's real page count is shown to the customer before the crawl starts ("your sitemap lists 412 pages").

### 1.3 Fallback: link-following for pages the sitemap misses
From each fetched page, extract same-origin `<a href>` links and follow them. This is how orphan pages are found — pages that exist and are linked, but are not in the sitemap.
- Normalise every URL before deduping: strip `#fragments`; strip tracking parameters (`utm_*`, `fbclid`, `gclid`); lower-case the host; resolve relative links against the page they came from.
- Skip non-HTML by extension (images, PDFs, documents, feeds). They are not counted as pages.
- Respect `robots.txt` for every URL. A disallowed URL is never fetched.
- **Max depth 3** from the seed page for link-following. Sitemap-listed pages have no depth limit — they are listed explicitly, so they are fetched wherever they sit.

### 1.4 Sitemap vs found — the comparison (this is the feature's core)
Every URL ends in one bucket, and the buckets are shown, not hidden:

| Bucket | Meaning |
|---|---|
| In sitemap + fetched OK | Checked. The normal case. |
| In sitemap + 404 / 410 / 500 | **Dead sitemap entry** — the sitemap tells Google about a page that does not exist. Listed as an issue. |
| In sitemap + redirects | **Redirects to X** — the target is checked instead if same-origin; the redirect itself is listed. |
| In sitemap + blocked by robots.txt | **Contradiction** — the sitemap lists a page robots.txt forbids. Listed as an issue. |
| Found by links, NOT in sitemap | **Orphan** — the page exists and is linked, but Google may not know about it because the sitemap omits it. |
| In sitemap, no internal links point to it | **Unlinked** — in the sitemap, but nothing on the site links to it, so visitors (and crawlers following links) never reach it. |

### 1.5 Large sites — limits and prioritisation
- **Free cap: 50 pages per audit.** Market anchor: SEOmator's free GEO audit caps at 50 pages (cycle-1 brief). Our cap is our own decision, and it is stated on the page **before** the crawl starts, with the sitemap's total page count beside it ("your sitemap lists 412 pages — the free check covers the first 50"). When the cap is hit, the crawl stops and says exactly how many pages were left unchecked. A bigger crawl is a later decision, not a silent truncation.
- **Priority order** (which 50 get checked): (a) the pasted URL first; (b) the homepage; (c) pages linked from the homepage (depth 1); (d) sitemap order with newest `<lastmod>` first; (e) the rest by depth. The customer sees the most important pages, not an alphabetical dump.

### 1.6 Redirects, status codes, robots-blocked pages
- **Redirects:** follow up to 5. Record the chain. A chain longer than 2 hops is flagged. A page that redirects is **not** content-checked — it is reported as a redirect issue, and its target is checked instead.
- **Status codes:** recorded per URL (200 / 301 / 302 / 404 / 410 / 500). A 404 or 500 page is an issue, not a checked page — its checks are never run on an error body.
- **Robots-blocked pages:** never fetched. Reported as "blocked by robots.txt — couldn't check", a state distinct from both "missing" and "failed". The crawler identifies itself with a clear user-agent (e.g. `SEOQuickCheckBot`) and the page explains what it is; the exact user-agent string and its explanation page are decided at build time.

### 1.7 JavaScript-rendered pages — the honest limit
The crawler fetches raw HTML only. A page that loads its content with JavaScript (a React/Next client-side shell) will look empty to a plain fetch.
- **Detection:** a page with almost no visible text but JS bundles and an empty root element is flagged as "loads its content with JavaScript — the check sees only the loading shell".
- Such a page is **excluded from the thin-page verdict** — it must never be called "thin" when the real reason is that the content renders in JavaScript.
- The fix is a headless-browser render (Playwright/Chromium). That needs a real server with Chrome — a VPS-phase item (§3, Option B). It is not in Phase 1.

### 1.8 Politeness and crawl traps (server-side, enforced, not promised)
- About **1 request per second per host**; honour `Crawl-delay` when robots.txt states one.
- **URL normalisation** (§1.3) plus a **per-pattern cap** (e.g. at most 20 URLs sharing the same path pattern with different query strings) stops calendar pages, faceted filters (`?colour=`, `?sort=`), endless pagination (`?page=1…999`) and session IDs from trapping the crawl.
- **Hard caps enforced server-side, not by the page:** pages per audit (50 free), requests per minute, total crawl time. A crawl that hits a cap stops and says so.

---

## 2. Per-page checks

### 2.1 Which of today's 26 run per page — and which are site-wide only

Of the 26 checks (grounded in inspection `b97abae4`):

**Per page — 23 checks.** These run on every page checked: noindex block; secure address (https); address says what the page is about; mobile setup (viewport); canonical tag; social sharing tags (Open Graph); schema markup; title too long; title only partly says the topic; description too short; description sounds generic; main heading matches the topic; subheadings (H2); short page; page text covers the topic; topic appears early; easy to read; clear next step for visitors; no trust signals; images missing alt text; few links to your other pages; city not mentioned; contact / hours info found.

Note on topic: the "topic" is derived **per page from that page's own content**, not inherited from the homepage. A page about birthday cakes and a page about wedding cakes get different topics.

**Site-wide only — 3 checks.** These run once per audit, not per page: the AI-crawler door (robots.txt is one file per site; the per-page noindex is already check 1); the sitemap check (it is about the sitemap itself); Google Business Profile (business-level, always warns — the audit cannot see the profile).

### 2.2 Per-page additions a whole-site check needs

| New check | What it does | Weight (proposal, builder + Checkers to confirm) |
|---|---|---|
| Duplicate title | Same `<title>` on 2+ pages. Needs the crawl set — a one-page audit cannot see it. | w8 |
| Duplicate description | Same meta description on 2+ pages. | w7 |
| Broken internal links | Every internal link on the page is checked against the crawl results: target 404 / 410 / 500, or redirect. Reported per page with the broken URL named. | w6 |
| Canonical problems | Extends today's canonical check (w3) — **replaces it, does not double-count**: canonical missing; canonical points to a different URL; canonical points to a redirect or a 404; canonical points to a page that is itself non-indexable. | w5 (replaces w3) |
| Near-duplicate content | Two pages whose main text is near-identical (hash of the main text). | w6 |
| Dead-end page | No outgoing internal links at all — a visitor (and a crawler) cannot leave the page. | w3 |
| Thin page | Extends today's "short page" check (w11) with a **stated word-count threshold** and a site-wide thin-page count. The threshold is printed on the page, not hidden. | already w11 (check 16) |

**Indexability verdict — a verdict, not a check.** Each page gets one plain line: indexable / noindex / blocked by robots.txt / canonicalised away / redirects. It combines checks 1, 2 and 7 and is shown in the per-page table. It carries **no separate weight** — it reuses the checks it summarises, so the score is never double-counted.

**Orphan status — site-wide computation, per-page flag.** Computed from the link graph (§1.4), shown in the site-wide summary and flagged on the page's row. No separate weight — the fix is the sitemap/link work, already covered by the sitemap and internal-links checks.

**Images without alt text — already check 22 per page.** The addition is the **site-wide total** ("14 images across 6 pages have no alt text"), shown in the summary.

### 2.3 What is checked per page vs site-wide only — the rule
- **Per page:** anything read from that page's own HTML, URL, headers, or its links' targets.
- **Site-wide only:** anything read from one shared file (robots.txt, sitemap, llms.txt), the business profile, or the crawl graph as a whole (orphans, duplicates across pages, totals).
- A check that extends an existing one **replaces** that check's logic. The headline count counts each check once.

---

## 3. The server question

### 3.1 Why the visitor's browser CANNOT do this
1. **The free fetch budget is eaten by one small site.** Microlink free tier: 25 calls/day. A 50-page crawl needs at least 50 page fetches (plus robots.txt and sitemap) — more than **two days' allowance for one site**. A 10-page site needs ~12 calls — half the day's budget. The browser path cannot crawl even once.
2. **CORS blocks direct fetches.** The visitor's browser cannot fetch arbitrary sites directly — most sites do not allow cross-origin reads, which is exactly why Microlink exists as a proxy. A crawl of 50 different pages cannot be done from the page.
3. **A crawl takes minutes, not seconds.** A polite crawl (~1 request/second per host) needs 1–2 minutes minimum for 50 pages. A browser tab the customer closes kills it. There is no background running, no queue, no retries.
4. **Storage.** Fifty pages of results do not fit the current browser-only history (`sqc-history-v1` stores one audit's score). Cross-device history needs a server anyway (gap map C1/C4).

### 3.2 Option A — the $0 path: Cloudflare Workers free (RECOMMENDED FIRST)
**Cost: $0/month at our volume.** Estimate, sources: Cloudflare Workers pricing and limits docs (developers.cloudflare.com/workers/platform/pricing/), read December 2026, plus secondary checks the same month. Cheaper alternative: none — $0 is the floor. Nothing is bought or linked in this plan; a Cloudflare account is free and needs Ayoub's say-so before anything is created.

**How it works.** The static page sends the pasted link to a Worker. The Worker reads the sitemap, puts one job per page on a queue (Workers Queues), and each queue message triggers one small Worker invocation that fetches **one** page and runs its checks. The page polls the Worker for progress ("Checked 12 of 50 pages…") and receives the finished result. The finished result is also kept in the customer's own browser (localStorage, as today) — the server does not need to store full results to show them.

**Why the queue design is forced, not chosen.** Each Worker request on the free tier gets **10 ms of CPU time** (network waiting — fetch, KV reads — does not count toward CPU). One request cannot fetch and check 50 pages. One page per invocation keeps the parsing light enough to fit.

**Cost math per audit (estimates, same Cloudflare sources):**
- Worker requests: free 100,000/day. One 50-page audit ≈ 50–100 invocations (one per page + setup + progress + result). At 6 audits/day ≈ 600/day — **0.6% of the free allowance**.
- Queues: free 10,000 operations/day; each message costs about 3 operations (write + read + delete), so ~3,300 messages/day. One audit ≈ 50 messages ≈ 150 ops. At 6 audits/day ≈ 900 ops/day — **9% of the allowance**.
- KV writes: free 1,000/day. **This is the binding limit.** Design the writes to stay low (one write per page result = 50 per audit; 6 audits/day = 300/day = 30%). At roughly **20 fifty-page audits a day the write limit binds** — that is the scaling boundary, and the step then is Workers Paid (§3.3).
- KV reads: free 100,000/day. Progress polling is trivial against this.

**What Workers free cannot do:** no headless browser — JavaScript-rendered pages stay uncheckable (§1.7); no long-running requests — the queue design is mandatory; 10 ms CPU per invocation — parsing must stay light (simple HTML parsing, not a full DOM).

### 3.3 Option B — the cheapest paid path: Workers Paid, or a VPS
Two paid steps, in order of cheapness. **Both need Ayoub's explicit say-so first; neither is bought or linked in this plan.**

**B1. Workers Paid — $5/month minimum.** Estimate, source: Cloudflare Workers pricing, read December 2026. 10 million requests included, then $0.30 per million; CPU 30 million ms included. This is the step when the free tier binds (KV writes past ~20 fifty-page audits a day, or request volume past 100,000/day). Same architecture as Option A, no rebuild — only the billing changes. Cheaper alternative: stay on Workers free (§3.2) while volume fits.

**B2. A VPS — $3.50–$6/month.** Estimates, sources: Vultr $3.50/month is the cheapest paid backup (established December 2026); a standard small VPS is $5–$6/month (established). Per-audit hosting cost: $5/month ÷ 180 audits/month (6 a day) ≈ **$0.03 per audit**; at 100 audits a day ≈ **$0.002 per audit**. Bandwidth for fetching HTML pages is negligible. Domain/SSL: $0 (Let's Encrypt). Maintenance (updates, keeping it running) is agent time, not money.
- **What the VPS unlocks that Workers cannot:** a headless browser (JavaScript rendering + Lighthouse speed tests), bigger crawls without per-invocation CPU limits, cross-device history, scheduled re-crawls, shareable report links.
- **What runs on it:** a small custom crawler (Node or Python) plus a tiny API the static page calls. **OpenSEO** (Docker + a DataForSEO key, ~$0.08 per 150 keyword ideas — established estimate, December 2026) is the full-suite alternative, but it is heavier than a crawl-only job: it is the answer if Ayoub later wants keyword research, rank tracking and backlinks on the same box, not the cheapest way to crawl a site.
- Cheaper alternative: Workers free (§3.2) does the crawl at $0; the VPS is only needed for the things Workers cannot do.

### 3.4 Recommendation
**Build Phase 1 on Cloudflare Workers free ($0).** It matches the already-decided live-AI host, it follows the spending rule (free first), and it does the crawl at $0 a month at our volume. The VPS is the step when JavaScript rendering, speed tests, or volume beyond the free tier is needed — and it is the same server already named for history, speed and live AI checks, so nothing is wasted when that step comes. **The build itself is the only cost until then: no money leaves, no account is linked, no key is bought, unless Ayoub says so.**

### 3.5 What the crawl never includes
- **No backlink index.** No free keyless backlink index exists (gap map §5, established). A backlink check needs a paid index API — out of scope for this feature.
- **No rank tracking.** Google's 16 December 2026 sign-in wall broke tracking beyond position 30 for every tracker (cycle-1 brief). Rank tracking needs SERP reads and storage — out of scope.
- **No live AI queries** until the Workers live-AI work lands (Grok 4 Fast + Gemini 2.5 Flash-Lite, ~$0.0004 per audit on Grok — established estimate, December 2026; Gemini free tier $0). The crawl's per-page checks are readiness checks from the fetched page only.

---

## 4. What the customer sees

**One link in, whole-site out.** The customer still pastes one link — nothing else. The tool finds the sitemap from robots.txt or `/sitemap.xml` and lists the pages. Before the crawl starts, the page states the free cap and the sitemap's total ("your sitemap lists 412 pages — the free check covers the first 50, homepage first").

**While it runs.** A live progress line — "Checked 12 of 50 pages…" — while the customer waits on the page. No email: the one-link rule forbids email capture, so the result is not sent anywhere. The customer waits, or comes back to the same page.

**The per-page table.** One row per page checked:
- URL (shortened, full URL on tap)
- Per-page score out of 100
- Issue count and the top issue, in plain words
- The exact fix for that page — Plan 1 style: the exact text to paste, where it goes, one-tap copy button
- Indexability verdict (indexable / noindex / blocked / canonicalised away / redirects)
- "Couldn't check" rows with the reason (blocked by robots.txt, fetch failed, JavaScript shell)

Sorted worst first. Filters: all pages / with issues / duplicates / broken links / couldn't check. Each row expands to that page's checks.

**The site-wide summary** (above the table, plain numbers, all real):
- Total pages in the sitemap; pages checked; pages with issues; pages not checked, with reasons
- Sitemap gaps: orphans, dead sitemap entries, unlinked pages, blocked-but-listed pages
- Duplicate titles and duplicate descriptions (counts, with the pages named)
- Broken internal links (count, with the pages named)
- Thin pages (count, with the threshold printed)
- Images without alt text (site-wide total)

**Prioritisation shown, not hidden.** Homepage first, then the pages with the most issues, then the pages with the most internal links pointing at them. The customer sees the worst pages first, not an alphabetical dump.

**After.** A re-check compares with the last crawl stored in the customer's own browser (localStorage, as today): "Last time 68 across 50 pages — now 74." Cross-device comparison needs the server history work (gap map C1) and is not in Phase 1.

---

## 5. Scoring

### 5.1 Per-page score — same method as today
Each page is scored exactly like today's single-page audit: start at 100, pass = 100% of a check's weight, warn = 45%, fail = 0%, largest-remainder rounding to sum to exactly 100. Same checks, same weights, so a page's score means the same thing as today's single-page score.

### 5.2 The check count under Ayoub's ruling
- Per-page checks grow from 23 to **28**: the 23 existing per-page checks, plus duplicate title, duplicate description, broken internal links, near-duplicate content and dead-end page. Canonical problems **replace** today's canonical check (w3 → w5); thin page is today's "short page" check with a stated threshold; the indexability verdict carries no separate weight.
- Site-wide checks grow from 3 to **4**: AI-crawler door, sitemap, Google Business Profile, plus orphan status (computed from the graph, flagged per page).
- **Headline presentation:** "28 checks on each page, plus 4 site-wide checks." The two numbers are shown separately. A multiplied total ("1,400 checks run") is never the headline — it is arithmetically true but reads as a boast and invites comparison with IMVASA's 210.
- **Before the count changes:** fix Learn lesson 2 (53/14/18/15 is stale; the computed sample is 46/14/25/15) and the static "27 checks" honesty line (cleanup in flight). The headline count is computed from the checks actually run (Plan 7 in the cycle-1 queue: the count is derived, not written).

### 5.3 Site score — an honest aggregate, working shown
- **Site score = the mean of the checked pages' scores**, shown with the page count: "Site score 68/100 across 50 pages checked."
- **Second plain number beside it:** pages with no issues — "12 of 50 pages have no issues."
- **The area strip** (Read / Easy / Business / Trust) is recomputed from the actual checks run — it is already dynamic in the code — and shown for the site average, with the same "How your score is worked out" line as today.
- **"Couldn't check" pages are excluded from the average** and counted separately ("3 pages couldn't be checked — see why"). They are never averaged in as passes or as fails.
- **Never:** a single blended number that hides which pages drag it down. The table is the score's evidence, and it sits directly below it.

---

## 6. Risks and out of scope

### 6.1 What can go wrong
- **Crawl traps.** Calendar pages, faceted filters, endless pagination, session IDs. Mitigations: URL normalisation, depth cap 3, per-pattern cap, hard server-side caps (§1.8). A trap that slips through is stopped by the caps, not by the customer's patience.
- **Huge sites.** A 10,000-page sitemap. The free cap (50) stops the crawl; the customer is told how many pages exist and that the free check covers the first 50 by priority. A bigger crawl is a later decision.
- **Blocked fetches.** robots.txt disallow, 403/429 bot protection (Cloudflare and similar), sites that block the crawler's user-agent. Reported as "couldn't check" with the reason — never a pass, never a fail.
- **Cost overruns.** A crawl that fans out without limits could burn the Workers free tier (KV writes bind first, §3.2) or VPS bandwidth. Hard caps are enforced server-side, not by the page.
- **Abuse.** Someone pasting a huge site, or one site repeatedly, to burn the quota. Rate limits per IP and per site, plus a daily cap per site, are part of the server build — not an afterthought.
- **Slow or flaky target sites.** A page that takes 20 seconds to answer holds up the queue. Per-fetch timeouts (the page uses 8 s direct / 25 s Microlink today — the crawler needs its own stated timeout) and a per-crawl time cap; timed-out pages are "couldn't check", not failed checks.

### 6.2 Out of scope (stays out)
- Backlink index (no free keyless source exists).
- Rank tracking (Google's 16 Dec 2026 sign-in wall; needs SERP reads and storage).
- Live AI queries until the Workers live-AI work lands.
- JavaScript-rendered content and speed tests (headless Chrome / Lighthouse — VPS phase).
- Change alerts and monitoring (needs a scheduler plus email — and email capture is a rule change Ayoub must approve, not a build assumption).
- Shareable report links and cross-device history (server storage work, gap map S4/C1 — Phase 2).

### 6.3 What must never be faked
- No invented page counts. The count is the real `<loc>` count from the sitemap, or the real number of pages fetched — never an estimate presented as exact.
- No fake "pages audited" totals. Pages not checked are counted and named, not hidden.
- No "your whole site is fine" when only 50 of 412 pages were checked. The cap is stated before the crawl and repeated in the result.
- No estimated totals presented as exact, and no AI mentions presented as measured when unobserved (standing rules, gap map §5).

---

## 7. Build order and dependencies

**Phase 0 — now, no server, $0.** Nothing to build for the crawl itself. The sitemap row already exists (v67). The honesty line ("this audit checks one page") stays until the crawl ships.

**Phase 1 — Workers free, $0/month.** The crawl API on Workers (sitemap discovery, queue, one page per invocation, per-page checks, progress polling) + the per-page table and site-wide summary on the static page. Free cap 50 pages. **Needs Ayoub's say-so to create the free Cloudflare account setup — no money, but his explicit go-ahead first.**

**Phase 2 — cheapest paid, only when needed.** Workers Paid $5/month (estimate) when free limits bind, **or** a VPS $3.50–$6/month (estimates) when JavaScript rendering, speed tests, bigger crawls, cross-device history or shareable report links are wanted. Needs Ayoub's explicit say-so first.

**Phase 3 — later, only with revenue.** OpenSEO on the VPS for the full suite (keyword research, rank tracking, backlinks via DataForSEO) — only when there is money to pay the DataForSEO key.

**Dependencies (in order):**
1. **Plan 1 (exact copy-paste edits) first.** The per-page table needs Plan 1-style fixes on every row. Without it, the table shows problems without the exact fix — the weakest version of the feature.
2. **Plan 7 (grouped, honest count).** The headline count must be derived from the checks actually run before the count changes.
3. **Lesson 2 weight fix + "27 checks" fallback fix.** The scoring story must be true before it is extended. The fallback fix is in flight with the cleanup coordinator.
4. **The 50-page free cap decision** — confirm the cap with Ayoub before building (proposed: 50, market anchor SEOmator's free GEO cap).
5. **Workers-first vs VPS-first** — this plan recommends Workers free first (§3.4); confirm with Ayoub.

**Open decisions for Ayoub (nothing built until he answers):**
1. Confirm the 50-page free cap (or pick another number).
2. Confirm Workers free first, $0 — or go straight to a VPS.
3. Confirm the crawler may run under our own user-agent (a named bot that identifies itself).

## Sources used
- Inspection `b97abae4` of the live preview artifact (build `2c94ac86`, v116), 2026-12-18 20:45 — 26 checks, weights, fixes, fetch flow, readiness and JSON-LD cards.
- Cycle-1 watch brief, `hidden_files/24-7-watch/cycle-2026-12-18-2027.md` — FreeCrawl, OpenSEO, SitePulse, geo-skills, SEOmator/IMVASA/StitchSEO caps, Google 16 Dec sign-in wall.
- Gap map, `hidden_files/competitor-match-gap-map.md` — §4 server rows (S1–S16), §5 not-buildable-honestly, §8 scope.
- Cloudflare Workers pricing and limits docs (developers.cloudflare.com/workers/platform/pricing/), read December 2026, plus secondary checks the same month — 100,000 requests/day free, 10 ms CPU per invocation, KV 100,000 reads / 1,000 writes per day, Queues 10,000 operations/day, Workers Paid $5/month minimum.
- Cheapest stack (decided 2026-12-18 20:01, prices checked by search December 2026) — Grok 4 Fast, Gemini 2.5 Flash-Lite free tier, Vultr $3.50/month cheapest paid backup, xAI $5 minimum credit.
