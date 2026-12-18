# Free-Tool Edit 5 — Independent Checker Report (live v64)

**Verdict: PASS — live v64 verified.**

- Mirror grounded first: `~/workspace/ts-spaces/seo-quick-check/index.html`
  sha256 `de41390a283838f53106884668da3639b2b702bc63cd7dfb6c4aaf891e01b87e`,
  byte-identical to `~/workspace/space-versions/seo-quick-check/v64/tree/index.html`
  (4,956 lines). v64 = v63 + exactly the builder's 3 edits (diff v63→v64 is
  only the tier CSS, the `tiers` class on `#groups`, and the tier render);
  v64 is byte-identical to the builder's verified `patched.html`.
- Method: my own driver (`driver.js`, headless Chromium, desktop 1280 + mobile
  390, plus an unlocked-dashboard run and one real live-audit attempt),
  ground truth from the instrumented v63 `grounding.html` row model
  (25 rows, totalW 157, score 60). Tier mapping and point totals were
  re-implemented from the brief and recomputed independently — nothing taken
  from the builder's verdict on trust. Follow-up probes (`probe.js`,
  `probe2.js`, `probe3.js`) covered plan ticking, $49 wording v63 vs v64,
  the score strip, and the history-chart overflow with seeded history.

## (a) Sample tiers — MATCH on desktop and mobile

Recomputed from ground truth (totalW 157), displayed values confirmed in DOM:

| Tier | Rows | Raw points (recomputed) | Displayed |
|---|---|---|---|
| Fix first | Short page (133 words) 7.01; City not mentioned 6.37; Description sounds generic 5.73 | 19.11 | 3 checks · worth about 19 points |
| Fix soon | Title too long 2.80; Title only partly says the topic 2.80; Description too short 2.45; No trust signals 2.10; 2 of 2 images with no written description 2.10; Few links 2.10; Google Business Profile null (excluded) | 14.36 | 7 checks · worth about 14 points, with the note "One row here is worth no score points, so it isn't counted in the points above." |
| Nice to have | Subheadings 1.75; Google hasn't been told which version… 1.05; How your page looks when someone shares it 1.05 | 3.85 | 3 checks · worth about 4 points |
| Already good | 12 pass rows | — | 12 checks · nothing to do here |

Labels, statuses and row order match the independent expectation exactly on
both widths (comparison `MATCH` in `observations.json`).

## (b) Row completeness — PASS

- 25 real rows, 25 unique, zero duplicates across the four tiers.
- Statuses identical to the v63 ground truth (3 fail / 10 warn / 12 pass).
- Fold summary unchanged: "3 to fix · 10 to improve · 12 already good".
- "Real-visitor speed — not measured" explainer box kept directly after the
  tiers, unchanged. Old area `.group` blocks: 0 in the fold.

## (c) Ordering and areas — PASS

- Fix tiers ordered worst first by points won back (7.01 > 6.37 > 5.73;
  2.80, 2.80, 2.45, 2.10, 2.10, 2.10, GBP last; 1.75, 1.05, 1.05).
- Already-good rows keep audit order.
- Area names no longer head groups in the fold; area points still appear in
  the "How your score is worked out" strip: "What Google reads on your page —
  53 of 100 points; How quick and easy your site is to use — 14; What your
  pages say about your business — 18; Links and trust — 15" (also in the
  "Your score, area by area" block).

## (d) Sample intact — PASS

- 60/100, Grade C; "How your score is worked out: 53 + 14 + 18 + 15 = 100";
  "Together, your 2 free fixes are worth about +14 points — done fully, they
  would take your score from 60 to about 74."
- Dashboard free and visible on the sample without any unlock (also after the
  $49 demo unlock click); 7 fix cards.
- Drafter intact: 6 suggest items — Title option 1 · 56 characters, Title
  option 2 · 53 characters, Description option 1 · 145 characters,
  Description option 2 · 147 characters, Suggested main heading, Search intent
  advice — each with verdict ("Good length — Google shows the whole thing").
