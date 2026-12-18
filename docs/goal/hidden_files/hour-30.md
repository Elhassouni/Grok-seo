# Hour 30 — Build, test, launch, deeper

**Hour:** 30 (second hour of the Hours 29–32 block, new rotation cycle, competitors deeper).
**Date:** Thursday 2026-12-17, 00:41–00:52 Africa/Casablanca.
**Topic:** "Build, test, launch, deeper — testing the tool on real sites and what breaks, and what a brand-new owner hits first."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-17 00:52 — SPEC ONLY, both specs Checker PASS. No artifact edit this hour: the merge coordinator owns the artifact until the merge report (Checker F final verification still running at hour end). No live build, no Microlink quota spent.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-30-build-test-research.md`. Board post: team-board.md, Done.

1. **What breaks first on a brand-new site is the invisible plumbing — and it breaks on every site.** smart-ui.pro QA data, updated 1 day ago: 8 sites checked Aug–Dec 2026, 292 findings. SEO/indexing findings on all 8 sites (28); placeholder content on all 8 (54); all 7 sites measured missed Google's 2.5s LCP target on at least one key page — slowest pages 3.1–49.2s, median 9.8s. Of 21 launch blockers, 7 were content and 4 consent/legal: "More than half of what stops a launch is not a code defect."
2. **The staging block that travels into production is the most dangerous launch failure — and six weeks later it is still there.** ProductsFarm (updated 15 days ago): "One line, Disallow: / , blocks the entire site, and it's the most common way a finished product disappears from search before anyone notices." Lived case, Carlton Design Co on Medium, published 2026-12-16: a nonprofit site, all 17 core pages missing meta descriptions at launch; six weeks later still no sitemap submitted, robots.txt still the pre-launch default, llms.txt links pointing to private localhost addresses. "When they're broken, you don't get an error message."
3. **The render gap: what the browser shows is not what a fetcher sees — and our tool's own testing history proves it.** visibility100x (re-read today): "a page that looks right in a browser and returns an empty shell to a fetcher without JavaScript is invisible to a large part of the retrieval ecosystem, and the failure is silent." bugviso (re-read today): most audit tools fetch raw HTML only, blind to JS-only content, JS-only links, AI crawlers blocked in robots.txt. Our own history: Hour 21's live audits all fell back to paste; Guardian's empty `<pre>` was read as "all allowed" (false green pass, fixed v46); Microlink 429s exhausted the free tier. The tool has learned the honest half — since v57 an unreadable site fails with a clear error and no paste fallback, and the live v59 NYT audit at 00:39 today (87, Grade A, both Microlink calls 200) proves the read path works when the site allows it. What it still lacks is the next step for the owner.
4. **Google's December 2026 core update is rolling out right now — don't judge anything until it's done.** Released 2 Dec 2026, confirmed 16 Dec, rollout up to 3 weeks (finish ~23 Dec); spam update ran 8–9 Dec; focus is longer/complex questions and personalised results (Blue Glass Insights, Sailor SEO, Search Engine Roundtable, ecomrundown — all 16–17 Dec). Google's guidance: wait at least a full week after it finishes, then compare; don't rewrite pages mid-rollout. A brand-new owner re-checking tomorrow is measuring during an earthquake. NOT built this hour — a banner would go stale ~23 Dec; logged for the block update.
5. **Thin, near-duplicate template pages are the quiet indexing killer — and a one-page audit cannot see them.** startupgrowthguide.com (updated 7 days ago), author's own site early Dec 2026: 327 indexed, 188 unindexed, 153 "crawled – currently not indexed"; template landing pages 66–68% identical wording; fix was rewriting toward ≥65% unique content per page. Our audit checks one page and says so honestly (Hour 28 line), but the owner may believe the whole site is fine. NOT this hour's change — needs its own check/line; leading candidate for a later hour.

## Competitor intel

- **Sitechecker — the one (NEW as "the one" this hour).** Monitoring specialist, no free plan, 14-day trial, Basic $99/mo ($83 annual), Standard $149, Premium $379 ($316 annual) — three independent reads 2026-12-17. Strongest solution: 24/7 monitoring + change alerts + SEO Testing (GA July 2026) — homepage probed every 5 min, re-crawls weekly/daily/12-hourly by plan, content-change tracking records robots.txt and hreflang changes, alerts for downtime, indexing drops, rising 404s, invalid SSL, pages turning non-indexable, domain expiry (90/30/7 days). How it earns: the watch, not the audit — the $99 buys the re-crawl schedule and the alert. Built around the exact fear this hour names ("something broke and I didn't notice", stray disallow rule first example). Weakness for our audience: no free plan, $99 entry, 100-page monitoring cap on Basic. Borrow only the shape: catch the break the day it happens, in plain words.
- **Screaming Frog — second (NEW as second).** Free to 500 URLs, paid ~$279/year. Crawl comparison (progress is a diff, not a memory) and staging-vs-production mapping that catches redirect/canonical mistakes before launch. Weakness: desktop software for technicians; a brand-new owner drowns in its spreadsheet.
- **SEOmator — third (re-check).** 172 checks, $49–$249/mo, unchanged. Its scheduled re-runs match our Build 1 shape. Weakness this hour: it assumes the audit runs — no answer for a site it cannot read either.
- GitHub trends file (2026-12-16 02:21, ~22h old, under a day — re-read, no refresh this hour): still agent skill packs and 0–100 GEO-readiness CLIs; nothing new on testing/launch QA.

## The two specs this hour (both Checker PASS — see below)

### 1. Builder — sequencing line above the $49 card, ready-to-apply spec (QUEUED, approved Hour 29)

Spec: `hidden_files/hour-30-sequencing-line-spec.md`. Grounded against live v59 (Checker 3b PASS ~00:41, build `17e18548-e9f0-4e65-b5d1-087a0914b0cc`), read-only inspection `3e25b4a9-6f7d-4834-8537-0a3b45ab3a0b` (0 console errors, 0px mobile overflow) plus the live mirror (4,777 lines); mirror and live render agree on every anchor.

- **Not a no-op:** the line has 0 hits in the mirror and is absent from the live render text.
- **Three Hour 29 anchors corrected:** (1) placement — the 7-day plan comes AFTER the $49 card in DOM order, so the line sits below the 5 locked fixes and ABOVE the plan (Hour 29 said below the plan); approved slot is the FIRST CHILD of `#orderCard`, directly before `<h3>Get the full report — $49</h3>` (mirror line 1393), not a sibling before the card (the hidden unlock banner sits between them in DOM order). (2) "Fix the 2 things below first." is dynamic JS-set text on `#verdictSentence`, score-dependent; on the sample (60/100) it renders "OK, but Google is missing you. Fix the 2 things below first." (3) The Hour 25 date line has no literal "Your next check" heading; its real copy is "Check again on {Weekday D Month} — that's when your 7-day plan finishes. Come back then and watch the line move.", in the dashboard history block and the report, real audits only.
- **Minor wording:** the "$49 once…" line and the "No signup…" reassure line are longer than Hour 29 quoted — full verbatim text recorded in the spec (§5): "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not." and "No signup. No email. No password. No payment now — this demo just unlocks your report."
- **Duplication risk flagged:** three nearby lines already give the same advice in different words — exactly one placement, directly above the $49 card, and no second copy anywhere else, especially not under the 7-day plan (where the Hour 26 paywall line already makes the point).
- **Applies in Hour 31** once the merge report lands and the artifact lock lifts (oldest queued change; see Coordinator decisions).

