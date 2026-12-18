# Hour 66 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 66 (second hour of the Hours 65–68 block). **Date:** Friday 2026-12-18.
**Topic:** The upgrade path — what the $49 file adds over the free report, and where the page says so (Researcher: `hour-66-how-they-sell-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new static paragraph in `#orderCard`, reusing the existing `.order-once` class (no new CSS, no new JS, no new id), placed directly after Hour 62's queued "No cheaper step" paragraph and before "Yours to keep" (fallback: directly after the "$49 once" paragraph if Hour 62 has not landed). No score/points/price/input/filename change; no new fetch, link, email or signup. The shared filename, the refund rule and the support contact are explicitly NOT this change — each is a later hour's own change (Researcher open questions 3, 4 and 5).

## 0. Judgement calls the Builder made — read this first

Four calls, each one-word-overridable by the Coordinator:

1. **Placement is BEFORE "Yours to keep", not after it.** The Researcher specifies the paragraph directly after Hour 62's queued "No cheaper step" paragraph and before "Yours to keep". The verification inspection's recommended_modification instead suggests inserting it *after* the "Yours to keep" paragraph (line 1526) — that is the inspector's inference from the queue state, not a stated wording in the evidence, and it contradicts the Researcher's placement. This spec follows the Researcher: the comparison line sits with the price paragraphs, above the bullets, where the buyer is deciding — not below "Yours to keep", which would read as an afterthought. The apply-hour Builder must NOT follow the inspector's placement.
2. **The Researcher's Anchor 4 citation is corrected.** The Researcher cites the $49 file extras as the slash-joined literal "SUGGESTED TITLE / DESCRIPTION / HEADING" at mirror line 5050. That literal does NOT exist verbatim anywhere in the file (inspection finding (k)). The $49 builder holds the three separate labels on line 5051: `"SUGGESTED TITLE: "+sugTitle,"SUGGESTED DESCRIPTION: "+sugMeta,"SUGGESTED HEADING: "+sugH1,"","7-DAY PLAN:"`. Likewise "YOUR SCORE OVER TIME" is at line 5030 (the `histLines` array) and "FULL CHECKS" at line 5049 — not the Researcher's 5029/5048. Every item in the new line is still verified in code; only the citation was wrong. Anchor on the verbatim labels below (§1/§3), never on the Researcher's line numbers.
3. **The queue ahead of this change has shortened by one this hour.** The Researcher wrote the queue as Hour 61 → 62 → 63 → 64 → 65 → this change. Hour 61's sample-label line LANDED in Hour 66's Job 1 build (`7f308463`, 2026-12-18T12:57:39Z — "made-up example" now 2 hits, lines 5024/5059). The queue ahead is now Hour 62 → Hour 63 → Hour 64 → Hour 65 → this change. Hour 61 is no longer queued.
4. **The line is a page line, never a report line.** It describes the difference between the two downloadable files in words; it is NOT added to either file. The free file's "RE-CHECK AFTER FIXING:" line, the $49 file's sections and both filenames are untouched.

One further note: this spec's grounding rests on a read-only inspection of the post-Job-1 build (`284ea15d-cc5b-4db7-ab83-eff3811efa6d`, build 2026-12-18T12:57:39Z, SHA `72f47bd8…`, build id `7f308463-fcff-409c-a5c0-6b9f543a0cf6`) — no live-browser run was performed for the downloads (see §1). The Checker verifies the rendered paragraph live in the apply hour. **Line numbers in this spec are from that post-Job-1 build; Hours 62–65 landing ahead of this change will shift line numbers below the card — the apply-hour Builder re-grounds every line number and anchors on the verbatim paragraph text, never on the numbers below.** Hours 62–65 land in the card itself (Hour 62) or elsewhere, so the card's own anchors may shift by +1 if Hour 62 lands first.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `284ea15d-cc5b-4db7-ab83-eff3811efa6d` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id or its verdict — all anchors below were re-grounded by this inspection.
- **Live build in the bundle:** built **2026-12-18T12:57:39.240337357+00:00** (`.space-build/manifest.json`) / **2026-12-18T12:57:40Z** (`.space-build-cvm/manifest.json`, same `source_standard_sha256`), content SHA-256 **`72f47bd8984d6b371fbb62b06b8e2243d9c63c7fe83bca73f99091ddc23707cd`**, current build id **`7f308463-fcff-409c-a5c0-6b9f543a0cf6`**. This is the build Hour 66's Job 1 produced (Hour 61 sample-label line applied) — verified, not assumed. The canonical `.space-build/index.html` is 5,725 lines.
- **No build-id field exists in either manifest** — only `built_at` and `content_sha256`. The build id above comes from the inspection snapshot's `current_build_id`, not from a manifest field. Cite timestamp + SHA + build id; do not invent a manifest build-id field.
- **Version label gap (recorded honestly, same as Hours 44–46, 51, 55, 56 and 61):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89. Do not cite any other v-number until a version marker exists in the build.
- **`#orderCard` block, verbatim from the inspection (canonical lines 1521–1538):**
  - 1521: `<div class="order-card" id="orderCard">`
  - 1522: `<h3>Get the full report — $49</h3>`
  - 1523: `<p class="sub">Fix-It Report (test price)</p>`
  - 1524: `<p class="order-price-line">For one website — your top fixes, written so you can do them this week.</p>`
  - 1525: `<p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>`
  - 1526: `<p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>`
  - 1527: `<p class="you-get">You get:</p>`
  - 1529 (id `orderIssuesBullet`): `Your score over time — every check you've run, dated, in one file. It's the proof the fixes worked.`
  - 1530: `All 7 fixes with the copy-paste steps, in the same file`
  - 1531: `Every check, pass or fail, plus the suggested title, description and heading`
  - 1532: `Your 7-day plan, one small task a day, in the same file`
  - 1534 (reassure): `No signup. No email. No password. No payment now — this demo just unlocks your report.`
  - 1535 (button): `Get the full report — $49`
  - 1536 (hidden fineprint, id `orderNote`): `Your report is downloading — it's a .txt file called seo-quick-check-audit.txt. If nothing appears, tap the button again.`
  - 1537 (fineprint): `Test price. Demo only — no payment is taken.`
  - 1538: closing `</div>` (the Researcher's 1521–1537 range stops at the fineprint; the card closes one line later).
  - **Correction to the Researcher:** the Researcher cited the card as lines 1521–1537 — the card is 1521–1538 including the closing div. The anchor paragraphs (1525/1526) match the Researcher's numbers exactly; Job 1 touched only lines 5024+, so the card did not move.
- **`.order-once` CSS rule exists** (inspection (k)): `.order-once{background:var(--accent-soft);border-radius:12px;padding:12px 14px;font-weight:600;margin-bottom:14px}` — a new paragraph reusing that class needs no new CSS. Both neighbours (1525, 1526) already use it.
- **Hand-off text, verbatim:** static HTML line 1454 (`<p id="handOffText">Download your free report and send it to whoever looks after your website — or keep it for yourself. It has your score and all 7 fixes with the exact steps. No signup, no email wall: the download is yours straight away.</p>`) and the JS setter at line 4897 in `updateHandOff()` (same text, with `issues.length` interpolated). The new line's first sentence restates this in the card's own words; the hand-off text itself is NOT reworded.
- **Bridge sentence, verbatim:** line 1519: `Everything above is free and stays free — the $49 Fix-It Report is the same score, 7 fixes and 7-day plan in one file to keep.` NOT reworded.
- **The four $49-only file sections, re-grounded (§0 item 2):** `YOUR SCORE OVER TIME` — line 5030 (`histLines` array); `FULL CHECKS` — line 5049; `SUGGESTED TITLE:` / `SUGGESTED DESCRIPTION:` / `SUGGESTED HEADING:` — line 5051 (three separate labels, not one slash-joined literal); `7-DAY PLAN:` — line 5051. The free file builder's sections are HOW YOUR SCORE IS WORKED OUT, WHAT THIS SCORE MEANS, YOUR n FIXES, RE-CHECK AFTER FIXING, "Want these fixes done for you instead of doing them yourself?", and the Note — it contains none of the four $49-only strings. Every item in the new line is verified in code, not asserted from the bullets.
- **Sample state (latest harness audit 2026-12-18T12:57:40Z):** Sunrise Bakery, 60/100, Grade C; 26 checks, 4 to fix / 10 to improve / 12 already good; area shares 53 + 14 + 18 + 15 = 100. The paragraph is static page copy, so it renders on the sample audit exactly as on a live audit — the sample proves this change.
- **No live-browser run was performed for the downloads in this spec's grounding.** The report files were verified by code reading of the builders, not by a captured download (same standing limitation as the Hour 61 spec §7 item 9). The Checker verifies the paragraph on the rendered sample in the apply hour (§6).

## 2. The change — exact old text / new text (verbatim)

The change touches exactly one place: one new paragraph in `#orderCard`. Nothing else.

### 2a. The paragraph text (verbatim — copy exactly)

```
Your free report above already has your score and all 7 fixes. This one adds your score over time, every check, the suggested title, description and heading, and the 7-day plan.
```

### 2b. Placement — Variant A (Hour 62's line HAS landed)

**Old text** (the two adjacent paragraphs, verbatim — apply-hour Builder re-grounds the line numbers):

```html
<p class="order-once">No cheaper step to buy first — $49 once is the only paid step on this page.</p>
<p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
```

**New text** — the new paragraph goes between them:

```html
<p class="order-once">No cheaper step to buy first — $49 once is the only paid step on this page.</p>
<p class="order-once">Your free report above already has your score and all 7 fixes. This one adds your score over time, every check, the suggested title, description and heading, and the 7-day plan.</p>
<p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
```

Final order in the card: "$49 once" → "No cheaper step" → **this line** → "Yours to keep" → "You get:" → bullets.

### 2c. Placement — Variant B (Hour 62's line has NOT landed — queue slip)

**Old text** (verbatim):

```html
<p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>
<p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
```

**New text** — the new paragraph goes between them, and the slip is noted in the build log:

```html
<p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>
<p class="order-once">Your free report above already has your score and all 7 fixes. This one adds your score over time, every check, the suggested title, description and heading, and the 7-day plan.</p>
<p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
```

The apply-hour Builder MUST re-ground first: if Hour 62's line has landed, use Variant A; if it has not, use Variant B and note the slip. Anchor on the verbatim paragraph texts, not on line numbers — Hour 62 landing first shifts the card by +1 line. Do NOT wait for Hour 62 on the basis of this spec alone — the fallback is the Researcher's own instruction (Researcher §2); whether the fallback is acceptable or the line should wait for Hour 62 explicitly is Researcher open question 2, a Coordinator call (§7 item 1).

**Why this exact form:**
- Same pattern as the two paragraphs beside it: a static `<p class="order-once">`, same amber dashed style, no new CSS, no new JS, no new id. The paragraph shows on every audit (live and sample) exactly as the rest of the card does.
- The first sentence restates the hand-off text (line 1454) in the card's own words; the second names exactly the four things the $49 file adds that the free file does not — each verified in the builders (§1), not asserted from the bullets.
- It does not claim a ranking, a date, or a visits figure. It does not reword the bridge, the hand-off text, the "You get" bullets, or "Yours to keep" — all stay verbatim.
- It does not move with the score, and it takes no points and adds none. The score MUST still be 60 after it lands.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The card** (§1, lines 1521–1538): heading, sub, price line, two `.order-once` paragraphs, "You get:", four bullets (1530–1532 are plain `<li>`s; 1529 carries id `orderIssuesBullet`), reassure line, button, hidden fineprint, fineprint, closing div. Lines 1528 and 1533 are the list open/close (not quoted verbatim by the inspection — the apply-hour Builder confirms them; they are not insertion anchors).

**The `.order-once` rule** (verbatim from the inspection): `.order-once{background:var(--accent-soft);border-radius:12px;padding:12px 14px;font-weight:600;margin-bottom:14px}`. No second rule needs adding; the new paragraph inherits the amber dashed look from the same class.

**The $49 file builder — the four extras.** `YOUR SCORE OVER TIME` (line 5030, `histLines` array — present even on a first-ever audit, because `recordHistoryPoint` runs before the builder reads history); `FULL CHECKS` (line 5049, every check pass or fail); `SUGGESTED TITLE:` / `SUGGESTED DESCRIPTION:` / `SUGGESTED HEADING:` (line 5051); `7-DAY PLAN:` (line 5051). None of the four is in the free builder (§1).

**The bullet-2 duplication (for the record, not fixed here).** Bullet 2 (line 1530, "All 7 fixes with the copy-paste steps, in the same file") describes something the free file already contains. This paragraph sits above the bullets and does the comparison job; whether bullet 2 itself should be reworded to name only the extras is a later hour's call (Researcher open question 8), not folded in.

**The sample — proves the change.** The paragraph is static page copy; it renders on the sample audit exactly as on a live audit. The Checker verifies it on the sample; a live audit is needed only to confirm nothing score-dependent changes (§6 item 4).

**The score formula — UNCHANGED.** The change adds a static paragraph to one card; it takes no points and adds none. The sample score MUST still be 60.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Score, weights 53/14/18/15, grade bands | Sample 60 maps to Grade C; no weight, threshold or score line is in the edited region. |
| Grade pill and its thresholds | Sample 60 maps to Grade C; grade thresholds unchanged (Hour 51 spec §3, `85/70/55/40`). |
| Verdict sentence and its four bands | Sample verdict unchanged; no verdict line is in the edited region. |
| Report verdicts vt/vx | Unchanged; the paragraph is a page line, not a report line. |
| All honesty lines (Hour 28, 33, 38, 39, 43, 46, 51, 52, 55, 56, 57, 58) | Stack intact per inspection; no page honesty line is added, removed or reworded. |
| "27 checks" placeholder in `#honestyLine` | Static placeholder stays a known pre-existing item; do not bundle a fix. |
| Hour 44 "START HERE" file line, Hour 45 dated-line rework, Hour 50 done-for-you file line | Verbatim in the report builders — do not reword. The dated line's indices were conditionalised in Job 1 of Hour 66 (`isSample?5:4` / `isSample?7:6`); this change does not touch them. |
| The free file's "Want these fixes done for you…" line | Verbatim — do not reword. |
| The closing "Note: this only covers the one page you checked…" line in both files | Verbatim — do not reword. |
| Both filenames (`seo-quick-check-audit.txt`) | Unchanged; the rename is a later hour (Researcher OQ3). |
| Both download buttons and their wording | Untouched; no button text changes. |
| The handoff text (line 1454 / JS 4897) | Verbatim (§1); the new line restates it, does not reword it. |
| The bridge sentence (line 1519) | Verbatim (§1); the new line sits inside the card, below the price line — never merged into the bridge. |
| The $49 card heading, sub, price line, "$49 once", "Yours to keep", "You get" bullets, reassure line, button and fineprint | All verbatim (§1); only the one paragraph is added between "$49 once"/"No cheaper step" and "Yours to keep". |
| The 7-day plan, the Hour 25 date line, the Hour 23 badge/card, the score verdict lines | No code path shared with the card paragraph. |
| Learn 27, Reviews form, dashboard and its three builds, history storage key and guard logic | No code path shared with the card paragraph. |
| Build 2 AI block, Build 3 keywords block, the drafter and its thin message, the topic chip text, `detectTopic` and its fallback order, all strips | Untouched. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised, no competitor named | The paragraph names no rival and promises nothing about Google. It does not link to Serpstat, Ryte or Wincher. |
| No page honesty line | The paragraph is a card line, not a score-block line; the stack is untouched. |
| The HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence | Stay HELD; NOT applied. |
| Hour 61 sample-label line (LANDED this hour), Hours 62–65 (queued ahead) | Do not touch. See §5 for their states as found by this inspection. |

## 5. Queue interaction — PLACEMENT DEPENDENCY, not just discipline

**Verdict: this change CAN apply independently of Hours 63–65, but its placement depends on Hour 62.** It touches one paragraph in `#orderCard`; Hour 62's line lands in the same card, directly after the same anchor paragraph ("$49 once", line 1525). The order is fixed by the queue (Hour 62 first, then this line — Variants A/B in §2). Hours 63 (social-row reword, check rows), 64 (80+ verdict reword, verdict + band strip) and 65 (coverage line) touch different surfaces and do not share this insertion point. Each queued item's state was checked against the live build (inspection `284ea15d`, build 2026-12-18T12:57:39Z, SHA `72f47bd8…`, 5,725 lines):

- **Hour 58 clock sentence — HAS LANDED.** 1 hit, line 1461 (re-check prompt paragraph).
- **Hour 59 stale-preview line — HAS LANDED.** 1 hit, line 1490 (Google-preview note).
- **Hour 60 mobile-row reword — HAS LANDED.** 1 hit, line 3310 (Mobile setup pass detail).
- **Hour 61 sample-label line — HAS LANDED (this hour, Job 1).** "made-up example" 2 hits, lines 5024 ($49 builder) and 5059 (free builder). Corrects the Researcher's queue table, which listed it as queued.
- **Hour 62 "no cheaper step" line — NOT LANDED.** "No cheaper step to buy first" 0 hits. Ahead of this change in the queue; placement dependency (§2).
- **Hour 63 social-row reword — NOT LANDED.** "Your page has a sharing title" 0 hits. The current pass detail is instead "When someone shares your page, it shows a proper title and image." — the old sentence the Hour 63 reword replaces.
- **Hour 64 80+ verdict reword — NOT LANDED.** "its basics are clear and easy for Google to read" 0 hits.
- **Hour 65 coverage line — NOT LANDED.** "31 of the 40" 0 hits.
- **This change — NOT LANDED.** "This one adds your score over time" 0 hits.

Correct queue after this hour: Hour 62 "no cheaper step" → Hour 63 social-row reword → Hour 64 80+ verdict reword → Hour 65 coverage line → this change. The Researcher's claim that "Hours 58/59/60 landed and 61–65 are queued" was correct at research time; Hour 61 has since landed (Job 1 of this hour) and the queue above is the corrected state. No other queue correction.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly one new `<p class="order-once">` paragraph in `#orderCard` (Variant A after "No cheaper step", or Variant B after "$49 once" if Hour 62 slipped — the Builder states which variant and why). Nothing else in the file changed — no CSS added, no existing line reworded, no weight or score formula touched, no filename changed, no report-builder line changed.
2. **Paragraph present, verbatim, in `#orderCard`** directly after the "No cheaper step" paragraph (Variant A) or after "$49 once" (Variant B) — either way, directly before "Yours to keep" — on the sample audit (Sunrise Bakery 60/100, Grade C — static copy, so the sample DOES prove it).
3. **Neighbours verbatim and unchanged:** "$49 once" paragraph, "No cheaper step" paragraph (if landed), "Yours to keep" paragraph, "You get" bullets (all four), reassure line, button and both fineprint lines — all word-for-word as in §1.
4. **Paragraph uses the existing `.order-once` class**, no new element type/CSS/JS/id; same amber dashed style as its neighbours.
5. **Sample intact** (60/100, Grade C, 26 checks 4/10/12, +6/+8, $49 once) — the score MUST still be 60, since this change takes no points and adds none; **score weights unchanged** (53/14/18/15).
6. **390px:** paragraph wraps, 0px overflow, no clipped text.
7. **No new input, no email/account/signup wording, no link, no promise, no date, no price change anywhere in the new line; $49 card wording otherwise verbatim and unchanged.**
8. **Both report files byte-identical** (the line is a page line, not a report line — the free file's "RE-CHECK AFTER FIXING:" line is NOT reworded here; the Hour 61 label splices at 5024/5059 and the conditional indices `isSample?5:4` / `isSample?7:6` are untouched).
9. **Filenames unchanged** (`seo-quick-check-audit.txt` for both — the rename is a later hour, Researcher OQ3).
10. **Queue state:** Hours 58/59/60/61 lines intact as landed (§5); Hours 62–65 in the states recorded in §5 — this build must not introduce, remove or reword any of them. `noChangeLine` intact (landed).
11. **Builder re-verified the anchors against the live artifact first** (anchor on the verbatim `#orderCard` paragraph texts and the "You get" bullets, not on line numbers — Hours 62–65 landing ahead of this change will shift line numbers) and re-ran the §5 absence/presence checks by grep, since this spec's grounding used captured source, not a live-browser run.

## 7. Open items / things that did not ground cleanly

1. **Placement vs Hour 62's line (Researcher open question 2).** Both changes land in `#orderCard` after the same anchor paragraph (line 1525). The order is fixed by the queue (Hour 62 first, then this line), and this spec gives the fallback (Variant B) if Hour 62 slips — but the Researcher asks whether the fallback is acceptable or this line should wait for Hour 62 explicitly. Coordinator call, not this spec's defect.
2. **Shared filename (Researcher open question 3, still open).** Both downloads are `seo-quick-check-audit.txt`, so the owner cannot keep both files and compare them — the very comparison this line describes in words. The line tells them the difference; the filename still hides it. A later hour's rename fix, not folded in here.
3. **Refund rule (Researcher open question 4, still open).** Wincher states a 7-day refund on the first purchase on its pricing page. Our $49 card states no refund rule — open since the Hours 45–48 block update. This line does not add one; it needs Ayoub's decision.
4. **Support contact (Researcher open question 5, still open).** Same as (3) — the card has no "who do I ask" line. Not this change; needs Ayoub's decision.
5. **Bullet 2 duplication (Researcher open question 8).** The $49 card's "All 7 fixes with the copy-paste steps" bullet describes something the free file already contains. This hour's comparison line sits above the bullets and does the job; whether bullet 2 itself should be reworded to name only the extras is a later hour's call, not folded in.
6. **Serpstat freemium dispute (Researcher open question 6).** Sources disagree on whether a permanent free plan exists (reviews say yes, 10 searches/day; the pricing page, per two December reviews, shows only a 7-day card-verified trial). Quoted here as contested, not resolved — do not quote either side as fact to Ayoub.
7. **Ryte prices (Researcher open question 7).** Older reviews quote $120/month Basic / $300/month Business; the current page is quote-only Enterprise/Partner. No Ryte price figure is quoted in this file — the finding is the absence of a price, not a number.
8. **Inspector placement suggestion NOT adopted (see §0 item 1).** The verification inspection's recommended_modification suggests inserting this paragraph *after* "Yours to keep" (line 1526). That contradicts the Researcher's placement (before "Yours to keep") and is the inspector's inference, not a stated wording in the evidence. This spec follows the Researcher. The apply-hour Builder must not follow the inspector's placement; the Checker verifies placement per §6 item 2.
9. **Researcher Anchor 4 line numbers corrected (see §0 item 2).** The slash-joined "SUGGESTED TITLE / DESCRIPTION / HEADING" literal does not exist; the three labels sit separately on line 5051, "YOUR SCORE OVER TIME" is line 5030 and "FULL CHECKS" line 5049 (Researcher: 5029/5048/5050). The claim itself — the $49 file adds exactly those four things — is verified in code; only the citation was wrong.
10. **No live-browser render or download was performed in this spec's grounding.** The paragraph proof rests on the rendered sample in the apply hour (§6 item 2). A live audit is needed only to confirm nothing score-dependent changes.
11. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T12:57:39Z + SHA-256 `72f47bd8…` + build id `7f308463-fcff-409c-a5c0-6b9f543a0cf6`, not by a v-number. The board calls the public link v89; the apply-hour Builder should re-ground against the then-live build (which will be the post-Hours-62–65 build, not this one).
12. **Public link state not verified.** The inspection did not re-verify the public-link (muse.ai) served version, and no live-browser run was available to the inspection subagent. The public link is a separate share step; do not claim it shows this build until it is re-shared and checked.

## 8. Sources

- Researcher: `hidden_files/hour-66-how-they-sell-research.md` (one concrete change, queued after Hour 65's coverage line; open questions 1–8 carried in §0/§7 — with the §7 item 9 citation correction, the §5 queue correction that Hour 61 has landed, and the §0 item 1 placement ruling against the inspector's suggestion).
- Board: `hidden_files/team-board.md` (Hour 66 entry; queue: Hour 61 sample-label → Hour 62 "no cheaper step" → Hour 63 social-row reword → Hour 64 80+ verdict reword → Hour 65 coverage line → this change; Hour 61 landed in Job 1 of this hour).
- Live ground: inspection `284ea15d-cc5b-4db7-ab83-eff3811efa6d` (build 2026-12-18T12:57:39Z, SHA `72f47bd8…`, build id `7f308463-fcff-409c-a5c0-6b9f543a0cf6`).
- Job 1 build log: `hidden_files/hour-66-build-log.md` (Hour 61 sample-label apply; conditional splice indices `isSample?5:4` / `isSample?7:6`; pre-change snapshot `hidden_files/hour-66-pre-change/`).
- Prior art: Hour 62 spec (`hour-62-build-spec.md`) — style model, and its "No cheaper step" paragraph is this change's placement neighbour (§2); Hour 61 spec (`hour-61-build-spec.md`) — the conditional-splice precedent and the report-file change pattern this spec's §6 item 8 protects.
