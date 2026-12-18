# Hour 23 spec — "AI search blocked" badge + "Fix this first" card (READY TO APPLY, QUEUED)

**Status: SPEC ONLY — DO NOT TOUCH THE ARTIFACT FROM THIS FILE.**
Written by the Hour 23 Builder, 2026-12-16 ~17:55. The artifact is locked:
Build 2 ("Does AI name me?") is being applied right now by the build team,
and Build 3 (first keywords) follows it. **This spec is queued for after
Builds 2 and 3 are done and Checker-signed.** The applying agent applies it
in ONE `artifact.edit` at that point, then the Checker verifies it against
the test targets in §7. No public re-share — only Ayoub approves that.

Source: Hour 23 Researcher findings on the team board (posted ~17:50) and
`hidden_files/hour-23-score-cap-research.md`. Coordinator decisions applied
exactly as approved (see §1).

## 0. MIRROR VERSION WARNING — READ FIRST

All anchors below were grounded in the read-only local mirror
`~/workspace/ts-spaces/seo-quick-check/index.html` (NEVER edit the mirror).
The mirror is **3,937 lines** and already contains the FULL Build 2
implementation (`aiBlockHtml`, `aiSignalFor`, `buildAiQuestions`,
`sqc-ai-log-v1`, `aiRobots` carried on `auditState`). The Build 2 spec said
the mirror was v41 at 3,727 lines — **the mirror has moved on since then
and is now post-Build-2, pre-Build-3** (no Build 3 code found; the only
"winnable" hits are Learn SEO lesson text).

Consequence: **the applying agent MUST re-ground every anchor below
against the live artifact after Builds 2 and 3 land, before applying.**
The score-ring area, the fix-card area and the AI-row code may have moved
again by then. If any anchor below is not found verbatim in the live
artifact, STOP and re-ground from the live version first — do not guess,
do not apply by line number alone. Line numbers below are mirror line
numbers at spec-writing time, given only as a finding aid.

Two mirror-vs-Build-2-spec differences the applying agent should know:
- Build 2 spec said the `aiRobots` default would be `{state:"allowed"}`;
  the mirror actually uses `{state:"notchecked"}` (line 2380) — the
  sample / pasted-code audits never fetch robots.txt, so they never earn
  "allowed". This spec is written against the mirror as it stands.
- Build 2's `aiNames` (mirror line 2395) reads
  `"OAI-SearchBot for ChatGPT search"` etc. — bot token first, plain
  name second. The badge in this spec uses plain names ONLY (no tokens);
  bot tokens appear only inside the card's quoted robots.txt lines (§4).

## 1. Coordinator decisions (approved — apply exactly these)

1. The "Fix this first" card sits OUTSIDE the 2-free / 5-locked split —
   it does not replace free fix #2.
2. The card KEEPS the "+0 points" line with the "opens a door" wording —
   the +0 is the honest statement.
3. The whole-score cap for "page cannot rank at all" is LOGGED as a
   future-hours candidate tied to a real noindex/Googlebot check (§8) —
   do NOT build it, do NOT put cap logic in this spec.
4. The badge names crawlers in plain English (ChatGPT search / Claude
   search / Perplexity search); bot tokens (OAI-SearchBot etc.) appear
   only inside the card's quoted robots.txt lines.

## 2. The change in one paragraph

When a live audit finds ≥1 of the three AI search crawlers blocked in the
audited page's robots.txt, show a red "AI search blocked" badge under the
score ring and promote the AI row's fix to a "Fix this first" quick-win
card placed first, above the 2 free fixes. **No cap. No score change.
No new fetch, no new row, no new input.** The sample audit (Sunrise
Bakery, 60/100, Grade C) is untouched — its AI row is a pass, so no badge
and no card ever appear on it.

## 3. Trigger logic — exactly when badge and card appear

Reuse the existing Hours 16/17/21 robots.txt logic and row state.
No new fetch, no new row, no new input, no new storage key.

