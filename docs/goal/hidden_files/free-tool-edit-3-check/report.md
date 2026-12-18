# Free-Tool Edit 3 — Builder Report

**Live version grounded:** v61, mirror `~/workspace/ts-spaces/seo-quick-check/index.html`
sha256 `22b622e22b471b021cc0ff8ec697b56707098f88bed652bd5287f640c2a21e6f`,
byte-identical to `~/workspace/space-versions/seo-quick-check/v61/tree/index.html`
(4,759 lines). **Mirror NOT touched** — sha re-checked after the work, unchanged.
Patch applied to scratch copy `patched.html` in this folder only (4,737 lines,
155 changed lines vs v61). Verified with headless Chromium (driver `driver.js`,
results `observations.json`).

## Verification — all PASS on the patched copy

| Check | Result |
|---|---|
| Google preview unblurred, no lock note | `#serpCard` has no `serp-locked` class; `#serpLockNote` element gone; title/desc computed `filter: none`; title "Sunrise Bakery | Fresh Bread, Cakes, Pastries and More in Town" visible ([d2-desktop-serp.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-3-check/d2-desktop-serp.png)) |
| Suggest box visible | `display: block`, 4 items (title 56 chars, description 120 chars, heading, intent advice), height 867px with fold open ([d1-desktop-suggest-box.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-3-check/d1-desktop-suggest-box.png)) |
| Plan paywall note + "See the full report" | 0 occurrences rendered and 0 in source |
| Verdict lines | Rendered sample sentence: "OK, but Google is missing you. Fix the 2 things below first." — no unlock clause. See the `vx` caveat below |
| "How it works" Step 4 | Rendered: "Fix 7 things free, not 200" / "Every problem is ranked by impact. You get all 7, each with the exact steps and copy-paste fixes. Then a 7-day plan, one job a day." ([d6-desktop-how-it-works.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-3-check/d6-desktop-how-it-works.png)) |
| "Three numbers" | Rendered: big "7 free fixes", "Free, all of it", "Every problem is ranked by impact. You get all 7, free — the ones that matter most first." ([d7-desktop-three-numbers.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-3-check/d7-desktop-three-numbers.png)) |
| Free .txt report = full report | Downloaded `seo-quick-check-audit.txt` (10,373 chars): heading "YOUR 7 FIXES, IN IMPACT ORDER:", 7 numbered fix sections, 7× "Do this, in order:", 7× "Copy and paste this", fix 7 in full (steps + 36-char copy-paste + where to click + how long + how to check); zero `$49`, zero "IN THE FULL REPORT", zero "in the full report" ([free-report-download.txt](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-3-check/free-report-download.txt)) |
| $49 card at end of page | DOM order: `lockedSec → planList → dashboard → serpCard → checksFold → orderCard` (rect tops: plan 11438, dashboard 12276, serp 18232, orderCard 18966). Card visible, all other wording verbatim ([d3-desktop-order-card.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-3-check/d3-desktop-order-card.png)) |
| "$49" in exactly one place | Rendered: 3 occurrences, all inside `#orderCard` (heading, once-line, button). Source: 5 (those 3 + 2 old comments) |
| $49 button click | Downloads the full report (`SEO QUICK CHECK AUDIT`, 15,254 chars: top 7 fixes, FULL CHECKS, SUGGESTED TITLE/DESCRIPTION/HEADING, 7-DAY PLAN, no `$49`); order card stays `display: block`, dashboard stays visible, 7 fix cards intact, no banner, no scroll-jump, no JS error ([full-report-download.txt](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-3-check/full-report-download.txt)) |
| Sticky bar + hero + plan intro | "Copy 7 fixes"; click copies all 7 fixes (captured clipboard: 7× "FIX N —", 8,247 chars, includes FIX 7); hero lede "Your score and your 7 fixes, in plain English."; plan intro "All 7 days are free. …" |
| Plan Days 3–7 tickable | All 7 checkboxes enabled, "Mark Day N as done"; Day 5 click-test: checked, row class `plan-row done` |
| Sample intact | 60/100, Grade C, 53/14/18/15, free-points line "Together, your 2 free fixes are worth about +14 points — done fully, they would take your score from 60 to about 74." |
| Dashboard free + visible | History, AI checker, first keywords all present, no click |
| All 7 fixes fully shown | 7 `.fix-card`s, ids `fix-1`–`fix-7`, headlines unchanged |
| One-link rule | Exactly 1 input in `#auditForm` (`#siteUrl`) |
| Unlock code gone | Source: `unlocked` 0, `setUnlocked` 0, `resetLockedState` 0, `serpLockNote` 0, "unlock the full report" 0 |
| Overflow / errors | 0px desktop 1280 and mobile 390 (390 = 390); zero page errors; only console entry is the pre-existing Google Fonts fetch failure (`ERR_TUNNEL_CONNECTION_FAILED`, sandbox-blocked, same as Edits 1–2) |
| Live audit | UNDETERMINED — sandbox blocks all external requests, no Microlink quota spent (same as Edits 1–2) |