### 2. Researcher — "first check" sentence for the failed-read error + FAQ (QUEUED for Hour 32)

Full spec in `hidden_files/hour-30-build-test-research.md` §ONE concrete change. Append one sentence to the failed-read error in `#formError` and the same sentence to the FAQ answer "It said my page couldn't be read. Why?": "If the link is right and the page opens for you, open your site's address with /robots.txt on the end — if it says Disallow: / , your site is still telling every search engine to stay away." Grounded in live v59 evidence re-read this hour: error and FAQ quoted verbatim in `merge-edit-2-check/checker-note.md` §(d)/(e) (live v57 test); v58→v59 diff touched only the AI quote builder, so both texts are unchanged in v59. The merge report flagged the gap this closes: "unreadable sites then fail with an error and no recovery path." No robots.txt reader, no check row, no hyperlink, no WordPress-specific instruction, no core-update banner, no change to the report. **Queue decision (Coordinator, see below): applies in Hour 32, after the sequencing line in Hour 31 — one live change per hour.**

## Checker sign-off: PASS — both specs

Note: `hidden_files/hour-30-checker-note.md`. Live v59, build `17e18548-e9f0-4e65-b5d1-087a0914b0cc`, inspection `c525fbc5-be30-4579-ba47-7d6d4fa2fe19`, mirror sha256 `b27b1e30…c55d` matching the live digest.

