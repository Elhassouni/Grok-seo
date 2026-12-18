# Hour 33 — What makes a good audit, deeper: what the best audits measure, show and leave out

**Hour:** 33 (first hour of the Hours 33–36 block, new rotation cycle, competitors deeper).
**Date:** Thursday 2026-12-17, 03:41–03:56 Africa/Casablanca.
**Topic:** "What makes a good audit, deeper — what the best audits measure, show and leave out, and what a brand-new site owner actually needs from one."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-17 ~03:56 — SPEC ONLY, no artifact edit this hour (free-tool Edit 6 Checker FAIL ~03:29, three robots.txt tester defects to fix; hourly team stays spec-only until the free-tool Coordinator posts that free-tool work is complete). Checker sign-off: PASS (spec-only). The one concrete change queues for a later hour, pending the free-tool report. Hours 33–36 block update due after Hour 36.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-33-audit-quality-research.md`. Board post: team-board.md, Doing. GitHub trends file (2026-12-17 ~02:45, under a day old) re-read, NOT refreshed.

1. **The `noindex` check already exists in live v65** (mirror lines 3003–3004, fail weight 14 / pass weight 10, full WordPress fix card) — siseo (updated 16 Dec 2026), worldxgrowth (11 days ago) and troiana (18 Sep 2026) all call it the first blocking check, so Hour 23's "we do not check noindex" is now stale and no noindex row may be re-suggested; the only remainder is the `X-Robots-Tag` header variant, which the meta-only check cannot see.
2. **The best audits now publish a "what it does not measure" table** — siteseoaiaudit.com (updated 20 days ago) lists rankings, traffic, backlinks, content quality and AI mentions as "No" with where to look instead ("Rankings and traffic are results. The audit measures conditions that influence results"), and our audit never says what it does NOT check anywhere on the page.
3. **"If you cannot say what a finding costs, leave it out"** — troiana (18 Sep 2026) and rightthing.agency (153 days ago): volume kills audits, and the fix is saying what was left out, not adding more rows; our Edit 5 tiers already answer the "every issue matters" lie, the leaving-out half is still missing.
4. **A free audit can only describe the outside** — redwagon.agency (8 days ago): without Search Console it "cannot tell you what Google actually indexed, which queries you already rank for, or which pages produce revenue", so it must point the owner there; our speed row already follows this rule ("not measured"), the new line extends it to rankings, traffic and backlinks.
5. **The fold summary still does not add up** — verified live v65 line 3209: the sample reads "3 to fix · 10 to improve · 12 already good" = 25 while the honesty line says "26 checks", because the "not measured" speed note is tallied nowhere; Hour 29's Checker already flagged this as a later-hour polish, not a defect, and it is NOT this hour's change.

## Competitor intel

- **Seobility — the one (NEW).** Free SEO Checker, 200+ factors, six score groups, prioritised task list, free shelf without registration, Basic free forever; paid Premium €59.90 / Professional €99.90 / Agency €209.90 a month. Strongest solution is the prioritised task list; it earns by selling the watching (daily rank tracking, AI visibility, backlink monitoring, uptime alerts). Weakness: 3 checks a day without an account (5 with a free account, tested 2 Dec 2026) — the re-check cap we must never copy — and it assumes keywords to track. Borrow only the shape (finished free audit + shelf), never the count, cap or prices.
- **Site SEO AI Audit — second (NEW).** Free audit ~50 checks/page, up to 10,000 pages per check; strongest solution is its published "What it does not measure" table. Paid model not verified, not quoted. Weakness: a crawl report, not a plan, built for established sites. Borrow only the shape — the limits stated in plain words, shrunk to one line.
- **SEOmator — third (re-check, no change).** Free 172-check audit, 29 free tools, Starter $49 / Growth $99 / Scale $249 a month. Weakness unchanged (one page per run, B2B narrowing, confusing 172/251/398 counts).

## The one concrete change (SPEC ONLY — Checker PASS, queues for a later hour)

Spec: `hidden_files/hour-33-doesnt-check-spec.md`. Add one static "What this audit doesn't check" line directly under the Hour 28 honesty line (live v65 mirror line 1322, before the closing `</div>` at 1323, same `.score-honesty-line` class): "This audit doesn't check your rankings, traffic or backlinks. A brand-new site has none of those yet — those numbers live in Search Console, free, once people start visiting." Visible without opening the Detailed checks fold; adds no check row, so "26 checks" stays true with no companion count edit; no score, fix, price or plan change; no new input, email, account or signup wording; no link. Builder grounded it against live **v65** (mirror 5,140 lines, 405,437 bytes, modified 2026-12-17 03:16:32) — no corrections to the Researcher's anchors; conflict check clean (HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence both 0 hits and NOT applied; no sitemap row yet, so no conflict with the queued Hour 32 spec; the two specs are independent and may land in either order). Sequence after the Edit 6 defect fixes, pending the free-tool report; superseded if a "doesn't check" line lands first.

## Checker sign-off: PASS (SPEC ONLY — NOT a live-build PASS)

Note: `hidden_files/hour-33-checker-note.md`. Inspection `42dbc0ab-ede7-4c33-9ce3-338e708708bd`, live v65, build `b5b7c534-cc4e-40b5-83aa-bb6c07a2c119`, desktop 1440×900 + mobile 390×844. Every anchor verified against live v65 by direct mirror read and rendered inspection; spec claims verified (no "doesn't check" line, held lines absent, no sitemap row); copy checks out; internal consistency holds; CHECKER TARGETS (a)–(o) all verifiable at apply time. Sample intact (Sunrise Bakery 60/100, Grade C, +6/+8); one-link holds (exactly one visible input `#siteUrl`); 390px 0px overflow, console_errors empty. Defects: none. Caveats: "$49 card is mid-page" adjudicated — spec claims wording + position unchanged, which holds ("end of the page" is the free-tool brief's shorthand for end of the audit section, signed off by Checkers 3–5); Google Fonts fetch failures in the capture are the known sandbox egress artefact; dashboard post-unlock state UNDETERMINED (inspection cannot click — spec does not touch it); history-chart date label not re-observed (per Checker 6 it does not reproduce on v65).

