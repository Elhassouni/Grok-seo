# Page-length UX review — SEO Quick Check

**Reviewer:** UX Specialist (page-length review)
**Date:** 2026-12-16
**Lens:** a brand-new site owner with zero traffic, on a phone, first visit.
**Rule followed:** proposal only — no artifact edit, no other file touched except this report and the board append.

## What this review is based on

Read first: `team-board.md` (Done, discussion log, audience note), `best-template-brief.md`, `top-competitors-templates-brief.md`, hour logs 08–18 (08–15 read in full; 16–18 from the board's verbatim summaries — their log files use different headings, so the board text is the source there), hours 01–07 skimmed for the base tool. Competitor template studies skimmed for inspiration only.

**What the logs do and do not say about length.** No log records a total page height, a screen count, or how many phone-screens the page is. I do not invent those numbers — anything about exact scroll distance below is marked **unconfirmed**. What the logs *do* establish:

- Every Checker from Hour 8 to Hour 17 records the same caveat: strips and rows were confirmed via rendered DOM text / aria snapshot, **not a pixel screenshot**, because the full-page capture **exceeds the viewer size limit** and viewport screenshots show **only the hero**. A page whose full capture cannot even be displayed is, by the team's own evidence, long.
- The seven strips added in Hours 8–15 each grew the document: Hour 8 +211 chars, Hour 10 +305 chars, Hour 12 +559 chars (+97 visible words), Hour 13 +521 chars. (Hours 9, 11 and 15 state no char count in their logs.)
- The check rows render as `[hidden]` in captures — a collapsed detail section — but whether they are collapsed by default for a real visitor could **not** be interactively confirmed (Hour 14 Checker note).
- The sample-audit results section is hidden until "See a sample audit" is clicked, per the Hour 16 Checker note. This sits uneasily with the brief's "sample audit shown by default" — **unconfirmed** which is true for a first-time visitor, and it matters (see Moment 1).

## The page as it stands (order, from the logs)

1. **Hero:** warm hello + link box only, plus trust lines: "Just one box. Paste your link, press the button, and get your check in about a minute. No account. No email." and "Works on any website — yours or a competitor's. No account, no email, no verification."
2. **Score:** Sunrise Bakery sample, 60/100, Grade C, plain-English meaning line ("OK, but Google is missing you. Fix the 2 things below first."), 4-band scale, area bars (53/14/18/15), counts 3 to fix / 10 to improve / 12 already good, 26 check rows in 4 area groups (including the Hour 14 "Real-visitor speed — not measured" box and the Hour 16 "AI assistants can read this page" row, weight 0).
3. **The seven strips, in order** (Hours 8–15, each a heading + ~3 lines, same warm style): What happens next → Your first links → What you can skip for now → If your visitors dropped → If Google doesn't show your pages yet → What this score can — and can't — tell you → Can AI assistants find you yet?
4. **"How your score is worked out" strip** (Hour 4: 53/14/18/15 = 100).
5. **7 fix cards:** 2 free (+6/+8, about +14, 60 → about 74) with High-impact tags, "Do this:" steps, effort labels ("About X min", "Quick win" ≤ 15 min), points won back; 5 locked.
6. **$49 Fix-It Report card** ("$49 once. No subscription, no trial, no card stored, no auto-renewal"), "Hand it to whoever fixes it" download panel, "Re-check after fixing" prompt. **Its exact position relative to the fix cards, Google preview and 7-day plan is not stated in any log — unconfirmed.**
7. **Google preview, page facts, copy-paste title/description/heading, 7-day plan, Copy/Download report buttons, personal dashboard** (unlocks after the $49 step; opens at "0 of 7 fixed · 0%"), **"What this audit can't see" footer line, FAQ.**
8. **Reviews section** (added 2026-12-16 13:01, outside the hourly flow): honest empty state ("no reviews yet"), leave-a-review form (name, website link, stars 1–5, their words), submit builds copyable review text with a "paste it to me on WhatsApp" line. **Its position on the page is not stated in any log — unconfirmed** (assumed near the bottom; if it is anywhere else, the placement advice below changes).
9. **Known mobile defect, open since Hour 5:** the sticky "Copy 2 free fixes" button overlays bottom dashboard rows on mobile. Whether a row is ever permanently hidden at max scroll is **unproven**, not disproven.

## Customer journey — walking it as a brand-new owner on a phone

She has just launched her website. Zero visitors. She is not an SEO person; she has heard of Google and nothing else. She opens the link Ayoub sent her.

**First screen.** She sees a warm hello and one box. That is all. No score, no fix, no proof that this tool does anything — just a promise and an input. The trust lines are good ("No account. No email."), but trust is not value. She has to decide to paste her link on faith, or scroll to find out what she gets. If the sample audit really is shown by default, the score is one scroll down; if it is behind the "See a sample audit" click (Hour 16 Checker), she may never see it at all. Either way, **the first screen sells the input, not the result** — and the result (a score, two free fixes) is the only reason she is here.

**She pastes her link and gets her score.** Relief: a number, plain words, "a good start". Then she scrolls for the fixes — and hits a wall of advice. Strip after strip: what happens next, first links, what to skip, visitors dropping, Google not showing pages, what the score can and can't tell her, AI assistants. Every strip is well-written and every one had a reason (see "Why each piece is there" below). But she did not come for a course. She came for *her* two fixes. They are seven strips below her score, and she has no way of knowing that — nothing on the screen tells her "your fixes are just below". On a phone, seven strips is a long, same-looking scroll: same cream card, same dashed border, same shape, seven times. The eye stops distinguishing them. That is the moment the page feels endless.

**She reaches the fixes.** These are the best part of the page: two fixes, fully shown, with steps she can follow and minutes attached. Then the $49 card for the other five. If she is still here, the offer is clear and honest. But she has already survived the longest scroll on the page to get here, and the page is not over: Google preview, 7-day plan, dashboard, FAQ, Reviews. The thing she would pay for is somewhere in the middle of a very long page, not at the end of a short one.

**She never reaches the bottom.** Almost nobody will. The Reviews section — honest empty state, no fake reviews — sits where only the most patient visitor arrives. A first-time visitor who has not fixed anything yet is also the wrong person to ask for a review at that moment.

## First-screen verdict

**The first screen is an input, not a promise kept.** A brand-new owner sees a friendly hello and one box, and nothing that proves the tool works: no score, no fix, no sample result visible without scrolling (and possibly without a click — unconfirmed). The page's best evidence — 60/100 with plain words, two free fixes worth about +14 points — is all below the fold. Ayoub is right that the page is too long, but the sharper problem is the order: the value is buried under the reassurance. The reassurance is good; it is just in front of the thing it is reassuring her about.

## The 3 moments the page risks losing the customer

1. **The first screen — "Is this even real?"** She arrives knowing nothing. She sees a box and a promise, no result. Every competing free checker (SEOmator, Seobility, Sitechecker — all in the logs) shows the audit as the product; ours hides its proof one scroll (or one click) down. If she does not paste her link in the first ten seconds, she leaves having seen nothing the tool can do. **Risk: bounce before any value.**
2. **The seven-strip wall between the score and the fixes — "When do I get to MY site?"** She has her score. She wants her fixes. Instead she gets seven general-advice cards in a row, two of which do not apply to her at all: "If your visitors dropped" (she has never had a visitor) and "Can AI assistants find you yet?" (she is still waiting for Google to find her). The strips are individually good; stacked, identical-looking, between the score and the fixes, they read as the page going on about itself instead of about her site. Nothing signposts how far the fixes are. **Risk: she scrolls, stops distinguishing the cards, assumes the page is all advice, and leaves before the free fixes — the one thing that would have kept her.**
3. **The long tail after the fixes — "I already got what I came for, why is there more?"** Past the $49 card there is still the Google preview, the 7-day plan, the dashboard, the FAQ and Reviews. The $49 step is not the end of the page, so it does not feel like a decision point — it feels like one more card in a stream. And on mobile the sticky "Copy 2 free fixes" button covers dashboard rows while she scrolls (open since Hour 5), which is exactly the kind of small friction that makes a first-timer distrust a page. **Risk: the pay step never feels like the moment to act, and the Reviews empty state is never seen by anyone.**

## Why each piece is there (each addition had a reason — found, not assumed)

- **Hour 8 "What happens next" timeline:** the #1 Reddit pain — "how long before Google shows me?" Owners at ~3 weeks assume something is broken. This strip answers the question at the exact moment the owner asks "what now?" after seeing the score. Strongest strip; closest to the customer's real fear.
- **Hour 9 "Your first links":** the #2 fear — "do I need backlinks?" New owners get $25 link-scam emails immediately. The strip says 0 links is enough to be found, and where the first real ones come from.
- **Hour 10 "What you can skip for now":** overwhelm is the pain itself — guides run to 150+ steps and owners freeze. Google's own skip-list gives permission to ignore most of it. The missing half of "which fix first".
- **Hour 11 "If your visitors dropped":** traffic-drop triage for slightly older sites. Honest reason, wrong audience for the main customer — she has no visitors to lose. The Coordinator's own decision (05:43) was that the conditional heading lets zero-traffic owners "read past it" — but reading past still costs scroll.
- **Hour 12 "If Google doesn't show your pages yet":** indexing panic, the first question a brand-new owner asks. The single most useful thing for the main audience — `site:` check, leftover "hide from search engines" switch, Search Console + sitemap. This one earns its place.
- **Hour 13 "What this score can — and can't — tell you":** honesty about the tool's limits — no ranking promise, no traffic numbers, no ChatGPT quotes. The edge over big tools is saying plainly what wasn't checked.
- **Hour 14 "Real-visitor speed — not measured" row + strip correction:** the sample audit had no speed check while a strip claimed the score checked "your speed". Fixed a real contradiction; the row is honest about a zero-traffic site having no speed data.
- **Hour 15 "Can AI assistants find you yet?" strip:** what a one-link check can honestly say about AI (door check yes, citations no) and "skip llms.txt for now". Real 2026 topic, but one step ahead of a customer who has not been found by Google yet.
- **Hour 16 "AI assistants can read this page" row:** the check itself behind the Hour 15 strip — catches an accidental robots.txt block. Weight 0, never moves the score.
- **Hour 17 robots.txt fetch wiring:** made the Hour 16 row real instead of hard-coded pass. Invisible to the customer except that the row now means what it says.
- **Hour 18 outreach pack:** no page change at all, by design — the funnel has zero users, so outreach mattered more than another strip.
- **Reviews section (13:01, outside the hourly flow):** Ayoub asked for it so customers can leave a review and he gets their details. Honest empty state, no invented reviews. Its reason is the owner's, not the visitor's — which is exactly why its placement matters.

## Keep / collapse / tighten

### Must stay visible with almost no scrolling

| Keep | Why |
|---|---|
| Hero link box + the two trust lines | The one-link promise is the product. A first-timer must see "paste your link, no account, no email" without scrolling. |
| The score + its plain-English meaning + the 60 → ~74 journey | The first proof the tool works. "OK, but Google is missing you" is the line that keeps her. |
| The 2 free fixes, fully shown | The free value. Points won back (+6/+8), "Do this:" steps, effort labels, "Quick win" — this is what she came for and what makes the $49 step believable. |
| The $49 Fix-It Report card, with its exact wording | "$49 once. No subscription, no trial, no card stored, no auto-renewal." The pay step must be reachable in a short scroll from the free fixes, not buried after the plan and preview. |
| The Reviews section (must never be removed) | Ayoub's ask; honest empty state, no fake reviews. Keep it — but see "collapse" for where it should sit. |
| The one-link-only input, no signup | Non-negotiable per the brief. |

### Collapse (details/summary or tabs) — and what it costs

| Collapse | Cost to the customer |
|---|---|
| **The seven strips → one "Good to know" block, collapsed, with the 7 headings as expandable rows.** Keep the Hour 8 timeline strip ("What happens next") open by default — it answers the #1 fear right after the score. | The reassurance is one tap away instead of in view. A skimmer who would have read a strip in passing now has to choose to open it. Mitigation: the headings stay visible, so each pain is still findable by its own words ("If Google doesn't show your pages yet" is a heading a worried owner will tap). The strips' words do not change; only their default state does. |
| **The 26 check rows stay collapsed** (they already render as a collapsed detail section per the logs) — confirm the default is collapsed and the summary line shows the counts (3 to fix / 10 to improve / 12 already good). | A visitor who wants the full audit must tap once. That is the right trade: almost nobody reads 26 rows on a first visit; the fix cards already carry the action. |
| **FAQ → collapsed details/summary** (standard pattern; each question its own row). | Nothing is lost — FAQ is reference, not a first-visit read. |
| **Reviews → keep the section, but collapse the leave-a-review form** behind a "Leave a review" button, with the honest empty state ("no reviews yet") still visible. | A visitor who wants to review must tap once. The empty state stays honest and visible; the form stops asking for name + link + stars from someone who has only just arrived. |

### Tighten — and what it costs

| Tighten | Cost |
|---|---|
| **"If your visitors dropped" strip: fold into the collapsed "Good to know" block** (or drop to the bottom of it). It is the strip least relevant to the main audience — zero-traffic owners. | Owners with an older site who did lose traffic lose a strip that spoke to them in the main flow. They can still find it under its own heading in the collapsed block. |
| **"Can AI assistants find you yet?" strip: shorten to one line inside the Hour 16 check row's explanation, or fold into the collapsed block.** The strip explains; the row now actually checks (Hour 17). Two AI-visibility messages on one page is one too many. | The "skip llms.txt" advice and the "one check would be a coin toss" honesty leave the main flow. They survive in the collapsed block / row text. |
| **"What this score can — and can't — tell you" strip: merge with the "What this audit can't see" footer line and the FAQ answer of the same name.** The same honesty is currently said three times (strip + footer + FAQ), and the speed wording still appears in all three. | One of the three repetitions goes. The honesty stays — it just stops being repeated. |
| **"How your score is worked out" strip: keep, but shorten to one line under the score** (53/14/18/15 = 100) instead of a full card between the strips and the fix cards. | The explanation of "points come off from 100" gets shorter. The numbers stay; the paragraph goes. |
| **7-day plan + Google preview: keep, but place them AFTER the $49 card, not before it.** The pay step should come right after the free fixes, while the visitor is still deciding. | A visitor who wants the plan before deciding must scroll past the $49 card to find it. The plan is still one scroll away; the pay step stops being the thing you reach last. |
| **Fix the sticky mobile button** (Hour 5 open item): it overlays dashboard rows while scrolling. | Small build cost; removes a real first-visit friction. |

### What this would leave on a short scroll

Hero + link box → score with plain words → "What happens next" timeline → 2 free fixes → $49 card. Everything else — the other six strips, the 26 check rows, the plan, the preview, the dashboard, the FAQ, the Reviews form — one tap or one short scroll away, with its heading still visible. Nothing is deleted; the page gets shorter by hiding, not by removing.

## Second verdict — optimised for first-time visitors?

Judged as first customers, not as people who already know the tool. A first-timer arrives knowing nothing, pastes one link, gets a score.

### What is already optimised for first customers

- **One link, nothing else.** Paste a link, get a check. No signup, no email, no verification, no keywords — and the hero says so twice, in plain words. This is the single biggest first-visit win, and it is exactly what the strongest competitors do (SEOmator, Seobility, Sitechecker all run ungated free checks).
- **The score speaks plain English.** 60/100 comes with "OK, but Google is missing you. Fix the 2 things below first." and a 4-band scale. A non-specialist never has to guess whether the number is good or bad.
- **Free value is shown, not gated.** The 2 free fixes are fully visible with steps, minutes and points won back, and the page says plainly they are "free forever — no account, no card, and they never expire". Nothing about the free bit runs out or asks for anything.
- **The $49 step is clear and honest.** "$49 once. No subscription, no trial, no card stored, no auto-renewal." One payment, not a monthly subscription — genuinely cheaper than the competitors' $49/month and $99/month, and the page says the "once" part out loud.
- **No fake proof.** Reviews are an honest empty state ("no reviews yet"), not invented testimonials. No borrowed competitor numbers anywhere on the page.
- **Warm, not scary.** "Every new site starts unseen — that's normal." No red error counts, no shaming grade, no jargon wall at the top. The tone is a person sitting next to you, as the template brief asks.
- **The fixes are doable.** "Do this:" steps in plain English, "About 10 min" effort labels, "Quick win" tags, a "Re-check after fixing" prompt, and a downloadable report to hand to whoever fixes it. A first-timer leaves knowing what to click, not just what is wrong.
- **Honesty about limits is on the page.** The score is a starting point, not a promise; it can't tell you your ranking, your visitors, or whether ChatGPT quotes you. That honesty is the reason to trust the number.

### What is not optimised for first customers

- **First value is not instant.** The first screen is an input and a promise; the score, the fixes and the sample result are all below the fold (and possibly behind a "See a sample audit" click — unconfirmed). A first-timer has to commit before she sees a single result. The strongest competitors put the audit itself on the first screen.
- **Seven advice strips stand between the score and her fixes.** She asked for her site's problems and gets a short course first. Two strips do not apply to her at all ("If your visitors dropped" — she has no visitors; "Can AI assistants find you yet?" — Google hasn't found her yet).
- **The grade letter still shows.** The template brief says "No dial, no red C" — but the logs still record the sample as "60/100, Grade C". Whether the C renders in red is **unconfirmed**; either way, a letter grade is school language, and a first-timer who just built her site reads C as "I failed". The plain-English line next to it does the real work; the letter does not.
- **Jargon survives in headings.** "No 'noindex' block", "robots.txt", "JSON-LD", "llms.txt", "sitemap" — a brand-new owner does not know these words. The lines underneath explain them in plain English, which saves it, but the headings are the first thing her eye lands on.
- **Sample vs live is not obvious at first glance.** A first-timer may not realise the Sunrise Bakery audit is an example, not her site — the "Your live audit" badge (Hours 1–2) only appears after she submits a real link. Until then, "60/100" could be read as a score that belongs to someone else, or as a promise about her site.
- **The Reviews form asks too much, too soon.** Name, website link, stars and "your words" — from a visitor who has not fixed anything yet and has only just arrived. And it sits at the bottom, where first-timers rarely reach, so it asks the wrong person at the wrong moment.
- **The sticky mobile button covers content.** The "Copy 2 free fixes" bar overlays dashboard rows while scrolling (open since Hour 5). On a phone, a button that covers the thing you are reading feels broken, even if nothing is permanently hidden.
- **The $49 card's position is unconfirmed, and the page does not end at the pay step.** If it sits below the Google preview and 7-day plan, a buyer must scroll through the whole plan to reach the decision. The pay step should be the natural end of the short journey, not one more card in a stream.
- **The same honesty is said three times.** "What this score can — and can't — tell you", the "What this audit can't see" footer line, and the FAQ answer repeat the same limits (including the speed wording). Repetition reads as length, and length reads as effort, to a first-timer.

### Second verdict in one line

**The tool is built for a first-timer — one link, plain words, free value shown, honest $49 — but the page is not: the proof is below the fold, the fixes are seven advice cards away from the score, and the pay step has no clear moment. Optimise the order, not the offer.**

## Open questions / unconfirmed (for the Coordinator)

1. Is the sample audit shown by default, or hidden behind "See a sample audit"? (Hour 16 Checker says hidden until clicked; the brief says shown by default.) This decides whether the score is one scroll or one click + one scroll away.
2. Where exactly does the $49 card sit relative to the fix cards, Google preview and 7-day plan? No log states the order.
3. Where does the Reviews section sit on the page? No log states its position.
4. Does "Grade C" render in red? The template brief says no red C; the logs still record Grade C.
5. Are the 26 check rows collapsed by default for a real visitor? Logs show them as `[hidden]` in captures but could not confirm interactively.
6. No total page height or screen count exists in any log — the "how long" question has no measured answer yet. A live-browser full-page capture with a screen count would close this.