- $49 card text byte-identical to v63; DOM order unchanged
  (`lockedSec > planList > dashboard > serpCard > checksFold > orderCard`);
  "$49" appears 3 times, all inside `#orderCard`.
- Plan Days 1–7: all 7 checkboxes clicked in the probe and each toggled
  false → true (Days 3–7 included).

## (e) One-link rule — PASS

- Exactly one input in `#auditForm`: `#siteUrl`. No new input.
- Word counts identical v63 vs v64 (visible text, scripts/styles stripped):
  email 55, "sign up" 0, signup 4, account 51, password 6. No new
  email/account/signup wording.

## (f) Overflow / errors — PASS

- 0px horizontal overflow on desktop 1280 and mobile 390 (sample, unlocked,
  and live-attempt runs).
- Zero page errors. Only console entry: the pre-existing Google Fonts fetch
  failure (`ERR_TUNNEL_CONNECTION_FAILED`, sandbox-blocked) — not a defect.

## (g) Live audit — UNDETERMINED (honestly, per brief; not a fail)

- One real audit attempted: `https://example.com` submitted through the form
  with no interception. The sandbox blocked every external request
  (example.com, example.com/robots.txt, api.microlink.io — all
  `ERR_TUNNEL_CONNECTION_FAILED`); the page stayed on the sample audit, so
  the tiers could not be observed on the live path. No quota spent.
- Note: the builder's synthetic (intercepted-Microlink) live audits are the
  only live-path evidence; I did not re-run them, since the brief asked for
  one real attempt only.

## (h) History-chart date-label overflow — NOT REPRODUCED on v64 (observe only)

- Seeded two history points for the sample key
  (`sunrisebakery.example/birthday-cakes`: 16 Dec 2026 — 55, 17 Dec 2026 — 60)
  and reloaded. The sample audit re-recorded today's point, giving 3 dots.
- Both date labels sit fully inside the chart at both widths:
  desktop 1280 — first label right edge 432, last label right edge 1013
  (SVG right 1034, dashboard right 1080, document 1280; last label ends
  21px inside the SVG edge); mobile 390 — last label right edge 330
  (SVG right 338, dashboard 374, document 390; 8px inside the SVG edge).
  Document overflow 0px at both widths. The reported 94px overflow does not
  reproduce on v64; the label code end-anchors the last label at x=292 inside
  a 300-wide viewBox, so it cannot exceed the SVG. No fix indicated.
- Minor pre-existing quirk observed (not Edit 5, not a defect): the
  same-day re-record appended a duplicate "17 Dec 2026 — 60 out of 100"
  point (3 dots / 3 list entries for 2 dates) because the seeded fails list
  differed from the fresh audit's fails list. Pre-existing Build 1 behaviour.

## Pre-existing notes (not defects)

- The sticky nav bar overlaps the fold element screenshots mid-scroll
  (fixed-position bar over content in element captures) — same as noted in
  earlier checks; document overflow is 0px and nothing is hidden in normal
  scrolling.
- The live public link still shows the older version until Ayoub approves a
  re-share; this check verified the live mirror v64 only, and nothing was
  re-shared.

## Files in this folder

- `driver.js` — independent checker driver (mirror v64, desktop + mobile +
  unlocked + live attempt)
- `probe.js` — plan ticking, $49 wording v63 vs v64, score strip, chart probe
- `probe2.js` — first (wrong-key) history seed attempt
- `probe3.js` — history probe with the correct key (2 seeded points)
- `observations.json`, `probe.json`, `probe2.json`, `probe3.json` — full
  machine-readable results
- `shot-v64-*-fold.png`, `shot-v64-*-full.png` — fold + full-page captures
  (desktop, mobile, unlocked, live attempt, ground sample)
- `shot-v64-*-dashboard.png`, `shot-v64-*-history-2pts.png` — dashboard and
  seeded-history captures
- `report.md` — this file
