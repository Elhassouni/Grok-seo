# Hour 41 — Competitors, deeper: how the free leaders monetise without a subscription

**Hour:** 41 (first hour of the Hours 41–44 block, new rotation cycle, deeper).
**Date:** Thursday 2026-12-17, 11:41–12:10 Africa/Casablanca.
**Topic:** "Competitors, deeper — how the free leaders monetise without a subscription, and what paid-step shape fits our $49-once model without turning the free audit into a teaser."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-17 ~12:10 — LIVE BUILD, Checker PASS (inspection `b0fd496c`, re-verification after a FAIL → fix → re-PASS). The Builder applied the approved Hour 39 conditional thin-page honesty line (`wc<40`); the Checker first withheld sign-off on a real defect (no else-hide branch), the Builder fixed it, and the re-verification passed. Hours 41–44 block update due after Hour 44. No WhatsApp message this hour.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-41-competitors-research.md`. Board post: team-board.md, Doing. GitHub trends file (2026-12-17 ~02:45, under a day old) re-read, NOT refreshed.

1. **AudEsto — the one (NEW).** Free audit engine, 150 free credits/day (5 single-page audits); paid credits $1 per 100, min $10, **never expire**, refundable 14 days, via Paddle, no subscription. Paid buys volume, never the audit. "Never expire" is what makes a one-time payment feel safe.
2. **IMVASA — second (NEW).** Free 210-check audit + shelf + MCP, no account; paid credits "opening soon", $10/500, **one-year expiry**, no subscription; human work priced in the open ($400/$1,500 one-time, $1,200/mo). Paid is a different job (research credits or a human reading); the one-year expiry is the part to copy least.
3. **Redefine Web — third (NEW).** Free human-reviewed audit + top 3 fixes pushed live free in 5–7 business days; "some of the sites we audit hire us afterward"; no paid tier behind the report; SEO from $500/mo. The free work itself is the pitch; paid is the work after.
4. **SEOmator GEO Audit (ggeo.ai).** Free forever, full six-category 0–100 score, 50 pages, citability, 14-crawler report, JSON-LD, PDF, shareable URL; free account adds scheduled re-audits + alerts; platform $49/$99/$249/mo is the watching, not the score. (Review last checked 2026-11-17 — re-verify before quoting to a customer.)
5. **GEO-Score.** One-time micro-payments are a live shape (€1.99 full-page report, €4.99 audit to 5,000 pages, €29.99/mo unlimited); free rationed to 5 checks/site/30 days, where ours is unlimited. Supports our $49-once model. SEOGrade.ai's 10-point promise stays refused, not repeated.

## Competitor intel — verdict

Every free leader follows one rule: the free thing is finished; the paid step is a different job (more of it, the watching, the record, or the human work), never "the rest of your audit". Our $49-once shape is right, but the card breaks it: its "You get" bullets list four things the visitor already has free — and the Google preview bullet promises something the $49 file doesn't even contain (verified against the mirror's file builders, lines 4732–4791).

## The one concrete change (QUEUED for Hour 43 — NOT applied this hour)

Research: `hidden_files/hour-41-competitors-research.md`. Rewrite the four "You get" bullets in `#orderCard` (mirror lines 1480–1485) to name what the $49 file actually contains, led by the record: (1) "Your score over time — every check you've run, dated, in one file. It's the proof the fixes worked." (2) "All 7 fixes with the copy-paste steps, in the same file" (3) "Every check, pass or fail, plus the suggested title, description and heading" (4) "Your 7-day plan, one small task a day, in the same file". Google preview bullet dropped. Copy-only, static HTML, no JS/CSS, no price change; heading, `$49 once` line, button and fineprint verbatim; both report files byte-identical. Queue: Hour 42 applies the Hour 40 "Share my score" button; Hour 43 applies this — only if Ayoub approves (see Coordinator decision 2).

## Builder — LIVE BUILD (Hour 39 conditional thin-page honesty line, `wc<40`)

