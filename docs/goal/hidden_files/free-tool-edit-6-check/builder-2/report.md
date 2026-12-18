# Free-Tool Edit 6 — Builder Report: free robots.txt tester

**Status: BUILT and VERIFIED on a scratch copy (147/147 checks PASS). Ready to apply. Live mirror NOT touched.**

- Live version grounded: v64, mirror `~/workspace/ts-spaces/seo-quick-check/index.html`
  sha256 `de41390a283838f53106884668da3639b2b702bc63cd7dfb6c4aaf891e01b87e`
  (byte-identical to `~/workspace/space-versions/seo-quick-check/v64/tree/index.html`, 4,956 lines).
- My isolated work folder (see the duplicate-dispatch flag below):
  `hidden_files/free-tool-edit-6-check/builder-2/` — `patch.js` (the patcher,
  8 edits, each asserted to occur exactly once), `patched.html` (5,114 lines,
  +158 vs v64; diff is exactly the 8 edits below, 170 diff lines),
  `driver.js`, `observations.json`, `driver.log`, screenshots `shot-patched-*`.
  The folder root (`hidden_files/free-tool-edit-6-check/`) holds a SECOND,
  competing Edit 6 build by another Builder — do not confuse the two.

## What was built

A small tester card directly under the AI-crawler row, inside the "Detailed
checks" fold, in whichever tier that row lands in (or in the "Not checked this
time" block when the file could not be read). Heading: "Are you accidentally
blocking Google or ChatGPT?"

- **Four homepage verdicts** — Google, ChatGPT search, Claude search,
  Perplexity search — each "can read your homepage" / "blocked from your
  homepage", tested against `/` with the same parser the AI row uses.
- **Every rule in plain words** — "This line blocks Google from your whole
  site", "This line lets every crawler read your whole site", etc. (first 10
  shown; beyond 10, an honest "…and N more rules in the file. The four
  results above already take every rule into account." — the verdicts always
  use every rule).
- **Copy-paste fix per blocked crawler** — named-group block: "Delete these
  lines…" quoting only that crawler's own `User-agent` + `Disallow` pair (the
  Hour 23 per-crawler quoting rule, never a whole shared group). `*`-group
  block: "Add these lines…" with a named `Allow:` line using the same pattern
  as the block, so the Allow wins the tie and no other crawler's rules change.
  Each code block has a Copy button (the page's existing `data-copy` handler).
- **No robots.txt** — says so plainly and offers a starter file to copy
  (`User-agent: *` / `Allow: /`) with a one-line "put it in robots.txt at the
  top of your website" instruction.
- **Unreadable** — "We couldn't read your robots.txt file just now, so we
  can't say yet — check the file yourself, or run the audit again in a
  minute." No verdict, no rules, no draft. Never a guessed result.
- **Sample** — the sample audit never reads a live robots.txt file
  (`aiRobots.state === "notchecked"`), so the card shows the honest state:
  "Not checked here — this audit did not read a live robots.txt file. Run
  the check on your live website link and this card will test your real file,
  crawler by crawler." Same wording shape as the dashboard AI door. No
  invented results for the sample.

## Grounding — the existing machinery, reused, not duplicated

- `fetchRobotsTxt` is untouched. The tester runs on the robots.txt text the
  audit already fetched: **no new fetch** (verified: exactly 1 Microlink call
  per live audit — the page — on every fixture, same as v64).
- `parseRobotsTxt` is extended in place (one return value, two additions):
  it now also returns the full rule list in file order (`rules`) and the
  homepage (`"/"`) verdict per tester crawler (`tester`, each with
  `allowed` + the deciding rule). `decidingRule` gained an optional `path`
  parameter (default: the audited page, as before). The AI row, the Hour 23
  card and the dashboard read exactly the fields they read before — their
  behaviour cannot change.
- `analyze` stores the two new fields on `aiRobots` (`rules`, `tester`) in the
  existing `state:"ok"` branch only. The AI row, badge, Hour 23 card and
  dashboard are untouched.
- The card is rendered by `robotsTesterHtml(aiRobots)` from the same
  `aiRobots` object the AI row and Hour 23 card use, appended after the AI
  row in the tier render (`robotsTesterHtmlFor`, label-prefix match on "AI
  assistants can read this page" — the only row with that prefix).

## One deliberate deviation from the brief — the tokens (read this first)

The brief lists the four tested crawlers as Googlebot, **GPTBot, ClaudeBot**,
PerplexityBot. I did **not** build that literally, and the first verification
run proved why: on a fixture blocking GPTBot only, the literal build said
"ChatGPT search — blocked from your homepage" while the AI row on the same
page said "Nothing on your site blocks the AI assistants… ChatGPT, Claude and
Perplexity can all read this page" — a direct contradiction, and the AI row's
own detail line even says "Blocking training crawlers is your choice — it
doesn't hide you from search answers."

GPTBot and ClaudeBot are **training** crawlers; the search crawlers are
OAI-SearchBot and Claude-SearchBot. The site's own Learn articles teach
exactly this distinction. So the tester tests the **search** crawlers —
Googlebot, OAI-SearchBot, Claude-SearchBot, PerplexityBot — under the brief's
own plain labels (Google, ChatGPT search, Claude search, Perplexity search).
That satisfies the brief's verification rule ("no contradictions") and answers
the card's own question ("Are you accidentally blocking Google or ChatGPT?")
correctly: a site that blocks training crawlers but allows the search crawlers
is correctly shown as readable.

- A dedicated fixture (`trainingBlock`: GPTBot + ClaudeBot blocked, search
  crawlers allowed) verifies this: all four tester verdicts allowed, no
  drafts, AI row passes with the training note, and the rules are translated
  accurately as "This line blocks ChatGPT's training crawler from your whole
  site." (the rule-list translator names training crawlers as training
  crawlers).
- **Reversal is one line:** swap the two tokens back in `TESTER_CRAWLERS`
  and in `testerTokens` inside `parseRobotsTxt`. If the parent prefers the
  training crawlers tested, the labels should then change to "ChatGPT's
  training crawler" / "Claude's training crawler" (as the other builder's
  patch does) — otherwise the contradiction returns.

