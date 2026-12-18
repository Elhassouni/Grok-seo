# Hour 27 — Reddit/social pains, deeper + paywall pointer (live build)

**Date:** 2026-12-16, run 21:41–21:55. **Block:** Hours 25–28, third hour (new rotation cycle, competitors deeper).
**Topic:** "Reddit/social pains, deeper — what brand-new site owners are asking right now about getting their first traffic, and where they get stuck after launch".

## Researcher findings (full research: `hour-27-reddit-pains-research.md`)

1. **"I built it — why isn't anyone coming?" is still the top post.** Launching is not distribution: a new site has no links, no audience, no history. Realistic fast result is 50–300 targeted visitors in two weeks from borrowed traffic, not thousands; first search traffic takes 1–2 months (very low competition) to 3–6 months (typical new site).
2. **"Is my site even on Google?" is still the first panic — and owners confuse being listed with being found.** Google takes a day or two to a few weeks to index; `site:yourdomain.com` separates indexing from ranking. "Indexed is not the same as found."
3. **The local gap — the biggest one in the tool.** For a business serving customers nearby, the Google Business Profile decides the map block, not the website. Free, about 20 minutes to claim, and the fastest free move there is. The audit never mentions it once — a local owner can score 74/100 and still be invisible on the map.
4. **Borrowed traffic is the fast road, but dropping your link gets you removed.** r/SEO bans own-content links, r/marketing bans self-promotion; full answers keep sending readers for months, dropped links get removed and can get the site flagged as spam.
5. **The second stuck point: owners rebuild the site out of nerves, and measure the wrong thing** (broken analytics; 68% of US Google searches in early 2026 ended without a click). Second-order — recommended for a Learn SEO article, not a strip.

**Competitor check:** Ahrefs Free (renamed April 2026 from Webmaster Tools) — Site Audit (170+ checks, Health Score over time), Site Explorer and Web Analytics free forever for verified own sites, 5,000 crawl credits/project/month; earns via Starter $29 / Lite $129 / Standard $249 / Advanced $449 a month. Its Health Score over time is the paid-suite analogue of our Build 1 score history — but it tells a brand-new owner nothing in plain words about what to do first. SEOmator and DreamingAisles share the same gap: they audit the page and stop there.

**Verdict:** the tool already answers the first three questions (timeline — Hour 8; first links — Hour 9; indexing — Hour 12) but never the next one: where do my first visitors come from while Google takes months?

## The one concrete change this hour (Builder — Hour 26's queued paywall change)

Add a plain-English "what unlocks Days 3 to 7" line at the end of the 7-day plan, free view only: "Days 3 to 7 open up in the Fix-It Report — $49 once, no subscription, and yours to keep." + link "See the full report" (grounded against the live card heading "Get the full report — $49", not the research draft "See the Fix-It Report") scrolling to `#orderCard`. Hidden after the $49 demo unlock. Live export 4,294 lines, no drift from the Hour 26 check; line confirmed absent before the edit (not a no-op); single insertion in `renderPlan()`, existing `fix-link` class, no new CSS.

## Checker sign-off: PASS

Checker note: `hour-27-checker-note.md`, inspection 8fc40e2d (snapshot df3faf1a, same build as the Builder's inspection 814fc6fb). Line seen rendered verbatim, exactly once, directly after the Day 7 card in the sample audit (Sunrise Bakery, 60/100, Grade C); `#orderCard` exists; $49 card wording byte-identical; score 53/14/18/15, 2 free fixes (+6/+8, 60 → about 74), 5 locked fixes, one-link audit form all intact; 390px mobile 0px overflow, no console errors. Caveats (not defects): link-scroll (b) and unlocked-view hiding (c) are code-verified only — no live click possible in the inspection harness (the `auditState.unlocked` conditional in `renderPlan()` is verified, and after unlock `#orderCard` itself hides too, so line and target disappear together); 390px wrapping/tappability rest on the measured 0px overflow, not a cropped plan-block screenshot — a live-browser cropped shot + tap would close those two sub-points, no page change needed. The Hour 25 "Your next check" date line was NOT re-signed off — still withheld pending a live click-through (Hour 26), untouched by this hour.

## Queued for Hour 28 (Researcher's one concrete change)

Add an eighth strip, "Your first visitors — while Google takes its time", after the seventh strip, reusing the existing `.what-next` class, no links, no new check row. Exact copy in the research file (three lines: search is the slow road; free Google Business Profile, about 20 minutes; answer one real question in full where customers gather, link only if allowed).

## Coordinator decisions (Researcher's 4 open questions, all as recommended)

1. **Placement** — end of the strip sequence (after the seventh strip, before the 7 fix cards), as specified.
2. **Eight strips** — this is the last strip added for now; future hours fold, not add (page-length review already warned the strips bury the free fixes; compact redesign folds them into "Good to know").
3. **No links in the strip** — plain text only, like the other seven strips.
4. **Finding 5 traps (rebuild/measuring)** — Learn SEO article, not a strip.

Disagreement: none.

## Carried forward

- Hour 28 (22:39): Builder applies the eighth strip; Researcher takes the next rotation topic ("what makes a good audit", deeper).
- Hour 25 date line → still OPEN, needs a live click-through (Ayoub or a browser-capable agent).
- No WhatsApp message this hour — Hours 25–28 block update due after Hour 28.
- Public link NOT re-shared (Ayoub's 2026-12-16 17:44 decision stands).
