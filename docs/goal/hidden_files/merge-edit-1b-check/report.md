# Merge Edit 1b — Independent Re-Check (byline fix)

**Verdict: PASS**
**Live version checked: v56** — `~/workspace/ts-spaces/seo-quick-check/index.html` sha256 `af4386c244bb24a3ccc5a95dde6b27cf299035fda41aac086e081029b35a4c4f`, identical to the v56 digest in `space-versions/seo-quick-check/digests.json`; `live` file reads `v56`. Build timestamp 2026-12-17 00:14.
**Method:** static parse of the live file (all 21 cards) + v55→v56 diff + headless Chromium render (desktop 1280×900 and mobile 390×844, CDP console capture, screenshots). No edits made to the artifact.

## (a) All 21 bylines present, exact — PASS
Every card's `.learn-body` first child is `<p><em>…</em></p>` with the exact expected text (level + minutes + "· Free forever — no account, no email, no card."). All 21 verified individually, in both the static parse and the live DOM:

| # | Byline |
|---|---|
| 01 | SEO 101 · about 5 minutes to read · Free forever — no account, no email, no card. |
| 02 | SEO 101 · about 5 minutes to read · Free forever — no account, no email, no card. |
| 03 | Beginner · about 5 minutes to read · Free forever — no account, no email, no card. |
| 04 | Beginner · about 4 minutes to read · Free forever — no account, no email, no card. |
| 05 | Beginner · about 5 minutes to read · Free forever — no account, no email, no card. |
| 06 | Intermediate · about 5 minutes to read · Free forever — no account, no email, no card. |
| 07 | Intermediate · about 5 minutes to read · Free forever — no account, no email, no card. |
| 08 | Professional · about 5 minutes to read · Free forever — no account, no email, no card. |
| 09 | Professional · about 5 minutes to read · Free forever — no account, no email, no card. |
| 10 | Beginner · about 5 minutes to read · Free forever — no account, no email, no card. |
| 11 | Beginner · about 5 minutes to read · Free forever — no account, no email, no card. |
| 12 | SEO 101 · about 5 minutes to read · Free forever — no account, no email, no card. |
| 13 | SEO 101 · about 5 minutes to read · Free forever — no account, no email, no card. |
| 14 | Intermediate · about 5 minutes to read · Free forever — no account, no email, no card. |
| 15 | Intermediate · about 5 minutes to read · Free forever — no account, no email, no card. |
| 16 | Professional · about 5 minutes to read · Free forever — no account, no email, no card. |
| 17 | Professional · about 5 minutes to read · Free forever — no account, no email, no card. |
| 18 | Local business · about 4 minutes to read · Free forever — no account, no email, no card. |
| 19 | Local business · about 4 minutes to read · Free forever — no account, no email, no card. |
| 20 | Professional · about 5 minutes to read · Free forever — no account, no email, no card. |
| 21 | Beginner · about 4 minutes to read · Free forever — no account, no email, no card. |

Exactly 21 `<p><em>…</em></p>` bylines exist in the whole file, all inside `.learn-body` as first child. The first real paragraph after each byline is the correct article opening (spot-verified for all 21 in the DOM dump).

## (b) Byline renders in the same meta style; body at normal size — PASS
Computed styles measured live on open cards 01, 02, 05 and 18 — identical on all four:
- Byline: 15.04px, muted brown `rgb(109, 85, 67)`, weight 600, italic (CSS rule `.learn-body>p:first-child:has(>em:only-child)` — muted, 0.94rem, semibold).
- First body paragraph: 17px, dark `rgb(55, 37, 26)`, weight 400.
So the restored bylines on cards 01/18 render exactly like the untouched cards 02/05. Visually confirmed in `d3-desktop-card01-open.png` (byline small italic muted; body normal size), `d5-desktop-card18-body.png`, and `m3-mobile-card01-open.png`.

## (c) Cards 02, 03, 05 unchanged — PASS
Byte-identical v55 → v56 for all three cards (full-card string comparison). In fact the entire v55→v56 diff is exactly 18 added byline lines and 0 removed lines — nothing else in the file changed.

## (d) Regression spot-check — PASS
- Header: "Learn SEO — free"; subline "Twenty-one short lessons, in plain words. Free forever — no account, no email, no card, no paywall."
- Exactly 21 cards, numbers 1–21 in order, titles in the same order as v55.
- Sample audit intact in the live render: Sunrise Bakery, 60/100, Grade C, shares strip "What Google reads on your page — 53 of 100 points / How quick and easy your site is to use — 14 / What your pages say about your business — 18 / Links and trust — 15", line "53 + 14 + 18 + 15 = 100", +6 and +8 present, "taking the sample from 60 to about 74", $49 wording "$49 once. No subscription, no trial, no card stored, no auto-renewal" present.
- Mobile 390px: `documentElement.scrollWidth` = 390, horizontal overflow 0px, zero elements extending past 391px.
- Console: no JS exceptions and no `console.error` calls. The only logged errors are Google Fonts stylesheet fetches failing with `net::ERR_TUNNEL_CONNECTION_FAILED` (sandbox has no route to fonts.googleapis.com) — the same environment artifact the v55 checker recorded; fonts fall back locally and the page renders. Not a page defect.

## (e) No other text changed — PASS
- v55→v56 diff: 18 additions (the bylines), 0 deletions — proven, no other text changed anywhere in the file.
- Card 01 body vs `hidden_files/learn/01-how-google-finds-your-website-v2.md`: all 21 source blocks present in the card (openings, "Three jobs, in order", Finding/Reading/Showing, `site:yourwebsite.com` check, links section, "How long does it take?", "One thing to try today", Further reading, Try-it CTA). No extra or missing body content apart from the restored byline.
- Card 18 still shows its blue "Local business" tag: text "Local business", color `rgb(26, 86, 196)` on `rgb(255, 225, 210)`; visible in `d4-desktop-card18-open.png` and `d5-desktop-card18-body.png`.

## Minor observation (not a defect of this edit, not a fail)
In `d5-desktop-card18-body.png` the sticky "Check my site — free" button overlaps the top of card 18's number circle at that one scroll offset. This is the pre-existing sticky-bar behaviour at an arbitrary scroll position, not something Edit 1b introduced (the edit added only byline lines), and it does not occur at the card's natural `scrollIntoView` position (`d4`). Flagging for awareness only.

## Evidence
All in `~/workspace/goals/first-1-from-seo-saas/hidden_files/merge-edit-1b-check/`:
- `report.json` — full CDP report (bylines for all 21 cards, computed styles, sample audit, mobile overflow, console errors)
- `d1-desktop-top.png`, `d2-desktop-learn-header.png` — desktop top / Learn section
- `d3-desktop-card01-open.png` — card 01 open, byline + body
- `d4-desktop-card18-open.png`, `d5-desktop-card18-body.png` — card 18 open, blue tag + byline + body
- `m1-mobile-top.png`, `m2-mobile-learn.png`, `m3-mobile-card01-open.png` — mobile 390px

## Defects found
None. No defect text to quote.