## Verification results (all on the patched scratch copy — 147 checks, 0 failures)

Driver: `driver.js` (headless Chromium, desktop 1280 + mobile 390). Ground
truth is independent: hand-computed expectations per fixture + a from-scratch
RFC 9309 evaluator written in the driver (longest match wins, named group
replaces `*`, Allow wins ties), never copied from the page. Live audits run
end-to-end through the form with the network intercepted (direct robots.txt
fetch answered per fixture; page via Microlink with canned HTML).

| Check | Result |
|---|---|
| Sample tester: honest "Not checked here" state, no verdicts/drafts, directly under the AI row ("Already good" tier) | PASS |
| Sample intact: 60/100, Grade C, 53+14+18+15=100, +6/+8, 60 → about 74, "3 to fix · 10 to improve · 12 already good" | PASS |
| namedBlock (`OAI-SearchBot Disallow: /`, `* Allow: /`): ChatGPT search blocked, rest allowed; rules exact; delete draft quotes only `User-agent: OAI-SearchBot / Disallow: /`; AI row fail; Hour 23 badge + card quote only the OAI pair | PASS |
| starBlock (`* Disallow: /`): all four blocked; 4 "add" drafts exact (`User-agent: {token} / Allow: /`); AI row fail; Hour 23 badge + card quote the `*` pair once; tester agrees with AI row on all three shared labels | PASS |
| perplexityBlock: only Perplexity search blocked; delete draft exact; AI row fail; Hour 23 card quotes only the PerplexityBot pair | PASS |
| trainingBlock (GPTBot + ClaudeBot blocked): all four tester verdicts allowed, no drafts, rules name the training crawlers, AI row passes with the training note | PASS |
| allowAll (`* Allow: /`): all four allowed, one plain rule, no drafts, AI row pass | PASS |
| noFile (direct 404): no-file message + starter file `User-agent: * / Allow: /` + Copy button; AI row pass; dashboard AI door agrees ("No robots.txt file was found…") | PASS |
| unreadable (direct 500): "couldn't read" message, no verdict/rules/drafts; AI row `notchecked` in "Not checked this time" with the tester directly under it; dashboard AI door agrees | PASS |
| manyRules (12 `* Disallow` lines, none matching `/`): all four allowed, first 10 rules shown + "…and 2 more rules in the file. The four results above already take every rule into account." | PASS |
| All 4 crawler verdicts match the independent RFC evaluator on every "ok" fixture | PASS |
| No new fetch: exactly 1 Microlink call per live audit (page only) on every fixture | PASS |
| Copy buttons: first tester copy button flips to "Copied" on click, every fixture with a draft/starter | PASS |
| Dashboard free and visible; all 7 fixes shown; drafter intact (6 items); tiers intact (Fix first / Fix soon / Nice to have / Already good) | PASS |
| $49 card wording/position unchanged (rendered "$49": 3, all inside #orderCard; doc order identical to v64) | PASS |
| One-link rule: exactly 1 input in #auditForm; email/signup/account word counts identical to v64 on the sample (5/3/5) | PASS |
| Overflow / errors: 0px horizontal overflow desktop 1280 and mobile 390 (sample + starBlock mobile); zero page errors. Only console entry is the pre-existing Google Fonts fetch failure (`ERR_TUNNEL_CONNECTION_FAILED`, sandbox-blocked, same as Edits 1–5) | PASS |
| Live audit | PARTIAL (same standing limitation as Edits 1–5): the sandbox blocks all external requests, so a real live site could not be audited. Instead the form was driven end-to-end with the network intercepted — the full live code path ran for all 8 synthetic audits, including the direct-fetch 404/500 branches |

Screenshots (in `builder-2/`): `shot-patched-1280-sample-fold.png`,
`shot-patched-390-sample-fold.png`, `shot-patched-1280-starBlock-fold.png`,
`shot-patched-1280-namedBlock-fold.png`, `shot-patched-1280-noFile-fold.png`,
`shot-patched-1280-unreadable-fold.png`, `shot-patched-1280-trainingBlock-fold.png`,
`shot-patched-1280-perplexityBlock-fold.png`, `shot-patched-1280-allowAll-fold.png`,
`shot-patched-1280-manyRules-fold.png`, `shot-patched-390-starblock-fold.png`,
plus `-full.png` full-page captures and `shot-v64-1280-sample-*.png` baselines.

## Pre-existing observations (not Edit 6 defects)

- The sticky nav bar overlaps the fold element screenshots mid-scroll
  (fixed-position bar over content in element captures). Same pre-existing
  sticky-bar behaviour noted in the merge check and Edits 4–5. Document
  overflow is 0px; nothing is hidden in normal scrolling.
- The history-chart date-label overflow (94px, desktop, "17 Dec 2026") from
  Hour 31 / Edit 3 is untouched by this edit. Cross-reference: the other
  Builder's `repro.json` in the parent folder concludes it is a measurement
  artefact of SVG `<text>` (clientWidth is the unscaled length, scrollWidth
  the scaled rendered width) rather than real clipping — the label spans
  viewBox x 8–71 of 300. I did not verify that claim myself; it is theirs,
  and my build does not touch the chart either way.
- The rules list is capped at 10 shown (with an honest count line) — a
  deliberate presentation cap, disclosed above; the verdicts always use every
  rule.

## FLAG — duplicate Builder dispatch and a clobbered file (read before applying)

Two Builders were dispatched for this same edit and both worked in
`hidden_files/free-tool-edit-6-check/` at the same time (their files are dated
02:57–03:03, mine from 02:55). My `patch.js` run at 03:01:20 overwrote their
`patched.html` in the folder root. Their driver run (started 03:02) then
captured the root `patched.html` — which was **my** patch — and every one of
their patched captures reports `tester=ABSENT` (their tester lives in the
dashboard, mine in the checks fold, so their `#dashboard .robots-tester`
selector finds nothing). Their patched results are therefore contaminated and
cannot be trusted as a verification of their patch. Their patch itself is
regenerable: run `apply_patch.py` in the folder root (reads the v64 mirror,
writes `patched.html`) and re-verify. I have not touched the folder root
since 03:01 except to bring my root `patch.js` copy in line with `builder-2`;
all my work after that is isolated under `builder-2/` (own profile dir
`/tmp/fte6-check/profile-b2`).

## How the other Builder's patch differs from mine (for the parent's choice)

- **Placement:** theirs puts the tester inside the dashboard AI block
  (`aiBlockHtml`, after the AI door); mine puts it directly under the
  AI-crawler row inside the "Detailed checks" fold, as the task specified.
  Their placement touches the dashboard, which my task listed as do-not-change.
- **Tokens/labels:** theirs tests GPTBot/ClaudeBot and labels them "ChatGPT's
  training crawler" / "Claude's training crawler" (accurate, no contradiction,
  but different labels from the brief). Mine tests the search crawlers under
  the brief's labels (see the deviation note above).
