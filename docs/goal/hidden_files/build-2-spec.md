# Build 2 spec — "Does AI name me?" (AI checker in the dashboard)

Prepared by the Build 2 spec writer, 2026-12-16 ~17:45. Ready for the
Coordinator to apply in **ONE `artifact.edit`** the moment Build 1 is
signed off by the Checker. Do NOT touch the artifact before that sign-off.

Sources: `hidden_files/build-2-ai-row-diagnosis.md` (root cause: NOT a wiring
defect — Hour 21 tests ran against the stale public link) and
`hidden_files/build-1-2-3-specs.md` (earlier Build 2 plan). All verbatim
anchors below were copied from the local mirror
`~/workspace/ts-spaces/seo-quick-check/index.html` (3,727 lines, **v41** =
Build 1 + Hour 21 guard fix). The mirror is read-only, never edited. The
applying agent MUST confirm the live artifact is v41 before applying — if
it differs, re-ground the anchors from the live version first.

## What Build 2 is (three layers, all in the dashboard, all honest)

1. **LAYER 1 — THE DOOR.** The robots.txt check for the three AI search
   crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot), shown
   allowed/blocked **per crawler**, in plain words. The page says this is
   necessary but not sufficient.
2. **LAYER 2 — THE SIGNALS.** The audit rows that decide what an AI
   assistant says about the site — title, description, headings, schema
   business details — each labelled with its AI meaning in plain words.
   The 7 fixes ARE the mechanism that makes AI start recommending the
   site; every fix is connected to that outcome in its copy.
3. **LAYER 3 — THE ANSWER LOG.** The tool writes 3–5 buyer questions from
   the customer's own page content. The customer asks those questions in
   ChatGPT / Claude / Perplexity themselves and records the result in the
   dashboard (named / not named / someone else was named instead, plus
   which page was cited, with the date). Every entry is kept as a dated
   line, so the first "named" is a visible win.

## Standing rules (never break)

- One website-link box only — no keywords, description, location or
  signup fields. Same Sunrise Bakery 60/100 Grade C sample
  (`SAMPLE_URL="https://sunrisebakery.example/birthday-cakes"`, sample
  title "Sunrise Bakery | Fresh Bread, Cakes, Pastries and More in
  Town", city Austin). Same 2 free fixes (+6/+8) and same $49 card
  wording: "$49 once. No subscription, no trial, no card stored, no
  auto-renewal". Same warm human look (cream dotted paper, coral /
  marigold / teal / plum, Caveat labels, marigold ring — no dark 3D, no
  glass/neon/glow). Same sections and order. **Build 1 history block
  stays intact directly above the new AI blocks.** The 9 free Learn SEO
  lessons stay. Mobile clean at 390px, 0px horizontal overflow, no
  console errors. No fake reviews, testimonials, customer counts,
  photos, or copied competitor text/design. **No public re-share** (only
  Ayoub approves). Score breakdown (53/14/18/15) untouched.
- Honesty: the tool is a static client-only page with no backend and no
  server. Build only what is real on that page. Never invent search
  volumes, difficulty scores, AI mentions, rankings, visitor numbers,
  or a named competitor. Anything that cannot honestly be known says so
  in plain words instead of showing a made-up figure.

## Placement

One new block inside the dashboard (`#dashBody`, rendered by
`renderDashboard()`), directly AFTER the Build 1 history block. All three
layers live inside this one block, in order: Door, Signals intro +
per-question facts, Answer log, honest-limits line. It is free in the
dashboard and included in the $49 once — not a separate charge, and the
$49 card wording does not change. No new section is added anywhere else
on the page.

## The Door row stays as is (no wiring change)

The Hour 21 diagnosis stands: in v41 `analyze()` adds exactly one AI row
on every call, the live handler passes the robots result in, the render
loop filters nothing, and regrouping does not move the label. **Do NOT
change the AI row's wiring, labels, copy, or weight (0).** The check list
sits inside the collapsed `<details class="fold-block" id="checksFold">`
(mirror line 1366, no `open` attribute) — leave the fold exactly as it
is; the dashboard AI block is outside the fold, so the AI result is
visible even with the fold closed. The only analyze-time change is
persisting the outcome (Sub-edit 2) so the dashboard can reuse it
**without fetching robots.txt a second time** (Microlink free tier is
25/day — a second fetch would double calls for no new information).

---

## Sub-edit 1 — CSS (insert immediately before the closing `</style>` tag)

