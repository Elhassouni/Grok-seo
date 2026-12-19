# Cleanup Build Log — Customer-Relevance Cleanup + Sample Removal (SEO Quick Check)

**Builder:** subagent (depth 2). **Date:** 2026-12-18.
**File:** `~/workspace/ts-spaces/seo-quick-check/index.html` (mirror only — live artifact untouched).
**Spec:** `cleanup-build-spec.md` (592 lines) — the only authority, except the three
deviations D-1/D-2/D-3 below and the 20:37 ruling re-check (see §4).
**Audit:** `cleanup-audit-2026-12-18.md` (518 lines).

## Pre-change state (verified before editing)

- `sha256sum`: `413483bf…` (full: `413483bffddfb03d94a67df42167e70cf04b10a7e2c62f9dd45d38d7da7c76be`)
- 5,892 lines, 480,337 bytes.
- Pre-change snapshot: `cleanup-pre-change/index.html` (SHA matches the mirror exactly).

## Post-change state

- `sha256sum`: `4da33bace157af089c4ec8b4ce4a69aa1e3039a42b21cb485b37483341913cdd`
- 5,909 lines, 480,293 bytes.
- Diff: `cleanup-diff.patch` (624 lines, 57,451 bytes) — pre-change snapshot → post-change mirror.
- `node --check` on the extracted `<script>`: **passes** (see D-1: it initially failed).

## 1. Edits applied (56 spec edits, all verbatim-anchored, in file order)

Every edit was applied by exact-string match (count == 1 asserted; the script aborted
without writing on any mismatch). Byte counts are old → new for the replaced text.

