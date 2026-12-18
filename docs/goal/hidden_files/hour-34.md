# Hour 34 — Sales outreach, deeper: what turns a free check into a reply and the first $1

**Hour:** 34 (second hour of the Hours 33–36 block, new rotation cycle, competitors deeper).
**Date:** Thursday 2026-12-17, 04:41–05:00 Africa/Casablanca.
**Topic:** "Sales outreach, deeper — what turns a free check into a reply and the first $1 now that the tool is fully free."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-17 ~05:00 — LIVE BUILD, Checker PASS. First live-build hour since the free-tool work completed (Checker 6b PASS on v66, 03:59). The Builder applied the oldest approved queued change, the Hour 32 sitemap check row, as live v67. The Researcher's one concrete change queues for a later hour. Hours 33–36 block update due after Hour 36.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-34-sales-outreach-research.md`. Board post: team-board.md, Doing. GitHub trends file (2026-12-17 ~02:45, under a day old) re-read, NOT refreshed.

1. **The old funnel metrics are dead.** Locked-fix clicks and unlock taps measure nothing now that v66 is fully free. What predicts payment is activation: a second visit within 48 hours and a re-check after fixing (heycatch.ai; Fairview: activation within 7 days converts 2–3x; SaaSToolkit: ~3.7% freemium conversion across 80+ companies). The tracker should now record sent / replied / re-checked (new score reported) / bought.
2. **Competitors never sell "the rest of your audit."** AudEsto sells more audits (credits that never expire); Redefine Web sells the work after free proof (hire afterward); eigemy sells the engagement (8–15% free-audit-to-paid). The $49 card's bullets all describe things already free on the page — flagged as a wording question for Ayoub, not changed.
3. **The first-week predictor is a second history dot within 7 days.** The conversion moment moved from the unlock tap to the re-check — but the tool never tells the owner the new score is proof worth sharing.
4. **Ayoub's next outreach ask should be the new score, not a money decision.** "Re-check your site and tell me your new score" is answerable in two characters ("74"); "want the $49 report?" invites a no, and "did you fix the two free ones?" invites "not yet," which ends the thread. Day-3 follow-up should lead with the score question.
5. **The tool produces the proof and keeps it private.** Verified against live v66 (mirror 5,202 lines): every line mentioning the new score says see it, note it, file it — 0 hits for any "tell" + score line on the page or in either report. The warmest lead goes quiet at exactly the moment they did the work.

## Competitor intel

- **AudEsto — the one (NEW).** Free white-label audit tool, 196 checkpoints, free forever with "no trial countdown and no feature paywall"; paid is $10 per 1,000 credits that never expire (verified live this hour). Strongest solution is selling more audits, not more of the same audit. What we borrow is only the shape — the paid step is a different job (more audits) — never the checkpoint count or the credit price.
- **Redefine Web — second (NEW).** Free audit + 3 fixes pushed live free; "some of the sites we audit hire us afterward." Strongest solution is the work after the free proof. Borrow only the shape — free proof first, paid work after — never their copy.
- **eigemy + gtmchik — third (NEW).** Free tool as distribution; the paid step sits one logical step after the free job. Borrow only the shape.

## The one concrete change (QUEUED for a later hour — Checker PASS pending, not applied this hour)

Research: `hidden_files/hour-34-sales-outreach-research.md`. Add one reply-ask line inside the re-check prompt, directly under the "Fixed something?" paragraph (v66 line 1415) and above the "Re-check after fixing" button (line 1416): "Then tell the person who sent you this check your new score — it's the proof the fixes worked." Static, no input/email/link/$49 mention — it names a reply, not a purchase decision, so it is distinct from the HELD Hour 29 sequencing line. Queues after the Hour 33 "doesn't check" spec (oldest approved queued change goes first).

## Builder — LIVE BUILD (Hour 32 sitemap row, live v67)

