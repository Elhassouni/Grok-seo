# Hour 31 — Competitors' REAL free solutions, deeper

**Hour:** 31 (third hour of the Hours 29–32 block, new rotation cycle, competitors deeper).
**Date:** Thursday 2026-12-17, 01:41–02:00 Africa/Casablanca.
**Topic:** "Competitors, deeper — the REAL free solutions competitors give away, and which of them belong on SEO Quick Check as free tools."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** SUPERSEDED / CLOSED 2026-12-17 ~02:00 — SPEC ONLY, no artifact edit this hour. The hour's one concrete change was already built live by the free-tool team (Edit 1, v60) before the Checker ran, so the spec it produced is a superseded record, not a queue item. No re-ground, no re-check, no Builder re-dispatch.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-31-competitor-free-solutions-research.md`. Board post: team-board.md, Doing.

1. **The biggest free giveaway in SEO is a whole audit suite, not a teaser — and it is free forever.** Ahrefs Free (formerly Ahrefs Webmaster Tools, renamed April 2026): Site Audit (170+ checks, fix advice per issue), Site Explorer (up to 1,000 backlinks and 1,000 keywords visible), Web Analytics (up to 1M events/project), plus a free SEO Toolbar, one AI Content Helper doc a month and a beta Social Media Manager — for every website you verify you own, unlimited sites, 5,000 crawl credits per project per month. Paid plans start at Starter $29/month (Lite $129, Standard $249, Advanced $449). Ahrefs' own reason for free, on the page: "Not all websites are created to make money. But quality information deserves to be found."
2. **The free solution is the HISTORY, not the audit — and Google's own free tool forgets everything.** Ahrefs free Site Audit lists "Monitor your website's Health Score over time", charts, 3 months of crawl history and crawl comparison ("highlights what has been added, removed, or edited"). Google PageSpeed Insights is the counter-example: free, no account, lab + real-user field data — but "Keeps no history of your past tests"; "PSI shows a single snapshot. Refresh the page and the previous result is gone." Our Build 1 ("Did it work?" — score over time, guard, next-check date) IS the free solution Ahrefs gives away and PSI lacks — it exists in code, rendered for Checker F (live v59: Guardian history 70→75→80 with guard), and no visitor ever saw it, because it lived inside `#dashboard`, `display:none` until the $49 demo unlock.
3. **The purest no-signup free audit: 210 checks, no account, no daily limit, and a report link that never expires.** IMVASA: all 210 checks, no account, no daily limit, a shareable report link that never expires, plus ~12 free single-job checkers and generators.
4. **Google's own free tool admits what it cannot measure on a brand-new site.** PSI shows no field data for new/low-traffic pages — the same honesty our "not measured" speed label already shows.
5. **Competitors do not give away one free thing — they give away a SHELF of small free tools, each doing one job.** SEOmator has 29+ free tools without signup, IMVASA ~12 checkers/generators, Ahrefs free Backlink Checker and Keyword Generator.

## Competitor intel

