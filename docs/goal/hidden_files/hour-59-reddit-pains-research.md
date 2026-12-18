# Hour 59 — Reddit/social pains research: "Google still shows my old title"

**Hour:** 59 (third hour of the Hours 57–60 block; rotation: Reddit/social pains, deeper)
**Topic:** "I fixed my title — so why does Google still show the old one?" The stale-snippet pain: the owner changes a title or description, searches Google, and sees the old wording for days or weeks.
**Researched:** 2026-12-18, ~05:45–06:00 Africa/Casablanca. All sources checked 2026-12-18.
**Grounding build:** post-Hour-58 build `468fc42e` (built 2026-12-18T04:49:53Z, SHA `2f3171f9…`, 5,715 lines), mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (mtime 2026-12-18 04:49). Line numbers below are from that mirror as read this hour. Do not cite stale build ids.

## Why this topic is fresh

Not already logged: Hour 38 (high-score gap), Hour 45 (post-audit journey), Hour 46 (guessed topic), Hour 47 (failed-read errors), Hour 48 ($49 price), Hour 51 (low-score panic), Hour 55 (cross-tool score disagreement), Hour 56 (GBP row), Hour 57 (AI row access vs mention), Hour 58 (urgency / the 3–6 month clock). Indexing itself is NOT the topic — Learn articles 14, 25 and 26 already cover "not indexed yet" and "crawled but not indexed" in depth, and the honesty lines at mirror lines 1419–1420 already tell the owner to run the `site:` check. This hour is the narrower, unlogged pain one step later: the page IS indexed, the owner HAS fixed the title, and Google still shows the old one. The closest neighbour is Hour 58's clock sentence, but that is a different clock (3–6 months for the benefit to show in search, appended to the "Fixed something?" re-check prompt at line 1458). This hour's clock is days to weeks, and it lives at the Google preview card, not the re-check prompt.

## 5 findings

### 1. The pain is near-universal after any title change — and the owner reads it as "my fix didn't work"

- Metanow, "Why Google Still Shows Your Old Title" (updated ~8 Dec 2026): "It happens after almost every SEO setup or relaunch. We update titles and meta descriptions, the client searches for their company, and Google still shows the old text." The article exists because the question is asked "regularly after SEO setups".
- KRK, "Title Tags and Meta Descriptions: What Google Rewrites, and Why" (updated ~21 Nov 2026): "a complaint we hear constantly: a site edits its title element, refreshes the browser, and the search result keeps the old wording."
- The mechanism is Google's stored copy: "Google does not read your website live when someone searches. It shows information from its index, a stored copy of your pages from the last time it crawled them. Until Google visits the page again, the old title and description remain." (Metanow)
- For our tool this is a trust risk, not just a knowledge gap: our audit's first fix is very often the title, and the owner checks the result by searching Google — the one place that will still show the old title. If nothing on the page warns them, the fix looks failed and the audit looks wrong.

### 2. There are exactly two causes, and only one of them is fixed by waiting

- Every guide separates the same two cases. TheseoBrief, "How Long Does It Take for SEO Title to Update on Google?" (updated ~23 Nov 2026): "When Google shows something other than your new title, there are only two possible causes: Google hasn't seen the change yet [time fixes this one] / Google has seen it and chose not to use it [waiting won't help here. You need to change the title]."
- SEO Sandwich (updated ~30 Sep 2026) lists five culprits under the same split: not recrawled yet; Google rewrote it on purpose; old signals (H1, Open Graph title, internal links) still outnumber the new one; Google is indexing a different URL (canonical/duplicate); the new title never reached Googlebot (cache, CDN, plugin, JavaScript).
- The owner's first job is therefore a diagnosis, not another edit: "The one question to answer: has Google seen your new title or not?" (SEO Sandwich). The guides' shared triage is: view source to confirm the new title is really live → URL Inspection in Search Console for the last crawl date → if the crawl predates the change, wait; if it postdates it, the title itself needs changing.
- The common self-inflicted error is re-editing in a panic: the owner changes the title again, or concludes the tool's suggestion was bad — when the page was right all along and only the stored copy was old.