Anchor (verbatim, mirror lines 1108–1110 — end of the Build 1 CSS):
```css
@media (max-width:620px){
  .history-block{padding:14px}
}
</style>
```
Insert the new rules between the `}` closing the media query and
`</style>` (i.e. replace the anchor with the anchor's first three lines
+ new CSS + `</style>`):
```css
/* ---- Build 2 "Does AI name me?": AI checker in the dashboard (2026-12-16) ---- */
.ai-block{margin-top:18px;background:var(--panel);border:2px solid var(--line);border-radius:20px;padding:18px}
.ai-block h4{font-size:1.15rem;margin:0 0 4px}
.ai-block .ai-sub{color:var(--muted);font-size:.95rem;margin:0 0 12px}
.ai-door{margin:0 0 12px;padding:0;list-style:none;display:grid;gap:6px}
.ai-door li{font-weight:600}
.ai-door li span{color:var(--muted);font-weight:400}
.ai-door li .ok{color:var(--green)}
.ai-door li .no{color:var(--red)}
.ai-note{margin:0 0 12px;font-size:.95rem}
.ai-note b{color:var(--ink)}
.ai-qs{margin:0 0 12px;padding:0;list-style:none;display:grid;gap:12px}
.ai-q{border:2px dashed var(--line);border-radius:14px;padding:14px}
.ai-q .q-text{font-weight:700;font-size:1.02rem;margin:0 0 4px}
.ai-q .q-facts{color:var(--muted);font-size:.95rem;margin:0 0 10px}
.ai-q label{display:block;font-weight:700;font-size:.9rem;margin:8px 0 4px}
.ai-q select,.ai-q input[type="text"]{width:100%;background:#fff;border:2px solid var(--line);border-radius:12px;padding:10px 12px;font-size:16px}
.ai-q .btn-small{margin-top:10px}
.ai-log{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}
.ai-log li{font-weight:600}
.ai-log li span{color:var(--muted);font-weight:400}
.ai-win{margin-top:12px;background:var(--green-bg);border:2px solid var(--green);border-radius:14px;padding:14px}
.ai-win p{margin:0}
.ai-limit{margin:12px 0 0;font-size:.95rem;color:var(--muted)}
.ai-saved{margin:12px 0 0;font-size:.92rem;color:var(--muted)}
.ai-empty{color:var(--muted);margin:0}
.ai-signal{margin-top:10px;background:var(--accent-soft);border-radius:12px;padding:12px 14px;font-size:.95rem}
.ai-signal b{color:var(--accent)}
@media (max-width:620px){
  .ai-block{padding:14px}
}
```
Reuse only existing palette variables (`--panel`, `--line`, `--muted`,
`--accent`, `--accent-soft`, `--green`, `--green-bg`, `--red`). No new
colours. The `.ai-signal` class is the fix-card label (Sub-edit 5).

---

## Sub-edit 2 — Persist the robots outcome + city at analyze time

### 2a. Declare `aiRobots` before the AI-row branches

Anchor (verbatim, mirror line ~2344 — the line just above the AI-row
branches in `analyze()`):
```js
  var aiPassCopy="Nothing on your site blocks the AI assistants that answer search questions, so ChatGPT, Claude and Perplexity can all read this page. A brand-new site usually has no robots.txt file at all — that means everything is allowed, and this row is here to catch an accidental block.";
```
Insert immediately AFTER that line:
```js
  /* Build 2: keep the robots outcome for the dashboard (Layer 1). The
     default is "allowed": a missing robots.txt (404) means full access
     (RFC 9309), and the sample / pasted-code audits keep their pass. */
  var aiRobots={state:"allowed"};
```

### 2b. Fill it in inside each live branch (no new fetch)

Anchor 1 (verbatim, mirror line ~2345):
```js
  if(isLive&&robots&&robots.state==="unreadable"){
```
Insert immediately AFTER the `add(G1,"AI assistants can read this page — not checked",...` statement in that branch (the statement ending `.noIssue=true;`) — add this line after it:
```js
    aiRobots={state:"unreadable"};
```
Anchor 2 (verbatim, mirror line ~2351):
```js
    var aiBlocked=["OAI-SearchBot","Claude-SearchBot","PerplexityBot"].filter(function(t){return !aiAccess.search[t]});
```
Insert immediately AFTER that line:
```js
    aiRobots={state:"ok",blocked:aiBlocked.slice(),trainingBlocked:!!aiAccess.trainingBlocked};
```
(`aiAccess` is the `parseRobotsTxt(robots.text,pagePath)` result two
lines above; its return shape is `{search:{...},trainingBlocked:bool}`
— mirror line 3488. `aiBlocked` is the exact list the row itself uses,
so the dashboard and the row can never disagree. The `else` branch —
missing/404, sample, paste — keeps the default `{state:"allowed"}`.)

### 2c. Carry it (and the city) on `auditState`

