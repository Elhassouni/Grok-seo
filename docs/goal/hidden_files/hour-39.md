# Hour 39 — What makes a good audit, deeper: the near-empty page

**Hour:** 39 (third hour of the Hours 37–40 block, new rotation cycle, deeper).
**Date:** Thursday 2026-12-17, 09:41–10:00 Africa/Casablanca.
**Topic:** "What makes a good audit, deeper — what a one-link audit can honestly check for a brand-new site with zero traffic, and what it must not pretend to check."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-17 ~10:00 — LIVE BUILD, CHECKER SIGN-OFF WITHHELD (FAIL on evidence only, NOT a code defect). The Builder applied the oldest approved queued change, the Hour 37 $49-file "YOUR SCORE OVER TIME" section. The Researcher's one concrete change queues after the Hour 38 third honesty line. No WhatsApp message this hour — Hours 37–40 block update due after Hour 40.

## Researcher findings (5, sources dated, all checked 2026-12-17)

Full research: `hidden_files/hour-39-audit-quality-research.md`. Board post: team-board.md, Doing. GitHub trends file (2026-12-17 ~02:45, under a day old) re-read, NOT refreshed.

1. **Google says word count is not a ranking factor** — thin means "adds no value", not "short". Mueller (2019, 2022, 2024), SEO Starter Guide updated 10 Dec 2025, helpful-content guidance updated 5 Oct 2026, Danny Sullivan 2023. Our word-count row already labels 300/600 "our guide, not a Google rule" — but still fails a short page at 11 points, the biggest single content penalty.
2. **Verified against live v71:** on a ~12-word page, six G3 rows fire — "Short page" fail 11, "Page text barely mentions topic" fail 11, "Topic missing from the opening" warn 7, "No clear next step" warn 7, "No trust signals" warn 6, "Few links" warn 6 — **up to 48 points of weight measuring one fact**. And `detectTopic` (line 2783) guesses the topic from slug → H1 → title → "Your Service", so rows can fail an owner for barely mentioning a topic the tool invented.
3. **Google's own auditor never counts words** — Lighthouse SEO 2026 is ten mechanical audits (crawlable, title, meta, status, links, robots.txt, alt, hreflang, canonical), none grading content. The audits that do judge content win by explaining WHY (Sitebulb Hints, Seobility priority, SEOmator points-won-back) — we explain well but never say "these six rows are one problem".
4. **Our own drafter already solved this** — free-tool Edit 4, live in v71 (lines 3297–3299): `wc<40` → "Your page only gives me N words to work with…" instead of inventing copy. But the rule lives only in the drafter; the audit above it, reading the same `wc`, still fails the same page six times. The two halves of one tool disagree.
5. **The score already says the right thing** — the under-40 verdict ("Right now Google has almost nothing to rank…") is the correct diagnosis, but the six rows and two fix cards above it hide it, making one missing page look like six broken things.

## Competitor intel

- **SEOptimer — the one (NEW).** Free audit (100+ data points, A+ to F–); DIY $29/mo, White Label $39/mo, Lead Generation $59/mo (Dec 2026). Strongest solution: the embeddable audit widget ("best lead magnet in SEO tooling", 5/5) — agencies turn the audit into leads. Earns via subscription for packaging (white-label PDFs in ~20s); meter is crawls (4–50/mo). Weakness: shallow audit (depth 2/5), single pages only, no Search Console data. Borrow only the shape — never the subscription, crawl meter, or email trade.
- **Moz — second (NEW).** Starter $49/mo, Standard $99/mo, Medium $179, Large $299; no free plan. Strongest: Priority score (one number for "which keyword first?") + AI Visibility included from Standard. Earns via subscription with honest published overages.
- **Surfer SEO — third (NEW).** Discovery $49/mo yearly ($59 monthly), Standard $99, Pro $182, Peace of Mind $299; annual prepay non-refundable. Strongest: live Content Score (0–100) that moves as you type, now two scores (SEO + AI Search). Earns via per-document meter. Borrow only the "am I done yet?" meter shape.

## The one concrete change (QUEUED for Hour 41, after the Hour 38 third honesty line)

