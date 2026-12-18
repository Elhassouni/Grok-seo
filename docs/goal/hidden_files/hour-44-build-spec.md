# Hour 44 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 44 (fourth hour of the Hours 41–44 block). **Date:** Thursday 2026-12-17.
**Topic:** sales, deeper — after the $49 purchase (Researcher: `hour-44-sales-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one static "START HERE" line in the $49 file builder only, directly above fix 1 in the downloaded `seo-quick-check-audit.txt`.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `bf28bcfc-04cf-4986-b4b0-103c8ad0b67f` (repair_authorized: false). No repair or edit made.
- **Live build in the bundle:** built **2026-12-17T14:21:46Z**, content SHA-256 `11ddb92b247b7e30a21fbe31891138f68bdad4f54c68c06a7a48fee3fb4aff0f`, current build id `ec288249-c083-461d-b8b6-58a6035117d4` (Hour 43 D1 fix).
- **Version label gap (recorded honestly):** no v-number string exists in the manifest, `space.json`, or source header, so the build's version number could NOT be confirmed from evidence. The board and Researcher call this build **v76**; the spec uses "live build 2026-12-17T14:21:46Z (board: v76)" and does not claim a v-number the evidence cannot show. Do not cite v77 or any later number until a version marker exists in the build.
- **Mirror checked:** `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,819 lines, mtime 2026-12-17 14:21:18Z — line numbers below are from this mirror and were confirmed identical in the `.space-build` copy by the inspection.
- **Sample state (inspection 14:21:48Z audit):** Sunrise Bakery, 60/100, Grade C, 26 checks (4 to fix + 10 to improve + 12 already good), "60 → about 74 once your free fixes are done", exactly one visible `#siteUrl` textbox.

## 2. The change — exact old text / new text (verbatim)

**Insertion point:** immediately before `fixes.forEach`, mirror line **5134**, inside the `$49` file builder (`fullReportText`, built from `lines`).

**Old text** (mirror lines 5133–5134, verbatim — the two lines directly above the insertion point end the history block; the `}` at 5133 closes the `if(histAll!==null)` block):

```js
  }
  fixes.forEach(function(c,i){
```

**New text** (one line inserted between them, verbatim — copy exactly, including the em-dash):

```js
  }
  if(fixes.length)lines.push("","START HERE: Do fix 1 first — it wins back the most points. Then re-check your site and watch the score move.");
  fixes.forEach(function(c,i){
```

**Rendered result in the downloaded $49 file** (sample: Sunrise Bakery, 7 fixes): after the header line and before fix 1:

```
THE TOP 7 ISSUES, IN IMPACT ORDER:

START HERE: Do fix 1 first — it wins back the most points. Then re-check your site and watch the score move.
1. <fix 1 headline> [High impact]
   ...
```

**Why this exact form:**
- The `""` first argument produces the blank line, so the START HERE line sits visually apart from the header and directly above "1. …".
- The `if(fixes.length)` guard covers the zero-fix edge case (a 100/100 site gets no "do fix 1" line and no fix entries).
- `fixes` is in scope: `var fixes=issues;` at mirror line **3887**. `lines` is the builder's array, created at line **5122**.
- The header is conditional in the `lines` literal at line **5122**: `allIssues.length>7 ? "THE TOP 7 ISSUES, IN IMPACT ORDER:" : "ISSUES TO FIX, IN IMPACT ORDER:"`. Either way the insertion lands directly above fix 1 — no change needed for the ≤7-issue case.
- `fixes.forEach` occurs exactly **once** in the whole file (line 5134), so the anchor is unambiguous.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

Mirror lines 5122–5152 (abridged to the anchors; full text verified in the mirror):

```js
  var lines=["SEO QUICK CHECK AUDIT","Page: "+(url||"(pasted code)"),"Topic detected: "+topic,"Score: "+score+"/100 (Grade "+grade+") — "+vt,"Intent: "+intent.label,"","WHAT THIS SCORE MEANS:",honestyText,"Timeline: "+honestyFixTime.toLowerCase()+" "+honestyFixText+"; Google re-reads your page over the next few weeks; the benefit typically shows in 3–6 months — check back monthly.","We can only see this one page: this audit can't see your Google rankings, backlinks from other sites, or whether Google has indexed this page.","",allIssues.length>7?"THE TOP 7 ISSUES, IN IMPACT ORDER:":"ISSUES TO FIX, IN IMPACT ORDER:"];   // line 5122
  if(ncLine)lines.splice(4,0,ncLine);                                                                                                                                                                                                                                                                                                                                                                                                                                                                             // line 5123
  var histAll=loadHistory();                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 // line 5124
  if(histAll!==null){ ... histLines ... Array.prototype.splice.apply(lines,[4,0].concat(histLines)); }                                                                                                                                                                                                                                                                                                                                                       // lines 5125–5132
  }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       // line 5133
  fixes.forEach(function(c,i){                                                                                                                                                                                                                                                                                                                                                                                                                                                                            // line 5134  ← INSERT BEFORE THIS LINE
    lines.push((i+1)+". "+headlineFor(c)+" ["+(priorityFor(c)>=78?"High impact":"Medium impact")+"]");
    lines.push("   "+pointsText(c)+".");
    lines.push("   Check: "+c.label);
    lines.push("   Why it matters: "+c.detail);
    lines.push("   Do this, in order:");
    stepsFor(c).forEach(function(s,j){lines.push("   "+(j+1)+". "+s)});
    lines.push("   Copy and paste this ("+copyFixFor(c).length+" characters): "+copyFixFor(c));
    lines.push("   Where to click: "+whereFor(c).map(function(w){return w[0]+": "+w[1]}).join(" | "));
    lines.push("   How long: about "+timeFor(c)+" minutes");
    lines.push("   How to check it worked: "+checkFor(c));
  });                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     // line 5145
  lines.push("","FULL CHECKS:");                                                                                                                                                                                                                                                                                                                                                                                                                                                                           // line 5146
  checks.forEach(function(c){lines.push("["+(c.status==="pass"?"PASS":c.status==="warn"?"IMPROVE":c.status==="notchecked"?"NOT CHECKED":"FIX")+"] "+c.label+" — "+c.detail+(c.fix?" Fix: "+c.fix:""))});
  lines.push("","SUGGESTED TITLE: "+sugTitle,"SUGGESTED DESCRIPTION: "+sugMeta,"SUGGESTED HEADING: "+sugH1,"","7-DAY PLAN:");
  plan.forEach(function(p2){lines.push("- "+p2)});
  lines.push("","RE-CHECK AFTER FIXING: once your changes are published, paste your link into SEO Quick Check again to see your score move. Google itself typically needs 3–6 months to show the benefit in search — check back monthly.");   // line 5150
  lines.push("","Note: this only covers the one page you checked. To see if Google lists you, search site:yourwebsite.com in Google Search Console, and check speed in PageSpeed Insights.");
  fullReportText=lines.join("\n");                                                                                                                                                                                                                                                                                                                                                                                                                                                                             // line 5152
```

**Delivery path (unchanged):** `downloadFullReport()` (line 4993) builds a Blob from `fullReportText` and downloads it as `seo-quick-check-audit.txt`; `$("btnUnlock").onclick=downloadFullReport;` (line 5001). This change alters only the string `fullReportText` contains — no download, button, or handler change.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Free report file byte-identical | Separate builder: `var freeLines=[...]` starts line **5155**, after `fullReportText` is joined at 5152; its own `freeIssues.forEach` at **5159** and `lockedIssues.forEach` at 5171; ends `freeReportText=freeLines.join("\n")` at **5185**. This spec adds nothing to `freeLines`. Checker: diff the free file before/after — must be byte-identical, no "START HERE" in it. |
| The page itself (visually unchanged) | The change is one line inside a JS string builder. No HTML, CSS, or DOM code is touched. No new element, class, fetch, or script. |
| $49 card (`#orderCard`) | Not touched. Button `Get the full report — $49` at line 1536; card copy untouched by this spec. |
| Hour 41 bullets rewrite (queued) | Not landed, not touched. This spec does not read or write any card copy. |
| Hour 42 confirmation line (queued) | Not landed (0 hits for "Your report is downloading" in the mirror) and not touched. It lives in page DOM + `downloadFullReport()` display logic; this spec changes neither. |
| Hour 43 "Do this first" page line (queued) | Not landed (0 hits for that exact page line; the only "Do this first" in the file is an unrelated Learn-article sentence at line 2367) and not touched. Different surface (page, not file). |
| Dashboard, Learn 21, Reviews, drafter | No code path shared with the `$49` file builder; untouched. |
| Score, weights 53/14/18/15, all 7 fixes, 7-day plan, honesty lines, thin-page line, share button | None of these are in the edited region; the fix loop body (lines 5135–5144) is untouched, so fix order, points, and minutes are unchanged. |
| Bottom "RE-CHECK AFTER FIXING" line | Line 5150, after the fix loop — untouched and still present. The new line echoes its idea at the top; it does not replace it. |
| No refund/support/referral line | None added. No support contact, refund policy, or referral/affiliate wording is invented (Ayoub's decisions — Researcher open questions 1–3). |
| No ranking promised | The line promises fix order only ("fix 1 wins back the most points" — true because fixes are impact-ordered, verified Hour 43), never a place in Google. |
| One-link rule | No input, field, email, or signup added. Exactly one visible `#siteUrl` (inspection + mirror grep: 1 hit). |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the three queued changes ahead of it.** It does not depend on Hour 41, 42, or 43 landing first:

- **Hour 41 bullets rewrite** — touches `$49` card copy (page HTML). The file builder never reads card copy. No shared code.
- **Hour 42 confirmation line** — touches page DOM under `#btnUnlock` and display logic in/around `downloadFullReport()`. The file builder is a different function; `downloadFullReport()` only *reads* `fullReportText`. No shared code with the insertion point.
- **Hour 43 "Do this first" line** — touches page HTML after the thin-page line. The file line is the file's own version on a different surface; it neither duplicates nor replaces the page line. No shared code.
- **None of the three has landed** (0 hits for each in the live mirror), so there is also no ordering hazard from their text.
- **Queue discipline still applies:** per the board, this change queues AFTER Hour 43's line so the Checker verifies one change at a time. The apply-hour Builder re-grounds the file builder (line numbers may shift if earlier builds land first) and applies this spec on the then-current file. If Hour 43's line never lands, this line still applies unchanged — it does not need it.

## 6. Verification checklist for the Checker (apply hour)

1. **Insertion exact:** the new line exists verbatim in source, immediately before the single `fixes.forEach` in the `$49` builder, with the `if(fixes.length)` guard; nothing else in the builder changed (diff = exactly 1 added line).
2. **$49 file contents (sample — Sunrise Bakery, 60/100, Grade C):** in order — header block, "THE TOP 7 ISSUES, IN IMPACT ORDER:", blank line, the START HERE line verbatim, then "1. \<fix 1 headline\>". (Standing limitation: no `$49` download has ever been captured, so a live download capture remains UNDETERMINED, not failed — source-level verification is the minimum.)
3. **Free file byte-identical:** the free report contains no "START HERE" line and is byte-identical to before the build.
4. **Page visually unchanged:** sample intact (Sunrise Bakery 60/100 Grade C, 26 checks), exactly one visible `#siteUrl`, 0px overflow at 390px, no console errors; `#orderCard` wording/position as established.
5. **Zero-fix guard present in code** (`if(fixes.length)`); the line cannot appear in a file with no fixes.
6. **Queue state:** Hour 41/42/43 queued lines intact if they landed first; if not landed, still 0 hits — this build must not introduce any of them.
7. **No new surface:** no new input, link, fetch, script, CSS, price change, or payment wiring; no "START HERE" anywhere on the page itself (0 hits in rendered page text outside the file builder).

## 7. Open items / things that did not ground cleanly

1. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-17T14:21:46Z + SHA-256, not by a v-number. The board calls it v76; the apply-hour Builder should re-ground line numbers against the then-live build and record whatever version the build reports then.
2. **Static "27 checks" placeholder (inspection hypothesis, NOT a defect).** The inspection noted the static HTML honesty-line placeholder reads "27 checks" while the rendered sample says 26 checks — most plausibly a stale placeholder JS overwrites at render time; the JS assignment line was not located. Not part of this change; flag for a later hour if a Checker confirms it.
3. **Public link state not verified.** The bundle contains no public-link fetch, so whether the public link serves this build or the older v73 is not established here (board: still v73, not re-shared).
4. **No `$49` download has ever been captured.** Checker target 2 stays source-level unless a live download capture is possible in the apply hour.

## 8. Sources

- Researcher: `hidden_files/hour-44-sales-research.md` (one concrete change, queued after Hour 43).
- Board: `hidden_files/team-board.md` (Hour 44 entry; queue: Hour 41 bullets → Hour 42 confirmation line → Hour 43 "Do this first" line → this change).
- Live ground: inspection `bf28bcfc-04cf-4986-b4b0-103c8ad0b67f` + mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (5,819 lines, 2026-12-17 14:21).
