
---

# EXACT ARTIFACT.EDIT REQUEST — paste as-is (12 edits, grounded against live v64)

Apply these 12 edits to the `seo-quick-check` artifact (live v64, 4,956 lines), in order.
Nothing else changes. Generated mechanically from `apply_patch.py`, so every OLD/NEW
block below is byte-identical to what produced the verified `patched-b1.html`.

## Edit 1 — Edit 1 — history-dates CSS

OLD:
```
.history-chart .h-lab{font-size:11px;fill:var(--muted)}
```

NEW:
```
.history-chart .h-lab{font-size:11px;fill:var(--muted)}
/* history date labels (free-tool Edit 6): the labels used to live
   inside the SVG as <text>. For SVG text Chromium reports clientWidth
   as the unscaled length and scrollWidth as the scaled rendered width,
   so the desktop probe read a 94px "overflow" that was not real
   clipping. The labels now render as plain HTML under the chart,
   where the same measurement is meaningful and genuinely 0px. */
.history-dates{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-top:4px}
.history-dates.single{justify-content:center}
```

## Edit 2 — Edit 2 — tester CSS

OLD:
```
.ai-note{margin:0 0 12px;font-size:.95rem}
```

NEW:
```
.ai-note{margin:0 0 12px;font-size:.95rem}
/* robots.txt tester (free-tool Edit 6): same warm card as the
   drafter's suggest items, inside the dashboard AI block. */
.robots-tester{margin-top:14px}
.robots-tester .robots-rules{margin:8px 0 12px;padding-left:18px}
.robots-tester .robots-rules li{margin-bottom:6px}
.robots-tester .robots-rules code{font-size:.88rem;background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:1px 5px;overflow-wrap:anywhere}
.robots-test{margin:0 0 12px;padding:0;list-style:none;display:grid;gap:6px}
.robots-test li{font-weight:600}
.robots-test li span{color:var(--muted);font-weight:400}
.robots-test li .ok{color:var(--green)}
.robots-test li .no{color:var(--red)}
.robots-tester .ai-robots-code{margin:8px 0}
```

## Edit 3 — Edit 3 — history labels as HTML

OLD:
```
    var firstLab='<text class="h-lab" x="'+PL+'" y="'+(H-6)+'">'+fmtHistDate(list[0].d)+'</text>';
    var lastLab=list.length>1?'<text class="h-lab" x="'+(W-PR)+'" y="'+(H-6)+'" text-anchor="end">'+fmtHistDate(list[list.length-1].d)+'</text>':"";
```

NEW:
```
    /* Free-tool Edit 6 (defect fix): the date labels used to be SVG
       <text> inside the chart. Chromium reports an SVG text element's
       clientWidth as its unscaled length (≈71) and scrollWidth as its
       scaled rendered width (≈165 on desktop) — a 94px "overflow"
       that is a measurement artefact, not real clipping: the label
       spans viewBox x 8–71 of 300. The same dates now render as plain
       HTML under the chart, where clientWidth/scrollWidth are
       meaningful and genuinely 0px. Same dates, same words, same
       order; the chart keeps its dots, line and aria-label. */
    var datesHtml='<div class="history-dates'+(list.length===1?' single':'')+'"><span>'+fmtHistDate(list[0].d)+'</span>'
      +(list.length>1?'<span>'+fmtHistDate(list[list.length-1].d)+'</span>':"")+'</div>';
```

## Edit 4 — Edit 4a — SVG labels removed from chart

OLD:
```
      +dots+firstLab+lastLab+'</svg>';
```

NEW:
```
      +dots+'</svg>';
```

## Edit 5 — Edit 4b — date row under chart

OLD:
```
    return head+svg+'<ul class="history-list">'+items+'</ul>'+guard
```

NEW:
```
    return head+svg+datesHtml+'<ul class="history-list">'+items+'</ul>'+guard
```

## Edit 6 — Edit 5a — sitemaps array

OLD:
```
  var groups=[],group=null,inRules=false;
```

NEW:
```
  var groups=[],group=null,inRules=false,sitemaps=[];
```

## Edit 7 — Edit 5b — Sitemap: collection