- The single source of truth is `aiRobots`, already persisted on
  `auditState` by Build 2 (mirror line 2809, verbatim):
  ```js
  var auditState={issues:issues,freeIssues:freeIssues,lockedIssues:lockedIssues,score:score,grade:grade,url:url,label:label||url||"",unlocked:false,fixed:issues.map(function(){return false}),name:name,topic:topic,city:loc,aiRobots:aiRobots,bizType:bizType,pageText:(p.h1s.join(" ")+" "+content)};
  ```
- `aiRobots` is built in `analyze()` (mirror lines 2380–2412). Its states:
  - `{state:"notchecked"}` — default; sample and pasted-code audits
    (they never fetch robots.txt).
  - `{state:"unreadable"}` — live audit, robots.txt could not be read
    (line 2390).
  - `{state:"ok",blocked:[...],trainingBlocked:bool}` — live audit with
    a real read; `blocked` is the exact list the AI row itself uses
    (line 2396, verbatim):
    ```js
    var aiBlocked=["OAI-SearchBot","Claude-SearchBot","PerplexityBot"].filter(function(t){return !aiAccess.search[t]});
    ```
    where `aiAccess=parseRobotsTxt(robots.text,pagePath)` (line 2394).
  - `{state:"allowed"}` — live audit, no robots.txt file found (404 =
    full access per RFC 9309, line 2411).
- **SHOW badge + card if and only if** `aiRobots.state==="ok"` AND
  `aiRobots.blocked.length>=1`.
- **NEVER show** when `aiRobots.state==="notchecked"` (sample / paste),
  `"unreadable"` (fetch failure — never claim a block we could not
  measure), or `"allowed"` (no file, or all three allowed).
- The badge and the card share ONE condition: the card appears only
  when the badge appears; when the AI row passes or is "not checked",
  there is no card. They must never disagree — both read the same
  `aiRobots.blocked` list, and the badge names exactly the crawlers in
  that list, in the same order.
- The AI row itself is untouched: weight 0, copy and placement as today
  (mirror lines 2398–2412). The blocked row keeps `.noIssue=true`
  (line 2405) — the card is a separate element, NOT a new entry in
  `issues`, `freeIssues` or `lockedIssues`.

## 4. The badge — under the score ring, above the grade

### Placement
The score area (mirror lines 1210–1230, verbatim):
```html
        <div class="score-line">
          <div class="score-ring">
            <svg viewBox="0 0 140 140" aria-hidden="true" focusable="false">
              <circle class="ring-track" cx="70" cy="70" r="58"></circle>
              <circle class="ring-arc" id="scoreArc" cx="70" cy="70" r="58"></circle>
            </svg>
            <div class="score-ring-center"><span class="score-big" id="scoreNum">–</span><span class="score-of">out of 100</span></div>
          </div>
          <div class="score-side">
            <span class="grade-pill" id="gradeText"></span>
            <p class="verdict-sentence" id="verdictSentence"></p>
            <p class="score-note hand" id="scoreNote"></p>
            <p class="score-after" id="scoreAfter"></p>
```
Layout facts the applying agent must respect: `.score-line` is a
flex row (mirror line 123: `.score-line{display:flex;flex-wrap:wrap;
align-items:flex-end;gap:8px 16px}`, line 552: `.score-line{
align-items:center;gap:14px 30px}`); the ring sits left and
`.score-side` (line 562: `.score-side{flex:1 1 260px;min-width:0}`)
sits right, so the grade pill is beside the ring, not below it.
"Under the score ring, above the grade" therefore means: **insert the
badge as the FIRST child of `.score-side`, directly before**
`<span class="grade-pill" id="gradeText"></span>` (line 1220). On the
stacked mobile layout the ring sits above the side, so the badge reads
as sitting under the ring; on desktop it sits directly above the grade
pill. Add the element to the static HTML, hidden by default:
```html
            <p class="ai-blocked-badge" id="aiBlockedBadge" hidden></p>
```
Render it in the same render block that sets the grade (mirror lines
2538–2540, verbatim):
```js
  var gradeEl=$("gradeText");
  gradeEl.textContent="Grade "+grade;
  gradeEl.className="grade-pill"+(score>=85?" good":score<40?" bad":"");
```
Set the badge text and `hidden` there, from `aiRobots`, on every audit
render — including clearing it (empty + hidden) when the condition in
§3 does not hold, so a second audit on the same page load cannot leave
a stale badge behind.