Anchor (verbatim, mirror line 2762):
```js
  var auditState={issues:issues,freeIssues:freeIssues,lockedIssues:lockedIssues,score:score,grade:grade,url:url,label:label||url||"",unlocked:false,fixed:issues.map(function(){return false}),name:name,topic:topic};
```
Replace with:
```js
  var auditState={issues:issues,freeIssues:freeIssues,lockedIssues:lockedIssues,score:score,grade:grade,url:url,label:label||url||"",unlocked:false,fixed:issues.map(function(){return false}),name:name,topic:topic,city:loc,aiRobots:aiRobots};
```
(`loc` is `p.city`, defined at mirror line 2330 as
`var name=detectName(p),loc=p.city;` — city comes from schema
`addressLocality` or the page; it is NOT a new input field. `city` is
new on `auditState` — it did not exist before; flag: there is no
existing `auditState.city` anchor to reuse.)

---

## Sub-edit 3 — AI block helpers (insert immediately before `renderDashboard()`)

Anchor (verbatim, mirror line 3100):
```js
  function renderDashboard(){
```
Insert all of the following before it. All helpers use only values
already on the page: `auditState.name` / `.topic` / `.city` /
`.aiRobots`, the audited page's own words, and `historyKeyFor` /
`fmtHistDate` from Build 1 (mirror lines ~2994–3042). All
`localStorage` access is wrapped in try/catch, same as Build 1.