- **Drafts:** theirs flips the deciding line to Allow inside a copy of the
  whole group (named groups) or adds one shared named group for all
  `*`-blocked crawlers; mine quotes only the blocked crawler's own pair
  (delete) or adds one named `Allow:` line per crawler (add). Both avoid
  quoting a whole shared group.
- **Scope:** theirs also fixes the history-chart date-label defect (SVG text
  → HTML dates) and collects `Sitemap:` lines (shown in the tester). Mine
  does neither — my task said change nothing else. Their history fix is the
  one part of their patch that is arguably in scope for the free-tool report
  (the defect was carried forward for the free-tool team), but it is a
  separate change from the tester and should be judged on its own.
- **Fetch path in verification:** theirs lets the direct robots.txt fetch fail
  (CORS in the sandbox) and serves the fixture through the Microlink reader;
  mine intercepts the direct fetch itself, which also exercises the direct
  404/500 branches (no-file and unreadable states).

## Files in builder-2/

- `patched.html` — the verified scratch copy (v64 + the 8 edits below, nothing else)
- `patch.js` — the patcher that applied the 8 edits (asserts each OLD block occurs exactly once; also mirrored at `../patch.js` for reference)
- `v64.html` — pristine v64 copy used for the baseline sample run
- `driver.js` — verification driver (sample desktop + mobile, 8 synthetic live audits, independent RFC evaluator)
- `observations.json` — full machine-readable results
- `driver.log` — driver console output (147 PASS, 0 FAIL)
- `shot-patched-*-fold.png`, `shot-patched-*-full.png` — screenshots
- `report.md` — this file