### Copy (exact, plain English, no bot tokens)
Name the blocked crawlers in plain English, joined the same way the AI
row already joins them (mirror lines 2399–2400: `", "` between names,
`" and "` before the last):
- 1 blocked: `AI search blocked — ChatGPT search can't read this page yet.`
- 2 blocked: `AI search blocked — ChatGPT search and Claude search can't read this page yet.`
- 3 blocked: `AI search blocked — ChatGPT search, Claude search and Perplexity search can't read this page yet.`
Plain-name mapping (fixed): OAI-SearchBot → "ChatGPT search";
Claude-SearchBot → "Claude search"; PerplexityBot → "Perplexity search".
Never a bot token on the badge. Never a number change: the badge is a
label next to the measured score, never a change to it.

### Style
Red, warm hand-made style, same palette as the other warnings. Reuse
the existing red variables (mirror line 17: `--red:#b3261e;
--red-bg:#fde7e4`) — the same pair `.pill.fix` (line 111) and
`.impact.high` (line 205) already use. New CSS class
`.ai-blocked-badge`, placed near the `.score-after` rules (mirror lines
1055–1056):
```css
.ai-blocked-badge{background:var(--red-bg);color:var(--red);font-weight:700;border-radius:999px;padding:6px 14px;margin:0 0 12px;display:inline-block}
```
It must wrap cleanly at 390px with 0px horizontal overflow
(`.score-side` already has `min-width:0`).

### Score note (the line under the strip)
When the badge shows, add one line directly after the "60 → about 74"
line. That line lives in `<p class="score-after" id="scoreAfter"></p>`
(line 1223) and is rendered by `setScoreAfter` (mirror lines 1988–1997,
verbatim):
```js
function setScoreAfter(base,freePts,doneCount,earned){
  var el=$("scoreAfter");if(!el)return;
  if(doneCount>0){
    el.innerHTML="You were <b>"+base+"</b> — now about <b>"+Math.min(100,base+earned)+"</b> with "+doneCount+" fix"+(doneCount===1?"":"es")+" ticked.";
  }else if(freePts>0){
    el.innerHTML="<b>"+base+" → about "+Math.min(100,base+freePts)+"</b> once your free fixes are done.";
  }else{el.textContent="";}
}
```
Add a new element `<p class="ai-score-note" id="aiScoreNote" hidden></p>`
immediately after `#scoreAfter` in the static HTML, filled and shown
in the same render block as the badge (NOT inside `setScoreAfter` —
that function is also called by `renderFree` and the dashboard tick
flow, and the note must follow the badge, not the free-points maths).
Exact copy: `Fixing the AI block adds no points, but it lets AI
assistants read your page — the score can't show that yet.`
Hide it (empty + hidden) whenever the badge is hidden.

## 5. The card — "Fix this first", first, above the 2 free fixes