OLD:
```
    var field=line.slice(0,colon).trim().toLowerCase();
    var value=line.slice(colon+1).trim();
    if(field==="user-agent"){
```

NEW:
```
    var field=line.slice(0,colon).trim().toLowerCase();
    var value=line.slice(colon+1).trim();
    /* A Sitemap: line names the site's real sitemap, if it has one.
       It can sit anywhere in the file (even before any User-agent
       group), so it is collected before the group check below. */
    if(field==="sitemap"&&value){
      var sm=value.split(/\s+/)[0];
      if(sm&&sitemaps.indexOf(sm)===-1)sitemaps.push(sm);
      return;
    }
    if(field==="user-agent"){
```

## Edit 8 — Edit 5c — rule group index

OLD:
```
      group.rules.push({allow:field==="allow",pattern:value,agents:group.agents.slice()});
```

NEW:
```
      /* gi records which group this rule belongs to, so the tester
         can hand back the corrected group with only the deciding
         line flipped to Allow. */
      group.rules.push({allow:field==="allow",pattern:value,agents:group.agents.slice(),gi:groups.length-1});
```

## Edit 9 — Edit 5d — parseRobotsTxt tester return

OLD:
```
  var search={},deciding={};
  searchTokens.forEach(function(t){deciding[t]=decidingRule(t);search[t]=!deciding[t]||deciding[t].allow});
  return {search:search,trainingBlocked:trainingTokens.some(function(t){return !isAllowed(t)}),deciding:deciding};
```

NEW:
```
  var search={},deciding={};
  searchTokens.forEach(function(t){deciding[t]=decidingRule(t);search[t]=!deciding[t]||deciding[t].allow});
  /* Free-tool Edit 6 (robots.txt tester): the same deciding-rule
     answer for the four crawlers the tester checks against the
     homepage, plus the parsed groups (plain-word rule list and
     copy-paste corrected groups) and any Sitemap: lines the file
     itself states. Nothing new is fetched. */
  var testerTokens=["Googlebot","GPTBot","ClaudeBot","PerplexityBot"],tester={};
  testerTokens.forEach(function(t){var d=decidingRule(t);tester[t]={allowed:!d||d.allow,deciding:d||null}});
  return {search:search,trainingBlocked:trainingTokens.some(function(t){return !isAllowed(t)}),deciding:deciding,tester:tester,groups:groups,sitemaps:sitemaps};
```

## Edit 10 — Edit 6 — aiRobots.text

OLD:
```
    aiRobots={state:"ok",blocked:aiBlocked.slice(),trainingBlocked:!!aiAccess.trainingBlocked,deciding:aiAccess.deciding};
```

NEW:
```
    /* Free-tool Edit 6: keep the fetched robots.txt text on the audit
       so the dashboard tester can read it — no new fetch. */
    aiRobots={state:"ok",blocked:aiBlocked.slice(),trainingBlocked:!!aiAccess.trainingBlocked,deciding:aiAccess.deciding,text:robots.text};
```

## Edit 11 — Edit 7 — robotsTesterHtml function

OLD:
```
  function aiBlockHtml(st){
```

