# SEO Quick Check — 90-Day Plan: Monthly Cost and How the Job Gets Done

**Written:** Fri 2026-12-18, for Ayoub.
**The 90 days:** Fri 18 Dec 2026 – Wed 17 Mar 2027 (Day 1 = 18 Dec, Day 90 = 17 Mar).
**Where we stand today:** public link serves v89; preview is v118 (the cleanup completed 20:47 — Bakery sample removed, 22 items out, credibility rebuilt from real workings; one open fix: the credibility section lists 29 entries but claims 26 checks — repair running, two Checker sign-offs to follow); the JSON-LD card and the AI-readiness card are in the preview, both waiting on a live tap on Ayoub's phone; a 24/7 watch runs every 4 hours (research → repos → engineering plans); the live AI check is designed (Grok 4 Fast + Gemini 2.5 Flash-Lite on Cloudflare Workers free); the $49 Fix-It Report is one quiet card at the end; $299 done-for-you fixes are approved; the 20 free checks outreach pack exists and has never been sent — it is the path to the first $1.

**The spending rule for this whole plan, non-negotiable:** always be smart on spending. Free tiers first. Cheapest paid option only when a free route genuinely cannot do the job. Every cost below is labelled as an **estimate** with its source, and shown next to its cheaper alternative. **Nothing in this plan is bought, linked or subscribed** — payments are parked by Ayoub's decision of 2026-12-17 (he will not link payments or a bank account now). Month 1 costs $0. Any paid step in Months 2–3 needs his explicit say-so first.

---

## 1. Monthly cost table

All figures are **estimates, not quotes**. Prices change; re-check before spending anything.

### Month 1 — Fri 18 Dec 2026 – Sat 16 Jan 2027

| What it is | Cost | Free / cheaper alternative | Needs Ayoub's say-so? |
|---|---|---|---|
| Hosting the tool — GitHub Pages (live now at elhassouni.github.io/Grok-seo/) | $0/month | — this IS the free route | No |
| Fetching customer sites — Microlink free tier, 25 requests/day, no card (about 6 full audits a day; a live audit is ~4 calls: page + robots.txt + sitemap + llms.txt) | $0/month | — this IS the free route | No |
| AI engines for the live check — nothing spent yet; the readiness score works from the link alone | $0 | Gemini 2.5 Flash-Lite free tier ($0, no card) and Grok 4 Fast API (see Month 3) — not needed in Month 1 | No |
| Building (cleanup, exact-edit fixes, watch plans) — agent work on the static page | $0 cash | — no tool or service to buy | No |
| **Month 1 total — $0 path** | **$0** | | |
| **Month 1 total — cheapest paid path** | **$0** | Nothing paid is needed in Month 1 | |

### Month 2 — Sun 17 Jan – Mon 15 Feb 2027

| What it is | Cost | Free / cheaper alternative | Needs Ayoub's say-so? |
|---|---|---|---|
| Hosting — GitHub Pages | $0/month | — | No |
| Fetching — Microlink free tier (25/day) | $0/month | Spread audits across days if the cap is hit; the 20 free checks need ~4 days at 6/day | No |
| AI engines — still $0; all Phase 2 builds are client-side (readability, llms.txt/robots/sitemap checks, score-over-time in the browser, social-card previews) | $0 | — | No |
| Optional early test: Grok API credit, one-time top-up | $5 once (not monthly) | Gemini free tier ($0) covers the Gemini half; Grok is the only half that costs anything | **Yes — only if he wants live-AI testing early** |
| **Month 2 total — $0 path** | **$0** | | |
| **Month 2 total — cheapest paid path** | **$0** (or $5 once, if he approves the Grok test credit) | | |

### Month 3 — Tue 16 Feb – Wed 17 Mar 2027