```js
  /* ---- Build 2 "Does AI name me?": AI checker in the dashboard ---- */
  var AI_LOG_KEY="sqc-ai-log-v1",AI_LOG_MAX=50;
  var AI_CRAWLERS=[
    {token:"OAI-SearchBot",who:"ChatGPT search"},
    {token:"Claude-SearchBot",who:"Claude search"},
    {token:"PerplexityBot",who:"Perplexity search"}
  ];
  function fmtAiDate(d){
    var months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return d.getDate()+" "+months[d.getMonth()]+" "+d.getFullYear();
  }
  function loadAiLog(){
    try{var raw=localStorage.getItem(AI_LOG_KEY);return raw?JSON.parse(raw):{}}catch(e){return null}
  }
  function saveAiLog(all){
    try{localStorage.setItem(AI_LOG_KEY,JSON.stringify(all));return true}catch(e){return false}
  }
  /* Buyer questions, built only from the audited page's own facts:
     business name, topic, city, and the business-type word from its
     schema (e.g. Bakery). Never invented, never a search volume. */
  function buildAiQuestions(st){
    var name=(st.name||"").trim(),topic=(st.topic||"").trim(),city=(st.city||"").trim();
    var genericName=!name||/your business/i.test(name);
    var genericTopic=!topic||/your service/i.test(topic);
    var qs=[];
    function push(q){if(q&&qs.indexOf(q)===-1)qs.push(q)}
    if(!genericTopic&&city)push("Where can I order "+topic.toLowerCase()+" in "+city+"?");
    if(!genericTopic&&city)push("Best "+topic.toLowerCase()+" in "+city+"?");
    if(!genericName&&city)push(name+" "+city+" — what do they sell?");
    if(!genericTopic)push("Where can I get "+topic.toLowerCase()+" near me?");
    if(!genericTopic&&city)push("Is there a "+topic.toLowerCase()+" in "+city+" open now?");
    if(!qs.length){
      /* Nothing could be detected from the page: say so, and fall back
         to generic questions built from the page's own words only. */
      push("Where can I find a business like this near me?");
      push("What does this business sell?");
      push("Is this business open now?");
    }
    return {qs:qs.slice(0,5),generic:genericName&&genericTopic&&!city};
  }
  /* What the page itself gives an AI assistant for one question: check
     the audited page's text for the facts the question needs (name,
     what it sells, where it is). This is a page-text check only — it
     is NOT what any AI assistant actually answered. */
  function aiFactsLine(q,st,pageText){
    var t=(pageText||"").toLowerCase();
    var hasName=st.name&&!/your business/i.test(st.name)&&t.indexOf(st.name.toLowerCase())>-1;
    var hasTopic=st.topic&&!/your service/i.test(st.topic)&&t.indexOf(st.topic.toLowerCase())>-1;
    var hasCity=st.city&&t.indexOf(st.city.toLowerCase())>-1;
    var n=(hasName?1:0)+(hasTopic?1:0)+(hasCity?1:0);
    if(n>=3)return "Your page says this clearly — your name, what you sell and where you are are all on the page.";
    if(n===2)return "Your page hints at it but doesn't say it plainly — one of the facts an AI assistant needs is missing.";
    return "Your page doesn't say this yet — an AI assistant has too little to work with to answer this about you.";
  }
  function aiDoorHtml(st){
    var r=st.aiRobots||{state:"allowed"};
    if(r.state==="unreadable"){
      return '<ul class="ai-door"><li>Can AI assistants read this page? <span>We couldn\u2019t read your robots.txt file just now, so we can\u2019t say yet — check the file yourself, or run the audit again in a minute.</span></li></ul>';
    }
    if(r.state==="ok"){
      var rows=AI_CRAWLERS.map(function(c){
        var allowed=!(r.blocked||[]).some(function(t){return t===c.token});
        return '<li>'+esc(c.who)+' ('+esc(c.token)+') — '+(allowed?'<span class="ok">allowed in</span>':'<span class="no">blocked</span>')+'</li>';
      }).join("");
      var train=r.trainingBlocked?'<p class="ai-note">Training crawlers are blocked on your site — that is your choice, and it does not hide you from search answers.</p>':"";
      return '<ul class="ai-door">'+rows+'</ul>'+train;
    }
    return '<ul class="ai-door"><li>Can AI assistants read this page? <span>No robots.txt file was found, so everything is allowed in — nothing is blocking the AI assistants.</span></li></ul>';
  }
  function aiBlockHtml(st){
    var built=buildAiQuestions(st);
    var pageText="";
    try{pageText=(document.getElementById("audit")||document.body).textContent||""}catch(e){pageText=""}
    var head='<div class="ai-block"><h4>Does AI name you?</h4>'
      +'<p class="ai-sub">Checked '+esc(fmtAiDate(new Date()))+' — this is what your page gives AI assistants to work with.</p>'
      +'<p class="ai-note"><b>Being allowed in is necessary, but it is not enough on its own.</b> An assistant that can read your page still needs the facts on it — that is what the fixes above give it.</p>'
      +aiDoorHtml(st)
      +(built.generic?'<p class="ai-note">We couldn\u2019t tell from your page what you sell or where — the questions below are general ones. Fix the title and main headline first, then re-check.</p>':"")
      +'<p class="ai-note">Ask each question yourself in ChatGPT, Claude or Perplexity, then record what happened below. We can\u2019t see what AI assistants actually answer — they don\u2019t report back to this page.</p>';
    var qs=built.qs.map(function(q,i){
      return '<li class="ai-q"><p class="q-text">'+esc(q)+'</p>'
        +'<p class="q-facts">'+esc(aiFactsLine(q,st,pageText))+'</p>'
        +'<label for="aiAsst'+i+'">Which assistant did you ask?</label><select id="aiAsst'+i+'" data-ai-asst="'+i+'"><option>ChatGPT</option><option>Claude</option><option>Perplexity</option></select>'
        +'<label for="aiRes'+i+'">What happened?</label><select id="aiRes'+i+'" data-ai-res="'+i+'"><option value="named">It named me</option><option value="not-named">It did not name me</option><option value="someone-else">It named someone else instead</option></select>'
        +'<label for="aiWho'+i+'">Who was named instead? (only if it named someone else)</label><input type="text" id="aiWho'+i+'" data-ai-who="'+i+'" placeholder="The business it named, if any">'
        +'<label for="aiCite'+i+'">Which page was cited? (paste the address if one was shown, or leave blank)</label><input type="text" id="aiCite'+i+'" data-ai-cite="'+i+'" placeholder="e.g. yourwebsite.com/birthday-cakes">'
        +'<button type="button" class="btn btn-ghost btn-small" data-ai-save="'+i+'">Save this answer</button></li>';
    }).join("");
    var logHtml=aiLogHtml(st.url);
    var foot='<p class="ai-limit">This tool cannot ask ChatGPT, Claude or Perplexity for you — it has no server and no way to ask them in the background every day. That daily checking is what the big tools\u2019 $29\u2013$99 a month subscriptions pay for. Here, you ask the questions yourself, and this page gives you the exact questions, keeps the dated record, and shows the trend. Every result here is a real answer you saw yourself, with a date — never a made-up number. This AI checker is included in your $49 once — no extra charge, no subscription.</p>'
      +'<p style="margin-top:12px"><button type="button" class="linklike" data-action="recheck">Check again</button> <span style="color:var(--muted);font-size:.92rem">Re-running the audit updates the date above.</span></p></div>';
    return head+'<ul class="ai-qs">'+qs+'</ul>'+logHtml+foot;
  }
  function aiLogHtml(url){
    var all=loadAiLog();
    var open='<h4 style="margin-top:16px">Your answer log</h4>';
    if(all===null){
      return open+'<p class="ai-empty">Your answers could not be saved on this device (for example, private browsing blocks it). You can still ask the questions above and note the answers yourself.</p>';
    }
    var list=(all[historyKeyFor(url)]||[]);
    if(!list.length){
      return open+'<p class="ai-empty">No answers recorded yet. Ask the first question above, save what happened, and your first dated line appears here.</p>'
        +'<p class="ai-saved">Saved on this device only — we don\u2019t keep your answers anywhere else. Clearing this browser\u2019s data clears the log.</p>';
    }
    var win=list.filter(function(e){return e.result==="named"})[0];
    var winHtml=win?'<div class="ai-win"><p><b>First time named — '+esc(fmtHistDate(win.d))+'.</b> '+esc(win.assistant)+' named you for \u201c'+esc(win.q)+'\u201d'+(win.cited?'. Cited: '+esc(win.cited):'.')+'</p></div>':"";
    var items=list.slice().reverse().map(function(e){
      var res=e.result==="named"?"It named me":e.result==="someone-else"?"It named someone else instead":"It did not name me";
      var extra=e.result==="someone-else"&&e.instead?(' Named instead: '+e.instead):"";
      var cited=e.cited?(' Cited: '+e.cited):"";
      return '<li>'+esc(fmtHistDate(e.d))+' — '+esc(e.assistant)+' — \u201c'+esc(e.q)+'\u201d — <b>'+esc(res)+'</b><span>'+esc(extra+cited)+'</span></li>';
    }).join("");
    return open+winHtml+'<ul class="ai-log">'+items+'</ul>'
      +'<p class="ai-saved">Saved on this device only — we don\u2019t keep your answers anywhere else. Clearing this browser\u2019s data clears the log.</p>';
  }
```