---

# EXACT ARTIFACT.EDIT REQUEST — paste as-is (8 edits, grounded against live v64)

Apply these 8 edits to the `seo-quick-check` artifact (live v64, 4,956 lines), in order.
Nothing else changes.

**Transcription note:** in the NEW blocks below, `\u2014`, `\u2019`, `\u2026`
and `\n` are literal backslash escape sequences inside the file's JavaScript
strings (em dash, apostrophe, ellipsis, newline) — paste them exactly as
shown, do not replace them with the literal characters.

## Edit 1 — tester card CSS (after the `.ai-robots-code` rule)

OLD:
```
.ai-robots-code{background:var(--panel2);border:2px dashed var(--line);border-radius:14px;padding:14px 16px;margin:12px 0;font-family:"IBM Plex Mono",monospace;font-size:.95rem;line-height:1.55;color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
```

NEW:
```
.ai-robots-code{background:var(--panel2);border:2px dashed var(--line);border-radius:14px;padding:14px 16px;margin:12px 0;font-family:"IBM Plex Mono",monospace;font-size:.95rem;line-height:1.55;color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
/* free robots.txt tester (free-tool Edit 6): a small card under the
   AI-crawler row, same warm panel as the other cards, dashed edge
   like the quoted robots.txt lines on the Hour 23 card. */
.robots-tester{margin-top:14px;border:2px dashed var(--line);border-radius:14px;padding:16px 18px;background:var(--panel2)}
.robots-tester h4{font-size:1.08rem;margin:0 0 6px}
.robots-tester .rt-sub{color:var(--muted);font-size:.95rem;margin:0 0 10px}
.robots-tester .rt-sub:last-child{margin-bottom:0}
.robots-tester ul{margin:0 0 10px;padding-left:20px}
.robots-tester li{margin:4px 0}
.robots-tester .ok{color:var(--green);font-weight:700}
.robots-tester .no{color:var(--red);font-weight:700}
.robots-tester .rt-fix-head{font-weight:600;margin:14px 0 0}
.robots-tester .ai-robots-code{margin:8px 0}
.robots-tester .copy-btn{margin-bottom:10px}
```

## Edit 2 — the tester functions (after `aiFixFirstHtml`, before `HISTORY_KEY`)

OLD:
```
var HISTORY_KEY="sqc-history-v1",HISTORY_MAX=24;
```

