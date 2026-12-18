# Builder 6b — Fix Checker 6's 3 defects in Free-Tool Edit 6 (live v65)

**Verdict: ALL 3 DEFECTS FIXED, verified on a scratch copy. Ready to apply. Live mirror NOT touched. No public link re-shared.**

- Live version grounded first: mirror `~/workspace/ts-spaces/seo-quick-check/index.html`
  sha256 `3f7ea21b86dc3db28fd1d3125ec4a0bdd32affdc66923a6d81e889c7129b119c`
  — byte-identical to `~/workspace/space-versions/seo-quick-check/v65/tree/index.html` (5,140 lines).
  The pristine v65 copy kept here is `patched-v65-orig.html` (same sha256).
- Work folder: `hidden_files/free-tool-edit-6-check/builder-3/` — `patch.py` (the patcher,
  4 edits, each OLD asserted to occur exactly once), `patched.html` (5,202 lines, +62 vs
  v65; diff is exactly the 4 edits), `driver.js` (own driver), `evaluator.js` (independent
  RFC 9309 evaluator), `recompute.js`, `clips.js`, `observations-patched.json`,
  `observations-v65.json`, full-page screenshots `shot-patched-*` / `shot-v65-*`,
  tester clips `clip-patched-*-tester.png`.
- No file under `hidden_files/free-tool-edit-6-check/` was used as evidence for the live
  build except Checker 6's report (`../free-tool-edit-6-checker/report.md`) and
  Builder-1's applied request (`../free-tool-edit-6-check/edit-request.md`). The
  folder-root `patched.html` there was not touched or trusted.
- Method: headless Chromium (puppeteer-core, `/opt/meta-chromium/chrome`), desktop 1280px
  + mobile 390px, fresh incognito context per run, synthetic live audits end-to-end
  through the form with the network intercepted (sandbox blocks external requests;
  intercepted responses carry `Access-Control-Allow-Origin: *`). **A real live-site
  audit is UNDETERMINED**: no real website could be reached from this sandbox (direct
  fetch and the Microlink reader both blocked). Every verdict below is from intercepted
  fixtures, compared against hand-computed expectations.
- One process note, stated honestly: the first full patched run finished all 20 browser
  runs (all screenshots taken 03:40–03:44) but the runtime restarted before
  `observations-patched.json` was written. I re-ran the same driver with screenshots
  off (`NOSHOT=1`); it completed and wrote the observations. The screenshots in this
  folder are from the first run, the observations from the second — same patched.html,
  same driver, same fixtures. A second defect in my own tooling is also on the record:
  the driver's first `applyAllDrafts` applied the rule-list `<code>` elements (id null)
  as if they were drafts, which corrupted the star-draft applications (the v65
  narrowStarDollar row first read "CHANGES: []"). I caught it by hand-checking the
  applied text, fixed the filter to draft ids only (`robotsFixG<gi>` / `robotsFixStar` /
  `robotsFixSplit<n>`), fixed `driver.js` the same way, and recomputed both
  `draftEval` tables offline from the saved observations (`recompute.js`). Every
  before/after claim below comes from the corrected tables.

## Grounding — how the page's own parser actually works

I called the page's own `parseRobotsTxt` in-browser (extracted from the live file and
eval-installed as `window.__prt`; the script is wrapped in an IIFE, so it is not global)
on five probes, and cross-checked every fixture against my independent evaluator.
Four-token agreement is 100% everywhere (the first comparison script counted
`CCBot`/`Bingbot` as `null` — they are not in the tester's four, so the page returns no
`tester` entry for them; that was a comparison artefact, not a disagreement).

- **Duplicate groups for one token MERGE.** `GPTBot Disallow: /` in one group plus
  `GPTBot Allow: /` in a second group: deciding rule is `Allow: /` (gi 1) — the
  rules are combined, tie goes to Allow. Two `Disallow` groups also merge
  (deciding `Disallow: /`, gi 0).
- **A named group replaces `*`.** `* Disallow: /` plus `GPTBot Allow: /`: GPTBot is
  allowed, every other crawler is blocked by `*`. A mixed group (`User-agent: *` +
  `User-agent: GPTBot`) counts as a star group for other crawlers and a named group
  for GPTBot.
- **Longest match wins, Allow wins ties.** Confirmed on all fixtures (see
  `fixtureCrossCheck` in `observations-patched.json`: 14/14 agree).

