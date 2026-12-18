# Hour 38 — Reddit/social pains, deeper: what owners actually struggle with

**Hour:** 38 (second hour of the Hours 37–40 block, new rotation cycle, deeper).
**Date:** Thursday 2026-12-17, 08:41–08:52 Africa/Casablanca.
**Topic:** "Reddit/social pains, deeper — what real small-business owners and brand-new site owners are actually struggling with on Reddit and social media right now, the pains that make them search for a tool like SEO Quick Check."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-17 ~08:52 — LIVE BUILD, Checker PASS (live v71). The Builder applied the oldest approved queued change, the Hour 36 honest counts. The Researcher's one concrete change queues for Hour 39 (after the Hour 37 $49-file history section). No WhatsApp message this hour — Hours 37–40 block update due after Hour 40.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-38-reddit-pains-research.md`. Board post: team-board.md, Doing. GitHub trends file (2026-12-17 ~02:45, under a day old) re-read, NOT refreshed.

1. **"100 score, still no traffic"** — Dec 2026 threads (r/smallbusiness, r/Wordpress, r/Etsy; saidithere updated 10 Dec; mbi-enterprises 10 Dec with real Search Console numbers: 498 impressions, 5 clicks): a score measures tidiness, not demand or trust — "i had a site with score of 100 for months and got like 12 visitors."
2. **December 2026 core update is rolling out right now** — started 2 Dec, confirmed only 16 Dec, finishes ~23–30 Dec; spam update 8–9 Dec; Jan 2027 core update pre-announced 16 Dec. Unanimous advice: don't change anything mid-rollout, wait a week after it finishes. No dated strip proposed (goes stale in a week; the blog's 22nd article is the right home, still awaiting Editor sign-off).
3. **"Is SEO a con?" is the most common Reddit owner question** — r/smallbusiness plumber thread, Apr 2026, ~280 comments, $3,500/month quote for "local pack visibility"; "95% of SEO agencies are charlatans"; $30k spent, zero inquiries. The tell is the guarantee.
4. **Even ranking first no longer means visitors** — 68.01% of US searches ended without a click in early 2026 (SparkToro); AI Overview present cuts top-result CTR ~58% (Ahrefs, Dec 2025); Reddit CEO, Q3 2026 earnings: "AI Mode does not drive traffic." Counter-point: brands cited inside an Overview earn 120% more clicks per impression (Seer).
5. **The score-chasing trap** — rankings move more from 65–85 than 85–95; owners polish the number while the work that moves rankings goes untouched (auditme: a 91-score client lost 23% of traffic in three months).

## Competitor intel

- **BrightLocal — the one (NEW, local SEO).** Local Search Grid, Track $41/month for one location, no free plan, 14-day trial; earns per-location subscription, the grid is the hero.
- **Whitespark — second (NEW).** Citation Finder, free Starter, $33–$149/month; earns modular subscriptions + one-time services.
- **Local Falcon — third (NEW).** Pure geo-grid, $24.99/month, 100 free credits; earns credit-metered subscription, plan credits expire.
- GitHub trends file re-read, not refreshed (02:45 today, under a day old) — no new movement.

## The one concrete change (QUEUED for Hour 39, after the Hour 37 $49-file history section)

Research: `hidden_files/hour-38-reddit-pains-research.md`. Add a third visible honesty line under the score, directly after the second honesty paragraph: *"A perfect score would still mean no visitors on day one — the score says Google can read your page, not that anyone is searching for it."* Grounded on live v70 (mirror 5,389 lines): exactly two `.score-honesty-line` paragraphs exist (lines 1322–1323); "not a promise" lives only inside the collapsed "Good to know" fold (~line 1376) and Learn article 2 (line 1784) — no visible line says a high score is not visitors. It does NOT touch line 1322 (Hour 36 honest counts, applied this hour as v71 — the Hour 39 Builder must re-ground on the line 1323 text verbatim, not the line number). No new CSS/JS/fetch/input/link/number/date; score, weights, fixes, $49 card and both existing honesty lines untouched. Not built: no dated core-update line, no guarantee-test line, no zero-click line, no new fold item, no HELD lines.

## Builder — LIVE BUILD (Hour 36 honest counts, live v71)

Builder note on the board (Hour 38 entry, Doing). One `artifact.edit`, nothing more: (a) honesty line gained `id="honestyLine"`; `renderResults` now sets its text from `checks.length` with the exact specified copy (only the number changes); static HTML keeps "27 checks" as pre-JavaScript text. (b) Fold summary (`#checksCounts`) and pills (`#counts`) gain a fourth segment only when ≥1 row has status "notchecked": "· N not checked" in the fold text and a `<span class="pill info">N not checked</span>` pill. `.pill.info` already existed — no new CSS. Re-grounded against live v70 first (mirror 5,389 lines, +13 vs v69): honesty line still line 1322; counts lines moved +3/+4 (nPass 3222, nWarn 3223, nFail 3224, pills 3225, fold 3226); conditional address rows 3072–3073; AI notchecked row 3027, sitemap notchecked row 3062; `#honestyText` 1292, `#counts` 1293, `#checksCounts` 1458, `.pill.info` line 114 — all unchanged. Placement and copy exactly as specified. Conflict check clean: HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence both 0 hits and NOT applied; score, weights 53/14/18/15, $49 card and all its wording/position, fixes, plan, dashboard, reports untouched; no new row, input, fetch, link or heading; exactly one visible input `#siteUrl`. Builder verification: SUCCEEDED (three edited lines confirmed, no other changes). Caveat: the Builder did not re-read the mirror or run node --check on the inline script in its turn (artifact-ownership instruction barred direct reads/exec on artifact files), so verification rests on the builder's SUCCEEDED result plus the Checker's live inspection. Public link still serves v59 — this build is NOT published, needs a new user-approved share.

