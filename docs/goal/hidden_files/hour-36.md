# Hour 36 — Competitors, deeper: what competitors sell, and the honest-counts fix

**Hour:** 36 (fourth hour of the Hours 33–36 block, new rotation cycle, competitors deeper).
**Date:** Thursday 2026-12-17, 06:41–07:00 Africa/Casablanca.
**Topic:** "Competitors, deeper — what competitors sell, their strongest solution, and how they make money from it."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-17 ~07:00 — LIVE BUILD, Checker PASS. The Builder applied the oldest approved queued change, the Hour 34 reply-ask line, as live v69. The Researcher's one concrete change queues for a later hour. Hours 33–36 block COMPLETE — block update drafted in the Hour 36 final result for the main agent to send on WhatsApp.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-36-competitors-research.md`. Board post: team-board.md, Doing. GitHub trends file (2026-12-17 ~02:45, under a day old) re-read, NOT refreshed.

1. **99Visibility — the free GEO audit is real, but rationed to one audit a month.** Free plan $0, no card: 1 brand, 5 prompts, 1 audit a month, ChatGPT + Google AI Overviews. Paid from $49/month for all six platforms and more prompts/audits. Strongest solution is the audit itself: answers checked against facts the owner enters, wrong claims graded minor/moderate/critical, AI crawler access checked in the same run, ranked fix list with priority + effort per item. Its comparison pages date every rival fact — the honesty pattern is to put the check date next to the claim. The ration is the anti-pattern for us: a brand-new owner who fixes something Monday and re-checks Tuesday has used the month. Our re-check is unlimited and always will be.
2. **Rank Math — the score lives where the writing happens.** Free WordPress plugin (~2M installs): in-editor 0–100 score as the owner writes, multiple focus keywords, 18+ schema types, redirects/404 monitor free. Pro ~$84–$96/year; Content AI is the paid extra. WordPress only — the same opening Yoast leaves, and the reason a tool that works on any website from one link has room. Borrowable shape only: "the score where the work happens" — our fix cards and drafter are the static version; a live-updating score is not buildable on a static page.
3. **Sitebulb — the product is the explanation.** Every issue becomes a prioritised Hint in plain English with fix steps and affected URLs. Lite $18/month, Pro $42/month, Cloud from $125/month; no free plan, 14-day trial only. Desktop software for technicians and agencies — a brand-new owner cannot try it without starting a trial clock. Borrowable shape only: explained in plain words, in priority order — which our rows (plain-English detail + fix lines) and severity tiers (Edit 5) already do; it confirms the direction, nothing new to build.
4. **Profound — the GEO leader just priced every small owner out.** Starter ($99/month) and Growth ($399/month) removed Sep–Oct 2026, trial removed mid-Nov 2026; now Enterprise only, custom quote, 12-month contract, median ~$36,000/year (Vendr, 12 Dec 2026). The free end of "does AI name me?" is thinning: rationed (99Visibility, one audit a month) or trial-only (Otterly). Our free AI row — "can AI assistants read this page", unlimited, no account — is the only free answer in the set that never expires, never rations and never asks for a card. The gap between "can AI read me" (our row) and "does AI name me" (Proposal 3 in competitor-best-tools.md) is still the open opportunity, now worth more — not buildable static (needs scheduled prompt runs), logged for a later hour.
5. **The fold summary does not add up — and Hour 33's diagnosis of why was wrong (verified live v69).** Sample fold "4 to fix · 10 to improve · 12 already good" = 26, honesty line says "27 checks". Hour 33 blamed the speed "not measured" note — wrong: there is NO speed check row (0 `add(` calls mention speed; the note lives only in a report div, line 4693). Real cause: two conditional address rows (underscores, line 3069; long address, line 3070) don't run on the sample URL, so the sample runs 26 rows (G1 9, G2 6, G3 8, G4 3); the honesty line's "27 checks" is hard-coded static text no JavaScript sets, hand-updated 26 → 27 when the sitemap row landed, and wrong in both directions depending on the page (underscores = 27, long slug + underscores = 28, root path = 25). Second gap: "notchecked" rows (AI row when robots.txt unreadable, sitemap row when unreadable) are excluded from the fold's three counts on live audits.

