# Free-Tool Edit 5 — Builder Report: severity tiers on the check rows

**Status: BUILT and VERIFIED on a scratch copy. Ready to apply. Live mirror NOT touched.**

- Live version grounded: v63, mirror `~/workspace/ts-spaces/seo-quick-check/index.html`
  sha256 `47dee79a44f3c1e990e1ffd339882be0ced52791109b8e821a9d30c51f88be86`
  (byte-identical to `~/workspace/space-versions/seo-quick-check/v63/tree/index.html`, 4,875 lines).
- Scratch copy: `patched.html` in this folder (4,957 lines, +82 vs v63; diff is exactly the 3 edits below, 103 diff lines).
- Verification: `driver.js` (headless Chromium, desktop 1280 + mobile 390, plus two synthetic
  live audits through the form with the Microlink request intercepted), `observations.json`,
  `ground.js` + `grounding.html` (instrumented v63 throwaway that exposes the row model),
  screenshots `shot-patched-*`.

## What was built

The "Detailed checks" fold no longer shows a flat list grouped by area. The 25 check rows are
now grouped into plain-word tiers, worst first, each with its count and its real points total:

- **Fix first** — "these are holding your score back" (failing rows)
- **Fix soon** — "worth doing this week" (warn rows, weight 6+)
- **Nice to have** — "small wins for later" (warn rows, weight 5 or less)
- **Already good** — "nothing to do here" (passing rows)

Plus, only when it applies, **Not checked this time** — rows the tool could not check at all
(status `notchecked`, weight 0), with no points either way. The sample's "Real-visitor speed —
not measured" explainer box is kept after the tiers, unchanged.

## The grounded row model and tier mapping

Row model, from the live v63 source (`add()`, line 2967; score, lines 3101–3103):
each check has `status` (pass/warn/fail/notchecked), `weight` (default 5), `group`, and
`noIssue`. Score = `round(earned/totalW*100)`, where a row earns its full weight on pass,
45% on warn, nothing on fail. So the points a row can win back are
`weight*(fail?1:warn?0.55)/totalW*100` — the exact formula the fix cards already use
for their `rawPoints`. A tier's total adds its rows' real points and rounds once, the same way.

