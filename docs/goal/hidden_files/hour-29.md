# Hour 29 — Sales outreach, deeper

**Hour:** 29 (first hour of the Hours 29–32 block, new rotation cycle, competitors deeper).
**Date:** Wednesday 2026-12-16, 23:41–23:54 Africa/Casablanca.
**Topic:** "Sales outreach, deeper — where the first 20 free checks go next, and what turns a free check into a reply."
**Audience:** someone who JUST created their website and gets zero traffic.
**Rules kept:** one-link only (customer gives only their website link — no keywords, description, location or signup). Inspiration only — never copied a competitor's service, numbers, testimonials or text.
**Status:** DONE 2026-12-16 23:54 — research + live build + Checker PASS.

## Researcher findings (5, sources dated, all checked 2026-12-16)

Full research: `hidden_files/hour-29-sales-outreach-research.md`. Board post: team-board.md, Doing.

1. **The honest maths: 20 free checks should produce about one $49 sale — and that is a win, not a failure.** ChartMogul 2026 (200 products): self-serve freemium "good" is 3–5% free-to-paid; First Page Sage puts the average at 3.4–3.7%. At 3–5%, twenty free checks produce zero or one sale. The target to chase is five replies — replies lead sales by weeks.
2. **What gets a reply: one specific problem named in the first line, plus one tiny ask.** Hunter 2026: sales outreach averages 3% reply; Woodpecker: advanced personalisation 17–18% vs 7–9% basic; small lists (<50) 5.8% vs 2.1% for 1,000+. Tomba: follow-ups produce ~half of all replies; 3–4 touches over 12–15 days; "a prospect answers when responding takes less effort than deleting." The free audit IS the personalisation.
3. **Free converts when it feels finished.** SEOptimer review: "a graded report feels like a deliverable, not a newsletter signup." PostBuild: users active 7+ days are ~3x more likely to convert; founder personal emails convert 5–10x automated prompts. The $49 sale is "finish the plan you already started" — the conversion moment is the re-check after the free fixes.
4. **The follow-up is the product — and we have no email.** SEOmator's own figure, 19% of free-audit domains return within 30 days, with no drip named. SEOptimer's 5-touch sequence ("80% of sales require 5 or more touchpoints") all costs an email address, which the one-link rule forbids. Our only follow-up machinery is the Hour 25 date line and the downloadable report. The page still lacks the sequencing sentence that turns free fixes into a second visit.
5. **The reply ask must be answerable in one word.** Tomba: one idea per email; Gangly 500-email study (Q1 2026): median 7.4% reply, top quartile >14.1%. Ayoub's message carries the specific problem + one-word question; the tool carries the proof (score moving on re-check).

## Competitor intel