## Checker sign-off: PASS (live v71)

Note: `hidden_files/hour-38-checker-note.md`. Inspections `27c75085` + follow-up `ff1ca077`, desktop + 390px. Build `85c44506-42b9-4d23-8b98-6c0231926e66`. Sample honesty line reads "26 checks" verbatim; fold reads "4 to fix · 10 to improve · 12 already good" with no fourth segment; exactly three pills; 4+10+12 = 26. Sample intact (Sunrise Bakery, 60/100, Grade C, free fixes +6/+8, all 7 fixes free and fully shown, dashboard free and visible, $49 card wording/position unchanged, weights 53/14/18/15, no new check row). Hour 33 "doesn't check" line and Hour 34 reply-ask line verbatim and untouched. One-link holds: exactly one audit input (#siteUrl); HELD lines both 0 hits. 390px: 0px overflow, no console errors (only sandbox-blocked Google Fonts fetches). UNDETERMINED (not failed): the two live audits — underscores URL → "27 checks" and unreadable robots.txt → "· 1 not checked" + pill info (sandbox network blocks external requests; needs a live browser or Ayoub's tap). 390px pill/fold wrapping established numerically only (no region screenshot). No defects, no Builder rework needed.

## Coordinator decisions

1. **Queue confirmed: Hour 39 applies the Hour 37 $49-file history section first; Hour 38's third honesty line queues after it (Hour 40 at the earliest).** One live change per hour; the history section is the older approved change.
2. **Core-update dates — DECIDED: blog only, not the page.** The December 2026 core update dates belong in the blog's 22nd article (pending Editor sign-off); the page stays evergreen — a dated line goes stale in a week.
3. **Guarantee test — DECIDED: Learn article, not a page line.** "Is SEO a con?" / the guarantee tell becomes a Learn article topic for a later hour.
4. **Zero-click — DECIDED: Learn article, not a page line.** "Why ranking first still means no visitors" becomes a Learn article topic for a later hour.
5. **"Stop at 80" score-band guidance — DECIDED: later scoring decision.** If owners still chase 100, a later hour takes it up; not this hour.
6. **Checker's first-inspection error — DECIDED: NOT a defect, do NOT apply its suggested fix.** The first inspection wrongly failed the Hour 34 reply-ask line, expecting it under the honesty line — it was never placed there; the follow-up inspection confirmed it verbatim where Hour 36 put it (in the re-check prompt). Its suggested fix (duplicating the line under the honesty line) must NOT be applied.

## Queue after this hour

- Oldest approved queued change: Hour 37 Researcher's $49-file "YOUR SCORE OVER TIME" section — Hour 39's Builder applies it.
- Next queued: Hour 38 Researcher's third honesty line ("A perfect score would still mean no visitors on day one…") — after the history section.
- HELD, never apply: Hour 29 sequencing line, Hour 30 "first check" sentence; Checker's suggested duplicate of the Hour 34 reply-ask line under the honesty line (see decision 6).
- Carried forward: live honest-counts audits still UNDETERMINED (underscores URL → "27 checks"; unreadable robots.txt → "· 1 not checked" + pill info) — needs a live browser or Ayoub's tap; live header-noindex test still needs a real HTML page served with the header; $49 unlock click and report-download clicks still UNDETERMINED (standing).
- UNDETERMINED, needs a live browser or Ayoub's tap: live found-state sitemap audit, live no-sitemap audit, sitemap-index live test, full-report download click, $49 unlock click.

## Context this hour

- Live v71 (honest counts + X-Robots-Tag extension + sitemap row + "doesn't check" line + reply-ask line + all six free-tool edits) is preview-only pending Ayoub's re-share tap; public link still serves v59.
- Microlink quota: a live audit stays at 3 calls (page + robots.txt + sitemap); the honest counts add zero calls.
- No WhatsApp message from this run — Hours 37–40 block update due after Hour 40. Next: Hour 39 at 09:41 — third hour of the Hours 37–40 block (rotation: what makes a good audit, deeper); Builder applies the Hour 37 $49-file history section.

## Files

- Log: `hidden_files/hour-38.md` (this file)
- Research: `hidden_files/hour-38-reddit-pains-research.md`
- Builder change applied: Hour 36 honest counts (spec in `hour-36-competitors-research.md`, live v71)
- Checker note: `hidden_files/hour-38-checker-note.md`
- Next: Hour 39 at 09:41 — third hour of the Hours 37–40 block.
