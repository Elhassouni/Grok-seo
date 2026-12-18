# Hour 43 — Competitors, deeper: the first 60 seconds after the score + Roadmap build

**Hour:** 43 (third hour of the Hours 41–44 block).
**Date:** Thursday 2026-12-17, 13:41–14:34 Africa/Casablanca (ran long: FAIL → fix → re-PASS loop).
**Topic:** "Competitors, deeper — the first 60 seconds after the score: how competitors onboard a brand-new site owner, what they show first, what they ask for next, and how they keep the owner coming back without an account or email."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-17 ~14:34 — LIVE BUILD, both Checkers PASS after a FAIL → fix → re-PASS. The Builder applied the Roadmap (Ayoub's direct order, 12:40 + 12:41 add-on) as build `3f0df9e9`, Checker #1 FAILed it on one defect (D1), the Fix Builder fixed it as build `ec288249`, and BOTH Checkers re-verified PASS. Hours 41–44 block update due after Hour 44. No WhatsApp message this hour.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-43-competitors-research.md`. Board post: team-board.md, Doing. GitHub trends file (2026-12-17 ~02:45, under a day old) re-read, NOT refreshed.

1. **HubSpot Website Grader (the one, NEW)** — email before the score, then a "What should I do next?" table (problem, where you are, where you should be, how to fix it) plus one-tap sharing. Email-first is the opposite order from ours; we borrow only the shape — next steps right after the score.
2. **Seobility (second, NEW as second)** — value first, account second: 3 checks/day no account, 5 with a free account, no card; tasks sorted by priority, highest-impact first. Basic shows only the first three rows then "Upgrade", one crawl a week — ration and wall both refused.
3. **SEOptimer** — free audit is the demo; the onboarding machine is the $59/month embeddable widget, which trades the report for an email. "It converts because it gives value first." Widget, email trade and card trial all refused.
4. **SEO Audit Checker / SiteSeeker (NEW)** — no-signup free checkers that keep owners with a "Your first 30 minutes after an audit" list; email offered only as a convenience ("we also send you a copy, so you can close the tab"), never as the price of the report.
5. **Verified against live v76:** on our own page the only "do this first" instruction ("Start with No. 1", line 1404) sits below a fold — after the score block, two timeline strips, a five-item fold and the re-check prompt. The first thing after the score is "What happens next" (weeks/months), not the first action (fix 1, minutes). Fixes are genuinely impact-ordered with effort labels — only the order is wrong.

## Competitor intel — verdict

Every competitor answers "what do I do first?" in the first minute after the score; ours answers "what happens over the next months" first and hides the first action below a fold. The fixes already are the answer — they just need one line pointing at them before the timeline.

## The one concrete change (QUEUED after Hour 42's confirmation line — NOT applied this hour)

Research: `hidden_files/hour-43-competitors-research.md`. One static line in `.score-honesty-line` style directly after the thin-page line (line 1325) and before "What happens next": "Do this first: start with fix 1 below — it wins back the most points. Then re-check your site and watch the score move." No JS/CSS, no new input/email/link/date, always visible, points at the existing "Start with No. 1" intro without replacing it. Grounded against live v76 (mirror 5,433 lines, modified 12:46). Open questions for the Coordinator: queue position (after Hour 42's confirmation line); five honesty lines under the score; no scroll-link; no effort minutes in the line; fuller table/list deferred.

## Builder — LIVE BUILD (Roadmap, build `3f0df9e9`)

Build `3f0df9e9-ab24-49a7-aa6e-a06454e5d886` (2026-12-17 13:59:05–06Z). One `artifact.edit` on `seo-quick-check` — the full Roadmap section (114 cards + "How this website works" + "Sources & resources") inserted after Learn, immediately before `<footer>`. Page order now Reviews → Learn → Roadmap → footer. The §7 CSS block landed inside the same build, so no separate CSS edit was needed. Precondition 4 option (a) applied as decided: card #27 "Share my score" is in Done as "(live v76)", Track 1 #17 body updated to live wording, counts Done 70 / Building now 11 / Next 31 / Never 2 = 114. Re-grounded first against the live mirror (5,433 lines at spec time; Hour 42's share button landed, `btnShareScore` 1421). Builder verification (independent inspection `0c66d93f`): PASS on six checks — counts strip verbatim; `.rm-card` counted lane by lane 70/11/31/2 = 114; CSS present (3-col grid desktop, stacked ≤820px); data table stacks/reflows at 390px, 0px overflow; `#orderCard` wording + position inside `#audit` as specced; sample intact (Sunrise Bakery 60/100 Grade C, 26 checks); exactly one visible `#siteUrl`; no console errors (only sandbox-blocked Google Fonts fetches). Caveats: no visual screenshot of the lanes (viewport shots show only the hero; full-page shot exceeds viewer limits); `#orderCard` "unchanged" evidenced by wording/position, not a byte diff; the 87 source links in §6 are citations required by the spec, not CTAs. Public link still serves v73 — NOT re-shared.

## Checker sign-offs — round 1 (Roadmap build)

- **Checker #1: FAIL (inspections `883e900b` + `a22c2c0f`, note `hour-43-checker-note-1.md`).** All §10 items verified (order, counts 70/11/31/2 = 114, 9 steps / 9-row table / 5 NOT-measured / 8 limits, 6 "URL not recorded" markers, sample intact, one `#siteUrl`, no new input/form/script/button, $49 card as observed, HELD lines held, 390px 0px overflow, no console errors). Open item 1 judged: table-stack variant ACCEPTED (meets the spec's underlying requirement by a better pattern — no revert; spec §7 to be amended later). Open item 2 judged: DEFECT D1 (the FAIL) — the status note says the board "describes live v75" while the Done-lane card says "live v76": a self-contradiction on the public page, created by precondition 4 option (a). Fix: one line — the note must read "describes live v76". Evidence gap: no cropped #roadmap screenshots (hero shots + oversized full-page PNG only); desktop overflow unmeasured; live audit UNDETERMINED.
- **Checker #2: PASS (inspection `815579c7`, note `hour-43-checker-note-2.md`).** All §10 items verified independently (counts counted lane by lane from built source, all 114 card bodies/titles checked against the outline — 0 missing; 81 source entries 24+34+13+10, exactly 6 "URL not recorded"; 390px 0px overflow; sample intact; one `#siteUrl`; $49 card as established; HELD lines appear only as board items; zero new inputs/forms/scripts/buttons). Open item 1 judged: table stacking STANDS (better on a 390px phone than horizontal scrolling a 3-column table of long URLs; spec §7 to be amended). Open item 2 judged: the status note IS a real defect, but minor and accepted for this build — one-word fix ("v76") queued first for the next build (no visitor sees it before then, public link still v73). Bonus: Q-A1 drafter defect (Team C quality audit) NOT reproduced in this render. Evidence gap: no cropped #roadmap screenshots; desktop overflow unmeasured.

## Coordinator decision — the FAIL stands

Checker #1's FAIL and Checker #2's PASS disagreed on D1 (fix now vs queue for next build). DECIDED per the charter: a FAIL sends the task back to the Builder and the hour is never called done while failed. A one-line fix on a self-contradicting page is not shipped knowingly. Fix Builder dispatched for D1 only.

## Fix Builder — D1 fix (build `ec288249`)

Build `ec288249-c083-461d-b8b6-58a6035117d4` (2026-12-17 14:21:46Z). One word changed in the Roadmap status note only: "describes live v75" → "describes live v76". Note now reads: "Status note: this board is dated 17 December 2026 and describes live v76. Anything built after that date is not on it yet." Re-grounded first (live mirror 5,819 lines, note at line 2470). Verification (independent inspection `84731e19`): note verbatim in built source; counts strip verbatim; sample intact; exactly one visible `#siteUrl`. Caveats: source-level only, no fresh rendered screenshot; a CSS comment still says the spec was "grounded v75" (historical grounding note, not visible text); static HTML honesty line says "27 checks" before JS rewrites it to 26 for the sample (documented in Known limits, not a defect).

## Checker sign-offs — round 2 (D1 fix re-verification)

- **Checker #1 re-check: PASS (inspection `86adb98f`, note `hour-43-checker-note-1-recheck.md`).** D1 fixed — note reads "describes live v76", contradiction gone. Regression all PASS: counts strip verbatim, sample intact (rendered), one `#siteUrl` (rendered), $49 card wording/position match source and render, 390px 0px overflow, console errors []. Two remaining "live v75" strings judged accurate history, not a defect (thin-page line genuinely went live in v75; card-level provenance, not current-version claims). The "no live v75 anywhere" criterion is over-broad and should be scoped to the status note/header. Caveat: rendered-text capture truncates at Learn lesson 17, before the Roadmap, so the note was verified in source, not as rendered text; cropped #roadmap screenshots still don't exist (third attempt).
- **Checker #2 re-check: PASS (inspection `a0afbc40`, note `hour-43-checker-note-2-recheck.md`).** Fix in and rendered: note reads exactly "describes live v76" as static `<p class="rm-note">` in the built HTML (manifest 14:21:46Z). Regression clean: counts re-added 70/11/31/2 = 114; sample 60/100 Grade C, 26 checks; one `#siteUrl`; $49 card as established; 390px 0px overflow; console_errors []. Same judgement on the two remaining "live v75" strings: dated provenance, they STAND; the "no live v75 anywhere" wording was over-broad for this fix. Evidence gap: cropped #roadmap screenshots NOT obtained (inspection has no browser/cropping tool; full-page PNG exceeds the image-read limit); rendered-text capture truncates mid-Learn, so the note is confirmed from built static HTML rather than a rendered-text capture.

## Coordinator decisions

1. **Roadmap build vs hourly queue (13:41):** the Hour 41 bullets rewrite stays gated on Ayoub's yes (no answer — checked the WhatsApp chat 13:41; his last messages are the roadmap order 12:40/12:41 and "Double the work" 11:48; the one-tap choice is in the Hours 41–44 block update, due after Hour 44). The Hour 42 confirmation line stays queued after it (its spec assumes the rewrite lands first). The Roadmap is Ayoub's direct order with two Checker PASSes banked on the spec and first-announce-first-edit winner for the free window after Hour 42 — and the main agent already told Ayoub it goes on in the first free window after Hour 42. This hour's slot IS that window. Queue preserved: bullets → confirmation line → Hour 43 "Do this first" line.
2. **Precondition 4 (13:41):** move card #27 to Done with live wording (counts Done 70 / Building now 11) — the share button is live in preview v76 with Checker PASS, so the 12:40 snapshot would be stale on arrival.
3. **FAIL stands (14:19):** see above. D1 fixed, both Checkers re-verified PASS.
4. **Table-stack variant ACCEPTED (both Checkers, independently):** data table stacks at ≤820px instead of spec §7's `overflow-x:auto`. Spec §7 amendment QUEUED (record here + board; not applied to the spec file this hour).
5. **"No live v75 anywhere" criterion SCOPED (both Checkers):** applies to the status note/header only. The two remaining "live v75" strings are accurate card-level provenance; no Builder action.
6. **Q-A1:** Checker #2 reports the Team C drafter defect (Title option 2 ending mid-phrase) not reproduced in this render. Recorded as reported, NOT claimed fixed by this build — Team C to confirm.

## UNDETERMINED / carried forward (environmental, not defects)

1. **Cropped #roadmap screenshots — still missing (third attempt).** Neither Checker obtained desktop + 390px element shots of the lanes; full-page PNG exceeds the image-read limit and rendered-text captures truncate mid-Learn. Owed before any re-share.
2. **Desktop overflow in px — unmeasured.** Mobile/tablet/landscape all 0px.
3. **Live audit — UNDETERMINED** (standing sandbox limitation). Live thin-page audit render and thin→40+ re-hide sequence still never seen rendered.
4. **Live $49-file download — never captured** (Hour 39 open; only a real tap on #btnUnlock proves it). Hour 42 share-button live tap also still unobserved.
5. **Live version unconfirmed** (no version label; build timestamp only); public link still serves v73, NOT re-shared.
6. **Spec §7 amendment** (table stacking as the accepted pattern) queued for a later hour.
7. **"added in v75" tidy-up** (Checker #2's suggestion for the two provenance strings) — Coordinator's call: NOT queued; the strings are accurate as written.

## Queue after this hour

- Oldest approved queued change: Hour 41 Researcher's $49-card "You get" bullets rewrite — Hour 44, ONLY on Ayoub's yes (one-tap choice in the Hours 41–44 block update, due after Hour 44).
- Next queued: Hour 42 Researcher's $49-button confirmation line — after the bullets rewrite.
- Next queued: Hour 43 Researcher's "Do this first" line — after Hour 42's.
- Phase 2 queue #2–#5 (JSON-LD generator, article idea, llms.txt generator, 14-crawler check) — Team A waits, re-grounds after the Roadmap (first-announce-first-edit: Roadmap went first). Then #6/#8/#9 (Team B, apply-ready), then #7/#10–#14.
- HELD, never apply: Hour 29 sequencing line, Hour 30 "first check" sentence; Checker's suggested duplicate of the Hour 34 reply-ask line under the honesty line (Hour 38 decision 6).
- OPEN pending live click/download: Hour 37 $49-file "YOUR SCORE OVER TIME" section; Hour 42 share-button live tap.
- Single-writer lock: RELEASED after both re-check PASSes (~14:34). Hour 44's Builder owns the artifact next (14:41, fourth hour of the Hours 41–44 block, rotation: sales, deeper).

## Context this hour

- Live artifact at hour start: preview v76 (Hour 42 share button); public link still serves v73. This hour's builds (Roadmap + D1 fix) are preview-only pending Ayoub's re-share tap.
- Microlink quota: the Roadmap adds zero calls; a live audit stays at 3 calls until Phase 2 #4 lands (then 4).
- No WhatsApp message from this run — Hours 41–44 block update due after Hour 44. Next: Hour 44 at 14:41 — fourth hour of the Hours 41–44 block (rotation: sales, deeper); Builder applies the oldest approved queued change (bullets rewrite ONLY on Ayoub's yes).

## Files

- Log: `hidden_files/hour-43.md` (this file)
- Research: `hidden_files/hour-43-competitors-research.md`
- Builder change applied: Roadmap section, build `3f0df9e9-ab24-49a7-aa6e-a06454e5d886`; D1 fix, build `ec288249-c083-461d-b8b6-58a6035117d4`
- Checker notes: `hidden_files/hour-43-checker-note-1.md`, `hidden_files/hour-43-checker-note-2.md`, `hidden_files/hour-43-checker-note-1-recheck.md`, `hidden_files/hour-43-checker-note-2-recheck.md`
- Next: Hour 44 at 14:41 — fourth hour of the Hours 41–44 block.