Builder notes on the board (Hour 41 entry, To do). Two edits:
- **Build `2a728e0c-7d42-47e0-a458-da0a29a5d7bd` (~11:45):** new hidden paragraph `<p class="score-honesty-line" id="thinPageLine" hidden></p>` directly after the Hour 38 third honesty line (HTML line 1325), plus JS in `renderResults` (line 3229) that unhides it and fills the real word count only when `wc<40`: "This page has only N words Google can read — write what you sell first, then re-check. The content checks below are all measuring that one missing thing." Re-grounded first against the live mirror (5,402 lines): exactly three honesty lines existed (1322/1323/1324), first two byte-identical to the Hour 39 spec. No new CSS. No other lines touched.
- **Else-hide fix (~11:53, no new build id):** appended `else{$("thinPageLine").hidden=true;$("thinPageLine").textContent="";}` to the `wc<40` conditional, mirroring the aiBadge hide-and-clear pattern — visibility now recomputed on every audit, so a thin audit followed by a 40+ word audit no longer leaves a stale line. Independent verification inspection `ddc5e3c8` VERIFIED the fix; post-fix render shows Sunrise Bakery 60/100 Grade C, wc=133, no thin-page line visible.
- Caveats: public link still serves v73 — this build (live v75) is NOT published, needs a new user-approved `artifact.share`. No version label on the page; build timestamp is the only identifier. Byte-identity of the show branch vs the pre-fix source could not be proven (no pre-fix snapshot in the bundle) — show-branch copy verified only as present verbatim now; capture a pre-change snapshot before future edits if byte-identity proof is ever required.

## Checker sign-off: PASS (re-verification, probable confidence)

First sign-off FAIL — sign-off WITHHELD (inspection `97fd130c`, ~11:55): static placement/wiring/sample/honesty lines/weights/$49 card/one-link all passed, but the core of target (a) was never seen rendered (no live near-empty audit; inspector has no live browser) AND one real defect found — no else branch for `thinPageLine`. Note: `hidden_files/hour-41-checker-note.md`.
Re-verification PASS (inspection `b0fd496c`, ~12:08): else branch present verbatim at line 3229, show branch intact; every verifiable target passes — sample Sunrise Bakery 60/100 Grade C, wc=133, no thin line; three honesty lines verbatim; weights 53/14/18/15; six G3 rows unchanged; drafter thin message verbatim; $49 card verbatim; exactly one #siteUrl; HELD Hour 29/30 lines absent (the two `Disallow: /` hits are Learn-article text, not the HELD sentence); 390px 0px overflow, no console errors (only 2 Google Fonts fetch failures, environmental).

## UNDETERMINED, carried forward (environmental, not defects)

1. **Live near-empty audit — never seen rendered.** Sandbox egress is locked down, so no example.com audit exists and no error string was captured. Prediction only, NOT observed: example.com body ≈ 28 words, so the line would read "This page has only 28 words Google can read…". Needs Ayoub's tap on the preview card, or a browser-capable agent with the preview URL (the public link serves v73, not this build).
2. **Thin → 40+ word same-session sequence — never seen rendered.** The re-hide fix is proven in source only.
3. **Scrolled 390px honesty-block capture (Hour 40 follow-up) — STILL missing, third attempt.** 390px shots are hero-only; full-page screenshot exceeds the image reader's limits.
4. **Live version v75, public link still v73** — not re-shared.

## Coordinator decisions

