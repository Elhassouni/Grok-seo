# Hour 67 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 67 (third hour of the Hours 65–68 block). **Date:** Friday 2026-12-18.
**Topic:** Reddit/social pains, deeper — "Chrome says my site is Not Secure": reword the "Secure address (https)" row's PASS detail so it says what the check actually measured (Researcher: `hour-67-reddit-pains-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one string change in the `analyze` function — the PASS branch only — of the "Secure address (https)" row. Old: "Google trusts secure pages and browsers don't warn visitors away." → New: "Your address starts with https://. This check only reads the address — it doesn't check your certificate, so open your site on your phone and look for a warning before sharing it widely." No score/weight/label/status change; fail branch, summary mapping, "what happens" line, fix steps untouched.

## 0. Judgement calls the Builder made — read this first

Five calls, each one-word-overridable by the Coordinator:

1. **The Researcher's report-parity claim is WRONG for the free file — corrected here, not repeated (§1, §5, §7 item 1).** The Researcher claims the new sentence "WILL appear in both downloaded report files" because "both builders list EVERY check with its detail". That is true of the $49 file only. The free file builder (`freeLines`, lines 5059–5091) has NO full-checks section and NO `checks.forEach` loop — no check detail, pass or fail, appears in the free downloaded report at all. The new sentence will appear on the page (via `checkRowHtml`) and in the $49 file (via its FULL CHECKS loop), but NOT in the free file. This is the mirror image of the Hour 63 correction (there the Researcher claimed page-only; the $49 file did carry it). The spec states the real reach plainly, and the Checker verifies it (§6 item 9). If the Coordinator wants the sentence in the free file too, that is a SECOND, separate change (add a FULL CHECKS loop to the free builder) — not folded into this one-line copy change.
2. **The Researcher's line citation for the $49 check list is WRONG — corrected here (§1, §7 item 2).** The Researcher cites "line 4948, `checkRowHtml`" as "the $49 file's check list". `checkRowHtml` (lines 4944–4947) is the ON-PAGE detailed-checks renderer, not a report builder. The $49 file's FULL CHECKS loop is lines 5050–5051. The Researcher's "free file's FULL CHECKS section (line 5050)" does not exist at all. All anchors in this spec use the grounding inspection's line numbers, re-grounded against the post-Hour-67 build.
3. **Line numbers shifted +1 after line 1526 since the Researcher's read — anchor on exact text, never on line numbers (§1).** Hour 67 Job 1 (the Hour 62 "no cheaper step" paragraph) landed this hour and added one line at 1526, so every line below it moved down by one: row 3302→3303, group 3239→3240, summary 3752→3753–3754, fix steps 3560→3561–3564, $49 loop 5050→5050–5051. The apply hour must anchor on the verbatim pass-branch string, which occurs exactly once in the whole file.
4. **The change is one string in one line — it follows the Hour 60/63 precedent exactly (label first, copy fix, no score change).** The pass sentence is a literal string in exactly one place (line 3303); every other surface renders it dynamically from `c.detail` (on-page `checkRowHtml`, $49 FULL CHECKS). One edit to line 3303 changes the sentence everywhere it currently appears. No new CSS/JS/input/link/signup; no new check; no certificate read; no weight or status change.
5. **The stale "padlock" sibling is NOT folded in (§7 item 3).** Fix step 3 (line 3563) says the address "shows a padlock", but Chrome removed the padlock in 2023. That is the Researcher's open question 2, a later hour's one-word fix. This change touches only the pass branch. The fail branch, its fix steps and the "padlock" word stay verbatim.