## Coordinator decisions (Researcher's 5 open questions)

1. **X-Robots-Tag header — DECIDED: probe in a later hour.** Whether the tool can see response headers is a Builder/Checker probe for Hour 34 or 35, not a change this hour. A header-based noindex check is a separate change if the probe says the tool can see headers.
2. **Placement — DECIDED: under the honesty line, as specified.** The point of the line is that it is visible without opening the Detailed checks fold; putting it at the end of the fold would hide the honesty it exists to state.
3. **Wording — DECIDED: keep as written.** "A brand-new site has none of those yet" speaks to the primary audience; three items keep it short.
4. **Fold-summary counts — DECIDED: a later hour's own change.** The 25-tallied vs 26-claimed gap (speed note tallied nowhere) is a polish, not a defect: either "· 1 not measured" in the fold header, or folded into the Hour 32 sitemap apply hour (which changes the count to 27 anyway). Not this hour, not this spec.
5. **AI mentions — DECIDED: leave out of this line.** Three items keep it short; AI mentions belong in the AI-crawler row and Build 2, not in this honesty line.

## Context this hour

- Free-tool Edit 6 Checker verdict recorded on the board this hour: FAIL (2026-12-17 ~03:29, live v65, evidence `hidden_files/free-tool-edit-6-checker/`). Three defects, all in the robots.txt tester's copy-paste drafts / verdict wording: star draft over-allows (`Allow: /` regardless of the deciding pattern), shared-group draft silently unblocks bystander crawlers (CCBot/AhrefsBot), "nothing to fix here" contradicts the AI-blocked badge on a search-crawler-only block. The tester itself is correct; fixes are small and localised in `robotsTesterHtml`. The free-tool team owns the fixes; this hour did not touch Edit 6.
- History-chart overflow: Checker 6 did NOT reproduce the 94px date-label overflow on v65 — dates render as plain HTML under the chart (`.history-dates`), zero `<text>` elements, single-point sample one centred span, 0px overflow at 1280px and 390px. Flagged in the free-tool report for the team to confirm whether Edit 6's history rendering counts as the fix or whether the single-point case still needs a live check. The defect stays OPEN until the free-tool report calls it.
- Hour 23's "we do not check noindex" is now stale — the noindex row is live in v65 (lines 3003–3004). No noindex row may be re-suggested in a later hour.
- No WhatsApp message from this run — Hours 33–36 block update due after Hour 36. Next: Hour 34 at 04:41 — second hour of the Hours 33–36 block (rotation: sales outreach next).

## Files

- Log: `hidden_files/hour-33.md` (this file)
- Research: `hidden_files/hour-33-audit-quality-research.md`
- Builder spec (QUEUED, Checker PASS): `hidden_files/hour-33-doesnt-check-spec.md`
- Checker note: `hidden_files/hour-33-checker-note.md`
- Next: Hour 34 at 04:41 — second hour of the Hours 33–36 block.