NEW:
```
/* ---------- free robots.txt tester (free-tool Edit 6) ----------
   A small card under the AI-crawler row that tests the robots.txt
   file the audit already fetched — no new fetch, no new input, no
   score change. It reuses fetchRobotsTxt + parseRobotsTxt (the same
   parser the AI row and the Hour 23 card use, extended in place to
   also return the rule list and the homepage verdict for the four
   crawlers below), so the tester can never disagree with them about
   the same file. Plain crawler names in prose; bot tokens only
   inside quoted code lines.
   NOTE on the tokens (a deliberate deviation from the brief's token
   list, flagged in the report): the brief lists GPTBot and
   ClaudeBot, but those are TRAINING crawlers — the site's own Learn
   articles and the AI row itself say blocking training crawlers
   does not hide you from search answers. Testing GPTBot under the
   label "ChatGPT search" would tell an owner they are blocked from
   ChatGPT search when ChatGPT search (OAI-SearchBot) can in fact
   read the page — a direct contradiction with the AI row on the
   same page, which the brief's own verification rule forbids. So
   the tester tests the SEARCH crawlers (OAI-SearchBot,
   Claude-SearchBot) under the brief's plain labels. One-line
   reversal: swap the two tokens back in TESTER_CRAWLERS and in
   testerTokens inside parseRobotsTxt below. */
var TESTER_CRAWLERS=[
  {token:"Googlebot",who:"Google"},
  {token:"OAI-SearchBot",who:"ChatGPT search"},
  {token:"Claude-SearchBot",who:"Claude search"},
  {token:"PerplexityBot",who:"Perplexity search"}
];
function robotsAgentPlain(agent){
  var a=String(agent||"").trim();
  if(a==="*")return "every crawler";
  var map={"Googlebot":"Google","GPTBot":"ChatGPT's training crawler","ClaudeBot":"Claude's training crawler","PerplexityBot":"Perplexity search","OAI-SearchBot":"ChatGPT search","Claude-SearchBot":"Claude search","Google-Extended":"Google's AI training"};
  if(map[a])return map[a];
  return "the crawler named '"+a+"' in your file";
}
function robotsAgentsPlain(agents){
  var names=(agents||[]).map(robotsAgentPlain).filter(function(n,i,arr){return arr.indexOf(n)===i});
  if(!names.length)return "every crawler";
  if(names.length===1)return names[0];
  return names.slice(0,-1).join(", ")+" and "+names[names.length-1];
}
function robotsPatternPlain(pattern){
  var p=String(pattern||"");
  var shown=p.charAt(p.length-1)==="$"?p.slice(0,-1):p;
  if(shown==="/"||shown==="/*")return "your whole site";
  if(shown.charAt(shown.length-1)==="/")return "everything under "+shown;
  if(shown.indexOf("*")>-1)return "pages matching "+shown;
  return "the page at "+shown;
}
function robotsRulePlain(rule){
  var who=robotsAgentsPlain(rule.agents);
  var what=robotsPatternPlain(rule.pattern);
  return "This line "+(rule.allow?"lets ":"blocks ")+who+(rule.allow?" read ":" from ")+what+".";
}
/* The corrected lines for one blocked crawler, quoting only that
   crawler's own lines — the same rule the Hour 23 card uses (see
   aiFixFirstHtml): never a whole shared group. A block from the
   crawler's own named group is fixed by deleting its lines; a block
   from the general (*) group is fixed by adding a named Allow line
   for that crawler, which replaces the general rule for it alone
   (same pattern as the block, so the Allow wins the tie). */
function robotsFixDraft(token,who,deciding){
  if(!deciding)return "";
  var agents=deciding.agents||[],asWritten=null;
  for(var i=0;i<agents.length;i++){
    if(String(agents[i]).toLowerCase().split("/")[0].trim()===token.toLowerCase()){asWritten=agents[i];break}
  }
  var id="robotsFix"+token.replace(/[^A-Za-z0-9]/g,"");
  if(asWritten){
    var lines="User-agent: "+asWritten+"\nDisallow: "+deciding.pattern;
    return '<p class="rt-fix-head">'+esc(who)+' is blocked. Delete these lines from your robots.txt file \u2014 or ask whoever built your site to \u2014 then re-check:</p>'
      +'<pre class="ai-robots-code" id="'+id+'"><code>'+esc(lines)+'</code></pre>'
      +'<button class="btn btn-ghost copy-btn" type="button" data-copy="'+id+'">Copy</button>';
  }
  var lines2="User-agent: "+token+"\nAllow: "+deciding.pattern;
  return '<p class="rt-fix-head">'+esc(who)+' is blocked by the general rule that covers every crawler. Add these lines to your robots.txt file \u2014 they let '+esc(who)+' back in without changing the rules for any other crawler:</p>'
    +'<pre class="ai-robots-code" id="'+id+'"><code>'+esc(lines2)+'</code></pre>'
    +'<button class="btn btn-ghost copy-btn" type="button" data-copy="'+id+'">Copy</button>';
}
function robotsTesterHtml(aiRobots){
  var r=aiRobots||{state:"notchecked"};
  var head='<article class="robots-tester"><h4>Are you accidentally blocking Google or ChatGPT?</h4>';
  if(r.state==="notchecked"){
    return head+'<p class="rt-sub">Not checked here \u2014 this audit did not read a live robots.txt file. Run the check on your live website link and this card will test your real file, crawler by crawler.</p></article>';
  }
  if(r.state==="unreadable"){
    return head+'<p class="rt-sub">We couldn\u2019t read your robots.txt file just now, so we can\u2019t say yet \u2014 check the file yourself, or run the audit again in a minute.</p></article>';
  }
  if(r.state==="allowed"){
    return head+'<p class="rt-sub">No robots.txt file was found, so everything is allowed in \u2014 nothing is blocking Google or the AI assistants. If you want a file anyway, here is the simplest one. It lets every crawler read your whole site:</p>'
      +'<pre class="ai-robots-code" id="robotsStarter"><code>User-agent: *\nAllow: /</code></pre>'
      +'<button class="btn btn-ghost copy-btn" type="button" data-copy="robotsStarter">Copy</button>'
      +'<p class="rt-sub">Put it in a file called robots.txt at the top of your website \u2014 yourwebsite.com/robots.txt. Most website builders make one for you, so check your builder first.</p></article>';
  }
  /* state "ok": the file was read. The four homepage verdicts first,
     then the file's rules in plain words, then a copy-paste fix for
     each block. */
  var rules=r.rules||[],tester=r.tester||{};
  var blocked=TESTER_CRAWLERS.filter(function(c){return tester[c.token]&&!tester[c.token].allowed});
  var rows=TESTER_CRAWLERS.map(function(c){
    var t=tester[c.token]||{allowed:true};
    return '<li>'+esc(c.who)+' \u2014 '+(t.allowed?'<span class="ok">can read your homepage</span>':'<span class="no">blocked from your homepage</span>')+'</li>';
  }).join("");
  var names=blocked.map(function(c){return c.who});
  var namesTxt=names.length===1?names[0]:names.slice(0,-1).join(", ")+" and "+names[names.length-1];
  var verdict=blocked.length
    ?esc(namesTxt)+" can\u2019t read your homepage yet \u2014 one line in your robots.txt file is doing it."
    :"All four can read your homepage \u2014 nothing in your robots.txt file is blocking them.";
  var ruleLines=rules.slice(0,10).map(function(rule){return '<li>'+esc(robotsRulePlain(rule))+'</li>'}).join("");
  var more=rules.length>10?'<p class="rt-sub">\u2026and '+(rules.length-10)+' more rule'+(rules.length-10===1?"":"s")+' in the file. The four results above already take every rule into account.</p>':"";
  var rulesHtml=rules.length
    ?'<p class="rt-sub">What your file says, in plain words:</p><ul>'+ruleLines+'</ul>'+more
    :'<p class="rt-sub">Your robots.txt file has no rules in it \u2014 nothing is blocked.</p>';
  var fixHead=blocked.length?'<p class="rt-sub"><b>How to fix it \u2014 copy and paste:</b></p>':"";
  var drafts=blocked.map(function(c){
    var t=tester[c.token];
    return robotsFixDraft(c.token,c.who,t?t.deciding:null);
  }).join("");
  return head+'<p class="rt-sub">'+verdict+'</p><ul>'+rows+'</ul>'+rulesHtml+fixHead+drafts+'</article>';
}
var HISTORY_KEY="sqc-history-v1",HISTORY_MAX=24;
```

