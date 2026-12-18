# Hour 28 — Checker Note

Checker for the Hour 28 live build: eighth plain-English strip, "Your first visitors — while Google takes its time" (Hour 27 spec, `hidden_files/hour-27-reddit-pains-research.md` §ONE concrete change), applied by the Hour 28 Builder.

- Inspection id: `95771316-a542-4c42-bf67-df324c3e6dcf`
- Current build id at inspection: `31fa66cf-9ba7-4467-9139-736dd45a4377`
- Pre-edit inspection (Builder's report): `91ebb95e`; prior build `df3faf1a` (built 2026-12-16T21:47:43Z)
- Date: 2026-12-16 ~22:48 Africa/Casablanca

## What was seen rendered

Eighth strip present verbatim, quoted exactly as rendered:

> **Your first visitors — while Google takes its time**
>
> - "Search is the slow road — months, not days. Your first visitors come from somewhere else: places where your customers already gather."
> - "If you serve customers nearby, set up your free Google Business Profile — about 20 minutes. It's the listing people see on the map before they ever see your website."
> - "Answer one real question in full where your customers already gather, and only add your link if the place allows it — dropped links get removed, full answers keep sending readers."

Confirmed in the aria snapshot, document text, and full-page desktop screenshot.

## Target-by-target verdicts

- (a) Strip verbatim (heading + all three lines) after the seventh strip and before the 7 fix cards, on sample — **PASS**. Placement confirmed in aria snapshot, document text and screenshot: directly after the seventh strip "Can AI assistants find you yet? — check the door, not the answer" (last item inside "Good to know") and immediately before "Your 2 free fixes", which precedes the 7 fix cards. Real-audit path: sample-audit verification plus code trace accepted per the task brief — the strip renders by the same path on sample and real audits (static general-advice strip, not a check result, like the other seven strips); no live audit was run, so no Microlink quota was spent.
- (b) All seven earlier strips intact, in order, copy unchanged — **PASS**. Seen in order: "What happens next" (Week 1 / Weeks 2–6 / Months 3–6), "If Google doesn't show your pages yet — check these three first", then inside "Good to know": "Your first links — no buying, no begging", "What you can skip for now — honestly", "If your visitors dropped — check these three first", "What this score can — and can't — tell you", "Can AI assistants find you yet? — check the door, not the answer". Caveat: no prior-hour baseline text was in the evidence bundle for a word-for-word diff, so "unchanged" is judged from presence, order and wording in this capture, not proven by a diff.
- (c) 390px: wraps, 0px overflow, no clipped text — **PASS**. Mobile audit: viewport_width 390, scroll_width 390, overflow_px 0, verdict "pass"; clipped desktop [] and mobile []; horizontal_scrollers []. Caveat: the bundle's mobile screenshot shows only the hero viewport, so the strip's mobile wrapping is established from the audit metrics (0px overflow, no clipped elements), not from a mobile screenshot of the strip itself.
- (d) No new input, no email/account/signup wording, no link added anywhere in the strip — **PASS**. The strip renders as a plain heading + 3-item list with no link, button or input.
- (e) No traffic number, no visitor promise, no timeline shorter than the Hour 8 strip's "Months 3–6" — **PASS**. The strip says "months, not days" with no visitor count; "about 20 minutes" refers only to setting up a Google Business Profile, not to visitor arrival; the "Months 3–6 — your first real visitors arrive" timeline in "What happens next" is unchanged.
- (f) Sample intact — **PASS**. "Sunrise Bakery · sunrisebakery.example/birthday-cakes", "60 out of 100", "Grade C", "60 → about 74 once your free fixes are done", Fix 1 "Wins back about +6 points", Fix 2 "Wins back about +8 points", together "about +14 points".
- (g) Single occurrence, no duplication — **PASS**. Strip heading and copy appear exactly once in the rendered document text and aria snapshot; no second copy found. Caveat: no source-level grep count was available in this inspection session; duplication was checked against the rendered document text and aria snapshot only.
- (h) Builds 1–3 intact — **UNDETERMINED (not a fail)**. The Build 1 score-history, Build 2 AI checker and Build 3 first-keywords blocks could not be confirmed rendered: document-text shows "[hidden] ### Your dashboard" and the dashboard is only revealed by the $49 demo unlock, which the inspection route cannot click, and no unlocked-state screenshot exists in the evidence bundle. This is the same standing limitation as Hour 26. No evidence of breakage: the change did not touch any dashboard block (strip added to the main page, reusing the existing `.what-next` class), and the $49 card still lists "Your personal dashboard to tick fixes off, re-check your score and watch it move over time". Dashboard confirmation still needs a human tap of the $49 demo unlock in the preview card.

## Also confirmed

- One-link rule holds: single visible URL input "[input url: yoursite.com]" with "Check my website — free"; supporting copy "Just one box... No account. No email." and "Works on any website — yours or a competitor's. No account, no email, no verification." A hidden paste-your-page-code textarea exists only as the fallback for unreadable pages, as in prior hours.
- $49 card wording unchanged: "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not." plus "No signup. No email. No password. No payment now — this demo just unlocks your report."
- No console errors in the latest audit; only 2 external-fetch failures for the Google Fonts stylesheet (ERR_SOCKS_CONNECTION_FAILED), which did not break the rendered page.

## Sign-off

**Checker sign-off: PASS — the eighth strip "Your first visitors — while Google takes its time" is present verbatim (heading + all three lines), placed directly after the seventh strip and immediately before "Your 2 free fixes" / the 7 fix cards, with all seven earlier strips intact in order, 390px overflow 0px, no new input/link/signup wording, no traffic number or promise, sample intact (Sunrise Bakery 60/100, Grade C, +6/+8), strip appearing exactly once, and the one-link rule and $49 wording unchanged. One open item, carried forward: the Build 1/2/3 dashboard blocks remain undetermined because the dashboard is hidden until the $49 demo unlock and was never observed rendered — that needs a human tap of the unlock in the preview, as in Hour 26.**