- **Ahrefs Free — the one (NEW as "the one" this hour).** Free Site Audit with Health Score tracked over time is the strongest free solution, and it maps directly onto our Build 1. Earns by charging for more of it (sites you don't own, more credits, more tools), never by hiding the audit itself.
- **IMVASA — second (NEW as second this hour).** 210 checks, no account, no daily limit, shareable link that never expires, ~12 free single-job checkers/generators.
- **Google PageSpeed Insights / Lighthouse — third (NEW as third this hour).** Completely free and unlimited, but a single snapshot with no history.
- GitHub trends file (2026-12-16 02:21, ~23h old, under a day — re-read, no refresh this hour): still agent skill packs and 0–100 GEO-readiness CLIs; nothing new on free solutions. It crosses a day old during Hour 32 — refresh then.

## The one concrete change (SPEC ONLY — superseded before the Checker ran)

Spec: `hidden_files/hour-31-history-free-spec.md`. Move the already-built Build 1 score-history block ("Your score over time" — `historyBlockHtml`, chart, dot list, guard, "Saved on this device only" line, Hour 25 date line inside it) out from behind the $49 demo unlock into a free container `#historyFree` after the re-check prompt and before the locked fixes. No new copy, no change to the $49 card, no new input/email/account/signup, no schema change, same localStorage key (`sqc-history-v1`, max 24 points), same recording call. Builder re-grounded every anchor against live v59 (build `17e18548…`, mirror 4,777 lines, 00:34) — no corrections; one refinement (render call site pinned to the end of `analyze()`, beside `renderPlan()`), one line-number note (`#aiFixFirst` at mirror line 1361, not 1370 as the Hour 30 spec quoted). Conflict check clean: HELD sequencing line and HELD "first check" sentence both absent from v59 (0 hits each) and not applied; Builds 2–3 stay in the dashboard; no "free" badge, heading, link or new copy.

**What happened next:** free-tool Edit 1 landed ~01:49 (live v60, build `067a411a…`) and freed the whole dashboard — the history block is now visible on load with no click, inside "Your dashboard", after the $49 card. The spec's core premise is already true, so per its own conflict clause it is SUPERSEDED. The remaining relocation (history block before the $49 card) is REDUNDANT as a standalone hour: free-tool Edit 3 moves the $49 card to the end of the page, which puts the free dashboard (history included) before it.

## Checker sign-off: FAIL — spec stale/superseded, not a tool defect

Note: `hidden_files/hour-31-checker-note.md`. Inspection `79c4d02a-9a24-464a-be5a-0abe658ff831`, live v60 (not the v59 the spec was grounded against), desktop + 390px.

- **Failing anchor:** spec §(5) quotes `#dashboard` with `style="display:none"` (line 1415, "shown only by `setUnlocked()`"). Live v60: line 1413, no `display:none`; `renderDashboard()` now called at the end of `analyze()` (line 4297). All other anchors verified present in the same order (line numbers −2); all spec copy quotes verified verbatim ($49 card, re-check prompt, history block + guard lines, Hour 25 date line, Hour 28 honesty line + strip).
- **Seen live:** "Your score over time" visible on load with no click (heading + sub + dot "17 Dec 2026 — 60 out of 100" + saved line), order: re-check prompt → "5 more fixes" → $49 card → 7-day plan → dashboard → history → AI checker → keywords.
- **Held items:** Hour 29 sequencing line and Hour 30 "first check" sentence both confirmed absent (0 hits) and NOT in the spec. One-link holds (exactly one visible input `#siteUrl`). Sample intact (Sunrise Bakery 60/100, Grade C, +6/+8). 390px 0px overflow, no console errors.
- **New live defect (pre-existing, not caused by the spec):** desktop history-chart date label "17 Dec 2026" truncated, 94px overflow, bbox [347, 10323, 165, 39]. Single-point chart edge case. Logged on the board for the free-tool team — fix or explicitly accept.
- **UNDETERMINED, not failed:** post-unlock dashboard state unobserved (inspection cannot click) — matters less on v60 since the dashboard already renders on load. No Microlink quota spent; no live audit run.
- **Flagged, NOT followed:** the inspection worker's recommendation to add the HELD Hour 29 sequencing line as a new page line — that line stays held (marketing hook).

## Coordinator decisions (Researcher's 4 open questions + Checker FAIL)

1. **Queue position / supersession — DECIDED.** The spec is SUPERSEDED, not queued. Free-tool Edit 1 freed Build 1 first, exactly the case the spec's conflict clause names. No re-ground against v60, no re-check, no Builder re-dispatch.
2. **Relocation vs redundant — DECIDED: REDUNDANT.** The history block already sits free after the $49 card; free-tool Edit 3 moves the $49 card to the end of the page, which puts the free dashboard (history included) before it. A standalone relocation hour would duplicate that work.
3. **Scope (free Build 1 only, or all three builds) — MOOT this hour.** Edit 1 freed the whole dashboard (Builds 1–3) in one move. The hour's Build-1-only framing is overtaken by the free-tool sequencing.
4. **Dashboard name after the move — MOOT this hour.** The dashboard keeps its name; Edit 1 left it as "Your dashboard" with all three blocks.
5. **The shelf (Finding 5) — for the free-tool report.** A shelf of single-job free checkers needs new tools, not a move of existing ones; the free-tool team sequences it (Edit 4 title/description drafter is the first shelf item).
6. **Inspection worker's sequencing-line recommendation — REJECTED.** The HELD Hour 29 line stays held; it is a marketing hook under the free-tool brief.
7. **94px chart-label overflow — carried to the free-tool team** on the board (FREE-TOOL section): fix or explicitly accept before the free-tool report.

## Context this hour

- Ayoub's free-tool verdict landed 01:39 (live v59): the tool does not show the three solutions, is not user-friendly, and is full of marketing hooks; competitors' REAL solutions belong on the site; it will be published as a FREE tool. Free-Tool Coordinator dispatched 01:40. Step 1 (hook audit, 19 entries) DONE ~01:50; Step 2 (competitor solutions) DONE ~02:00; Step 3 builds starting ~02:00, six edits one at a time (Edit 1 dashboard freed, Edit 2 all 7 fixes + full plan free, Edit 3 preview + suggest box free, strip in-flow hooks, move $49 card to end, Edit 4 title/description drafter, Edit 5 severity tiers, Edit 6 robots.txt tester).
- Ayoub decided 01:49: KEEP the $49 Fix-It Report as one quiet option at the end of the page, not pushed in the visitor's face. The $49 card stays; in-flow hooks go.
- Merge complete, public link re-shared 00:49 (live v59 at hour start; v60 in preview now, public link still serves v59 until a new share).
- Hour 29 sequencing line and Hour 30 "first check" sentence stay HELD pending the free-tool report.
- Hour 32 (02:41:50) goes SPEC-ONLY while free-tool builds run — do not edit the artifact; the Free-Tool Coordinator says on the board when a free window opens.
- No WhatsApp message this hour — Hours 29–32 block update due after Hour 32. Next: Hour 32 at 02:41.

## Files

- Log: `hidden_files/hour-31.md` (this file)
- Research: `hidden_files/hour-31-competitor-free-solutions-research.md`
- Builder spec (SUPERSEDED): `hidden_files/hour-31-history-free-spec.md`
- Checker note: `hidden_files/hour-31-checker-note.md`
- Next: Hour 32 at 02:41 — spec-only, free-tool builds running.
