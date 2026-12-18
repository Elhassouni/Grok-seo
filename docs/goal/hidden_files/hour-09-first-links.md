# Hour 9 Log — Reddit/social pains: "Do I need backlinks?" (first links for a brand-new site)

**Sprint:** Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
**Run time:** Wed 2026-12-16 03:41–03:49 Africa/Casablanca
**Topic:** Second hour of the Hours 9–12 block — what people who JUST created a website actually ask on Reddit/social media about backlinks. Team model (Coordinator → Researcher → Builder → Checker), second full team hour.
**Sources (checked 2026-12-16):**
- lionuxe.com, published 4 Dec 2026, quoting Google's SEO Starter Guide; orangeknows.com, verified 5 Dec 2026; Gary Illyes, Sep 2023, via Search Engine Land
- alidigitalgrowth.com, Dec 2026; traffiklist.com, Dec 2026; Backlinko analysis of 11.8M Google results (~95% of pages have zero backlinks, updated Apr 2025)
- scienceofapps.com, updated 20 Nov 2026; algoblueprints.com, 2026
- rushilo.com, updated 3 Nov 2026; backlinkprice.com red-flags guide and 90-day plan, Dec 2026; seoprocheck.com, 2026; SE Ranking data via The HOTH (Aug 2026 spam update)
- GitHub trends file (02:21 today) re-read — still fresh, no new search needed; nothing in it changes this hour's topic.

## Findings

1. **Zero is a valid starting number — Google never set a link quota.** Google's SEO Starter Guide says other sites linking to you "happens naturally over time" and to focus first on making sure people know about your site. Links are an accelerator, not a threshold for getting found. Google's own launch checklist spends its steps on crawlability and distinct page content — no link count anywhere.
2. **The honest number is tiny — and it's referring domains, not links.** 0–5 referring domains can rank a low-competition/long-tail page; the first 15–40 relevant links do more than the next 300. ~95% of pages have zero backlinks at all (Backlinko, 11.8M results). Count unique sites linking to you — 100 links from one site count far less than 10 links from 10 sites.
3. **Your first links are free and already exist.** They come from relationships the owner already has: suppliers, partners, trade associations/chambers, Google Business Profile, the local paper, clubs they support. A link that exists because a real relationship exists needs no budget and no mass outreach.
4. **The $25 link emails in your inbox are a trap — and every new site owner gets them.** Cheap links ($5–$50) come from sites built to sell them; Google's spam systems ignore or neutralise them. Real editorial placements cost roughly $175–$1,000 each. Google ran several spam updates in 2026; SE Ranking data shows 16.71% of top-10 URLs fell past position 100 during the August 2026 update (vs 9.2% in a quiet week). Same pattern on Reddit (r/SEO, r/localseo): cheap bought links do nothing. Red flags: generic flattery with no mention of a specific page, a free email address, DA-only pricing, guaranteed rankings, pressure to pay fast.
5. **Order matters: pages first, links second.** Publish 3–5 genuinely useful pages before asking anyone for a link — nobody links to a thin site, and a link to a thin homepage wastes the visit. Then earn slowly: 1–5 new referring domains a month in the first 90 days.

## What NOT to copy
Any competitor's service, numbers, testimonials or text. The Backlinko 95% stat and the 16.71% spam-update figure are cited study figures — they stay in research only, not in the tool, per the Hour 8 rule.

## Concrete change applied to SEO Quick Check
**A plain-English "Your first links" strip directly under the "What happens next" timeline strip** (and before "How your score is worked out"), reusing the timeline strip's warm hand-made style (cream #fff8ea, dashed sunrise-orange border). Exact copy: heading "Your first links — no buying, no begging"; "Start with people who already know you: suppliers, partners, your local directory."; "You need 0 links to be found. A handful of real ones is enough to start."; "Ignore the $25 link emails — Google ignores those links too." Copy only, no new inputs, no signup, no borrowed stats.

## Status
- Coordinator decision: strip placed directly under the timeline strip, per Researcher's recommendation (answers the fear at the moment the owner reads what happens next, not as a task for a given day). Logged in the board discussion log.
- Builder: one artifact.edit, verification SUCCEEDED; new block reuses the existing `.what-next` class (no new CSS), unique heading id `first-links-h`, placed after `.what-next` and before `.score-how`; nothing else changed.
- **Checker sign-off: PASS** — inspection 8aa1bd84-31e6-4d95-9084-c1341826dc5f (audit 2026-12-16T03:46:36Z), build e35237f3. Strip renders with exact copy under the intact timeline strip; sample audit intact (Sunrise Bakery, 60/100, Grade C, 2 free fixes +6/+8, $49 once). One-link-only holds. 390px mobile: 0px overflow, no clipped text. No console errors.
- Caveat: the strip was confirmed via rendered DOM text/aria snapshot, not a pixel screenshot — same caveat as Hour 8. A cropped scrolled-to-strip screenshot is suggested as a follow-up.
- Public link still serves the previous version — re-sharing needs Ayoub's explicit ask. Not shared. Ayoub not messaged (no 4-hour block update due until after Hour 12).

## Still open
- Hour 5/6 open items carried over: no post-unlock visual capture of the current build exists yet; sticky "Copy 2 free fixes" button overlays bottom dashboard rows on mobile (minor, for a later hour).
- Price-anchor line ("$49 once" vs monthly subscriptions) noted in Hours 5–6 for a later sales hour — not built now.
- AI visibility checks and score history belong to Hours 13–16 — noted, not built now.
- Pixel-screenshot double-check of the Hour 8 + Hour 9 strips (cropped, scrolled-to-strip) — suggested follow-up.
- Hours 10–12 continue next hour with the next Reddit/social-pain topics (not knowing where to start; traffic drops for slightly older sites); the next 4-hour block update to Ayoub is due after Hour 12.
