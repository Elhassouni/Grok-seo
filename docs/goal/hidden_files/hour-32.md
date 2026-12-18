# Hour 32 — Reddit/social pains, deeper: what brand-new owners expect from a free SEO tool

**Hour:** 32 (fourth hour of the Hours 29–32 block, new rotation cycle, competitors deeper).
**Date:** Thursday 2026-12-17, 02:41–03:10 Africa/Casablanca.
**Topic:** "Reddit/social pains, deeper — what brand-new site owners are asking about free SEO tools right now, and what they expect a free tool to do."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-17 ~03:10 — SPEC ONLY, no artifact edit this hour (free-tool Edit 5 landed mid-hour, Edit 6 starting). Checker sign-off: PASS (spec-only). The one concrete change queues for a later hour, pending the free-tool report. Hours 29–32 block complete — block update drafted in this run's final result for the main agent to send on WhatsApp.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-32-reddit-free-tools-research.md`. Board post: team-board.md, Doing. GitHub trends refreshed: `hidden_files/github-trends-agents-seo-2026-12-17.md`.

1. **The first question a brand-new owner asks is "is my site even on Google?" — and the answer they need first is "can Google find your pages", not a score.** Every recent guide (Lakora 10 Dec 2026; Seobility, updated ~58 days ago; Seoguru.ai 12 Aug 2026) opens with the same four checks, sitemap first.
2. **What new owners expect from a free tool is that it is genuinely finished — the bait-and-switch is the complaint they name first.** SEOCheckPilot (7 June 2026, tested incognito): "run the audit, get three results, hit a paywall for everything that actually matters"; Romeoseo: most "free" audit tools are "actually free trials or lead-capture widgets".
3. **New owners judge by traffic and conclude SEO failed in week three — the tool must tell them what is normal vs broken.** Lakora: 2 indexed pages in week 3 "is not failure. That's the crawl queue working through your site"; Sideroad: a 7,008-page directory got 16 visitors in month one; FirstSearch/Ahrefs: 96.55% of pages get zero organic traffic.
4. **The week-one checklist is four items, and the sitemap is the only one our tool never checks — while our own Learn section already claims it does.** Verified against live v63: "sitemap" appears only in Learn copy and the Hour 12 strip; one Learn line says "It checks titles, descriptions, images and sitemap in plain words" — not true of the audit today.
5. **The free shelf keeps growing — the sitemap checker is the shelf item every competitor lists and we do not have.** IMVASA (~12 free checkers incl. sitemap), SEOmator (29+ free tools incl. sitemap finder), loophalt/seo-agent-tools (19 free tools incl. Sitemap Checker, MIT, 10 Dec 2026); plus NEW competitor Scanly (independent May 2026 test: 151/154 known issues, 1 audit/day, no signup).

## Competitor intel

- **SEOmator — the one (NEW as "the one" this hour).** Free 172-check audit, no signup, PDF export, plus 29+ free tools incl. sitemap finder; paid $49/month Starter. Earns by selling depth and tracking (full-site crawls, rank tracking, agent-drafted fixes), never by hiding the audit.
- **IMVASA — second (held from Hour 31).** 210 checks, no account, no daily limit, ~12 free single-job checkers incl. sitemap, pay-as-you-go credits from $10.
- **Scanly — third (NEW as third this hour).** Free, 1 audit/day, no signup, 151/154 known issues in the May 2026 independent test; its daily cap is the anti-pattern we must not copy. Paid model not verified, not quoted.
- GitHub trends refreshed (file was over a day old): the free-checker shelf is now open source (loophalt, 19 tools); SEO-as-Claude-skills is the fastest-growing corner (marketingskills 66,160 stars, claude-seo 35,728, geo-seo-claude 12,302); real-data MCP connectors (Ryze, 12.2K stars). Unchanged: Lighthouse ~31k, OpenSEO ~30.6k still the two biggest open SEO tools.

## The one concrete change (SPEC ONLY — Checker PASS, queues for a later hour)