One further note: this spec's grounding rests on a read-only inspection of the post-Hour-67 build (`9d4bd55d`), cross-checked against the Researcher's mirror read and the Hour 67 Job 1 build log. No live-browser run was performed in this spec's grounding. The Checker verifies the rendered behaviour live in the apply hour.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `9d4bd55d-7d2c-464e-ac2f-4c340e54fc25` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id or its verdict — all anchors below were re-grounded by this inspection against the post-Hour-67 build.
- **Live build in the bundle:** built **2026-12-18T13:48:17.049947202+00:00** (`.space-build/manifest.json`) / **2026-12-18T13:48:18.420201451+00:00** (`.space-build-cvm/manifest.json`, same `source_standard_sha256`), content SHA-256 **`7241a6c624ed91ea9566e866b766f6d0db5399a764027e57b1ec5bcfbbadd1e7`**, current build id **`027cc031-537c-4d82-9389-6cba2a63b8a5`**. This is the build Hour 67 Job 1 produced (the Hour 62 "no cheaper step" line landed in it at line 1526) — verified, not assumed. Build log: `hidden_files/hour-67-build-log.md`; pre-change snapshot: `hidden_files/hour-67-pre-change/index.html` (SHA `7c36e1f3…`).
- **Mirror cross-check note:** the Researcher read the mirror at 466,991 bytes, 5,724 lines (post-Hour-66 build). The inspected build file is 467,103 bytes, **5,726 lines**. The edit added exactly one line (the Hour 62 paragraph at 1526); the extra line in the build-file count vs the mirror count is a build-vs-mirror difference (the build file carries two more lines than the mirror did before the edit — one is the new paragraph, the other is not itemised in the inspection evidence). All anchors in this spec use the inspection's line numbers against the 5,726-line build file, so the discrepancy does not affect the change — but the apply hour must re-ground line numbers again, and anchor on text.
- **Version label gap (recorded honestly, same as Hours 44–67):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89 and the public link still serves v89 — this build is preview-only until re-shared with Ayoub's approval. Do not cite any other v-number until a version marker exists in the build.
- **Sample state (inspection, derived from code branches — NOT a live render):** Sunrise Bakery, 60/100, Grade C, 26 checks (12 pass / 10 warn / 4 fail by branch count), area shares 53+14+18+15=100. The grounding inspection did NOT live-render the sample; its 60/Grade C is derived from the `analyze()` branches (total weight 157; earned 93.45; 93.45/157 = 59.5% → 60). The earlier Job 1 verification inspection (`2f082974`, latest harness audit 2026-12-18T13-48-18Z, nav 200, 390px overflow 0, console_errors []) DID render the sample audit and confirmed Sunrise Bakery 60/100 Grade C, 4/10/12, 53+14+18+15=100, all 7 fixes — so the sample state is confirmed by a rendered run this hour, just not by the grounding inspection itself. The apply-hour Checker verifies the new pass sentence on the rendered sample audit (§6 item 1).
- **Line-shift note (§0 call 3):** every anchor below is +1 on the Researcher's numbers for lines after 1526 (row 3302→3303, group 3239→3240, summary 3752→3753–3754, fix steps 3560→3561–3564, $49 loop 5050→5050–5051). Two numbers did NOT shift: `SAMPLE_URL` is at line 5519 in both the Researcher's mirror read and the inspection's build read, and the "what happens" line is at 3795 (Researcher cited ~3796, approximate). The apply hour anchors on text, not numbers.

## 2. The change — exact old text / new text (verbatim)

The change touches exactly one place: one string inside one line. Nothing else. No JS logic, no CSS, no id.

### 2a. The pass branch — mirror line 3303 (build file)

**Location:** inside `analyze()`, the `if(/^https:\/\//i.test(url))` ternary — the PASS branch only.

**Old text** (verbatim — the whole line, build-file line 3303; copy exactly):

```js
if(/^https:\/\//i.test(url))add(G1,"Secure address (https)","pass","Google trusts secure pages and browsers don't warn visitors away.","",4);
```

**New text** (verbatim — the same line with only the detail string replaced; everything else byte-identical):

```js
if(/^https:\/\//i.test(url))add(G1,"Secure address (https)","pass","Your address starts with https://. This check only reads the address — it doesn't check your certificate, so open your site on your phone and look for a warning before sharing it widely.","",4);
```

