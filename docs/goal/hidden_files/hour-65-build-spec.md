# Hour 65 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 65 (first hour of the Hours 65–68 block). **Date:** Friday 2026-12-18.
**Topic:** "Do all 7 fixes add up to 100?" — the points the fix cards never show (Researcher: `hour-65-competitors-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new conditional paragraph directly after `#lockedCount` ("Fix 3 to 7 of the top 7"), shown only when the 7 fix cards leave winnable points behind. Numbers computed live from the audit, never hard-coded. No score, weight, label, tier or card change; no new CSS/JS input/link/signup. Queued after Hour 64's 80+ verdict reword.

## 0. Judgement calls the Builder made — read this first

Three corrections and three calls. The corrections matter because the Researcher's file contains a queue error that, if believed, would misdirect the next apply hour.

1. **CORRECTION — the Researcher's "Hour 60 already landed" claim is wrong in its premise.** The Researcher re-synced its mirror at 11:43:31Z, found the new mobile-row text at line 3310, and concluded Hour 60's reword "already landed in the source" before Hour 65, that the Hour 64 checkers were wrong, and that the pre-11:43 renders were "stale/cached". None of that is so. Hour 60's reword landed **during Hour 65, in Job 1 of this very hour**: the Hour 65 Builder applied it by `artifact.edit` (edit builder handoff 11:44, new build `e8b5d9b3-9350-43ac-88d2-7b8e1874d9cb`, built 2026-12-18T11:43:40Z, SHA `d40abf4c…`), after capturing a pre-change snapshot that still had the OLD sentence (466,510 bytes, SHA `84f08623…`, old sentence 1 hit at line 3310). The Researcher simply re-synced its mirror after that edit and mistook the fresh build for the post-Hour-64 build. Consequences: (a) the Hour 64 checkers were CORRECT at the time — the 10:50 audit showed the old sentence because the old sentence was in the source then; their PASSes stand unchallenged; (b) the pre-11:43 renders were NOT stale — each was fresh for its build; (c) the Researcher's "source grep is authoritative" lesson is right but its application here is backwards — the source it grepped was already post-edit. The queue head is unchanged: **Hour 61 sample-label → Hour 62 "no cheaper step" → Hour 63 social-row reword → Hour 64 80+ verdict reword → this change.** Hour 60 is out of the queue because it landed in Hour 65 Job 1, not before.
2. **CORRECTION — the Researcher's grounding section mislabels its own mirror.** It calls the mirror "the post-Hour-64 build `aba89c75`, built 2026-12-18T10:50:45Z, SHA `4ad44989…`" — but its byte count (466,632) is exactly the post-Hour-65 size: pre-change snapshot 466,510 + 122 bytes (the exact delta of the Hour 60 string swap). The mirror IS the post-Hour-65 build; the build id/timestamp/SHA it cites belong to the previous build. This spec re-grounds against the post-Hour-65 build (§1). One timing oddity, recorded honestly: the Researcher's re-sync timestamp (11:43:31Z) predates the new build's manifest timestamp (11:43:40Z) by 9 seconds, yet the synced mirror contains the new text — the mirror evidently syncs the written source before the build manifest is stamped. Not a defect; the byte count proves which source it is.
3. **Line-count discrepancy, flagged not resolved.** The Researcher's mirror is 5,722 lines; the Builder's verification inspection (`57158131`, §1) reports reviewing "the whole 5,723-line file". The edit changed one string inside one line, so the line count should not have moved. Most likely a trailing-newline counting difference in the inspection, but the apply-hour Checker must byte-diff pre-change snapshot vs new mirror and confirm exactly what differs (expected: one line, +122 bytes) rather than assume.
4. **Report-file impact is NOT decided here — the Researcher's claim needs a source check first.** The Researcher writes that the free file "lists 'YOUR 7 FIXES, IN IMPACT ORDER:' (no 'top') and then every check row". That sits uneasily with the Hour 60 spec (§3), which records the free file as listing fix rows only (`freeIssues`/`lockedIssues`). If the free file's fix list is capped at the same 7 themes, it misleads the same way the page does and the coverage question applies to it too; if it lists every issue theme, it does not. The apply-hour Builder MUST verify in source whether the free file's fix list is capped at 7, and state the answer in the apply log. The $49 file already signals the cap ("THE TOP 7 ISSUES, IN IMPACT ORDER:", line 5023) and then lists every check row in FULL CHECKS, so no $49-file line is proposed. **The page line is the change; a file line is a separate decision, not smuggled in** (Hour 63's lesson).
5. **GBP nuance — keep the Researcher's wording.** On the sample the "rest" (9 points) includes ~3 points the map-listing row can never win (it wins clicks, not points). The line as worded says where the rest is, not that it is winnable ("the rest is in the detailed checks below"), and the tier note already explains the GBP row wins no points. The apply-hour Builder confirms the final wording cannot be read as "do the detailed checks and reach 100" (§6 item 10). The Coordinator may overrule with the explicit clause ("the map listing wins clicks, not points") — a one-line change to §2.
6. **The 7-day plan is NOT bundled.** The four orphan rows have no plan day because the plan maps to the 7 fix cards. That is a later hour's own change (Researcher open question 5), not folded into this line.