Tier mapping (from status + weight, nothing invented):
- `fail` → Fix first. (Every fail row in the code carries weight 8–14, so every one is
  "High impact" by the tool's own `impactTag` rule, weight ≥ 8.)
- `warn` with weight ≥ 6 → Fix soon. (A warn row at weight 6 is worth about 2 raw points;
  weight 5 is worth about 1.8 — the split is the same in weight terms and in points terms.)
- `warn` with weight ≤ 5 → Nice to have.
- `pass` → Already good.
- `notchecked` → "Not checked this time" block, never in a tier.

Rows that carry no points never enter a tier total:
- The Google Business Profile row (warn, weight 9) sits in Fix soon by weight, but its points
  are null by the tool's own rule ("wins map visibility instead") — it is excluded from the
  total and the tier shows the note: "One row here is worth no score points, so it isn't
  counted in the points above."
- The AI-crawler row is weight 0: on the sample it passes (Already good); on a live audit
  where robots.txt can't be read it is `notchecked` (its own block); where AI is blocked it
  is a weight-0 fail, which lands in Fix first with 0 points and the same note.

Within each fix tier, rows are ordered by points won back, most first. Already-good rows keep
the order the audit computed them in. Empty tiers are not rendered.

## One correction to the brief's count

The brief says "the 26 check rows". The sample audit has **25 real check rows**
(3 to fix · 10 to improve · 12 already good — confirmed live) plus the "Real-visitor speed —
not measured" explainer box, which makes 26 displayed rows in the fold. The tiers cover the
25 checks; the speed box is kept after the tiers, unchanged. Nothing was invented to reach 26.

## Sample audit — recomputed tier totals (totalW = 157, verified live)

| Tier | Rows | Raw points | Shown |
|---|---|---|---|
| Fix first | Short page (133 words) w11 fail → 7.01; City not mentioned w10 fail → 6.37; Description sounds generic w9 fail → 5.73 | 19.11 | 3 checks · worth about 19 points |
| Fix soon | Title too long w8 warn → 2.80; Title only partly says the topic w8 → 2.80; Description too short w7 → 2.45; No trust signals w6 → 2.10; 2 of 2 images missing alt text w6 → 2.10; Few links w6 → 2.10; Google Business Profile w9 → null (excluded, note shown) | 14.36 | 7 checks · worth about 14 points |
| Nice to have | Subheadings w5 warn → 1.75; Canonical tag w3 → 1.05; Social sharing tags w3 → 1.05 | 3.85 | 3 checks · worth about 4 points |
| Already good | 12 pass rows | — | 12 checks · nothing to do here |

Cross-check: 19.11 + 14.36 + 3.85 = 37.32; plus the excluded GBP row (3.15) = 40.47, which
is the score gap 100 − 59.52 = 40.48 (rounding). Score 60 = round(93.45/157×100). ✓

Note on ordering vs the 7-day plan: rows inside a tier are ordered by points won back
(Short page → City → Description in Fix first). The plan groups rows by theme with
`priorityFor`, so its sequence can differ from the row order inside a tier (the plan's
fix 1 is the title theme). The tiers use the same weight/credit maths the score and the
fix points use; the plan itself is untouched.

## Verification results (all on the patched scratch copy)

| Check | Result |
|---|---|
| Sample tiers match the independently recomputed expectation (titles, sub-lines, counts, points totals, row labels + statuses in order) | PASS — desktop 1280 and mobile 390, exact match. Driver re-implements the mapping + `plainLabel` from the live source and compares against the DOM. |
| Live audit tiers (bike shop, Pedal Works, Leeds — score 70/B) | PASS — Fix first 2 checks · 13 points; Fix soon 4 · 7 points (GBP note shown); Nice to have 4 · 6 points; Already good 13; "Not checked this time" 1 check with the AI row, label + jargon note + detail verbatim. All rows match the ground-truth computation. |
| Live audit tiers (thin page, Joe's Plumbing — score 48/D) | PASS — Fix first 3 · 23 points; Fix soon 7 · 21 points; Nice to have 5 · 8 points; Already good 5; "Not checked this time" 1 check. All rows match. |
| Every row appears exactly once, no row's result changed | PASS — 25 checks partitioned across the 4 tiers (+1 notchecked row in its own block on live audits); statuses identical to v63 ground truth; fold summary unchanged: "3 to fix · 10 to improve · 12 already good". |
| Sample intact | PASS — 60/100, Grade C, "How your score is worked out: 53 + 14 + 18 + 15 = 100", "Together, your 2 free fixes are worth about +14 points — done fully, they would take your score from 60 to about 74." |
| Dashboard free and visible | PASS — on sample and both synthetic audits |
| All 7 fixes shown | PASS — 7 fix cards on sample and both synthetic audits |
| Drafter intact (Edit 4) | PASS — 6 suggest items on sample and bike audit (2 titles + 2 descriptions + heading + intent); thin page shows the honest thin message (0 items), as before |
| $49 card wording/position unchanged | PASS — rendered "$49": 3, all inside `#orderCard`; DOM order `lockedSec → planList → dashboard → serpCard → checksFold → orderCard` (unchanged) |
| One-link rule | PASS — exactly 1 input in `#auditForm` on all runs; no new input; email/"sign up"/signup/account word counts identical to v63 (58/0/6/54 — the "email" hits are pre-existing page text, none added) |
| Overflow / errors | PASS — 0px horizontal overflow desktop 1280 and mobile 390; zero page errors. Only console entries are the pre-existing Google Fonts fetch failure (`ERR_TUNNEL_CONNECTION_FAILED`, sandbox-blocked, same as Edits 1–4) and, on the synthetic live audits, the expected sandbox network failures for the fake domains / aborted robots.txt Microlink calls (interception test harness, not page errors) |
| Live audit | PARTIAL (same standing limitation as Edits 1–3): the sandbox blocks all external requests, so a real live site could not be audited. Instead the form was driven end-to-end with the Microlink request intercepted and fulfilled with canned page HTML — the full live code path ran for both synthetic pages, including the robots.txt-unreadable branch that produces the "Not checked this time" block |

## Pre-existing observations (not Edit 5 defects)

- The sticky nav bar overlaps the fold element screenshots mid-scroll (fixed-position bar over
  content in element captures). Same pre-existing sticky-bar behaviour noted in the merge check
  and Edit 4. Document overflow is 0px; nothing is hidden in normal scrolling.
- The history-chart date-label overflow (94px, desktop, "17 Dec 2026") from Hour 31 / Edit 3 is
  still present in v63 and untouched by this edit — still needs the fix-or-accept call.
- The four area names no longer head groups inside the fold (tiers replace them there). The
  areas and their points still appear in the "How your score is worked out" strip above the
  fold, so no information is lost. The old `.group` CSS is now unused (dead CSS, as with
  other pre-existing dead CSS in the file).

## Files in this folder

- `patched.html` — the verified scratch copy (v63 + the 3 edits below, nothing else)
- `patch.js` — the patcher that applied the 3 edits (asserts each OLD block occurs exactly once)
- `driver.js` — verification driver (sample desktop + mobile, bike + thin synthetic audits, independent tier recomputation)
- `observations.json` — full machine-readable results
- `ground.js`, `grounding.html` — throwaway instrumented v63 copy exposing the row model (not part of the deliverable)
- `shot-patched-1280-sample-fold.png`, `shot-patched-390-sample-fold.png` — sample fold, desktop + mobile
- `shot-patched-1280-bike-fold.png`, `shot-patched-1280-thin-fold.png` — live-audit folds
- `shot-patched-*-full.png` — full-page captures
- `report.md` — this file

---

# EXACT ARTIFACT.EDIT REQUEST — paste as-is (3 edits, grounded against live v63)

Apply these 3 edits to the `seo-quick-check` artifact (live v63, 4,875 lines), in order.
Nothing else changes.

## Edit 1 — tier CSS (after the `.group` rules)

OLD:
```
.group{border:1px solid var(--line);border-radius:var(--radius);padding:20px;background:var(--panel);min-width:0}
.group h3{font-size:1.05rem;margin-bottom:12px}
```

NEW:
```
.group{border:1px solid var(--line);border-radius:var(--radius);padding:20px;background:var(--panel);min-width:0}
.group h3{font-size:1.05rem;margin-bottom:12px}
/* severity tiers (free-tool Edit 5): the Detailed checks fold is grouped
   by what to do first, not by area. Same warm panel as the old groups,
   with a coloured left edge per tier. */
.tiers{display:block}
.tier{border:1px solid var(--line);border-radius:var(--radius);padding:20px;background:var(--panel);min-width:0;margin-bottom:18px}
.tier h3{font-size:1.15rem;margin-bottom:4px}
.tier-sub{color:var(--muted);font-size:.95rem;margin:0 0 4px}
.tier-note{color:var(--muted);font-size:.92rem;margin:12px 0 0}
.tier-first{border-left:5px solid var(--red)}
.tier-soon{border-left:5px solid var(--amber)}
.tier-nice{border-left:5px solid var(--line)}
.tier-good{border-left:5px solid var(--green)}
.tier-nocheck{border-left:5px solid var(--line)}
```

## Edit 2 — fold container becomes a stacked tier list

OLD:
```
      <div class="groups" id="groups"></div>
```

NEW:
```
      <div class="groups tiers" id="groups"></div>
```

## Edit 3 — tier-grouped render of the check rows (replaces the `groups` render)

OLD:
```
  $("groups").innerHTML=groupNames.map(function(g){
    var items=checks.filter(function(c){return c.group===g}).map(function(c){
      if(c.status==="notchecked")return '<div class="not-measured"><b>'+esc(plainLabel(c))+'</b>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p></div>';
      var icon=c.status==="pass"?"✓":c.status==="warn"?"!":"✕";
      var impact=(c.status==="pass"||!c.weight)?"":impactTag(c);
      return '<div class="check"><span class="badge '+c.status+'">'+icon+'</span><div><div class="check-head"><b>'+esc(plainLabel(c))+'</b>'+impact+'</div>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p>'+(c.fix?'<p class="fix">'+esc(c.fix)+'</p>':"")+'</div></div>';
    }).join("");
    var notMeasured=(isSample&&g===AREA_EASY)
      ?'<div class="not-measured"><b>Real-visitor speed — not measured</b><p>Your site has no real visitors yet, so there\'s no real speed to measure. This score is a practice run — check your real speed free in PageSpeed Insights once visitors start arriving.</p></div>'
      :"";
    return '<div class="group"><h3>'+esc(g)+'</h3>'+items+notMeasured+'</div>';
  }).join("");
```

NEW:
```
  /* ---------- severity tiers (free-tool Edit 5) ----------
     The check rows are grouped by what to do first, not by area.
     A row's tier comes from its real status and real weight — the
     same weight, and the same warn/fail credit, that make the score
     (a warn row earns 45% of its weight, a fail row earns nothing,
     so score = earned/totalW*100). The points a row can win back
     are weight*(fail?1:warn?0.55)/totalW*100 — the exact formula
     the fix cards already use. A tier's total adds its rows' real
     points and rounds once, the same way. Rows that carry no points
     never enter a tier total: the Google Business Profile row wins
     map visibility instead (the tool's own rule), and a weight-0 row
     (the AI-crawler row) adds no points. Rows the tool could not
     check at all (status "notchecked") sit outside the tiers in
     their own block, with no points either way. */
  function rowPoints(c){
    if(c.status==="pass"||c.status==="notchecked")return 0;
    if(/Google Business Profile/i.test(c.label))return null;
    if(!c.weight)return null;
    return c.weight*(c.status==="fail"?1:0.55)/totalW*100;
  }
  function tierOf(c){
    if(c.status==="fail")return 0;                  /* Fix first */
    if(c.status==="warn")return c.weight>=6?1:2;    /* Fix soon / Nice to have */
    return 3;                                       /* Already good */
  }
  function checkRowHtml(c){
    var icon=c.status==="pass"?"✓":c.status==="warn"?"!":"✕";
    var impact=(c.status==="pass"||!c.weight)?"":impactTag(c);
    return '<div class="check"><span class="badge '+c.status+'">'+icon+'</span><div><div class="check-head"><b>'+esc(plainLabel(c))+'</b>'+impact+'</div>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p>'+(c.fix?'<p class="fix">'+esc(c.fix)+'</p>':"")+'</div></div>';
  }
  var tierDefs=[
    {cls:"tier-first",title:"Fix first",sub:"these are holding your score back"},
    {cls:"tier-soon",title:"Fix soon",sub:"worth doing this week"},
    {cls:"tier-nice",title:"Nice to have",sub:"small wins for later"},
    {cls:"tier-good",title:"Already good",sub:"nothing to do here"}
  ];
  var tierRows=[[],[],[],[]],notCheckedRows=[];
  checks.forEach(function(c){
    if(c.status==="notchecked"){notCheckedRows.push(c);return;}
    tierRows[tierOf(c)].push(c);
  });
  /* worst first inside each fix tier: most points back first.
     Already-good rows keep the order the audit computed them in. */
  [0,1,2].forEach(function(t){
    tierRows[t].sort(function(a,b){
      var pa=rowPoints(a),pb=rowPoints(b);
      pa=pa==null?0:pa;pb=pb==null?0:pb;
      return pb-pa||b.weight-a.weight;
    });
  });
  var tiersHtml=tierDefs.map(function(t,i){
    var rows=tierRows[i];
    if(!rows.length)return "";
    var raw=0,nNoPoints=0;
    rows.forEach(function(c){
      var p=rowPoints(c);
      if(p==null)nNoPoints++; else raw+=p;
    });
    var pts=Math.round(raw);
    var countLine=rows.length+" check"+(rows.length===1?"":"s");
    var sub=i===3
      ?countLine+" · "+t.sub
      :pts>0
        ?countLine+" · worth about "+pts+" point"+(pts===1?"":"s")+" · "+t.sub
        :countLine+" · "+t.sub;
    var note=nNoPoints
      ?'<p class="tier-note">'+(nNoPoints===1?"One row here is worth no score points, so it isn't counted in the points above.":nNoPoints+" rows here are worth no score points, so they aren't counted in the points above.")+'</p>'
      :"";
    return '<div class="tier '+t.cls+'"><h3>'+t.title+'</h3><p class="tier-sub">'+sub+'</p>'+rows.map(checkRowHtml).join("")+note+'</div>';
  }).join("");
  var notCheckedHtml=notCheckedRows.length
    ?'<div class="tier tier-nocheck"><h3>Not checked this time</h3><p class="tier-sub">'+notCheckedRows.length+' check'+(notCheckedRows.length===1?"":"s")+' · no points either way — the tool couldn\'t read the file it needed</p>'
      +notCheckedRows.map(function(c){
        return '<div class="not-measured"><b>'+esc(plainLabel(c))+'</b>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p></div>';
      }).join("")+'</div>'
    :"";
  var notMeasuredHtml=isSample
    ?'<div class="not-measured"><b>Real-visitor speed — not measured</b><p>Your site has no real visitors yet, so there\'s no real speed to measure. This score is a practice run — check your real speed free in PageSpeed Insights once visitors start arriving.</p></div>'
    :"";
  $("groups").innerHTML=tiersHtml+notCheckedHtml+notMeasuredHtml;
```

**End of edit request.**
