# Weights Re-balance Build Log — SEO Quick Check

**Builder:** subagent (depth 2, mirror only — no artifact edit made).
**Date:** 2026-12-19 ~02:32–02:45 UTC (Africa/Casablanca +1).
**Decision:** Ayoub approved the fix 2026-12-19 02:31 ("Go ahead and fix it"); the 01:44 stop is lifted.
**Source:** `~/workspace/ts-spaces/seo-quick-check/index.html` (verified v121 mirror).
**Pre-change snapshot:** `hidden_files/weights-pre-change/index.html`,
SHA-256 `b4676467e355e30d513a806940b6ae6f8285966e786dfd48a8f8c28e94ab607b`, 5,996 lines —
matches the brief exactly. Post-change mirror SHA-256
`cac2d02b10fff26a9e1288f47bf484c88e4c1e8b1950a737d9f60c97616b754f`, 5,996 lines.
**Diff:** `hidden_files/weights-diff.patch` — 4 hunks, 13 changed lines, 0 other lines.
Dry-run clean; applying it to the pre-change snapshot reproduces the mirror
byte-for-byte (verified with `patch` + `cmp`, both SHAs `cac2d02b…`).
**JS syntax:** `node --check` on the extracted inline `<script>` passes.

## 0. The defect, re-verified live before touching anything

The strip is computed per audited page, never hard-coded (mirror line 3763):
`scoreHowLine = "How your score is worked out: " + roundedShares.join(" + ") + " = 100"`,
where each share is the area's weight total / `totalW`, floored, then the
largest remainders get the leftover points so the four shares sum to exactly 100
(lines 3757–3762). The 0–100 score is `Math.round(earned/totalW*100)` (line 3665),
with pass = full weight, warn = 0.45× weight, fail/notchecked = 0.
Area mapping is label-regex only (lines 3658–3661): EASY, then TRUST, then BIZ,
else READ. The 0-weight rows (AI assistants, sitemap) never move the score or
the shares.

BEFORE live probe (synthetic all-pass local page, stubbed Microlink — see §4):
score **96/100 Grade A**, strip **47 + 15 + 24 + 14 = 100** — the defect
reproduced exactly as Checker 1 found (inspection 950ad53d). Hand recomputation
from the `add()` calls agrees: READ 66 / EASY 21 / BIZ 34 / TRUST 20 of 141.

## 1. What changed — 13 per-check weights only

No check added or removed, no area changed, no label changed, no copy changed.
The strip, Learn lesson 2, the $49 card, the credibility section, the AI card
and the JSON-LD card are all untouched (the diff contains only the 13 lines
below). Fail/warn sibling branches were deliberately left alone — the strip
is defined for the typical all-pass page, and the code already varies weights
by branch (e.g. "Title too short" warn 8 vs "Title length is right" pass 6
before this change), so equalising siblings was out of scope.

| # | Check (branch) | Area | Before | After | Δ | Why |
|---|---|---|---|---|---|---|
| 1 | Title length is right (pass) | READ | 6 | 8 | +2 | Core on-page signal; READ was 7 points under its stated share |
| 2 | Title says what the page is about (pass) | READ | 10 | 12 | +2 | Single most important on-page signal |
| 3 | Description length is right (pass) | READ | 5 | 6 | +1 | Same reason, smaller step |
| 4 | Description mentions the topic (pass) | READ | 5 | 6 | +1 | Same reason, smaller step |
| 5 | Main heading matches the topic (pass) | READ | 8 | 10 | +2 | H1–topic match is a core signal |
| 6 | Subheadings (H2) (pass) | READ | 5 | 6 | +1 | Same reason, smaller step |
| 7 | Secure address (https) (pass) | EASY | 4 | 3 | −1 | Table stakes; fail branch stays 8 |
| 8 | Substantial content, 600+ words (pass) | BIZ | 8 | 6 | −2 | 600 words is "our guide, not a Google rule" — should not outweigh topic coverage (8) |
| 9 | Clear next step for visitors (pass) | BIZ | 5 | 4 | −1 | Secondary signal |
| 10 | City mentioned on the page (pass) | BIZ | 7 | 5 | −2 | Local signal, moderate weight |
| 11 | Contact / hours info found (pass) | BIZ | 5 | 4 | −1 | Same reason, smaller step |
| 12 | Google Business Profile (warn — always warns, never measured) | BIZ | 9 | 6 | −3 | Biggest single BIZ weight was a standing reminder, not a measured check; still the joint-biggest BIZ item |
| 13 | Schema markup (pass) | TRUST | 5 | 6 | +1 | Labelled business data is the trust anchor; also feeds the AI-readiness card |

No 0-weight scored check was created; the largest pass weight is now 12
(title–topic), inside the file's existing range (fail weights reach 14).
Total weight stays 141.

## 2. Area totals before / after (typical all-pass local page)