### The "Check again" button — reuse, do not rebuild

The button in the block footer uses the existing `data-action="recheck"`
handler (the same one the "Re-check after fixing" buttons already use:
scroll to the top and re-run the audit with `lastLiveUrl`, or focus the
link box). **Do NOT add a new re-check handler.** The "Checked …" stamp
is the date `renderDashboard()` last ran (today's date at render time) —
it updates whenever a completed audit re-renders the dashboard. There is
deliberately NO separate stored "last AI check" date (the earlier draft's
`sqc-ai-check-v1` is NOT used): one date, from the audit itself, so the
stamp can never disagree with the Build 1 history.

### Question templates (exact, for the sample)

`buildAiQuestions` with the sample's facts (name "Sunrise Bakery",
topic from the sample slug — "Birthday Cakes", city "Austin") gives:

1. "Where can I order birthday cakes in Austin?"
2. "Best birthday cakes in Austin?"
3. "Sunrise Bakery Austin — what do they sell?"
4. "Where can I get birthday cakes near me?"
5. "Is there a birthday cakes in Austin open now?" — NOTE: template 5
   reads awkwardly when the topic is plural. The builder MUST fix the
   grammar at apply time without changing the meaning, e.g. by using the
   business-type word when one is known ("Is there a bakery in Austin
   open now?") and dropping template 5 (leaving 4 questions) when no
   type word is available. 3–5 questions is the rule; 4 honest ones
   beat 5 awkward ones. The Checker verifies each shown question traces
   to the audited page's name, topic, city or schema business type.

---

## Sub-edit 4 — Show the AI block in the dashboard

Anchor (verbatim, mirror lines 3120–3121, inside `renderDashboard()`):
```js
    html+=historyBlockHtml(st.url);
    $("dashBody").innerHTML=html;
```
Insert the AI-block line between them:
```js
    html+=historyBlockHtml(st.url);
    html+=aiBlockHtml(st);
    $("dashBody").innerHTML=html;
```
Order is fixed: dashboard rows → Build 1 history block → Build 2 AI
block. Do not move the history block and do not show the AI block
anywhere outside the dashboard.

---

## Sub-edit 5 — LAYER 2: the AI-meaning label on every fix card (ONE place only)

**The label lives on the fix card only — never also on the check row in
"Detailed checks" and never also on the dashboard row. No duplicates.**

### 5a. The mapping function (insert immediately before `fixCardHtml`)

Anchor (verbatim, mirror line ~2958):
```js
  function fixCardHtml(c,i){
```
Insert immediately before it:
```js
  /* Build 2, Layer 2 — one plain line per fix, saying what the fix
     does for AI. Matched by the same theme/label tests the page
     already uses (themeFor, label regexes). The 7 fixes ARE the
     mechanism: fixing them is what gives an AI assistant the facts
     it needs to recommend this site. */
  function aiSignalFor(c){
    var l=c.label||"";
    if(themeFor(c)==="title")return "What this does for AI: this is the first line an AI assistant reads about your page — it decides what your business is called in an answer.";
    if(themeFor(c)==="meta")return "What this does for AI: this is the sentence an AI assistant reads when it describes your business.";
    if(/Schema markup/i.test(l))return "What this does for AI: this is how an AI assistant knows what you sell, where you are, and how to reach you — your business details, labelled so a machine can read them.";
    if(/Subheadings/i.test(l))return "What this does for AI: these are the signposts an AI assistant follows to find each answer on your page.";
    if(themeFor(c)==="h1")return "What this does for AI: this is how an AI assistant knows what this page is about — the headline it quotes from.";
    if(/City not mentioned/i.test(l))return "What this does for AI: this is how an AI assistant knows where you are, so it can name you when someone asks for someone nearby.";
    if(/No phone number|Contact \/ hours|Google Business Profile/i.test(l))return "What this does for AI: this is the fact an AI assistant needs before it can send a customer your way.";
    return "What this does for AI: fixing this gives an AI assistant one more clear fact about your business, so it has more reason to name you.";
  }
```
Order matters: `themeFor(c)==="title"` and `"meta"` first (they match
by label regex in `themeFor`, mirror lines 2697–2705); schema and
subheadings next (they have no theme); `h1` after subheadings so a
subheadings fix never falls into the h1 line; city/phone next; the
fallback line covers every other fix in the 7, so **all 7 fixes carry
an AI line, none is left unconnected**.

### 5b. Render it in the fix card

Anchor (verbatim, mirror line ~2962, inside `fixCardHtml`):
```js
      +'<h4>'+esc(headlineFor(c))+'</h4><p class="check-label">Check: '+esc(plainLabel(c))+'</p>'
```
Replace with:
```js
      +'<h4>'+esc(headlineFor(c))+'</h4><p class="check-label">Check: '+esc(plainLabel(c))+'</p>'
      +'<p class="ai-signal"><b>For AI assistants:</b> '+esc(aiSignalFor(c).replace(/^What this does for AI: /,""))+'</p>'
```
(The rendered line reads e.g. "**For AI assistants:** this is the
sentence an AI assistant reads when it describes your business." The
`aiSignalFor` return strings keep the "What this does for AI:" prefix
so the mapping stays readable in code; the render strips it once.)
Locked fixes use the same `fixCardHtml` once unlocked, so they get the
label automatically; locked teasers (`lockedCardHtml`) stay as they are
— no AI line on a teaser the customer cannot read yet.

### 5c. The Signals intro (in the AI block, Sub-edit 3 — already included)

The AI block's opening note (in `aiBlockHtml`) carries the connector
line for all 7 fixes: "Being allowed in is necessary, but it is not
enough on its own. An assistant that can read your page still needs
the facts on it — that is what the fixes above give it." No second
intro line is added anywhere else.

---

## Sub-edit 6 — Wire the Answer-log Save buttons (inside `renderDashboard()`)

Anchor (verbatim, mirror lines ~3132–3134 — the end of the checkbox
wiring in `renderDashboard()`):
```js
        renderDashboard();renderPlan();
      });
    });
```
Insert immediately AFTER that anchor (still inside `renderDashboard()`,
before its closing `}`):
```js
    Array.prototype.forEach.call($("dashBody").querySelectorAll('[data-ai-save]'),function(btn){
      btn.addEventListener("click",function(){
        var i=btn.getAttribute("data-ai-save");
        var qEl=$("dashBody").querySelector('[data-ai-asst="'+i+'"]');
        var rEl=$("dashBody").querySelector('[data-ai-res="'+i+'"]');
        var wEl=$("dashBody").querySelector('[data-ai-who="'+i+'"]');
        var cEl=$("dashBody").querySelector('[data-ai-cite="'+i+'"]');
        var built=buildAiQuestions(auditState);
        var q=built.qs[+i]||"";
        if(!q)return;
        var all=loadAiLog();
        if(all===null){btn.textContent="Could not save on this device";return}
        var key=historyKeyFor(auditState.url);
        var list=all[key]||[];
        var today=new Date();
        var dstr=today.getFullYear()+"-"+("0"+(today.getMonth()+1)).slice(-2)+"-"+("0"+today.getDate()).slice(-2);
        list.push({d:dstr,q:q,assistant:qEl?qEl.value:"ChatGPT",result:rEl?rEl.value:"not-named",instead:wEl?wEl.value.trim():"",cited:cEl?cEl.value.trim():""});
        if(list.length>AI_LOG_MAX)list=list.slice(list.length-AI_LOG_MAX);
        all[key]=list;
        if(saveAiLog(all)){btn.textContent="Saved ✓";renderDashboard()}
        else{btn.textContent="Could not save on this device"}
      });
    });
```
Rules: one entry per click (no de-dupe — a customer may ask the same
question in a different assistant, or re-ask it weeks later, and each
dated line is a real observation); entries are per audited URL via
`historyKeyFor` (same normalisation as Build 1); cap 50 per URL, oldest
dropped; all storage in try/catch; if storage is unavailable the button
says so in plain words and nothing is faked. Re-rendering the dashboard
after a save shows the new dated line immediately. **Never** pre-fill a
result, never auto-save, never show an entry the customer did not save.

---

## localStorage keys (complete list for Build 2)

| Key | What it holds | Scope |
|---|---|---|
| `sqc-history-v1` (Build 1, reused) | Score history points | Per normalised URL, via `historyKeyFor` |
| `sqc-ai-log-v1` (**new**) | Answer-log entries `{d,q,assistant,result,instead,cited}` | Per normalised URL, via `historyKeyFor`, cap 50 |
| — | No `sqc-ai-check-v1` | Deliberately NOT used: the "Checked …" stamp is the date of the last completed audit render, not a second stored date |

All keys say "Saved on this device only" on the page, same as Build 1.
Nothing is sent anywhere; there is no server, no account, no email.

## Exact new copy (complete — no other new customer-facing words)

- Door heading: "Does AI name you?" — block `h4`.
- Door stamp: "Checked 16 Dec 2026" (today's date at render time, e.g.
  "Checked 16 Dec 2026").
- Door necessary-not-sufficient line: "Being allowed in is necessary,
  but it is not enough on its own. An assistant that can read your page
  still needs the facts on it — that is what the fixes above give it."
- Per-crawler lines: "ChatGPT search (OAI-SearchBot) — allowed in" /
  "— blocked"; same pattern for "Claude search (Claude-SearchBot)" and
  "Perplexity search (PerplexityBot)".
- Door unreadable: "We couldn't read your robots.txt file just now, so
  we can't say yet — check the file yourself, or run the audit again in
  a minute."
- Door no-file: "No robots.txt file was found, so everything is allowed
  in — nothing is blocking the AI assistants."
- Door training note: "Training crawlers are blocked on your site —
  that is your choice, and it does not hide you from search answers."
- Questions intro: "Ask each question yourself in ChatGPT, Claude or
  Perplexity, then record what happened below. We can't see what AI
  assistants actually answer — they don't report back to this page."
- Facts lines (per question): "Your page says this clearly — your
  name, what you sell and where you are are all on the page." /
  "Your page hints at it but doesn't say it plainly — one of the facts
  an AI assistant needs is missing." / "Your page doesn't say this yet
  — an AI assistant has too little to work with to answer this about
  you."
- Generic fallback note: "We couldn't tell from your page what you
  sell or where — the questions below are general ones. Fix the title
  and main headline first, then re-check."
- Log empty state: "No answers recorded yet. Ask the first question
  above, save what happened, and your first dated line appears here."
- First-named win line: "First time named — 16 Dec 2026. ChatGPT named
  you for "Where can I order birthday cakes in Austin?" Cited: …"
  (date / assistant / question / cited page from the saved entry).
- Honest-limits line (verbatim, in full — see `aiBlockHtml` footer):
  "This tool cannot ask ChatGPT, Claude or Perplexity for you — it has
  no server and no way to ask them in the background every day. That
  daily checking is what the big tools' $29–$99 a month subscriptions
  pay for. Here, you ask the questions yourself, and this page gives
  you the exact questions, keeps the dated record, and shows the trend.
  Every result here is a real answer you saw yourself, with a date —
  never a made-up number. This AI checker is included in your $49 once
  — no extra charge, no subscription."
- Signals lines: the eight `aiSignalFor` strings in Sub-edit 5a
  (rendered with the "For AI assistants:" bold lead-in).
- Saved line: "Saved on this device only — we don't keep your answers
  anywhere else. Clearing this browser's data clears the log."

## Anchors confirmed present in the v41 mirror (line numbers approx.)

- `</style>` + Build 1 CSS end: lines 1108–1110. ✓
- `<details class="fold-block" id="checksFold">`: line 1366. ✓ (leave
  collapsed, untouched)
- `$49 once…` card line: line 1323. ✓ (do not edit)
- `analyze(html,url,label,isLive,isSample,robots)`: line 2326. ✓
- AI-row branches + `aiPassCopy`: lines 2344–2366. ✓ (persist only,
  do not change)
- `parseRobotsTxt` returns `{search, trainingBlocked}`: line 3488. ✓
- `Promise.all([readPage(url),fetchRobotsTxt(origin)])`: line 3527. ✓
- `auditState={…name:name,topic:topic}`: line 2762. ✓
- `var name=detectName(p),loc=p.city;`: line 2330. ✓
- `historyKeyFor` / `fmtHistDate` / `historyBlockHtml`: lines
  2994–3099. ✓
- `function renderDashboard(){`: line 3100. ✓
- `html+=historyBlockHtml(st.url);` + `$("dashBody").innerHTML=html;`:
  lines 3120–3121. ✓
- `fixCardHtml` + check-label line: lines ~2958–2962. ✓
- Checkbox wiring end `renderDashboard();renderPlan();`: ~line 3132. ✓
- `themeFor`: lines 2697–2705 (title/meta/h1/address matching). ✓
- Sample: `SAMPLE_URL`, `SAMPLE_HTML` (Sunrise Bakery, Austin),
  `runSample`: lines 3548–3565. ✓

## Anchors NOT found in the mirror (new in this build — expected)

- `auditState.city`, `auditState.aiRobots`, `sqc-ai-log-v1`,
  `aiBlockHtml`, `aiSignalFor`, `buildAiQuestions`, `.ai-block`,
  `.ai-signal` — none exist yet; Sub-edits 1–6 create them. If the
  applying agent finds any of these already present, STOP and re-ground
  before applying (the live version has moved on from v41).

## Verification checklist for the Checker (Build 2)

- [ ] 0px horizontal overflow at 390px; no console errors; warm look
      intact; one link box only; 9 Learn SEO lessons still there.
- [ ] Sample audit unchanged: Sunrise Bakery, 60/100, Grade C, 2 free
      fixes +6/+8, $49 wording unchanged, 53/14/18/15 strip untouched.
- [ ] Build 1 history block intact, directly above the new AI block;
      re-checking adds history points exactly as before.
- [ ] **Door row renders and is correct on a real link** (see re-share
      dependency below): the Area 1 row "AI assistants can read this
      page" appears in "Detailed checks" (open the fold), AND the
      dashboard Door lines match it per crawler (NYT / Facebook /
      Guardian / BBC → at least one crawler blocked; Netflix → all
      allowed; non-existent domain → "not checked"; clean small-business
      robots.txt → all allowed). Dashboard and row never disagree.
- [ ] Door block says allowed/blocked per crawler in plain words, and
      the "necessary, but not enough" line is present.
- [ ] **Signals labels appear on the right fixes:** title fix carries
      the first-line sentence; description fix carries the "sentence AI
      reads when it describes your business" line; headings fix(es)
      carry the headline/signposts lines; schema fix carries the
      business-details line; city/phone fixes carry their lines; every
      one of the 7 fix cards carries exactly one AI line, on the card
      only — no AI line duplicated on the check row or the dashboard row.
- [ ] **Answer log accepts and keeps dated entries:** 3–5 questions
      shown, built from the audited site's own name/topic/city (sample
      shows the Sunrise Bakery / Austin questions); saving an answer
      adds a dated line immediately; the line survives a page reload on
      the same device; entries are per website (another site starts its
      own log); a saved "It named me" entry shows the "First time
      named" win line with its date.
