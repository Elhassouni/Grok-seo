# Hour 25 — Checker note (SPEC ONLY)

Date: 2026-12-16 ~20:05. Checker: Hour 25 Checker (subagent).
Spec checked: `hidden_files/hour-25-next-check-date-spec.md` ("Your next check" date line).
Grounding mirror: `~/workspace/ts-spaces/seo-quick-check/index.html` — **4,166 lines at check time, NOT 4,111** as the spec says. The mirror drifted +55 lines since the spec was written (Build 3 work landed in between). Every anchor below was re-grounded by hand this hour.
Artifact: NOT touched this hour (Build 2 lock / Build 3 in progress). Nothing new rendered — **no screenshots exist for this hour**. This is a SPEC ONLY check, not a live-build PASS.

## Verdict: PASS (SPEC ONLY)

The spec is correct, complete, grounded and safe to apply after Build 2 is Checker-signed PASS (and after the Build 3 FAIL in flight is resolved — the spec touches only `historyBlockHtml` and the two report strings, so it does not depend on Build 3, but no artifact edit should start while a FAIL is open). Seven anchor line numbers drifted and two report-wiring numbers point at the wrong code — all listed as mandatory corrections below; the spec's own §0 intro + §10 step 1 already require the applying agent to re-ground every anchor before editing, so the corrections are recorded here for that step, not as a defect in the spec's logic.

## 1. §0 anchors — verified line by line against the 4,166-line mirror

| Anchor | Spec says | Mirror now | Verdict |
|---|---|---|---|
| History storage key | 2378, `var HISTORY_KEY="sqc-history-v1",HISTORY_MAX=24;` | 2378, verbatim | CORRECT |
| `historyKeyFor(url)` | 3079, lowercase, strips protocol/`www.`/trailing slashes, empty → `"sample"` | 3079, verbatim as quoted | CORRECT |
| `loadHistory()` / `saveHistory()` | 3083 / 3086, try/catch, `null` when blocked | 3083 / 3086, verbatim | CORRECT |
| `recordHistoryPoint(url,score,checks)` | 3092, point `{d:"YYYY-MM-DD", s:score, f:[...]}`, skips same-day same-score same-fails | 3092, verbatim; dedupe confirmed in the body (`sameDay&&sameScore&&sameFails` → skip) | CORRECT |
| `fmtHistDate(dstr)` | 3109, `"16 Dec 2026"` shape | 3109, exists; short-month format confirmed | CORRECT |
| `historyBlockHtml(url)` | 3127, `<div class="history-block"><h4>Your score over time</h4>` | 3127, verbatim | CORRECT |
| Storage-blocked empty state | 3131–3132, quoted text | 3131–3132, verbatim | CORRECT |
| No-checks empty state | 3135–3137, quoted text + "Saved on this device only" note | 3135–3137, verbatim | CORRECT |
| Return with chart + guard + saved note | 3181–3182, quoted return | 3181–3182, verbatim | CORRECT |
| `historyBlockHtml` called from dashboard | 3472, `html+=historyBlockHtml(st.url);` inside `renderDashboard()` | **3527** (`renderDashboard` starts 3507) | STALE — moved +55 |
| `recordHistoryPoint` call site | 2831, unconditional, right after `auditState` | 2831, verbatim | CORRECT |
| `auditState` object | 2830, no `isSample` flag | 2830, verbatim; no `isSample` field | CORRECT |
| Sample URL | 3932, `var SAMPLE_URL="https://sunrisebakery.example/birthday-cakes";` | **3987**, verbatim | STALE — moved +55 |
| Sample audit run | 3947, `analyze(SAMPLE_HTML,SAMPLE_URL,"Sunrise Bakery · sunrisebakery.example/birthday-cakes",false,true);` | **4002**, verbatim | STALE — moved +55 |
| 7-day plan heading | 1389, `<h3 id="planHeading">Your 7-day plan — one small job a day</h3>` | 1389, verbatim | CORRECT |
| Day 7 filler | ~3630, `"Re-run this audit and note your new score"` | **3688**, verbatim | STALE — moved +58 |
| Re-check prompt | 1357–1359, quoted text | 1357–1359 (1357 `<div>`, 1358 the `<p>`, 1359 button), verbatim | CORRECT |
| Full report text | ~3643 (`lines`), score line `"Score: "+score+"/100 (Grade "+grade+") — "+vt` | **3695**, verbatim; order confirmed: score line → `"Intent: "+intent.label` | STALE line, CORRECT content |
| Free report text | ~3665 (`freeLines`), same score line | **3718**, verbatim; order confirmed: score line → `""` → `"HOW YOUR SCORE IS WORKED OUT:"` | STALE line, CORRECT content |
| Report download wiring | 3557, 4025, `lastReport=full?fullReportText:freeReportText;` | **WRONG NUMBERS**: 3557 is `var list=all[key]\|\|[];` inside `renderDashboard`; 4025 is `if(!lastTop3)return;`. Actual wiring: `lastReport=…` at **3612** (inside `updateHandOff`, nested in `analyze()`); joins at **3714** (`fullReportText`) and **3743** (`freeReportText`) | STALE + MISPOINTED — see correction below |