| # | Edit | Anchor (pre-edit line) | Bytes |
|---|---|---|---|
| A1 | Meta description "2 free fixes" → "7 fixes" | 9 | 135 → 130 |
| B1 | Dead `.example-teaser`/`.teaser-score` CSS deleted | 878–889 | 905 → 0 |
| B1 | Mobile teaser CSS deleted | 1026–1029 | 172 → 0 |
| A2 | Nav "Legend" (Imran) link deleted | 1286 | 151 → 0 |
| B1 | Hero teaser block deleted | 1328–1335 | 506 → 0 |
| B2 | New `#checks` "What the check looks at" section inserted between `</header>` and `<!-- AUDIT RESULTS -->` | 1336/1338 | 37 → 4,623 |
| C1 | Honesty fallback "27 checks" → "26 checks" | 1391 | 81 → 81 |
| C2 | Good-to-know "Do the two fixes above first" → "Do the first fix above, then work down the list" | 1462 | 83 → 102 |
| C3 | Fixes heading "Your 2 free fixes" → "Your 7 fixes" + sub | 1502–1503 | 179 → 162 |
| C4 | `#lockedSec` block deleted (blank line after kept) | 1525–1530 | 300 → 0 |
| E1 | Step-4 bubble Sunrise → "Fresh bread, cakes & pastries in Austin \| Your Bakery" | 1673 | 114 → 111 |
| C5 | Closing CTA "2 free fixes" → "7 free fixes" | 1836 | 49 → 49 |
| D1 | Lesson 2 sample sentence → generic "A score of 60 out of 100, Grade C…" | 1886 | 238 → 215 |
| D2 | Lesson 2 area name → "What your pages say about your business — 18 points" | 1892 | 137 → 154 |
| D3 | Lesson 2 "+6/+8, 60→74" → "Do the first fix first…" | 1897 | 239 → 200 |
| D4 | Lesson 2 "your two free fixes" → "all 7 fixes" | 1908 | 211 → 203 |
| D5 | Lesson 3 title example → "Fresh bread baked daily in Austin \| Your Bakery" | 1934 | 64 → 73 |
| D6 | Lesson 14 `site:sunrisebakery.example` → `site:yourwebsite.com` | 2264 | 63 → 57 |
| D7 | Lesson 17 "take the two free fixes" → "take all 7 free fixes" | 2386 | 283 → 274 |
| D8a | Lesson 18 "one in seven" → standing line "around one in five listings is missing something basic" (see §3) | 2403 | 138 → 114 |
| D8b | Lesson 18 "Hour 20 research" sentence deleted | 2420 | 110 → 0 |
| D9 | Lesson 19 Sunrise title → "Artisan bakery in Austin — Your Bakery" | 2437 | 65 → 62 |
| D10 | Lesson 21 Sunrise title → "Gluten-free birthday cakes — Your Bakery, Austin" | 2501 | 67 → 64 |
| D11 | Lesson 27 `site:sunrisebakery.example` → `site:yourwebsite.com` | 2687 | 87 → 81 |
| F1 | Score note 60–79 band "two fixes get Google to notice you" → "the fixes below are the way up" | 2761 | 108 → 104 |
| F2 | Score-after "once your free fixes are done" → "once your fixes are done" | 2771 | 101 → 96 |
| F21 | AI-crawler fail row: empty fix → "Check your robots.txt file — the fix card above shows the exact lines to copy." | 3425–3431 | 136 → 214 |
| F20 | Sitemap fail row: empty fix → "Ask your builder for your sitemap address (usually yourwebsite.com/sitemap.xml), then send it to Google Search Console (free)." | 3448 | 59 → 185 |
| F3 | Verdict copy 40–59 "Start with the 2 free fixes below." → "Start with the fixes below." | 3544 | 34 → 27 |
| F4 | Honesty text <40 "start with the 2 free fixes below" → "start with fix 1 below" | 3558 | 71 → 60 |
| F6 | "Sample audit" badge branch deleted (`}else if(isSample){…}else{` → `}else{`) | 3570–3572 | 191 → 8 |
| F5 | Verdict sentence, 3 bands: "Fix the 2 things below first." → "Start with fix 1 below." | 3596–3599 | 248 → 230 |
| F22 | `areaRaw`: per-area np/nf/nw/nn/n counts added (computed live from `checks`) | 3622–3626 | 283 → 612 |
| F22 | `.cat-row` template: counts span appended under the bar | 3644 | 337 → 548 |
| F7 | Suggested-title sample branch deleted | 3670 | 83 → 0 |
| F8 | Suggested heading `isSample?sugTitle:` → plain topic form | 3681 | 85 → 67 |
| F9 | `freeIssues=issues.slice(0,2),lockedIssues=issues.slice(2)` → `freeIssues=issues,lockedIssues=[]` | 3887 | 64 → 40 |
| F10 | `renderFree()`: comment reworded, heading "Your N fix(es)", points line drops "free" | 4124–4138 | 413 → 352 + 127 → 122 |
| F11 | `renderLocked()` deleted | 4139–4151 | 915 → 0 |
| F12 | `nextCheckLineFor` sample guard deleted | 4202 | 65 → 0 |
| F19 | Robots-tester comment: "SEOmator gives away…" → "Our tester runs on the…" | 4408–4420 | 67 → 27 |
| F13 | Robots tester wording "this is the sample, or a pasted page." → "this is a pasted page." | 4455 | 37 → 22 |
| F19 | Tab-switch comment "anything typed into the AI check form" → "the tab you were on stays put" | 4926–4927 | 144 → 114 |
| F11 | Call `renderFree();renderLocked();` → `renderFree();` | 4999 | 30 → 15 |
| F14 | "Not measured" box: sample-only ternary → shown on every audit | 5077–5080 | 309 → 256 |
| F15 | Report files: `ncLine` simplified; both sample `splice` lines deleted; positions `isSample?5:4`→`4`, `isSample?7:6`→`6` | 5190–5228 | 6 sub-edits |
| F18 | Error copy: "Or tap 'See the example'…" tail deleted | 5682 | 101 → 30 |
| F16 | Sample data block deleted (`SAMPLE_URL`, 13-line `SAMPLE_HTML`, `runSample()`, `#btnSample` listener); G1 `REAL_EXAMPLE_URL=""` constant put in its place | 5686–5705 | 1,984 → 286 |
| F11 | `watchFixCards` selector `#fixList .fix-card, #lockedList .fix-card` → `#fixList .fix-card` | 5767 | 83 → 60 |
| F17 | Load-time auto-run (`/* show the sample audit… */ runSample(false);`) deleted; G1 init block put in its place | 5887–5888 | 84 → 404 |