These three facts decide both fixes below — in particular, they prove the literal
one-line fix for Defect 1 cannot work (see the trap box).

## What changed — 4 edits, tester code only

All inside `robotsTesterHtml` in the v65 code. Nothing else touched (diff: 98 lines,
all in that one function; history chart, sitemap line, drafter, tiers, `$49` card,
sample and all other code byte-identical).

1. **Edit 1 — Defect 3, the verdict.** When none of the four tester crawlers is blocked
   on the homepage but `st.aiRobots.blocked` (the AI row's own result for the audited
   page) is non-empty, the tester no longer says "nothing to fix here". It says, with
   plain names only: "All four can read your homepage — but \<names\> can't read this
   page yet. See the AI check above; the fix is there." No tester draft is shown for
   it — the Fix-first card covers it. When `aiRobots.blocked` is empty too, the plain
   "nothing to fix here" stays. The search crawlers were NOT added to the tester's
   four (that would be the bigger redesign the brief ruled out).
2. **Edit 2 — Defects 1+2, classification.** Each blocked crawler is now sorted by its
   deciding rule's group: (a) group names only blocked crawlers → whole-group flip
   as before; (b) group also names a crawler that is not blocked → per-crawler split
   draft (Edit 3); (c) blocked by the `*` group → star draft (Edit 4). "Blocked" here
   means in the tester's blocked set; `*` counts as a bystander, so a mixed group
   never takes the whole-group path.
3. **Edit 3 — Defect 2, split drafts.** One new named group per deciding pattern,
   naming ONLY the blocked crawlers from the shared group, with `Allow: <deciding
   pattern>`, added at the top; the shared group stays untouched. This is safe
   because named groups for one crawler merge: the shared group's other lines still
   apply to the blocked crawlers, and the bystanders are never named in the new
   group. Prose names only the crawlers the draft actually unblocks.
4. **Edit 4 — Defect 1, star draft.** The Allow line now uses the deciding rule's
   pattern (`Allow: /$` on the fixture, `Allow: /` when the deciding pattern is `/`),
   AND the `*` group's other lines are copied into the new named group with the
   deciding line flipped. When the `*` group holds only the deciding line, the draft
   is byte-identical to v65 (same prose, same four `User-agent` lines + `Allow: /`).

### Why the star draft carries the other `*` lines — the bare `Allow: /$` trap (please read)

The brief's one-line prescription ("the Allow line must use the deciding rule's
pattern") is necessary but not sufficient, and I proved it rather than assuming it.
A named group **replaces** the `*` group for those crawlers (grounded above), so a
bare new group of `User-agent: <four> / Allow: /$` leaves `/admin/` with **no rule
at all** for those four — allowed. I ran exactly that bare draft through the
independent evaluator on the Defect 1 fixture:

```
BARE Allow:/$ draft applied:
  Googlebot / -> allowed | /admin/ -> allowed (OVER-ALLOW)
  GPTBot / -> allowed | /admin/ -> allowed (OVER-ALLOW)
  ClaudeBot / -> allowed | /admin/ -> allowed (OVER-ALLOW)
  PerplexityBot / -> allowed | /admin/ -> allowed (OVER-ALLOW)
```

It yields `Allow: /$` but FAILS the brief's own end-state criterion ("/admin/ still
cannot be read"). The only ways to meet that criterion are to flip the deciding line
inside the `*` group itself (which would unblock every crawler when the pattern is
`/`, and changes the Checker-6-passed starBlock draft) or to carry the `*` group's
other lines into the named group — which is what Edit 4 does, and which is exactly
what the named-group draft already does for its own group (flip only the deciding
line, keep the rest). With the carried lines, only paths matching the deciding
pattern can change state, and longer carried `Disallow` lines still win for their
paths. The `Allow: /$` line is in the draft exactly as the brief asks; the carried
`Disallow: /admin/` line is what makes it true.

## Per-defect proof (independent evaluator, draft applied to fixture text)

Evaluator rules: longest match wins, named group replaces `*`, Allow wins ties,
no matching rule = allowed. Tokens checked: Googlebot, GPTBot, ClaudeBot,
PerplexityBot, CCBot, AhrefsBot, OAI-SearchBot, Bingbot × paths `/`, `/admin/`,
`/pricing`, `/public/x`, `/other`. "Changes" below means the only
allowed/blocked flips between the fixture and the fixture+draft.

