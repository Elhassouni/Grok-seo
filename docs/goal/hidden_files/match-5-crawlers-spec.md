# Competitor-Match queue #5 — 14-crawler AI access check: ready-to-apply spec

**Queue item:** gap-map §3 item 5 (expand the robots.txt tester from 4 crawlers to 14).
**Date:** Thursday 2026-12-17, ~12:05 Africa/Casablanca.
**Status:** SPEC ONLY. NOT applied. The artifact is LOCKED — Hour 41's thin-page line is live v74, an else-hide fix landed as live v75, and Hour 41's Checker re-sign-off has NOT posted. Hour 42 (starts 12:41) holds the "Share my score" button. Do NOT build queue #1. This spec is applied in a free window only, after the board shows the artifact free.
**Grounded against:** the fresh v75 export `~/workspace/your_files/seo-quick-check/seo-quick-check.html` (5,404 lines, 421,805 bytes, exported 2026-12-17 ~12:01). Version verified by hand: `id="thinPageLine"` exists at line 1325 AND the else-hide branch is present in `renderResults` at line 3229 (`}else{$("thinPageLine").hidden=true;$("thinPageLine").textContent="";}`). The older mirror at `~/workspace/ts-spaces/seo-quick-check/index.html` is the same file at the same size this hour (5,404 lines, 421,805 bytes, modified 11:52) — the export is still ground truth; if the two disagree at apply time, the export wins and the Builder re-grounds.
**Format:** this spec follows `hidden_files/hour-32-sitemap-row-spec.md` — numbered edits, each with verbatim OLD and NEW blocks. Line numbers are v75 numbers; the verbatim text is the anchor, the numbers are only a map.

## Sources

- Gap map §3 item 5 + §1 rows B1/B6 (IMVASA 13 AI crawlers, MoxSEO 14, 99Visibility 18 on every plan).
- `hidden_files/github-repos-top-solutions.md` §3, §10 item #5, §11 — read in full. Plan followed: pick the 14 by PURPOSE from the robots-dot-txt 170-bot DB (training + search first), cross-check each token against ai.robots.txt, use the robots-dot-txt RFC 9309 validation-rules table as the test oracle for our own parser, take the DATA (bot list with purposes) and the RULES TABLE — never paste their code over ours (our tester passed Checker 6b).
- `hidden_files/github-repos-researcher-2.md` §2 item #2 (14-crawler expansion grounded in ai.robots.txt, MIT, 4,100 stars, v2.3) and §5 item #1 (crawler toggle — see the toggle call in §7).
- Checker 6 report (`hidden_files/free-tool-edit-6-checker/report.md`, live v65, FAIL on 3 defects) and Checker 6b report (`hidden_files/free-tool-edit-6b-checker/report.md`, live v66, PASS) — the defect classes and the independent-evaluator method this spec reuses. 6b's evaluator checked 8 tokens × 5 paths; this build extends the matrix to the 14 tester tokens + bystanders.
- Live token cross-check done for this spec (2026-12-17 ~12:02): denverseo.io/open-source fetched — confirms `robots-ai-check` (MIT, 0 deps, "ships with a list of 18 search and AI user agents") exists, but the token list itself lives in the downloadable zip, not on the page (see §1, denverseo note). Public vendor-doc roundups (alexturik.com, ipapi.gr, httpuseragent.nl — all checked Nov–Dec 2026) corroborate every token and purpose in §1, including the two disputes recorded there.

## Verdict of the re-grounding — three corrections to the task as briefed