| Area | Before | After | Exact share after | Rounded strip after |
|---|---|---|---|---|
| What Google reads on your page (READ) | 66 | 75 | 53.19% | **53** |
| How quick and easy your site is to use (EASY) | 21 | 20 | 14.18% | **14** |
| What your pages say about your business (BIZ) | 34 | 25 | 17.73% | **18** |
| Links and trust (TRUST) | 20 | 21 | 14.89% | **15** |
| **Total** | **141** | **141** | | **53 + 14 + 18 + 15 = 100** |

Largest-remainder check on the after totals: floors 53+14+17+14 = 98, 2 points
left, biggest remainders TRUST (.89) then BIZ (.73) → 53/14/18/15. Verified
independently in Node before editing, then live (see §4).

## 3. Word-count hypothesis — SETTLED: the note is correct, the code already does it

Checker 1's hypothesis was that the area-mapping code puts the content check
in the business area by label regex "regardless of word count". That is wrong
for the under-300 case. Reading lines 3658–3661 against the three content
labels (lines 3619–3621):

- 600+ words → label "Substantial content (N words)" → contains `content (` → BIZ.
- 300–599 words → label "Decent content (N words)" → contains `content (` → BIZ.
- Under 300 words → label "Short page (N words)" → matches no EASY/TRUST/BIZ
  regex → default READ.

So the code groups the check by its result exactly as the credibility note
(line 1378) says: under 300 words in "What Google reads", at 300+ in
"What your pages say about your business". Verified live, both directions
(see §4): the short page (172 words) shows the content row counted in READ
(13 READ rows, 4 BIZ rows); the all-pass page (672 words) shows it in BIZ
(12 READ rows, 5 BIZ rows). **No mapping fix and no note correction were
made** — neither was wrong.

Observation (not a change): the behaviour rests on the label wording —
"Short page" happens not to contain "content (". If anyone renames that label
to include the word "content", the grouping silently breaks. Worth a comment
in the code on a later pass, not part of this fix.

## 4. Reference scores — reported honestly (no live sample exists to compare)

The pre-cleanup sample (60/100 Grade C) no longer loads — the sample audit was
removed in the v118 cleanup — so there is no live sample score to compare.
Reference pages below are synthetic pages run through the BEFORE mirror and
the AFTER mirror with stubbed Microlink (same probe, `weights-verify/probe.js`:
page + robots.txt `User-agent: * / Allow: /` + sitemap XML with 3 URLs;
robots/sitemap rows are 0-weight, so they cannot move the score or strip).
Learn lesson 2's "60 out of 100, Grade C" is lesson prose, not a rendered
audit — left alone, as briefed.

| Reference page | Score before | Score after | Strip before | Strip after |
|---|---|---|---|---|
| All-pass local (bakery, 672 words, 26 checks: 25 pass + GBP warn) | 96, Grade A | **98, Grade A (+2)** | 47 + 15 + 24 + 14 | **53 + 14 + 18 + 15** |
| Typical mixed local (no meta, short title, 462 words, 25 checks: 17 pass, 1 fail, 7 warn) | 76, Grade B | **77, Grade B (+1)** | 48 + 14 + 22 + 16 | 52 + 13 + 18 + 17 |
| Short local (172 words, 26 checks: 24 pass, 1 fail, 1 warn) | 89, Grade A | **90, Grade A (+1)** | 53 + 15 + 18 + 14 | 59 + 14 + 13 + 14 |
| All-pass non-local (rose-pruning guide, 641 words, 23 checks: 22 pass + schema warn) | 98, Grade A | **97, Grade A (−1)** | 55 + 17 + 11 + 17 | 59 + 16 + 8 + 17 |

Score movement is small (±2 at most) and in the expected direction: the
all-pass page gains because the GBP reminder now weighs 6 instead of 9 while
still warning (earned 136.05/141 → 137.7/141). Nothing was fudged back to 60.

**Plainly stated — the strip drifts off 53/14/18/15 on other pages.** The
strip is computed per page from the checks that actually apply, so it equals
53/14/18/15 only for the typical all-pass *local* page. A non-local all-pass
page reads 59/16/8/17 after the fix (BIZ has only 2 checks without the local
rows); a failing page reads differently again (mixed 52/13/18/17, short
59/14/13/14). That is inherent to the per-page design, not a defect in this
re-balance — but it means the static credibility headings (53/14/18/15) and
Learn lesson 2 describe the typical local audit, while a customer auditing a
non-local or failing page will see different numbers in their own strip.
Flagged for the Coordinator/Ayoub, not hidden.

## 5. Verification (headless Chromium, AFTER mirror unless noted)

Probe: `weights-verify/probe.js` (puppeteer-core + `/opt/meta-chromium/chrome`),
8 runs (4 pages × before/after). Full JSON per run in `weights-verify/`
(`<prefix>-results.json`), screenshots per run, plus a dedicated strip-detail
screenshot (`after-allpass-stripdetail-1440.png`).

- **Strip (the fix): PASS.** After-allpass live strip reads
  "How your score is worked out: 53 + 14 + 18 + 15 = 100", and the per-area
  list reads 53 / 14 / 18 / 15 of 100 points. Seen rendered in the screenshot
  as well as in the DOM. Before-allpass read 47 + 15 + 24 + 14.