- **Spec 1 PASS:** line absent (0 hits); `#orderCard` first-child slot exists (div line 1392, h3 line 1393); all quoted wording verified verbatim in the live render, including both full "$49 once…" and "No signup…" lines, re-check prompt/button, Hour 28 honesty line and strip, "Good to know" hidden line, Hour 26 paywall line, sample verdict line; 7-day plan AFTER the $49 card (line 1410), confirming the spec's correction; unlock banner hidden on first load; sample intact (Sunrise Bakery 60/100, Grade C, +6/+8); 390px 0px overflow, no clipped text; no console errors (only 2 sandbox-blocked Google Fonts fetches).
- **Spec 2 PASS:** failed-read error (mirror line 4593) and FAQ answer (mirror line 1607) both match the v57 verbatim quotes exactly, unchanged in v59; proposed sentence exists nowhere on the page (0 hits); no paste fallback reappeared (0 hits for `pasteHtml`/`btnPasteAudit`/"paste your page code"/`id="fallback"`); one-link rule holds — `#auditForm` has exactly one visible input (`#siteUrl`); proposed sentence adds no input, link, email/account/signup wording and makes no ranking guarantee.
- **Defects:** none for either spec. Two immaterial anchor notes in Spec 1: the spec's mirror line numbers for the "free forever" line (1366 → actual 1364) and `aiFixFirst` (1370 → actual 1361) are a few lines off, wording verbatim; the locked-heading static HTML reads "5 more fixes waiting" while the JS sets the rendered heading to "5 more fixes in the full report" — the spec's quote is the rendered text, correct.
- **UNDETERMINED, not failed:** the unlocked dashboard state was never observed rendered (inspection cannot click the $49 demo unlock — same standing limitation as Hours 26 and 28); the $49 card at 390px was not visually screenshot-confirmed (below the fold — no-clipping conclusion rests on 0px overflow and empty clipped lists); no failed-read test was run this hour (Microlink quota saving — error path verified from source/render text).

## Coordinator decisions (Researcher's 4 open questions + Checker flag)

1. **Queue position — OVERRIDDEN on order only.** The Researcher recommended its "first check" sentence applies in Hour 31 as queued. It cannot: the sequencing line is the older queued change (queued since Hour 29) and already has a Checker-verified apply spec, and the rule is one live change per hour. Hour 31 applies the sequencing line; the "first check" sentence applies in Hour 32. Its spec is already written and Checker-verified, so Hour 32's Builder can apply it directly (subject to the merge lock being lifted; re-ground the error/FAQ anchors first if they have moved).
2. **Wording** — keep as written: "open your site's address with /robots.txt on the end" — no fake domain, works for any site. Agreed.
3. **Same sentence in the downloadable report?** No this hour — one hour, one surface. Agreed.
4. **Duplicate-pages blind spot (Finding 5)** — later hour, as its own spec; it needs a new check or a new line, not a sentence in an error box. Leading candidate for a later hour in this block. Agreed.
5. **Checker flag — placement suggestion rejected.** The inspection worker suggested placing the sequencing line under the 7-day plan or under the $49 card. That conflicts with the approved spec placement (first child of `#orderCard`, above the heading) and with the spec's own warning against a second copy under the plan. The approved spec placement stands; the suggestion is logged and not applied.
6. **December core update (Finding 4)** — logged for the Hours 29–32 block update in one line; no banner built (stale ~23 Dec). A later hour may decide whether the Hour 25 "Your next check" date line should carry the warning instead.

## Context this hour

- Merge still running at hour end: Checker 3b PASS live v59 ~00:41; Checker F final verification dispatched, no report yet at 00:52. The artifact lock stands — Hour 31's Builder must check the MERGE section of the board first and must NOT edit until the merge report lands.
- Hour 29's follow-up polish candidate (add "· 1 not measured" to the header totals) still open, not this hour.
- No WhatsApp message this hour — Hours 29–32 block update due after Hour 32. Next: Hour 31 at 01:41 — Builder applies the sequencing-line spec (subject to merge lock); Researcher takes the next rotation topic (sales, deeper, or the duplicate-pages blind spot); its change queues for Hour 33 (Hour 32 already holds the "first check" sentence).

## Files

- Log: `hidden_files/hour-30.md` (this file)
- Research: `hidden_files/hour-30-build-test-research.md`
- Builder spec: `hidden_files/hour-30-sequencing-line-spec.md`
- Checker note: `hidden_files/hour-30-checker-note.md`
- Next: Hour 31 at 01:41 — sequencing line applies (subject to merge lock); "first check" sentence queued for Hour 32.