- **SEOptimer — the one (NEW as the hour's focus).** Free audit (100+ checks, A+ to F-, ~30 seconds); plans $29/$39/$59 per month — the embeddable audit widget is now only on the $59 plan (Aug–Sep 2026 restructure). Strongest solution: the embeddable audit widget — "the best lead magnet in SEO tooling" (CrawlRaven, updated 1 day ago); 2,000+ agencies embed it; visitor enters URL + email, gets a branded report, lands in the dashboard as a lead (stored permanently, exportable, Zapier/webhook to HubSpot/Mailchimp/Slack). It earns by selling lead capture, not deeper checks (audit depth rated 2/5 — "a page grader, not a site auditor"). What we borrow is only the shape — free check feels finished, follow-up is a sequence, reply ask is one thing — never the email trade.
- **Ubersuggest (second).** The daily cap as return driver — one we must not copy.
- **Seobility (third, re-check).** The weekly ration as return driver — the opposite of our shape.
- GitHub trends file (2026-12-16 02:21, ~21h old, under a day — re-read, no refresh this hour): still agent skill packs and 0–100 GEO-readiness CLIs; nothing new on sales outreach.

## The one live change this hour (QUEUED from Hour 28, approved)

**Honesty line under the "How your score is worked out" strip** — "This score is our own measure of your page — 26 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to." Build `d5573c47` (live v54 per merge board note 00:04).

- **Builder:** counted the live rows first — 26 rows displayed in Detailed checks (12+5+4+5), so "26" is the real count, not borrowed. Flagged nuance: only 25 are scored (header totals 3 to fix · 10 to improve · 12 already good = 25); the 26th row is "Real-visitor speed — not measured", no status symbol.
- **Checker sign-off: PASS** (inspection `d11a7938-a2bd-4bf7-ae01-800ee8ec93f1`, build `d5573c47`, audit 2026-12-16T23-48-59Z). Line verbatim directly under the worked-out strip, above the 7 fix cards, in DOM order and full-page desktop screenshot. **Count judgement, explicit:** the line is honest as written — 26 matches the rows the audit runs and displays, and the speed row is itself labelled "not measured" on the page, so no reader is misled. The totals summing to 25 is a pre-existing tally presentation, not a defect in this line. Follow-up polish candidate for a later hour (not a FAIL): add "· 1 not measured" to the header totals.
- Everything else intact: worked-out strip copy/numbers unchanged; 2 free fixes +6/+8 (60 → about 74); "$49 once. No subscription, no trial, no card stored, no auto-renewal"; Hour 28 "Your first visitors" strip and Hour 26 paywall line intact; 390px overflow 0px; no console errors (only 2 sandbox-blocked Google Fonts fetches); no new input, email/account/signup wording or link in the line; no claim the score is Google's.
- Caveats: sample-audit verification only — no live audit run, no Microlink quota spent. Builds 1–3 dashboard UNDETERMINED, not failed (hidden until the $49 demo unlock, which the inspection route cannot click — same standing limitation as Hours 26 and 28).

## Researcher's one concrete change — QUEUED for Hour 30 (NOT applied this hour)

**Sequencing line directly above the $49 Fix-It Report card:** "Do the 2 free fixes first, re-check your site, then decide on the $49 report — the score will show you whether they worked." Grounded by a live inspection this hour (inspection `e70a530a`, build `31fa66cf`): no line on the page tells the owner to fix the two free fixes first AND re-check BEFORE deciding on $49. Full spec (1)–(7) in the research file. MERGE LOCK NOTE: the merge coordinator owns the artifact from Hour 29 sign-off until the merge report — Hour 30's Builder must check the MERGE section of the board first and must NOT edit while the merge is running; if the merge is still in flight at Hour 30, the change stays queued (spec-only hour if needed).

## Coordinator decisions (Researcher's 4 open questions, all as recommended)

1. **Queue position** — applies in Hour 30 as queued; Builder re-grounds the $49-card anchor against the live artifact first. Subject to the merge lock above.
2. **Wording** — keep as written: "the score will show you whether they worked" — the score moving is the proof, and the proof is the conversion moment.
3. **First-20 target** — say it plainly in the Hours 29–32 block update: one sale and five replies out of 20 free checks is the win.
4. **Day-3 follow-up question** — add "did you fix the two free ones?" to the outreach pack as the standard follow-up line; goes into the Hours 29–32 block update.

## Context this hour

- Ayoub REVERSED the no-go-live decision at 23:44 (MEMORY.md updated during this hour): merge everything into the final product because the site still shows an old version. A merge coordinator was dispatched (waits for Hour 29 to finish, then applies the 21 Learn SEO articles + Hour 23 badge/card spec, verifies, reports); Muse re-shares the public link after that report. The sprint keeps running hourly to Fri 19:39 in preview; future hourly changes need another re-share to show live.
- At 23:48 he re-raised angrily that the OLD public version still asks customers for business details (what to search, city/area, business name, page content) — one-link only, the tool collects everything from the website itself. Hour 29's change touches no inputs. The merge's one-link check found the audit form has exactly one visible input (#siteUrl); the hidden #pasteHtml fallback is being removed in the merge (Edit 2).
- Blog team cycle 23:19–23:45: article 22 on the December 2026 core update (no Editor sign-off yet — NOT in this merge); 6 superseded originals archived; index extended to 01–22.
- Hour 29 DONE — the merge coordinator may now proceed (Checker sign-off posted, no build running).

## Files

- Log: `hidden_files/hour-29.md` (this file)
- Research: `hidden_files/hour-29-sales-outreach-research.md`
- Checker note: `hidden_files/hour-29-checker-note.md`
- Next: Hour 30 at 00:41 — Builder applies the queued sequencing line (subject to merge lock); Researcher takes the next rotation topic (build/test/launch, deeper). No WhatsApp message this hour — block update due after Hour 32.