| What it is | Cost | Free / cheaper alternative | Needs Ayoub's say-so? |
|---|---|---|---|
| Hosting the tool — GitHub Pages | $0/month | — | No |
| Whole-site crawl server — VPS, about $5–$6/month (estimate from the Dec 2026 architecture decision; cheapest paid backup is Vultr at $3.50/month; Oracle Always Free is $0 but can be reclaimed if idle 7 days) | $5–$6/month | Cloudflare Workers free tier (100,000 requests/day, $0) can run the live AI check, but a whole-site crawl is heavier — the VPS is the honest answer for crawling; Workers stays the free route for the AI check | **Yes — this is the server decision** |
| Live AI check — Grok 4 Fast API credit, one-time top-up | $5 once (not monthly) | Gemini 2.5 Flash-Lite free tier ($0, no card) for the Gemini half | **Yes** |
| Live AI check — running cost after the top-up | ~$0.0004 per audit on Grok; $0 on Gemini free tier. About $0.07/month at 6 audits a day, about $2/month at 100 audits a day (estimate from token prices: Grok $0.20/1M input, $0.50/1M output) | OpenRouter, one key for both engines: $5 minimum top-up + 5.5% card fee = $5.80 for $5 of credit; same list prices, no markup — but it loses Gemini's $0 free tier, so direct is a few cents a month cheaper | **Yes — and pick the route: direct APIs (cheapest) or OpenRouter (one key, simpler). Still unanswered from 18 Dec** |
| Keyword data — DataForSEO key, about $0.08 per 150 keyword ideas (estimate) | $0 in this plan | Not built in the 90 days — keyword volumes are out of scope; the tool uses the page's own words (Build 3) instead | Not needed |
| **Month 3 total — $0 path** | **$0** (plan + design only; crawl and live check stay as plans, not live) | | |
| **Month 3 total — cheapest paid path** | **$10–$11 once, then $5–$6/month** (one month of VPS + one $5 Grok top-up; the $5 of Grok credit buys ~12,500 checks and lasts years at 6 checks a day) | | |

### The 90-day totals, side by side

| Path | 90-day cash cost |
|---|---|
| **$0 path** (everything free: GitHub Pages, Microlink free, Cloudflare Workers free, Gemini free tier; server work stays as plans) | **$0** |
| **Cheapest paid path** (server switched on in Month 3) | **$10–$11 total** in the 90 days, then **$5–$6/month** after |

### The trap never to pay

**Microlink Pro: $49/month for 46,000 requests** (verified via microlink.io, Dec 2026; free tier is 25 requests/day, no card). That is the expensive way to lift the fetch cap. The smart way: the $5–$6/month VPS fetches sites directly and removes Microlink entirely — $49 buys what $5 does better. **Never pay Microlink Pro.**

### Not a tool cost

A Muse Power upgrade (£14/month, about $20) is **not needed to build any of this**. It only gives Ayoub more room to work on his phone. It is not in the totals above.

### Spending traps already switched off

- xAI (Grok) auto top-up is ON by default (+$5 whenever the balance drops below $5, no monthly maximum). If a Grok top-up is ever approved: switch auto top-up OFF and set a monthly cap first.
- Gemini free tier condition: Google uses free-tier prompts to improve its products. That is the price of $0.
- Grok $15/month subscription does NOT buy API tokens — a subscription buys chat usage in the app; API usage is billed separately per token. Never buy a subscription expecting it to power the tool.

---

## 2. The 90 days in three phases

### Phase 1 — Days 1–30: Fri 18 Dec 2026 – Sat 16 Jan 2027 — "Finish what's in flight, get the first $1"

**What ships:**
- Cleanup landed in preview v118 (22 items removed: Bakery sample, hero teaser, sample auto-run, seeded history point, all Sunrise Bakery mentions, Legend/Imran link, stale "2 free fixes" split, "27 checks" fallback fixed to "26 checks", stale AI-form comment). One open fix: the credibility section lists 29 entries but claims 26 checks — repair running, two Checker sign-offs to follow before it is called done.
- The public link re-shared (only when Ayoub says so) so it stops serving v89 and shows the new version.
- Watch Plan 1 (P0): every fix ships its exact copy-paste edit — the exact text to paste and exactly where to put it, with a copy button. No new input, no new section, no price change.
- The #2 JSON-LD card and #7 AI-readiness card signed off — by Ayoub's live taps on his phone (Copy tap + paste, live audit on a real site).
- The 20 free checks sent — the outreach pack (Reddit reply, Facebook post, WhatsApp/DM note, day-3 follow-up, cold email, tracker) finally used. Target from the pack: about 1 sale, about 5 replies.

**What it costs:** $0. Everything in this phase is static-page work on free hosting.