**Skipped: none.** Every spec edit applied. Two spec OLD blocks differed from the file
in quoting only and were re-grounded from the file before applying (no guessing):
- D9 (line 2437) and D10 (line 2501) use literal `"` characters in the file, not the
  `&quot;` entities shown in the spec; the NEW text was written with literal quotes to
  match the file's own style. The edit script aborted twice on these before the fix;
  no writes happened until all anchors matched.

## 2. Deviations from the spec (all reported, none silent)

### D-1 — G1 init regex: doubled backslashes broke the whole script at load
My edit script wrote the G1 init line as
`REAL_EXAMPLE_URL.replace(/^https?:\\/\\/, "")` (double backslashes). `node --check`
on the extracted script failed: `SyntaxError: Invalid regular expression: missing /`
at that line, and a headless load threw the same PAGEERROR — the IIFE died before the
form submit handler was registered, so clicking "Check my website" navigated the page
to `file:///...?` instead of running the audit. **Fix:** replaced the regex with the
file's own working pattern, copied byte-for-byte from the recheck handler
(`lastLiveUrl.replace(/^https?:\/\//, "")`). The line now matches that pattern exactly.
After the fix: `node --check` passes; headless load has no page errors; the audit runs.
This was a defect in my edit tooling, not in the spec's text.

### D-2 — G1 gate: the `hidden` attribute alone did NOT hide the button
The spec's gate relies on `hidden` on `#btnRealExample`. The page's `.btn` class sets
`display:inline-flex`, which beats the UA `[hidden]{display:none}` rule, so the button
rendered visibly (183×56px at y≈2771, `getComputedStyle().display === "inline-flex"`)
— a dead button, since no click listener is attached while `REAL_EXAMPLE_URL` is empty.
**Fix (one CSS rule, following the file's own convention — lines 1099 and 1248 already
carry `[hidden]{display:none}` overrides for `.ai-blocked-badge`/`.ai-score-note` and
`.dash-panel`):**
```css
#btnRealExample[hidden]{display:none}
```
plus a 3-line comment explaining the gate. **Verification:** before the fix, a
headless audit of all 12 `[hidden]` elements on load showed `btnRealExample` as the
ONLY one with display != none (all others `none`); after the fix it is `display:none`,
0×0 rect, `offsetParent` null, and all 11 other `[hidden]` elements are unchanged.
Screenshots `btn-check-1440.png` (post-fix) and the retaken `post-checks-390.png` show
the section ending at the "No example audit…" line with no button.

### D-3 — B2 limits box: missing space ran two words together
The spec's exact block has `</b><span>` with no whitespace, and `.cannot span` is
inline, so the page rendered "What this check can't seeYour rankings, traffic…".
**Fix:** one space inserted between `</b>` and `<span>` in that one div (verified in
the 390px re-shot: "What this check can't see Your rankings,"). No other text changed.

## 3. D8 decision record (spec's conditional)

Spec D8: keep the "one in seven listings unclaimed" claim only if InQik/LeadMerlin
verifies; otherwise use the standing line. Web search 2026-12-18 found InQik's own
report ("The State of Unclaimed Google Business Profiles in the US, 2026",
13,859 profiles): **27% unclaimed-or-unverified, 14% confirmed unclaimed** — the
headline figure is not "one in seven", and no LeadMerlin figure for the joint
"(InQik; LeadMerlin)" attribution was found. The claim as written could not be
verified as stated, so the standing line was used:
"One warning: around one in five listings is missing something basic, and an unclaimed
listing cannot be corrected." The "Hour 20 research" sentence was deleted either way,
per the spec.

## 4. Ruling re-check (Ayoub, 2026-12-18 20:37 — 26 is NOT fixed permanently)

Re-checked every applied edit against the ruling:
- **C1 stands** (spec and ruling agree): the static fallback now says "26 checks" —
  the true count right now; the JS overwrites it with the live count on every audit.
- **No "always 26" wording anywhere:** grep for `always 26|always gets 26|the 26 checks`
  returns 0. The B2 section says "a local business page **usually** gets 26. The exact
  number is printed under your score on every audit." — a current-count statement with
  the honest-count footnote, not a permanent claim.