Builder note on the board (Hour 34 entry, Doing). One `artifact.edit`, six sub-edits, nothing more: new `fetchSitemap(origin, robots)` beside `fetchRobotsTxt` (direct-first 8s, Microlink reader only on no-answer and at most once per audit; `Sitemap:` URLs from the already-fetched robots.txt, else `/sitemap.xml`, 404 fallback once; 4xx = missing, 5xx/network/HTML/non-XML = unreadable; `<loc>` counts inside `<url>` only; sitemap index sums the first 5 children direct-only, found-with-no-number if any child can't be read honestly; >512KB = found with no number if it starts like XML); row added right after the AI row's else-block, before the https row (found = pass/0, not found = fail/0/`.noIssue=true`, couldn't-check = notchecked/`.noIssue=true`); jargon note branch ("A sitemap is a simple file that lists the pages you care about, so Google can find them." — verbatim Learn article 5); submit handler chains the sitemap fetch after `fetchRobotsTxt` (no second robots.txt fetch); honesty line "26 checks" → "27 checks" (counted first: 25 sample rows + speed note = 26, +1 row = 27); full report picks the row up via `FULL CHECKS:`, free report unchanged. Re-grounded against live v66 (mirror 5,202 lines); corrections vs the v64 spec: `parseRobotsTxt` already extracts `Sitemap:` lines in v66 (free-tool Edit 6 added it), so the fetch reuses that; sample row count re-verified (G1 8 + G2 6 + G3 8 + G4 3 = 25 + speed note = 26). Conflict check clean: HELD lines absent (0 hits), Hour 33 line not applied, no sitemap row existed before, Edit 6 tester untouched, $49 card unchanged, Learn 21 closing line left alone (the row makes it true). Public link still serves v59 — this build is NOT published, needs a new user-approved share.

## Checker sign-off: PASS (live v67)

Note: `hidden_files/hour-34-checker-note.md`. Inspection `19fd7ae2-ddf1-4f6b-90db-a2a48f4950ca` (audit 2026-12-17T04-50-25Z-041131331), desktop + 390px. Sitemap row renders on the sample with verbatim copy, 0 points, 4th in "Fix first" with the no-points tier note; code order exactly as specified (mirror 3054–3062). Sample intact (Sunrise Bakery 60/100, Grade C, +6/+8, 60 → ~74); fold "4 to fix · 10 to improve · 12 already good"; honesty line "27 checks"; weights 53/14/18/15; $49 card verbatim; Hour 12 strip and Learn 21 closing line verbatim; one-link holds; HELD lines and Hour 33 line all 0 hits; Edit 6 tester untouched; 390px 0px overflow, no console errors. Two worker-flagged items rebutted, NOT defects: (1) sample placement — spec §3 says tier separation when states differ is correct behaviour, not a defect (AI passes, sitemap fails in the sample); both-pass adjacency needs a real site with a sitemap. (2) 27 vs 26 — fold counts tier rows only (26), honesty line counts rows + speed note (27), the pre-existing convention Hour 33 already deferred as a later-hour polish. UNDETERMINED (not failed): live found-state audit, live no-sitemap audit, sitemap-index live test, row-level 390px wrapping (fold collapsed in screenshots), $49 unlock click, full-report download click — all need a live browser or Ayoub's tap.

## Coordinator decisions (Researcher's 5 open questions)

1. **What $49 sells now — DECIDED: Ayoub's call, flagged in the block update.** The card's bullets describe things already free on the page (flagged in the free-tool report). The card sells the file and the hand-off, not the fixes — but its wording is Ayoub's; no hourly run rewords the $49 card without his say-so.
2. **Wording for organic visitors — DECIDED: keep as written.** "The person who sent you this check" assumes a sender; the first 20 checks are all hand-sent, so it is true for the audience that matters now. Organic-visitor wording is a later hour's change if the line ever goes to visitors who arrive uninvited.
3. **Same line in the report — DECIDED: a later hour's own change.** Both reports end with a RE-CHECK line and never ask for the score back; adding the reply-ask to the reports is separate work, not folded into the reply-ask apply hour.
4. **Measurement — DECIDED: adopt the new tracker columns in the Hours 33–36 block update.** Per check: sent / replied / re-checked (new score reported) / bought. Locked-fix clicks and unlock taps are retired as measures now that v66 is fully free.
5. **Day-3 follow-up wording — DECIDED: add to the outreach pack.** The standard day-3 question becomes "what's your new score?", with "did you fix the two free ones?" as fallback only. Added to the Hours 18–20 outreach pack in the block update; the tool change (reply-ask line) queues separately.

## Queue after this hour

- Oldest approved queued change: Hour 33 "doesn't check" line spec (`hidden_files/hour-33-doesnt-check-spec.md`) — Hour 35's Builder applies it (live build).
- Next queued: Hour 34 reply-ask line — after the Hour 33 spec.
- HELD, never apply: Hour 29 sequencing line, Hour 30 "first check" sentence.
- Carried forward: X-Robots-Tag header probe (Hour 33 decision: probe in Hour 34/35) — Hour 35's Researcher runs it as the build/test/launch topic: can the tool see response headers, and if so is a header-variant noindex check a small follow-on.
- UNDETERMINED, needs a live browser or Ayoub's tap: live found-state sitemap audit (real site with a sitemap, count vs real file), live no-sitemap audit, sitemap-index live test, full-report download click, $49 unlock click.

## Context this hour

- Free-tool work COMPLETE (Checker 6b PASS on v66, 03:59); hourly team resumed live edits this hour. History-chart date-label defect CLOSED by the free-tool report (v65 moved dates to plain HTML; Checker 6 + 6b verified clean).
- Microlink quota: a live audit now costs up to 3 fetches (page + robots.txt + sitemap), at most one extra Microlink call over today's two, only when the direct sitemap fetch fails; typically 0. Quota note for the live-check hours.
- The public link still serves v59; live v67 (sitemap row + all six free-tool edits) is preview-only pending Ayoub's re-share tap.
- No WhatsApp message from this run — Hours 33–36 block update due after Hour 36. Next: Hour 35 at 05:41 — third hour of the Hours 33–36 block (rotation: build/test/launch).

## Files

- Log: `hidden_files/hour-34.md` (this file)
- Research: `hidden_files/hour-34-sales-outreach-research.md`
- Builder change applied: Hour 32 spec `hidden_files/hour-32-sitemap-row-spec.md` (live v67)
- Checker note: `hidden_files/hour-34-checker-note.md`
- Next: Hour 35 at 05:41 — third hour of the Hours 33–36 block.
