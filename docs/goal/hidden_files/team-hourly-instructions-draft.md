# DRAFT — Revised hourly-run instructions (team model)

> **DRAFT — awaiting Ayoub's approval. Do NOT apply. The live cron job
> (`seo-saas-hourly-research-24h`) still uses the old single-agent
> instructions until Ayoub says yes.**

## One-sentence change

Each hour is run by a four-role team (Coordinator → Researcher → Builder →
Checker) that discusses on the shared board, instead of one lone agent
working through files alone.

## How an hour runs

1. **Coordinator** (the hourly run's agent) reads `team-board.md`,
   `team-charter.md`, the plan and the previous hour logs; writes the hour's
   tasks to the board's To do column.
2. **Coordinator spawns the Researcher** (brief: `role-brief-researcher.md`).
   Researcher finds the next topic's facts with sources, suggests exactly
   one concrete change, posts findings and any open question on the board.
3. **Coordinator spawns the Builder** with the approved change only.
   Builder applies it to SEO Quick Check (slug `seo-quick-check`), nothing
   more. One-link-only rule always applies; inspiration only, never copy a
   competitor.
4. **Coordinator spawns the Checker** (brief: `role-brief-checker.md`).
   Checker verifies with desktop + 390px mobile screenshots and signs off
   on the board: "Checker sign-off: PASS/FAIL + what was seen". FAIL goes
   back to the Builder with the defect written on the board.
5. **Coordinator** writes the hour log, moves tasks to Done/Blocked, logs
   every decision and disagreement in the board's discussion log.
6. **Sales role** stays dormant; it activates only when a paid-report or
   outreach task appears.
7. Reporting unchanged: no message every hour — short WhatsApp update after
   each 4-hour block, full report Fri 2026-12-18 19:39, then stop.