Drift pattern: everything below ~3100 moved +52 to +58 lines, consistent with Build 3 code landing above those anchors. The quoted content is correct everywhere; only line numbers moved.

### Correction — report wiring (the one anchor that mispoints, not just drifts)
The spec's underlying claim is TRUE: both report strings are built inside `analyze()` (function spans mirror 2379–~3748; `updateHandOff` at 3605 is nested inside it), AFTER the history point is recorded at 2831 — so the just-saved point IS the last point when the report text is built. But the cited lines 3557 and 4025 do not contain report wiring at all. The applying agent must use **3612** (`lastReport=full?fullReportText:freeReportText;`), **3695** (`lines`), **3714** (join), **3718** (`freeLines`), **3743** (join). Do not edit at 3557 or 4025.

## 2. §0a grounding correction — VERIFIED TRUE (Builder's correction stands)

The research's "the sample audit shows nothing" is wrong as written, and the spec's correction is right:
- `analyze()` records unconditionally at mirror 2831: `recordHistoryPoint(url,score,checks);` — no `isSample` check, no sample branch.
- The sample runs through `analyze()` at mirror 4002 with `isSample=true` (5th argument): `analyze(SAMPLE_HTML,SAMPLE_URL,"Sunrise Bakery · sunrisebakery.example/birthday-cakes",false,true);`
- `historyKeyFor(SAMPLE_URL)` normalises to `sunrisebakery.example/birthday-cakes` (verified against the function at 3079: lowercase, strip protocol, strip `www.`, strip trailing slashes).
- `auditState` at 2830 carries NO `isSample` flag — confirmed verbatim.
- `isSample` IS in scope as a parameter of `analyze()` (signature at 2379: `function analyze(html,url,label,isLive,isSample,robots)`), so the report-side gate in §0a (use the existing `isSample` parameter in the report builder) is implementable as specified, and the dashboard-side gate (URL-key comparison inside `historyBlockHtml`) is implementable as specified. The spec's "Do NOT add an `isSample` field to `auditState`" instruction is correct and necessary.
- Consequence confirmed: without the gate, the next-check line WOULD appear on the sample dashboard after the demo unlock. The gate is load-bearing, and Checker target (a) must test it first at apply time.

## 3. Date rule — VERIFIED

- History point shape supports it: point is `{d:"YYYY-MM-DD", s:score, f:[...]}` (mirror 3092–3104); `d` is built from the local date at record time. Per-site keying via `historyKeyFor` confirmed (3083–3086, object keyed by normalised URL).
- "Last saved check + 7 days, never from today at render" is implementable from the stored point's `d` alone. Stability between visits follows from the stored date not changing.
- Weekday verified independently with `date -d`: **Wednesday 16 December 2026 → Wednesday 23 December 2026**. The spec's example copy is correct.
- Rollover verified independently with `date -d`: 30 December 2026 (Wednesday) + 7 = **Wednesday 6 January 2027**; 28 December 2026 (Monday) + 7 = **Monday 4 January 2027**. Matches spec target (j). The suggested `fmtNextCheckDate` code (`new Date(Date.UTC(+parts[0],+parts[1]-1,+parts[2]+7))`) handles rollover correctly — `Date.UTC` normalises day 37 of December to 6 January — and UTC arithmetic cannot be moved by daylight-saving shifts.
- Same-day identical re-check: `recordHistoryPoint` skips it (sameDay + sameScore + sameFails), so the date stays put — the spec's "honest behaviour" claim is correct. Note: a same-day re-check with a DIFFERENT score/fails appends a new point with the SAME `d`, so the computed date still does not move — also honest, and worth an explicit apply-hour test (added target (m) below).

## 4. Report surface — VERIFIED

- The report has NO history section and NO score-history section: confirmed — `lines` (3695) goes straight from the score line to `"Intent: "` then `"WHAT THIS SCORE MEANS:"`; `freeLines` (3718) goes straight from the score line to `""` then `"HOW YOUR SCORE IS WORKED OUT:"`. No `history` string appears in either array.
- Both free and full reports DO have the score line, identical text: `"Score: "+score+"/100 (Grade "+grade+") — "+vt`. Confirmed in both arrays.
- "Directly under the score line in both reports" is workable: full report inserts after the score element and before `"Intent: "+intent.label`; free report inserts after the score element and before the `""` blank line. Both insertion points exist and are unambiguous.

## 5. Internal consistency — VERIFIED