Research: `hidden_files/hour-39-audit-quality-research.md`. Conditional honesty line under the score, shown only when the page has under 40 readable words (the drafter's existing `wc<40` threshold — no new threshold, no score change): *"This page has only 12 words Google can read — write what you sell first, then re-check. The content checks below are all measuring that one missing thing."* Static `<p class="score-honesty-line" id="thinPageLine" hidden>` after the Hour 38 line; JS shows it only when `wc<40`. Never appears on the sample. Full apply spec with Checker targets in the research file. Queue: Hour 40 applies the Hour 38 third honesty line; Hour 41 applies this line (apply-hour Builder must re-ground first — line numbers will have shifted twice).

## Builder — LIVE BUILD (Hour 37 $49-file history section)

Builder note on the board (Hour 39 entry, Doing). One `artifact.edit`, nothing more: a 10-line insertion after the `ncLine` splice in the full-report builder only — the downloaded $49 report now lists every saved check of the site, oldest first, in the dashboard's own format (`17 Dec 2026 — 60 out of 100` via existing `fmtHistDate`), directly after the score line and before "WHAT THIS SCORE MEANS:", plus the closing line `Re-check after fixing and this list grows — it is the proof your fixes worked.` Free report untouched by construction. Re-grounded against live v71 first (mirror 5,391 lines, +15 vs the spec's v69 grounding): `sqc-history-v1` line 2992; `historyKeyFor` 3743, `loadHistory` 3747, `fmtHistDate` 3773; full-report `lines` 4730, `fullReportText` join 4750; free-report `freeLines` 4753, `freeReportText` 4783; `ncLine` splice line 4731 (unique anchor); $49 card lines 1474–1486 untouched; exactly one visible audit input `#siteUrl`. ORDER VERIFIED: `recordHistoryPoint(url,score,checks)` at line 3497 runs BEFORE the report builds at line 4730 — today's point IS already stored when the report builds. If `loadHistory()` returns null the section is omitted entirely, no error line; if the stored list is empty it is omitted (no invented point). Builder verification: SUCCEEDED (Node run with a two-point history produced the section in the right place, oldest first). Conflict check clean: HELD Hour 29 sequencing line 0 hits, HELD Hour 30 "first check" sentence 0 hits, Hour 38 third honesty line 0 hits — none applied; $49 card/score/weights 53/14/18/15/fixes/plan/dashboard/history storage key and guard logic/Learn 21/Reviews untouched; no new input, fetch, link, heading, promise or invented number. Caveat: live-audit rendering UNDETERMINED — Checker to verify the downloaded reports. Public link still serves v59 — this build is NOT published, needs a new user-approved share. New live version number was not stated in the build result (v71 at hour start, one edit landed — expected v72, unconfirmed).

## Checker sign-off: FAIL — on evidence only, NOT a code defect

Note: `hidden_files/hour-39-checker-note.md`. Inspections `34d5f0bc` + `e70d972d`, build 2026-12-17 09:45:02Z. Everything observable passes: sample intact (Sunrise Bakery, 60/100, Grade C, +6/+8, $49 once); one visible audit input #siteUrl; $49 card wording verbatim and position unchanged; dashboard free and visible with "Your score over time — 17 Dec 2026 — 60 out of 100"; all 7 fixes free and fully shown; all-caps "YOUR SCORE OVER TIME" absent from the visible page (correct — belongs only in the file); 390px 0px overflow; no console errors (only sandbox Google Fonts fetch failures); HELD Hour 29 sequencing line, HELD Hour 30 "first check" sentence (confirmed absent by the second targeted inspection — the FAQ answer is the shorter pre-existing wording) and Hour 38 third honesty line all 0 hits and NOT applied. BUT the change lives only in a downloaded file and **no $49 or free report download was captured** (inspection route cannot click #btnUnlock), so targets (a), (b), (c) and (h) are UNDETERMINED — source-level evidence is consistent with a correct build (history splice at index 4, directly after the Score line, closing line verbatim, free builder untouched, same store/format as the dashboard), but per the brief a change never seen rendered cannot be approved. Same standing limitation and same outcome as Hour 26. Live version v72 UNCONFIRMED (no version label on the page; build timestamp is the only identifier). Ordering note, NOT a defect: the "Intent:" line sits between the history section and "WHAT THIS SCORE MEANS:" — the spec says "directly after the score line … and before 'WHAT THIS SCORE MEANS:'", which the build satisfies; strict adjacency to the heading would be a spec change. No code fix required by this check.