## Edit 3 — `decidingRule` takes a path (default: the audited page)

OLD:
```
  function decidingRule(token){
    var best=null;
    rulesFor(token).forEach(function(rule){
      if(!patternMatches(rule.pattern,pagePath||"/"))return;
```

NEW:
```
  function decidingRule(token,path){
    var best=null;
    rulesFor(token).forEach(function(rule){
      if(!patternMatches(rule.pattern,path||pagePath||"/"))return;
```

## Edit 4 — `parseRobotsTxt` also returns the rule list + homepage tester verdicts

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
  /* Free-tool Edit 6 — the robots.txt tester reuses this one parser,
     so it can never disagree with the AI row about the same file:
     the full rule list, in file order, for the plain-words listing,
     and the homepage ("/") verdict for the four crawlers a new owner
     cares about. The AI row tests the audited page itself, so the
     two can differ only when a rule names one page and not the
     other — the tester always says "your homepage" to make that
     clear. */
  var allRules=[];
  groups.forEach(function(g){g.rules.forEach(function(r){allRules.push({agents:r.agents.slice(),allow:r.allow,pattern:r.pattern})})});
  var testerTokens=["Googlebot","OAI-SearchBot","Claude-SearchBot","PerplexityBot"],tester={};
  testerTokens.forEach(function(t){
    var d=decidingRule(t,"/");
    tester[t]={allowed:!d||d.allow,deciding:d||null};
  });
  return {search:search,trainingBlocked:trainingTokens.some(function(t){return !isAllowed(t)}),deciding:deciding,rules:allRules,tester:tester};