**The changed string on its own** (verbatim — this is the entire diff):

- Old: `Google trusts secure pages and browsers don't warn visitors away.`
- New: `Your address starts with https://. This check only reads the address — it doesn't check your certificate, so open your site on your phone and look for a warning before sharing it widely.`

**Occurrence count (inspection-confirmed):** the old pass sentence occurs exactly **once literally** in the whole 5,726-line file, at line 3303. Everywhere else it is rendered dynamically via `c.detail` — never re-typed. The apply-hour Builder re-verifies the count by grep before and after applying.

**The fail branch — UNCHANGED** (verbatim, build-file line 3304 — a different label, weight 8, not 4):

```js
else add(G1,"Not using https","fail","Browsers may warn visitors your site is 'Not secure'. Google prefers secure pages.","Ask your host to enable the free SSL certificate, then redirect http to https.",8);
```

**Behaviour:** no behaviour change. Same row, same label, same weight (4), same pass/fail logic, same score. The sample score stays 60/100 (the row still passes with weight 4, as today); the 26 checks and 4/10/12 counts are unchanged; the 53/14/18/15 strip is unchanged. The new sentence appears on every audit where the security row passes — which is nearly every site whose owner typed an `https://` address — because the condition it corrects (a pass that overstates) holds whenever the row passes. **Reach (corrected, §0 call 1):** the new sentence appears (a) on the page, in the Detailed checks area via `checkRowHtml` (lines 4944–4947, renders every check's `c.detail`), and (b) in the **$49 downloaded report** via its FULL CHECKS loop (lines 5050–5051, iterates ALL checks with `c.detail`). It does **NOT** appear in the **free downloaded report** — `freeLines` (lines 5059–5091) has no full-checks section and no `checks.forEach` loop, so no check detail appears there at all. Do NOT claim it appears in both files.

**Why this exact form:**
- It says what the check actually measured (five letters at the front of the address) and stops claiming the browser's behaviour, following the Hour 60/63 precedent (label first, copy fix, no score change).
- It borrows the fix card's own shape ("open your site and check… with no warning") and puts it where the owner reads the pass, not only where they read the failure.
- The sample proves it: `SAMPLE_URL` is `https://sunrisebakery.example/birthday-cakes` (line 5519), so the sample's security row passes and the pass sentence renders on the sample audit — unlike Hour 63, whose sample warned. The Checker verifies the new sentence on the rendered sample (§6 item 1); no live audit of another page is needed for the sentence itself.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The group label.** Verbatim (build-file line 3240):

```js
var G1="1 · Can Google find and show it?";
```

**The row — pass and fail together.** Verbatim (build-file lines 3303–3304):

```js
if(/^https:\/\//i.test(url))add(G1,"Secure address (https)","pass","Google trusts secure pages and browsers don't warn visitors away.","",4);
else add(G1,"Not using https","fail","Browsers may warn visitors your site is 'Not secure'. Google prefers secure pages.","Ask your host to enable the free SSL certificate, then redirect http to https.",8);
```

The check is one regex on the address string the owner typed — `certificate` appears 0 times in the check code; `mixed content` appears 0 times anywhere in the file (Researcher-verified, inspection-consistent). The pass earns the full weight 4; the fail carries weight 8 with its own fix text.

**The summary mapping — sibling, NOT this change.** Verbatim (build-file lines 3753–3754, `plainLabel`):

```js
if(/Secure address/.test(l))return "Your web address is secure"; if(/Not using https/.test(l))return "Your web address isn't secure yet";
```

Neutral in both branches; neither claims a passing page never warns. Untouched.

**The "what happens if you don't fix it" line — sibling, NOT this change.** Verbatim (build-file line 3795, `headlineFor`):

```js
if(/https/i.test(l))return "Your site address isn't secure, so browsers may warn visitors away.";
```

Fail-side truth; untouched.

**The fix steps — siblings, NOT this change.** Verbatim (build-file lines 3561–3564, `stepsFor`, `/https/i` branch):

```js
1. "Log in to your hosting account (where you pay for your website) and look for “SSL” or “Security”."
2. "Switch on the free SSL certificate — most hosts do this in one click — and turn on “force https” if it is offered."
3. "Open your site and check the address starts with https:// and shows a padlock, with no warning."
```

Step 3 uses the word **"padlock"** (inspection-confirmed) — stale since Chrome removed the padlock in 2023; a later hour's one-word fix (Researcher open question 2), NOT folded in here. Also note line 3769 `jargonNote`: "Https is the secure version of your web address — the one with the padlock." — also NOT this change.

**The on-page renderer — carries the new sentence automatically.** Verbatim (build-file lines 4944–4947, `checkRowHtml`):

```js
return '<div class="check">...<b>'+esc(plainLabel(c))+'</b>...<p>'+esc(c.detail)+'</p>'+(c.fix?'<p class="fix">'+esc(c.fix)+'</p>':"")+'</div></div>';
```

It renders every check's `c.detail` on the page, including a passing row's detail. No edit needed here — the line-3303 change flows through it.

**The $49 file builder — carries the new sentence automatically.** Verbatim (build-file lines 5050–5051, `fullReportText`):

```js
lines.push("","FULL CHECKS:"); checks.forEach(function(c){lines.push("["+(c.status==="pass"?"PASS":...)+"] "+c.label+" — "+c.detail+(c.fix?" Fix: "+c.fix:""))});
```

Iterates ALL checks with `c.detail`, so a passing row's detail appears in the $49 downloaded file. No edit needed here — the line-3303 change flows through it.

**The free file builder — does NOT carry the new sentence (the correction, §0 call 1).** Verbatim structure (build-file lines 5059–5091): `var freeLines=[...]` through `freeReportText=freeLines.join("\n")` contains header, score, HOW YOUR SCORE IS WORKED OUT, WHAT THIS SCORE MEANS, the free + locked fixes, RE-CHECK, a done-for-you line and a Note. There is **NO "FULL CHECKS" heading and NO `checks.forEach` loop** in `freeLines` — so no check detail (pass or fail) appears in the free downloaded report. The Researcher's claim of a free-file "FULL CHECKS" section at line 5050 is wrong: line 5050–5051 is the $49 file's loop. If the sentence must also appear in the free file, a second, separate change adding a FULL CHECKS loop to the free builder is required — not part of this change.

**The sample — proves the pass.** Verbatim (build-file line 5519):

```js
var SAMPLE_URL="https://sunrisebakery.example/birthday-cakes";
```

Starts with `https://`, so the line-3303 pass branch fires for the sample. Line 5534: `analyze(SAMPLE_HTML,SAMPLE_URL,"Sunrise Bakery · sunrisebakery.example/birthday-cakes",false,true);` and the sample runs on load (`runSample(false)`). The Researcher's claim that the latest harness audit renders the pass sentence (document-text line 614) is a mirror-read claim, not re-verified by the grounding inspection (which did not live-render); the apply-hour Checker verifies the new sentence on the rendered sample audit (§6 item 1).

**The score formula — untouched.** Pass earns full weight; warn earns 45% of weight; score = round(earned/totalW*100); grade C for 55–69. Area shares are computed from the same weights and adjusted to sum to exactly 100 (lines ~3480–3490). No weight, threshold or formula line is in the edited region.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Fail branch verbatim (line 3304, label "Not using https", weight 8, own fix text) | §2a/§3. Different row from the pass branch; not reworded. |
| Row label "Secure address (https)" | §2a/§3, line 3303. Unchanged. |
| Weight (4), status logic, score formula | §2a/§3. No logic touched; one string only. |
| Summary mapping verbatim (lines 3753–3754) | §3. Sibling, NOT this change. |
| "What happens" line verbatim (line 3795) | §3. Sibling, NOT this change. |
| Fix steps verbatim (lines 3561–3564), including the stale "padlock" word | §3. Siblings, NOT this change (Researcher open question 2, later hour). |
| "Where to click" mapping (lines 3852–3853 at research time) | Researcher-verified; not re-line-numbered by the grounding inspection — apply hour confirms by text, not number. Verbatim. |
| Jargon note line 3769 ("the one with the padlock") | §3. NOT this change. |
| Score, weights 53/14/18/15, grade bands | §3. Sample stays 60/100 Grade C. |
| All eleven honesty lines verbatim | Stack untouched; this change adds no honesty line (Hour 56 open question 3). |
| Hour 28 honesty line ("27 checks" static placeholder) | Pre-existing; static text says 27, JS overwrites at render with `checks.length` (26) — inspection-confirmed mechanism. NOT this change. |
| Hour 33 "doesn't check" line, Hour 38 third honesty line, Hour 39 thin-page line, Hour 43 "Do this first" line, Hour 46 guessed-topic line, Hour 51 low-score line, Hour 52 no-change line, Hour 55 cross-tool line, Hour 56 GBP line, Hour 57 aiMention line | All verbatim; this change touches none of them. |
| Hour 58 clock sentence, Hour 59 stale-preview line, Hour 60 mobile-row reword, Hour 61 sample-label line | All verbatim, live; do not reword (§5). |
| Hour 62 "no cheaper step" line (line 1526, landed this hour) | §5. Do not touch. |
| Hour 63 social pass reword, Hour 64 80+ verdict reword, Hour 65 coverage line, Hour 66 comparison line | All still queued ahead (§5); do not touch, do not apply. |
| All 7 fixes and their copy, the $49 card and ALL its wording and its position at the end of the page, the re-check prompt, the 7-day plan, the Hour 25 date line, the Hour 23 badge/card, the score verdict lines, Learn 27, Reviews form, dashboard and its three builds, history storage key and guard logic, Build 2 AI block, Build 3 keywords block, the drafter and its thin message, the topic chip text, `detectTopic` and its fallback order, all strips | No code path shared with the row's detail string. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised, no competitor named or priced | The new sentence names no rival and no competitor price; it promises nothing about Google. |
| No new fold item | Hour 27: the fold sequence must stop growing. The sentence is a row detail, not a fold item. |
| No dated line or strip | No date anywhere in the new sentence. |
| No external checker link | Plain text only, matching the other rows; no SSL Labs link (Researcher §7, explicitly not built). |
| The HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence | Stay HELD and are NOT applied. |

## 5. Queue interaction — QUEUED after Hour 66, INDEPENDENT in code

**Verdict: this change CAN apply independently of the five queued changes ahead of it.** It does not depend on Hour 62, 63, 64, 65 or 66 landing first. Each was checked against the post-Hour-67 build (inspection `9d4bd55d`, build 2026-12-18T13:48:17Z, SHA `7241a6c6…`, build id `027cc031…`) by exact-text grep over the whole 5,726-line file:

- **Hour 53 wait line — HAS LANDED.** Present (Researcher-verified, line 1279 at research time). Progress block, different surface. No shared code.
- **Hour 54 bridge sentence — HAS LANDED.** Present (line 1519). Directly above `#orderCard`, different paragraph. No shared code.
- **Hour 55 cross-tool line — HAS LANDED.** Present (line 1359 at research time). Score-block paragraph, different surface. No shared code.
- **Hour 56 GBP line — HAS LANDED.** Present. Score-block paragraph, different surface. No shared code.
- **Hour 57 aiMention line — HAS LANDED.** Present (lines 1368/3468 at research time). Score-block paragraph, different surface. No shared code.
- **Hour 58 clock sentence — HAS LANDED.** Present ("That 3–6 month wait starts the day you publish a fix…"). Re-check prompt, different surface. No shared code.
- **Hour 59 stale-preview line — HAS LANDED.** Present ("may still show your old title", 1 hit). Preview note, different surface. No shared code.
- **Hour 60 mobile-row reword — HAS LANDED.** New text present (line 3310 at research time); old detail "Your page is set up to display properly on phones, where most searches happen." 0 hits. Check-row detail, different surface — adjacent row, not this row. No shared code.
- **Hour 61 sample-label line — HAS LANDED.** Present, 2 hits (lines 5024 and 5059 at research time — both report builders). Different surface. No shared code.
- **Hour 62 "no cheaper step" line — HAS LANDED (this hour, Job 1).** Present at line 1526 in the inspected build. `$49` card paragraph, different surface. No shared code.
- **Hour 63 social-row pass reword — NOT landed.** 0 hits for "Your page has a sharing title". Closest neighbour: stepsFor Social sharing says "Copy the sharing title from the box below". Still queued. Different row, same shape — it is the direct precedent, not a dependency.
- **Hour 64 80+ verdict reword — NOT landed.** 0 hits for the new sentence "Your site is in good shape — its basics are clear and easy for Google to read"; the OLD text "Your site is in good shape, Google can find and understand it." is still present (line 3446, `verdictSentence`, score>=80 branch). Still queued. Verdict lines, different surface. No shared code.
- **Hour 65 coverage line — NOT landed.** 0 hits for "Doing all 7 fixes wins back about" / "points this page lost". Still queued. Different surface. No shared code.
- **Hour 66 comparison line — NOT landed.** 0 hits for "Your free report above already has your score and all 7 fixes". Closest neighbour: handOffText says "It has your score and all 7 fixes with the exact steps". Still queued. Different surface. No shared code.
- **Queue discipline still applies:** per the Researcher, this change queues AFTER Hour 66's comparison line (full correct queue: Hour 62 "no cheaper step" → Hour 63 social-row reword → Hour 64 80+ verdict reword → Hour 65 coverage line → Hour 66 comparison line → this change), so the Checker verifies one change at a time. The queue is process discipline, not a technical dependency — the surfaces are independent (check row vs card vs verdict vs coverage vs comparison). If Hours 63–66 never land, this line still applies unchanged — it does not need any of them.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly one string changed in one line — line 3303's detail string, old → new (§2a). Nothing else in the file changed — no CSS added, no JS logic added, no existing line reworded, no weight or score formula touched.
2. **Rendered sentence, on the sample audit** (Sunrise Bakery 60/100, Grade C — the sample's security row PASSES, so the sample DOES prove it): the security row's detail reads, verbatim: `Your address starts with https://. This check only reads the address — it doesn't check your certificate, so open your site on your phone and look for a warning before sharing it widely.` — at desktop and 390px, in the checks area.
3. **Old sentence absent everywhere:** "Google trusts secure pages and browsers don't warn visitors away." — 0 hits in the whole file after the change (was exactly 1 hit, line 3303, before).
4. **Fail branch verbatim and unchanged** (line 3304, label "Not using https", weight 8, its own fix text); a live http audit (if runnable) still fails the row with the fix steps intact — otherwise the fail branch is verified by code reading, recorded honestly.
5. **Sample intact** (60/100, Grade C, 26 checks 4/10/12, +6/+8, $49 once) — the score MUST still be 60, since this change takes no points and adds none; **score weights unchanged** (53/14/18/15).
6. **390px:** row wraps, 0px overflow, no clipped text. The new sentence is longer than the old one — check the wrap on a narrow viewport.
7. **No new input, no email/account/signup wording, no link, no promise, no date** anywhere in the new sentence; **exactly one visible `#siteUrl`**; **no claim the $49 is a trial, a subscription or a monthly plan**.
8. **$49 card wording verbatim and unchanged** (including the Hour 62 line at 1526); **summary mapping (3753–3754), "what happens" line (3795) and fix steps (3561–3564, including "padlock") verbatim and unchanged.**
9. **BOTH report files checked — with the corrected expectation (§0 call 1):** the new pass sentence IS present in the **$49 file's FULL CHECKS** section (lines 5050–5051) and the old sentence is absent from it; the new sentence is **NOT** present in the **free file** (freeLines 5059–5091 has no full-checks section — verified absent by code reading, and a downloaded free file must not gain a checks list as a side effect of this change). Do NOT claim page-only; do NOT claim both files.
10. **Queue state:** Hours 62–66 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them. In particular the build must NOT introduce the Hour 63 social reword, the Hour 64 verdict reword, the Hour 65 coverage line or the Hour 66 comparison line. `aiMentionLine`, `gbpLine` and the Hour 58–61 lines intact (landed, §5).
11. **Builder re-verified the anchor against the live artifact first** (anchor on the pass-branch text verbatim, not on line numbers) and re-ran the §5 absence checks by grep, since line numbers shift with every landing hour.

## 7. Open items / things that did not ground cleanly

1. **Researcher grounding error #1 — report parity (CORRECTED here, do not repeat).** The Researcher claims (finding 5 and §(2)/(3)) that "both builders list EVERY check with its detail — the $49 file's check list (line 4948, `checkRowHtml`) and the free file's 'FULL CHECKS' section (line 5050) — so the new pass sentence WILL appear in both downloaded report files". Both halves of that citation are wrong: (a) `checkRowHtml` (lines 4944–4947) is the on-page renderer, not a report builder; the $49 FULL CHECKS loop is lines 5050–5051. (b) The free file has NO "FULL CHECKS" section at all — `freeLines` (5059–5091) contains no checks loop. The correct reach: page + $49 file, NOT the free file. This is the same class of error the Hour 63 Builder corrected (there the Researcher claimed page-only; the $49 file did carry it). The apply-hour Checker verifies §6 item 9 against this corrected expectation. If the Coordinator wants free-file parity, that is a second, separate change.
2. **Researcher grounding error #2 — line-number drift (CORRECTED here, do not repeat).** The Researcher's anchors were written against the post-Hour-66 build; Hour 67 Job 1 added one line at 1526, so the row is at 3303 not 3302, the group at 3240 not 3239, the summary at 3753–3754 not 3752, the fix steps at 3561–3564 not 3560–3564, and the $49 loop at 5050–5051 not 4948/5050. The two anchor strings themselves (old pass sentence, fail branch) match the Researcher's text exactly — so the drift is confined to line numbers, consistent with one line added above them. The apply hour anchors on text (§0 call 3, §6 item 11).
3. **The stale "padlock" sibling — recorded, not this change (Researcher open question 2).** Fix step 3 (line 3563) says the address "shows a padlock", but Chrome removed the padlock in 2023; a secure page shows a neutral tune icon. Also line 3769 `jargonNote` says "the one with the padlock". Recommended: a later hour's one-word fix ("shows no warning" instead of "shows a padlock"), not folded into this line — the fix card is the fail branch's text, and this change touches only the pass branch.
4. **The score and capability questions — later hour (Researcher open question 3).** Should the row ever read the certificate (expiry, name match, chain) or scan the page's resource URLs for `http://` (mixed content), and if so, should a bad certificate demote the pass to fail or cut the weight? Not this change — the static Microlink fetch does not report the certificate, so reading it needs a second check the audit does not do today, and demoting the pass changes scores. This hour's copy fix has to exist first so the owner can see what the row actually measured — the Hour 46/56/60/63 precedent (label first).
5. **The redirect question — later hour (Researcher open question 4).** The row passes on the typed address, but visitors arrive on the `http://` version (old links, bookmarks, directory listings) unless the site redirects. Whether the audit should ever fetch the `http://` version, or the fix steps should name the redirect check, is a later hour's decision — it needs a second fetch.
6. **Evidence gap, honest (Researcher open question 5, carried).** No direct Reddit thread URL was captured this hour, despite two searches (a `site:reddit.com` query returned nothing; a broader query returned guides only). The pain is well evidenced by six independent December 2026 guides plus Google's October 2026 Chrome change as quoted in them — but a direct r/SEO, r/Wordpress or r/smallbusiness thread link is still outstanding, as Hours 59 and 63 already flagged. Worth one more check on the next Reddit-pains hour, with a different query shape.
7. **The certificate-expiry clock (Researcher open question 6).** Certificates now last at most 200 days and shrink to 100 days in March 2027. The audit has no expiry concept anywhere, so an owner who fixes the warning today gets no reminder when the certificate lapses. This change does not carry that warning. A later hour can decide whether the dashboard's history or the re-check prompt should carry an expiry reminder, or whether that belongs in Learn.
8. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26 (inspection-confirmed mechanism). Flagged by Checkers of Hours 48, 49, 51, 52, 56, 62, 63 and 64, and again by the Job 1 verification inspection this hour. NOT adopted here — it is a second change to a different paragraph, and the Coordinator decides it as its own one-line change.
9. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T13:48:17–18Z + SHA-256 `7241a6c6…` + build id `027cc031-537c-4d82-9389-6cba2a63b8a5`, not by a v-number. The board calls the public link v89 and the public link still serves v89; the apply-hour Builder should re-ground against the then-live build.
10. **Public link state not verified by this inspection.** The grounding inspection used the captured build, not a live-browser or public-link load. This build is preview-only until re-shared with Ayoub's approval. Do not claim the public link shows it.
11. **No live-browser render was performed in this spec's grounding.** The rendered sample behaviour was not observed live by the grounding inspection; the sample state (60/100, Grade C) was derived from code branches there, though the Job 1 verification inspection this hour DID render the sample audit and confirmed it. The Checker verifies the new sentence live on the rendered sample in the apply hour (§6 items 1, 2, 5, 6). No downloaded report files exist in the evidence bundle to diff against the builders; parity was judged from the builder code (lines 5050–5051 vs 5059–5091) only.
12. **Two secondary strings not line-numbered by the grounding inspection.** The '80 or more — in good shape; Google can find and understand it.' band line in static HTML and the order-card bullet 'Every check, pass or fail…' line were observed in paged reads but not line-numbered. Not needed for this change; the apply hour confirms the Hour 64 old text by exact-text grep (§6 item 10).

## 8. Sources

- Researcher: `hidden_files/hour-67-reddit-pains-research.md` (one concrete change, queued after Hour 66's comparison line; open questions 1–7 carried in §0/§5/§7).
- Board: `hidden_files/team-board.md` (Hour 67 STARTED entry; queue: Hour 62 "no cheaper step" → Hour 63 social-row reword → Hour 64 80+ verdict reword → Hour 65 coverage line → Hour 66 comparison line → this change).
- Live ground: inspection `9d4bd55d-7d2c-464e-ac2f-4c340e54fc25` (build 2026-12-18T13:48:17Z, SHA `7241a6c6…`, build id `027cc031-537c-4d82-9389-6cba2a63b8a5`; build file 467,103 bytes, 5,726 lines); Job 1 build log `hidden_files/hour-67-build-log.md` (Hour 62 line landed line 1526; verification inspection `2f082974`, latest harness audit 2026-12-18T13-48-18Z, nav 200, 390px overflow 0, console_errors []).
- Prior art: Hour 63 spec (`hour-63-build-spec.md`) — its Builder correction on report parity is the precedent for §0 call 1 and §7 item 1; Hour 60 spec (`hour-60-build-spec.md`) and Hour 63 spec — the one-string pass-reword shape; Hour 62 spec (`hour-62-build-spec.md`) — structure model for this spec, and its line is the queue neighbour that landed this hour (Job 1).