**What Ayoub has to do himself (nobody else can):**
- Tap Copy on the business-profile card in the preview, paste it, compare it with what's shown.
- Run a live audit on a real site on his phone — the only real proof the audit works on a live page.
- Tap the $49 demo unlock and look at the downloaded report file (never seen downloaded yet).
- Send the 20 free checks — the pack is written; only he can send it.
- Answer: done-for-you turnaround + guarantee for the $299 offer; support contact + refund rule for the $49 card.

**What "done" looks like:** the public link shows the new version; every fix carries its exact edit; the 20 checks are sent; the first sale is made — or at least the first 5 replies are in. If the first $1 hasn't landed by Day 30, the plan still holds: the tool is shippable and the funnel is running.

### Phase 2 — Days 31–60: Sun 17 Jan – Mon 15 Feb 2027 — "Make the audit deeper, still free"

**What ships (watch Plans 2–7, all client-side, all $0):**
- Plan 2 (P0): "How AI sees your page" — citation-readiness panel inside the audit (JSON-LD valid as a graph, llms.txt present, a direct answer in the first ~100 words, one clear topic stated early, FAQ structure). A second number, never mixed into the 0–100 SEO score. Ruling already made (18 Dec): new checks may change the "26 checks" headline and the 53/14/18/15 weights — re-weight openly, headline count always equals the checks actually shown.
- Plan 4 (P1): readability + keyword-density checks, computed in the browser from the fetched page ("reads like school year X", top repeated phrases shown). Pattern from the readlevel library (MIT, zero dependencies, browser-ready).
- Plan 6 (P2): llms.txt / robots.txt / sitemap "ready for AI agents" checks — present / missing / couldn't check, with the exact file contents to paste when missing. A failed fetch reads "couldn't check", never "missing".
- Plan 3 (P1): score-over-time from the customer's own browser (localStorage) — "Last time 60/100 on 18 Dec — now 74/100", with per-check movers and a "Forget my last check" control. Nothing leaves the device.
- Plan 5 (P1): live social-card previews next to the Google preview (from the page's own Open Graph / Twitter tags; missing tags show the empty state + the exact tags as a fix).
- Plan 7 (P2): all checks grouped (content, technical, AI visibility), each group with its own passed/total, headline count computed from the rendered list.

**What it costs:** $0. No server, no keys, no subscriptions.

**What Ayoub has to do himself:** keep answering the open decisions as they come (the route choice — direct APIs vs OpenRouter — is still unanswered from 18 Dec); one live audit on his phone per new group, to prove it on a real site.

**What "done" looks like:** the audit shows the new groups, the headline count is honest and matches what's shown, a returning customer sees their score move over time, and the tool still asks for one link only.

### Phase 3 — Days 61–90: Tue 16 Feb – Wed 17 Mar 2027 — "The whole site, and the live AI check"

**What ships (only with Ayoub's say-so — both need money):**
- The whole-site crawl: sitemap-first — the customer still pastes ONE link, the tool reads the sitemap to find every page, checks each one, and shows a per-page table (URL, score, issues, exact fix) plus a site-wide summary (orphans, duplicates, broken links, sitemap gaps), worst first. Runs on the $5–$6/month VPS. The implementation plan is being written now (free); the build starts only when he approves the server.
- The live AI check: the Worker asks Grok 4 Fast + Gemini 2.5 Flash-Lite the owner's real questions and records whether the site is named, cited or absent. Runs on Cloudflare Workers free hosting + the $5 Grok credit. Gemini stays on its free tier. Labelled as a live check only when it really asks the engines — until then, the readiness score is the honest version.

**What it costs:** $10–$11 in Month 3 (one month of VPS + one $5 Grok top-up), then $5–$6/month. $0 if he says not yet — the plans stay ready.

**What Ayoub has to do himself:** the server/payment call (the one decision payments were parked on — his call, when he's ready); a live whole-site check on a real site on his phone; the route choice (direct vs OpenRouter) if not already made.

**What "done" looks like:** a whole-site table live for one real site, and a live AI check answering real questions on a test site — both proven by his own phone tap, not by a sandbox.

---

## 3. The revenue path

Free tool → $49 one-time report → $299 done-for-you fixes → whole-site check (price to be decided).

- **Free tool:** the funnel. One link in, score + checks + 7 fixes + 7-day plan + downloadable report, no signup. This is what the 20 free checks sell.
- **$49 Fix-It Report (one-time, not a subscription):** one quiet card at the end of the page. "$49 once. No subscription, no trial, no card stored, no auto-renewal." Its only exclusive job is the record — score over time, all 7 fixes with copy-paste steps, every check pass or fail, the 7-day plan, in one file.
- **$299 done-for-you fixes (approved 17 Dec):** the human service — someone else does the work. Turnaround and guarantee still unanswered; those answers are needed before it can be sold honestly.
- **Whole-site check (price PROPOSAL ONLY — never decided):** options, not a decision — (a) a one-time whole-site report at $49–$99 once (competitor anchors, Dec 2026: SEOmator GEO audit free to 50 pages, paid $49–$249/month; Screaming Frog licence ~$279/year; Sitechecker $99/month); or (b) fold the crawl into the $299 done-for-you as the reason to buy it. Ayoub picks, when the crawl exists. No price is presented as decided until he says so.

**The honest maths:** the first $1 is the proof, not a forecast. The outreach pack targets about 1 sale and about 5 replies from the 20 free checks. If one of the 20 buys the $49 report, that is $49 — the goal's first $1 and the first proof the funnel works. No monthly revenue number is promised in this plan.

**What is unproven (said plainly):** no $1 yet; no live audit on a real site by Ayoub's phone; the $49 file has never been seen downloaded; the whole-site price is undecided; the live AI check has never asked an engine.

---

## 4. Risks and honest limits

- **His unanswered decisions are the biggest slip risk.** The server/payment call, the route choice (direct vs OpenRouter), done-for-you turnaround + guarantee, support contact + refund rule for the $49 card. Every one of them blocks something in Phase 2 or 3. Nothing in this plan assumes an answer.
- **The Microlink daily cap (25 calls/day, ~6 full audits/day).** The 20 free checks need spreading over about 4 days. If traffic grows past that, the honest fix is the VPS crawler (which removes Microlink entirely), never the $49/month Microlink Pro.
- **The server needs his payment call.** Phase 3 cannot start without it — payments are parked by his decision, and this plan does not re-ask; it waits for him to bring it up.
- **The live-audit proof only he can do on his phone.** Sandbox checks cannot fetch real sites. Until he runs a live audit on a real site, every "it works" claim about a live page is unproven.
- **The watch keeps adding plans.** Every 4-hour cycle can add to the queue. The build queue must stay one change at a time, each with two Checker sign-offs, or the queue explodes and nothing ships. New plans wait their turn.
- **Whole-site crawl costs scale with pages.** A 5-page site is trivial; a 5,000-page site is a crawl job with real CPU time. Page limits and prioritisation belong in the build, not as a surprise.
- **Out of scope, always:** a backlink index (no free keyless source exists), rank tracking (needs a SERP API + storage), fake reviews or fake customer photos, copied competitor wording/numbers/design, guaranteed score rises, and exact keyword volumes presented as exact. The tool says what it checks and what it doesn't.

---

## Sources for the cost figures (estimates, Dec 2026)

- GitHub Pages: $0 — live now at elhassouni.github.io/Grok-seo/ (confirmed 18 Dec 2026).
- Microlink: free 25 requests/day, no card; Pro $49/month for 46,000 requests (~$1.07/1,000) — verified via microlink.io search results, Dec 2026.
- Cloudflare Workers free: 100,000 requests/day, $0, no card — Cloudflare free tier, Dec 2026.
- Gemini 2.5 Flash-Lite: free tier $0, no card; paid $0.10/$0.40 per 1M tokens — Google AI pricing, Dec 2026.
- Grok 4 Fast API: $0.20/1M input, $0.50/1M output; minimum credit purchase $5 (Explore tier); ~$0.0004 per audit; $5 ≈ 12,500 checks — xAI pricing, Dec 2026.
- OpenRouter: $5 minimum top-up + 5.5% card fee ($0.80 minimum) = $5.80 for $5 of credit; provider list prices, no markup — OpenRouter pricing, Dec 2026.
- VPS: $5–$6/month estimate from the Dec 2026 architecture decision; Vultr $3.50/month cheapest paid backup; Oracle Always Free $0 but reclaimable if idle 7 days.
- DataForSEO: ~$0.08 per 150 keyword ideas — from the OpenSEO setup notes, Dec 2026.
- Competitor price anchors: SEOmator, Semrush, Ahrefs, Screaming Frog, Sitechecker — cycle-1 watch brief, 18 Dec 2026.
