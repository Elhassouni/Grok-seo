# Build Specs — Three Tailored Solutions (Build Team, 2026-12-16)

Prepared by the Builder, 2026-12-16 ~17:41. Ayoub approved building ALL three,
in order: (1) "Did it work?", (2) AI checker, (3) first keywords.

## ⚠️ Why this is a spec, not an applied edit (two blockers)

1. **Design-polish edit still in flight.** The board says the Coordinator applied
   the design-polish spec at ~17:24 and it is awaiting verification. The
   design team owns the artifact until it reports done. Do NOT apply any build
   until the board says the design-polish edit is verified and the build team
   has claimed the artifact.
2. **No `artifact.edit` / `artifact.status` / `artifact.inspect` in this
   session.** Loading the `artifact` namespace returned only
   `artifact.restore`, `artifact.share`, `artifact.unshare` — the same
   limitation the design-polish Builder hit. The parent agent (which has the
   artifact tools) must apply each build with **one `artifact.edit` call**
   per build, in order, with Checker sign-off between builds.

## Anchors — what they were verified against

All verbatim anchors below were copied from the local mirror
`~/workspace/ts-spaces/seo-quick-check/index.html` (3,597 lines), which
already contains the design-polish changes (`scoreNote`, `scoreAfter`,
`paintScore`, `watchFixCards`, marigold first-fix card, `.recheck-prompt`).
The applying agent must confirm the live artifact version matches this
mirror before applying — if the live version differs, re-ground the anchors
from the live version first. The source file was READ ONLY, never edited
(per `~/workspace/ts-spaces/seo-quick-check/AGENTS.md`: build only through
the web-artifact tools).

## Standing rules (all three builds)