1. **FAIL → fix → re-PASS, hour done.** The Checker's first FAIL was correct (a real code defect, not just missing evidence). The fix is minimal and independently verified; the re-verification PASS closes the hour. The live-render items stay UNDETERMINED under the standing sandbox limitation, same as Hours 26 and 39 — no code change required for them.
2. **Hour 43 queued change (rewrite the $49 card's "You get" bullets) — DECIDED: put to Ayoub first, do not auto-apply.** Gap-map §6 E1 reserves card wording to Ayoub ("Card wording is Ayoub's call, not a build"). The Researcher recommends applying because it corrects an inaccuracy, not a price decision — noted, but the gap-map rule stands. The main agent should put it to Ayoub as a one-tap choice in the Hours 41–44 block update; Hour 43 builds it only on his yes. If he says no, the queue falls to the next approved change.
3. **Phase 2 free window — DECIDED: the artifact is free from Hour 41's PASS (~12:09) until Hour 42's build starts at 12:41.** Phase 2 specs #2–#5 are done (12:05) but unapplied, blocked on this hour's sign-off until now. The Phase 2 coordinator owns that window; Hour 42 (share button) re-locks the artifact at 12:41. Posted on the board.
4. **Microlink quota correction (from the parallel gap work, recorded here for the next hours):** a live audit is usually 4 calls (page + robots + sitemap + llms once #4 lands), so the 25/day tier covers ~6 full audits/day and the 20 free checks need spreading over ~4 days, not 2. No 20-check gate exists in code — it is the outreach pack, not a limit.
5. **GitHub-repos ask (Ayoub 11:46, parallel researcher, done 11:50, file `hidden_files/github-repos-top-solutions.md`):** top picks robots-dot-txt, denverseo, seo-schema-markup, compromise, SEO-tools-by-Ammar-Imtiaz. Plan changes recorded for Phase 2: #5 uses the maintained bot list; #2 gains a validator step; #4 gains a verdict checklist; #3 gets real noun-phrase extraction (light tokenizer tier only). Server answer if ever wanted: OpenSEO on a $5–6/month VPS; no free keyless backlink index exists. These change Phase 2 queue items #2–#5, not this hour's build.

## Queue after this hour

- Oldest approved queued change: Hour 40 Researcher's "Share my score" button — Hour 42.
- Next queued: Hour 41 Researcher's $49-card "You get" bullets rewrite — Hour 43, ONLY on Ayoub's yes (decision 2 above).
- Phase 2 queue #2–#5 (JSON-LD generator, article idea, llms.txt generator, 14-crawler check) — specs done 12:05, build in free windows only, one at a time, each with its own Checker sign-off. Second team spec'ing queue #6+ (#6 FAIL on one-link rule, revision dispatched; #8/#9 PASS).
- OPEN pending live click/download: Hour 37 $49-file "YOUR SCORE OVER TIME" section (Hour 39's build) — needs Ayoub or a browser-capable agent to download both reports and confirm targets (a), (b), (c), (h).
- HELD, never apply: Hour 29 sequencing line, Hour 30 "first check" sentence; Checker's suggested duplicate of the Hour 34 reply-ask line under the honesty line (Hour 38 decision 6).
- Carried forward: live honest-counts audits still UNDETERMINED; live header-noindex test still needs a real HTML page served with the header; $49 unlock click and report-download clicks still UNDETERMINED (standing); live version unconfirmed (no version label; build timestamp only); scrolled 390px honesty-block capture still missing; live thin-page audit render still UNDETERMINED (this hour's items 1–2 above).

## Context this hour

- Live artifact at hour start: v73 on the public link; preview builds after Hour 40 were v74 (thin line, build `2a728e0c`) then v75 (else-hide fix). Preview-only pending Ayoub's re-share tap; public link still serves v73.
- Microlink quota: the thin-page line adds zero calls; a live audit stays at 3 calls until #4 lands (then 4).
- No WhatsApp message from this run — Hours 41–44 block update due after Hour 44. Next: Hour 42 at 12:41 — second hour of the Hours 41–44 block (rotation: sales, deeper per the plan cycle); Builder applies the Hour 40 "Share my score" button.

## Files

- Log: `hidden_files/hour-41.md` (this file)
- Research: `hidden_files/hour-41-competitors-research.md`
- Builder change applied: Hour 39 conditional thin-page honesty line (`wc<40`), build `2a728e0c-7d42-47e0-a458-da0a29a5d7bd` + else-hide fix (no new build id)
- Checker note: `hidden_files/hour-41-checker-note.md`
- Next: Hour 42 at 12:41 — second hour of the Hours 41–44 block.
