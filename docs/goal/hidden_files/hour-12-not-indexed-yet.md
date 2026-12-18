# Hour 12 Log — Reddit/social pains: "My pages aren't showing up on Google" (indexing pain)

**Sprint:** Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
**Run time:** Wed 2026-12-16 06:42–06:51 Africa/Casablanca
**Topic:** Last pain of the Hours 9–12 block — what brand-new site owners whose pages don't appear in Google are told to check first. Team model (Coordinator → Researcher → Builder → Checker), fifth full team hour.
**Sources (checked 2026-12-16):**
- support.google.com/webmasters/answer/34397 (Google's own guide); serpsurfers.com (updated ~26 days ago); jwebconsultsmb.com (updated 5 days ago); solodigitaldesign.com (updated 12 days ago); vupsystem.com (3 Dec 2026); scanyoursite.app (updated 13 days ago); maazzindani.com (updated 18 days ago); indexcyborg.com (updated 28 days ago); launchrepo.dev (updated 2 Oct 2026); indexmachine.co (updated 46 days ago); hr92.com (updated 14 days ago); inflow.com.tw (updated 1 day ago); infoorbithub.com (updated 11 days ago)
- GitHub trends file (02:21 today) and top-competitors briefing re-read — both still fresh, no new search needed; nothing in them changes this hour's topic.

## Findings

1. **Most new sites that don't show up are one of three things: too new, a setting blocking Google, or Google never told.** Google's own guide says it can take a few weeks to notice a new site, and small sites in particular sometimes get missed (support.google.com; serpsurfers.com; jwebconsultsmb.com, 5 days ago).
2. **The quick check is `site:yourdomain.com` — and it tells you which problem you have.** No results at all = Google doesn't have your site (indexing problem, usually one setting). Pages listed but invisible in normal search = Google has it but ranks it too low (ranking problem, different fix) (solodigitaldesign.com, 12 days ago; vupsystem.com, 3 Dec 2026).
3. **The most common fixable cause is a leftover "hide from search engines" setting.** Builders hide a site while it's being built and the switch doesn't always flip back — WordPress "Discourage search engines" checkbox (adds noindex to every page), Shopify password page (hides all pages), or robots.txt saying `Disallow: /` (serpsurfers.com; scanyoursite.app, 13 days ago; maazzindani.com, 18 days ago).
4. **Google's own timings: weeks to notice a new site, days to a few weeks to crawl it.** A requested page is typically indexed in a day or so, up to a week or two; a brand-new small site takes 3–4 weeks for full indexing (indexcyborg.com; launchrepo.dev, 2 Oct 2026; indexmachine.co). Google's Gary Illyes (Search Central Live, Barcelona, 2 Oct 2026) gave typical times of ~20 hours to discover a new URL and ~1.5 hours to index it end to end — but slowest cases run to weeks or never, for quality reasons (hr92.com, 14 days ago).
5. **Search Console is the only place Google tells you directly — and "Discovered, not indexed" means wait, not panic.** URL Inspection says "URL is on Google" or "URL is not on Google" and gives the reason; "Discovered – currently not indexed" means Google knows the page but hasn't crawled it yet — link to it from other pages and wait (inflow.com.tw, 1 day ago; scanyoursite.app; infoorbithub.com, 11 days ago, whose own new site took 4 days to its first Google appearance and two weeks to 100+ impressions a day). Google's own line: "Don't expect every URL on your site to be indexed."

## What NOT to copy
Any competitor's service, numbers, testimonials or text. None of the top 3 (SEOmator, Seobility, Sitechecker) does a plain-English "not indexed yet" explainer for a brand-new owner — they run technical indexability checks inside a long audit, with no reassurance about how long a new site takes or what `site:` means. The gap this hour fills is a "check these three first" strip for someone who launched last week.

## Concrete change applied to SEO Quick Check
**A fifth small strip in the same warm hand-made style (cream #fff8ea, dashed sunrise-orange border), directly under the "If your visitors dropped" strip** — so the five strips now read as one reassurance sequence: what happens next → your first links → what to skip → if your visitors dropped → if Google doesn't show your pages yet, before the 7 fix cards. Exact copy: heading "If Google doesn't show your pages yet — check these three first"; "First, check what Google actually has: search site:yourwebsite.com — no results at all means Google hasn't found you yet, not that you've done something wrong."; "The usual culprit is a setting left over from building the site — a 'hide from search engines' switch, a password page, or a robots.txt that blocks everything."; "A brand-new site normally takes days to a few weeks to appear. Add your site to Search Console, send your sitemap, ask Google to look at your home page — then wait." Copy only, no new inputs, no signup, no borrowed stats.

## Status
- Coordinator decision: placement as a fifth strip directly under the "If your visitors dropped" strip, per Researcher's recommendation — it speaks to our main audience (the brand-new owner who just launched) at the moment they're reading the reassurance sequence; the heading is conditional, so owners it doesn't apply to read past it. The 7-day plan stays for tasks; this strip is the explanation plus the three checks. Logged in the board discussion log.
- Builder: one artifact.edit, verification SUCCEEDED; new strip reuses the existing `.what-next` class, placed between the traffic-dropped strip and the score-how block; nothing else changed. Build ac7dae63-4339-4932-9c8c-9bf03267d146. (No separate build ID returned by the edit handoff; the completion card ID was ac7dae63-4339-4932-9c8c-9bf03267d146.)
- **Checker sign-off: PASS** — inspection f5205ea1-f9e3-49af-b875-e143aec28151, build ac7dae63, audit 2026-12-16T06:46:15Z. Fifth strip renders with exact copy in the right place and order; all four earlier strips intact; sample audit intact (Sunrise Bakery, 60/100, Grade C, 2 free fixes +6/+8, $49 once). One-link-only holds. Desktop 1440×900 and 390px mobile checked: 0px overflow, no clipped text. No console errors. Diff vs previous build is only the new strip (+559 chars, +97 visible words).
- Caveat: the strips were confirmed via rendered DOM text/aria snapshot, not a pixel screenshot — same caveat as Hours 8–11 (the cropped scrolled-to-strip screenshot of all five strips could not be produced in this session either; the inspection session has no screenshot/cropping tool). A live-browser scrolled crop remains a suggested follow-up.
- Public link still serves the previous version — re-sharing needs Ayoub's explicit ask. Not shared.
- Hours 9–12 block complete. The 4-hour block update to Ayoub is due after this hour.

## Still open
- Hour 5/6 open items carried over: no post-unlock visual capture of the current build exists yet; sticky "Copy 2 free fixes" button overlays bottom dashboard rows on mobile (minor, for a later hour).
- Price-anchor line ("$49 once" vs monthly subscriptions) noted in Hours 5–6 for a later sales hour — not built now.
- AI visibility checks and score history belong to Hours 13–16 — noted, not built now.
- Pixel-screenshot double-check of the five strips (cropped, scrolled-to-strip) — suggested follow-up, needs live-browser screenshot capability.
- Hour 13 next (first hour of the Hours 13–16 block: what makes a good audit), then the next 4-hour block update after Hour 16.