- Placement vs mirror structure: the non-empty history branch returns at 3181–3182 (`return head+svg+'<ul class="history-list">'+items+'</ul>'+guard+'<p class="history-saved">…</p></div>';`). Appending the line after the `<p class="history-saved">` note and before `</div>` makes it the last element, after chart, dated list, guard and saved note — exactly as §4 specifies. The two empty-state returns (3131–3132, 3135–3137) are separate branches and are untouched by editing only the 3181–3182 return. Consistent.
- Two surfaces agreeing from one computed date: achievable — one shared helper (`fmtNextCheckDate` + `nextCheckLineFor(url)`) used by both surfaces, as §4 requires. One caveat for the apply hour: the two surfaces use DIFFERENT gate mechanisms for the same fact (dashboard: URL-key comparison; report: `isSample` parameter). They agree by construction for the sample (sample URL key ↔ `isSample=true` are the same audit), but the Checker must test both surfaces on the sample explicitly — target (a) already does this.
- No contradiction with the re-check prompt: the prompt (1357–1359) stays untouched per §5, and the line names the 7-day plan's finish date, not a Google timeline. The spec correctly flags that any perceived contradiction is a Coordinator decision, not a Builder rewording.

## 6. Sample safety — VERIFIED

The spec's entire edit surface is: one helper function + one line in the history-block return (3181–3182) + one line in each report builder + two gates. It touches no scoring, no weights, no fixes, no $49 wording:
- Weights 53/14/18/15 confirmed present in the mirror at 1716/1721 (`"53 + 14 + 18 + 15 = 100"`); the spec does not touch them.
- $49 wording confirmed at 1375 (`"$49 once. No subscription, no trial, no card stored, no auto-renewal …"`); the spec does not touch it.
- Free +6/+8 and the 2-free/5-locked split are untouched by any specified edit. Sunrise Bakery 60/100 Grade C is untouched except for the gated line, which the §0a gate keeps off the sample entirely.

## 7. One-link rule — VERIFIED

No new input, email, keyword, description, location or signup field anywhere in the spec. §1 and §6 state this explicitly; the edit surface contains none. The line is a label computed from history that already exists.

## 8. Checker targets (a–k) — RIGHT TARGETS, with four additions

Targets (a)–(k) as specified are the right targets for the apply hour. Gaps spotted, added here for the apply hour:

- **(l) Malformed-date guard (NEW).** A history point with a missing or unparseable `d` must show NO line, no error, and no garbled text (e.g. never "undefined NaN undefined" from the formatter). Spec §2.5 states the rule; the apply hour must test it by hand-editing a stored point's `d` in devtools. The suggested `fmtNextCheckDate` has no validity check of its own — the caller (`nextCheckLineFor`) must validate `d` against `YYYY-MM-DD` before formatting.
- **(m) Same-day different-score re-check (NEW).** A re-check on the same day with a different score/fails appends a point with the same `d` — the line's date must NOT move. Distinct from target (c)'s later-date move.
- **(n) Pasted-code audit is NOT gated out (NEW).** A paste with no URL normalises via `historyKeyFor` to the fallback key `"sample"` — which is NOT the same as `historyKeyFor(SAMPLE_URL)` (`sunrisebakery.example/birthday-cakes`), so the sample gate must NOT suppress the line on a real pasted-code audit. Test: paste a real page's HTML with no URL, confirm the line appears.
- **(o) Second audit in the same page load replaces the line (NEW).** Auditing site B after site A in one load must show B's date, never A's — the line must be recomputed per audit, not cached from the first render. (Target (e) covers two sites across visits; this covers the same-load case, matching the Hour 24 checker's stale-clear precedent.)

## 9. Open questions (§9) — NOTED, NOT DECIDED

All four remain OPEN with the Researcher's recommendations noted and no Coordinator decision recorded:
1. Queue position (apply after Build 2 PASS, in whatever order the Builder finds cleanest).
2. Surface (dashboard only this hour; re-check prompt untouched).
3. Report inclusion (include under the score line — grounded: a score line DOES exist in both reports, no history section).
4. Wording (keep "that's when your 7-day plan finishes").
The Coordinator decides; the applying agent follows the recommendations unless a different decision is posted before the apply hour. This Checker makes no decision on any of them.

## Caveats

- SPEC ONLY: the artifact was not touched this hour and nothing new rendered. No screenshots exist for this hour. The live checks (desktop + 390px screenshots, targets (a)–(o)) are still owed in the apply hour, after Build 2 is Checker-signed PASS and anchors are re-grounded — the mirror moved +55 lines during this single hour, so re-grounding is not optional.
- Build 3 is in FAIL re-check state at the time of this note (Build 3 Checker ~20:00, two defects in `kwPagePhrases`); the Hour 25 apply must not start an artifact edit while that FAIL is open, even though the spec itself is independent of Build 3.
- The mirror, not the preview artifact, was the grounding source (artifact.inspect unavailable in subagent sessions) — a browser-capable agent should still screenshot-confirm on the preview build at apply time.
- No message to Ayoub this hour (block update due after Hour 28).