```

## Edit 5 — `analyze` keeps the rules + tester verdicts on `aiRobots`

OLD:
```
    aiRobots={state:"ok",blocked:aiBlocked.slice(),trainingBlocked:!!aiAccess.trainingBlocked,deciding:aiAccess.deciding};
```

NEW:
```
    aiRobots={state:"ok",blocked:aiBlocked.slice(),trainingBlocked:!!aiAccess.trainingBlocked,deciding:aiAccess.deciding,rules:aiAccess.rules,tester:aiAccess.tester};
```

## Edit 6 — tester hook next to `checkRowHtml` in the tier render

OLD:
```
  function checkRowHtml(c){
    var icon=c.status==="pass"?"✓":c.status==="warn"?"!":"✕";
    var impact=(c.status==="pass"||!c.weight)?"":impactTag(c);
    return '<div class="check"><span class="badge '+c.status+'">'+icon+'</span><div><div class="check-head"><b>'+esc(plainLabel(c))+'</b>'+impact+'</div>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p>'+(c.fix?'<p class="fix">'+esc(c.fix)+'</p>':"")+'</div></div>';
  }
```

NEW:
```
  function checkRowHtml(c){
    var icon=c.status==="pass"?"✓":c.status==="warn"?"!":"✕";
    var impact=(c.status==="pass"||!c.weight)?"":impactTag(c);
    return '<div class="check"><span class="badge '+c.status+'">'+icon+'</span><div><div class="check-head"><b>'+esc(plainLabel(c))+'</b>'+impact+'</div>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p>'+(c.fix?'<p class="fix">'+esc(c.fix)+'</p>':"")+'</div></div>';
  }
  /* Free-tool Edit 6 — the robots.txt tester sits directly under the
     AI-crawler row, in whichever tier that row lands in (or in the
     "Not checked this time" block when the file couldn't be read).
     It reuses the robots.txt the audit already fetched; aiRobots is
     the same object the AI row and the Hour 23 card use. */
  function robotsTesterHtmlFor(c){
    return (c.label||"").indexOf("AI assistants can read this page")===0
      ?robotsTesterHtml(aiRobots):"";
  }
```

## Edit 7 — append the tester after the AI row inside the tiers

OLD:
```
    return '<div class="tier '+t.cls+'"><h3>'+t.title+'</h3><p class="tier-sub">'+sub+'</p>'+rows.map(checkRowHtml).join("")+note+'</div>';
```

NEW:
```
    return '<div class="tier '+t.cls+'"><h3>'+t.title+'</h3><p class="tier-sub">'+sub+'</p>'+rows.map(function(c){return checkRowHtml(c)+robotsTesterHtmlFor(c)}).join("")+note+'</div>';
```

## Edit 8 — append the tester after the AI row in the not-checked block

OLD:
```
      +notCheckedRows.map(function(c){
        return '<div class="not-measured"><b>'+esc(plainLabel(c))+'</b>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p></div>';
      }).join("")+'</div>'
```

NEW:
```
      +notCheckedRows.map(function(c){
        return '<div class="not-measured"><b>'+esc(plainLabel(c))+'</b>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p></div>'+robotsTesterHtmlFor(c);
      }).join("")+'</div>'
```

**End of edit request.**