- **CORRECTION 1 — the sample does NOT show 14 crawler verdicts, and must not be made to.** The task brief (§4) says to pin "the exact sample verdicts" for the 14 crawlers. Ground truth: the sample audit never fetches robots.txt, so `aiRobots.state` is `"notchecked"` and `robotsTesterHtml` returns the not-checked paragraph — no crawler rows at all on the sample (confirmed in Checker 6b's own sample evidence: `testerTextTail=Robots.txt tester This audit didn't read a live robots.txt file…`, `drafts=[]`, score 60, Grade C). There is no sample robots.txt to test against (SAMPLE_HTML, lines 5226–5238, contains no robots text; `runSample` calls `analyze(SAMPLE_HTML, SAMPLE_URL, …, false, true)` with no `robots` argument). The pinned sample state is therefore the not-checked copy, byte-identical (§4). The 14 verdicts exist only on live audits. Any Builder who "pins 14 sample verdicts" by inventing a sample robots.txt would be inventing data — forbidden.
- **CORRECTION 2 — "plain names only" contradicts the tester as it stands, and the spec resolves it by changing the tester rows.** The task brief (§1/§6) requires plain names only, no bot tokens shown to the customer. Ground truth: the v75 tester renders every row as `who (token)` — test rows (line 4082: `esc(c.who)+' ('+esc(c.token)+') — '`) AND the no-file rows (line 4055, same shape). Edit D therefore strips the parenthetical token from the tester's rows (all 14, including the 4 existing ones — consistency, not a special case for the new 10). Two deliberate exceptions, both pre-existing rules, are kept and named so the Checker does not flag them: (a) the quoted/drafted robots.txt lines MUST show the real tokens (`User-agent: GPTBot` etc.) — they are the fix itself, the same exception Hour 23 already makes for its quoted lines; (b) the dashboard door list (`aiDoorHtml`, lines ~3988–3991) still renders `who (token)` for its 3 crawlers — that is dashboard code, OUT of this build's scope, and stays as-is (recorded as a known inconsistency, flagged not failed).
- **CORRECTION 3 — two control tokens are left OUT on purpose.** Google-Extended and Applebot-Extended are named in the sources and in our own `robotsPlainAgent` map (line 4019), but both are control TOKENS, not crawlers: they never fetch a page, a `Disallow` under them only opts content out of training. Rendering them as "allowed in / blocked" in a tester would be dishonest — there is nothing to allow in. They are excluded from the 14 and named in §1, with the conservative rule from the brief applied (leave a disputed token out and name it, rather than test a token that may not exist as a crawler). The user-fetchers (ChatGPT-User, Claude-User, Perplexity-User, Meta-ExternalFetcher) are likewise excluded — they fetch because a person asked right now, and several operators state they may ignore robots.txt (see §1). No user-fetcher is in the 14, so no "may ignore robots.txt" label is needed on any row; the one honesty line added by Edit D states the general limit instead.

## §1 — THE 14 CRAWLERS (exact list)

Order is the tester render order: the 4 existing crawlers first, in their existing order, then the 10 new ones (search first, then training). `who` is the exact customer-facing plain name. Token matching in our parser is case-insensitive (`agentMatches` lowercases), so `cohere-ai` matches `Cohere-Ai` in a file.

| # | Token | Plain name (`who`) | Purpose | Source (1st → 2nd → 3rd) |
|---|---|---|---|---|
| 1 | `Googlebot` | Google search | Search (Google) | Already tested (v65). AI Bots DB; ai.robots.txt |
| 2 | `GPTBot` | ChatGPT's training crawler | Training (OpenAI) | Already tested (v65). AI Bots DB; ai.robots.txt |
| 3 | `ClaudeBot` | Claude's training crawler | Training (Anthropic) | Already tested (v65). AI Bots DB; ai.robots.txt |
| 4 | `PerplexityBot` | Perplexity search | Search (Perplexity) | Already tested (v65). AI Bots DB; ai.robots.txt |
| 5 | `OAI-SearchBot` | ChatGPT search | Search (OpenAI) | AI Bots DB; ai.robots.txt; denverseo 18-agent list* |
| 6 | `Claude-SearchBot` | Claude search | Search (Anthropic) | AI Bots DB; ai.robots.txt; denverseo 18-agent list* |
| 7 | `Bingbot` | Bing search | Search (Microsoft; also feeds Copilot answers) | AI Bots DB; ai.robots.txt |
| 8 | `Applebot` | Apple search | Search (Apple: Siri / Spotlight / Safari suggestions) | AI Bots DB; ai.robots.txt |
| 9 | `DuckAssistBot` | DuckDuckGo AI answers | Search/answers (DuckDuckGo AI answers; not training) | AI Bots DB; ai.robots.txt |
| 10 | `CCBot` | Common Crawl | Training / data-provider (Common Crawl open corpus, used to train many models) | AI Bots DB; ai.robots.txt |
| 11 | `Meta-ExternalAgent` | Meta's training crawler | Training (Meta AI / Llama) | AI Bots DB; ai.robots.txt |
| 12 | `Bytespider` | ByteDance's training crawler | Training (ByteDance / TikTok AI) — DISPUTED, see below | AI Bots DB; ai.robots.txt |
| 13 | `cohere-ai` | Cohere's training crawler | Training (Cohere) | AI Bots DB; ai.robots.txt |
| 14 | `Amazonbot` | Amazon's training crawler | Training (Amazon AI services) | AI Bots DB; ai.robots.txt |

Count: 7 search (#1, #4, #5, #6, #7, #8, #9 — counting DuckAssistBot as search/answers) and 7 training (#2, #3, #10, #11, #12, #13, #14). Training + search first, as briefed; no user-fetchers, no agent crawlers, no data-provider-only tokens beyond CCBot.

**Sources, precisely.** (1) robots-dot-txt AI Bots DB — `robots-dot-txt/robots.txt`, MIT, 170+ AI bots, refreshed weekly upstream, each with a purpose (training / search / user-fetch / agent / data-provider / unknown). First source for every token and purpose above. (2) ai.robots.txt — `maxheadroom/ai.robots.txt`, MIT, 4,100 stars, v2.3 (6 Dec 2026). Second source / cross-check for every token. (3) denverseo `robots-ai-check` — denverseo.io/open-source, MIT, 0 deps, ships an 18-agent list. Third source. *Denverseo note (grounded 2026-12-17 12:02): the page text confirms the module and the 18-agent list exist, but the token list itself is inside the downloadable zip, not on the page — the Apply Builder MUST open the zip and confirm which of the 14 are in it, and record the result; a token absent from denverseo's 18 is NOT dropped (denverseo is the third source, not a gate), a token absent from BOTH the AI Bots DB and ai.robots.txt IS dropped under the conservative rule below.

**Disputes — recorded, not hidden.**
- `Bytespider`: ByteDance has said it respects robots.txt, but past reports disputed this (foundgpt/httpuseragent roundups, 2026). Kept, because both primary sources list it with a training purpose and a real token. The tester never promises a crawler will obey — Edit D's honesty line covers this for all 14, and the Checker does not treat a live Bytespider disagreement as a tester defect.
- `Google-Extended` / `Applebot-Extended`: EXCLUDED — control tokens, never fetch (Correction 3). `Google-Extended` already sits in our `robotsPlainAgent` map (line 4019) for the rules-list prose; that map entry stays (it describes file lines the customer may already have), but the token is NOT added to `ROBOTS_TESTER` and gets no test row.
- User-fetchers EXCLUDED: `ChatGPT-User`, `Claude-User`, `Perplexity-User`, `Meta-ExternalFetcher` (and `Google-Agent`, `Amzn-User`, `MistralAI-User`). They fetch on a person's direct request; OpenAI/Perplexity/Google/Meta state several of them may ignore robots.txt (only `Claude-User` and `MistralAI-User` are documented as honouring a block). Testing them as "blocked" would promise what the file cannot do.
- `samber/the-great-gpt-firewall` (monthly blocklist, named in the GitHub file §3): NOT used — licence unconfirmed in this pass, inspiration-only. Do not cite it in code comments.
- **Conservative rule (applies at build time):** if any token above is missing from BOTH the AI Bots DB and ai.robots.txt when the Builder re-checks at apply time, drop it, keep the tester at 13, and report the dropped token by name in the hour log. Never test a token that may not exist. If a token's purpose differs between the two sources, the AI Bots DB purpose wins and the disagreement is reported.

## §2 — ONE concrete change

The robots.txt tester grows from 4 crawlers to 14. Same robots.txt text (already fetched for the AI row), same verdict style (allowed in / blocked, plain names), same draft rules (one copy-paste draft per blocked crawler, Checker 6/6b rules in full — §3). No new fetch, no score change, no new input, no new check row, no new fix card, no new CSS.

**What the customer sees, per state (all states keep their existing copy except the numbered changes in §3):**
- `notchecked` (sample / pasted page): unchanged paragraph (§4).
- `unreadable`: unchanged paragraph.
- `allowed` (no file, 404): 14 rows, all "allowed in", plain names only (Edit D), same starter file (`User-agent: *` / `Allow: /`), same intro copy ("No robots.txt file was found, so every crawler is allowed in — including Google search and ChatGPT search. …").
- `ok` (file found): the first 20 rules in plain words (unchanged cap, unchanged sentences), the Sitemap line (unchanged), then "Tested against your homepage:" with 14 rows, then the verdict (Edit D: "fourteen"), then the honesty line (Edit D, new), then the drafts (unchanged logic, §3).

## §3 — NUMBERED EDITS (apply in order; verbatim OLD → NEW)

### Edit A — the crawler list: `ROBOTS_TESTER` 4 → 14

Anchor: the Edit 6 tester block, v75 lines 4011–4016. OLD (verbatim):

```js
  var ROBOTS_TESTER=[
    {token:"Googlebot",who:"Google search"},
    {token:"GPTBot",who:"ChatGPT's training crawler"},
    {token:"ClaudeBot",who:"Claude's training crawler"},
    {token:"PerplexityBot",who:"Perplexity search"}
  ];
```

NEW (verbatim — the 4 existing entries byte-identical, in the same order; the 10 new ones appended, search first, then training):

```js
  var ROBOTS_TESTER=[
    {token:"Googlebot",who:"Google search"},
    {token:"GPTBot",who:"ChatGPT's training crawler"},
    {token:"ClaudeBot",who:"Claude's training crawler"},
    {token:"PerplexityBot",who:"Perplexity search"},
    {token:"OAI-SearchBot",who:"ChatGPT search"},
    {token:"Claude-SearchBot",who:"Claude search"},
    {token:"Bingbot",who:"Bing search"},
    {token:"Applebot",who:"Apple search"},
    {token:"DuckAssistBot",who:"DuckDuckGo AI answers"},
    {token:"CCBot",who:"Common Crawl"},
    {token:"Meta-ExternalAgent",who:"Meta's training crawler"},
    {token:"Bytespider",who:"ByteDance's training crawler"},
    {token:"cohere-ai",who:"Cohere's training crawler"},
    {token:"Amazonbot",who:"Amazon's training crawler"}
  ];
```

Why this shape: every downstream function (`robotsTesterWho`, `testRows`, the allowed-state rows, the draft grouping) already iterates `ROBOTS_TESTER` — growing the list grows the tester. No other list needs the 14: `AI_CRAWLERS` (dashboard door, 3 tokens) and the AI row's 3-token filter in `analyze()` are NOT touched (§5).

### Edit B — the parser: `testerTokens` 4 → 14

Anchor: `parseRobotsTxt`, v75 line 5171, inside the Edit 6 comment block (lines ~5167–5170). OLD (verbatim):

```js
  var testerTokens=["Googlebot","GPTBot","ClaudeBot","PerplexityBot"],tester={};
```

NEW (verbatim — same order as Edit A):

```js
  var testerTokens=["Googlebot","GPTBot","ClaudeBot","PerplexityBot","OAI-SearchBot","Claude-SearchBot","Bingbot","Applebot","DuckAssistBot","CCBot","Meta-ExternalAgent","Bytespider","cohere-ai","Amazonbot"],tester={};
```

Nothing else in `parseRobotsTxt` changes. `decidingRule` / `rulesFor` / `patternMatches` are token-generic (longest match wins, Allow wins ties, named group replaces `*`, groups merge) — they already compute `tester[t]` for any token in the list. `searchTokens` (line 5098), `trainingTokens` (line 5099) and `trainingBlocked` are NOT touched: the AI row still checks exactly 3 search crawlers and the training flag still reflects GPTBot/ClaudeBot only (§5, known limit).

### Edit C — plain names for the 8 new tokens: `robotsPlainAgent` map

Anchor: v75 line 4019. This map feeds the rules-list prose (`robotsPlainWho`), the AI-row cross-reference (`aiSearchNames`), and the draft headings — a new token without a map entry would fall back to its raw token in prose, which is exactly what "plain names only" forbids. OLD (verbatim):

```js
    var map={"Googlebot":"Google search","GPTBot":"ChatGPT's training crawler","ClaudeBot":"Claude's training crawler","OAI-SearchBot":"ChatGPT search","Claude-SearchBot":"Claude search","PerplexityBot":"Perplexity search","Google-Extended":"Google's AI training crawler"};
```

NEW (verbatim — existing 7 entries byte-identical, in the same order; 8 new entries appended):

```js
    var map={"Googlebot":"Google search","GPTBot":"ChatGPT's training crawler","ClaudeBot":"Claude's training crawler","OAI-SearchBot":"ChatGPT search","Claude-SearchBot":"Claude search","PerplexityBot":"Perplexity search","Google-Extended":"Google's AI training crawler","Bingbot":"Bing search","Applebot":"Apple search","DuckAssistBot":"DuckDuckGo AI answers","CCBot":"Common Crawl","Meta-ExternalAgent":"Meta's training crawler","Bytespider":"ByteDance's training crawler","cohere-ai":"Cohere's training crawler","Amazonbot":"Amazon's training crawler"};
```

Note: `OAI-SearchBot` and `Claude-SearchBot` are already in the map (from Hour 23) — they are NOT new entries. `Google-Extended` stays in the map for rules-list prose only; it gets no test row (Correction 3).

### Edit D — plain-names-only rendering + "fourteen" copy + one honesty line

Four sub-edits, all inside `robotsTesterHtml` (v75 lines 4044–4194). No other function is touched by this edit.

**D1 — no-file rows drop the token.** Anchor: lines 4054–4056. OLD (verbatim):

```js
      var rows=ROBOTS_TESTER.map(function(c){
        return '<li>'+esc(c.who)+' ('+esc(c.token)+') — <span class="ok">allowed in</span></li>';
      }).join("");
```

NEW (verbatim):

```js
      var rows=ROBOTS_TESTER.map(function(c){
        return '<li>'+esc(c.who)+' — <span class="ok">allowed in</span></li>';
      }).join("");
```

**D2 — test rows drop the token.** Anchor: lines 4078–4084. OLD (verbatim):

```js
    var testRows=ROBOTS_TESTER.map(function(c){
      var t=parsed.tester[c.token];
      var allowed=!t||t.allowed;
      if(!allowed)blocked.push(c.token);
      return '<li>'+esc(c.who)+' ('+esc(c.token)+') — '+(allowed?'<span class="ok">allowed in</span>':'<span class="no">blocked</span>')+'</li>';
    }).join("");
```

NEW (verbatim — only the row string changes; the `blocked.push(c.token)` line is untouched, the token still drives the logic, it just never renders):

```js
    var testRows=ROBOTS_TESTER.map(function(c){
      var t=parsed.tester[c.token];
      var allowed=!t||t.allowed;
      if(!allowed)blocked.push(c.token);
      return '<li>'+esc(c.who)+' — '+(allowed?'<span class="ok">allowed in</span>':'<span class="no">blocked</span>')+'</li>';
    }).join("");
```

**D3 — "four" → "fourteen" in the three verdict/copy lines.** Anchors: line 4072, lines 4093–4097, and the comment at lines 4084–4088.
- Line 4072 OLD: `+(flat.length>20?'<p class="ai-note">…and '+(flat.length-20)+' more lines — the test below covers the four crawlers that matter.</p>':"")` → NEW: same line with `the fourteen crawlers that matter`.
- Verdict OLD (verbatim, lines 4093–4097):

```js
    var verdict=blocked.length
      ?'<p>'+blocked.length+' of the four can\'t read your homepage yet — the fix for each one is below.</p>'
      :aiSearchNames.length
        ?'<p>All four can read your homepage — but '+esc(aiSearchText)+' can\'t read this page yet. See the AI check above; the fix is there.</p>'
        :'<p>All four can read your homepage — nothing to fix here.</p>';
```

NEW (verbatim — "four" → "fourteen" in all three branches, nothing else):

```js
    var verdict=blocked.length
      ?'<p>'+blocked.length+' of the fourteen can\'t read your homepage yet — the fix for each one is below.</p>'
      :aiSearchNames.length
        ?'<p>All fourteen can read your homepage — but '+esc(aiSearchText)+' can\'t read this page yet. See the AI check above; the fix is there.</p>'
        :'<p>All fourteen can read your homepage — nothing to fix here.</p>';
```

- Comment OLD (verbatim, lines 4084–4088): `/* If none of the four is blocked on the homepage but the AI` → NEW: `/* If none of the fourteen is blocked on the homepage but the AI` (rest of the comment unchanged).
- The Edit 6 header comment (lines 4001–4010) line "It lists each rule in plain words, tests the four" → "tests the fourteen". The `parseRobotsTxt` Edit 6 comment ("the four crawlers the tester checks against the homepage") → "the fourteen crawlers the tester checks against the homepage".

**D4 — one honesty line (the robots-parser `isExplicitlyDisallowed` note, as prose — not a feature).** Some crawlers ignore the `*` fallback and only obey a rule with their own name on it. Add one line, in the `ok` state only, directly after the verdict and before the drafts. Anchor: the return at lines ~4192–4194. OLD (verbatim):

```js
    return head+'<p>Your robots.txt file, in plain words:</p>'+rulesHtml+smHtml
      +'<p>Tested against your homepage:</p><ul class="robots-test">'+testRows+'</ul>'
      +verdict+draftsHtml+'</div>';
```

NEW (verbatim):

```js
    return head+'<p>Your robots.txt file, in plain words:</p>'+rulesHtml+smHtml
      +'<p>Tested against your homepage:</p><ul class="robots-test">'+testRows+'</ul>'
      +verdict+'<p class="ai-note">One honest limit: a robots.txt file is a request, not a lock. A crawler with no rule of its own is meant to follow your User-agent: * lines — but a few crawlers only obey a rule with their own name on it, so a "blocked" line here means the file asks it to stay out, not that it certainly will.</p>'+draftsHtml+'</div>';
```

Class `.ai-note` already exists and is already used inside the tester — no new CSS.

### Edit E — attribution (code comments only)

Add, directly above `var ROBOTS_TESTER=` (Edit A), a comment block naming the sources, licences and check date. No customer-facing copy changes. NEW (verbatim):

```js
  /* The 14 crawler tokens above, picked by purpose (search first,
     then training) from the robots-dot-txt AI Bots DB
     (github.com/robots-dot-txt/robots.txt, MIT, 170+ AI bots,
     refreshed weekly upstream), cross-checked against ai.robots.txt
     (github.com/maxheadroom/ai.robots.txt, MIT, v2.3, 6 Dec 2026)
     and the denverseo robots-ai-check 18-agent list
     (denverseo.io/open-source, MIT, 0 deps). List checked
     2026-12-17; re-check monthly — new AI crawlers appear roughly
     monthly. Only the token list and purposes are taken; no code
     from any of these sources is in this page. Google-Extended and
     Applebot-Extended are deliberately NOT tested: they are control
     tokens, not crawlers, and never fetch a page. User-fetchers
     (ChatGPT-User, Claude-User and the rest) are deliberately NOT
     tested: they fetch because a person asked, and several may
     ignore robots.txt. */
```

Also extend the existing `parseRobotsTxt` header comment (lines 5091–5096) with one line after the `*`/`$` sentence: `Tested against the robots-dot-txt RFC 9309 validation-rules table (see match-5 spec §6); known differences are recorded there, not hidden.` — a comment only, no code change.

### Edit F — what Edit D does NOT touch (draft logic, byte-identical)

The draft engine (`namedByGroup` / `splitByPattern` / `starBlocked`, lines ~4100–4190) is NOT edited at all. It is already token-generic: it groups by `blocked[]`, keys drafts by group index (`robotsFixG` + group index), split pattern (`robotsFixSplit` + running index) and one shared star draft (`robotsFixStar`). With 14 crawlers:
- A star-blocked set of any size still produces ONE `#robotsFixStar` draft listing all star-blocked tokens as `User-agent:` lines — the same as Checker 6b's 4-token star draft, with more lines. The Checker must expect one star draft, not one per crawler.
- A shared group naming only blocked crawlers still returns the whole group with the deciding line flipped to Allow (Checker 6 Defect 2 fix — untouched).
- A shared group naming a blocked crawler AND a non-blocked crawler still splits off a new named group with just an Allow for the deciding pattern (Checker 6 Defect 2 fix — untouched).
- A star draft still flips the DECIDING pattern to Allow and copies the `*` group's other lines in (Checker 6 Defect 1 fix — untouched). The deciding pattern, not a blanket `Allow: /` — the star-draft defect class from Checker 6 must not regress.
- `robotsFixG` ids are keyed by group index, `robotsFixSplit` by a running counter — both already unique per draft; no id collision is introduced by going from 4 to 14 tokens.

## §4 — BEHAVIOUR

**Sample audit (Sunrise Bakery) — PINNED (Correction 1).** The sample shows NO crawler rows. The tester renders exactly this, byte-identical to v75 (Checker 6b sample evidence):

> "Robots.txt tester — This audit didn't read a live robots.txt file, so there's nothing to test here — this is the sample, or a pasted page. Run the check on your live website link and this tester will read your real file, line by line."

Sample intact: 60/100, Grade C, fold summary "3 to fix · 10 to improve · 12 already good", 2 free fixes +6/+8, weights 53/14/18/15. The AI row on the sample stays a pass ("Nothing on your site blocks the AI assistants…"), the Hour 23 badge stays hidden, no "Fix this first" card. The tester is not a check row, so the sample check count does not change and the honesty line ("…checks, all run on this one page") does not change.

**Live audits.** One audit still costs the same fetches (page + robots.txt + sitemap; at most +1 Microlink call per live audit over today's two, only as fallback — unchanged). The tester still shows the first 20 rules in plain words (`flat.slice(0,20)`, unchanged cap — a file with more than 20 rules still shows "…and N more lines — the test below covers the fourteen crawlers that matter."), the Sitemap line, copy buttons, the starter file when no robots.txt exists, the honest "couldn't read it" state, and the honest "not checked here" state on the sample. No change to the AI row, the Hour 23 badge/card, the dashboard, or either report (the tester does not write into either report file — the reports list checks and fixes, not tester rows).

**Tester ↔ AI-row agreement (Edit 6b rule, extended to 14).** The tester checks the HOMEPAGE (`"/"`); the AI row checks the audited page's path (`pagePath`). They agree except where a rule's pattern matches one path and not the other — that is correct behaviour, not a defect, and the Checker verifies it per path (§6):
- If any of the 3 AI search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot) is blocked on the audited page, the AI row fails, the badge shows, the "Fix this first" card shows — regardless of what the tester says about the homepage. If the tester shows all fourteen allowed on the homepage, it MUST show the cross-reference line ("All fourteen can read your homepage — but [plain names] can't read this page yet. See the AI check above; the fix is there.") and MUST NOT say "nothing to fix here" — the Edit 6b rule, unchanged.
- If the tester blocks one of the 3 search crawlers on the homepage, the AI row must also fail UNLESS a narrow rule allows that crawler on the audited page's path but not on `/` (e.g. `Disallow: /$` + `Allow: /birthday-cakes`) — the Checker checks the pattern, not just the headline.
- The 11 tester crawlers that are NOT in the AI row (Googlebot, GPTBot, ClaudeBot, Bingbot, Applebot, DuckAssistBot, CCBot, Meta-ExternalAgent, Bytespider, cohere-ai, Amazonbot) never affect the badge, the card, or the AI row. A training-only block (e.g. GPTBot + ClaudeBot blocked, all search allowed) shows in the tester with drafts, the AI row passes, and the AI row's pass copy keeps its existing sentence ("Blocking training crawlers is your choice — it doesn't hide you from search answers.") — unchanged.

## §5 — WHAT DOES NOT CHANGE

- **Tester drafts/verdict logic except the crawler list** — the Checker 6/6b fixes stay exactly as signed off (star draft flips the deciding pattern and carries the `*` group's other lines; shared-group drafts never change a non-blocked crawler's state; the AI-row cross-reference in §4). No draft wording changes except "four" → "fourteen" (Edit D3) and the one new honesty line (Edit D4).
- **AI row byte-identical** — `analyze()` lines 3034–3053 (`aiAccess`, the 3-token filter, `aiRobots={state:"ok",blocked:…}`), `aiSearchBlocked` (line 2952), `aiPlainNameList` (lines 2956–2961), `aiFixFirstHtml` (lines 2962–2995), the badge/note block in `renderResults` (lines 3198–3208), `AI_CRAWLERS` (dashboard door, 3 tokens, ~lines 3886–3890). The dashboard door list keeps rendering `who (token)` — known inconsistency, flagged not failed (§Verdict, Correction 2).
- **Hour 23 badge/card byte-identical** — `#aiFixFirst` (line 1400), `#aiBlockedBadge` / `#aiScoreNote`, `aiFixFirstHtml` — no edit anywhere in them.
- **$49 card wording and position byte-identical** — `#orderCard` (v75 lines 1475–1489), verified verbatim: heading "Get the full report — $49"; "Fix-It Report (test price)"; "For one website — your top fixes, written so you can do them this week."; "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not."; "You get:" + four bullets ("All 7 fixes in one file, each with copy-paste fixes"; "Your Google preview — how your site looks in search"; "Your 7-day plan, one small task a day"; "Every check, pass or fail, in the same file"); "No signup. No email. No password. No payment now — this demo just unlocks your report."; button "Get the full report — $49"; "Test price. Demo only — no payment is taken."
- **One-link rule intact** — exactly one `id="siteUrl"` in the whole file (verified: 1 hit in v75); no new input of any kind.
- **Warm human look only, existing classes reused** — the 14 rows render in the existing `.robots-test` list (CSS lines 1165–1169: grid, gap 6px, `.ok` green / `.no` red), inside the existing `.suggest-item.robots-tester` box (lines 1161–1164, 244–246), with the existing `.ai-robots-code` (line 1086) and `.ai-note` for drafts and the honesty line. NO new CSS is prescribed and none is expected: 14 plain list rows wrap the same way 4 did. If the Checker finds a 390px overflow the Builder fixes it by wrapping inside the existing classes, not by adding a class — and reports it as a defect of this build, not a design change.
- **Score, weights, fixes, plan, dashboard, reports, Learn 21, honesty lines, thin-page line** — untouched. Weights 53/14/18/15 (Learn line 1779; `scoreHowLine` line 3247). Honesty lines lines 1322–1325 including `thinPageLine` (line 1325) and its else-hide branch (line 3229). No report file changes (tester rows are not in either report).

## §6 — THE TEST ORACLE (robots-dot-txt RFC 9309 validation-rules table)

The robots-dot-txt README's "How matching works" + validation-rules table (errors vs warnings, each with line number + how to fix) is the test oracle for OUR parser — `parseRobotsTxt` (lines 5097–5175), which this build does NOT rewrite. The Apply Builder runs the oracle against our parser before shipping, and records the table below with PASS / DIFFERS against the live build. The Checker re-proves the FAIL rows with its own independent evaluator (same method as Checker 6b: hand-computed expectations + an independent RFC 9309 evaluator, sanity-tested before use; fixtures driven end-to-end through the form with intercepted responses, fresh browser context per run).

| # | RFC 9309 rule (oracle) | Our parser | Verdict |
|---|---|---|---|
| R1 | Most-specific group wins: a named group replaces the `*` group entirely for that crawler | `rulesFor`: named rules returned, `*` ignored, when any named group matches | PASS (already proven by Checker 6b, star fixtures) |
| R2 | Groups for the same token merge | `rulesFor` concatenates rules from every matching named group | PASS |
| R3 | Longest matching rule wins | `decidingRule`: longest `pattern.length` wins | PASS |
| R4 | Allow wins ties (same length) | `decidingRule`: `rule.allow && !best.allow` on equal length | PASS |
| R5 | `*` matches any run of characters | `patternMatches`: `*` → `.*` | PASS |
| R6 | Trailing `$` anchors the end | `patternMatches`: anchored → `$` | PASS |
| R7 | Percent-encoded paths: matching compares the encoded path | `patternMatches` tests the path exactly as `new URL(url).pathname` gives it (still percent-encoded); NO `decodeURIComponent` anywhere in the parser | DIFFERS (recorded, not fixed in this build): an encoded rule (`Disallow: /caf%C3%A9`) matches; a raw non-ASCII rule (`Disallow: /café`) against the encoded path does not. RFC 9309 compares encoded forms, so the encoded case is correct and the raw case is the gap. No fix prescribed — a decode step would change matching for every existing crawler and needs its own Builder + Checker pass. |
| R8 | 4xx on robots.txt = crawl everything | `fetchRobotsTxt`: 4xx → `{state:"missing"}` → everything allowed | PASS |
| R9 | 5xx on robots.txt = crawl nothing | `fetchRobotsTxt`: 5xx → `{state:"unreadable"}` → tester shows "couldn't read it", AI row "not checked" | DELIBERATE DIFFERENCE (recorded, not a defect): we never claim "blocked" on a failed read. The honest direction is "not checked", never a pass and never a block. |
| R10 | Empty `Disallow:` = allow | Parser only keeps non-empty values starting with `/` or `*`; no matching rule → allowed | PASS |
| R11 | Token matching is case-insensitive; version suffix after `/` ignored | `agentMatches`: lowercases and splits on `/` | PASS (covers `cohere-ai` vs `Cohere-Ai`) |
| R12 | `isExplicitlyDisallowed` edge (robots-parser): some crawlers ignore the `*` fallback | Our parser has no such function; the gap is covered in prose by Edit D4's honesty line, not by code | NOTED — one line of prose, not a feature (per brief). No code change. |

**Fixture set the Apply Builder must prove (same method as Builder 6b — apply each draft to the fixture, re-parse with the independent evaluator, only the intended crawlers change state):**
- F1 shared group (Checker 6 fixture): one group naming a blocked crawler + a non-blocked crawler → split draft; evaluator: only the blocked crawler changes, on the deciding path only.
- F2 star rule (Checker 6 fixture `starBlock`): `User-agent: *` + `Disallow: /` → one star draft naming all star-blocked crawlers; evaluator: every star-blocked crawler flips on `/`, bystanders unchanged.
- F3 narrow `*$` rule (Checker 6 fixture `narrowStarDollar`): `*` + `Disallow: /admin/` + `Disallow: /$` → star draft flips `Allow: /$` AND carries `Disallow: /admin/`; evaluator: blocked crawlers flip on `/` only, `/admin/` stays blocked for all of them.
- F4 named group (Checker 6 fixture `namedGPT`): a named group for one blocked crawler only → whole-group draft with the deciding line flipped; evaluator: only that crawler changes.
- F5 OAI-SearchBot-only block (Checker 6 fixture `namedOAI`): OAI-SearchBot blocked on the audited page, all four (now fourteen) allowed on the homepage → AI row fails + badge + card; tester shows the cross-reference line, never "nothing to fix here".
- F6 NEW — all-fourteen star block: `User-agent: *` + `Disallow: /` → exactly ONE `#robotsFixStar` draft listing all 14 tokens; evaluator matrix 14 tester tokens + bystanders (AhrefsBot, SemrushBot, DotBot) × paths `/`, `/admin/`, `/public/x`: only the 14 flip on `/`.
- F7 NEW — mixed group with a new token: one group naming `Bytespider` (blocked) + `Googlebot` (allowed) with `Disallow: /` → split draft for Bytespider only; evaluator: Googlebot unchanged on every path, Bytespider flips on `/` only.
- F8 NEW — training-only block: GPTBot + ClaudeBot + CCBot blocked, all search allowed → tester shows 3 blocked + drafts, AI row passes, badge hidden, no card.

## §7 — CRAWLER-TOGGLE CALL (researcher-2 item #1) + OTHER CALLS

- **Crawler toggle: OUT of this build.** `shaul1991/search-visibility` (MIT, 6 stars) lets the owner tick which AI crawlers they want and builds a custom robots.txt — the fastest usable idea in researcher-2's file. It is NOT built here, for three reasons: (1) it answers a different question (choose who to allow) from this queue item (test who is allowed) — the tester already drafts per blocked crawler; (2) it would add tick-boxes, a custom-file generator and new copy, growing a SMALL build into a MEDIUM one with a new interaction to check; (3) it needs the 14-crawler list first — it is the natural NEXT step after this build lands, not part of it. Recorded as a later shelf item for the Coordinator, not a defect of this spec.
- **No new fetch, no new input, no new check row, no new fix card, no score change** — restated because the toggle decision is the one place this build could have grown, and it does not.

## §8 — CHECKER CHECKLIST (apply hour)

(a) Sample 14-verdicts rule: the sample tester copy is byte-identical to §4 (not-checked paragraph, no crawler rows), sample intact (60/100, Grade C, "3 to fix · 10 to improve · 12 already good", +6/+8, $49 once), badge hidden, no "Fix this first" card.
(b) Each of the 14 rows exactly once, plain names only, no bot tokens shown to the customer — on the `ok` state, the `allowed` (no-file) state, and the rules-list prose. The ONLY tokens visible to the customer are inside quoted/drafted robots.txt lines (the fix itself) and inside the existing `User-agent: *` starter — those are file content, not labels, and are NOT flagged.
(c) Drafts verified by re-parsing with an independent RFC 9309 evaluator (fixtures F1–F8, §6): only the intended crawlers change state — star rule, shared group, narrow rule, named group all covered; F6 proves one star draft for all 14; F7 proves the split draft leaves the bystander alone.
(d) Tester / AI-row / badge / card agreement on the sample (a) and on live pages (F5, F8): never "nothing to fix here" when `aiRobots.blocked` is non-empty; badge + card present exactly when the AI row fails.
(e) Live verdicts on real robots.txt files — UNDETERMINED in the sandbox (network blocks external requests; no Microlink quota spent in checks). The Checker uses the real files the earlier checkers used: `https://www.theguardian.com/robots.txt` (Guardian-style: AI search blocked on the audited page — expect badge + card + tester cross-reference line) and `https://www.nytimes.com/robots.txt` (expect clean: AI row pass, tester all-fourteen allowed on the homepage unless the file blocks a training crawler, in which case only that training row is blocked with its draft). If the sandbox still blocks the live run, Ayoub checks it on his phone or a live-browser agent does — the build is NOT called done on fixtures alone for the live leg; the fixture leg (c) can still PASS.
(f) 0px overflow desktop + 390px mobile (14 rows wrap in the existing `.robots-test` grid); no console errors (sandbox Google Fonts fetch failures ignored per standing rule).
(g) Sample intact (a); weights 53/14/18/15 unchanged; $49 card byte-identical (§5).
(h) No new input (exactly one `id="siteUrl"`), no email/account/signup wording, no new CSS (0 new classes — verify by diff), no new fetch (live audit still page + robots.txt + sitemap; Microlink at most +1 call, only as fallback).
(i) `trainingBlocked` still reflects GPTBot/ClaudeBot only — the dashboard training note does not widen to the 8 new training crawlers. Flagged as a known limit, not a defect of this build.
(j) Attribution comment (Edit E) present with all three sources + licences + the 2026-12-17 check date; the two excluded token classes (control tokens, user-fetchers) named in the comment.
(k) Builder re-grounded every anchor against the live version at apply time (see §9) — if any verbatim OLD block no longer matches, STOP, do not paste.

## §9 — NOTE FOR THE APPLY BUILDER (read before touching the artifact)

**Queue #2 (JSON-LD), #3 (article idea) and #4 (llms.txt) apply before this build in free windows — re-ground ALL anchors against the live version at apply time, including the #2/#3/#4 cards' positions and Hour 42's share button (`#btnShareScore`, queued for Hour 42, not yet in v75 — 0 hits). If ANY anchor no longer matches verbatim, STOP and re-ground — never paste a stale OLD block. The line numbers in this spec are v75 numbers; the verbatim text is the anchor, the numbers are only a map.** In particular: the #2/#3/#4 cards sit below the audit and do not touch `robotsTesterHtml`, `parseRobotsTxt` or `ROBOTS_TESTER` — but if any of them moves the tester (e.g. a shared dashboard block), re-ground Edit A's neighbours before pasting. Also re-check the 14 tokens against the AI Bots DB + ai.robots.txt at apply time (monthly rhythm — new AI crawlers appear roughly monthly) and apply the conservative rule in §1 if any token is gone. Confirm denverseo 18-agent membership from the zip (§1). Do NOT build queue #1 (Hour 42 owns it) and do NOT build the crawler toggle (§7 — later shelf item).

## Conflict check

- HELD Hour 29 sequencing line: not applied — 0 hits in v75 (verified in the grounding read: no "Do the 2 free fixes first" line), no edit to `#orderCard`.
- HELD Hour 30 "first check" sentence: not applied — 0 hits, no sentence added anywhere.
- Hour 41 thin-page line: live v74/v75, untouched (lines 1325 + 3229 verified in this grounding; the else-hide branch is present — the Hour 41 defect is fixed in the export).
- Hour 42 "Share my score" button: not in v75 (0 hits for `btnShareScore` / "Share my score") — queued, owned by the hourly team; this spec does not touch the re-check prompt.
- Hour 43 $49-bullet rewrite (Hour 41 Researcher, queued): not applied here — the $49 card stays byte-identical per §5. If Hour 43 lands first, re-ground the $49 anchors in §5 before applying.
- Free-tool Edits 1–6/6b: untouched except the crawler list and the rendering/copy in §3 — the 6/6b draft fixes are preserved by Edit F.
- No duplicate: no 14-crawler list exists in v75 — `ROBOTS_TESTER` is 4 tokens (lines 4011–4016), `testerTokens` is 4 tokens (line 5171), "fourteen" is 0 hits.

## Anchors that moved or could not be verified

- MOVED (line numbers only, v66 → v75): the tester block moved as later edits landed (Hour 38–41 lines, sitemap fetch, X-Robots-Tag row). All numbers in this spec are the v75 export numbers verified by direct read on 2026-12-17 ~12:01–12:05. The verbatim text is the anchor.
- NOT VERIFIED (standing limitation, same as Hours 26/39/41): no live audit of a real site from this sandbox — live verdicts (Checker target (e)) are UNDETERMINED here and need Ayoub's phone or a live-browser agent. The fixture leg is fully verifiable in the sandbox by the 6b method.
- NOT VERIFIED: the denverseo 18-agent token list itself — the page confirms the module and the count (18), the tokens live in the downloadable zip, which this spec did not download. The Builder confirms membership from the zip at apply time (§1).
- NOT VERIFIED: the robots-dot-txt AI Bots DB contents token-by-token — the DB is cited from the GitHub research file (§3, verified by direct repo open 2026-12-17 11:48) plus today's vendor-doc roundups; the Builder re-checks each token at apply time under the conservative rule (§1).
- PRE-EXISTING, out of scope: the dashboard door list (`aiDoorHtml`) shows bot tokens in parentheses next to plain names; the history-chart date-label overflow (Checker 5 / Hour 31) is state-dependent and untouched by this build.

## Files

- Spec: `hidden_files/match-5-crawlers-spec.md` (this file)
- Ground truth: `~/workspace/your_files/seo-quick-check/seo-quick-check.html` (v75 export, 5,404 lines, 421,805 bytes, 2026-12-17 ~12:01)
- Sources: `hidden_files/competitor-match-gap-map.md` §3 item 5 + §1 B1/B6; `hidden_files/github-repos-top-solutions.md` §3/§10 #5/§11; `hidden_files/github-repos-researcher-2.md` §2 #2 + §5 #1; `hidden_files/free-tool-edit-6-checker/report.md`; `hidden_files/free-tool-edit-6b-checker/report.md` + `evaluator.js`
- Next: apply in a free window after Hour 41's Checker re-sign-off posts and the board shows the artifact free — after queues #2/#3/#4 and Hour 42's share button, with full re-grounding (§9). No WhatsApp message for this spec — the parent orchestrator reports it.