Spec: `hidden_files/hour-32-sitemap-row-spec.md`. Add one "Can Google find your pages?" sitemap check row to the audit, directly after the existing robots.txt row: the tool fetches the site's sitemap (from the robots.txt `Sitemap:` line first, else `/sitemap.xml`) and reports found ("Your sitemap lists N pages for Google to find"), not found, or couldn't-check — never a pass on a failed fetch, never an invented count, no score change (53/14/18/15 untouched), no new input/account/signup. Builder grounded it against live **v64** (mirror 4,956 lines, modified 2026-12-17 02:50:10) — the version moved from v63 during the hour when free-tool Edit 5 landed, so placement was rewritten for the tier render (code order after the AI row block, before the https row 3028; rendered adjacency only when both rows share a tier). Corrections vs the Researcher: the `Sitemap:` line picks the URL, it does not save the call (third fetch per live audit, at most +1 Microlink call, typically 0; `parseRobotsTxt` ignores `Sitemap:` lines today — extraction must be added); the "26 checks" honesty line (1302) must become the true new count (expected "27 checks"); the full report HAS a `FULL CHECKS:` list so the row appears there automatically; statuses pinned on the AI-row precedent (found = pass/0, not found = fail/0/`.noIssue=true`, couldn't-check = notchecked/`.noIssue=true`); sample shows not-found, fold summary becomes "4 to fix · 10 to improve · 12 already good". Open question 4 resolved in the spec: Learn article 21's closing line (2386) claiming the audit "checks titles, descriptions, images and sitemap" is false today; this row makes it true — build the row and leave the line, or fix the line if the row is never built.

## Checker sign-off: PASS (SPEC ONLY — NOT a live-build PASS)

Note: `hidden_files/hour-32-checker-note.md`. Inspection `70ff6cb7-a717-47fb-9f34-653cd0322190`, live v64, build `28114bd3`, desktop 1440×900 + mobile 390×844. Every anchor verified against live v64 by direct mirror read (analyze() 2971, AI row block 2985–3026 with add() calls 3002/3014/3019/3025 exact, https row 3028, fetchRobotsTxt 4608, parseRobotsTxt 4670, Promise.all 4766, tier render, honesty line 1302, $49 card 1451–1466, re-check prompt 1394–1397, Learn 21 closing 2386, Hour 12 strip 1319, weights 53/14/18/15, FULL CHECKS: 4496). No sitemap row exists (0 `fetchSitemap`, 0 `Sitemap:` in code; "sitemap" 18 hits, all Learn copy + Hour 12 strip; rendered Detailed checks 25 rows, no "Your sitemap" row). HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence both 0 hits and NOT in the spec. Edit 6 NOT landed (0 hits), so the v64 grounding is still current. Sample intact (Sunrise Bakery 60/100, Grade C, +6/+8, fold summary exactly "3 to fix · 10 to improve · 12 already good"); one-link holds (exactly one visible input `#siteUrl`, mirror line 1221); 390px 0px overflow, console_errors empty. Defects: none. Caveats: pre-existing desktop history-chart date "17 Dec 2026" still truncated 94px (free-tool team, out of scope); Google Fonts failed twice in the sandboxed capture (egress-denied, not a page defect); dashboard post-unlock state UNDETERMINED (inspection cannot click — spec does not touch the dashboard); no live audit run (Microlink quota), $49 unlock not clicked. Spec stays QUEUED for a later hour (sequence right after Edit 6), pending the free-tool report; superseded if the free-tool team builds a sitemap row first.

## Coordinator decisions (Researcher's 5 open questions)

1. **Queue position — DECIDED.** Sequence the sitemap row right after free-tool Edit 6 (the two rows sit together), pending the free-tool report. Superseded if the free-tool team builds a sitemap check first.
2. **Score or information only — DECIDED: information only.** No score change, like the AI-crawler row. A missing sitemap costing points is a scoring decision for a later hour, with the 53/14/18/15 strip updated to match.
3. **Quota — DECIDED.** Read the `Sitemap:` line from the already-fetched robots.txt first; only fetch `/sitemap.xml` when no line is named. At most +1 Microlink call per live audit, typically 0.
4. **The Learn line that already claims it — DECIDED.** Build the row and leave the line; if the row is never built, the line must be fixed. Flagged for the free-tool report either way.
5. **Shelf or row — DECIDED: row first.** The row answers the question inside the audit the owner already ran; a standalone sitemap checker is for the free-tool report to sequence.

## Context this hour

- Free-tool Edit 5 (severity tiers) landed mid-hour: Checker 5 PASS ~02:54, live v64. Tiers match recomputed totals exactly; all 25 rows exactly once; $49 card byte-identical; 0px overflow; no page errors. Edit 6 (robots.txt tester) starting now.
- History-chart overflow discrepancy: Checker 5 did NOT reproduce the 94px date-label overflow on v64 — with 2 seeded history points both date labels sit inside the chart; the last label is end-anchored at x=292 in a 300-wide viewBox. Earlier Checkers 1/3/4 saw it with the sample's single history point on v60–v63. Reproduction depends on history state; it needs a live check with real single-point history or a fix. Flagged in the free-tool report; the defect stays OPEN, not closed.
- Board inconsistency flagged by the Researcher and fixed this hour: the To-do entry for Hour 30 still said the "first check" sentence was queued to apply in Hour 32, but the FREE-TOOL section holds it pending the free-tool report. The hold wins — the entry now says HELD, and neither held line was applied or re-suggested this hour.
- Hour 31's spec stays SUPERSEDED (free-tool Edit 1 already freed the history block); not re-suggested.
- No WhatsApp message from this run itself — Hours 29–32 block update drafted in the final result for the main agent to send. Next: Hour 33 at 03:41 — first hour of the Hours 33–36 block.

## Files

- Log: `hidden_files/hour-32.md` (this file)
- Research: `hidden_files/hour-32-reddit-free-tools-research.md`
- Builder spec (QUEUED, Checker PASS): `hidden_files/hour-32-sitemap-row-spec.md`
- Checker note: `hidden_files/hour-32-checker-note.md`
- GitHub trends refresh: `hidden_files/github-trends-agents-seo-2026-12-17.md`
- Next: Hour 33 at 03:41 — first hour of the Hours 33–36 block.