- [ ] Facts line under each question is one of the three honest states
      only; no "ChatGPT says…" or invented AI answer anywhere.
- [ ] **No invented numbers anywhere:** no "AI mentions you N times",
      no count, no percentage, no search volume, no ranking claim, no
      named competitor, no fake review/testimonial/photo.
- [ ] Honest-limits line present in full (no server, no daily
      background asking, $29–$99/month competitor comparison, included
      in the $49 once).
- [ ] "Check again" re-runs the audit and updates the "Checked …"
      stamp; no second robots.txt fetch happens (one fetch per audit —
      check the network tab: a single robots.txt fetch per live audit).
- [ ] Everything else untouched: sections, order, free/locked fixes,
      7-day plan, hand-off panel, Learn SEO lessons.

## Re-share dependency (blocks sign-off, not the build)

The Door row can only be verified on a real link against the current
build once Ayoub approves a re-share — the public link still serves a
pre-Hour-16 build with no AI row at all (its sample is 35/16 checks,
not 60/100/26 rows), which is exactly what misled the Hour 21 tests.
Until the re-share is approved, the Checker verifies the Door on the
**preview build in a live browser** (which serves the current build)
against the seven Hour 21 targets above, and marks the public-link
re-verification as pending Ayoub's approval. **Do not re-share without
his yes.** The rest of Build 2 (Signals labels, questions, Answer log)
can be fully verified in the preview without a re-share.

## Apply order (for the Coordinator)

1. Wait for Build 1 Checker sign-off on the team board.
2. Confirm the live artifact is v41 (mirror line count 3,727; Build 1
   history block present). If it is not, re-ground the anchors first.
3. Apply Build 2 with **one `artifact.edit`** containing Sub-edits 1–6
   in order (CSS → persist → helpers → dashboard insert → fix-card
   label → save wiring). Verify with `artifact.inspect` (desktop +
   390px). Checker signs off against the checklist above.
4. Only then start Build 3. Log this build on the team board. No
   public re-share at any step.