### Defect 1 — star draft over-allows (fixture: `* Disallow: /admin/` + `Disallow: /$`)

Patched draft (`#robotsFixStar`, verbatim):
```
User-agent: Googlebot
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: PerplexityBot
Disallow: /admin/
Allow: /$
```
After applying (prepended at the top, as the draft instructs): the ONLY changes
across all 8 tokens × 5 paths are the four crawlers on `/` (blocked → allowed).
`/admin/` stays **blocked** for all four; CCBot, AhrefsBot, OAI-SearchBot and
Bingbot are unchanged on every path. **FIXED.**
- v65 baseline, same method: the v65 draft (`Allow: /`) changed the four crawlers
  on `/` **and** `/admin/` (blocked → allowed) — the defect, reproduced.
- Extra probe (`starMixedAllow`: `* Disallow: /admin/` + `Allow: /public/` +
  `Disallow: /$`): patched draft carries the `Allow: /public/` line too. Only the
  four on `/` change; `/admin/` stays blocked, `/public/x` stays allowed for them,
  bystanders unchanged. (Carrying Allow lines matters: dropping one would let a
  shorter carried Disallow win a path the file allows.)

### Defect 2 — shared-group draft unblocks bystanders (fixture: one group `GPTBot / ClaudeBot / CCBot / AhrefsBot` + `Disallow: /`)

Patched draft (`#robotsFixSplit0`, verbatim):
```
User-agent: GPTBot
User-agent: ClaudeBot
Allow: /
```
Prose: "ChatGPT's training crawler and Claude's training crawler are blocked by a
group they share with other crawlers. Add these lines at the top of your robots.txt
— they let just these crawlers in, and the shared group stays as it is for everyone
else in it." CCBot and AhrefsBot are named nowhere in the draft or its prose.
After applying: the ONLY changes are GPTBot and ClaudeBot (blocked → allowed, all
paths — the deciding pattern is `/`, the whole site, as intended). CCBot and
AhrefsBot stay **blocked on every path**; Googlebot, PerplexityBot, OAI-SearchBot,
Bingbot unchanged. **FIXED.**
- v65 baseline, same method: the v65 draft (whole group flipped to `Allow: /`)
  unblocked all four — GPTBot, ClaudeBot, CCBot, AhrefsBot — the defect, reproduced.
- Narrow variant (`sharedNarrow`: same shared group + `Disallow: /admin/` +
  `Disallow: /$`): patched split draft is `Allow: /$`; only GPTBot/ClaudeBot on `/`
  change; `/admin/` stays blocked for them (the shared group's other line still
  applies through the merge) and CCBot/AhrefsBot stay blocked. v65's whole-group
  flip on the same fixture unblocked all four on `/`.
- Whole-group flip preserved where safe (`sharedBlockedOnly`: group holds only
  GPTBot + ClaudeBot, both blocked): the draft is still the whole-group flip
  (`#robotsFixG0`, `Allow: /`), and only those two change. The brief's "may stay"
  is honoured, and the Checker-6-passing behaviour is untouched.

### Defect 3 — tester contradicts the AI row / badge / Fix-first card (fixture: `OAI-SearchBot Disallow: /`)

Patched tester, verbatim: "All four can read your homepage — but ChatGPT search
can't read this page yet. See the AI check above; the fix is there." No "nothing to
fix here" anywhere in the tester, and no tester draft (only the quoted
`Disallow: /` rule line). Same page, same run: AI row ✕ "OAI-SearchBot for ChatGPT
search can't read this page", badge visible "AI search blocked — ChatGPT search
can't read this page yet.", Fix-first card present quoting
`User-agent: OAI-SearchBot / Disallow: /`. **FIXED — all three components agree.**
- v65 baseline: tester said "All four can read your homepage — nothing to fix
  here." next to the same badge and Fix-first card — the defect, reproduced.
- Allow-all fixture still shows the plain "All four can read your homepage —
  nothing to fix here." (AI row passes, badge hidden, no Fix-first card).