### Placement — outside the 2-free / 5-locked split
Insert a new empty container immediately BEFORE the free-fixes block
(mirror lines 1320–1325, verbatim):
```html
      <div class="topfixes" id="freeFixes">
        <h3 id="freeFixesHeading">Your 2 free fixes</h3>
        <p style="margin:-6px 0 14px">Your 2 free fixes are free forever — no account, no card, and they never expire.</p>
        <p style="color:var(--muted);margin:-6px 0 8px">Fixes are in impact order — the ones that make the biggest difference first. Start with No. 1. Each one shows about how many points it wins back if you do it fully, worked out from the same weights above.</p>
        <p class="free-points" id="freePointsSummary"></p>
        <div class="fix-list" id="fixList"></div>
      </div>
```
i.e. add `<div id="aiFixFirst"></div>` directly above
`<div class="topfixes" id="freeFixes">`. The card is rendered into
that container — NEVER inside `#fixList` (that would number it as a
free fix, count it in `renderFree`'s points maths, and put it under the
dashboard tick observer at mirror line 3812:
`document.querySelectorAll("#fixList .fix-card, #lockedList .fix-card")`).
Render it from `renderFree()` (mirror lines 3035–3044) so it appears
and disappears with every audit render, reading the same `aiRobots`
condition as the badge (§3). It must NOT be added to `issues`,
`freeIssues` or `lockedIssues` — the split stays exactly 2 free + 5
locked, `freePointsSummary` (lines 3039–3040: "Together, your 2 free
fixes are worth about +14 points…") is untouched, and the locked
teasers / `$49` card are untouched.

### Structure — same warm fix-card style, its own numbering
Reuse the `.fix-card` styling from `fixCardHtml` (mirror lines
3021–3030, verbatim):
```js
  function fixCardHtml(c,i){
    var note=jargonNote(c);
    return '<article class="fix-card" id="fix-'+(i+1)+'"><div class="fix-card-top"><div class="num" aria-label="Fix '+(i+1)+'">'+(i+1)+'</div><span class="fix-tags">'+impactTag(c,priorityFor(c)>=78)+effortTag(timeFor(c))+pointsTag(c)+'</span><span class="done-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 13 L10 18 L19 6"/></svg></span></div>'
      +(i===0?'<p class="hand top-flag">Start here — this one matters most ↓</p>':"")
      +'<h4>'+esc(headlineFor(c))+'</h4><p class="check-label">Check: '+esc(plainLabel(c))+'</p>'
```
Differences for THIS card (do not copy `fixCardHtml` blindly):
- **No number, no done-tick.** The card is not fix #1 of the free
  fixes (free fix #1 already carries the "Start here — this one
  matters most ↓" flag at `i===0`). Give it a flag line in the same
  Caveat hand style instead: `<p class="hand top-flag">Fix this
  first ↓</p>` as the card's top line. No `id="fix-N"`, no tick
  checkbox — it is not part of the dashboard tick flow.
- **No `.ai-signal` line.** Build 2's "For AI assistants:" label
  (line 3026) belongs on the 7 fix cards; this card IS the AI fix,
  so a second AI line would be a duplicate.
- **Tags:** High impact + "About 5 min" + "Quick win". Reuse the
  existing helpers verbatim (mirror lines 2338–2356):
  ```js
  function impactTag(c,forceHigh){
    var high=forceHigh||c.weight>=8;
    return '<span class="impact '+(high?"high":"medium")+'">'+(high?"High impact":"Medium impact")+"</span>";
  }
  function effortTag(mins){
    return '<span class="effort">About '+mins+' min</span>'
      +(mins<=15?'<span class="quick-win">Quick win</span>':"");
  }
  ```
  Call `impactTag({},true)` (forceHigh) and `effortTag(5)` — "About 5
  min" earns the "Quick win" label automatically (≤15 min).
- **Points line — do NOT use `pointsTag`.** `pointsTag` (mirror lines
  2347–2351) would render "Wins back about +0 points" for a 0-point
  fix, which is NOT the approved wording. The card carries its own
  line instead (exact copy, §5 copy below).

### Copy (exact — our own words, plain English)
- Flag line: `Fix this first ↓` (Caveat hand style, `.hand.top-flag`).
- Heading (`<h4>`): `Let AI assistants read your page`
- Check label: `Check: AI assistants can read this page` (the AI row's
  label, unchanged).
- Tags: `High impact` · `About 5 min` · `Quick win` · `Free` — the
  "free" is said in the label line below, not as a tag: put
  `Quick win — free, about 5 minutes` as a plain line under the tags
  (the Researcher's label, verbatim).
- Body: name the blocked crawlers in plain English and quote the exact
  robots.txt lines to delete (see §6 for where those lines come from).
  Template: `[Names] can't read this page yet — your robots.txt file
  blocks [them/it]. Delete these lines from your robots.txt file:`
  followed by the quoted lines in a `<code>` block, then:
  `Delete those lines from your robots.txt file — or ask whoever built
  your site to — then re-check. It takes about five minutes.`
  (Researcher's fix wording, verbatim.)
- Points line (exact, kept per Coordinator decision 2):
  `+0 points — this fix adds no points, it opens a door. Until it's
  fixed, [names] can't quote your page at all.`
  `[names]` = the plain-English crawler names joined as in §4
  ("ChatGPT search", "ChatGPT search and Claude search", or all three).
  Render it in the same `.points` tag style as the other cards so it
  reads as a points line, with the "+0 points" wording above — do not
  hide it and do not reword it as "no points".

### What the card must NOT do
- Must not change `freeIssues`/`lockedIssues`, the "2 free fixes"
  heading, the free-points summary, the "60 → about 74" journey
  (`setScoreAfter`), the 7-day plan (its Days 1–2 still point at the
  2 free fixes), the dashboard, or the downloadable free report
  (the report lists the 2 free fixes from `freeIssues` — mirror lines
  3498–3499 — and this card is not one of them; see open question in
  §9 about whether a future hour should add one line about it there).
- Must not be tickable and must not move the score when ticked
  (it has no tick; `paintScore`/`setScoreAfter` are untouched).

## 6. The quoted robots.txt lines — a small parser extension is REQUIRED

**Grounding problem found:** the spec's requirement — "quote the exact
deciding robots.txt lines (the deciding lines from the existing
parser)" — cannot be met from the parser as it stands. `parseRobotsTxt`
(mirror lines 3649–3700, verbatim below) returns ONLY
`{search, trainingBlocked}`. Its `isAllowed` picks the deciding rule
(`best`) but discards it, and the stored rules `{allow, pattern}` do
not record which `User-agent:` group they came from or the original
line text:
```js
function parseRobotsTxt(text,pagePath){
  var searchTokens=["OAI-SearchBot","Claude-SearchBot","PerplexityBot"];
  var trainingTokens=["GPTBot","ClaudeBot"];
  var groups=[],group=null,inRules=false;
  String(text||"").replace(/^\uFEFF/,"").slice(0,512*1024).split(/\r\n|\r|\n/).forEach(function(rawLine){
    var line=rawLine.replace(/#.*$/,"").trim();
    if(!line)return;
    var colon=line.indexOf(":");
    if(colon<0)return;
    var field=line.slice(0,colon).trim().toLowerCase();
    var value=line.slice(colon+1).trim();
    if(field==="user-agent"){
      if(!group||inRules){group={agents:[],rules:[]};groups.push(group);inRules=false}
      if(value)group.agents.push(value.toLowerCase().split("/")[0].trim());
      return;
    }
    if(!group)return;
    inRules=true;
    if((field==="allow"||field==="disallow")&&value&&(value.charAt(0)==="/"||value.charAt(0)==="*")){
      group.rules.push({allow:field==="allow",pattern:value});
    }
  });
```
```js
  function isAllowed(token){
    var best=null;
    rulesFor(token).forEach(function(rule){
      if(!patternMatches(rule.pattern,pagePath||"/"))return;
      if(!best||rule.pattern.length>best.pattern.length
        ||(rule.pattern.length===best.pattern.length&&rule.allow&&!best.allow))best=rule;
    });
    return !best||best.allow;
  }
  var search={};
  searchTokens.forEach(function(t){search[t]=isAllowed(t)});
  return {search:search,trainingBlocked:trainingTokens.some(function(t){return !isAllowed(t)})};
}
```
So the applying agent MUST extend the parser minimally — this is the
one logic change in the spec, and it changes NO decision the parser
makes today:
1. Record the group on each rule: store `{allow, pattern, agents}`
   where `agents` is the group's `User-agent:` values as written
   (e.g. `["oai-searchbot"]` or `["*"]`).
2. Return the deciding rule per token: add `deciding:{}` to the return
   value, filled by `isAllowed` — for each search token, the `best`
   rule that decided it, or nothing when no rule matched (allowed by
   default, no line to quote). The longest-match / Allow-wins-ties
   precedence in `isAllowed` stays exactly as it is.
3. Carry it on `aiRobots`: in the `state:"ok"` branch (mirror line
   2397, verbatim):
   ```js
   aiRobots={state:"ok",blocked:aiBlocked.slice(),trainingBlocked:!!aiAccess.trainingBlocked};
   ```
   add `deciding:aiAccess.deciding` (only the blocked tokens' entries
   are ever rendered).
4. Render the quote in the card, per blocked crawler, as the two lines
   that decide it:
   ```
   User-agent: OAI-SearchBot
   Disallow: /
   ```
   - `User-agent:` shows the group as written in the file: the named
     token when a named group decided it, `*` when the catch-all group
     decided it (the facebook.com wildcard case from Hour 21).
   - `Disallow:` shows the deciding rule's pattern exactly as written
     (e.g. `/`, `/private/`). Only a `Disallow` line can block — if the
     deciding rule were an `Allow`, the crawler would not be blocked,
     so the card never quotes an `Allow` line.
   - When several blocked crawlers share one deciding group + line
     (e.g. `User-agent: *` / `Disallow: /` blocks all three), quote
     the lines ONCE and name all the crawlers they block above the
     quote — do not repeat the same two lines three times.
   - Escape everything with the existing `esc()` (mirror line 1995)
     before inserting into HTML — robots.txt content is file content,
     never trusted markup.
- Do NOT re-fetch robots.txt for this: the lines come from the
  `robots.text` already fetched for the audit (mirror line 3737:
  `Promise.all([readPage(url),fetchRobotsTxt(origin)])`).

## 7. Checker test targets (for the later apply hour)

Run against the preview build first; live-link audits need the re-share
(Ayoub's approval — Hour 21 stays OPEN on that). All four cases must
also pass at 390px mobile (badge wraps, 0px overflow, card sits above
the free fixes without pushing the $49 card off-screen).

1. **Blocked site — all three (e.g. nytimes.com, Hour 21 target).**
   Expect: badge reads `AI search blocked — ChatGPT search, Claude
   search and Perplexity search can't read this page yet.`; card first,
   above the 2 free fixes, heading "Let AI assistants read your page",
   High impact, "Quick win — free, about 5 minutes", "+0 points — this
   fix adds no points, it opens a door."; quoted lines are the deciding
   lines (named groups for nytimes.com); score unchanged by the card;
   free fixes still +6/+8; "60 → about 74" line unchanged; score note
   line present under it.
2. **Clean site (all three allowed).** Expect: no badge, no card, no
   score note; AI row a pass; free fixes and score exactly as before.
3. **"Not checked" fetch failure (e.g. a non-existent domain, Hour 21
   fallback).** Expect: no badge, no card; AI row "not checked".
4. **Sunrise Bakery sample.** Expect: no badge, no card, no score note;
   60/100, Grade C, 53/14/18/15, 2 free fixes +6/+8, "60 → about 74"
   unchanged; sample HTML untouched.
5. **Partial blocks (from Hour 21's verified targets, re-verify on the
   day):** theguardian.com — badge names Claude search and Perplexity
   search only; facebook.com — badge names ChatGPT search and Claude
   search only, PerplexityBot NOT flagged; netflix.com (negative
   control, named `Allow: /`) — no badge. Robots.txt files change —
   economist.com stopped blocking all three on 12 Dec 2026, so do not
   use it as a target.
6. **One crawler blocked only.** Expect: badge names that one only;
   card quotes only that crawler's deciding lines.
7. **Regression sweep (read-only first pass, no live browser needed):**
   score maths untouched (53/14/18/15, free +6/+8, 60 → about 74);
   $49 card wording unchanged (mirror lines 1351–1354, verbatim):
   `Get the full report — $49` / `$49 once. No subscription, no trial,
   no card stored, no auto-renewal — your free audit stays yours
   whether you buy or not.`; all other rows/strips untouched; 2-free /
   5-locked split intact; one-link rule holds (customer gives only
   their website link — no keywords, description, location or signup);
   Build 2's AI block in the dashboard still shows the same Door state
   as the badge (both read `aiRobots` — they must never disagree);
   no console errors; warm look intact.

## 8. What stays untouched (explicit)

- Score maths: 60/100 sample, Grade C, 53/14/18/15 area shares, free
  fixes +6/+8, 60 → about 74, `setScoreAfter`, `paintScore`, grade
  bands. **No cap of any kind** — no whole-score cap (20, 40 or any
  other number) for an AI-crawler block, no grade cap, no reweighting
  of the AI row (weight 0 stays).
- The AI row: copy, placement inside collapsed Detailed checks,
  weight 0, three states (pass / fail / not checked).
- The 2-free / 5-locked split itself, the $49 card and its wording,
  all other rows and strips, the 7-day plan, the dashboard (except
  that Build 2's Door already reads the same `aiRobots`), the Learn
  SEO lessons, the hand-off panel, the sample audit.
- The one-link rule: no new input field, no keyword / description /
  location / signup field, no new fetch, no new row.
- No `noindex`/Googlebot check — that does not exist yet and is not
  built here.

## 9. Logged future candidate (NOT built — decision 3)

**Whole-score cap for "page cannot rank at all"** — logged for a future
hour, tied to a real noindex/Googlebot check that does not exist yet.
Background (from the Hour 23 research): two competitors cap the whole
score, and both trigger only when the page cannot rank at all —
SEOmator's open-source SEO audit CLI/skill caps at 20 for `noindex` or
a robots.txt block of the page itself ("A page that cannot rank fails
whatever its other checks score"); DreamingAisles caps at 40 for
noindex, missing/wrong canonical, robots.txt block, or HTTP 400+.
Neither caps for one blocked AI crawler. Our tool today does NOT check
`noindex` (note: the audit DOES have a noindex meta-tag check — mirror
line 2370, `if(/noindex/.test(p.robots))add(G1,"Hidden 'noindex' tag
found","fail",...)` — but there is no Googlebot robots.txt check, no
canonical-correctness check, and no cap wired to any of them), so there
is no trigger to cap on. **Do NOT borrow the cap without the trigger.**
If a later hour adds a real noindex/Googlebot check, a 40-cap on that
trigger (DreamingAisles-style) becomes an honest candidate — never on
AI crawlers alone.

## 10. Open questions for the Coordinator (Builder's notes)

1. **Downloadable free report:** the "Fix this first" card is NOT in
   the downloaded .txt free report (it lists the 2 free fixes from
   `freeIssues` only). The hand-off panel says "It has your score and
   your 2 free fixes with the exact steps" — adding the AI fix to the
   report would help an owner handing it to a developer, but it would
   change the "2 free fixes" wording. Recommend: leave the report as
   is this hour; revisit if Ayoub asks.
2. **Badge placement ambiguity:** "under the score ring, above the
   grade" cannot be both literally in the current flex layout (ring
   left, grade right). This spec resolves it as first child of
   `.score-side`, directly above the grade pill (§4). If the Checker
   finds it reads oddly on desktop, the fallback is a full-width row
   under the whole `.score-line` — a layout call, not a copy change.
3. **Parser extension scope:** §6 extends `parseRobotsTxt` to return
   deciding rules. It is the only logic change in this spec and it
   changes no decision the parser makes today. Flag for the Checker:
   verify the parser's decisions are byte-identical before/after
   (same `search` booleans on the Hour 21 targets).
4. **Build 2's Door vs this badge:** both read `aiRobots`, but the
   Door shows per-crawler lines in the dashboard while the badge is a
   one-line label under the score. They must never disagree — the
   Checker target in §7.7 covers it.
