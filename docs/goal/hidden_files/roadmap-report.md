# Roadmap — Report (Coordinator)

**Order:** Ayoub, 2026-12-17 12:40 (+ 12:41 add-on): add a Miro-style roadmap to SEO Quick Check covering everything we are doing — agents, tools, articles — so a software engineer reviewing the site understands the whole system at a glance, plus explain how the website works with verifiable resources.
**Date:** 2026-12-17. **Live version at work time:** v75 preview / v73 public (public link NOT re-shared).
**Status: SPEC-ONLY, ready to apply.** The Roadmap section is NOT live in preview yet. Hour 42 owns the artifact (share button, started 12:41); the spec is ready for the next free window after Hour 42's Checker PASS, with two independent Checker sign-offs already banked on the spec.

## Files
- Outline: `hidden_files/roadmap-outline.md` (371 lines)
- Build spec (revision 2): `hidden_files/roadmap-build-spec.md` (470 lines)
- Checker #1 note (FAIL on rev 1): `hidden_files/roadmap-checker-note.md`
- Checker #2 note (PASS on rev 2): `hidden_files/roadmap-checker-note-2.md`
- Board: `hidden_files/team-board.md`, ROADMAP heading

## What the Roadmap contains (114 cards)
- **Lanes:** Done 69 / Building now 12 / Next 31 / Never 2.
- **Track 1 — Agents & teams (22):** hourly 4-role sprint team (Coordinator/Researcher/Builder/Checker), competitor watch team (Coordinator/Scout/Tailor, cycles 1–5), blog team (10 agents, 24/7), Phase 2 teams (first team #2–#5, second team #6+), GitHub researchers (2, parallel), free-tool team (Edits 1–6 + 6b), merge team, doubled Phase 2 teams (Team A/B/C per Ayoub's 12:48 order).
- **Track 2 — Tools & features (58):** every live feature (one-link audit, score 0–100, 26–27 checks, 7 fixes +6/+8, 7-day plan, dashboard with score-over-time/guard/next-check + AI checker + first keywords, robots.txt tester, sitemap row, JSON-LD check row, X-Robots-Tag check, Google preview, title/description drafter, severity tiers, free + $49 report downloads, honesty lines, thin-page line) + queued Phase 2 items #1–#14 + server items S1–S16 (marked "needs a server") + 2 refused items (10-point score-rise promise; done-for-you fixes as a page feature — marked "never — dishonest").
- **Track 3 — Content (34):** Learn SEO articles 1–25 (SEO 101 / Beginner / Intermediate / Professional / Local), outreach packs (Hour 18 20 free checks, Hour 19 reply handling, Hour 20 list building).
- **"How this website works":** 9-step audit flow, 9-row data-source table (Microlink reader, robots.txt, sitemap, JSON-LD, headers), storage (localStorage `sqc-history-v1`, no server/account/email, device-bound consequence), 5 NOT-measured items, 8 known limits (Microlink 25/day ≈ 6 full audits/day, honest failed-read fallback, sandbox cannot verify live audits, $49-file download never captured, history-chart label overflow, downloads dead in in-app WebViews, static-vs-rendered "27 vs 26 checks" gap, no version label on the page).
- **"Sources & resources":** ~70 sources (24 competitor vendor pages, 34 GitHub repos, ~13 docs/guides, 10 internal files), URLs + check dates where known. The 6 URLs not recorded in the files are marked exactly "URL not recorded — ask the team" (IMVASA, GTmetrix pricing, PageSpeed Insights, HubSpot AI Search Grader, AI SEO Tracker, uptime-kuma) — never guessed.

## Placement decision
After Learn (`#learn`), immediately before `<footer>` — the LAST content section. Premise correction: the $49 card does NOT close the page (it sits inside `#audit`, line 1476, followed by How it works, Research, Three numbers, FAQ, Reviews, Learn), so Roadmap-after-Learn does not bury it. Its wording and position are untouched. Static HTML + ~90 lines CSS, no JS, no new fetch, warm human look (cream/coral/marigold/teal/plum), reusing existing classes/vars.

## Checker history
- Checker #1: FAIL on revision 1 — 6 defects (wrong source counts; 2 unverified markers off-phrase; 4 titles shortened; dead `.roadmap` CSS selector; stale "$49 … end of page" title; Hour 42 card stale on arrival). All fixed in revision 2.
- Checker #2 (independent): PASS on revision 2 — re-counted 114, re-verified anchors, copy, rules, CSS, apply steps. One observation, not a defect: the outline says "~60 external sources" vs the spec's correct ~70.
- Per Ayoub's 12:48 order, the apply hour must also use TWO independent Checkers on the live build.

## Deliberately left out (with why)
- Per-hour detail for Hours 1–14 — skimmed by title/topic only; their landed builds are covered in Track 2, the rest flagged "unverified — ask the team".
- The 14 competitor-template studies — counted once as one team item, not 14 roadmap cards.
- Checker screenshot folders — evidence, not features.
- The owner playbook contents ($149–$299) — referenced by file path only; private to Ayoub.
- Hour 21/22 live verification — PARTIAL PASS only, never claimed as fully done.
- 6 unverified URLs — marked, not guessed (see above).
- Watch cycle 6 time (~14:45) — inferred from the 4-hourly rhythm, marked unverified.
- v72 $49-file download and all live-audit renders — recorded as open/unverified, not claimed as done.
- Second-researcher repos — not re-verified in the outline; note kept on the page.

## Next step (apply hour)
After Hour 42's Checker PASS and no build running: re-ground anchors on verbatim text (mirror moved to 5,433 lines when Hour 42's share button landed; `btnShareScore` at 1421), apply in 2 edits (HTML ~750–850 lines, then CSS ~90 lines, split fallback if needed), apply §9 precondition 4 (move "Share my score" card #27 to Done with live wording — counts become Done 70 / Building now 11 — or explicitly accept the 17 Dec 12:40 snapshot on the board), then TWO independent Checkers (desktop + 390px, 0px overflow, no console errors, sample intact, one-link intact, $49 card untouched) before calling it done. Do NOT re-share the public link — that needs Ayoub's explicit ask.
