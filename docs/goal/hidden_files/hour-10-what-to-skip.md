# Hour 10 Log — Reddit/social pains: "I don't know where to start" (what to skip)

**Sprint:** Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
**Run time:** Wed 2026-12-16 04:41–04:47 Africa/Casablanca
**Topic:** Third hour of the Hours 9–12 block — what people who JUST created a website actually ask on Reddit/social media when an audit hands them a long list of issues: which fix first, how many things to do, what can wait, what is a waste of time. Team model (Coordinator → Researcher → Builder → Checker), third full team hour.
**Sources (checked 2026-12-16):**
- viaens.com (160-step checklist, updated ~51 days ago); riichimirza.com (25-step beginner guide, updated ~22 days ago); seoguru.ai (12 Aug 2026); seofable.com (15 Jul 2026); christopholivierconsulting.com (last reviewed Oct 2026); topblogs.online (published 20 Sep 2026)
- Google's SEO Starter Guide, "Things we believe you shouldn't focus on" (read 20 Aug 2026; also omnistu.com, read 15 Nov 2026)
- GitHub trends file (02:21 today) and top-competitors briefing re-read — both still fresh, no new search needed; nothing in them changes this hour's topic.

## Findings

1. **The overwhelm is the pain itself — and the guides admit it.** The big checklists run to 150–160 steps, and the guides themselves warn against doing them all: viaens.com says "Nobody needs all 150 done before results show up" and "resist the urge to tackle all 160 items in a week." riichimirza.com (Dec 2026) names the feeling directly: "You've read a handful of SEO guides now, and instead of feeling clearer, you feel more overwhelmed than when you started. Every article [gives] a different priority… and nobody seems to agree on where to actually begin."
2. **Every source agrees on the order: indexing first, then pages, then links.** seoguru.ai (12 Aug 2026): "Fix indexability first… Expect meaningful traffic by month four to six, not week two." seofable.com (15 Jul 2026) phases it: days 1–30 indexation, days 30–60 content depth, days 60–90 early links — "sequence matters more than completeness." christopholivierconsulting.com (Oct 2026): "Do them in that order. A new domain has no authority to spend, so foundation beats volume." This matches our Hour 8 timeline (indexing → clicks → traffic) and Hour 9 (links last).
3. **Google itself publishes a skip-list — the strongest "what can wait" answer there is.** The SEO Starter Guide's "Things we believe you shouldn't focus on" section names: the keywords meta tag ("Google Search doesn't use the keywords meta tag"), content length ("no magical word count target, minimum or maximum"), heading number and order ("from Google Search perspective, it doesn't matter"), keywords in the domain or URL, and treating E-E-A-T as a ranking factor ("No, it's not"). This is Google's own voice telling a new owner what is a waste of time.
4. **The real list is small — most new sites are missing a few basics and wasting time on the rest.** topblogs.online (20 Sep 2026): "Most new sites don't have a shortage of SEO tasks. They have a few basics missing, and a lot of time going into things that don't matter." Its whole list is 15 things worth doing and 5 to skip, none of it needing paid tools. The "how many things do I have to do" answer is: a handful, done in order — not 150.
5. **What the top competitors teach — and what none of them does.** SEOmator (points won back), Seobility (red priority flags) and Sitechecker (cost of each error) all order fixes by impact — and all three are already in our tool from earlier hours. What none of the top 3 does is tell the owner what **not** to do. The gap this hour fills is a "skip for now" list, which is the missing half of "which fix first": permission to ignore the rest.

## What NOT to copy
Any competitor's service, numbers, testimonials or text. The Ahrefs 1B+ pages / ~96% zero-traffic figure is research-only (cited via jupiterdigitalmarketing.com) and stays out of the tool per the Hour 8 rule.

## Concrete change applied to SEO Quick Check
**A third small strip in the same warm hand-made style (cream #fff8ea, dashed sunrise-orange border), directly under the "Your first links" strip** — so the three strips now read as one reassuring sequence: what happens next → your first links → what you can skip, before the 7 fix cards. Exact copy: heading "What you can skip for now — honestly"; "The keywords tag, a magic word count, perfect heading order — Google says none of these move the needle."; "Buying tools or links before Google can find you — that money can wait."; "Do the two fixes above first. Everything else is for later, not for today." Copy only, no new inputs, no signup, no borrowed stats.

## Status
- Coordinator decisions: (1) Placement directly under the "Your first links" strip, per Researcher's recommendation — completes the reassurance sequence where the owner is already reading. (2) Wording "Google says…" kept — factual, sourced from Google's own SEO Starter Guide, and plain-English honesty is the tool's voice. Logged in the board discussion log.
- Builder: one artifact.edit, verification SUCCEEDED; new strip reuses the existing `.what-next` class (no new CSS), placed between the "Your first links" strip and the score-how section; nothing else changed. Build 0345ab5d.
- **Checker sign-off: PASS** — inspection e8b20acc-53a7-4b92-8501-c51c604953b2, build 0345ab5d. All three strips render in order with exact copy; both earlier strips intact; sample audit intact (Sunrise Bakery, 60/100, Grade C, 2 free fixes +6/+8, $49 once). One-link-only holds. 390px mobile: 0px overflow, no clipped text. No console errors. Text diff vs previous build is only the new strip (+305 chars).
- Caveat: the strips were confirmed via rendered DOM text, not a pixel screenshot — same caveat as Hours 8–9 (full-page screenshot exceeds viewer size limit; no cropped scrolled-to-strip shot delivered). Pixel proof of all three strips remains a suggested follow-up.
- Public link still serves the previous version — re-sharing needs Ayoub's explicit ask. Not shared. Ayoub not messaged (no 4-hour block update due until after Hour 12).

## Still open
- Hour 5/6 open items carried over: no post-unlock visual capture of the current build exists yet; sticky "Copy 2 free fixes" button overlays bottom dashboard rows on mobile (minor, for a later hour).
- Price-anchor line ("$49 once" vs monthly subscriptions) noted in Hours 5–6 for a later sales hour — not built now.
- AI visibility checks and score history belong to Hours 13–16 — noted, not built now.
- Pixel-screenshot double-check of the three strips (cropped, scrolled-to-strip) — suggested follow-up.
- Hours 11–12 continue next hour (traffic drops for slightly older sites next); the next 4-hour block update to Ayoub is due after Hour 12.