- **Strip still computed live, not hard-coded: PASS.** Line 3763 unchanged;
  the strip differs per page (mixed 52/13/18/17, short 59/14/13/14,
  non-local 59/16/8/17) — it moves with the weights and the checks.
- **On-load strip empty by design: PASS.** On load, score is "–",
  `scoreHowLine` is exactly "How your score is worked out" with 0 list items,
  AI gauge is "–" with no word — in all 8 runs, before and after. Numbers
  appear only after an audit. `#results` is `display:none`, height 0 on load
  (checked in a separate load probe; the probe's `resultsHidden` field
  measured the `hidden` *attribute*, which is false — visibility is by CSS,
  confirmed by computed style).
- **Overflow: PASS.** `scrollWidth` 1440px at 1440 viewport and 390px at 390
  viewport — 0px overflow — in all 8 runs.
- **Page JS errors: PASS (0).** No `PAGEERROR` in any run. The 7 console
  errors in every run are all Google Fonts stylesheet loads failing with
  `net::ERR_TUNNEL_CONNECTION_FAILED` — the sandbox blocks external
  requests, not a page defect (same 7 in the before runs).
- **$49 Fix-It Report card byte-identical: PASS.** `#orderCard` text SHA-256
  is `2c13a291a88ca31108001419db17ded5c7023941fe03404cd9cd7e3b81941bea` in all
  8 runs (load and post-audit), before and after. The diff touches no line
  outside 3577–3648, far from the card.
- **Counting-rule line intact: PASS.** Present in all runs, before and after.
- **No "always 26" wording: PASS.** 0 hits in the after mirror.
- **No sample audit on load: PASS.** 0 hits for "Sunrise Bakery" on load in
  all runs; "No example audit on this page yet…" line present.
- **AI readiness card intact: PASS.** Formula verbatim in the credibility
  section; on all-pass the card renders 100/Excellent with all five rubric
  categories at full marks (30/30, 25/25, 15/15, 15/15, 15/15) and
  "3 of 3 search engines can read this page". On-load gauge "–" is
  spec-correct. Non-local renders 85/Excellent with the Business-details
  category 0/15 + its Fix line (no schema on that page) — the card still
  works. Geo scores unchanged before→after on every page (100/71/70/85).
- **JSON-LD card intact, Copy byte-equal: PASS.** Copy is byte-equal to the
  displayed JSON in all 8 runs (clipboard SHA = displayed SHA); button flips
  back to "Copy" after ~2s. Lengths are page-dependent, as expected — 391
  chars (all-pass/short), 232 (mixed), 311 (non-local) — the old 343-char
  expectation is stale and was not asserted. JSON-LD SHA identical
  before→after for each page (e.g. all-pass `8bb3fd6b…`).
- **Word-count grouping live: PASS.** See §3.
- **Learn lesson 2 untouched: PASS.** No Learn line in the diff; the
  "60 out of 100, Grade C" lesson prose is unchanged.
- **Credibility section visually intact: PASS.** Screenshots
  `after-allpass-checks-1440.png` / `after-allpass-checks-390.png` show the
  13/6/5/5 lists, 53/14/18/15 headings, counting-rule line, AI formula and
  honest-limits block. (Element screenshots catch the sticky nav overlapping
  a list item mid-capture — a capture artifact, pre-existing, not a change
  from this fix.)

## 6. Deviations

None in the edit. Two probe notes, both logged, neither a defect:
- D-1: the probe's `resultsHidden` field measured the `hidden` attribute
  (false); real on-load visibility was confirmed separately by computed style
  (`display:none`, height 0, score "–").
- D-2: the strip screenshot in the main probe captured the verdict card
  (the shot scrolled to the wrong ancestor); the strip itself was captured
  separately (`after-allpass-stripdetail-1440.png`) and its text recorded
  from the live DOM in all 8 runs.

## 7. What is still unverified (needs a real site / a phone, as before)

- A live audit on a real site (these probes are synthetic pages through
  stubbed Microlink, not a real URL fetched over the network).
- The $49 file download (the button still takes no money; the downloaded
  report contents were never observed).
- The strip on a real non-local site in the wild — the synthetic non-local
  probe predicts 59/16/8/17, but a real page's checks will differ.

## 8. Deliverables

- `hidden_files/weights-pre-change/index.html` — pre-change snapshot (SHA `b4676467…`).
- `hidden_files/weights-diff.patch` — unified diff, 4 hunks, 13 lines; dry-run clean; reproduces the mirror byte-for-byte.
- `hidden_files/weights-build-log.md` — this file.
- `hidden_files/weights-verify/` — `probe.js`, 8 × `<prefix>-results.json`,
  41 PNGs (checks 1440/390, strip, readiness, JSON-LD per run) plus
  `after-allpass-stripdetail-1440.png`.
- Mirror (rebuilt, not yet applied to the artifact):
  `~/workspace/ts-spaces/seo-quick-check/index.html`, SHA `cac2d02b…`, 5,996 lines.

Nothing was pushed to GitHub. The public link was not re-shared.
The artifact itself was not edited — the parent applies `weights-diff.patch`.