NEW:
```
  /* ---- Free-tool Edit 6: robots.txt tester (free tool) ----
     SEOmator gives away a free robots.txt tester; ours runs on the
     robots.txt text this audit already fetched for the AI-crawler
     row — no new fetch, no new input, no score change, no new fix
     card. It lists each rule in plain words, tests the four
     crawlers that matter to a new owner against the homepage, and
     — where one is blocked — drafts the corrected lines to
     copy-paste. Nothing is invented: every line shown comes from
     the fetched file, and a missing file says so plainly with a
     starter file to copy (User-agent: * / Allow: / only — a
     Sitemap line is added only when the file itself names one). */
  var ROBOTS_TESTER=[
    {token:"Googlebot",who:"Google search"},
    {token:"GPTBot",who:"ChatGPT's training crawler"},
    {token:"ClaudeBot",who:"Claude's training crawler"},
    {token:"PerplexityBot",who:"Perplexity search"}
  ];
  function robotsPlainAgent(agent){
    if(String(agent).trim()==="*")return "every crawler";
    var map={"Googlebot":"Google search","GPTBot":"ChatGPT's training crawler","ClaudeBot":"Claude's training crawler","OAI-SearchBot":"ChatGPT search","Claude-SearchBot":"Claude search","PerplexityBot":"Perplexity search","Google-Extended":"Google's AI training crawler"};
    return map[agent]||agent;
  }
  function robotsPlainWho(agents){
    var names=(agents||[]).map(robotsPlainAgent);
    if(!names.length)return "every crawler";
    if(names.length===1)return names[0];
    return names.slice(0,-1).join(", ")+" and "+names[names.length-1];
  }
  function robotsPlainScope(pattern){
    if(pattern==="/")return "your whole site";
    if(pattern.charAt(pattern.length-1)==="$"||pattern.indexOf("*")>-1)return "pages matching "+pattern;
    return "pages starting with "+pattern;
  }
  function robotsRuleSentence(rule){
    var who=robotsPlainWho(rule.agents);
    return rule.allow
      ?"This line lets "+who+" read "+robotsPlainScope(rule.pattern)+"."
      :"This line blocks "+who+" from "+robotsPlainScope(rule.pattern)+".";
  }
  function robotsTesterWho(token){
    var found=null;
    ROBOTS_TESTER.forEach(function(c){if(c.token===token)found=c.who});
    return found||token;
  }
  function robotsTesterHtml(st){
    var r=st.aiRobots||{state:"notchecked"};
    var head='<div class="suggest-item robots-tester"><div class="k">Robots.txt tester</div>';
    if(r.state==="notchecked"){
      return head+'<p>This audit didn\'t read a live robots.txt file, so there\'s nothing to test here — this is the sample, or a pasted page. Run the check on your live website link and this tester will read your real file, line by line.</p></div>';
    }
    if(r.state==="unreadable"){
      return head+'<p>We couldn\'t read your robots.txt file just now, so this tester can\'t run — check the file yourself, or run the audit again in a minute.</p></div>';
    }
    if(r.state==="allowed"){
      var rows=ROBOTS_TESTER.map(function(c){
        return '<li>'+esc(c.who)+' ('+esc(c.token)+') — <span class="ok">allowed in</span></li>';
      }).join("");
      return head+'<p>No robots.txt file was found, so every crawler is allowed in — including Google search and ChatGPT search. If that\'s what you want, you don\'t need a file at all. If you\'d rather have one, here\'s a starter to copy:</p>'
        +'<ul class="robots-test">'+rows+'</ul>'
        +'<pre class="ai-robots-code"><code id="robotsStarter">User-agent: *\nAllow: /</code></pre>'
        +'<button class="btn btn-ghost copy-btn" type="button" data-copy="robotsStarter">Copy</button></div>';
    }
    /* state "ok": parse the text this audit already fetched. */
    var parsed=parseRobotsTxt(r.text||"","/");
    var groups=parsed.groups||[],sitemaps=parsed.sitemaps||[];
    var flat=[];
    groups.forEach(function(g){(g.rules||[]).forEach(function(rule){flat.push(rule)})});
    var shown=flat.slice(0,20);
    var rulesHtml=shown.length
      ?'<ul class="robots-rules">'+shown.map(function(rule){
          return '<li>'+esc(robotsRuleSentence(rule))+' <code>'+esc((rule.allow?"Allow: ":"Disallow: ")+rule.pattern)+'</code></li>';
        }).join("")+'</ul>'
        +(flat.length>20?'<p class="ai-note">…and '+(flat.length-20)+' more lines — the test below covers the four crawlers that matter.</p>':"")
      :'<p>Your robots.txt file has no allow or block rules in it — nothing is blocked.</p>';
    var smHtml=sitemaps.length
      ?'<p class="ai-note">Your file also points to a sitemap: '+sitemaps.map(function(u){return esc(u)}).join(", ")+'.</p>'
      :"";
    var blocked=[];
    var testRows=ROBOTS_TESTER.map(function(c){
      var t=parsed.tester[c.token];
      var allowed=!t||t.allowed;
      if(!allowed)blocked.push(c.token);
      return '<li>'+esc(c.who)+' ('+esc(c.token)+') — '+(allowed?'<span class="ok">allowed in</span>':'<span class="no">blocked</span>')+'</li>';
    }).join("");
    var verdict=blocked.length
      ?'<p>'+blocked.length+' of the four can\'t read your homepage yet — the fix for each one is below.</p>'
      :'<p>All four can read your homepage — nothing to fix here.</p>';
    var draftsHtml="";
    if(blocked.length){
      /* One draft per way in. A crawler blocked by its own named
         group gets that group back with the deciding line flipped
         to Allow (the rest of the group stays as it is). Crawlers
         blocked by the * group share one new named group to add
         before the * group — a named group replaces * for that
         crawler, and the * rules stay as they are for the rest. */
      var starBlocked=[],namedByGroup={};
      blocked.forEach(function(token){
        var d=parsed.tester[token].deciding;
        if(!d)return;
        var isNamed=(d.agents||[]).some(function(a){return String(a).toLowerCase().split("/")[0].trim()===token.toLowerCase()});
        if(isNamed){
          var g=namedByGroup[d.gi]=namedByGroup[d.gi]||{gi:d.gi,tokens:[],deciding:d};
          if(g.tokens.indexOf(token)===-1)g.tokens.push(token);
        }else{starBlocked.push(token)}
      });
      var parts=[];
      Object.keys(namedByGroup).forEach(function(gi){
        var g=namedByGroup[gi];
        var grp=groups[g.gi]||{agents:g.tokens,rules:[g.deciding]};
        var agents=(grp.agents&&grp.agents.length)?grp.agents:g.tokens;
        var who=g.tokens.map(robotsTesterWho).join(" and ");
        var lines=agents.map(function(a){return "User-agent: "+a}).join("\n")
          +"\n"+(grp.rules||[]).map(function(ru){
            return ((ru===g.deciding||ru.allow)?"Allow: ":"Disallow: ")+ru.pattern;
          }).join("\n");
        var id="robotsFixG"+g.gi;
        parts.push('<p class="ai-note"><b>'+esc(who)+(g.tokens.length>1?" are blocked.":" is blocked.")+'</b> Replace that group in your file with these lines — the blocking line becomes an allow line, and the rest of the group stays as it is:</p>'
          +'<pre class="ai-robots-code"><code id="'+id+'">'+esc(lines)+'</code></pre>'
          +'<button class="btn btn-ghost copy-btn" type="button" data-copy="'+id+'">Copy</button>');
      });
      if(starBlocked.length){
        var whoStar=starBlocked.map(robotsTesterWho);
        var whoStarText=whoStar.length===1?whoStar[0]:whoStar.slice(0,-1).join(", ")+" and "+whoStar[whoStar.length-1];
        var starLines=starBlocked.map(function(t){return "User-agent: "+t}).join("\n")+"\nAllow: /";
        parts.push('<p class="ai-note"><b>'+esc(whoStarText)+(starBlocked.length>1?" are blocked":" is blocked")+' by your User-agent: * group.</b> Add these lines at the top of your robots.txt, before the User-agent: * group — a named group replaces the * group for that crawler, and the * rules stay as they are for everyone else:</p>'
          +'<pre class="ai-robots-code"><code id="robotsFixStar">'+esc(starLines)+'</code></pre>'
          +'<button class="btn btn-ghost copy-btn" type="button" data-copy="robotsFixStar">Copy</button>');
      }
      draftsHtml=parts.join("");
    }
    return head+'<p>Your robots.txt file, in plain words:</p>'+rulesHtml+smHtml
      +'<p>Tested against your homepage:</p><ul class="robots-test">'+testRows+'</ul>'
      +verdict+draftsHtml+'</div>';
  }
  function aiBlockHtml(st){
```

## Edit 12 — Edit 8 — tester call in aiBlockHtml

OLD:
```
      +'<p class="ai-note"><b>Being allowed in is necessary, but it is not enough on its own.</b> An assistant that can read your page still needs the facts on it — that is what the fixes above give it.</p>'
      +aiDoorHtml(st)
```

NEW:
```
      +'<p class="ai-note"><b>Being allowed in is necessary, but it is not enough on its own.</b> An assistant that can read your page still needs the facts on it — that is what the fixes above give it.</p>'
      +aiDoorHtml(st)
      +robotsTesterHtml(st)
```

**End of edit request.**