## Competitor intel

- **99Visibility — the one (NEW).** Free GEO audit $0 no card, 1 brand, 5 prompts, 1 audit/month, ChatGPT + Google AI Overviews; paid from $49/month. Strongest solution: the audit itself (facts-checked answers, severity-graded hallucinations, ranked fix list with priority + effort). How it earns: the free audit is complete but rationed — one audit a month is the meter. Its weakness for our audience: the ration, plus it needs a brand and prompts entered (our one-link rule forbids extra input). What we borrow is only the shape — a ranked fix list with priority and effort (already ours) and the dated-facts habit — never the ration, never the $49, never the prompt entry.
- **Rank Math — second (NEW).** Free WordPress plugin, ~2M installs; strongest solution is the in-editor 0–100 score that updates as the owner writes. How it earns: Pro (~$84–$96/year) plus Content AI credits. Its weakness: WordPress only — any other platform gets nothing, which is our opening. What we borrow is only the shape — the score where the work happens — never the plugin, never the Pro price.
- **Sitebulb — third (NEW).** Desktop/cloud crawler; strongest solution is the Hint — every issue prioritised with a plain-English explanation of why it matters and how to fix it. Lite $18/month, Pro $42/month, Cloud from $125/month; no free plan, 14-day trial only. How it earns: the explanation is the product, sold per month per user. Its weakness: desktop software for technicians and agencies, priced out of a brand-new owner's reach. What we borrow is only the shape — explained in plain words, in priority order — never the crawl, never the subscription.

## The one concrete change (QUEUED for a later hour — Checker PASS pending, not applied this hour)

Research: `hidden_files/hour-36-competitors-research.md`. Honest counts — the page's check numbers always add up. Grounded against live v69 (mirror 5,376 lines, modified 2026-12-17 06:44): honesty line line 1322, static, "27 checks", no JavaScript sets it; counts lines 3218–3223 in `renderResults`; `.pill.info` style already exists (line 114); sample runs 26 rows; "notchecked" rows exist (AI row 3024, sitemap row 3059) and are excluded from the three counts today. (a) The honesty line's count becomes dynamic from `checks.length` at render (sample reads "26 checks"; static HTML keeps "27 checks" as pre-JS text). (b) Fold summary + pills gain a fourth segment only when a row is notchecked: "· N not checked" and a `<span class="pill info">N not checked</span>` pill. No new row, no score/points change, no new copy beyond the number and the segment. Queues after the Hour 35 X-Robots-Tag header extension. Also recorded: do NOT add pass rows for underscores/long-address when they don't apply (considered and rejected — adds rows that say nothing); the speed "not measured" note is not a check row and stays exactly as it is; the reports' counts are a later hour's own change.

## Builder — LIVE BUILD (Hour 34 reply-ask line, live v69)