- Note, as the brief anticipates: the `subpage` fixture (audit `/pricing`,
  `* Disallow: /pricing`) now also shows the qualified verdict — "All four can read
  your homepage — but ChatGPT search, Claude search and Perplexity search can't
  read this page yet. See the AI check above; the fix is there." — because
  `aiRobots.blocked` is non-empty there. Checker 6 called subpage "consistent" as
  it was; the change makes it more consistent (the tester no longer says "nothing
  to fix here" while the badge says the audited page is blocked), and the wording
  does not claim the AI block is about the homepage — it points at the AI check
  above, which is about the audited page. The Coordinator should expect this
  one-line change on subpage; it follows directly from the brief's rule.

## Regression — all as Checker 6 found them PASS

Sample (1280px and 390px): 60/100, Grade C, "53 + 14 + 18 + 15 = 100", free fixes
+6 and +8 ("Together, your 2 free fixes are worth about +14 points … from 60 to
about 74"), "3 to fix · 10 to improve · 12 already good". Tester shows the honest
"not checked here" state, no verdict. History: single point, one dot, one centred
span "17 Dec 2026", `.history-dates` plain HTML under the chart, **zero** `<text>`
elements inside `.history-chart`, 0px overflow both widths.

- Dashboard free (visible, no $49 click), all 7 fixes shown, drafter intact
  (6 `.suggest-item`s), tiers intact, `$49` exactly 3 times, all inside
  `#orderCard`; exactly 1 input (`siteUrl`); no email/account/signup wording
  anywhere (body scan false) in every run.
- Overflow: **0px in all 20 runs** (1280px and 390px, sample + every fixture).
  Zero page errors in every run. Only failed request is the pre-existing sandbox
  Google Fonts fetch (`ERR_TUNNEL_CONNECTION_FAILED`), ignored per brief.
- No new fetch: exactly **1** robots.txt request per audit in every fixture run
  (the audit's own fetch); the tester reuses the fetched text. Sample run: 0.
- Fixtures unchanged from Checker 6: `namedGPT` draft still `User-agent: GPTBot /
  Allow: /`; `starBlock` draft byte-identical to v65 (four named agents +
  `Allow: /`, original prose); `namedNarrowDollar` draft still the whole group
  with only the deciding line flipped (`Disallow: /admin/ / Allow: /$`);
  `trainingOnly` still two separate per-group drafts; `narrowStar` still all four
  allowed, no draft; `allowAll` still all allowed, no draft; `manyRules` still
  first 20 listed then "…and 5 more lines"; `noFile` still the starter file
  (`User-agent: * / Allow: /`) with all four "allowed in"; `unreadable` still
  "We couldn't read your robots.txt file just now…" with no verdict.
- Copy buttons: first tester Copy button in every draft fixture flipped
  "Copy" → "Copied" immediately and stayed "Copied" after 300ms.
- Standing rules: warm human look unchanged (see clips); sample is Sunrise Bakery;
  no new input; no invented data, volumes or scores; no fake reviews; history
  chart and sitemap line untouched (diff touches only `robotsTesterHtml`).

## Evidence

All under `~/workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-6-check/builder-3/`:

- `report.md` — this file.
- `patch.py` — the patcher (4 edits, each OLD asserted exactly once; run it to
  reproduce `patched.html` from the v65 copy).
- `patched.html` — the verified scratch build (5,202 lines).
- `patched-v65-orig.html` — pristine v65 copy (sha256 `3f7ea21b…`).
- `driver.js` — the driver (parser probe + sample + 16 fixtures + 2 mobile runs).
- `evaluator.js` — the independent RFC 9309 evaluator + draft applier.
- `recompute.js` — offline recompute of both `draftEval` tables (see process note).
- `clips.js` — tester-card element clips.
- `observations-patched.json` — full extracted observations + corrected draftEval
  for the patched build (parser probe, 20 runs, before/after matrices).
- `observations-v65.json` — same for the live v65 baseline (defects reproduced).
- Screenshots: `shot-patched-1280-*.png` (16 fixtures + sample), `shot-patched-390-sample.png`,
  `shot-patched-390-shared390.png`, `shot-patched-390-starBlock390.png`,
  `shot-v65-1280-*.png` (6 baseline runs + sample).
- Clips: `clip-patched-namedOAI-tester.png`, `clip-patched-shared-tester.png`,
  `clip-patched-narrowStarDollar-tester.png` (visually checked — see below).

## Open points for the Coordinator

1. **Defect 1 needs the carried-lines mechanism, not the bare `Allow: /$`.** The
   brief's sentence prescribes the Allow line; the bare draft fails the brief's own
   end-state test (proven above). Edit 4 keeps the `Allow: /$` line and adds the
   carried `Disallow: /admin/` line. If you would rather have the literal bare
   draft, say so — but it will not pass the "/admin/ stays blocked" check.
2. **Subpage verdict changes** (qualified verdict instead of "nothing to fix here")
   as a direct consequence of the Defect 3 rule — expected, see Defect 3 note.
3. **Live audit still UNDETERMINED** (sandbox blocks external requests); the
   verification is fixture-based, as Checker 6's was.
4. The `splitIdx` counter makes split-draft ids `robotsFixSplit0`, `robotsFixSplit1`,
   … in page order; a fixture with two different deciding patterns in shared groups
   would get two split drafts. No fixture exercised that path — the mechanism is the
   same per-pattern bucket, and the evaluator covers the single-pattern case.

## Exact artifact.edit request — paste as-is

Apply these 4 edits to the `seo-quick-check` artifact (live v65, 5,140 lines), in order.
Nothing else changes. Generated mechanically from `patch.py`, so every OLD/NEW
block below is byte-identical to what produced the verified `patched.html`.
Literal backslash escape sequences (`\u2014`, `\u2019`, `\u2026`, `\n`) inside
JS strings must be pasted exactly as shown, never replaced with literal characters.

## Edit 1 — Edit 1 — Defect 3 verdict (aiRobots.blocked cross-reference)

OLD:
```
    var verdict=blocked.length
      ?'<p>'+blocked.length+' of the four can\'t read your homepage yet — the fix for each one is below.</p>'
      :'<p>All four can read your homepage — nothing to fix here.</p>';
```

NEW:
```
    /* If none of the four is blocked on the homepage but the AI
       row found a search crawler blocked on the page you asked
       about, say so plainly instead of "nothing to fix here" —
       the badge and the "Fix this first" card above already say
       the same thing, and the fix lives there, not in a tester
       draft. Plain names only. */
    var aiSearchNames=(r.blocked||[]).map(robotsPlainAgent);
    var aiSearchText=aiSearchNames.length===1?aiSearchNames[0]
      :aiSearchNames.slice(0,-1).join(", ")+" and "+aiSearchNames[aiSearchNames.length-1];
    var verdict=blocked.length
      ?'<p>'+blocked.length+' of the four can\'t read your homepage yet — the fix for each one is below.</p>'
      :aiSearchNames.length
        ?'<p>All four can read your homepage — but '+esc(aiSearchText)+' can\'t read this page yet. See the AI check above; the fix is there.</p>'
        :'<p>All four can read your homepage — nothing to fix here.</p>';
```

## Edit 2 — Edit 2 — Defects 1+2 classification (split vs whole-group flip)

OLD:
```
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
```

NEW:
```
      /* One draft per way in. A crawler blocked by a group that
         names only blocked crawlers gets that group back with the
         deciding line flipped to Allow (the rest of the group stays
         as it is). If the group also names a crawler that is not
         blocked, flipping the whole group would let that bystander
         in too — so those crawlers get their own new named group
         with just an Allow line for the deciding pattern, and the
         shared group stays untouched: named groups for one crawler
         merge, so the shared group's other lines still apply to
         them. Crawlers blocked by the * group share one new named
         group to add before the * group — a named group replaces *
         for that crawler, so the * group's other lines are copied
         in here and still apply to them, and the * rules stay as
         they are for everyone else. */
      var starBlocked=[],namedByGroup={},splitByPattern={},splitIdx=0;
      function robotsIsBlockedAgent(a){
        var name=String(a).toLowerCase().split("/")[0].trim();
        return blocked.some(function(t){return t.toLowerCase()===name});
      }
      blocked.forEach(function(token){
        var d=parsed.tester[token].deciding;
        if(!d)return;
        var isNamed=(d.agents||[]).some(function(a){return String(a).toLowerCase().split("/")[0].trim()===token.toLowerCase()});
        if(!isNamed){starBlocked.push(token);return}
        var agents=d.agents||[];
        var onlyBlocked=agents.length>0&&agents.every(robotsIsBlockedAgent);
        if(onlyBlocked){
          var g=namedByGroup[d.gi]=namedByGroup[d.gi]||{gi:d.gi,tokens:[],deciding:d};
          if(g.tokens.indexOf(token)===-1)g.tokens.push(token);
        }else{
          var s=splitByPattern[d.pattern]=splitByPattern[d.pattern]||{pattern:d.pattern,tokens:[]};
          if(s.tokens.indexOf(token)===-1)s.tokens.push(token);
        }
      });
```

## Edit 3 — Edit 3 — Defect 2 split drafts (per-crawler Allow group)

OLD:
```
          +'<button class="btn btn-ghost copy-btn" type="button" data-copy="'+id+'">Copy</button>');
      });
      if(starBlocked.length){
```

NEW:
```
          +'<button class="btn btn-ghost copy-btn" type="button" data-copy="'+id+'">Copy</button>');
      });
      Object.keys(splitByPattern).forEach(function(pattern){
        var s=splitByPattern[pattern];
        var whoSplit=s.tokens.map(robotsTesterWho);
        var whoSplitText=whoSplit.length===1?whoSplit[0]:whoSplit.slice(0,-1).join(", ")+" and "+whoSplit[whoSplit.length-1];
        var splitLines=s.tokens.map(function(t){return "User-agent: "+t}).join("\n")+"\nAllow: "+pattern;
        var splitId="robotsFixSplit"+splitIdx;
        splitIdx++;
        parts.push('<p class="ai-note"><b>'+esc(whoSplitText)+(s.tokens.length>1?" are blocked":" is blocked")+' by a group they share with other crawlers.</b> Add these lines at the top of your robots.txt — they let just these crawlers in, and the shared group stays as it is for everyone else in it:</p>'
          +'<pre class="ai-robots-code"><code id="'+splitId+'">'+esc(splitLines)+'</code></pre>'
          +'<button class="btn btn-ghost copy-btn" type="button" data-copy="'+splitId+'">Copy</button>');
      });
      if(starBlocked.length){
```

## Edit 4 — Edit 4 — Defect 1 star draft (Allow deciding pattern + carry * rules)

OLD:
```
      if(starBlocked.length){
        var whoStar=starBlocked.map(robotsTesterWho);
        var whoStarText=whoStar.length===1?whoStar[0]:whoStar.slice(0,-1).join(", ")+" and "+whoStar[whoStar.length-1];
        var starLines=starBlocked.map(function(t){return "User-agent: "+t}).join("\n")+"\nAllow: /";
        parts.push('<p class="ai-note"><b>'+esc(whoStarText)+(starBlocked.length>1?" are blocked":" is blocked")+' by your User-agent: * group.</b> Add these lines at the top of your robots.txt, before the User-agent: * group — a named group replaces the * group for that crawler, and the * rules stay as they are for everyone else:</p>'
```

NEW:
```
      if(starBlocked.length){
        var whoStar=starBlocked.map(robotsTesterWho);
        var whoStarText=whoStar.length===1?whoStar[0]:whoStar.slice(0,-1).join(", ")+" and "+whoStar[whoStar.length-1];
        /* The deciding rule is the same for every star-blocked
           crawler (same * rules, same homepage), so flip that one
           line to Allow using its own pattern. A named group
           replaces the * group for these crawlers, so the *
           group's other lines are copied in here — without them,
           a path the owner deliberately blocked (for example
           /admin/) would open for these crawlers. When the *
           group holds only the deciding line, this is exactly the
           old draft (named agents + Allow). */
        var starDeciding=parsed.tester[starBlocked[0]].deciding;
        var starRules=[];
        groups.forEach(function(g){
          if((g.agents||[]).some(function(a){return String(a).trim()==="*"})){
            (g.rules||[]).forEach(function(ru){starRules.push(ru)});
          }
        });
        var starLines=starBlocked.map(function(t){return "User-agent: "+t}).join("\n")
          +"\n"+starRules.map(function(ru){
            return ((ru===starDeciding||ru.allow)?"Allow: ":"Disallow: ")+ru.pattern;
          }).join("\n");
        var starProse=starRules.length===1
          ?'Add these lines at the top of your robots.txt, before the User-agent: * group — a named group replaces the * group for that crawler, and the * rules stay as they are for everyone else:'
          :'Add these lines at the top of your robots.txt, before the User-agent: * group — a named group replaces the * group for that crawler, so the * group\'s other lines are copied in here and still apply to them; the * rules stay as they are for everyone else:';
        parts.push('<p class="ai-note"><b>'+esc(whoStarText)+(starBlocked.length>1?" are blocked":" is blocked")+' by your User-agent: * group.</b> '+starProse+'</p>'
```

**End of edit request.**
