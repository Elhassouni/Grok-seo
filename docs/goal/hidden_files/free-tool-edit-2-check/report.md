# Free-Tool Edit 2 — Builder Report

**Task:** show all 7 fixes + the full 7-day plan free (hooks #3–#8, #10).
**Grounded against:** live v60 (`~/workspace/space-versions/seo-quick-check/v60/tree/index.html`,
sha256 `0a15431c363c1732bd137382be514ceddc47daa73eb63815735706f49e5dcd3e`, 4,771 lines),
byte-identical to the mirror `~/workspace/ts-spaces/seo-quick-check/index.html`.
**Live files NOT edited** (artifact.edit is unavailable to subagents). The patch was applied to a
scratch copy only and verified in headless Chromium; the exact `artifact.edit` request text is
in the section below, ready to paste in as-is.
**Patched copy:** `work/index-patched.html`, sha256
`22b622e22b471b021cc0ff8ec697b56707098f88bed652bd5287f640c2a21e6f`, 4,760 lines.
**Diff v60 → patched:** exactly the 4 replacements below, nothing else (verified with `diff`).

## Where the full fix content lives (no invention needed)

The full content for fixes 3–7 already exists in the tool's own data — the exact code path the
$49 unlock already used. `renderLocked()` (v60 lines 3550–3560) rendered full cards when
`auditState.unlocked` was true:

```js
lockedIssues.map(function(c,i){return fixCardHtml(c,i+2)}).join("")
```

`fixCardHtml` → `fixDetailHtml` renders, from the same issue objects, the check, why it
matters, the ordered steps, the copy-paste fix, where to click, how long, and how to check it
worked (`stepsFor` / `copyFixFor` / `whereFor` / `checkFor` / `c.detail` — the same data the
$49 report builder uses). This edit only stops gating that branch behind the unlock. No fix
steps or copy-paste text were written by hand. Headlines, impact/effort/points tags and points
values are unchanged: teaser and full card both use the same `headlineFor` / `impactTag` /
`effortTag` / `pointsTag` on the same objects — verified verbatim against the v60 teasers
(see "Unchanged areas").

## The patch — 4 replacements

### R1 — static heading + count (v60 lines 1385–1386)
Old:
```html
        <h3 id="lockedHeading">5 more fixes waiting</h3>
        <p class="locked-count" id="lockedCount">2 of the top 7 shown free</p>
```
New:
```html
        <h3 id="lockedHeading">Your 7 fixes</h3>
        <p class="locked-count" id="lockedCount">Fix 3 to 7 of the top 7</p>
```

### R2 — delete the locked-teaser renderer (v60 lines 3530–3534)
Delete entirely (it is only called by the removed locked branch of `renderLocked`):
```js
  function lockedCardHtml(c,i){
    return '<article class="locked-teaser"><span class="teaser-num" aria-label="Fix '+(i+1)+'">'+(i+1)+'</span>'
      +'<span class="teaser-title">🔒 '+esc(headlineFor(c))+'</span>'
      +'<span class="fix-tags">'+impactTag(c,priorityFor(c)>=78)+effortTag(timeFor(c))+pointsTag(c)+'</span></article>';
  }
```

### R3 — `renderLocked`: always render full fix cards, plain heading/count (v60 lines 3553–3558)
Old:
```js
    $("lockedHeading").textContent=auditState.unlocked?"The rest of your fixes":lockedIssues.length+" more fix"+(lockedIssues.length===1?"":"es")+" in the full report";
    $("lockedCount").textContent=freeIssues.length+" of "+(allIssues.length>7?"the top 7":issues.length)+" shown free";
    $("lockedList").className=auditState.unlocked?"fix-list":"locked-teasers";
    $("lockedList").innerHTML=auditState.unlocked
      ?lockedIssues.map(function(c,i){return fixCardHtml(c,i+2)}).join("")
      :lockedIssues.map(function(c,i){return lockedCardHtml(c,i+2)}).join("");
```
New:
```js
    $("lockedHeading").textContent="Your 7 fixes";
    $("lockedCount").textContent="Fix "+(freeIssues.length+1)+" to "+issues.length+" of the top "+(allIssues.length>7?7:issues.length);
    $("lockedList").className="fix-list";
    $("lockedList").innerHTML=lockedIssues.map(function(c,i){return fixCardHtml(c,i+2)}).join("");
```
Note: the count line is dynamic — for the sample it renders "Fix 3 to 7 of the top 7"; for an
audit with fewer issues it renders the true range (e.g. "Fix 3 to 5 of the top 5"). `issues`
is the top-7 slice (`issues=allIssues.slice(0,7)`, line 3306), `freeIssues`/`lockedIssues`
its first-2 / rest split (line 3307) — all already in scope in `renderLocked`.

### R4 — `renderPlan`: every day open + tickable, locked branch removed (v60 lines 4180–4189)
Old:
```js
      var open=auditState.unlocked||d.day<=2||!d.issue;
      var done=d.issue?!!auditState.fixed[idx]:!!d.done;
      var meta="About "+d.time+" min"+(d.issue&&d.issue.points!=null?" · wins back about +"+d.issue.points+" pts":"");
      var tick=open
        ?'<input type="checkbox" data-day="'+d.day+'"'+(done?" checked":"")+' aria-label="Mark Day '+d.day+' as done">'
        :'<input type="checkbox" disabled aria-label="Day '+d.day+' is locked in the full report">';
      var body;
      if(!open){
        body='<span class="plan-meta">'+esc(meta)+'</span><span class="pill locked">🔒 In the full report</span>';
      }else if(d.issue){
```
New:
```js
      var done=d.issue?!!auditState.fixed[idx]:!!d.done;
      var meta="About "+d.time+" min"+(d.issue&&d.issue.points!=null?" · wins back about +"+d.issue.points+" pts":"");
      var tick='<input type="checkbox" data-day="'+d.day+'"'+(done?" checked":"")+' aria-label="Mark Day '+d.day+' as done">';
      var body;
      if(d.issue){
```
Days 3–7 now render exactly like Days 1–2: meta + "See Fix N above ↑" link to the fix card
(where the steps live — the plan's own intro line already says "the steps live there, told
once"). The plan paywall note line (line 4200) is **not** touched — it stays for Edit 3,
per the brief. The `setUnlocked()` / `resetLockedState()` flows are untouched; after a $49
click the page behaves as before (order card hides, SERP unblurs, suggest box shows, plan
rows gain the dashboard link) — verified with a click, no errors.

## Verification — patched copy, headless Chromium (driver `work/driver.js`)

Sample audit (Sunrise Bakery) on load, desktop 1280×900 + mobile 390px. Full results in
`observations.json`. Screenshots below.

| Check | Desktop | Mobile 390px |
|---|---|---|
| 7 fix cards shown (`#fixList` 2 + `#lockedList` 5), ids `fix-1`–`fix-7` all present | YES | YES |
| Fix 3–7 full cards: headline, check line, AI signal, Why it matters, ordered steps (3 each), copy-paste box (56/157/68/129/36 chars), Where to click, How long, How to check it worked | YES, all 5 | YES, all 5 |
| 🔒 teaser rows left (`#lockedList .locked-teaser`) | 0 | 0 |
| Heading / count | "Your 7 fixes" / "Fix 3 to 7 of the top 7" | Same |
| "locked" / "in the full report" / "shown free" / 🔒 anywhere in rendered `#lockedSec` or `.plan` text | NONE | NONE |
| Plan: all 7 checkboxes enabled, aria "Mark Day N as done", "See Fix N above ↑" on all 7 rows | YES | YES |
| Ticking works: Day 5 checkbox clicked → checked, row gets `.done` (green tick + strikethrough in `d4`) | YES | n/a (same code path) |
| Sample intact: 60/100, Grade C, 53/14/18/15, +6/+8, "60 to about 74" | YES | YES |
| Dashboard still free + visible, no click (history, AI checker, first keywords; no $49 inside) | YES | YES |
| Google preview still blurred (`serp-locked`, lock note visible) | YES | YES |
| Suggest box still hidden (`display:none`) | YES | YES |
| $49 card: wording + position unchanged (verified verbatim vs v60 probe) | YES | YES |
| Plan paywall note + "See the full report" link still present (Edit 3's) | YES | YES |
| One-link rule: exactly 1 input in `#auditForm` (`#siteUrl`) | 1 | 1 |
| email / account / signup counts in source vs v60 | 59 / 54 / 7 — identical | — |
| `$49` occurrences in source vs v60 | 7 — identical | — |
| Horizontal overflow | 0px (1280 = 1280) | 0px (390 = 390) |
| Console / page errors | 0 page errors; only the pre-existing Google Fonts fetch failure (`ERR_TUNNEL_CONNECTION_FAILED`, sandbox-blocked, same as Edit 1) | Same |
| $49 button click after patch: no error; 7 cards + plan stay fully shown; SERP unblurs + suggest box shows (pre-existing unlock behaviour) | YES | n/a |

**Headlines + tags verified verbatim against the v60 teasers** (independent probe of the live
v60 file, `work/probe_v60.js`): all 5 headlines and all 5 tag strings match character-for-character
between the v60 teaser rows and the patched full cards — including fix 5's tag
"No score points — wins map clicks" (the hook audit's paraphrase "No points on this score…"
is the dashboard's wording, not the tag). The free fixes' full text, free-points line,
plan paywall note, How-it-works Step 4 and Three-numbers lines are byte-identical between
v60 and the patched copy.

**Source counts v60 → patched:** "in the full report" 6 → 4 (removed: locked heading,
plan pill; remaining 4 are all Edit 3's — SERP lock note, Three-numbers line, report-builder
comment, `.txt` report teaser). `lockedCardHtml` references 2 → 0. `🔒` 3 → 1 (only the
SERP lock note, Edit 3's). Disabled checkboxes 1 → 0. Dead CSS left in place (same precedent
as Edit 1's dead `.unlock-banner` rules): `.locked-teasers` / `.locked-teaser` rules are now
unused — no element uses them.

## Notes / flags (not defects in this edit)

- **Plan paywall note now slightly inconsistent (by design, Edit 3's to remove):** Days 3–7
  are tickable and their steps are visible, but the note under the plan still says "Days 3
  to 7 open up in the Fix-It Report — $49 once… See the full report". Left in place exactly
  as the brief ordered; Edit 3 removes it.
- **Plan intro line untouched:** "Days 1–2 are your 2 free fixes. Each row points back to
  its fix card above — the steps live there, told once." Still true (Days 1–2 are the 2
  free fixes; every row now points to its fix card). Edit 3 may want to reword its first
  sentence now that all 7 days are free.
- **Verdict upsell lines:** my driver's rendered-text check for "then unlock the full
  report…" returned false on the patched copy — and false on the **original v60 too**
  (same probe). The 60–84-band verdict string exists in source (line 2994) in both versions
  but is not in the rendered sample DOM in either; the patch does not touch lines
  2994–2998 (confirmed by `diff`). Parity holds; Edit 3 owns the verdict lines.
- **Reveal animation:** the first element screenshot of `#lockedSec` showed only cards 3
  and 7 — the middle cards were still in their pre-reveal state (`reveal` class, opacity 0
  until scrolled into view). This is the pre-existing design-polish one-time reveal, which
  applies to the free fix cards too. After scrolling through the page, all 7 cards carry
  class `in` (7/7 desktop, 5/5 locked on mobile) — see `d6`/`m5` screenshots.
- **Sticky nav overlap in element screenshots** (nav bar across a fix card mid-capture):
  pre-existing, flagged by Checker 1b before; not caused by this edit.
- **Live audit not attempted:** the sandbox blocks all external requests (same as the
  Edit 1 checker — even Google Fonts fails). The change is render-only on data already
  present (same issue objects, same functions the unlock path already used), and the sample
  audit exercises the exact patched code paths. A live-audit confirmation still needs an
  environment with external network access.
- **Fix copy boxes contain the tool's own bracketed placeholders** (fix 4: "[Write one
  short paragraph answering each of those three.]"; fix 5: "[your phone number] · [your
  opening hours]"; fix 6: "[name]") — that is the tool's own `copyFixFor` content, shown
  verbatim as the $49 report would show it; nothing was invented or rewritten here.

## Files

- [report.md](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/report.md) — this report
- [observations.json](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/observations.json) — full driver results (desktop, mobile, Day-5 tick test, after-unlock-click)
- [d1-desktop-sample-top.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/d1-desktop-sample-top.png), [d2-desktop-sample-full.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/d2-desktop-sample-full.png), [d3-desktop-fixes-3-7.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/d3-desktop-fixes-3-7.png), [d4-desktop-plan.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/d4-desktop-plan.png), [d5-desktop-after-unlock-click.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/d5-desktop-after-unlock-click.png), [d6-desktop-fixes-3-7-revealed.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/d6-desktop-fixes-3-7-revealed.png)
- [m1-mobile390-sample-top.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/m1-mobile390-sample-top.png), [m2-mobile390-sample-full.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/m2-mobile390-sample-full.png), [m3-mobile390-fixes-3-7.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/m3-mobile390-fixes-3-7.png), [m4-mobile390-plan.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/m4-mobile390-plan.png), [m5-mobile390-fixes-3-7-revealed.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-2-check/m5-mobile390-fixes-3-7-revealed.png)
- work/driver.js — verification driver; work/reveal_probe.js — scroll-through reveal probe; work/probe_v60.js — v60 parity probe; work/apply_patch.py — the exact patch script; work/index-patched.html — patched copy (sha256 `22b622e2…`)

---

## EXACT `artifact.edit` REQUEST TEXT — paste as-is

Apply Free-Tool Edit 2 to the SEO Quick Check artifact (slug `seo-quick-check`, currently
live v60). One change only — show all 7 fixes and the full 7-day plan free. Make exactly
these 4 replacements against the current v60 source, nothing else:

**1. Static heading + count** — replace:
```html
        <h3 id="lockedHeading">5 more fixes waiting</h3>
        <p class="locked-count" id="lockedCount">2 of the top 7 shown free</p>
```
with:
```html
        <h3 id="lockedHeading">Your 7 fixes</h3>
        <p class="locked-count" id="lockedCount">Fix 3 to 7 of the top 7</p>
```

**2. Delete the locked-teaser renderer** (`lockedCardHtml`) entirely:
```js
  function lockedCardHtml(c,i){
    return '<article class="locked-teaser"><span class="teaser-num" aria-label="Fix '+(i+1)+'">'+(i+1)+'</span>'
      +'<span class="teaser-title">🔒 '+esc(headlineFor(c))+'</span>'
      +'<span class="fix-tags">'+impactTag(c,priorityFor(c)>=78)+effortTag(timeFor(c))+pointsTag(c)+'</span></article>';
  }
```

**3. `renderLocked` — always render full fix cards, plain heading/count** — replace:
```js
    $("lockedHeading").textContent=auditState.unlocked?"The rest of your fixes":lockedIssues.length+" more fix"+(lockedIssues.length===1?"":"es")+" in the full report";
    $("lockedCount").textContent=freeIssues.length+" of "+(allIssues.length>7?"the top 7":issues.length)+" shown free";
    $("lockedList").className=auditState.unlocked?"fix-list":"locked-teasers";
    $("lockedList").innerHTML=auditState.unlocked
      ?lockedIssues.map(function(c,i){return fixCardHtml(c,i+2)}).join("")
      :lockedIssues.map(function(c,i){return lockedCardHtml(c,i+2)}).join("");
```
with:
```js
    $("lockedHeading").textContent="Your 7 fixes";
    $("lockedCount").textContent="Fix "+(freeIssues.length+1)+" to "+issues.length+" of the top "+(allIssues.length>7?7:issues.length);
    $("lockedList").className="fix-list";
    $("lockedList").innerHTML=lockedIssues.map(function(c,i){return fixCardHtml(c,i+2)}).join("");
```

**4. `renderPlan` — every day open and tickable, locked branch removed** — replace:
```js
      var open=auditState.unlocked||d.day<=2||!d.issue;
      var done=d.issue?!!auditState.fixed[idx]:!!d.done;
      var meta="About "+d.time+" min"+(d.issue&&d.issue.points!=null?" · wins back about +"+d.issue.points+" pts":"");
      var tick=open
        ?'<input type="checkbox" data-day="'+d.day+'"'+(done?" checked":"")+' aria-label="Mark Day '+d.day+' as done">'
        :'<input type="checkbox" disabled aria-label="Day '+d.day+' is locked in the full report">';
      var body;
      if(!open){
        body='<span class="plan-meta">'+esc(meta)+'</span><span class="pill locked">🔒 In the full report</span>';
      }else if(d.issue){
```
with:
```js
      var done=d.issue?!!auditState.fixed[idx]:!!d.done;
      var meta="About "+d.time+" min"+(d.issue&&d.issue.points!=null?" · wins back about +"+d.issue.points+" pts":"");
      var tick='<input type="checkbox" data-day="'+d.day+'"'+(done?" checked":"")+' aria-label="Mark Day '+d.day+' as done">';
      var body;
      if(d.issue){
```

Do not change anything else: dashboard stays free and visible; Google preview stays blurred;
suggest box stays hidden; the $49 card stays where it is with its wording unchanged; verdict
upsell lines stay; the plan paywall note + "See the full report" link stay; the downloaded
.txt report stays as-is; "How it works" Step 4 and "Three numbers" lines stay; score, sample,
strips, Learn section, Reviews, FAQ and the one-link rule untouched.