## 1. Grounded against the live artifact (read-only)

- **Post-Hour-65 build (Job 1 of this hour, verified):** build id **`e8b5d9b3-9350-43ac-88d2-7b8e1874d9cb`**, built **2026-12-18T11:43:40Z**, content SHA-256 **`d40abf4c260959a4589fada50a5cf307d3b9bbe4691b06b893c458c2a366a566`**. Verified by the Builder's own fresh inspection `57158131-8566-4779-a14f-bb3fb37195ad` (repair_authorized: false): all 7 requested checks PASS — sample intact (Sunrise Bakery, 60/100, Grade C, 4/10/12, 53+14+18+15=100), new mobile sentence verbatim in source and rendered output, old sentence gone (it was present in the 10:50 audit in the same row), fail branch unchanged in source, 0px overflow at 390px, exactly one visible `#siteUrl`, $49 card word-for-word identical to the 10:50 audit. Public link NOT re-shared (still serves v89).
- **Pre-change snapshot (Hour 65 Job 1):** `hidden_files/hour-65-pre-change/index.html`, SHA-256 `84f086236628edc1f340892ddc70bc8175aa948d0aefd9fcd5020b9a75ca9f29`, 466,510 bytes, 5,722 lines. The mirror SHA differs from the build-system content SHA (`4ad44989…` for the Hour 64 build) — the same manifest-vs-mirror pattern recorded in Hour 62; not a defect.
- **Mirror agreement for this spec:** the Researcher's mirror (466,632 bytes, 5,722 lines) is the post-Hour-65 source: 466,510 + 122 = 466,632, the exact byte delta of the Hour 60 string swap. All anchors below (§2–§3) are **Researcher-grounded** against that mirror, plus the Builder's inspection of the rendered 11:43 audit. **The apply-hour Builder must re-ground line numbers against the then-live build and must not apply by line number alone** — Hours 61–64 landing ahead of this change will shift lines further. Anchor on the element ids and verbatim texts.
- **Version label gap (recorded honestly, same as Hours 44–46, 51, 55, 60):** no v-number string exists in the build evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89. Do not cite any other v-number until a version marker exists in the build.
- **Arithmetic re-verified by the Builder (from the Researcher's figures, recomputable from code):** fix cards 6+8+6+7+2+2 = **31**; orphans canonical ~1 + social ~1 + images ~2 + links ~2 = **6**; GBP ~3 (by design, unwinnable); 31+6+3 = **40** = 100−60. Tier cross-check: 19.11+14.36+3.85 = 37.32, +3.15 GBP = 40.47 ≈ 40 (rounding). Score: pass weights 66 + 0.45×warn weights 61 = 93.45; 93.45/157×100 = 59.5 → 60. The sample proves this change: 11 issue themes, 7 cards, covered 31, lost 40.

## 2. The change — exact new text (verbatim)

One new conditional paragraph, directly after `#lockedCount`. No existing line is reworded.

### 2a. The anchor — the locked section (Researcher mirror lines 1469–1470)

```html
<h3 id="lockedHeading">Your 7 fixes</h3>
<p class="locked-count" id="lockedCount">Fix 3 to 7 of the top 7</p>
```

The new element goes **directly after** `#lockedCount`. Its text is set in the same render function that sets the count line (Researcher mirror line 3992):

```js
$("lockedCount").textContent="Fix "+(freeIssues.length+1)+" to "+issues.length+" of the top "+(allIssues.length>7?7:issues.length);
```

The Builder adds the sibling element and its show/hide logic in that same render function; the apply-hour Builder re-grounds both lines first.

### 2b. The new line — template (numbers computed live, never hard-coded)

**Template (verbatim — copy exactly, including the em-dash):**

> Doing all 7 fixes wins back about {covered} of the {lost} points this page lost — the rest is in the detailed checks below.

**Rendered on the sample (verbatim):**

> Doing all 7 fixes wins back about 31 of the 40 points this page lost — the rest is in the detailed checks below.

**Computation (live, from the audit — show the computation in the apply log):**

- `covered` = sum of `issues[].points` over the 7 cards, with `null` → 0 (GBP carries `null`, so it contributes 0). Sample: 6+8+6+7+2+2 = 31.
- `lost` = 100 − `score`. Sample: 100 − 60 = 40.
- "7" is the card count. It is safe to write literally because the show condition (below) can only be true when `issues.length` is 7 — orphans exist only when `allIssues.length > 7`, and then the slice is exactly 7.

**Show condition (both parts required):**

1. `(lost − covered) >= 1`, AND
2. at least one orphan theme carries points: `allIssues.slice(7).some(t => (t.points || 0) > 0)`.

So the line stays silent on audits where the 7 cards cover everything, and silent where the only orphan is the map listing (or another null-points theme), which wins clicks, not points. The sample shows it (rest 9 ≥ 1, four point-bearing orphans).

**Element and styling:** a new `<p>` directly after `#lockedCount` (suggested id `coverageLine`), reusing an existing muted/secondary-text class from the page — **no new CSS**. Hidden by default; shown/hidden by the render function alongside the `#lockedCount` text set. The apply-hour Builder names the reused class in the apply log; the Checker verifies no new CSS was added.

**Why this exact form:**
- Same "label first" pattern as Hours 56, 57, 60, 63 and 64: state what the shown list actually covers, in the place the owner reads it, without rebuilding anything. The tiers already account for every point; this line brings that accounting up to the fix list the owner works through.
- It promises nothing: it does not say the rest is winnable, it does not name a rank outcome, it does not add a check, a link, a date or a competitor. "About" matches the cards' own "about how many points" language (fixes intro, line 1447).
- The numbers are computed, so the line is true on every audit it shows on, not just the sample. A live audit with ≤7 themes proves the silent case (code reading suffices if no such audit can run — the Checker records it as outstanding, not as a pass).

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The points data already exists — nothing new is computed from scratch.** Per the Researcher, each issue carries `points` (mirror lines 3724–3731; GBP is `null`), `issues` is the top-7 slice, `allIssues` is the full theme list, `score` is the audit score. The slice is at ~line 3736 (`issues.slice(0,7)`); the comment at lines 3670–3672 says "capped at the top 7 issues — and the copy says 'top 7', never claiming more". The apply-hour Builder confirms these anchors in source before editing.

**The fixes intro — untouched.** Mirror line 1447 (verbatim): "Fixes are in impact order — the ones that make the biggest difference first. Start with No. 1. Each one shows about how many points it wins back if you do it fully, worked out from the same weights above." The new line does not go here (it belongs with the 7-fix list, not the free-fix intro).

**The count line — untouched.** Mirror line 1470 (verbatim): "Fix 3 to 7 of the top 7". The Checker verifies it verbatim and unchanged.

**The tiers — untouched, and the proof the page can already account for every point.** Fix first "4 checks · worth about 19 points", Fix soon "7 checks · worth about 14 points", Nice to have "3 checks · worth about 4 points" — all 14 non-pass rows are there, with their points, and where a row carries no points the tier says so in plain words ("One row here is worth no score points, so it isn't counted in the points above" — twice: the sitemap row in Fix first, the GBP row in Fix soon).

**The $49 file — the one place the cap is already signalled.** It prints "THE TOP 7 ISSUES, IN IMPACT ORDER:" when `allIssues.length>7` (mirror line 5023) and then lists every check row in FULL CHECKS. No $49-file line is proposed (see §0 call 4).

**The free file — VERIFY before deciding.** It lists "YOUR 7 FIXES, IN IMPACT ORDER:" (no "top"). The apply-hour Builder verifies in source whether its fix list is capped at the same 7 themes; see §0 call 4 and §6 item 9.

**The sample — proves the new wording.** 11 issue themes (title, meta, city, short page, GBP, trust, subheadings + canonical, social, images, links), 7 cards, covered 31, lost 40. The Checker verifies the line on the sample audit; a live second audit is needed only for the silent case.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Score, weights 53/14/18/15, grade bands | No points taken or added; sample MUST stay 60/100 Grade C. |
| All 7 fix cards, their copy and points tags (+6/+8/+6/+7/+2/+2, GBP null) | No fix code is touched; the line only totals them. |
| The top-7 slice itself | The cap stays; this change labels its consequence, it does not lift it. |
| `#lockedCount` text ("Fix 3 to 7 of the top 7") | Same element, verbatim, unchanged — the new line is a sibling. |
| Fixes intro (line 1447), 7-day plan, tiers | No line in them is touched. |
| Hour 60 mobile-row reword (landed Hour 65 Job 1) | Present verbatim, exactly once — do not re-add or reword. |
| Hour 61 sample-label, Hour 62 "no cheaper step", Hour 63 social reword, Hour 64 verdict reword | All still queued (0 hits each, §5) — do not touch, do not add. |
| Hour 53 wait, 54 bridge, 55 cross-tool, 56 GBP, 57 aiMention, 58 clock, 59 stale-preview | All landed (1 hit each, §5) — present as found; untouched. |
| $49 card (`#orderCard`), its wording and position | Untouched; no price, link or signup added. |
| Drafter, topic chip, Learn 27, Reviews, dashboard and its three builds, history storage | No code path shared with the new line. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised, no competitor named | The line promises no Google outcome and names no rival. |
| No dated line | No date anywhere in the new line. |
| "27 checks" static placeholder (Hour 28 line) | Pre-existing, flagged by many Checkers, NOT bundled (same call as Hour 55 §0 item 2 / Hour 60 §4). |

## 5. Queue interaction — QUEUED after Hour 64's 80+ verdict reword

**Verdict: this change CAN apply independently of the queued changes ahead of it, but queue discipline still applies — it queues AFTER Hour 64's verdict reword.** It does not depend on Hours 61–64 landing first. Each queued line was checked against the post-Hour-65 build by byte-exact whole-file grep (Researcher's table, corrected per §0 call 1; the Builder's own pre-edit grep for Hours 60/62/63/64 agrees):

- **Hour 53 wait line — HAS LANDED.** 1 hit: "We read the public page's code and check what it shows. Usually a few seconds — slower sites can take up to a minute."
- **Hour 54 bridge sentence — HAS LANDED.** 1 hit: "Everything above is free and stays free".
- **Hour 55 cross-tool line — HAS LANDED.** 1 hit: "Another tool will give you a different number".
- **Hour 56 GBP line — HAS LANDED.** 1 hit: "The Google Business Profile item below is marked as needing work".
- **Hour 57 aiMention line — HAS LANDED.** 1 hit: "This row only says AI assistants can read your page".
- **Hour 58 clock sentence — HAS LANDED.** 1 hit: "That 3–6 month wait starts the day you publish a fix".
- **Hour 59 stale-preview line — HAS LANDED.** 1 hit: "it may still show your old title for a few days or weeks".
- **Hour 60 mobile-row reword — HAS LANDED (in Hour 65 Job 1, this hour).** 1 hit for the new text ("Your page has the viewport setting, so a phone can size it to the screen"), 0 hits for the old text. See §0 call 1 — the Researcher's "already landed before Hour 65" reading is corrected here.
- **Hour 61 sample-label line — NOT landed.** 0 hits for "Sample audit — Sunrise Bakery is a made-up example site".
- **Hour 62 "no cheaper step" line — NOT landed.** 0 hits for "No cheaper step to buy first".
- **Hour 63 social-row reword — NOT landed.** 0 hits for "Your page has a sharing title"; old sentence still present (1 hit: "When someone shares your page, it shows a proper title and image.").
- **Hour 64 80+ verdict reword — NOT landed.** 0 hits for "its basics are clear and easy for Google to read"; old verdict still present (3 hits — verdict sentence, band strip, and Learn lesson 14's CTA copy, per the Hour 64 log; the lesson-14 occurrence is NOT part of the Hour 64 change).
- **None of the still-queued lines shares this change's element or string.** The new line is a new sibling after `#lockedCount`; no queued change touches that element. The only surface that could ever compete is the locked section itself, which no queued change edits.
- **Queue discipline still applies:** per the Researcher and the board, this change queues AFTER Hour 64's verdict reword (full queue: Hour 61 sample-label → Hour 62 "no cheaper step" → Hour 63 social-row reword → Hour 64 80+ verdict reword → this change), so the Checker verifies one change at a time. The queue is process discipline, not a technical dependency — the surfaces are independent (report-file splices vs `#orderCard` vs one `add()` call vs two verdict strings vs one new paragraph). If Hours 61–64 never land, this line still applies unchanged — it does not need any of them.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one new `<p>` element directly after `#lockedCount`, plus (b) its show/hide logic in the same render function that sets the count line. Nothing else in the file changed — no JS added elsewhere, no CSS added, no existing line reworded, no new element anywhere else. Byte-diff pre-change snapshot vs new mirror and confirm.
2. **New line present verbatim on the sample audit** (Sunrise Bakery 60/100, Grade C — the sample HAS 11 themes and 7 cards, so the sample DOES prove it): directly under "Fix 3 to 7 of the top 7", the line reads `Doing all 7 fixes wins back about 31 of the 40 points this page lost — the rest is in the detailed checks below.` — verbatim, with "31" and "40" present.
3. **Numbers computed live, not hard-coded:** the Builder shows the computation in the apply log (`covered` = sum of the 7 cards' `points`, null → 0; `lost` = 100 − `score`). The Checker confirms the rendered numbers match a recomputation from the rendered cards (6+8+6+7+2+2 = 31; 100−60 = 40).
4. **Silent case:** on an audit with ≤7 point-bearing themes, or where the only orphan is the map listing, the line does NOT render. Code reading suffices if no such live audit can run in the sandbox — recorded as outstanding, not as a pass. The sample cannot prove the silent case.
5. **Count line verbatim and unchanged:** "Fix 3 to 7 of the top 7" — same element, same text, same position, with the new line directly after it.
6. **Sample intact** (60/100, Grade C, 26 checks 4/10/12, +6/+8, $49 once) — the score MUST still be 60, since this change takes no points and adds none; **score weights unchanged** (53/14/18/15); **all 7 fix cards, their copy and points tags unchanged**; **tiers unchanged** (19/14/4); **grade pill and verdict sentence verbatim and unchanged**.
7. **390px:** the line wraps, 0px overflow, no clipped text. The new line is a full sentence (~110 characters) — the Checker confirms it wraps cleanly on a phone-width render and does not push the count line or the first fix card out of view. Ideally with an expanded screenshot of the fixes section at 390px (Hour 65's inspection lacked one — see §7 item 5).
8. **No new input, no email/account/signup wording, no link, no promise, no date, no named competitor** anywhere in the new line; **$49 card wording verbatim and unchanged**; **no new CSS** — the reused class is named in the apply log.
9. **Reports:** the apply-hour Builder states, from source, whether the free file's fix list is capped at the same 7 themes (§0 call 4) and whether either file needs a coverage line. The $49 file already signals the cap ("THE TOP 7 ISSUES", line 5023) and lists every check row — no $49-file line is expected. No report-file edit was made in this change; if the Builder finds the free file DOES cap at 7, that is recorded as a follow-up for the Coordinator, not fixed inside this change. No downloaded .txt was captured for this spec — the Checker captures one if possible (Hour 65's inspection had none either).
10. **GBP wording check:** confirm the line as rendered cannot be read as "do the detailed checks and reach 100" — it says where the rest is, and the tier note already explains the GBP row wins no points. If the Checker finds it reads as a promise, that is a FAIL to send back to the Builder with the §0 call 5 alternative wording.
11. **Queue state:** Hours 53–60 landed lines intact (1 hit each); Hours 61/62/63/64 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them.
12. **Builder re-verified the anchors against the live artifact first** (anchor on the element ids `#lockedCount`/`#lockedHeading` and the render-function text, not on line numbers — lines 1469/1470 and 3992 at research time will have shifted after Hours 61–64 land) and re-ran the §5 absence checks by grep.

## 7. Open items / things that did not ground cleanly

1. **Researcher queue error (corrected in §0 call 1, carried for the Coordinator).** The Researcher's "Hour 60 already landed / Hour 64 checkers wrong / renders stale" correction is itself wrong — Hour 60 landed in Hour 65 Job 1. The Coordinator should note the correction on the board so no later hour re-opens it, and the Hour 65 Researcher's open questions 1–2 (queue head, stale renders) are answered by it: the queue head is Hour 61, and the renders were fresh.
2. **Free-file cap unverified (Researcher open question 4, carried).** Whether the free file's fix list is capped at 7 themes is not established in this spec — the Researcher's "every check row" claim conflicts with the Hour 60 spec's "fix rows only". The apply-hour Builder verifies it in source (§6 item 9). If capped, the coverage question applies to the file too — a separate decision, not this change.
3. **GBP nuance (Researcher open question 3, carried).** The line does not promise the ~3 GBP points are winnable, but an owner adding 31 + 9 in their head could still think "100 is reachable". The tier note is the backstop. Coordinator may prefer the explicit clause — see §0 call 5.
4. **The 7-day plan (Researcher open question 5, carried).** The four orphan rows have no plan day. A later hour's own change — whether the plan should mention them, or whether the plan's "7 days" framing needs the same coverage note. Not this change.
5. **Evidence gaps, honest (carried from Hour 65 Job 1).** No live audit runnable in the sandbox (Microlink blocked); no downloaded .txt captured; no expanded 390px screenshot of the fixes section exists — the new line's actual wrapping is verified by measurement (0px overflow, no clipping) plus a screenshot at apply hour (§6 item 7). The silent case (§6 item 4) can only be code-read unless a ≤7-theme live audit runs.
6. **Line-count discrepancy (see §0 call 3).** Researcher mirror 5,722 lines vs inspection's 5,723-line file. The apply-hour Checker byte-diffs and confirms the diff is exactly the new element + logic.
7. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26. Do not bundle a fix into this change.
8. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T11:43:40Z + SHA-256 `d40abf4c…` + build id `e8b5d9b3-9350-43ac-88d2-7b8e1874d9cb`, not by a v-number. The board calls the public link v89; the apply-hour Builder should re-ground against the then-live build.
9. **Public link state not verified.** The inspection did not re-verify the public-link (muse.ai) served version, and no live-browser run was available to this spec's grounding. The public link is a separate share step; do not claim it shows this build until it is re-shared and checked. Preview only — do NOT re-share.
10. **No live-browser render was performed in this spec's grounding.** The rendered (post-JS) coverage line, grade pill and 390px wrap in a real audit were not observed live by the inspection; the Checker verifies them live in the apply hour (items 2, 6, 7).

## 8. Sources

- Researcher: `hidden_files/hour-65-competitors-research.md` (one concrete change, queued after Hour 64's 80+ verdict reword; open questions 1–6 carried in §0/§7 — with the §0 call 1 correction to its queue claim).
- Board: `hidden_files/team-board.md` (Hour 65 entry; queue: Hour 60 mobile reword → Hour 61 sample-label → Hour 62 "no cheaper step" → Hour 63 social-row reword → Hour 64 80+ verdict reword).
- Live ground: inspection `57158131-8566-4779-a14f-bb3fb37195ad` (build 2026-12-18T11:43:40Z, SHA `d40abf4c…`, build id `e8b5d9b3-9350-43ac-88d2-7b8e1874d9cb`) + pre-change snapshot `hidden_files/hour-65-pre-change/index.html` (SHA `84f08623…`, 466,510 bytes, 5,722 lines) + Researcher's mirror grep table (466,632 bytes, 5,722 lines — the post-Hour-65 source, mislabelled post-Hour-64 in the research file).
- Prior art: Hour 60 spec (`hour-60-build-spec.md`) — the "label first" precedent, the anchor-on-text rule, and the report-file flow-through lesson; Hour 63 spec (`hour-63-build-spec.md`) — the "state file impact, don't claim page-only without checking" lesson; Hour 64 spec (`hour-64-build-spec.md`) — the queue order this change follows.