- **Counts stay computed, never hard-coded:** the per-area count lines are computed live
  from the `checks` array (F22); the honesty line prints `checks.length` live; the
  B2 section lists the checks as they exist today with the current 53/14/18/15 shares.
- **No spec edit conflicted with the ruling**, so no spec wording was changed for it.
  **No deviation needed.**
- Plans 2, 4, 6 were **not** started — this build is the cleanup + credibility spec only.

## 5. Verification (headless Chromium via CDP, stubbed Microlink — Match #7 pattern)

Probes in `cleanup-verify/`: `probe1.js` (load + synthetic audit + copy + overflow),
`probe2.js` (sitemap-fail row), `probe3.js` (correct element screenshots).
Synthetic page: "Austin Cake Co" (title 47 chars, meta ~140 chars, 717 words, schema
Bakery/Austin, H1+H2s, phone + hours); robots.txt blocks OAI-SearchBot only; sitemap
aborted (probe1) or answered 404 direct (probe2, with CORS header — first attempt
failed on CORS and fell back to "unreadable"; second attempt succeeded).

### Load (post-change)
- Score "–", results section not shown, **exactly one visible `#siteUrl`**, `localStorage`
  empty (no history point written on load), no page JS errors.
- `#checks` renders: 13+6+5+5 = 29 list items, 53/14/18/15 line, 7-fixes line,
  readiness formula line, limits box, "No example audit on this page yet" line.
- Honesty fallback: "26 checks".
- `#btnRealExample`: `hidden`, computed `display:none` (after D-2), 0×0 rect.
- `scrollWidth`: **1440 at 1440px, 390 at 390px — 0px overflow at both.**
- Errors on load: only Google Fonts `ERR_TUNNEL_CONNECTION_FAILED` (sandbox blocks
  external requests; excepted per the brief). No `pageerror`.

### Synthetic live audit (same stub inputs run against pre-change for baseline)
- Score **80, Grade B** — identical pre/post. Honesty line: "25 checks" (live count;
  this page gets 25, not 26 — count varies by page, as audit §4a says).
- Global pills: "2 to fix · 7 to improve · 15 already good · 1 not checked" (probe1;
  probe2 with sitemap-fail: "3 to fix · 7 to improve · 15 already good").
- Per-area count lines (probe1, recomputed by hand from the global pills + detailed
  rows — sums cross-check):
  - EASY "2 of 4 passed · 1 to fix · 1 to improve" (49%, D)
  - TRUST "1 of 5 passed · 4 to improve" (57%, C)
  - BIZ "4 of 5 passed · 1 to improve" (85%, A)
  - READ "8 of 11 passed · 1 to fix · 1 to improve · 1 not checked" (95%, A)
  - Sums: passed 2+1+4+8 = 15 ✓; to fix 1+0+0+1 = 2 ✓; to improve 1+4+1+1 = 7 ✓;
    not checked 1 ✓; totals 4+5+5+11 = 25 ✓. Zero parts omitted, as spec'd.
- "Your 7 fixes" heading, **7 fix cards in `#fixList`**, no `#lockedSec` in the DOM.
  Points line: "Together, your 7 fixes are worth about +15 points — done fully, they
  would take your score from 80 to about 95." Score-after: "80 → about 95 once your
  fixes are done."
- "Real-visitor speed — not measured" box now shows on a live audit (F14).
- Fix lines (probe2, sitemap 404): sitemap fail row renders
  "Fix: Ask your builder for your sitemap address (usually yourwebsite.com/sitemap.xml),
  then send it to Google Search Console (free)." AI-crawler fail row renders
  "Fix: Check your robots.txt file — the fix card above shows the exact lines to copy."
  `notchecked` rows render no Fix line (probe1: sitemap notchecked row had `fix: null`).
- "See a real audit" button: hidden after the audit too; no invented example numbers
  anywhere (grep §6).

