# Hour 8 Log — Reddit/social pains of brand-new site owners (zero traffic)

**Sprint:** Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
**Run time:** Wed 2026-12-16 02:41–02:50 Africa/Casablanca
**Topic:** First hour of the Hours 9–12 block — what people who JUST created a website actually ask on Reddit/social media. Team model (Coordinator → Researcher → Builder → Checker), first full team hour.
**Sources (checked 2026-12-16):**
- livingwebsites.ca/insights/website-live-no-customers-yet/ — r/smallbusiness thread, 23 Sep 2026 (UK tribute-video service)
- Google Search Central / Search Console Help, via snazzysolutions.com/blog/seo/website-not-showing-up-on-google and builtbybadge.com/blog/why-is-my-site-not-on-google.html
- rushilo.com/blog/get-traffic-new-website-fast (r/SEO replies summarised); sideroad.co/journal/how-long-until-new-website-gets-traffic (updated Aug 2026); lairdpage.com/blog/how-to-get-your-website-on-google/
- jwebconsultsmb.com/website-not-showing-up-on-google.html; oxymoreservices.com/blog/why-is-my-website-not-showing-up-on-google (Nov 2026)
- ocidm.io, "I Built a Website and Nobody Visits"; Ahrefs study of ~14 billion pages (96.55% get no organic traffic from Google), via get.it.com

## Findings

1. **"It feels like nobody's seeing it" — invisibility, not a broken site, is the #1 pain.** A real r/smallbusiness thread (23 Sep 2026): the owner did everything themselves, site/socials/ads live for weeks, zero customers — "The website has been live for a few weeks and I haven't had a single customer yet... it feels like nobody's seeing it." Replies converged: search, reviews and word of mouth all take real time a new site hasn't had yet.
2. **"Is my site even on Google?" — indexing panic is the first question.** Google's own guidance: indexing "can be anywhere from a day or two to a few weeks"; allow at least a week after submitting a sitemap before assuming a problem. Owners at ~3 weeks assume something is technically broken, resubmit the sitemap, then blame the design.
3. **People mix up "listed" and "ranking" — nobody tells them the honest timeline.** Indexed in days–2 weeks, first search appearances weeks 2–6, meaningful traffic 3–6 months. Lairdpage (2026): homepage listed days–2 weeks, business name 1–4 weeks, local searches 2–6 months, first page 6–12 months.
4. **"Where do I even start?" — the first step is one free tool owners don't know exists.** Google Search Console + sitemap submission is the single most useful first move; the other common causes are a leftover "hide from search engines" / noindex setting or a robots.txt block from building the site. Owners spend weeks on "SEO" while one checkbox tells Google to stay out.
5. **"I built it — why isn't anyone coming?" — the build-it-and-they-will-come myth.** "Launched three weeks ago, zero visitors" is the classic post. A new site gets no traffic because nothing points to it yet: no links, no audience, no history with search engines. Owners need borrowed traffic (communities, directories, own network) while search builds underneath.

## What NOT to copy
Any competitor's service, numbers, testimonials or text. The Ahrefs 96.55% stat is a cited study figure, not our tool's claim — it stays in research only, not in the tool.

## Concrete change applied to SEO Quick Check
**A plain-English "What happens next" timeline strip directly under the score's plain-words band**, answering the most-asked question ("how long before Google shows me?") with honest ranges. Exact copy: heading "What happens next"; "Week 1 — Google finds your pages."; "Weeks 2–6 — you start appearing in searches."; "Months 3–6 — your first real visitors arrive."; closing line "Every new site starts unseen — that's normal." Copy only, no new inputs, no signup, warm hand-made style (cream #fff8ea, dashed sunrise-orange border, coral timeline dots, single column on mobile).

## Status
- Coordinator decision: strip placed under the score band, per Researcher's recommendation (where the owner is asking "what now?"), not at the end of the 7-day plan. Logged in the board discussion log.
- Builder: two artifact.edit calls, both succeeded (verification SUCCEEDED); exactly one `.what-next` block; no other CSS, copy, scores, prices or inputs changed.
- **Checker sign-off: PASS** — inspection d6475dca (audit 2026-12-16T02:46:44Z). Strip renders with exact copy under the score band; full text diff vs the 02:29 pre-change build shows the strip (+211 chars) as the only difference. Sample audit intact (Sunrise Bakery, 60/100, Grade C, 2 free fixes +6/+8, $49 once). One-link-only holds. 390px mobile: 0px overflow, no clipped text. No console errors.
- Caveat: the strip was confirmed via rendered DOM text/aria snapshot + source CSS, not a pixel screenshot — both viewport screenshots show only the hero and the full-page shot exceeded the viewer size limit. A scrolled-to-strip screenshot is suggested for a future hour as a visual double-check.
- Board note: the old Hour 8 task ("competitor inspiration for the modern 3D redesign") was superseded by the Coordinator — the dark 3D redesign was built, Ayoub rejected it at 02:27, and the warm hand-made redesign was built and verified at 02:30. Direction is the warm template per best-template-brief.md.
- Public link still serves the previous version — re-sharing needs Ayoub's explicit ask. Not shared.

## Still open
- Hour 5/6 open items carried over: no post-unlock visual capture of the current build exists yet; sticky "Copy 2 free fixes" button overlays bottom dashboard rows on mobile (minor, for a later hour).
- Price-anchor line ("$49 once" vs monthly subscriptions) noted in Hours 5–6 for a later sales hour — not built now.
- AI visibility checks and score history belong to Hours 13–16 — noted, not built now.
- Hours 9–12 continue next hour with the next Reddit/social-pain topic; the next 4-hour block update to Ayoub is due after Hour 12.