- One website-link box only — no keywords, description, location or signup
  fields. Same Sunrise Bakery 60/100 Grade C sample. Same 2 free fixes
  (+6/+8, 60 → about 74) and same $49 card wording ("$49 once. No
  subscription, no trial, no card stored, no auto-renewal"). Same warm human
  look (cream dotted paper, coral/marigold/teal/plum, Caveat labels,
  marigold ring — no dark 3D, no glass/neon/glow). Same sections and order.
  The 9 free Learn SEO lessons stay. Mobile clean at 390px, 0px horizontal
  overflow, no console errors. No public re-share (only Ayoub approves).
  Score breakdown (53/14/18/15) untouched. No fake reviews, testimonials,
  customer counts, photos, or copied competitor text/design.
- Honesty: the tool is a static client-only page with no backend and no
  server. Build only what is real on that page. Never invent search
  volumes, difficulty scores, AI mentions, rankings or visitor numbers.
  Anything estimated is labelled as an estimate. Anything that cannot be
  honestly known says so in plain words instead of showing a made-up figure.

---

# BUILD 1 — "Did it work?" (re-check + score over time + guard)

## What it adds

1. Every completed audit (sample or live link) records one dated point:
   date, score, and the set of failing checks — stored in the visitor's own
   browser (`localStorage`, key `sqc-history-v1`), one history per audited
   website. Nothing is sent anywhere; there is no server, no account, no
   email.
2. A "Your score over time" block in the dashboard: one simple line (inline
   SVG polyline, no library) with a dot per dated point, plus a plain list
   of the points ("16 Dec 2026 — 60"). The sample's first point is 60; after
   the customer fixes things and re-checks, the new point shows the move
   (60 → about 74) with its date.
3. A plain-words guard notice in the same block when a re-check drops or
   something changed: it names what newly fails (up to 2 by their plain
   label, then "and N more") and what to look at ("see the fixes marked
   'to fix' below"), and notes what now passes that failed before.
4. A plain line in the block: "Saved on this device only — we don't keep
   your scores anywhere else. Clearing this browser's data clears the
   history."

## How it works (design decisions — keep these)

- **History key:** `localStorage` key `sqc-history-v1`, a JSON object keyed
  by normalised URL (lowercase host, no protocol, no trailing slash, no
  `www.`). Each value is an array of points, oldest first, capped at 24
  (drop the oldest). One point: `{d:"2026-12-16", s:60, f:["group|label", …]}`
  where `f` is the failing checks' `group + "|" + label` (checks are
  objects `{group, label, status, detail, fix, weight}` — see `add()` in
  `analyze()`; `group|label` is the stable key, there is no numeric id).
  All `localStorage` access wrapped in try/catch (private mode can throw).
  If storage is unavailable, the block still renders with a line saying
  the history could not be saved on this device.
- **When a point is recorded:** at the end of a completed `analyze()` run
  (sample and live alike), after the score is final. The sample records
  under its own URL key and is labelled "Sunrise Bakery (sample)".
- **No duplicate same-day identical points:** do NOT add a point if the
  previous point for that URL has the same score AND the same failing set
  AND today's date — re-running an unchanged sample would otherwise stack
  identical dots. Add a point when there is no previous point, the score
  differs, the failing set differs, or the last point is from an earlier
  date.
- **Measured scores only:** ticking a fix in the dashboard grows the ring
  (design polish, already in) but does NOT add a history point — only a
  real re-check does. The "60 → about 74" line stays the projection; the
  history line shows measured scores.
- **Re-check already exists — reuse it, don't rebuild it:** the
  `data-action="recheck"` handler scrolls to the top and re-runs
  `$("btnAudit").click()` with `lastLiveUrl`, or focuses the box. The
  "Re-check after fixing" button in `.recheck-prompt` and in the dashboard
  all-done state already exist. Build 1 only adds the recording + the
  history block + the guard notice.

## Sub-edit 1 — CSS (insert immediately before the closing `</style>` tag)

```css
/* ---- Build 1 "Did it work?": score history + guard (2026-12-16) ---- */
.history-block{margin-top:18px;background:var(--panel);border:2px solid var(--line);border-radius:20px;padding:18px}
.history-block h4{font-size:1.15rem;margin:0 0 4px}
.history-block .history-sub{color:var(--muted);font-size:.95rem;margin:0 0 12px}
.history-chart{width:100%;height:auto;display:block}
.history-chart .h-line{fill:none;stroke:var(--sun-deep);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.history-chart .h-dot{fill:var(--sun-deep);stroke:var(--panel);stroke-width:2}
.history-chart .h-grid{stroke:var(--line);stroke-width:1}
.history-chart .h-lab{font-size:11px;fill:var(--muted)}
.history-list{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}
.history-list li{font-weight:600}
.history-list li span{color:var(--muted);font-weight:400}
.history-guard{margin-top:12px;background:#fff7e0;border:2px solid var(--sun-deep);border-radius:14px;padding:14px}
.history-guard.good{background:#eef7ee;border-color:var(--green)}
.history-guard p{margin:0}
.history-guard p+p{margin-top:8px}
.history-saved{margin:12px 0 0;font-size:.92rem;color:var(--muted)}
.history-empty{color:var(--muted);margin:0}
@media (max-width:620px){
  .history-block{padding:14px}
}
```

## Sub-edit 2 — History helpers (insert immediately before `function renderDashboard(){`)

Anchor (verbatim, local mirror line ~2971):
```js
  function renderDashboard(){
```

Insert before it:
```js
  /* ---- Build 1 "Did it work?": score history in this browser only ---- */
  var HISTORY_KEY="sqc-history-v1",HISTORY_MAX=24;
  function historyKeyFor(url){
    var u=String(url||"").toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/\/+$/,"");
    return u||"sample";
  }
  function loadHistory(){
    try{var raw=localStorage.getItem(HISTORY_KEY);return raw?JSON.parse(raw):{}}catch(e){return null}
  }
  function saveHistory(all){
    try{localStorage.setItem(HISTORY_KEY,JSON.stringify(all));return true}catch(e){return false}
  }
  function failingKeys(checks){
    return checks.filter(function(c){return c.status!=="pass"}).map(function(c){return c.group+"|"+c.label});
  }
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
  function fmtHistDate(dstr){
    var parts=dstr.split("-");var months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return (+parts[2])+" "+months[(+parts[1])-1]+" "+parts[0];
  }
  function plainFailLabel(key){
    var label=key.split("|").slice(1).join("|");
    if(/noindex/i.test(label))return "a hidden setting telling Google to hide the page";
    if(/Canonical/i.test(label))return "Google not being told which version of the page is the main one";
    if(/https/i.test(label))return "the site address not being secure";
    if(/Mobile setup/i.test(label))return "the page not fitting phone screens";
    if(/Schema markup/i.test(label))return "business details not being labelled for Google";
    if(/Social sharing/i.test(label))return "the page looking broken when shared";
    if(/main heading|Subheadings/i.test(label))return "the main headline";
    if(/alt text|images described/i.test(label))return "photos with no written description";
    if(/title/i.test(label))return "the page title";
    if(/description/i.test(label))return "the Google description";
    return label;
  }
  function historyBlockHtml(url){
    var all=loadHistory();
    var head='<div class="history-block"><h4>Your score over time</h4>'
      +'<p class="history-sub">Each dot is a real check of this site — re-check after fixing and watch the line move.</p>';
    if(all===null){
      return head+'<p class="history-empty">Your history could not be saved on this device (for example, private browsing blocks it). The score above is still yours to use.</p></div>';
    }
    var list=(all[historyKeyFor(url)]||[]);
    if(!list.length){
      return head+'<p class="history-empty">No checks saved yet for this site. Re-check after fixing and your first dot appears here.</p>'
        +'<p class="history-saved">Saved on this device only — we don\'t keep your scores anywhere else. Clearing this browser\'s data clears the history.</p></div>';
    }
    var W=300,H=96,PL=8,PR=8,PT=14,PB=22;
    var xs=function(i){return list.length===1?W/2:PL+(W-PL-PR)*i/(list.length-1)};
    var ys=function(s){return PT+(H-PT-PB)*(1-Math.max(0,Math.min(100,s))/100)};
    var pts=list.map(function(p,i){return xs(i).toFixed(1)+","+ys(p.s).toFixed(1)}).join(" ");
    var dots=list.map(function(p,i){return '<circle class="h-dot" cx="'+xs(i).toFixed(1)+'" cy="'+ys(p.s).toFixed(1)+'" r="5"><title>'+fmtHistDate(p.d)+" — "+p.s+" out of 100</title></circle>"}).join("");
    var firstLab='<text class="h-lab" x="'+PL+'" y="'+(H-6)+'">'+fmtHistDate(list[0].d)+'</text>';
    var lastLab=list.length>1?'<text class="h-lab" x="'+(W-PR)+'" y="'+(H-6)+'" text-anchor="end">'+fmtHistDate(list[list.length-1].d)+'</text>':"";
    var svg='<svg class="history-chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Score over time: '+list.map(function(p){return fmtHistDate(p.d)+" "+p.s}).join(", ")+'">'
      +'<line class="h-grid" x1="'+PL+'" y1="'+ys(100)+'" x2="'+(W-PR)+'" y2="'+ys(100)+'"/>'
      +'<line class="h-grid" x1="'+PL+'" y1="'+ys(50)+'" x2="'+(W-PR)+'" y2="'+ys(50)+'"/>'
      +'<line class="h-grid" x1="'+PL+'" y1="'+ys(0)+'" x2="'+(W-PR)+'" y2="'+ys(0)+'"/>'
      +(list.length>1?'<polyline class="h-line" points="'+pts+'"/>':"")
      +dots+firstLab+lastLab+'</svg>';
    var items=list.map(function(p){return '<li>'+fmtHistDate(p.d)+' — <b>'+p.s+' out of 100</b></li>'}).join("");
    var guard="";
    var last=list[list.length-1],prev=list.length>1?list[list.length-2]:null;
    if(prev){
      if(last.s<prev.s){
        var newly=(last.f||[]).filter(function(k){return (prev.f||[]).indexOf(k)===-1});
        var fixed=(prev.f||[]).filter(function(k){return (last.f||[]).indexOf(k)===-1});
        var named=newly.slice(0,2).map(plainFailLabel);
        var extra=newly.length>2?" and "+(newly.length-2)+" more":"";
        guard='<div class="history-guard"><p><b>Your score went down — from '+prev.s+' on '+fmtHistDate(prev.d)+' to '+last.s+' on '+fmtHistDate(last.d)+'.</b></p>'
          +(newly.length?'<p>What changed: '+named.join(", ")+extra+(newly.length===1?" is":" are")+' now failing. Look at the fixes marked \u2018to fix\u2019 below — start with the first one.</p>':'<p>Nothing new is failing — the score moved for another reason. Look at the checks marked \u2018to fix\u2019 below.</p>')
          +(fixed.length?'<p>Good news: '+fixed.length+' thing'+(fixed.length===1?"":"s")+' that failed before now pass'+(fixed.length===1?"es":"")+'.</p>':"")
          +'</div>';
      }else if(last.s>prev.s){
        var fixedUp=(prev.f||[]).filter(function(k){return (last.f||[]).indexOf(k)===-1});
        guard='<div class="history-guard good"><p><b>It worked — your score went up from '+prev.s+' to '+last.s+' since '+fmtHistDate(prev.d)+'.</b></p>'
          +(fixedUp.length?'<p>'+fixedUp.length+' thing'+(fixedUp.length===1?"":"s")+' that failed before now pass'+(fixedUp.length===1?"es":"")+' — keep going with the fixes still marked \u2018to fix\u2019.</p>':"")
          +'</div>';
      }
    }
    return head+svg+'<ul class="history-list">'+items+'</ul>'+guard
      +'<p class="history-saved">Saved on this device only — we don\'t keep your scores anywhere else. Clearing this browser\'s data clears the history.</p></div>';
  }
```

## Sub-edit 3 — Record a point on every completed audit

Anchor (verbatim, end of `analyze()` where `auditState` is built, local
mirror line ~2741):
```js
  var auditState={issues:issues,freeIssues:freeIssues,lockedIssues:lockedIssues,score:score,grade:grade,url:url,label:label||url||"",unlocked:false,fixed:issues.map(function(){return false}),name:name,topic:topic};
```

Insert immediately AFTER that line:
```js
  recordHistoryPoint(url,score,checks);
```
Notes: `checks` is the array built by `add()` inside `analyze()` (local
mirror line ~2313–2314) and is in scope at the `auditState` line; `url` is
the audited URL (sample URL for the sample). If the applying agent finds
`checks` out of scope at that exact line, move the call to just after the
`renderFree();renderLocked();renderPlan();renderDashboard();` call that
finishes an audit render, passing the same three values — do not invent a
new variable.

## Sub-edit 4 — Show the history block in the dashboard

Anchor (verbatim, inside `renderDashboard()`, local mirror ~2991):
```js
    $("dashBody").innerHTML=html;
```

Insert immediately BEFORE that line:
```js
    html+=historyBlockHtml(st.url);
```
Note: `st` is already defined at the top of `renderDashboard()` as
`var st=auditState,iss=st.issues;`. The dashboard is shown only after
unlock (`setUnlocked()`), which is where the history belongs — it is part
of the $49 "personal dashboard" the order card already promises ("Your
personal dashboard to tick fixes off and track progress"). Do NOT move the
dashboard earlier or show the history block outside it.

## Sub-edit 5 — Mention it on the order card (one line, no new promise)

Anchor (verbatim, local mirror ~1305):
```html
        <li>Your personal dashboard to tick fixes off and track progress</li>
```
Replace with:
```html
        <li>Your personal dashboard to tick fixes off, re-check your score and watch it move over time</li>
```

## Verification checklist for the Checker (Build 1)

- [ ] 0px horizontal overflow at 390px; no console errors.
- [ ] Sample audit unchanged (Sunrise Bakery, 60/100, Grade C, 2 free fixes
      +6/+8, $49 wording unchanged, 53/14/18/15 strip untouched).
- [ ] After unlocking (demo), the dashboard shows "Your score over time"
      with one dot (60, today's date) and the "Saved on this device only"
      line. No server/account/email claim anywhere.
- [ ] Re-checking the unchanged sample adds NO second identical dot.
- [ ] Ticking fixes grows the ring but adds NO history point.
- [ ] History survives a page reload on the same device (localStorage) and
      is per-website (checking another site starts its own line).
- [ ] Guard: simulate a drop by hand-editing the stored point's score in
      devtools (or a second audit with a worse page) — the amber notice
      appears, names what newly fails in plain words, and says what to look
      at. A rise shows the green "It worked" notice.
- [ ] Warm look intact; one link box only; 9 Learn SEO lessons still there.
- [ ] Do NOT share the public link.

---

# BUILD 2 — "Does AI name me?" (AI checker in the dashboard)

## Placement

New block inside the dashboard (`#dashBody`, rendered by
`renderDashboard()`), directly AFTER the Build 1 history block. It is free
in the dashboard and included in the $49 once — it is not a separate
charge and the $49 card wording does not change.

## What it shows (3–5 questions a buyer would ask)

Questions are built from what the page already auto-detects — business
name, topic and city (`auditState.name`, `auditState.topic`; city
detection already exists in the page, see `LOCAL_BUSINESS_TYPES`). For the
sample that gives questions like:

1. "Where can I buy fresh bread in Austin?"
2. "Best bakery in Austin for birthday cakes?"
3. "Is there a bakery near me that makes fresh pastries every morning?"
4. "Sunrise Bakery Austin — what do they sell?"
5. "Where can I order a birthday cake in Austin?"

If name/topic/city cannot be detected, fall back to generic questions
built from the page's own words, and say so ("We couldn't tell from your
page what you sell or where — the questions below are general ones").

## Honest mechanism — read this before building

This static page **cannot ask ChatGPT, Claude or Perplexity anything**,
and no AI assistant reports back to it. So the checker must NEVER show a
made-up "AI named you / didn't name you" result. Instead each question
row shows what CAN honestly be checked from this page, stamped with the
date it was checked:

- **Can AI assistants read this page?** — the real robots.txt check
  already on the page (Hour 17: OAI-SearchBot, Claude-SearchBot,
  PerplexityBot). Pass = "AI assistants are allowed to read this page."
  Blocked = "AI assistants are blocked from reading this page — fix
  robots.txt first."
- **Does the page give an AI assistant the facts to answer this?** — per
  question, check the page text for the facts the question needs (business
  name present, what it sells, where it is). Row states, in plain words:
  "Your page says this clearly" / "Your page doesn't say this yet" /
  "Your page hints at it but doesn't say it plainly".
- **Who is named instead?** — we cannot know. Say so in plain words:
  "We can't see what AI assistants actually answer — they don't report
  back to this page. To see the real answer, ask the question yourself in
  ChatGPT or Perplexity."
- **Date checked:** every run stamps "Checked 16 Dec 2026" (today's date
  at run time). A "Check again" button re-runs the checks and updates the
  stamp. Optionally store the last-checked date in localStorage under the
  same history key family (`sqc-ai-check-v1`, per URL) — same "saved on
  this device" rule, no server.
- One plain line under the block: "This checks what your page gives AI
  assistants to work with. It doesn't ask an AI assistant — no tool on
  this page can do that, and we won't pretend it did."

## Anchors to confirm at apply time

- `renderDashboard()` in the live version after Build 1 (history block
  call is the anchor: insert the AI block render right after it).
- `auditState.name` / `auditState.topic` (line ~2741 in the mirror) and
  the city detection used by `LOCAL_BUSINESS_TYPES` (mirror ~2214).
- The robots.txt check from Hour 17 (mirror, search "OAI-SearchBot") —
  reuse its result, do not fetch robots.txt a second time.
- Warm styling only: reuse `.history-block`-style card, Caveat label,
  coral/marigold/teal. No new colours.

## Verification checklist for the Checker (Build 2)

- [ ] 0px overflow at 390px; no console errors; Build 1 history intact.
- [ ] 3–5 questions shown, built from the audited site's own name/topic/
      city (sample shows Sunrise Bakery / Austin questions).
- [ ] Every row is labelled with the date it was checked; "Check again"
      updates the stamp.
- [ ] No invented AI mention anywhere: no "ChatGPT says…", no named
      competitor, no made-up answer. The plain-words limit line is present.
- [ ] $49 wording, sample score, free fixes, all sections unchanged.

---

# BUILD 3 — First keywords (five winnable phrases, easiest first)

## Placement

New block inside the dashboard (`#dashBody`, rendered by
`renderDashboard()`), directly AFTER the Build 2 AI checker block.

## What it shows

Five phrases for a brand-new site, easiest first, each with ONE plain
line: what it means and which page should target it. Phrases come from the
site's own pages — the business name, topic, city and the words the
audited page already uses (`auditState.name`, `auditState.topic`, city
detection, page text). Easiest first = most specific first (what + where +
specific thing beats short generic words a new site cannot win).

Example shape for the sample (wording to be finalised from the live page
at apply time — do not invent phrases the page doesn't support):

1. "fresh bread Austin" — people looking for fresh bread in Austin; your
   homepage should say this.
2. "birthday cakes Austin" — people ordering a birthday cake in Austin;
   your birthday-cakes page should say this.
3. "bakery Austin fresh pastries" — …; your homepage.
4. "Sunrise Bakery Austin" — people who already heard your name; your
   homepage.
5. "cakes Austin bakery" — …; your birthday-cakes page.

## Honest mechanism — read this before building

- **Never invent search volumes or difficulty numbers.** No "1,200
  searches a month", no "difficulty 12/100", no ranking promise. The block
  carries this plain line: "We don't know how many people search these
  phrases — no tool on this page can count searches, and any number here
  would be made up. These are phrases a new site can aim at first because
  they say exactly what you do and where you are."
- **Which page:** the audited page itself, or the homepage when the phrase
  is about the business as a whole. Only name pages that exist in the
  audit (the audited URL); do not invent other page URLs. If the site's
  structure can't be known, say "your homepage" only when the audited page
  IS the homepage, otherwise "the page you just checked".
- **If name/topic/city can't be detected:** show the block with an honest
  empty state ("We couldn't tell from your page what you sell or where,
  so we can't suggest phrases yet — fix the title and main headline first,
  then re-check") instead of generic invented phrases.
- Each phrase is plain text the customer can copy; no links to tools that
  don't exist.

## Anchors to confirm at apply time

- `renderDashboard()` in the live version after Build 2 (AI block call is
  the anchor: insert the keywords block render right after it).
- `auditState.name` / `auditState.topic` and city detection (same as
  Build 2). Phrase-building must use only those + words already on the
  audited page — the applying agent lists the five phrases it derived and
  the Checker verifies each one traces to the page.
- Warm styling only, same card style as Builds 1–2.

## Verification checklist for the Checker (Build 3)

- [ ] 0px overflow at 390px; no console errors; Builds 1–2 intact.
- [ ] Exactly five phrases, easiest (most specific) first, each with one
      plain line naming what it means and which page targets it.
- [ ] Every phrase traces to the site's own pages (name/topic/city/words
      on the audited page) — Checker verifies each one.
- [ ] No search volume, difficulty, ranking or visitor number anywhere in
      the block; the plain-words "we don't know" line is present.
- [ ] $49 wording, sample score, free fixes, all sections unchanged.

---

## Apply order (for the Coordinator)

1. Wait for the design-polish edit to be verified done on the board.
2. Apply **Build 1** with one `artifact.edit` (high complexity), verify
   with `artifact.inspect` (desktop + 390px), Checker signs off.
3. Only then apply **Build 2** (one edit), verify, Checker signs off.
4. Only then apply **Build 3** (one edit), verify, Checker signs off.
5. Log each build on the team board. No public re-share at any step.

---

## Build 3 guardrail — OpenSEO (added 2026-12-16, verified live)

OpenSEO (open-source Ahrefs/Semrush alternative, MIT, ~30k stars) has a keyword generator (50 ideas per seed, volume, difficulty, CPC) — but its keyword data comes from DataForSEO, a separate pay-as-you-go API (own key, ~$0.08 per 150 ideas), and it runs as its own Docker app (Postgres + API + dashboard) on its own server. It CANNOT be installed or embedded in SEO Quick Check: the page is static, has no server, and cannot hold an API key. **Do NOT try to install or embed OpenSEO in the artifact.** Build 3 stays exactly as specced above: five winnable phrases from the site's own pages, easiest first, judged from the real results page, no invented search volumes or difficulty numbers — if a number cannot be honestly known, say so in plain words. OpenSEO is a candidate owner-side research tool for Ayoub later (his own Docker + DataForSEO key), not part of the customer-facing site.
