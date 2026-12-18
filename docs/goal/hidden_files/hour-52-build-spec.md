# Hour 52 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 52 (fourth hour of the Hours 49–52 block). **Date:** Thursday 2026-12-17.
**Topic:** Build/test/launch, deeper — the re-check that adds nothing: a same-day identical re-check adds no new dated dot to the history and tells the owner nothing (Researcher: `hour-52-build-test-launch-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one conditional honesty line (`id="noChangeLine"`, `.score-honesty-line` style, directly after the Hour 46 guessed-topic line), shown only when a LIVE re-check finds nothing new since the owner's last check today. No score/points/price/input change; no new fetch, link, email or signup; the dedupe itself is untouched.

## 0. Judgement calls the Builder made — read this first

Five calls, each one-word-overridable by the Coordinator:

1. **Placement stays in the score area, after `#guessedTopicLine` — NOT in the history block.** The grounding inspection's recommended modification was to pass the skipped flag into `renderDashboard()`/`historyBlockHtml()` so the line shows in the history area. That was considered and NOT adopted: the History tab is not the default dashboard tab, and the owner looks at the score after a re-check, not at a hidden tab (Researcher finding 1, grounding §2). The line goes where the owner is already looking — the score block — using the honesty-line pattern. If the Coordinator overrules this, the whole §2 changes (the render would move into `historyBlockHtml`, after the record call, and the Checker targets in §6 change with it). Do not improvise the other way in the apply hour.
2. **The `isLive` gate is load-bearing and stays exactly as specified.** The sample audit also calls `recordHistoryPoint` (line 3546 is unconditional in `analyze`), and the sample re-runs on every page load — so on a repeat visit the same day the sample's own point is skipped by the dedupe. Without the `isLive` gate the line would show on the sample, where no owner re-checked anything. The gate is the only thing separating "owner re-checked" from "page re-loaded". Do not drop it, and do not replace it with an `isSample` check (the gate must be positive: live only).
3. **The set/hide logic goes immediately after the `recordHistoryPoint` call (line 3546) — NOT in the render block at 3273–3275.** The render block runs BEFORE the recorder is called (inspection-confirmed order: render → suggestions/steps/issues/auditState → record → renderFree/renderLocked/tiers/plan/renderDashboard). Putting the set in the render block would read a return value that does not exist yet. This is the one ordering trap in this build; the apply-hour Builder must not "tidy" the new lines up into the render block next to the guessed-topic set.
4. **Adjacency with Hour 51's low-score line (see §5).** Both lines are specced directly after `#guessedTopicLine`. Coordinator's rule (Researcher open question 2): whichever lands second goes after the first; both can show together on a same-day identical re-check of a <40 site, low-score first, no-change second. This spec writes the insertion as "directly after `#guessedTopicLine`, or directly after `#lowScoreLine` if Hour 51 has landed first" — the apply-hour Builder checks which is present and inserts accordingly, and does not re-spec the order.
5. **The line does NOT go into the report files.** Neither the $49 file nor the free file gets this line. The re-check happens on the page, and the line is about a check that just ran; a downloaded file cannot know whether the re-check that produced it was a skip. Same reasoning as Hour 51 (§0 call 4).

One further note: the inspection worker that grounded this spec suggested applying the Hour 47–52 queue as a combined edit in its recommended modification (hero teaser, "27 checks", Hour 48 and Hour 50 lines). That is **not** adopted — the board's queue discipline is one change at a time with two-Checker sign-off each, Hour 50's done-for-you line is gated on Ayoub's approval, and the teaser/"27 checks" fixes are separate hours' changes. This spec covers the Hour 52 line only.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `d3fa9516-91ca-4718-85be-9824b809a7e9` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id or its verdict — all anchors below were re-grounded by this inspection, and cross-checked against the local mirror by mechanical grep (see below).
- **Live build in the bundle:** built **2026-12-17T22:53:03.197195543+00:00** (`.space-build/manifest.json`) / **2026-12-17T22:53:04.258091508+00:00** (`.space-build-cvm/manifest.json`, same `source_standard_sha256`), content SHA-256 **`36e8760279a683ce2e66592860b357ca3e9039a072150115c27a51d0ace06f27`**, current build id **`c4caab01-8c96-4612-99c2-5a227517b46f`**. Canonical `index.html` is **5,527 lines** (mirror `wc -l`; the inspection's chunked read counted 5,528 — a one-line counting difference, content anchors agree). This is the build the task named as the post-Hour-52 build (Hour 47's failed-read error reword landed) — verified, not assumed.
- **Mirror cross-check:** `~/workspace/ts-spaces/seo-quick-check/index.html`, 431,232 bytes, modified 2026-12-17 22:51 (the Researcher's mirror was 430,905 bytes at 21:51 — the +327 bytes is the longer Hour 47 error string). Every anchor in §2–§3 was confirmed in the mirror by mechanical grep/sed as well as by the inspection's chunked read. Where the two disagree, §7 says so.
- **Version label gap (recorded honestly, same as Hours 44–51):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89 and this preview build is the Hour 52 build. Do not cite any other v-number until a version marker exists in the build.
- **Line-number note:** the inspection read the build in 50KB chunks and its read tool returned no line numbers, so **no line numbers are cited from the inspection at all**. Line numbers below come from the mirror (`wc -l` 5,527) and agree with the Researcher's mirror line numbers. **The apply-hour Builder must re-ground line numbers against the then-live build and must not apply by line number alone — anchor on the unique code text.**
- **Sample state (inspection + latest harness render, audit 2026-12-17T22:53:04Z document-text.txt):** Sunrise Bakery, 60/100, Grade C, 26 checks (4 to fix, 10 to improve, 12 already good), verdict "OK, but Google is missing you. Fix the 2 things below first.", "60 → about 74 once your free fixes are done.", score-how "53 + 14 + 18 + 15 = 100". No hard-coded 60 or 26 in the code — score and check count are computed by `analyze()`.
- **Absence-evidence caveat (honest, and stronger than Hour 51's):** the inspection's absence claims are "probable" (chunked source reads, no byte-level grep, one Learn-lessons span ~lines 2199–2400 not fully read). The mirror greps in this spec ARE byte-level (`grep -c` over the whole 5,527-line file): `noChangeLine` 0, `lowScoreLine` 0, "Yours to keep" 0, "done for you"/"done-for-you" 0, old error string 0. Absence for those five strings is confirmed by grep, not probable. The one gap that remains is the inspection's unread Learn span — a queued line hiding there is implausible (all queued lines live on the score block, order card, hero, or report builders) but not grep-excluded by the inspection alone; the mirror grep covers it.
- **SHA discrepancy (unresolved, recorded honestly):** the Hour 47 edit's completion record reported a different content SHA (`0fd66085…`) from the manifest and this inspection (`36e87602…`). The manifest and the inspection agree, and the mirror manifest repeats `36e87602…` as `source_standard_sha256`, so `36e87602…` is treated as authoritative here. The `0fd66085…` figure is unexplained — possibly the builder's hash of a different artefact — and the apply-hour Builder should not cite it. See §7 item 6.

## 2. The change — exact old text / new text (verbatim)

The change touches exactly two places. Nothing else.

### 2a. The new paragraph — directly after the guessed-topic line

**Location:** the verdict card's honesty-line stack. The six `.score-honesty-line` paragraphs today, in order, verbatim (static text; the first, fourth and sixth are set/emptied at render — see §3):

1. `id="honestyLine"` — Hour 36 honest counts: "This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to." (static placeholder; runtime overwrite sets it from `checks.length` — see §3. The static "27 checks" vs rendered 26 is pre-existing, §7 item 3.)
2. Hour 33 "doesn't check" line: "This audit doesn't check your rankings, traffic or backlinks. A brand-new site has none of those yet — those numbers live in Search Console, free, once people start visiting."
3. Hour 38 third honesty line: "A perfect score would still mean no visitors on day one — the score says Google can read your page, not that anyone is searching for it."
4. `<p class="score-honesty-line" id="thinPageLine" hidden></p>` — Hour 39 thin-page line (empty, hidden in static HTML).
5. Hour 43 "Do this first" line: "Do this first: start with fix 1 below — it wins back the most points. Then re-check your site and watch the score move."
6. `<p class="score-honesty-line" id="guessedTopicLine" hidden></p>` — Hour 46 guessed-topic line (empty, hidden in static HTML). It is the **last** honesty line in the verdict card, immediately after the "Do this first" line and before the closing `</div>` of the verdict card, followed by the "What happens next" and "If Google doesn't show your pages yet" blocks. Mirror line 1362.

**New paragraph** (verbatim — copy exactly, including the `hidden` attribute; no new CSS, the `.score-honesty-line` style already applies at mirror line 876):

```html
        <p class="score-honesty-line" id="noChangeLine" hidden></p>
```

Inserted directly after the guessed-topic line — or directly after `#lowScoreLine` if Hour 51's line has landed first (§5, §0 call 4) — inside the same score block, before the closing `</div>` and the "What happens next" strip.

### 2b. The render set — in `analyze()`, immediately after the `recordHistoryPoint` call

**Location:** inside `function analyze(html,url,label,isLive,isSample,robots,sitemap,pageHeaders){`. The call site as it stands (verbatim, from the inspection and the mirror, line 3546):

```js
  recordHistoryPoint(url,score,checks);
```

A bare call — the return is discarded. Before it is the `auditState` literal; after it is the `orderIssuesBullet` text assignment ("Your score over time — every check you've run, dated, in one file. It's the proof the fixes worked.").

**New lines, replacing that one bare call** (verbatim — copy exactly):

```js
  var histRec=recordHistoryPoint(url,score,checks);
  if(isLive&&histRec&&histRec.skipped){$("noChangeLine").hidden=false;$("noChangeLine").textContent="This check found nothing new since your last check today — same score, same fixes still to do — so no new dot was added to your history. Fix something above, then re-check and the line will move.";}else{$("noChangeLine").hidden=true;$("noChangeLine").textContent="";}
```

**Why this exact form:**
- Same pattern as the thin-page and guessed-topic lines: hidden element, text set at render, `hidden` removed only when the condition holds; the `else` branch clears both, so a later audit on the same page load never leaves a stale line showing (a re-check that stores a new point hides the line again by itself).
- `isLive` is already a parameter of `analyze()` (see §3) — no new variable, no new function. `histRec` is the only new variable, and it holds the recorder's own return value.
- The text is a fixed string (no interpolation), so no quoting hazard. The em-dashes are the Researcher's exact copy — keep them.
- Rendered text (verbatim): `This check found nothing new since your last check today — same score, same fixes still to do — so no new dot was added to your history. Fix something above, then re-check and the line will move.`
- The text says "today" because the skip condition guarantees same-day by construction (see §3); no date is hard-coded and no date formatting is needed.
- **NOT in the render block at 3273–3275** (§0 call 3): that block runs before the recorder is called, so the return value does not exist there yet. The set must sit at line 3546, immediately after the call it reads.
- The condition reads `histRec.skipped` only after `histRec` exists — `recordHistoryPoint` returns `{stored:false}` (no `.skipped`) when `loadHistory()` is null, and `{stored:ok,point,prev}` on a store; both fall through to the `else` branch and hide the line, which is correct: a failed history load and a stored point are both "not a skip".

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The recorder — `recordHistoryPoint`, mirror lines 3817–3833 (verbatim, from the mirror and the inspection):**

```js
  function recordHistoryPoint(url,score,checks){
    var all=loadHistory();if(all===null)return{stored:false};
    var key=historyKeyFor(url),list=all[key]||[];
    var fails=failingKeys(checks);
    var today=new Date();var dstr=today.getFullYear()+"-"+("0"+(today.getMonth()+1)).slice(-2)+"-"+("0"+today.getDate()).slice(-2);
    var prev=list.length?list[list.length-1]:null;
    var sameDay=prev&&prev.d===dstr;
    var sameScore=prev&&prev.s===score;
    var sameFails=prev&&prev.f&&prev.f.length===fails.length&&prev.f.every(function(k,i){return k===fails[i]});
    if(sameDay&&sameScore&&sameFails)return{stored:true,skipped:true};
    var point={d:dstr,s:score,f:fails};
    list.push(point);
    if(list.length>HISTORY_MAX)list=list.slice(list.length-HISTORY_MAX);
    all[key]=list;
    var ok=saveHistory(all);
    return{stored:ok,point:point,prev:prev};
  }
```

`HISTORY_KEY="sqc-history-v1"`, `HISTORY_MAX=24` (mirror line 3037). The skip fires only when all three hold: same day, same score, same failing-check list (element-by-element). Anything else — a different score, a different failing list, or a different day — stores a new point. **Do not touch this function or its dedupe logic** — the skip itself is correct and stays.

**The `isLive` gate and `lastLiveUrl` — in `analyze()` (verbatim, from the inspection and the mirror):**

```js
function analyze(html,url,label,isLive,isSample,robots,sitemap,pageHeaders){
```

Mirror line 3225: `lastLiveUrl=isLive?(url||""):"";` (followed by `lastShareUrl=url||"";` and `lastShareScore=score;`). The live call passes `true`; the sample call passes `false` with `SAMPLE_URL` `https://sunrisebakery.example/birthday-cakes`. The sample re-runs on every page load (`runSample(false)` on load), so on a repeat visit the same day its own point is skipped by the dedupe — which is why the `isLive` gate is load-bearing (§0 call 2).

**The re-check handler — mirror lines 5510–5518 (verbatim, from the mirror):**

```js
  var r=e.target.closest?e.target.closest('[data-action="recheck"]'):null;
  if(!r)return;
  window.scrollTo({top:0,behavior:"smooth"});
  if(lastLiveUrl){
    $("siteUrl").value=lastLiveUrl.replace(/^https?:\/\//,"");
    $("btnAudit").click();
  }else{
    $("siteUrl").value="";
    $("siteUrl").focus();
  }
```

All three re-check controls share `data-action="recheck"` and funnel into this one handler: `#btnRecheck` "Re-check after fixing" (mirror line 1457), the dashboard "Check again" link (line 4284), and the all-done panel "Re-check after fixing" link (line 4597). The handler re-runs a full fresh audit of the same link — a full live read, about 4 Microlink calls (Researcher finding 2). **Untouched by this change.**

**The guessed-topic render set — mirror line 3275 (verbatim, from the mirror):**

```js
  if(topicGuessed&&wc>=40){$("guessedTopicLine").hidden=false;$("guessedTopicLine").textContent=topic==="Your Service"?"We couldn't tell what this page is about, so we used 'Your Service' as a stand-in — the topic checks below are grading that guess, not your business. Write one clear sentence about what you sell, then re-check.":"We guessed your page is about '"+topic+"' from one word in your page address or title — if that's wrong, the topic checks below are grading the wrong thing. Write one clear sentence about what you sell, then re-check.";}else{$("guessedTopicLine").hidden=true;$("guessedTopicLine").textContent="";}
```

This render block (lines 3273–3275, including the `honestyLine` overwrite and the `thinPageLine` set) runs **before** the `recordHistoryPoint` call at line 3546. Order inside `analyze()` (inspection-confirmed): render → suggestions/steps/issues/`auditState` → `recordHistoryPoint` → renderFree/renderLocked/tiers/plan/`renderDashboard()`. The history guard renders later, inside `renderDashboard()` via `historyBlockHtml()`, after the record call. **Do not move the new set into the render block.**

**The history guard — mirror lines 3921–3941 (verbatim, from the mirror and the inspection):**

- Score up and something fixed: `It worked — your score went up from '+prev.s+' to '+last.s+' since '+fmtHistDate(prev.d)+'.`
- Score down: `Your score went down — from '+prev.s+' on '+fmtHistDate(prev.d)+' to '+last.s+' on '+fmtHistDate(last.d)+'.`
- Score same but something changed: `Your score stayed the same — but something changed.`
- Score up but something new failing: `Your score went up from '+prev.s+' to '+last.s+' — but something new is failing.`
- Score same and something fixed: `Your score stayed the same — and '+fixed.length+' thing(s) that failed before now pass(es).`

The guard only fires when two points exist to compare. The no-change case has one point and no verdict anywhere — and when `prev` exists with no new failures, equal score and nothing fixed, the guard stays empty (no guard div at all). This hour's line is the missing fourth verdict. **The guard is untouched** — the new line does not live in `historyBlockHtml` (§0 call 1).

**The "Check again on" line — `nextCheckLineFor`, mirror line 3863 (verbatim):**

```js
    return "Check again on "+fmtHistDate(addOneMonth(last.d))+" — come back then and re-check to see your new score.";
```

On a skipped re-check the last point is unchanged, so this line is unchanged too (correct — the last point is unchanged). **Untouched.**

**The Hour 36 honest-counts runtime overwrite — untouched.** `honestyLine` is overwritten at runtime to "This score is our own measure of your page — "+checks.length+" checks, all run on this one page. ..." (dynamic count, vs the static "27 checks" placeholder). The static "27 checks" vs rendered 26 mismatch is pre-existing (see §7 item 3); do not bundle a fix into this build.

**The sample — never shows the line.** Sunrise Bakery scores 60/100 Grade C, and the sample call passes `isLive=false`, so the condition is false on both counts and the line stays hidden. The sample audit therefore renders byte-identical apart from the hidden paragraph. The Checker cannot verify this change on the sample (see §7 item 1).

**The reports — the line never appears in them.** The $49 file builder and the free file builder use only their own line pushes (§0 call 5). No report line is added, removed or reworded.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| `recordHistoryPoint` and its dedupe logic | §3, verbatim — the skip itself is correct and stays. Only the call site changes (capture the return). |
| Re-check handler and all three re-check controls | §3, verbatim (`data-action="recheck"`, lines 1457/4284/4597 → handler 5510–5518). |
| `#btnAudit` and its behaviour | The handler clicks it; no change to the button or the submit path. |
| `historyBlockHtml` and the history guard | §3, verbatim — the guard's five verdicts are unchanged; the new line is not a guard branch (§0 call 1). |
| `nextCheckLineFor` and the "Check again on 17 Jan 2027" line | §3, verbatim — unchanged on a skipped re-check, correctly. |
| History storage key and guard logic | `HISTORY_KEY="sqc-history-v1"`, `HISTORY_MAX=24` (§3). No stored point is cleared or reformatted. |
| Score, weights 53/14/18/15, grade bands | Score strip "53 + 14 + 18 + 15 = 100"; sample 60/100 Grade C (§1). No weight, threshold or score line is in the edited region. |
| All six existing honesty lines | §2a, verbatim; the new line is a seventh, separate paragraph — never merged into any existing line. |
| "Do this first" line (Hour 43), thin-page line (Hour 39), guessed-topic line (Hour 46) | §2a items 4–6 and §3, verbatim. |
| All 7 fixes, their copy and points | Fix cards are rendered from `checks`; no fix code is in the edited region. The line labels the re-check, it does not change any score or fix. |
| $49 card (`#orderCard`), its wording and position at the end of the page | Untouched; Hour 48's "Yours to keep" line has not landed (§5). |
| Drafter, topic chip, Learn 21, Reviews, dashboard and its three builds | No code path shared with the honesty-line render at line 3546. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised | The line promises nothing about Google; it states what the check found and the next step (fix something, then re-check). |
| No new fold item | Hour 27: the fold sequence must stop growing. The line is a score-block paragraph, not a fold item. |
| Hour 47's new failed-read error string | §5, verbatim — a different string at a different place (the `.catch` at line 5317); no shared code. |
| The HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence | Stay HELD and are NOT applied. |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the four queued changes ahead of it.** It does not depend on Hour 48, 49, 51 or 50 landing first. Each was checked against the live build (inspection `d3fa9516`, build 2026-12-17T22:53:03Z, SHA `36e87602…`, build id `c4caab01…`):

- **Hour 47 failed-read error reword — LANDED this hour.** The live failed-read error is the NEW text verbatim (mirror line 5317): "We couldn't read that page from its link. If your site is brand new, it usually isn't published yet, or it is still behind a password — Wix, Shopify and Squarespace all hide new sites that way until you publish them. Check it is published and public, then tap 'Check my website — free' again (your link is still in the box). If the site has been live a while, it may be down or blocking outside readers — try again in a few minutes. Or tap 'See the example' below to see what a working audit looks like." The OLD text has 0 hits as the form error (a similar sentence exists only in the FAQ). It lives in the audit submit handler's `.catch` / `showError` — a different surface from the score block. No shared code. Its landing shifted lines below it, which is why this spec anchors on code text, not line numbers.
- **Hour 48 "Yours to keep" line — NOT landed.** 0 hits in the whole file by grep. Closest text: order card "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not." and hand-off "the download is yours straight away." It lives in `#orderCard`, directly after the "$49 once" line — a different surface from the score block. No shared code.
- **Hour 49 teaser line — NOT landed.** The hero sample teaser still reads (mirror line 1298): "Sunrise Bakery is a sample site, not yours. Its score, 2 free fixes and 7-day plan are shown below, so you can see exactly what one link gets you." "7 free fixes" appears elsewhere (Three numbers section, lede "Your score and your 7 fixes") but NOT in the hero teaser. It is one static line in the hero — a different surface from the score block. No shared code.
- **Hour 51 low-score line — NOT landed.** 0 hits for `lowScoreLine` in the whole file by grep. What the build DOES have is the existing under-40 band copy, which is not Hour 51's line: `setScoreNote` else-branch "Every site starts somewhere — these fixes are the first steps."; `#verdictSentence` under-40 "Google is struggling to understand your site at all. Fix the 2 things below first."; `honestyText` under-40 "Most of the basics Google needs are missing, so this page is hard for Google to understand and show. The first fixes are also the biggest wins: start with the 2 free fixes below, work through the rest over the week, and expect Google to need 3–6 months after that to show the benefit — check back monthly."; report verdict under-40 "Effectively invisible — but fixable". None of these is the queued line "A score this low is normal for a brand-new site — it is a list of missing basics, not a penalty, and not a broken site. The fixes below are small jobs, not a rebuild." — do not mistake them for it.
- **Hour 50 done-for-you line — NOT landed. GATED on Ayoub's approval** (board: the offer itself is unapproved; if he says no, that queued line must NOT be applied either). 0 hits for "done for you"/"done-for-you" in the whole file by grep; no "149" or "299" string in the scanned build. It is a file line (free-report builder) — a different surface from the score block. No shared code. This change does not advertise done-for-you work and does not depend on that decision.
- **Adjacency with Hour 51 (§0 call 4):** Hour 51's line is ALSO specced directly after `#guessedTopicLine`. Coordinator's rule: whichever lands second goes after the first. If Hour 51 lands first, this line's paragraph goes directly after `#lowScoreLine` and its render set goes immediately after the low-score set — the set location (§2b, after the `recordHistoryPoint` call) does not change, only the static paragraph's neighbour does. Both lines CAN show together: a same-day identical re-check of a <40 site satisfies both conditions (score < 40, and the record skipped). In that case the stack shows both lines, low-score first, no-change second — acceptable, and the Checker verifies that exact order (§6 item 4). The two conditions are independent; neither line suppresses the other.
- **Queue discipline still applies:** per the Researcher and the board, this change queues AFTER Hour 48's "Yours to keep" line (queue: Hour 47 error reword → Hour 48 "Yours to keep" → Hour 49 teaser → Hour 51 low-score line → Hour 52 no-change line → Hour 50 done-for-you, GATED) so the Checker verifies one change at a time. The queue is process discipline, not a technical dependency — the surfaces are independent (score block vs `#formError` vs `#orderCard` vs hero teaser vs report files). If Hours 48/49/51 never land, this line still applies unchanged — it does not need any of them. The apply-hour Builder re-grounds the anchors against the then-live build first (Hour 47's reword landed this hour and shifted lines below it — anchor on the `recordHistoryPoint(url,score,checks);` text and the `#guessedTopicLine` id, not on line numbers).

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one new hidden paragraph `id="noChangeLine"` directly after the guessed-topic line (or after `#lowScoreLine` if Hour 51 landed first — §5), (b) one changed call site in `analyze()`: the bare `recordHistoryPoint(url,score,checks);` becomes the `var histRec=…` capture plus the set/hide lines (§2b). Nothing else in the file changed. Confirm with a mechanical grep over the built `index.html`.
2. **Rendered line, same-day identical live re-check (the sample cannot prove this — see §7 item 1):** on a live audit of a real site, re-checked the same day with nothing changed, the score block shows, directly after the guessed-topic line's position and before "What happens next": `This check found nothing new since your last check today — same score, same fixes still to do — so no new dot was added to your history. Fix something above, then re-check and the line will move.` — verbatim. The history list and chart are unchanged, and the "Check again on" line is unchanged.
3. **Line ABSENT (hidden) on the sample audit** (Sunrise Bakery 60/100, Grade C) and on any first-ever check of a URL (a point is stored, `skipped` false) — sample byte-identical apart from the hidden paragraph. **Repeat-load test:** load the page twice the same day; the line must NOT appear on the sample on the second load (the sample's own point is skipped by the dedupe — the `isLive` gate must hold).
4. **Adjacency with Hour 51 (§5):** if Hour 51's line has landed first, `noChangeLine` sits directly after `lowScoreLine` in the static HTML. On a same-day identical re-check of a site scoring under 40, BOTH lines show, low-score first, no-change second, each with its own verbatim text. If Hour 51 has not landed, only the no-change line shows.
5. **Line ABSENT when the re-check changes something:** on a live audit where the score or the failing list changed (fix applied, or a new day), a new point is stored, a new dot appears, the history guard verdict shows as today, and the no-change line stays hidden.
6. **All six existing honesty lines intact and verbatim** (§2a), including the thin-page line's conditional behaviour on a <40-word page and the guessed-topic line's conditional behaviour on a guessed-topic page; the new line is a separate paragraph in `.score-honesty-line` style, not merged into any existing line. The history guard's five verdicts (§3) are verbatim and unchanged.
7. **Sample intact** (60/100, Grade C, 26 checks, 2 free +6/+8, $49 once); **score weights unchanged** (53/14/18/15); **grade pill and verdict sentence verbatim and unchanged**; **Hour 47's new error string verbatim and unchanged** (line 5317, §5) and the old error string still 0 hits as the form error.
8. **390px:** line wraps, 0px overflow, no clipped text.
9. **No new input, no email/account/signup wording, no link, no promise, no date** anywhere in the new line; **$49 card wording verbatim and unchanged**; **no change to the dedupe** — an identical same-day re-check still adds no dot.
10. **Reports unchanged:** the $49 and free files contain no `noChangeLine` and no new line; their tails are byte-identical.
11. **Queue state:** Hours 48/49/51/50 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them. In particular the build must NOT introduce the Hour 50 done-for-you line (GATED) or the Hour 49 "all 7 fixes" teaser reword.
12. **Builder re-verified the anchors against the live artifact first** (anchor on the `recordHistoryPoint(url,score,checks);` text and the `#guessedTopicLine` id, not on line numbers) and re-ran the §5 absence checks by grep, since the grounding inspection's absence evidence was chunked-read, not grep (§1).

## 7. Open items / things that did not ground cleanly

1. **Sample cannot verify this change — Coordinator decision needed (not a Builder improvisation).** The sample scores 60/100 and passes `isLive=false`, so the line never shows on the sample by design. The Checker needs a live audit with a same-day identical re-check (items 2 and 5) — verifiable in the sandbox only by seeding two identical history points and re-running `analyze` on the same URL in-page, or by code-level verification of the skip path, because the live Microlink fetch is blocked in the sandbox and a real re-check tap cannot be the proof. Record the evidence gap honestly in the apply log. The only full proof is Ayoub tapping re-check twice on his own site in the preview — worth one line in the Hours 49–52 block update, since he is the only person who can produce it. Recommendation: **keep the sample as it is** — a demo bakery must not show a re-check line for a re-check nobody made.
2. **Adjacency with Hour 51 — rule recorded, not yet exercised.** Both lines are specced directly after `#guessedTopicLine` and neither has landed, so the "whichever lands second goes after the first" rule has not been tested. If Hour 51 lands first, the apply-hour Builder inserts after `#lowScoreLine` (§5); if this line lands first, Hour 51's apply-hour Builder inserts after `#noChangeLine` and must read this spec's §5 before doing so. Both showing together (same-day identical re-check of a <40 site, low-score first) is intended, not a defect.
3. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26. Flagged by Checkers of Hours 48, 49 and 51. Do not bundle a fix into this build — it is a second change to the same paragraph block, and the inspection's recommended modification (correct the static count) is a later hour's one-word alignment fix.
4. **Distinguishing failure causes in the catch (Hour 47 open question 4) — still open, still the next build/test hour's strongest candidate after this one:** the catch discards the error object, so the error cannot name the reason the way KeySearch does. Until then, Hour 47's reword is the honest maximum.
5. **Inspection's placement alternative — considered and rejected (§0 call 1).** The inspector suggested passing the skipped flag into `renderDashboard()`/`historyBlockHtml()`. Rejected because the History tab is not the default tab and the owner looks at the score after a re-check. If the Coordinator prefers the history-block placement, that is a re-spec of §2, not an apply-hour improvisation.
6. **SHA discrepancy — unresolved.** The Hour 47 edit's completion record reported content SHA `0fd66085…`; the manifest and this inspection report `36e87602…`. The manifest and inspection agree, so `36e87602…` is authoritative here; the `0fd66085…` figure is unexplained and must not be cited. If a later hour finds the two SHAs refer to different artefacts (e.g. published vs preview build), record which is which.
7. **Quota note for the block update (Researcher open question 6).** A same-day no-change re-check spends ~4 Microlink calls for no new dot. The 20 free checks should be told to fix first, then re-check — which is exactly what the new line says. No change to the quota itself; the free tier (25/day, ~6 full audits) still covers the 20 checks spread over ~4 days.
8. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-17T22:53:03Z + SHA-256 `36e87602…` + build id `c4caab01-8c96-4612-99c2-5a227517b46f`, not by a v-number. The board calls the public link v89; the apply-hour Builder should re-ground against the then-live build.
9. **Public link state not verified by this inspection.** The bundle contains no public-link fetch. The Hour 47 edit's completion record states the public link still serves the previously approved version and publishing the new build needs a new user-approved share — so this build is preview-only until re-shared. Do not claim the public link shows it.
10. **No `$49` download has ever been captured.** Checker item 10 stays source-level unless a live download capture is possible in the apply hour.
11. **No live-browser render was performed in this spec's grounding.** The rendered (post-JS) honesty-line count, grade pill and guessed-topic line visibility in a real audit were not observed by the inspection; the Checker verifies them live in the apply hour (items 2–5). The latest harness render (22:53:04Z document-text) confirms the sample state (§1) but does not exercise the skip path.

## 8. Sources

- Researcher: `hidden_files/hour-52-build-test-launch-research.md` (one concrete change, queued after Hour 48's "Yours to keep" line; open questions 1–6 carried in §0/§5/§7).
- Board: `hidden_files/team-board.md` (Hour 52 entry; queue: Hour 47 failed-read error reword → Hour 48 "Yours to keep" line → Hour 49 teaser line → Hour 51 low-score line → Hour 50 done-for-you line, GATED on Ayoub's approval).
- Live ground: inspection `d3fa9516-91ca-4718-85be-9824b809a7e9` (build 2026-12-17T22:53:03Z, SHA `36e87602…`, build id `c4caab01-8c96-4612-99c2-5a227517b46f`); mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (5,527 lines, 431,232 bytes, modified 2026-12-17 22:51; manifest `.space-build/manifest.json` built 2026-12-17T22:53:03Z, same SHA).
- Prior art: Hour 51 spec (`hour-51-build-spec.md`) — style model, and its low-score line is the adjacency neighbour; Hour 50 spec (`hour-50-build-spec.md`) — queue-independence evidence; Hour 47 spec (`hour-47-build-spec.md`) — the error reword that landed this hour; Hour 46 spec (`hour-46-build-spec.md`) — the guessed-topic line that is the insertion-point anchor.