Builder note on the board (Hour 36 entry, Doing). One `artifact.edit`, single static line, nothing more: new `<p>` inside `<div class="recheck-prompt">`, directly under the "Fixed something?" paragraph and directly above the "Re-check after fixing" button: "Then tell the person who sent you this check your new score — it's the proof the fixes worked." Re-grounded against live v68 (mirror 5,375 lines): re-check prompt lines 1415–1418 (div 1415, paragraph 1416, button 1417); honesty line 1322 ("27 checks") unchanged; $49 card 1471–1486 (wording byte-identical); one visible input `#siteUrl` 1241. Corrections vs the v66 spec: every anchor +1 line (Hour 35's "doesn't check" line added one line above); no other corrections. Conflict check clean: HELD lines absent (0 hits), reply-ask line did not exist before, sitemap row / "doesn't check" line / $49 card / score / fixes / plan / dashboard / reports / Learn untouched. Public link still serves v59 — this build is NOT published, needs a new user-approved share.

## Checker sign-off: PASS (live v69)

Note: `hidden_files/hour-36-checker-note.md`. Inspection `9c6097fc-b628-4c70-ab8f-f8a6fc0f2710` (build `23e78834-a299-4a25-bf2b-93d7ab468f9a`). The line renders verbatim on the sample (Sunrise Bakery 60/100, Grade C) directly under the "Fixed something?" paragraph and directly above the "Re-check after fixing" button, in both document-text and aria snapshot. Diffed against the v68 audit (05:44:06Z): the "Fixed something?" paragraph/button, "Hand it to whoever fixes it" panel, $49 card, sample (+6/+8), Hour 28 and Hour 12 strips are all byte-identical — the only change in the section is the inserted line, closing the Builder's "unchanged not formally diffed" caveat. Mirror 5,375 → 5,376 lines (+1), new line exactly once at line 1417. Line visible without opening the Detailed checks fold; no new input, no email/account/signup wording, no link in the line; no promise of a numbered score rise or Google ranking. HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence both 0 hits and NOT applied; sitemap row, "doesn't check" line, dashboard all-done line intact; $49 card verbatim. 390px: 0px overflow, no clipped text, no console errors. UNDETERMINED (not failed): live real-audit rendering (sandbox network), line-level 390px wrapping pixel-observed, $49 unlock click, "Re-check after fixing" button click behaviour. No defects.

## Coordinator decisions (Researcher's 6 open questions)

1. **Queue position — DECIDED: honest counts queues right after the X-Robots-Tag header extension.** Hour 37's Builder applies the header extension first; both touch the audit's honesty surfaces and the Builder re-grounds once.
2. **Reports — DECIDED: a later hour's own change.** Whether the report states the count that ran is not folded into the honest-counts apply hour.
3. **Static "27 checks" fallback — DECIDED: keep as the pre-JS text.** The rendered number is what visitors see.
4. **Alternative rejected — DECIDED: do NOT add pass rows for underscores/long-address when they don't apply.** The dynamic count is smaller and honest on every page.
5. **Hour 33 diagnosis correction — DECIDED: the fix follows Hour 36's diagnosis, not Hour 33's.** The fold mismatch is NOT the speed note (speed has no check row — 0 `add(` calls); it is the two conditional address rows plus a hard-coded count. The Hour 33 board entries record the flag, not the diagnosis, so nothing is rewritten there. The Hour 33 open question 4 ("· 1 not measured" polish) is now SUPERSEDED by the honest-counts change, which covers the same surface properly.
6. **Root-path URL — DECIDED: the dynamic count handles 25-row pages; no special case.**

## Queue after this hour

- Oldest approved queued change: Hour 35 X-Robots-Tag header extension — Hour 37's Builder applies it (live build).
- Next queued: Hour 36 honest counts — after the header extension.
- HELD, never apply: Hour 29 sequencing line, Hour 30 "first check" sentence.
- Carried forward: fold-summary counts now have a proper fix queued (honest counts); live real-audit rendering of the reply-ask line, $49 unlock click, "Re-check after fixing" button click — all need a live browser or Ayoub's tap.
- UNDETERMINED, needs a live browser or Ayoub's tap: live found-state sitemap audit, live no-sitemap audit, sitemap-index live test, live real-audit rendering of the "doesn't check" line and the reply-ask line, full-report download click, $49 unlock click.

## Context this hour

- Free-tool work COMPLETE (Checker 6b PASS on v66, 03:59); hourly team on live builds since Hour 34. Live v69 = sitemap row + "doesn't check" line + reply-ask line + all six free-tool edits, preview-only; public link still serves v59 pending Ayoub's re-share tap.
- Microlink quota: a live audit costs up to 3 fetches (page + robots.txt + sitemap); the header extension adds zero calls; honest counts adds zero calls.
- Hours 33–36 block COMPLETE. Block update drafted in the Hour 36 final result for the main agent to send on WhatsApp. Next: Hour 37 at 07:41 — first hour of the Hours 37–40 block (rotation: sales, deeper per the plan cycle); Builder applies the Hour 35 X-Robots-Tag header extension.

## Files

- Log: `hidden_files/hour-36.md` (this file)
- Research: `hidden_files/hour-36-competitors-research.md`
- Builder change applied: Hour 34 reply-ask line (live v69)
- Checker note: `hidden_files/hour-36-checker-note.md`
- Next: Hour 37 at 07:41 — first hour of the Hours 37–40 block.