## Coordinator decisions

1. **Checker FAIL on evidence only — DECIDED: the Hour 37 history-section build is NOT called done.** It stays OPEN pending a live click/download check (Ayoub tapping the $49 demo unlock in the preview card, or a browser-capable agent) confirming (a) section placement + verbatim heading/closing line, (b) history lines match the dashboard, (c) free file has no section, (h) absent-not-error when history unreadable. No Builder rework — no code defect. Same precedent as Hour 26.
2. **"Intent:" line ordering — DECIDED: ACCEPTABLE as built.** The spec says "directly after the score line … and before 'WHAT THIS SCORE MEANS:'", which the build satisfies. Strict adjacency to the heading would be a spec change, not a Builder error — no rework.
3. **Queue confirmed: Hour 40 applies the Hour 38 third honesty line; Hour 41 applies the Hour 39 thin-page line.** One live change per hour; the Hour 37 history section is the older approved change and was applied this hour.
4. **Four honesty lines — DECIDED: accepted as the honest stack.** The fourth (thin-page) line only appears on near-empty pages, so most owners still see three. If a cap is wanted later, a later hour revisits the score block as a whole — the fold is the wrong home (Hour 27: the fold sequence must stop growing).
5. **300/600 word-count guides — DECIDED: no change now.** The guides are useful advice for a brand-new owner who has written nothing; the row already labels them "our guide, not a Google rule". A later audit-quality hour can revisit whether the 11-point fail weight is right for a guide that is not a Google rule.
6. **Guessed topic (`detectTopic` fallback) — DECIDED: later hour's own change.** E.g. saying plainly in the content rows when the topic was guessed, or skipping the topic-coverage rows when the page is near-empty. This hour's line covers the symptom; the guess itself is still open.
7. **Drafter vs audit thin-page wording — DECIDED: keep both.** They are in different places for different jobs (the drafter refuses to invent copy; the line explains the rows). If a later hour unifies the wording, it keeps the drafter's sentence as the master copy.

## Queue after this hour

- Oldest approved queued change: Hour 38 Researcher's third honesty line ("A perfect score would still mean no visitors on day one…") — Hour 40's Builder applies it.
- Next queued: Hour 39 Researcher's conditional thin-page honesty line (`wc<40`) — Hour 41.
- OPEN pending live click/download: Hour 37 $49-file "YOUR SCORE OVER TIME" section (this hour's build) — needs Ayoub or a browser-capable agent to download both reports and confirm targets (a), (b), (c), (h).
- HELD, never apply: Hour 29 sequencing line, Hour 30 "first check" sentence; Checker's suggested duplicate of the Hour 34 reply-ask line under the honesty line (Hour 38 decision 6).
- Carried forward: live honest-counts audits still UNDETERMINED (underscores URL → "27 checks"; unreadable robots.txt → "· 1 not checked" + pill info) — needs a live browser or Ayoub's tap; live header-noindex test still needs a real HTML page served with the header; $49 unlock click and report-download clicks still UNDETERMINED (standing); live version v72 unconfirmed (no version label on the page).
- UNDETERMINED, needs a live browser or Ayoub's tap: live found-state sitemap audit, live no-sitemap audit, sitemap-index live test, full-report download click, $49 unlock click.

## Context this hour

- Live v71 at hour start (honest counts + X-Robots-Tag extension + sitemap row + "doesn't check" line + reply-ask line + all six free-tool edits); this hour's build is expected v72 but unconfirmed (no version label). Preview-only pending Ayoub's re-share tap; public link still serves v59.
- Microlink quota: a live audit stays at 3 calls (page + robots.txt + sitemap); the history section and the honesty lines add zero calls.
- No WhatsApp message from this run — Hours 37–40 block update due after Hour 40. Next: Hour 40 at 10:41 — fourth hour of the Hours 37–40 block (rotation: build/test/launch, deeper); Builder applies the Hour 38 third honesty line.

## Files

- Log: `hidden_files/hour-39.md` (this file)
- Research: `hidden_files/hour-39-audit-quality-research.md`
- Builder change applied: Hour 37 $49-file history section (spec in `hour-37-sales-research.md`, expected live v72, unconfirmed)
- Checker note: `hidden_files/hour-39-checker-note.md`
- Next: Hour 40 at 10:41 — fourth hour of the Hours 37–40 block.
