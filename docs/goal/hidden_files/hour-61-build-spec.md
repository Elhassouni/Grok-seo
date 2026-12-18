# Hour 61 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 61 (first hour of the Hours 61–64 block). **Date:** Friday 2026-12-18.
**Topic:** The file that travels — the downloadable report files carry no sample label (Researcher: `hour-61-competitors-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new sample-label line in BOTH downloadable report files (`lines` for the $49 file, `freeLines` for the free file), shown only when the audit is the sample, directly after the "Page:" line in each. No score/points/price/input/filename change; no new fetch, link, email or signup. The filename rename, the sample date and the three-file split are explicitly NOT this change — each is a later hour's own change (Researcher open questions 3, 2 and 4).

## 0. Judgement calls the Builder made — read this first

Three calls, each one-word-overridable by the Coordinator:

1. **The label is spliced in after the array literal, not written into the literal — because the literal is shared by live audits.** Writing `isSample?"Sample audit — …":""` into the literal would put an empty-string element in every live file, and `join("\n")` would render it as an extra blank line between "Page:" and "Topic detected:" on live audits — breaking the "live files byte-identical" requirement. Instead the label is inserted with a splice after the literal, in the same place and style as the existing `ncLine` splice (see §2). On a live audit no splice runs, so the file is byte-identical to before.
2. **The label splice shifts the existing splice indices — the `ncLine` (and history) splice indices MUST move with it.** This is the one fiddly part of the change and the reason the Researcher warned about it. In the $49 file the label splice at index 2 pushes every later element one place down, so the `ncLine` splice moves from index 4 to index 5; in the free file the label splice at index 4 pushes the `ncLine` splice from index 6 to index 7. If the indices are not moved, the dated line lands between "Topic detected:" and "Score:" on live audits — a visible live-file defect. The final order is stated in §2 and the Checker verifies it in both files (§6 items 2 and 4).
3. **The label text is the Researcher's exact copy, including the em-dash, and it names Sunrise Bakery.** The file already prints the sample URL (`sunrisebakery.example`), so naming the bakery is not new information — it is the sentence that tells a non-technical reader the `.example` domain means "not real". Do not shorten it, do not drop "Sunrise Bakery", do not add a date or a reference number (Researcher open questions 2 and 4 — later hours).

One further note: this spec's grounding rests on a read-only inspection of the captured build source (`6ff04704-1980-4aa8-9464-d8c29bbab8a6`, build 2026-12-18T06:48:12Z, SHA `bf7a5017…`, build id `f68bdeef-12f8-4249-85df-ce17d6aa8553`) — no live-browser run was performed (see §1). The Checker verifies the rendered files live in the apply hour. **Line numbers in this spec are from that post-Hour-60 build; Hour 61's own Job 1 edit (the GBP line) lands first and adds two lines before the builders, so the apply-hour Builder re-grounds every line number and anchors on the verbatim array text, never on the numbers below.**

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `6ff04704-1980-4aa8-9464-d8c29bbab8a6` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id or its verdict — all anchors below were re-grounded by this inspection.
- **Live build in the bundle:** built **2026-12-18T06:48:12.915415561+00:00** (`.space-build/manifest.json`) / **2026-12-18T06:48:14.081673067+00:00** (`.space-build-cvm/manifest.json`, same `source_standard_sha256`), content SHA-256 **`bf7a5017f0d540e091c3820a756bd3c7bea45c473211c41eecfaf53d65f1c4b4`**, current build id **`f68bdeef-12f8-4249-85df-ce17d6aa8553`**. This is the build the task named as the current build (post-Hour-60 build) — verified, not assumed. The canonical `.space-build/index.html` is 5,719 lines.
- **No build-id field exists in either manifest** — only `built_at` and `content_sha256`. The build id above comes from the inspection snapshot's `current_build_id`, not from a manifest field. Cite timestamp + SHA + build id; do not invent a manifest build-id field.
- **Version label gap (recorded honestly, same as Hours 44–46, 51, 55 and 56):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89. Do not cite any other v-number until a version marker exists in the build.
- **Researcher line numbers — VERIFIED, with one correction.** The Researcher cited the $49 builder at mirror line 5019 and the free builder at mirror line 5053. My inspection confirms both against the canonical post-Hour-60 build: `$49 lines` array at canonical line 5019, `freeLines` array at canonical line 5053, "Page: " element on the same line in each. The mirror the Researcher read is 5,718 lines against the canonical 5,719 — a one-line difference that does NOT move these anchors. **Correction:** the Researcher cited the sample URL at mirror line 5513 and `analyze(…,false,true)` at mirror line 5528 — my inspection did NOT re-ground those two lines (see §7 item 1); the apply-hour Builder confirms them. The Researcher's claim that the honesty-line stack "stays at eight" is WRONG — my inspection counted **nine** `<p class="score-honesty-line">` paragraphs (Hour 55's cross-tool line has landed; see §1 stack note below), ten once Hour 61's Job 1 GBP line lands. This change adds no page line, so the stack count is unaffected — but do not cite "eight" anywhere.
- **Honesty-line stack (for the record, from the same inspection):** nine paragraphs, canonical lines 1359–1367: `honestyLine` (1359), Hour 55 cross-tool line (1360, no id), Hour 33 "doesn't check" (1361, no id), Hour 38 third honesty line (1362, no id), `thinPageLine` (1363), Hour 43 "Do this first" (1364, no id), `guessedTopicLine` (1365), `lowScoreLine` (1366), `noChangeLine` (1367). `gbpLine`: 0 hits — Hour 61 Job 1 applies it separately; this spec does not touch the stack.
- **Sample state (inspection audit, hand-traced from SAMPLE_HTML through analyze()):** Sunrise Bakery, 60/100, Grade C; 26 checks, 4 to fix / 10 to improve / 12 already good; area shares 53 + 14 + 18 + 15 = 100. The sample IS the audit on screen when the page loads, so both downloaded files are generated from the sample audit — the sample proves this change.
- **No live-browser run was performed in this spec's grounding.** The report files were verified by code reading of the builders, not by a captured download (see §7 item 6). The Checker captures both sample downloads live in the apply hour (§6).

## 2. The change — exact old text / new text (verbatim)

The change touches exactly two places: one splice in each report builder, plus the splice-index adjustments that follow from them. Nothing else.

### 2a. The label text (verbatim — copy exactly, including the em-dash)

```
Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like.
```

### 2b. The $49 file — splice after the `lines` literal

**Location:** the $49 report builder in `renderResults`. The array literal (verbatim from the inspection, canonical line 5019, single-line form):

```js
var lines=["SEO QUICK CHECK AUDIT","Page: "+(url||"(pasted code)"),"Topic detected: "+topic,"Score: "+score+"/100 (Grade "+grade+") — "+vt,"Intent: "+intent.label,"","WHAT THIS SCORE MEANS:",honestyText,"Timeline: "+honestyFixTime.toLowerCase()+" "+honestyFixText+"; Google re-reads your page over the next few weeks; the benefit typically shows in 3–6 months — check back monthly.","We can only see this one page: this audit can't see your Google rankings, backlinks from other sites, or whether Google has indexed this page.","","",allIssues.length>7?"THE TOP 7 ISSUES, IN IMPACT ORDER:":"ISSUES TO FIX, IN IMPACT ORDER:"];
```

The line immediately before it (canonical line 5018, verbatim):

```js
var ncLine=isSample?"":nextCheckLineFor(url);
```

**Old text** (the splice block after the literal, verbatim as inspected — `ncLine` spliced at index 4 if present, history lines spliced in after it, lines 5020–5024; the apply-hour Builder re-grounds the exact splice lines, see §7 item 2):

```js
if(ncLine)lines.splice(4,0,ncLine);
```

**New text** — the label splice goes BEFORE the `ncLine` splice, and the `ncLine` index moves 4 → 5:

```js
if(isSample)lines.splice(2,0,"Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like.");
if(ncLine)lines.splice(5,0,ncLine);
```

**Final order in the $49 file, sample audit** (indices after both splices; `ncLine` is `""` for the sample so its splice does not run):

1. `SEO QUICK CHECK AUDIT`
2. `Page: https://sunrisebakery.example/birthday-cakes`
3. `Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like.`
4. `Topic detected: …`
5. `Score: 60/100 (Grade C) — …`
6. `Intent: …`
7. (rest of the file unchanged, in its current order)

**Final order in the $49 file, live audit** (no label splice runs; `ncLine` splice at its corrected index 5 lands in exactly the same place it landed before — between "Score:" and "Intent:", as today): byte-identical to the pre-change build. **If the `ncLine` index is left at 4, the dated line lands between "Topic detected:" and "Score:" on live audits — that is a FAIL, not a cosmetic difference.**

**History splices (lines 5021–5024):** the history lines are spliced in after `ncLine` in the same block. The label splice shifts every element after index 2 one place down, so any history splice index in that block MUST also move +1. My inspection did not quote the history splice indices verbatim (see §7 item 2) — the apply-hour Builder re-grounds them and moves each by +1, and states the final history order in the build report. The history section itself (content, dates, "YOUR SCORE OVER TIME") is unchanged.

### 2c. The free file — splice after the `freeLines` literal

**Location:** the free report builder in `renderResults`. The array literal (verbatim from the inspection, canonical line 5053, single-line form):

```js
var freeLines=["SEO QUICK CHECK — YOUR FREE REPORT","Hand this to whoever fixes your website, or keep it for yourself. No signup, no email wall.","","Page: "+(url||"(pasted code)"),"Topic detected: "+topic,"Score: "+score+"/100 (Grade "+grade+") — "+vt,"","HOW YOUR SCORE IS WORKED OUT:","Your score starts at 100. Points are taken off for each check your page fails, and some points are taken off for a check that is only partly done. Each area can earn this share of the 100 points:"];
```

The lines immediately before it (verbatim from the inspection): line 5051 `fullReportText=lines.join("\n");` and a two-line comment `/* the free downloadable report: score, how it is worked out, and all` / `7 fixes in full, exactly as on the page */`. There is no `var ncLine` line directly above it — `ncLine` is declared once at line 5018 and reused.

**Old text** (the splice after the literal, verbatim as inspected — `ncLine` spliced at index 6 if present, line 5054; the apply-hour Builder re-grounds the exact line):

```js
if(ncLine)freeLines.splice(6,0,ncLine);
```

**New text** — the label splice goes BEFORE the `ncLine` splice, and the `ncLine` index moves 6 → 7:

```js
if(isSample)freeLines.splice(4,0,"Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like.");
if(ncLine)freeLines.splice(7,0,ncLine);
```

**Final order in the free file, sample audit** (indices after the splice; `ncLine` is `""` for the sample so its splice does not run):

1. `SEO QUICK CHECK — YOUR FREE REPORT`
2. `Hand this to whoever fixes your website, or keep it for yourself. No signup, no email wall.`
3. (blank)
4. `Page: https://sunrisebakery.example/birthday-cakes`
5. `Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like.`
6. `Topic detected: …`
7. `Score: 60/100 (Grade C) — …`
8. (blank)
9. `HOW YOUR SCORE IS WORKED OUT:`
10. (rest of the file unchanged, in its current order)

**Final order in the free file, live audit** (no label splice runs; `ncLine` splice at its corrected index 7 lands in exactly the same place it landed before — between "Score:" and the blank line before "HOW YOUR SCORE IS WORKED OUT:", as today): byte-identical to the pre-change build. **If the `ncLine` index is left at 6, the dated line lands between "Topic detected:" and "Score:" on live audits — that is a FAIL.**

**Why this exact form:**
- Same pattern as the existing `ncLine` splice: a conditional `if(...)...splice(...)` after the literal, no change to the literal itself. The condition (`isSample`) already exists in the builders and is already branched on at line 5018 for the dated line — no new logic, no new variable.
- The label is a file line, not a page line: it never appears on the page itself, never in the dashboard, never in the 7-day plan, never in the $49 card. It does not change the score, the grade, the fixes, the suggested title/description/heading, the plan, or the history section.
- The text is a fixed string with no interpolation, so no quoting hazard. The em-dash is the Researcher's exact copy — keep it.
- The label sits directly under "Page:" in both files, before "Topic detected:" — the first thing a forwarded reader sees after the URL, in both files alike.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The $49 file builder — what follows the literal.** After the literal (line 5019) and the `ncLine`/history splices (lines 5020–5024), fixes, FULL CHECKS, suggested title/description/heading, 7-day plan, re-check and note lines are appended by pushes (lines 5025–5050) before `fullReportText=lines.join("\n")` (line 5051). None of those pushes is touched. The $49 file's "YOUR SCORE OVER TIME" section is dated per point, but only when history exists for that URL.

**The free file builder — what follows the literal.** After the literal (line 5053) and the `ncLine` splice (line 5054), area-share lines, fixes (free + locked), re-check, done-for-you and note lines are appended by pushes before `freeReportText=freeLines.join("\n")`. None of those pushes is touched. The free file has no history section.

**The dated line — UNCHANGED.** Verbatim (line 5018): `var ncLine=isSample?"":nextCheckLineFor(url);` — empty for the sample, computed next-check line for live audits. The logic is unchanged; only the splice index moves (see §2b/§2c). The sample file still carries no date — that is Researcher open question 2, a later hour's decision, not folded in (see §7 item 4).

**The word "sample" in either file's output text — ABSENT today.** My inspection found the word "sample" in neither array literal nor in any sample-specific dynamic value traced through the code (`vt` for 60–84 is "Close — a few fixes from competing"; `honestyText` for 60–84 contains no "sample"; the suggested title for the sample is "Sunrise Bakery | Fresh Bread, Cakes & Pastries in Austin"; `ncLine` is empty for the sample). The label "Sample audit" appears on the page itself (auditFor badge) but is not written into either downloaded file. This change is the first occurrence of the word in either file's output.

**Both filenames — UNCHANGED.** Both downloads set `a.download="seo-quick-check-audit.txt"` — the $49 download (`downloadFullReport`, via btnUnlock) and the free download handler (btnDownload). The $49 fineprint also states "it's a .txt file called seo-quick-check-audit.txt". The rename is Researcher open question 3, a later hour's own change — not this one.

**The handoff text — UNCHANGED.** "Download your free report and send it to whoever looks after your website — or keep it for yourself." (Researcher mirror line 4893; not re-grounded by my inspection — see §7 item 1.) It is the reason the file travels; it is not reworded.

**The sample — proves the change.** The sample audit is the audit on screen when the page loads (`runSample` on load; sample URL `https://sunrisebakery.example/birthday-cakes`), so both downloaded files are generated from the sample audit. The Checker verifies this change on the sample downloads; a live audit is needed only to prove the label hides (§6 item 3).

**The score formula — UNCHANGED.** The change adds a text line to two download builders; it takes no points and adds none. The sample score MUST still be 60 after it lands.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Score, weights 53/14/18/15, grade bands | Sample 60 maps to Grade C; no weight, threshold or score line is in the edited region. |
| Grade pill and its thresholds | Sample 60 maps to Grade C; grade thresholds unchanged (Hour 51 spec §3, `85/70/55/40`). |
| Verdict sentence and its four bands | Sample verdict "OK, but Google is missing you. Fix the 2 things below first." verbatim and unchanged. |
| Report verdicts vt/vx | Unchanged; only one line is added to each file, after "Page:". |
| All nine existing honesty lines | §1 stack, verbatim; no page line is added, removed or reworded. The stack count is unaffected. |
| "27 checks" placeholder in `#honestyLine` | Static placeholder stays a known pre-existing item; do not bundle a fix. |
| Hour 44 "START HERE" file line | Verbatim, in both files — do not reword. |
| Hour 45 dated-line rework (`ncLine` logic) | Logic unchanged (§3); only the splice index moves so the dated line keeps its place. |
| Hour 50 done-for-you file line | Verbatim — do not reword. |
| The free file's "Want these fixes done for you…" line | Verbatim — do not reword. |
| The closing "Note: this only covers the one page you checked…" line in both files | Verbatim — do not reword. |
| Both filenames (`seo-quick-check-audit.txt`) | §3; the rename is a later hour (Researcher OQ3). |
| Both download buttons and their wording | Untouched; no button text changes. |
| The handoff text | §3; verbatim. |
| The 7-day plan, the Hour 25 date line, the Hour 23 badge/card, the score verdict lines | No code path shared with the report-builder splices. |
| Learn 27, Reviews form, dashboard and its three builds, history storage key and guard logic | No code path shared with the report-builder splices. |
| Build 2 AI block, Build 3 keywords block, the drafter and its thin message, the topic chip text, `detectTopic` and its fallback order, all strips | Untouched. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised, no competitor named | The label promises nothing about Google and names no rival. It says the bakery is made-up — it does not claim the profile is claimed, complete or graded. |
| No page honesty line | The label is a file line only; the score-block stack is untouched. |
| The HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence | Stay HELD; NOT applied. |
| Hour 55 cross-tool line, Hour 56 GBP line, Hour 57 aiMention line, Hour 59 stale-preview line, Hour 60 mobile-row reword (all queued ahead) | Do not touch. See §5 for their states as found by this inspection. |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the queued changes ahead of it.** It touches two report-builder splice blocks; none of the queued lines shares either insertion point. Each queued item's state was checked against the live build (inspection `6ff04704`, build 2026-12-18T06:48:12Z, SHA `bf7a5017…`):

- **Hour 55 cross-tool line — HAS LANDED.** Present as the second honesty-line paragraph (canonical line 1360): "Another tool will give you a different number for the same page — each tool checks different things and weights them differently. Compare the fixes they agree on, and track this score against itself." It is a score-block paragraph; no shared code with the report builders.
- **Hour 56 GBP line — NOT LANDED YET (being applied as Hour 61 Job 1).** `gbpLine`: 0 hits in the whole file at inspection time. It is a score-block paragraph; no shared code with the report builders. It lands before this change and shifts the builders' line numbers by +2 — the apply-hour Builder re-grounds line numbers (see §0 note).
- **Hour 57 aiMention line — PRESENT BY FUNCTION, ambiguous by label.** No literal identifier or string `aiMention` exists in the file. The matching candidate is the per-fix AI line: `fixCardHtml` emits `<p class="ai-signal"><b>For AI assistants:</b> …` from `aiSignalFor(c)` (e.g. for the title theme, "What this does for AI: this is the first line an AI assistant reads about your page — it decides what your business is called in an answer."). The Researcher and the board both list Hour 57 as queued, but the function it describes is in the file. **The apply-hour Builder must NOT treat this as a reason to touch the fix cards** — this change does not touch them, and the Hour 57 wording question belongs to the Coordinator, not to this build. Recorded here so the Checker does not fail this build on a Hour 57 mismatch.
- **Hour 58 clock sentence — HAS LANDED.** Present as the `nextCheckLineFor` template: `return "Check again on " + fmtHistDate(addOneMonth(last.d)) + " — come back then and re-check to see your new score.";` — also appended to the history block and spliced into both report files via `ncLine`. No hardcoded date string exists; the rendered date is computed as one month after the last recorded check date. It IS the `ncLine` this spec's index adjustment protects — which is why the index move (§2b/§2c) matters: on live audits the clock sentence must keep landing in its current place.
- **Hour 59 stale-preview line — PRESENT BY CANDIDATE, ambiguous by label.** Two candidates were found and neither was supplied verbatim in the task: the Google-preview note in the serp card ("This is what your page asks Google to show — Google sometimes rewrites titles and descriptions.") and the bridge sentence immediately before the $49 order card ("Everything above is free and stays free — the $49 Fix-It Report is the same score, 7 fixes and 7-day plan in one file to keep."). The board's Hour 59 entry says Hour 59 applied Hour 54's bridge sentence, and MEMORY records Hour 59 (05:48) as the "Everything above is free and stays free" bridge — so the bridge is live, but whether it IS Hour 59's change or Hour 54's is a labelling question for the Coordinator. **This change does not touch either candidate.** Recorded so the Checker does not fail this build on a Hour 59 mismatch.
- **Hour 60 mobile-row reword — ABSENT AS LABELLED.** No string, class or id `mobile-row` exists in the file. Closest mobile texts, all present and unchanged: check label "Mobile setup (viewport)"; plainLabel "Your page isn't set up to fit phone screens" / pass form "Your page fits phone screens"; headline "Your page isn't set up to fit phone screens properly."; plan filler "Check your page on a phone" with steps "Open the page on your phone.", "Check the text is readable without zooming and the buttons are easy to tap.", "Fix anything that looks broken or hard to read." **The exact expected wording for Hour 60 was not supplied — the apply-hour Builder must get it from the Coordinator before treating Hour 60 as landed or queued.** It does not block this change: no mobile-row text is in either report builder.
- **Hour 53 progress sub-line — HAS LANDED.** Present verbatim in the hero form progress block: "We read the public page's code and check what it shows. Usually a few seconds — slower sites can take up to a minute." It is a progress-block paragraph; no shared code with the report builders.
- **Hour 54 bridge sentence — HAS LANDED (as the teaser reword).** Teaser paragraph: "Sunrise Bakery is a sample site, not yours. Its score, all 7 fixes and 7-day plan are shown below, so you can see exactly what one link gets you." It is a hero paragraph; no shared code with the report builders.
- **Queue discipline still applies:** per the Researcher and the board, this change queues AFTER Hour 60's mobile-row reword (full queue: Hour 55 cross-tool → Hour 56 GBP → Hour 57 aiMention → Hour 59 stale-preview → Hour 60 mobile-row reword → this change; Hour 58's clock sentence has LANDED). The queue is process discipline, not a technical dependency — the surfaces are independent (report builders vs score block vs fix cards vs serp card vs progress block). If Hours 57/59/60 never land, this label still applies unchanged — it does not need any of them.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one new label splice in the $49 builder (§2b) with the `ncLine` index moved 4 → 5, and (b) one new label splice in the free builder (§2c) with the `ncLine` index moved 6 → 7 — plus the history-splice index moves in the $49 block (§2b, stated by the Builder). Nothing else in the file changed — no CSS added, no existing line reworded, no weight or score formula touched, no filename changed.
2. **Label present, verbatim, in BOTH downloaded files from the sample audit** (Sunrise Bakery 60/100, Grade C — the sample DOES prove it, because both files are generated from the sample audit on page load): `Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like.` — captured from the actual downloaded files, not only from the source.
3. **Label directly after the "Page:" line in each file, before "Topic detected:"** — in the $49 file as the 3rd line, in the free file as the 5th line (§2b/§2c final orders). Any other position is a FAIL.
4. **Both files otherwise byte-identical to the pre-change build except the one added line each** — the Builder states the diff line count; the Checker verifies no other line moved, including the START HERE line, the dated line, the history section and the closing Note. **On a live audit both files must be byte-identical to the pre-change build, including the dated line's position** — the `ncLine` index moves exist precisely to keep it there. If a live audit cannot run (sandbox blocks the live fetch), the Checker verifies by code reading that both label insertions sit inside an `isSample` branch and records the live-download proof as outstanding, not as a pass.
5. **Label ABSENT from both files on a live audit** (the Builder picks a real site and records both downloads — same standing limitation as item 4: if a live audit cannot run, code-reading verification plus an outstanding-proof note, not a pass).
6. **Sample intact** (60/100, Grade C, 26 checks 4/10/12, +6/+8, $49 once) — the score MUST still be 60, since this change takes no points and adds none; **score weights unchanged** (53/14/18/15).
7. **390px:** no page change, so no new overflow risk — confirm 0px overflow as a regression check only.
8. **No new input, no email/account/signup wording, no link, no promise, no date anywhere in the new line; $49 card wording verbatim and unchanged; no claim the profile is claimed, complete or graded.**
9. **Filenames unchanged** (`seo-quick-check-audit.txt` for both — the rename is a later hour, Researcher OQ3).
10. **Queue state:** Hours 55/53/54/58 lines intact as landed (§5); Hour 56 GBP line intact if it landed first (Job 1 of Hour 61); Hours 57/59/60 in the states recorded in §5 — this build must not introduce, remove or reword any of them. `noChangeLine` intact (landed, §1).
11. **Builder re-verified the anchors against the live artifact first** (anchor on the verbatim `lines`/`freeLines` array text and the `ncLine` splice lines, not on line numbers — Hour 61 Job 1 lands first and shifts every line number below by +2, and the Researcher's mirror line numbers are from a re-synced mirror) and re-ran the §5 absence/presence checks by grep, since this spec's grounding used captured source, not a live-browser run.

## 7. Open items / things that did not ground cleanly

1. **Two Researcher line citations not re-grounded by my inspection.** The Researcher cited the sample URL at mirror line 5513 (`SAMPLE_URL`) and `analyze(…,false,true)` at mirror line 5528 (`isSample=true`), and the handoff text at mirror line 4893. My inspection did not re-ground any of the three. The apply-hour Builder confirms them; none is an insertion anchor, so none blocks this spec.
2. **History splice indices not quoted verbatim by my inspection.** The inspection reported history lines spliced in at lines 5021–5024 in the $49 block but did not quote their exact splice indices. The label splice shifts every later index +1, so the apply-hour Builder MUST re-ground each history splice index and move it +1, and state the final history order in the build report. If any history splice index is not moved, the history section lands one line early in the $49 file on live audits — a FAIL the Checker catches under §6 item 4.
3. **"Stack stays at eight" is wrong — the stack is nine.** The Researcher's placement note says the honesty-line stack stays at eight; my inspection counted nine (Hour 55's cross-tool line has landed). This change adds no page line, so the count is unaffected — but the "eight" figure must not be cited. After Hour 61 Job 1 lands, the stack is ten.
4. **The sample file is still undated (Researcher open question 2).** The dated line is deliberately empty for the sample (`var ncLine=isSample?"":nextCheckLineFor(url)`), so the sample file carries no date of any kind. The label stops the file being read as real; the date question (the day it was downloaded, or the day the example was written?) needs a decision and a date source that exists for the sample. Recommended: a later hour's own change, not folded into this label — inventing a date would be a new dishonesty.
5. **The shared filename (Researcher open question 3).** Both files download as `seo-quick-check-audit.txt`, so the $49 download overwrites the free one in the same folder (or sits beside it as `seo-quick-check-audit (1).txt`). Recommended: a later hour's own change — rename the $49 file (for example `seo-quick-check-audit-full.txt`) so both can sit in one folder and be compared. It changes what every instruction, screenshot and block update calls the file, so it needs its own Checker look at both downloads, not a fold-in here.
6. **One file or three (Researcher open question 4).** GEO-Score splits one audit into a PDF, an LLM-ready Markdown file and a copywriter brief; our one `.txt` serves the owner, the developer and the record-keeper with the same text. Recommended: a later hour's question, not a build — a split needs a decision on formats (PDF needs a generator the static page does not have) and on what the $49 file keeps exclusive. The label comes first.
7. **WBA's third stamp — no reference number.** WBA labels its example with label + date + reference number. This hour adds the label only; no reference-number scheme exists for our file. A later hour's decision, not folded in.
8. **The $49 file's score-history section has still never been seen downloaded (Hour 41 open question 2, still open).** The label change touches the same builder, so the apply-hour Checker should note — not prove — whether the history section appears in the sample's $49 download, and record it honestly. A live $49 download check is still owed, by Ayoub on his own site if the sandbox cannot run it.
9. **No live-browser render or download was performed in this spec's grounding.** The sample-download proof and the live-audit absence proof are both outstanding until the apply hour captures them (§6 items 2, 4, 5). The claim that the sample file is forwarded as a real audit rests on the handoff text and on the file's own content, not on an observed forward.
10. **Hour 57 / Hour 59 / Hour 60 labelling is ambiguous (see §5).** Hour 57 is present by function with no `aiMention` identifier; Hour 59 matches two candidates and the bridge's hour attribution is disputed between the board (Hour 54's bridge, applied in Hour 59) and MEMORY (Hour 59's bridge); Hour 60 has no literal match and its exact expected wording was never supplied. These are Coordinator questions, not this build's defects — but the apply-hour Builder must get Hour 60's expected wording before treating it as landed.
11. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T06:48:12–14Z + SHA-256 `bf7a5017…f1c4b4` + build id `f68bdeef-12f8-4249-85df-ce17d6aa8553`, not by a v-number. The board calls the public link v89; the apply-hour Builder should re-ground against the then-live build (which will be the post-Job-1 build, not this one).
12. **Public link state not verified.** The inspection did not re-verify the public-link (muse.ai) served version, and no live-browser run was available to the inspection subagent. The public link is a separate share step; do not claim it shows this build until it is re-shared and checked.

## 8. Sources

- Researcher: `hidden_files/hour-61-competitors-research.md` (one concrete change, queued after Hour 60's mobile-row reword; open questions 1–5 carried in §0/§7 — with the §7 item 3 stack-count correction and the §5 queue-state corrections).
- Board: `hidden_files/team-board.md` (Hour 61 entry; queue: Hour 55 cross-tool → Hour 56 GBP → Hour 57 aiMention → Hour 59 stale-preview → Hour 60 mobile-row reword → this change; Hour 58's clock sentence LANDED).
- Live ground: inspection `6ff04704-1980-4aa8-9464-d8c29bbab8a6` (build 2026-12-18T06:48:12Z, SHA `bf7a5017…`, build id `f68bdeef-12f8-4249-85df-ce17d6aa8553`).
- Prior art: Hour 56 spec (`hour-56-build-spec.md`) — style model, and its GBP line is Job 1 of this hour (§5); Hour 51 spec (`hour-51-build-spec.md`) — the conditional hidden-line shape; Hour 44/45 specs — the report-file change precedent (START HERE line, dated-line rework, `ncLine` splice pattern this change copies).
