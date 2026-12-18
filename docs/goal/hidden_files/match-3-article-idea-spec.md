# Competitor-Match queue #3 — "What to write next": one article idea: ready-to-apply spec

**Queue item:** gap-map §3 item 3 (free-tool #5, MEDIUM). Matches Ubersuggest Content Ideas / Keyword Ideas questions tab; Rank.ai brief for the first article; OptimizeCamp "missed prompt → new content"; SEOintent auto-clusters.
**Date:** Thursday 2026-12-17, ~11:48–12:05 Africa/Casablanca.
**Status:** SPEC ONLY. NOT applied. The artifact is LOCKED — Hour 41's thin-page line has landed as live v74 and Hour 41's Checker sign-off has NOT posted yet. This spec is ready for the next free window, AFTER queue #2 (JSON-LD) applies — see the NOTE FOR THE APPLY BUILDER at the end.
**Grounded against:** live v74 — the fresh export `~/workspace/your_files/seo-quick-check/seo-quick-check.html` (5,404 lines, exported 2026-12-17 ~11:47/11:48; `thinPageLine` present at lines 1325 and 3229 — that is the v74 marker). The older mirror at `~/workspace/ts-spaces/seo-quick-check/index.html` is ALSO v74 now (5,404 lines, `thinPageLine` present) — but the EXPORT is ground truth for this spec; every anchor below was read from the export. All line numbers are v74 numbers; the verbatim text is the anchor, the numbers are only a map.

## Source

Gap map `hidden_files/competitor-match-gap-map.md` §1 row D1 + §3 item 3. Format follows `hidden_files/hour-32-sitemap-row-spec.md` (numbered edits, each with verbatim OLD and NEW blocks).

## GitHub check (done first, before writing this spec)

- **At the start of this task (~11:48) `hidden_files/github-repos-top-solutions.md` did NOT exist** — checked by filename; the task said proceed, do not wait. It landed at 11:50, while this spec was being grounded (flagged by the MEMORY.md update in this session), and §4 was read before writing.
- **§4 names three things for queue #3:** spencermountain/compromise (MIT, 12,180 stars, last commit 2026-12-15) — browser NLP in tiers, `compromise/one` tokenizer-only is the small tier; ibtiprogramming/IbtiCleanText (MIT) — in-browser TF-IDF ranking, pipeline "tokenize → stop-word filter → TF-IDF rank → show the top terms"; mkelzubeir/job-radar — TF-IDF ranker, **licence not confirmed** (inspiration-only until checked).
- **What this spec uses from GitHub: the SHAPE only, no repo code.** The pipeline the repos demonstrate — tokenize → stop-word filter → rank the page's own words — is exactly what the page already has hand-rolled: `words()` (line 2476), `STOP` + `significant()` (lines 2486–2487), `pageWordSet()` (line 2813), `pageSentences()` (line 2833). Adding `compromise/one` would mean a new external script tag and added page weight for one card, to do work the page's own functions already do; the GitHub file itself says "the builder decides; the Checker weighs the page weight" and offers "take the *shape* … and keep our hand-rolled counter" as the alternative. This spec takes that alternative: **no new dependency, no new fetch, no new script tag.** IbtiCleanText's honesty label is also carried over in spirit ("TF-IDF values are educational text-analysis features, not semantic understanding") — this card ranks the page's own sentences, it never claims to know what people search. job-radar is NOT used (licence unconfirmed). Nothing in this spec invents a topic — that is the queue spec and the honesty rule, and the GitHub file says the same ("nothing here invents topics").

## Verdict of the re-grounding

- **CORRECTION 1 — placement is BEFORE the fold, not after it.** The queue item says "one free card below the audit". The first always-visible spot below the audit's visible cards is immediately BEFORE `<details class="fold-block" id="checksFold">` (v74 line 1459) — after the example-grid (Google preview + "What we read from your link", lines 1445–1456) and before the closed-by-default Detailed checks fold. The fold is closed by default (line 1459, no `open` attribute; "checksFold" occurs exactly once in the whole file, so no JS opens it) — so anything inside it would sit behind a click gate, which the queue item forbids, and the Checker must verify the card visible with the fold closed (§6 target (a)). Queue #2's JSON-LD card lands AFTER the fold's closing `</details>` (v74 line 1471), before "Check another website" (line 1473) — see its spec `hidden_files/match-2-jsonld-spec.md` §(4) Edit A. This card therefore sits ABOVE #2's card with the whole fold between them: final order after both builds is example-grid → **idea card (#3)** → checksFold (Detailed checks + drafter) → **JSON-LD card (#2)** → check-another → $49 card. No collision, no shared anchor, no ordering dependency — #3 does not need #2 to exist first.
- **CORRECTION 2 — the queue item's example title is NOT the sample title.** The gap map gives "Where to buy fresh sourdough in [city]?" as an example shape. On the sample page neither "where" nor "buy" occurs anywhere the drafter's word set reads (title, meta, H1s, content, schema name, city, og:site_name — `pageWordSet`, line 2813): verified by dry-run against SAMPLE_HTML, `wordSet["where"]` is false and `wordSet["buy"]` is false. Under the only-page-words rule (§2) those words are forbidden, so the sample title is shaped from the words the sample DOES contain (see §2 and the pinned sample below). The example in the gap map is a shape example, not a title to paste.
- **CORRECTION 3 — the title builder is a candidate filter, not a template fill.** The drafter (`draftTitles`, line 2848) never writes a word the page lacks: every candidate passes `onlyPageWords(text, wordSet)` (line 2814) or is dropped. The idea title uses the same gate, with templates tried in priority order and the first one that passes winning (§2). A template that needs a word the page lacks simply falls through to the next one; if none passes, the card shows the honest line instead of an invented question. There is no fallback that invents a word.
- **CORRECTION 4 — the outline is whole sentences, ranked, not trimmed phrases.** Trimming a sentence to a phrase (cutting at a comma, keeping the first 12 words) would put words together the page never put together in that order — the same seam-invention Build 3 guards against in `kwClauses` (the "celebration birthday" note). So each outline point is one whole page sentence, verbatim, taken from `pageSentences(p.content, p.h1s)` (line 2833) — the drafter's own sentence splitter, which already cuts the H1 out of the flattened body text so no run-on is built. Ranking only chooses WHICH sentences, in which order; it never rewrites one. Point 1 is the H1 verbatim.
- **CORRECTION 5 — two honest lines, one per cause.** The drafter has two thin messages for a reason (`thinMsg`, lines 3301–3303): `wc<40` gets the word-count line, any other failure to draft gets the "couldn't draft yet" line. This card does the same: a thin page gets the word-count line; a page with enough words but no buildable idea (no question word, guessed topic, fewer than 4 outline points) gets the "couldn't shape a question yet" line. One generic line would hide which problem the owner actually has.
- **Verified anchors (v74, export):** `analyze()` line 2995; `topic=detectTopic(p,url)` line 2998; `loc=p.city` line 2999; `wc=words(content).length` line 3110; `wordSet=pageWordSet(p)` line 3297; `drafterThin=wc<40||…` line 3300; `thinMsg` lines 3301–3303; `$("suggestList").innerHTML=…` lines 4705–4712; `pageWordSet` 2813; `onlyPageWords` 2814; `pageSentences` 2833; `words` 2476; `significant` 2487; `STOP` 2486; `esc` 2475; `hasPhrase` 2478; `titleCase` 2485; honesty lines 1322–1324 + `thinPageLine` 1325 (Hour 41, v74); thin-page JS line 3229; re-check prompt lines 1416–1420 (`#btnRecheck` line 1420); "Your first visitors" strip line 3 at line 1397; `$49` card lines 1475–1493; exactly one `id="siteUrl"` (line 1241); weights line 1779 ("53 + 14 + 18 + 15 = 100…"); Build 3 block from line 4244 inside `renderDashboard()` (line 4504); sample `SAMPLE_URL` line 5225, `SAMPLE_HTML` lines 5226–5239, `runSample` line 5240.
- **HELD items confirmed absent (0 hits in the export):** the Hour 29 sequencing line ("Do the 2 free fixes first, re-check your site, then decide on the $49 report") — 0 hits, correctly held, stays out. The Hour 30 "first check" sentence — 0 hits for "first check", correctly held, stays out. Hour 42's "Share my score" button — 0 hits for `btnShareScore`, not built yet; it lives in the re-check prompt (lines 1416–1420), above this card's area.
- **All other queue-item anchors verified:** the drafter's only-page-words rule (comment lines 2810–2812 + `onlyPageWords` gate in `draftTitles`/`draftDescriptions`); Build 3's five phrases render in the dashboard (lines 4244+, `renderDashboard` line 4504) — untouched by this spec; the $49 card is ONE quiet card at the end of the page (lines 1475–1493).

## ONE concrete change (QUEUED for the next free window, after queue #2 — NOT applied now)

Add one "What to write next" card below the audit — a single question-shaped article title built from the site's own words, a 4–5 point outline drawn from the page's own sentences, and one plain line saying why. Deliberately ONE idea, not a list. No volumes anywhere.

(1) WHAT: one new free card, visible on every audit (sample + live) with no click gate, above the $49 card, outside the Detailed checks fold. It is built only from data `analyze()` already holds in memory (`p`, `topic`, `loc`, `wc`, `wordSet`, `pageSentences`) — no new fetch, no new input, no new check row, no new fix card, no score/points/weights change, no report change, no email/account/signup wording. It re-renders on every audit run, exactly like the drafter box.

(2) EXACT COPY (our own words, confirmed against live copy style — plain-English, brand-new-owner voice):

- Card heading (static HTML, Edit A): `What to write next`
- Card intro (static HTML, Edit A): `One article idea, built from the words already on your page. Write it, publish it, and it answers the question your next customer is already asking.` (Plain-English, no claim the article will rank — it says only what the article does.)
- Title block (JS, Edit B): the title from §2, shown inside the existing `.suggest-item` shape — `<div class="k">One article idea</div>` over `<div class="v">{title}</div>`. No "Copy" button (out of the queue item's scope — see §7; a later hour may add one).
- Outline (JS, Edit B): a plain `<ol>` of 4–5 whole page sentences (§2), no trimming, no rewriting. Point 1 is the H1 verbatim.
- Why line (JS, Edit B, static copy, shown ONLY with a real idea, never with the honest line): `People ask this when they are ready to buy.` — our own words, verified against the page's own signals, not a page quote: the sample page takes orders ("We also take orders for events, weddings and office gatherings. Call us to discuss your needs.") and the "Your first visitors" strip line 3 (v74 line 1397) already tells the owner to "Answer one real question in full where your customers already gather". The line states the buying intent behind the question; it does not claim any search volume, ranking, or traffic.
- Honest line A — thin page, `wc<40` (JS, Edit B): `This page has only {N} words on it, so there isn't enough here to build an article idea from — write what you sell first, then re-check.` — {N} is the real `wc` (line 3110), the same number the Hour 41 thin-page line uses. Same shape as the Hour 41 line (line 3229: "This page has only N words Google can read — write what you sell first, then re-check."), so the two lines agree with each other.
- Honest line B — enough words but no buildable idea (JS, Edit B): `I couldn't shape a question from the words on this page yet — add one clear sentence saying what you sell, with your business name, and I'll build the idea for you.` — mirrors the drafter's non-thin `thinMsg` branch (lines 3301–3303). Shown when any of these is true: `topic==="Your Service"` (detectTopic's fallback — nothing to build from), no question word in `wordSet`, no title template passes `onlyPageWords`, or fewer than 4 outline points can be picked. Never an invented title, never a guessed place, never a partial outline presented as a full one.
- No volumes anywhere: no number is ever presented as search volume, demand, difficulty, or traffic. The only number on the card is {N} in honest line A, which is the page's own word count, labelled as such.
- Sample state (pinned, §2): the sample audit shows the title + 5-point outline + why line below, byte-identical to the pinned text. Sample score stays 60/100, Grade C.

(3) PLACEMENT (verified v74 anchors): two edits, nothing else.

- **Edit A — the card shell (static HTML).** Immediately BEFORE `<details class="fold-block" id="checksFold">` (v74 line 1459) and immediately AFTER the example-grid's closing `</div>` (v74 line 1456). The shell reuses the `.suggest` card class (CSS lines 243, 642, 956) — the same class as the drafter box (`#suggestBox`, line 1464) and the queue #2 card (`#jsonldBox`) — and the existing `.suggest h3` heading style (line 199). No new CSS.
  - OLD (verbatim, lines 1456–1459):
```
      </div>


      <details class="fold-block" id="checksFold">
```
  - NEW (verbatim — insert the shell between the blank lines and the fold; nothing else on those lines changes):
```
      </div>


      <div class="suggest" id="ideaCard">
        <h3>What to write next</h3>
        <p style="color:var(--muted);margin-bottom:14px;font-size:1rem">One article idea, built from the words already on your page. Write it, publish it, and it answers the question your next customer is already asking.</p>
        <div id="ideaBody"></div>
      </div>

      <details class="fold-block" id="checksFold">
```
  - Rendered position: directly below the Google preview / "What we read from your link" cards, directly above the Detailed checks fold. Visible with the fold closed (it is outside the fold), visible on the sample audit on page load (the sample renders through `runSample` → `analyze`, line 5240), visible on a live audit with no click. Never inside the fold, never inside the $49 card (`#orderCard`), never behind the $49 unlock, never in the dashboard, never in the 7-day plan, never in a fix card, never in either report.
  - Ordering vs queue #2: #2's card lands after the fold's closing `</details>` (v74 line 1471), before "Check another website" (line 1473). This card lands before the fold opens (line 1459). Final order after both builds: example-grid → **idea card (#3)** → checksFold → **JSON-LD card (#2)** → check-another → $49 card. The two cards never touch and neither anchors on the other.
- **Edit B — the build + render (JS, inside `analyze()`).** Immediately AFTER the `$("suggestList").innerHTML=…` assignment (v74 lines 4705–4712), in the same function scope — `p`, `topic`, `loc`, `wc`, `isSample`, `wordSet` are all in scope there (lines 2995–2999, 3110, 3297). No new function, no new fetch, no change to the suggestList assignment itself.
  - OLD (verbatim, lines 4705–4712):
```
  $("suggestList").innerHTML=drafterThin
    ?'<p class="draft-thin">'+esc(thinMsg)+'</p>'
    :'<p class="draft-limits">Google shows about the first 60 characters of a title and about the first 155 of a description — aim for 50–60 for a title and 120–160 for a description.</p>'
    +suggestions.map(function(s,i){
      return '<div class="suggest-item"><div class="k">'+esc(s[0])+'</div><div class="v" id="sug'+i+'">'+esc(s[1])+'</div>'
        +(s[2]?'<p class="draft-verdict">'+esc(s[2])+'</p>':"")
        +'<button class="btn btn-ghost copy-btn" type="button" data-copy="sug'+i+'">Copy</button></div>';
    }).join("");
```
  - NEW: the OLD block unchanged, followed immediately (same indentation, same scope) by the idea builder + render below. The builder is written as plain statements in `analyze()`, reusing the functions named in §2 — no new helper file, no new top-level function unless the Builder finds the block unreadable inline (a small `buildArticleIdea(p,topic,loc,wc,wordSet)` function directly above `analyze()` is acceptable if it keeps the code clearer; it must take ONLY those arguments and must not fetch anything).
```
  /* ---- queue #3 "What to write next": one article idea from the page's
     own words (gap-map D1). Same only-page-words rule as the drafter:
     every word in the title must pass onlyPageWords against pageWordSet;
     the outline is whole page sentences, verbatim, ranked — never
     rewritten. No volumes anywhere: this page cannot count searches. */
  var ideaSents=pageSentences(p.content,p.h1s);
  var ideaQ=null;
  ["What","Where","How","When","Who","Which","Why"].forEach(function(q){
    if(!ideaQ&&wordSet[q.toLowerCase()])ideaQ=q;
  });
  var IDEA_BUYING={order:1,orders:1,book:1,booking:1,buy:1,call:1,visit:1};
  var ideaOccasion="";
  for(var oi=0;oi<ideaSents.length&&!ideaOccasion;oi++){
    var ow=words(ideaSents[oi]);
    if(!ow.some(function(w){return IDEA_BUYING[w]}))continue;
    var om=ideaSents[oi].match(/\bfor\s+([a-z][a-z']{2,})/i);
    if(om){var oc=om[1].toLowerCase();if(!STOP[oc]&&!IDEA_BUYING[oc])ideaOccasion=oc;}
  }
  var ideaLocSuffix=(loc&&!hasPhrase(topic,loc))?" in "+loc:"";
  var ideaTitle="";
  if(ideaQ&&topic!=="Your Service"){
    var ideaCands=[];
    if(ideaOccasion){
      ideaCands.push(ideaQ+" "+topic.toLowerCase()+" do we make for "+ideaOccasion+ideaLocSuffix+"?");
      ideaCands.push(ideaQ+" "+topic.toLowerCase()+" for "+ideaOccasion+ideaLocSuffix+"?");
    }
    ideaCands.push(ideaQ+" "+topic.toLowerCase()+ideaLocSuffix+"?");
    for(var ci=0;ci<ideaCands.length&&!ideaTitle;ci++){
      if(onlyPageWords(ideaCands[ci],wordSet))ideaTitle=ideaCands[ci];
    }
  }
  var ideaPoints=[];
  if(ideaTitle){
    var IDEA_RANKB={order:1,orders:1,book:1,booking:1,buy:1,call:1,visit:1,open:1,hours:1,price:1,prices:1,cost:1,choose:1};
    var ideaRankA={};words(topic).forEach(function(w){ideaRankA[w]=1});
    if(ideaOccasion)ideaRankA[ideaOccasion]=1;
    var ideaRanked=ideaSents.map(function(s,idx){
      var sw=words(s);
      var r=sw.some(function(w){return ideaRankA[w]})?1:(sw.some(function(w){return IDEA_RANKB[w]})?2:3);
      return {s:s,r:r,i:idx};
    }).sort(function(a,b){return a.r-b.r||a.i-b.i});
    if(p.h1s[0])ideaPoints.push(p.h1s[0]);
    var ideaPickedSig=ideaPoints.map(function(s){var o={};significant(s).forEach(function(w){o[w]=1});return o});
    for(var pi=0;pi<ideaRanked.length&&ideaPoints.length<5;pi++){
      var ps=ideaRanked[pi].s;
      if(ps===p.h1s[0])continue;
      var pss={};significant(ps).forEach(function(w){pss[w]=1});
      var overlap=0;
      ideaPickedSig.forEach(function(prev){Object.keys(pss).forEach(function(w){if(prev[w])overlap++})});
      if(overlap>=4)continue;
      ideaPoints.push(ps);ideaPickedSig.push(pss);
    }
    if(ideaPoints.length<4){ideaTitle="";ideaPoints=[];}
  }
  $("ideaBody").innerHTML=
    (wc<40)
    ?'<p class="draft-thin">'+esc("This page has only "+wc+" words on it, so there isn't enough here to build an article idea from — write what you sell first, then re-check.")+'</p>'
    :(!ideaTitle
      ?'<p class="draft-thin">'+esc("I couldn't shape a question from the words on this page yet — add one clear sentence saying what you sell, with your business name, and I'll build the idea for you.")+'</p>'
      :'<div class="suggest-item"><div class="k">One article idea</div><div class="v">'+esc(ideaTitle)+'</div></div>'
      +'<ol>'+ideaPoints.map(function(pt){return '<li>'+esc(pt)+'</li>'}).join("")+'</ol>'
      +'<p>People ask this when they are ready to buy.</p>');
```
  - Notes for the Builder: (a) the `$("ideaBody").innerHTML=…` assignment runs on EVERY `analyze()` call — sample, live, and re-audit — with an explicit branch for every state, so a thin audit after a rich one in the same page load replaces the idea with honest line A (no stale content; this is the Hour 41 `thinPageLine` edge — a missing else-hide — deliberately avoided here). (b) `STOP` (line 2486), `words` (2476), `significant` (2487), `hasPhrase` (2478), `pageSentences` (2833), `onlyPageWords` (2814) are all already in scope/defined above `analyze()` — reuse them, do not redefine them. (c) `ideaTitle` is set to `""` when the outline has fewer than 4 points, so the card shows honest line B, never a 2–3 point outline presented as the idea. (d) The title templates use `topic.toLowerCase()` (topic itself is title-cased by `detectTopic`, line 2785); the Q-word stays capitalised as the first word. (e) `ideaLocSuffix` is omitted when the topic already contains the city (`hasPhrase(topic,loc)`, same guard as `draftTitles` line ~2855) — never "Austin in Austin". (f) All card text goes through `esc()` (line 2475), exactly like the drafter render above it. (g) The outline `<ol>` and the why `<p>` carry no classes — the `.suggest` card's own padding/border (CSS lines 243, 642) and the `.suggest-item` title block carry the look; no new CSS. The honest lines reuse `.draft-thin` (CSS line 249), the drafter's own thin-line class.

(4) THE IDEA — how the title and outline are shaped (the rules Edit B implements):

- **Title.** Question-shaped, built only from the page's own words. (i) Q-word: the first of What, Where, How, When, Who, Which, Why that is present in `wordSet` (`pageWordSet(p)`, line 2813 — title, meta, H1s, content, schema name, city, og:site_name). (ii) Topic: `detectTopic(p,url)` (line 2998) — the same topic the drafter and Build 3 use; if it is the fallback `"Your Service"`, there is no topic to build from and the card shows honest line B. (iii) Occasion word: the first sentence (in `pageSentences` order) that contains a buying word {order, orders, book, booking, buy, call, visit} AND contains "for <word>" where <word> is ≥3 letters, not in `STOP`, not a buying word — that word is the occasion (e.g. "events" in "take orders for events, weddings…"). (iv) City: `loc=p.city` (line 2999 — from the schema `addressLocality`, or empty when the page states none); never invented, never guessed from the URL. (v) Templates in priority order, first one passing `onlyPageWords` wins: T1 `Q + topic-lower + " do we make for " + occasion + locSuffix + "?"` (occasion required); T2 `Q + topic-lower + " for " + occasion + locSuffix + "?"` (occasion required); T3 `Q + topic-lower + locSuffix + "?"`. Every word in the winning title passes `onlyPageWords` — including the Q-word, the verb phrase ("do we make"), the occasion, and the city. A title that needs a word the page lacks falls through to the next template; if none passes, honest line B. The title is ONE question, never a list of questions.
- **Outline.** 4–5 points, each one whole page sentence, verbatim, from `pageSentences(p.content,p.h1s)`. Point 1 is the H1 verbatim (`p.h1s[0]`) when the page has one. The rest are ranked: rank 1 = the sentence contains a word from the topic or the occasion word; rank 2 = it contains a buying word {order, orders, book, booking, buy, call, visit, open, hours, price, prices, cost, choose}; rank 3 = everything else; page order inside each rank. Walk the ranked list; skip the H1 text itself; skip a sentence sharing ≥4 `significant()` words with any already-picked point (near-duplicate guard); stop at 5 points total. Fewer than 4 points → no idea, honest line B. Ranking only chooses which sentences and in which order — it never rewrites a sentence, never joins two sentences, never invents a point.
- **Why line.** `People ask this when they are ready to buy.` — static copy, shown only with a real idea. Our own words, verified against the page's own signals (§2): the page takes orders / invites a call or visit (the buying sentences the ranker prefers), and the "Your first visitors" strip (v74 line 1397) already tells the owner to answer one real question where customers gather. It is not a page quote and it claims no volume, ranking, or traffic.
- **Deliberately ONE idea.** The card shows one title, one outline, one why line. The full five winnable phrases stay in Build 3 (dashboard) — this card is not a replacement, not a second list, not a teaser for the five. No "see all 5" link, no count of ideas, no "more ideas" button.
- **No volumes.** No number on the card is a search volume, demand figure, difficulty score, or traffic claim. The only number is {N} in honest line A — the page's own word count, labelled as words on the page.

(5) BEHAVIOUR: built from the link the owner already gave — no new input from the customer, no new fetch (the page, robots.txt and sitemap fetches are unchanged; this card reads `p`, already in memory). Sample and live audits both show the card; the sample shows the pinned idea in §2. A thin page (`wc<40`, the drafter's own threshold, line 3300) shows honest line A with the real word count — never an invented idea, never a title built from a guessed topic. A page with enough words but no buildable idea shows honest line B. The card re-renders on every audit (`$("ideaBody").innerHTML=…` runs inside `analyze()` on every run, sample or live, same as `$("suggestList")`) — including re-audits in the same page load, with no stale content. The card is NOT added to either report — the free report (`freeLines`) and the full report (`lines`, `fullReportText`) are untouched; the $49 file's contents do not change. No honesty-line count change: the card is not a check row, so "27 checks" (line 1322) stays 27 — there is no Edit C. No change to the score, the 53/14/18/15 shares, the fixes, the plan, the dashboard, or the Learn section.

(6) UNTOUCHED (all verified present verbatim at v74 — export line numbers):

- Score and sample: Sunrise Bakery 60/100, Grade C (`SAMPLE_URL` line 5225, `runSample` line 5240).
- "How your score is worked out" strip (Learn line 1779: "53 + 14 + 18 + 15 = 100. Every check inside an area is worth a few points. …") and its body copy. Weights 53/14/18/15 unchanged.
- Honesty lines (lines 1322–1324) byte-identical, including the Hour 41 thin-page line (`id="thinPageLine"`, line 1325, JS line 3229) — this card's honest line A is a second line in a different card, not an edit to any of them.
- 2 free fixes (+6/+8, 60 → about 74), all 7 fixes free and fully shown, the "Your 2 free fixes are free forever — no account, no card, and they never expire." line.
- $49 card and ALL its wording (lines 1475–1493, verified verbatim): heading "Get the full report — $49" (1476); "Fix-It Report (test price)"; "For one website — your top fixes, written so you can do them this week."; "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not."; "You get:" + four bullets ("All 7 fixes in one file, each with copy-paste fixes"; "Your Google preview — how your site looks in search"; "Your 7-day plan, one small task a day"; "Every check, pass or fail, in the same file"); "No signup. No email. No password. No payment now — this demo just unlocks your report."; button "Get the full report — $49"; "Test price. Demo only — no payment is taken."
- Re-check prompt and button (lines 1416–1420, verified verbatim): "Fixed something? Re-check your site to see your score move. …" + "Then tell the person who sent you this check your new score — it's the proof the fixes worked." + button "Re-check after fixing".
- Drafter byte-identical: `pageWordSet`, `onlyPageWords`, `draftTitles`, `draftDescriptions`, `pageSentences`, `thinMsg`, and the `$("suggestList")` render (lines 4705–4712) — Edit B adds code AFTER that render, it does not touch a line of it. The drafter's own thin behaviour is unchanged.
- Build 3 byte-identical: the five winnable phrases block (from line 4244) and its render in `renderDashboard()` (line 4504) — no edit anywhere in that region. The full five stay in Build 3; this card shows one idea and never mentions the five.
- 7-day plan, dashboard (`<div class="dashboard" id="dashboard">` line 1436), history storage key and guard logic, Build 2 AI block, all eight strips, unlock banner, one-link rule (exactly one `id="siteUrl"`, line 1241), Learn 21, Reviews form, "Good to know" accordion, "Your first visitors" strip (line 1397).
- Queue #2's card area: the fold close (line 1471), "Check another website" (line 1473) and everything after it are untouched by this spec — #2 applies before this build and owns that area.

(7) CHECKER TARGETS (apply hour): (a) card present on the sample audit AND on a live audit, visible with the Detailed checks fold CLOSED (no click), above the $49 card, below the Google preview cards; (b) sample idea byte-identical to the pinned sample in §2 — title, all five outline points, why line — and every word of the title traceable to the sample page per the word-trace in §2; (c) live idea from a real page's own words — UNDETERMINED in the sandbox (no live audit possible; see "Anchors that could not be verified"): the Checker states the real page URL used, or Ayoub checks it on his phone / a live-browser agent does; (d) exactly ONE idea, never a list — one title, one outline, one why line, no "more ideas", no count, no link to the five phrases; (e) no volumes anywhere on the card — no number presented as search volume, demand, difficulty or traffic (the only number is {N} in honest line A, labelled as words on the page); (f) no invented topic/place/word — every title word passes `onlyPageWords` against the audited page (Checker re-runs the gate by hand on the live page); (g) thin-page honest line: a `wc<40` page shows honest line A with the real word count and NO idea (Checker seeds a thin page or audits a near-empty real page); (h) a page with enough words but no buildable idea (no question word / guessed topic / <4 points) shows honest line B, never an invented title; (i) 390px: card wraps, 0px overflow, no clipped text; desktop 0px overflow; (j) no console errors; (k) card visible with the Detailed checks fold closed; (l) sample intact (60/100, Grade C, +6/+8); (m) weights 53/14/18/15 unchanged and the worked-out strip verbatim; (n) $49 card wording and position byte-identical (lines 1475–1493); (o) Build 3 byte-identical (five phrases in the dashboard, unchanged) and drafter byte-identical (2 titles + 2 descriptions, same copy buttons, same thin behaviour); (p) one-link rule intact (exactly one `id="siteUrl"`); (q) no new fetch (Microlink call count for a live audit unchanged), no new input, no email/account/signup wording anywhere on the card; (r) both reports byte-identical in content (card NOT added to either); (s) re-audit in the same page load replaces the card (thin after rich shows honest line A, no stale idea); (t) Builder first re-verifies the anchors against the live artifact — if queue #2 has landed or the neighbours have moved, re-ground first and report the correction, never a borrowed copy.

(8) EXPLICITLY NOT BUILT: no change to the $49 card, its wording, price or position; no new check row (the "27 checks" line is NOT touched — there is no Edit C) and no new fix card and no new points; no change to either report; no Copy button on the card (a later hour may add one using the existing delegated copy handler — this build does not); no second idea, no list of ideas, no "see all 5" link; no volumes, difficulty scores, or ranking promises of any kind; no reuse of the page's own JSON-LD telephone/openingHours/streetAddress; no new fetch, no new input, no email capture, no Search Console connection, no account of any kind; no change to the score, fixes, plan or dashboard; no new CSS (`.suggest`, `.suggest-item`, `.k`, `.v`, `.draft-thin` are all reused — see §3 Edit B note (g)); no applying the HELD Hour 29 sequencing line or the HELD Hour 30 "first check" sentence; no Hour 42 "Share my score" work (hourly team owns it); no queue #2/#4/#5 work (JSON-LD, llms.txt, 14-crawler check — separate specs, separate builds); no GitHub library code (compromise or any other — §GitHub check above: shape only, hand-rolled functions reused).

## Conflict check (this hour)

- HELD Hour 29 sequencing line: not applied — confirmed absent from v74 (0 hits), no line added above the $49 card, no edit to `#orderCard`.
- HELD Hour 30 "first check" sentence: not applied — confirmed absent from v74 (0 hits for "first check"), no sentence added anywhere.
- Queue #2 (JSON-LD): spec exists (`hidden_files/match-2-jsonld-spec.md`), not yet applied — no conflict. This card lands BEFORE the fold; #2 lands AFTER the fold close. Final order after both: idea card → fold → JSON-LD card. Neither spec anchors on the other's card.
- Hour 41 (thin-page honesty line, v74 live, Checker sign-off NOT yet posted): no overlap — the line lives in the score block (lines 1325, 3229); this card lands below the example-grid. This spec reuses the same `wc<40` threshold by design (one definition of thin), but touches none of its code. Apply only after Hour 41's Checker sign-off posts (artifact-lock rule).
- Hour 42 ("Share my score" button, starts 12:41): no overlap — it lives in the re-check prompt (`#btnRecheck` area, lines 1416–1420); this card is below the example-grid. Do not build it here.
- No article-idea card exists in v74 — 0 hits for `ideaCard` / `ideaBody` / "What to write next" in the export. This spec is not a duplicate.
- No "free" badge, heading, link or new copy added anywhere beyond the one card's own lines (§2) and no number changed anywhere.

## The pinned sample idea (verified by dry-run, not by hand)

The rules in §2/§3 were run in Node against SAMPLE_HTML (lines 5226–5239) with the v74 functions copied verbatim (`words`, `STOP`, `significant`, `pageSentences`, `detectTopic`, `pageWordSet`, `onlyPageWords`). The dry-run output IS the pinned sample — the Builder's code must produce exactly this on the sample, and the Checker verifies it byte-for-byte.

- **Topic:** `Birthday Cakes` (slug "birthday-cakes" → `detectTopic`, line 2998). **City:** `Austin` (schema `addressLocality`). **Word count:** 132 — not thin. **Q-word:** `What` (first of What/Where/How/When/Who/Which/Why in the word set; "where" and "buy" are NOT on the sample page — verified false in the dry run).
- **Occasion:** `events` — first buying sentence containing "for <word>": "We also take orders for events, weddings and office gatherings." ("orders" is a buying word; "events" is ≥3 letters, not in STOP, not a buying word.) Sentences before it with buying words ("Visit us today…", "We are open seven days a week…") contain no "for <word>", so they are skipped for the occasion.
- **Title (T1 passes `onlyPageWords`):** `What birthday cakes do we make for events in Austin?`
  - Word trace, every word from the sample page: what — meta "about what we do"; birthday — H1/title; cakes — H1/title; do — meta "what we do"; we — meta/content; make — meta "We make many products"; for — content; events — content "orders for events"; in — title "in Town"; Austin — schema city (`p.city`, in `pageWordSet`). No word invented, no place guessed.
- **Outline (5 points, whole sentences verbatim, ranked rank-1 topic/occasion first, then rank-2 buying, page order inside each rank):**
  1. `Birthday Cakes for Every Celebration` (H1 verbatim)
  2. `From daily bread to special celebration cakes, there is something for everyone.` (rank 1 — contains "cakes", a topic word)
  3. `We also take orders for events, weddings and office gatherings.` (rank 1 — contains "events", the occasion word)
  4. `Our team works hard to give you quality and friendly service every time you visit our shop.` (rank 2 — contains "visit", a buying word; shares only 1 significant word, "visit", with any picked point — under the ≥4 guard)
  5. `Visit us today to see what is fresh.` (rank 2 — contains "visit")
  - Rank-3 sentences ("We have been serving our community…", "We offer a wide range of items…", "Our bakers use traditional recipes…") are not needed — the card stops at 5. "We are open seven days a week, Monday to Sunday, 7am to 6pm, and our staff will be happy to help you choose." and "Call us to discuss your needs and we will do our best to help." are rank 2 but fall outside the 5 — the walk stops after point 5.
- **Why line:** `People ask this when they are ready to buy.`

## Anchors that moved or could not be verified

- MOVED (line numbers only, v73 → v74, Hour 41 thin-page line): the HTML paragraph (line 1325) and the JS line (line 3229) are two added lines, so everything below them shifted +2 — the fold/suggestBox area (`#checksFold` 1458 → 1459, fold close 1470 → 1471, check-another 1472 → 1473, `#orderCard` 1474 → 1475) and the suggestList render (4703–4712 → 4705–4712). All numbers in this spec are the v74 numbers verified by direct grep/sed against the export, not carried over from any earlier spec.
- NOT VERIFIED (standing limitation, same as Hours 26/28/39): no live audit of a real site was possible in the sandbox — external requests are blocked, no Microlink quota was spent, and the live idea (§6 target (c)) is UNDETERMINED until a real page is audited. The sample idea is fully verified by dry-run (above); the live behaviour is verified only by code reading. A real-site check by Ayoub on his phone, or a live-browser agent, is still needed. Suggested live page for the Checker: a real small-business page with a clear topic and city stated on the page (e.g. a bakery/café/plumber homepage) — the Checker records the URL used and the title + outline the card produced, and re-runs the `onlyPageWords` gate by hand on that page's words.
- NOT VERIFIED: no human-readable version label (e.g. v74) appears in the page text; the version is established from the export timestamp (2026-12-17 ~11:47/11:48) and the `thinPageLine` marker (lines 1325, 3229), which is the Hour 41 build.
- NOT EXHAUSTIVELY RE-READ: the tail of the Learn SEO articles (lessons 17–21) was not re-read line by line in this grounding; the proposed change was checked across the audit, fixes, $49 card, 7-day plan, dashboard and both reports.
- PRE-EXISTING DEFECT, out of scope: the desktop history-chart date label "17 Dec 2026" truncation (94px overflow) reported by earlier Checkers — this spec does not touch it.

## Files

- Spec: `hidden_files/match-3-article-idea-spec.md` (this file)
- Source: `hidden_files/competitor-match-gap-map.md` §1 row D1 + §3 item 3; `hidden_files/github-repos-top-solutions.md` §4 (read 11:50, after it landed mid-task)
- Grounding: live v74; export `~/workspace/your_files/seo-quick-check/seo-quick-check.html` (5,404 lines, exported 2026-12-17 ~11:47/11:48); dry-run script `/tmp/idea-dryrun2.js` (replicates v74 functions verbatim against SAMPLE_HTML — ephemeral, not a deliverable)
- Next: apply in the next free window AFTER queue #2 (JSON-LD) applies and AFTER Hour 41's Checker sign-off posts — one change, Checker sign-off (desktop + 390px mobile, 0px overflow, no console errors, sample intact, one-link rule intact, $49 card untouched) before the next queue item starts. No WhatsApp message for this spec — it is a build-queue item, not a block update.

## NOTE FOR THE APPLY BUILDER

Queue #2 (JSON-LD) applies before this build in the next free window — re-ground ALL anchors against the live version at apply time, including the #2 card's position and Hour 42's share button; if ANY anchor no longer matches verbatim, STOP and re-ground — never paste a stale OLD block. The line numbers in this spec are v74 numbers; the verbatim text is the anchor, the numbers are only a map. In particular: re-read lines ~1456–1459 (example-grid close → checksFold open) and lines ~4705–4712 (suggestList render) verbatim before pasting anything, confirm `btnShareScore` has not moved the re-check prompt neighbours (it sits above this card's area and should not touch it, but verify), and confirm the #2 card sits AFTER the fold close (line ~1471) — this card goes BEFORE the fold opens, so the two cards must end up on opposite sides of the fold with the fold between them. If Hour 42's button or #2's card has moved the example-grid or fold neighbours, re-ground and report the correction. Do NOT edit the artifact while an hourly build is in flight — check the board first.

---

## GitHub amendment — noun-phrase extraction (2026-12-17 ~11:55–12:10 Africa/Casablanca)

**Status:** SPEC AMENDMENT ONLY. NOT applied. Same lock as the base spec — applies in the next free window AFTER queue #2, after Hour 41's Checker sign-off, re-grounded against the live version at apply time. This section amends §(3) Edit B only. It does NOT change placement (Edit A), the one-idea rule, the no-volumes rule, the pinned outline, or any copy in §(2).

**Sources read for this amendment:** `hidden_files/github-repos-top-solutions.md` §4 + §10 + §11 (read in full); `hidden_files/github-repos-researcher-2.md` (read 2026-12-17 ~12:05, see "Second researcher" below); the installed compromise 14.21.0 package, probed directly in Node (see "What /one actually is" below).

### Second researcher (github-repos-researcher-2.md)

- Its #2 item (Yoast, GPL) and #5 item (ai.robots.txt, MIT) concern queue #2 and queue #5, not #3. Nothing in the second file touches the article-idea card — no new library, no new shape, no new rule for it. **It changes nothing in this amendment.** (The Yoast one-graph confirmation and the ai.robots.txt grounding are recorded in the #2 and #5 specs, not here.)

### CORRECTION — what compromise/one actually is (verified by direct probe, not by the README)

The task brief said "real noun-phrase extraction via compromise/one". That phrasing is wrong for the `/one` tier, and the amendment corrects it before the Builder writes code:

- **`/one` is a tokenizer only. It has NO `.nouns()`, NO `.places()`, NO `.people()`.** Verified by direct probe of the installed compromise 14.21.0 package: `typeof d.nouns`, `typeof d.places`, `typeof d.people` are all `undefined`. Those methods live in `compromise/three` — the full build (~250kb minified) — which stays forbidden. The GitHub file's §4 line "nouns + places out of the page's own text" describes the full build's promise, not `/one`'s.
- What `/one` DOES give us, verified by probe: `.terms()` (word tokens), `.match()`, and `.json()` (sentence objects with `.text`). It tokenizes the page's own text — words, sentences, punctuation — at ~1MB of text a second (the project's own figure).
- So "real noun-phrase extraction" via `/one` means, honestly: **real tokenization feeding the spec's existing hand-rolled noun selection** (significant words + topic/occasion rank). Noun selection stays hand-rolled; what changes is the tokenizer underneath three calls inside the idea builder. The Apply Builder must NOT go looking for `.nouns()` on `/one` — it does not exist.
- Two more probe findings that shape the code below:
  - `.terms().out('array')` returns surface forms **with punctuation attached** (`"events,"`, `"gatherings."`), and `.terms().json()` returns an empty `normal` field on `/one` (no normalisation in the tokenizer tier). So the per-term clean-up regex in `ideaWords` below is load-bearing, not cosmetic.
  - `/one`'s `.json()` sentence split does **NOT** cut the H1 out of the flattened body text — the first sentence comes back as the run-on `"Birthday Cakes for Every Celebration Welcome to Sunrise Bakery."` That is exactly the run-on the drafter's hand-rolled `pageSentences` (line 2833) exists to prevent. **`pageSentences` therefore stays hand-rolled** — the library is never used for sentence splitting.

### Library, tier, version, licence, attribution

- **Library:** spencermountain/compromise — https://github.com/spencermountain/compromise — MIT, 12,180 stars, last commit 2026-12-15 (per the GitHub research file, verified by direct repo open 2026-12-17 11:48).
- **Tier:** `compromise/one` (tokenizer only). **Version: 14.21.0** (published 2026-11-26; verified from the installed package's `package.json`: version `14.21.0`, license `MIT`).
- **Published files (verified from the installed 14.21.0 package):** `builds/one/compromise-one.mjs` — **92,858 bytes**, `builds/one/compromise-one.cjs` — 93,070 bytes. There is **no pre-built minified browser bundle for /one** in the package: the browser `<script src="https://unpkg.com/compromise">` path loads the FULL build (`builds/compromise.js`, 347,784 bytes unminified, ~250kb minified per the README). The /one tier ships as ESM/CJS modules only, ending in `export{M as default};`.
- **Attribution comment (verbatim, goes above the vendored block — see prescribed code):**
```
/* compromise/one 14.21.0 (tokenizer only) — MIT, © Spencer Kelly and
   contributors — https://github.com/spencermountain/compromise
   Vendored from the published npm package (builds/one/compromise-one.mjs).
   One line changed: the trailing `export{M as default};` is replaced with
   `window.nlpOne=M;` so the single-file page can use it without a module
   loader. Nothing else in the file is edited. */
```
- **Minified size of /one: NOT verified in this pass.** The published file is 92,858 bytes unminified; the Builder inlines it as-is (no hand-minifying library code) and records the actual inlined byte count in the comment. The Checker weighs that number (see Checker targets).

### How the library reaches the single-file page — VENDOR, not CDN

**Decision: vendor the /one file inline into the page.** The CDN alternative (a `<script src="https://unpkg.com/compromise@14.21.0/...">` tag) is rejected:

- Vendoring keeps the page working when the CDN is unreachable — the code is in the file. The page is a single self-contained file with zero external runtime dependencies today; a CDN tag would be the first render-time network dependency, and it would fail exactly where the tool is demoed offline or sandboxed.
- The bytes cost the same either way (vendored bytes vs downloaded bytes are the same code); the CDN buys nothing except a smaller file on disk, at the price of a failure mode (CDN down → the library path silently dead on first audit) with no benefit.
- **The card must still render with no library** — the fallback is unconditional (see `ideaWords` below): if `window.nlpOne` is absent for any reason, hand-rolled `words()` runs instead and the card is identical. The library is progressive enhancement, never a dependency the page cannot survive without.
- **Weight rule (per §11: "the Checker weighs the added kilobytes"):** the Builder records the inlined byte count in the attribution comment and reports it. The Checker weighs it against the value of one article idea. **If the Checker judges the weight too heavy, the build ships WITHOUT the vendored block** — hand-rolled only, card identical — and the spec records that. The library never blocks shipping.

### Where the library is used — three calls only, inside the idea builder

- New helper `ideaWords(text)`, used ONLY inside the idea builder for exactly three calls: the occasion-scan tokens (`ow`), the rank tokens (`sw`), and the topic words for rank-A (`words(topic)`). Everything else stays hand-rolled, for stated reasons:
  - `pageSentences` stays hand-rolled (probe finding above: `/one` does not cut the H1 out; the outline depends on the drafter's exact splits).
  - `significant()` stays hand-rolled (shared with the drafter; changing it would change drafter behaviour).
  - `pageWordSet` / `onlyPageWords` stay hand-rolled (the gate must use the same token function as the set it checks against, or a title could pass with a token the set lacks).
  - `detectTopic` unchanged. The title templates, the rank rules, the near-duplicate guard, and the honest lines are all unchanged.
- `ideaWords` guards three ways: (1) `typeof window.nlpOne==="function"` — library absent → hand-rolled; (2) `try/catch` around the library call — library throws on some input → hand-rolled (the library must never break the card); (3) per-term clean-up with the same `[a-z0-9']+` character class `words()` uses, because `/one` terms carry trailing punctuation.

### Prescribed code

**Edit B-addition 1 — the vendored block (new `<script>` block, immediately BEFORE the main script).** The Builder takes `builds/one/compromise-one.mjs` from compromise@14.21.0, replaces ONLY its final line `export{M as default};` with `window.nlpOne=M;`, and inlines the file byte-for-byte otherwise, under the attribution comment above (with the actual inlined byte count filled in). No other edit to the library file, no minifying by hand. Placement: its own `<script>` block before the main script, so `window.nlpOne` exists when `analyze()` runs. No `<script src>` tag is added anywhere — no new network fetch at audit time.

**Edit B-addition 2 — the helper + three call-site swaps (verbatim OLD/NEW against the base spec's Edit B code).**

OLD (verbatim, from the base spec's Edit B block — the three lines the library touches):

```
  /* ---- queue #3 "What to write next": one article idea from the page's
     own words (gap-map D1). Same only-page-words rule as the drafter:
     every word in the title must pass onlyPageWords against pageWordSet;
     the outline is whole page sentences, verbatim, ranked — never
     rewritten. No volumes anywhere: this page cannot count searches. */
  var ideaSents=pageSentences(p.content,p.h1s);
```

```
    var ow=words(ideaSents[oi]);
```

```
    var ideaRankA={};words(topic).forEach(function(w){ideaRankA[w]=1});
```

```
      var sw=words(s);
```

NEW (the OLD block with the helper inserted after the header comment and the three calls swapped — every other line of Edit B byte-identical):

```
  /* ---- queue #3 "What to write next": one article idea from the page's
     own words (gap-map D1). Same only-page-words rule as the drafter:
     every word in the title must pass onlyPageWords against pageWordSet;
     the outline is whole page sentences, verbatim, ranked — never
     rewritten. No volumes anywhere: this page cannot count searches.
     GitHub amendment (2026-12-17): compromise/one tokenizer, vendored
     (MIT — see the <script> block above the main script). Used ONLY
     inside this idea builder, ONLY for word tokens. If the library is
     absent for any reason, hand-rolled words() runs instead and the card
     is identical. /one tokenizes — it has no .nouns()/.places() (those
     are the full build, not used); noun selection stays hand-rolled. */
  function ideaWords(t){
    if(typeof window!=="undefined"&&typeof window.nlpOne==="function"){
      try{
        var out=[];
        window.nlpOne(String(t||"")).terms().out('array').forEach(function(term){
          (String(term).toLowerCase().match(/[a-z0-9']+/g)||[]).forEach(function(w){out.push(w)});
        });
        return out;
      }catch(e){/* library failed on this input — fall through to hand-rolled */}
    }
    return words(t);
  }
  var ideaSents=pageSentences(p.content,p.h1s);
```

```
    var ow=ideaWords(ideaSents[oi]);
```

```
    var ideaRankA={};ideaWords(topic).forEach(function(w){ideaRankA[w]=1});
```

```
      var sw=ideaWords(s);
```

Notes for the Builder: (a) `ideaWords` is defined inside `analyze()`, directly above the idea builder, so it shares scope and is never called anywhere else — do not hoist it to a top-level helper and do not use it in the drafter, Build 3, or any other card. (b) The `try/catch` is deliberate: a library failure on one input falls back to `words()` for that input, never a blank card. (c) In Node, `require('compromise/one')` returns a namespace object — use `.default` (dry-run note only, not page code). (d) Never add `.nouns()`, `.places()`, `.people()`, `compromise/three`, `compromise.min.js`, or any unpkg `<script src>` — all are forbidden in this build (see Checker targets).

### Dry-run result — the pinned sample title is UNCHANGED

The builder was run twice in Node against SAMPLE_HTML (v74 functions copied verbatim, per the base spec's dry-run method): once with hand-rolled `words()`, once with compromise/one 14.21.0 tokens via `ideaWords` (dry-run script `/tmp/idea-dryrun3.js`, ephemeral, not a deliverable). **Result: IDENTICAL.**

- Hand-rolled: Q-word `What`, occasion `events`, title `What birthday cakes do we make for events in Austin?`, outline the same 5 points as the pinned sample.
- Library: Q-word `What`, occasion `events`, title `What birthday cakes do we make for events in Austin?`, outline the same 5 points.
- Token lists over the whole sample content: 132 vs 132, **zero diffs**.
- The pinned sample title and outline in the base spec stand unchanged — the library path produces byte-identical output on the sample. **If the library ever changes the pinned sample title on a future check, the pinned title stays the target and the library path is at fault, not the pin.**
- Also verified in the dry run: `/one`'s `.json()` sentence split returns the H1 run-on as its first sentence — the reason `pageSentences` stays hand-rolled (recorded above).

### Updated Checker targets (in addition to base §(7), letters continue)

- (u) With the library loaded, the sample idea is byte-identical to the pinned sample in the base spec — title, all five outline points, why line. (Dry-run already proves this; the Checker re-verifies on the built page.)
- (v) With the library block removed/disabled (Checker deletes or comments out the vendored `<script>` block in a test copy), the card renders identically via fallback — same title, same outline, no console errors. The card must never depend on the library.
- (w) The Checker records the vendored byte count from the attribution comment and weighs it against the value of one article idea. If too heavy, the build ships WITHOUT the vendored block (hand-rolled only, card identical) and the Checker records that decision with the byte count.
- (x) No full-build code anywhere: grep for `compromise.min.js`, `unpkg`, `compromise/three`, `.nouns(`, `.places(`, `.people(` returns 0 hits. No `<script src>` added; no new network fetch at audit time.
- (y) The attribution comment is present above the vendored block with tier (`compromise/one`), version (`14.21.0`), licence (`MIT`), repo link, and the inlined byte count. The vendored file differs from the published `builds/one/compromise-one.mjs` by exactly one line (the `export` → `window.nlpOne` swap) — the Checker diffs them.
- (z) All base targets (a)–(t) still apply unchanged — in particular the pinned sample, the one-idea rule, the no-volumes rule, the $49 card, and the one-link rule.

### Anchors re-verified for this amendment (v74 export, `~/workspace/your_files/seo-quick-check/seo-quick-check.html`, 5,404 lines)

- Edit B anchor (suggestList render): lines 4705–4712, text identical to the base spec's OLD block. Edit A neighbours at v74: example-grid close line 1456, `<details class="fold-block" id="checksFold">` line 1459. The Apply Builder still re-grounds at apply time per the base NOTE FOR THE APPLY BUILDER.
- Nothing in this amendment changes §(2) copy, §(3) Edit A, §(4) the idea rules, §(5) behaviour, §(6) untouched, or §(8) not-built (no Copy button, no second idea, no volumes, no GitHub library code beyond the vendored /one tokenizer as specified here).