### 3. Live page, last crawl, and search result are three different states — and our tool only shows the first

- Upward Web Studio, "Google Showing an Old Website Title or Description?" (updated ~6 Sep 2026): "The live page, Google's last crawl, and the search result are three different states. Verify them separately before changing the page again." And: "The browser displays the current live page. Google Search displays information from its crawling, indexing, and result-generation systems."
- Our Google preview card shows state 1 (the live page, read just now) and presents it under the heading "What Google shows" — but what it actually shows is what the page *asks* Google to show. The card's own muted line (mirror line 1487) says only: "This is what your page asks Google to show — Google sometimes rewrites titles and descriptions." The rewrite half is covered. The staleness half — that Google shows the copy from its last visit, not the page as it is now — is nowhere near the preview.
- The only other place that touches this is the "Fixed something?" re-check prompt (mirror line 1458): "This check updates as soon as your changes are published — Google itself typically needs 3–6 months to show the benefit in search." That is the ranking-benefit clock (Hour 58), not the snippet clock, and it sits in the score area, not where the owner is comparing the preview with Google.
- `#serpNote` (mirror lines 1491, 3496) only fires when there is no description at all ("Google invents this from random page text"). It never fires on the stale case, because the stale case has a perfectly good title — just an old one on Google's side.

### 4. The timing is days to weeks, from Google's own documentation — short enough to promise, long enough to panic over