## Caveats the Checker / parent must know

1. **The verdict `vx` strings are DEAD CODE — this is the big one.** `vx` is
   assigned at v61 lines 2993–2996 and never read anywhere in the file (only
   `vt` is used, in the two report builders). The rendered verdict is
   `#verdictSentence`, set by the inline ternary at line 3042, which has NO
   unlock clause in any band. I reworded the two `vx` strings per the brief
   (source-only), but **that change cannot show on the sample, in any band**,
   because `vx` never renders. The rendered sentence ("Fix the 2 things below
   first.") is unchanged, per the hook audit's keep-list. The <40 band likewise
   exists only in the dead string — no rendered <40 verdict could be observed
   (sample is 60). If the intent was to change what visitors see, the
   `#verdictSentence` ternary is the live code, not `vx`.
2. **Bullet 4 / "dashboard summary" gap.** The brief's parenthetical said the
   bullets should describe "your dashboard summary", but the actual
   `fullReportText` downloaded by the $49 button contains NO dashboard content
   (no score history, AI answers, or keywords) — it holds score, top 7 fixes,
   full checks, suggested title/description/heading, 7-day plan. So bullet 4
   covers the full checks list instead ("Every check, pass or fail, in the
   same file"). Adding a dashboard summary to the download would be a separate
   change.
3. **Bullet 1 needed a JS change too.** The static `<li id="orderIssuesBullet">`
   is overwritten at runtime by line 3311 (`$("orderIssuesBullet").textContent
   = ...`). The first verification run caught this (screenshot showed the old
   bullet 1 while bullet 4 was new); the patch now updates BOTH the static HTML
   and the JS branches.
4. **"End of the page" = end of the results section.** The card now sits after
   "Check another website", before the sticky bar / "How it works" — after
   fixes, plan, dashboard, preview and detailed checks. It is NOT at the
   literal bottom of the page (after FAQ). If the literal bottom was meant,
   it is a one-block move.
5. **In-block headings updated with #17/#18.** Step 4 heading "Fix 2 things
   free, not 200" → "Fix 7 things free, not 200"; Three-numbers big "2 free
   fixes" → "7 free fixes" and heading "Free first, not everything" → "Free,
   all of it". Both directly contradicted the rewritten lines in the same block.
6. **Left unchanged, per scope** (still say "2 free fixes"): "Your 2 free
   fixes" section heading + "Your 2 free fixes are free forever" (audit
   keep-list), meta description, sample note ("Its score, 2 free fixes and
   7-day plan"), final CTA tagline ("One link, one score, 2 free fixes, 7
   days."), rendered verdict sentence, 40–59 band, honestyText. Flag for a
   follow-up consistency pass if wanted.
7. **History-chart date label defect NOT fixed.** The Hour 31 Checker defect
   (desktop "17 Dec 2026" label truncated, 94px overflow) is pre-existing and
   out of this edit's scope; it needs a fix-or-accept call before the
   free-tool report.
8. **Dead CSS left in place** (same precedent as Edits 1–2): `.serp-locked`
   rule (line 345) and `.plan-paywall-note` rule (line 919) are now unused.
9. Plan filler line (~line 4275, "from the copy-paste section of your full
   report") left unchanged — not a hook, only shows on audits with <7 issues.

## Files in this folder

- `patched.html` — the patched scratch copy (v61 + this edit, 4,737 lines)
- `apply_patch.py` — the exact patch, reproducible from pristine v61
- `driver.js`, `probe_step4.js` — verification drivers
- `observations.json` — full machine-readable results
- `free-report-download.txt`, `full-report-download.txt` — the two downloaded reports
- `d1`–`d7`, `m1`–`m3` — screenshots (desktop + 390px mobile)

---

## EXACT `artifact.edit` REQUEST — paste as-is

Apply Free-Tool Edit 3 to SEO Quick Check (artifact slug `seo-quick-check`,
live v61). All old strings below are verbatim from v61 — match each exactly
once (except where noted). Do NOT change anything else: score, sample, 7 fixes
content, dashboard, strips, Learn, Reviews, FAQ, one-link rule.

**1. Google preview — remove the blur class** (static HTML):
- OLD: `        <div class="card serp-locked" id="serpCard">`
- NEW: `        <div class="card" id="serpCard">`

**2. Google preview — delete the lock note div** (static HTML, delete the whole line):
- OLD: `          <div class="serp-lock-note" id="serpLockNote">🔒 Your Google preview is in the full report. Get the full report above to see how your site looks in search.</div>`

**3. Move the $49 card to the end of the results section.** Cut the whole
`<div class="order-card" id="orderCard"> … </div>` block (from
`      <div class="order-card" id="orderCard">` through the `      </div>`
after `<p class="fineprint">Test price. Demo only — no payment is taken.</p>`,
plus the blank line after it) from its current spot between `#lockedSec` and
the `.plan` div, and insert it immediately after the
`      <p class="check-another"><button type="button" class="linklike" data-action="reset">Check another website</button></p>`
line (with a blank line between), before the closing `</div>` of the results
section and the sticky bar. The card ends up after all 7 fixes, the full plan,
the preview and the dashboard.

**4. $49 card "You get" bullets** (static HTML — bullets 2 and 3 UNCHANGED):
- OLD: `<li id="orderIssuesBullet">The top 7 issues, each with copy-paste fixes</li>`
- NEW: `<li id="orderIssuesBullet">All 7 fixes in one file, each with copy-paste fixes</li>`
- OLD: `<li>Your personal dashboard to tick fixes off, re-check your score and watch it move over time</li>`
- NEW: `<li>Every check, pass or fail, in the same file</li>`
Keep heading "Get the full report — $49", sub "Fix-It Report (test price)",
price line, once-line, reassure line, button and fineprint verbatim.

**5. Same bullet 1 in JS** — the static `<li>` is overwritten at runtime
(around line 3311):
- OLD:
```
  $("orderIssuesBullet").textContent=allIssues.length>7
    ?"The top 7 issues, each with copy-paste fixes"
    :"All "+issues.length+" issue"+(issues.length===1?"":"s")+", each with copy-paste fixes";
```
- NEW:
```
  $("orderIssuesBullet").textContent=allIssues.length>7
    ?"All 7 fixes in one file, each with copy-paste fixes"
    :"All "+issues.length+" fix"+(issues.length===1?"":"es")+" in one file, each with copy-paste fixes";
```

**6. Plan intro** (static HTML):
- OLD: `Days 1–2 are your 2 free fixes. Each row points back to its fix card above — the steps live there, told once. Tick a day off when it's done.`
- NEW: `All 7 days are free. Each row points back to its fix card above — the steps live there, told once. Tick a day off when it's done.`

**7. Hero lede** (static HTML):
- OLD: `Your score and your 2 free fixes, in plain English.`
- NEW: `Your score and your 7 fixes, in plain English.`

**8. Static hand-off text** (static HTML, `#handOffText` placeholder):
- OLD: `It has your score and your 2 free fixes with the exact steps.`
- NEW: `It has your score and all 7 fixes with the exact steps.`

**9. Sticky bar button** (static HTML):
- OLD: `<button class="btn btn-primary" id="btnCopyTop3" type="button">Copy 2 free fixes</button>`
- NEW: `<button class="btn btn-primary" id="btnCopyTop3" type="button">Copy 7 fixes</button>`

**10. "How it works" Step 4** (heading + line):
- OLD: `<h3>Fix 2 things free, not 200</h3>`
- NEW: `<h3>Fix 7 things free, not 200</h3>`
- OLD: `Every problem is ranked by impact. You get the top 2 free, each with the exact steps — then the full report unlocks the rest of the top 7 issues with copy-paste fixes. Then a 7-day plan, one job a day.`
- NEW: `Every problem is ranked by impact. You get all 7, each with the exact steps and copy-paste fixes. Then a 7-day plan, one job a day.`

**11. "Three numbers"** (whole block, one line):
- OLD: `<div><div class="big">2 free fixes</div><h3>Free first, not everything</h3><p>Every problem is ranked by impact. You get the 2 that matter most up front, free — the rest of the top 7 issues are in the full report.</p></div>`
- NEW: `<div><div class="big">7 free fixes</div><h3>Free, all of it</h3><p>Every problem is ranked by impact. You get all 7, free — the ones that matter most first.</p></div>`

**12. Verdict strings** (JS `vx`, lines ~2994 and ~2996 — note: these strings are
currently dead code, never rendered; the rendered verdict sentence is separate
and stays unchanged):
- OLD: `Fix the 2 free fixes first, then unlock the full report for the rest of the top 7 issues. Re-audit to confirm the score moved, then check back monthly — Google typically needs 3–6 months to show the full benefit.`
- NEW: `Fix the 7 fixes below first. Re-audit to confirm the score moved, then check back monthly — Google typically needs 3–6 months to show the full benefit.`
- OLD: `Work through the 2 free fixes first, then unlock the rest of the top 7 issues; each one is a same-day job.`
- NEW: `Work through the 7 fixes below first; each one is a same-day job.`

**13. Drop `unlocked` from the auditState literal** (around line 3309):
- OLD: `label:label||url||"",unlocked:false,fixed:issues.map(function(){return false})`
- NEW: `label:label||url||"",fixed:issues.map(function(){return false})`

**14. `renderPlan` — drop the dashboard tick-off link:**
- OLD:
```
        body='<span class="plan-meta">'+esc(meta)+'</span><a class="fix-link" href="#fix-'+d.day+'">See Fix '+d.day+' above ↑</a>'
          +(auditState.unlocked?'<a class="fix-link" href="#dashboard">Tick it off in your dashboard →</a>':"");
```
- NEW:
```
        body='<span class="plan-meta">'+esc(meta)+'</span><a class="fix-link" href="#fix-'+d.day+'">See Fix '+d.day+' above ↑</a>';
```

**15. `renderPlan` — delete the plan paywall note:**
- OLD: `    }).join("")+(auditState.unlocked?"":'<p class="plan-paywall-note">Days 3 to 7 open up in the Fix-It Report — $49 once, no subscription, and yours to keep. <a class="fix-link" href="#orderCard">See the full report</a></p>');`
- NEW: `    }).join("");`

**16. Plan checkbox handler — dashboard re-render unconditional:**
- OLD: `        if(d&&d.issue){auditState.fixed[day-1]=cb.checked;if(auditState.unlocked)renderDashboard()}`
- NEW: `        if(d&&d.issue){auditState.fixed[day-1]=cb.checked;renderDashboard()}`

**17. `updateHandOff` — remove the unlocked branching entirely:**
- OLD:
```
  function updateHandOff(){
    var full=auditState.unlocked;
    $("handOffText").textContent=full
      ?"Download your full report and send it to whoever looks after your website — or keep it for yourself. It has your score, every top fix with its exact steps, and your 7-day plan. No signup, no email wall: the download is yours straight away."
      :"Download your free report and send it to whoever looks after your website — or keep it for yourself. It has your score and your "+freeIssues.length+" free fix"+(freeIssues.length===1?"":"es")+" with the exact steps. No signup, no email wall: the download is yours straight away.";
    $("btnDownload").textContent=full?"Download full report (.txt)":"Download free report (.txt)";
    $("btnCopyReport").textContent=full?"Copy full report":"Copy free report";
    lastReport=full?fullReportText:freeReportText;
  }
```
- NEW:
```
  function updateHandOff(){
    $("handOffText").textContent="Download your free report and send it to whoever looks after your website — or keep it for yourself. It has your score and all "+issues.length+" fixes with the exact steps. No signup, no email wall: the download is yours straight away.";
    $("btnDownload").textContent="Download free report (.txt)";
    $("btnCopyReport").textContent="Copy free report";
    lastReport=freeReportText;
  }
```

**18. Replace `setUnlocked` + `resetLockedState` with a download handler.**
Delete the whole `setUnlocked` function, the whole `resetLockedState`
function, and the `resetLockedState();` call line. Replace with:
```
  /* Demo button: the report is free on the page now, so the button
     just downloads the full report — it hides nothing and shows no banner. */
  function downloadFullReport(){
    if(!fullReportText)return;
    var blob=new Blob([fullReportText],{type:"text/plain"});
    var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="seo-quick-check-audit.txt";
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
  }
```
Keep `renderFree();renderLocked();` where it was, and change the binding:
- OLD: `  $("btnUnlock").onclick=setUnlocked;`
- NEW: `  $("btnUnlock").onclick=downloadFullReport;`

**19. Sticky copy — copy all 7 fixes:**
- OLD: `/* sticky "Copy 2 free fixes": plain text of the 2 free fixes */`
- NEW: `/* sticky "Copy 7 fixes": plain text of all 7 fixes */`
- OLD: `lastTop3=issues.slice(0,2).map(function(c,i){`
- NEW: `lastTop3=issues.map(function(c,i){`
- OLD: `setTimeout(function(){btn.textContent="Copy 2 free fixes"},2000);`
- NEW: `setTimeout(function(){btn.textContent="Copy 7 fixes"},2000);`

**20. Plan comment** (accuracy only):
- OLD: `Day 1 = free issue 1, Day 2 = free issue 2 (Days 1–2 are the 2 free fixes)`
- NEW: `Day 1 = issue 1, Day 2 = issue 2 (Days 1–7 are the 7 fixes, all free)`

**21. Free downloadable report becomes the full report** (in the `freeLines`
builder):
- OLD:
```
  /* the free downloadable report: score, how it is worked out, the free
     fixes in full, and the locked fixes by title only — the locked steps
     stay in the full report, exactly as on the page */
```
- NEW:
```
  /* the free downloadable report: score, how it is worked out, and all
     7 fixes in full, exactly as on the page */
```
- OLD: `"YOUR "+freeIssues.length+" FREE FIX"+(freeIssues.length===1?"":"ES")+", IN IMPACT ORDER:"`
- NEW: `"YOUR "+issues.length+" FIX"+(issues.length===1?"":"ES")+", IN IMPACT ORDER:"`
- OLD (delete the whole teaser block):
```
  if(lockedIssues.length){
    freeLines.push("",""+lockedIssues.length+" MORE FIX"+(lockedIssues.length===1?"":"ES")+" IN THE FULL REPORT — $49 once, no subscription, no trial, no card stored, no auto-renewal. For one website — your top fixes, written so you can do them this week:");
    lockedIssues.forEach(function(c,i){
      freeLines.push((i+freeIssues.length+1)+". "+headlineFor(c)+" — "+pointsText(c)+".");
      freeLines.push("   Why it matters: "+c.detail);
      freeLines.push("   The steps, copy-paste fix and where to click are in the full report.");
    });
  }
```
- NEW (same per-fix lines as the free-fixes loop above it, numbering continued):
```
  lockedIssues.forEach(function(c,i){
    freeLines.push((i+freeIssues.length+1)+". "+headlineFor(c)+" ["+(priorityFor(c)>=78?"High impact":"Medium impact")+"]");
    freeLines.push("   "+pointsText(c)+".");
    freeLines.push("   Check: "+c.label);
    freeLines.push("   Why it matters: "+c.detail);
    freeLines.push("   Do this, in order:");
    stepsFor(c).forEach(function(step,j){freeLines.push("   "+(j+1)+". "+step)});
    freeLines.push("   Copy and paste this ("+copyFixFor(c).length+" characters): "+copyFixFor(c));
    freeLines.push("   Where to click: "+whereFor(c).map(function(w){return w[0]+": "+w[1]}).join(" | "));
    freeLines.push("   How long: about "+timeFor(c)+" minutes");
    freeLines.push("   How to check it worked: "+checkFor(c));
  });
```

**After applying, verify:** no `unlocked`, `setUnlocked`, `resetLockedState`,
`serpLockNote` or "See the full report" anywhere in the file; "$49" only inside
`#orderCard`; sample still 60/100 Grade C; 0px overflow at 390px; no JS errors.