### Match #7 re-verification (readiness card)
- Renders: 90/100 gauge, word "Excellent", formula verbatim
  ("Words AI can quote 30 + The door is open 25 + Headings say the topic 15 +
  Business details labelled 15 + Title & description 15 = 100"), five categories
  (30/30, 15/25, 15/15, 15/15, 15/15), three rings (ChatGPT search blocked ✕,
  Claude ✓, Perplexity ✓), "2 of 3 search engines can read this page", honest-limit
  lines (llms.txt not checked; "doesn't mean an assistant will quote you").
- **Identical to the pre-change baseline** (90, Excellent, 2 of 3, 3 rings).

### Match #2 re-verification (JSON-LD card)
- Card renders "Copy and paste this · 367 characters" with the block and Copy button.
- Copy click: clipboard text **byte-equal** to the block (SHA-256
  `090936cfa2b8c19d21497ff1d208e220c41cf4eef17cf286cd83dd4b49cf112f`),
  button flips to "Copied", back to "Copy" after ~2s.
- **Byte-identical to the pre-change baseline** (same 367 chars, same SHA).
  Note: 367, not 343 — 343 was the former sample's block; this synthetic page's block
  is 367 chars in both builds.

### Zero-hit greps (post-change mirror)
`Sunrise` 0 · `sunrisebakery` 0 · `bikery` 0 · `SAMPLE_URL` 0 · `runSample` 0 ·
`btnSample` 0 · `27 checks` 0 · `2 free fixes` 0 · `two free fixes` 0 ·
`Fix the 2 things` 0 · `2 things below` 0 · `Legend` 0 · `lockedSec` 0 ·
`renderLocked` 0 · `lockedList`/`lockedHeading`/`lockedCount`/`coverageLine` 0 ·
`SEOmator` 0 · `Hour 20` 0 · `60 to about 74` 0 · `+6 and +8` 0 ·
`See the example` 0. `isSample` remains in exactly **one** place, the allowed
`analyze()` signature parameter (line 3416), always false (only call site passes
`false`). `analyze(` is called only from the form-submit handler — nothing runs on load.

### $49 card
Order-card block extracted from pre-change snapshot and post-change mirror:
**byte-identical** (1,960 chars each; `diff` empty).

### Screenshots (all in `cleanup-verify/`)
- `post-checks-1440.png` — #checks section, 1440px (retaken post D-2/D-3).
- `post-checks-390.png` — #checks section, 390px (retaken post D-2/D-3).
- `post-readiness-1440.png` — `#geoCard` element shot (90 Excellent, 5 categories, 3 rings).
- `post-jsonld-1440.png` — JSON-LD copy-box element shot (367 chars).
- `post-cats-1440.png` — `#catScores` with the four per-area count lines.
- `btn-check-1440.png` — #checks section right after the D-2 fix (button gone).
- `pre-readiness-1440.png`, `pre-jsonld-1440.png` — pre-change baseline shots.
- Note: the first readiness/JSON-LD shots from probe1 framed the wrong viewport area
  (scroll helper bug); probe3 retook them as true element screenshots — the files above
  are the probe3 versions. The sticky nav overlaps the top edge of element shots; that
  is a screenshot artefact, not a page defect.

## 6. UNDETERMINED (plainly stated)

- **Live audit on a real site stays UNDETERMINED in the sandbox.** All audit
  verification used a stubbed Microlink synthetic page; external requests are blocked,
  so no real site's audit (door-checked robots, real sitemap, real score) could be run.
  The "See a real audit" gate therefore stays closed (`REAL_EXAMPLE_URL=""`) until
  Ayoub names a real public site and a live run is captured on a real browser/phone.
- **$49 report file download** was not captured (pre-existing gap, needs a real tap;
  not part of this build).
- The first probe1 run was aborted mid-audit by the runtime when the 20:37 ruling
  handoff arrived; it was re-run in full afterwards — all results above are from the
  completed runs.

## 7. Files delivered

- `cleanup-pre-change/index.html` — pre-change snapshot (SHA `413483bf…`).
- `cleanup-diff.patch` — unified diff, pre → post (624 lines).
- `cleanup-build-log.md` — this file.
- `cleanup-verify/probe1.js`, `probe2.js`, `probe3.js` — verification probes.
- `cleanup-verify/post-results.json`, `pre-results.json`,
  `probe2-sitemap-results.json` — probe readings.
- `cleanup-verify/*.png` — screenshots listed in §5.