- Google's title-link documentation, as quoted by KRK: Google "has to recrawl and reprocess the page to notice updates to these sources, which may take a few days to a few weeks."
- Metanow: "the most important pages usually show updated information within days to a couple of weeks after requesting indexing. Less important pages can take longer. Titles that Google chooses to rewrite may never show exactly as written."
- IndexerNow: "As long as it takes to recrawl and reprocess the page: hours for busy sites, days to weeks for quiet ones. A crawl request brings it forward."
- A brand-new site sits at the slow end of every estimate — small, rarely crawled, no authority — so "a few days" for a big site is "a few weeks" for our customer. That is exactly the window in which the owner is most likely to check, see the old title, and decide the fix failed. (Context, already in Learn 14: Gary Illyes, Google, Search Central Live Barcelona, 2 Oct 2026 — typical discovery ~20 hours, slowest cases weeks.)
- The honest boundary: after several weeks with no update, something else is usually wrong (noindex left on, robots.txt block, page not in the sitemap — Metanow's table). The line this hour proposes does not need to carry that triage; it only needs to stop the owner concluding "failed" in week one.

### 5. The same lag hits AI answers too — and the fix the owner should do is one Search Console request, not another edit

- TheseoBrief notes: "AI search can lag behind too. An old title or description can keep showing there until those tools crawl your page again." (Wix source cited there.) This connects to Hour 57's AI row: the "AI assistants can read this page" row is about access, and the same stored-copy lag applies to what AI assistants quote.
- The one useful action, in every guide, is the same: paste the URL into Search Console's URL Inspection, read the last crawl date, and request indexing once. "Requesting indexing puts the page in a queue; it does not update results instantly." (Metanow) The honesty lines at mirror lines 1419–1420 already point the owner at Search Console and PageSpeed Insights — but for indexing in general, not for this specific "I changed it and Google still shows the old one" moment.
- What NOT to do, per the guides: do not resubmit the sitemap to fix this (Learn 27 already says this), do not rebuild the site, do not keep re-editing the title. The change this hour proposes is a single sentence at the preview card — the place the owner is looking when they compare — not a new section, not a new Learn article, and not a new input.

## Competitor intel (standing rule — at least one competitor's best tool)

### THE ONE — Screaming Frog SEO Spider (NEW as "the one")

- **What it sells:** a desktop website crawler (Windows, macOS, Linux) that crawls a site the way a search-engine bot does. Free download crawls up to 500 URLs; a licence is **$279 per user per year** (£199 / €245; bulk $265/$249/$235 from 5/10/20 licences). One flat price, no feature tiers, no monthly plan. (Vendor pricing page, checked 25 Nov 2026 via GoOrbit; confirmed by FruitPunch review, Dec 2026, and aiignitions review, checked 14 Oct 2026.)
- **Strongest solution:** the crawl itself, plus the before/after. It requests every reachable URL and sorts what it finds into 300+ issues (broken links, redirect chains, missing/duplicate titles and metas, canonical and hreflang mistakes, robots directives). The paid version adds JavaScript rendering, scheduling, and **crawl comparison** — since v24 (May 2026) a scheduled crawl automatically compares the last two crawls and the completion email carries everything that changed; v25.0 (3 Nov 2026) added an MCP server so an AI assistant can start a crawl and read the results, JSON configuration, and a Social tab for Open Graph/X Card tags.
- **How it makes money:** yearly per-user licences; the free 500-URL tier is the door (enough for most small-business sites, so plenty of people never pay), and the licence is what a technician buys when the site outgrows it. Renewals cost the same as new licences; no discounts, including Black Friday.
- **Why it matters for us:** Screaming Frog sells the professional version of this hour's lesson — "what changed on my site vs what Google shows" as a diff between two crawls, with the change emailed to you. Our version is the plain-English minimum: one honest sentence at the preview, telling the owner the stored copy lags. Nothing to copy — its crawl-comparison machinery is a desktop technician's tool; our customer gets the one sentence that stops the panic.

### Second — Ahrefs (NEW as second)

- **What it sells:** the data suite — Site Explorer (backlinks, organic keywords, estimated traffic for any domain), Keywords Explorer, Site Audit, Rank Tracker, Brand Radar (AI-answer mentions). Free tier for websites you verify you own (Site Explorer, Site Audit, Web Analytics, no card). Paid: Starter **$29/month**, Lite **$129**, Standard **$249**, Advanced **$449** (all before tax; Enterprise quoted). Credit limits raised 4 Apr 2026 (Starter 100→200 credits/month, Lite 500→1,000).
- **Strongest solution:** Site Explorer + the index itself — the closest thing SEO has to a reference book; and Rank Tracker, which records the results page as it appeared, i.e. the stored-copy view our preview does not have.
- **How it makes money:** monthly subscriptions on a credit system (credits spent opening reports; Site Audit, Brand Radar and Rank Tracker don't use credits), plus add-ons (AI writing $99, extra users $40–$80/month). (Ahrefs blog pricing guide; Parible pricing page 4 Dec 2026; RankYak checked 14 Dec 2026.)
- **Why it matters for us:** Ahrefs can show the owner what Google actually stored, because it keeps its own crawl and its own history. We cannot — one link, no server, no history beyond the on-device score log. The honest move is to say so at the preview, which is exactly what this hour's change does.

### Third — Moz (NEW as third)

- **What it sells:** Moz Pro — Keyword Explorer, Link Explorer (Domain Authority, Spam Score), Site Crawl, Rank Tracker, On-Page Grader, MozBar browser extension, Moz Academy. Plans: Starter **$49/month** (one website), Standard **$99** ($79 billed yearly), Medium **$179**, Large **$299**. AI Visibility (tracked prompts across ChatGPT, Gemini, Google AI Mode, Perplexity) is in open beta since March 2026 and included on every plan, including the cheapest — the only suite in the set that does not charge extra for AI tracking.
- **Strongest solution:** the teaching plus one-number answers — Domain Authority, the Keyword Explorer Priority score ("which keyword first?"), and MozBar showing live-page metrics in the browser. The product is built for a beginner to read in one second.
- **How it makes money:** monthly subscriptions, one user per plan, extra users $49/month each; branded reports start on Medium ($179). (Moz pricing page, read 17 Nov 2026 via Citemuse; confirmed 2 Dec 2026 and 7 Dec 2026 by independent reviews.)
- **Why it matters for us:** MozBar is the same job as our preview card — "what is this page, right now" shown where the owner is looking — and Moz's teaching (the free Beginner's Guide) is the model our Learn articles already follow. The lesson for this hour: put the explanation where the owner is looking, not in a guide they have to go and find.

## GitHub trends

Re-read, NOT refreshed. File refreshed Hour 47 (~17:49 Dec 17, ~12 hours old, under a day). Nothing new to add this hour: the Claude SEO skills pattern (findings as prioritised jobs in plain English; a skill that invents findings is worse than one that says less) continues to support honesty lines like this one — say what the tool can and cannot see, in the owner's words.

## Verdict

The preview card is the one place on the page where the owner compares our audit with Google — and it is the one place that never says Google is behind. It warns about rewrites but not about staleness, so the owner who just fixed their title searches Google, sees the old title, and concludes the fix failed. One sentence at the card, in our own words, closes that gap. The score, the preview and the fixes are untouched; nothing new is asked of the customer.

## ONE concrete change (QUEUED after Hour 58's clock sentence — NOT applied this hour)

**Where:** the Google preview card (`#serpCard`), mirror line 1487 — the muted line directly under "this is how Google shows you". Static text, no new CSS/JS/input/link/signup. Sample-proves-it: the sample's preview card shows the same line (Sunrise Bakery).

**Current text (mirror line 1487, verbatim):**
> "This is what your page asks Google to show — Google sometimes rewrites titles and descriptions."

**Change to:**
> "This is what your page asks Google to show — Google sometimes rewrites titles and descriptions, and it may still show your old title for a few days or weeks after you change it, until it visits your page again."

**Why this exact change and nothing more:**
- It adds only the staleness half; the rewrite half is already there and stays word-for-word.
- It gives the timing in the owner's own scale ("a few days or weeks") — Google's own wording from its title-link documentation — without promising a date.
- It names the cause in plain words ("until it visits your page again") rather than jargon ("recrawl", "reprocess").
- It does NOT repeat the Search Console triage (already at lines 1419–1420) and does NOT touch Hour 58's clock sentence (line 1458, "Fixed something?" prompt — a different element about the 3–6 month benefit wait). The two "Google is slow" lines live in different places about different clocks; no collision, but the apply hour should verify both read correctly together.
- Queue position: after Hour 58's clock sentence. Full queue after this hour: Hour 54 bridge → Hour 55 cross-tool → Hour 56 GBP → Hour 57 aiMention → Hour 58 clock sentence → **Hour 59 stale-preview line (this one)**.

## Open questions for the Coordinator

1. **Queue:** after Hour 58's clock sentence — confirm.
2. **Report file?** Should the same sentence go into the free report file, or page-only? Lean page-only (same open question as Hour 58 OQ2 for the clock sentence — the apply hour should decide both together, since both are "Google is slow" lines).
3. **"A minute or so" one-word fix** (Hour 57/58 parked item — Hour 53's "up to a minute" understates the ~66s worst case) is still parked, not this change.
4. **Evidence gap, honest:** no direct Reddit thread URL was captured this hour — the search engine surfaced four independent December 2026 guides (Metanow, KRK, TheseoBrief, SEO Sandwich, Upward) that each describe the pain as a question they answer constantly/regularly, plus Google's own title-link documentation. The pain is well evidenced; a direct r/SEO or r/smallbusiness thread link is still outstanding and worth one check on the next Reddit-pains hour.
5. **AI-search lag** (TheseoBrief: old titles can keep showing in AI answers too) is noted but NOT in this change — it belongs with Hour 57's AI row, not the Google preview. A later hour can decide whether the AI row needs the same one-line treatment.
6. **"27 checks" placeholder** stays a known pre-existing item (not this hour).
