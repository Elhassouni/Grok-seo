# Build Spec — Customer-Relevance Cleanup + Sample Removal (SEO Quick Check)

**For:** the Builder. **File:** `~/workspace/ts-spaces/seo-quick-check/index.html`
(mirror, 5,892 lines, 480,337 bytes, SHA-256 `413483bf…` — re-verify with `sha256sum`
before editing; if the hash differs, STOP and re-ground).
**Source:** `cleanup-audit-2026-12-18.md` (same folder). **Mode:** read-only audit is done;
this spec is the only authority for edits. Every edit below is anchored to the pre-edit
file. **Apply in file order, top to bottom, re-grounding each anchor by grep before
editing** — earlier edits shift later line numbers. If any OLD block does not match
verbatim, STOP on that edit, leave it out, and report it — do not guess the text.
**Do not touch anything listed in §6 of the audit report** ($49 card wording/position,
weights 53/14/18/15, score formula, one-link rule, geo card, JSON-LD card, dashboard,
drafter, robots tester, honesty lines, Learn lessons except the edits below).

**JS-string note:** inside single-quoted JS strings an apostrophe appears in the file as
`\'` (backslash + quote). The OLD blocks below show it as `'` for readability where noted;
re-ground by grepping the distinctive substring (given per edit).

---

## A. Head + nav

### A1 — Meta description, line 9
OLD:
`<meta name="description" content="Free SEO audit in plain English. Paste your website link — that's all — and get a score, your 2 free fixes, and a 7-day plan.">`
NEW:
`<meta name="description" content="Free SEO audit in plain English. Paste your website link — that's all — and get a score, your 7 fixes, and a 7-day plan.">`

### A2 — Remove the Legend (Imran roadmap) link, line 1286
OLD:
`    <a class="link" href="https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo">Legend</a>`
NEW: *(delete the whole line)*

---

## B. Hero — remove the teaser, add the credibility section

### B1 — Delete the hero teaser block, lines 1328–1335
OLD:
```
    <div class="example-teaser">
      <div class="teaser-score" aria-hidden="true"><b>60</b><span>/100</span></div>
      <div class="teaser-text">
        <p class="example-tag">Example: a bakery's result, 60/100</p>
        <p>Sunrise Bakery is a sample site, not yours. Its score, all 7 fixes and 7-day plan are shown below, so you can see exactly what one link gets you.</p>
      </div>
      <button type="button" class="btn btn-ghost btn-small" id="btnSample">See the example ↓</button>
    </div>
```
NEW: *(delete the whole block)*
Also delete the now-dead CSS: the `.example-teaser` / `.teaser-score` rules at lines 878–889
(comment `/* hero teaser: a bakery's result, clearly labelled as an example */`) and the
mobile rules at lines 1026–1029. Optional if the Builder prefers to leave dead CSS — but
delete is preferred; the rules serve nothing after this edit.

### B2 — Insert the new "What the check looks at" section
**Anchor:** between `</header>` (hero close) and `<!-- AUDIT RESULTS -->`. Insert this exact
block (static HTML only — no JS, no new classes beyond ones already on the page; the
`<ul>` lists use plain list styling, the limits box reuses the existing `.cannot` class):

```html
  <!-- WHAT THE CHECK LOOKS AT — static credibility: the full check list, the score
       formula, the 7 fixes, the readiness formula, the limits. No example audit,
       no made-up business, no invented numbers. -->
  <section id="checks" aria-labelledby="checks-h" style="padding-top:10px">
    <div class="sec-head">
      <h2 id="checks-h">What the check looks at</h2>
      <p>Everything below is what your audit actually runs — no hidden steps, no made-up numbers. Your audit runs the checks that apply to your page; a local business page usually gets 26. The exact number is printed under your score on every audit.</p>
    </div>
    <div class="cat-scores" style="margin-top:0">
      <h3>What Google reads on your page — 53 of 100 points</h3>
      <ul>
        <li>Nothing tells Google to hide this page</li>
        <li>AI assistants can read this page (0 points — it never moves the score)</li>
        <li>Your sitemap, the map Google reads (0 points)</li>
        <li>Your page address says what the page is about</li>
        <li>Your title, the right length (50–60 characters)</li>
        <li>Your title says what the page is about</li>
        <li>Your description, the right length (120–160 characters)</li>
        <li>Your description says what the page is about</li>
        <li>Your main heading says what the page is about</li>
        <li>Subheadings break the page into sections</li>
        <li>Enough words on the page (300 minimum, 600 stronger — our guide, not a Google rule)</li>
        <li>Your page text covers the topic</li>
        <li>The topic appears in the opening lines</li>
      </ul>
    </div>
    <div class="cat-scores">
      <h3>How quick and easy your site is to use — 14 of 100 points</h3>
      <ul>
        <li>Your web address is secure (https)</li>
        <li>Your page fits phone screens</li>
        <li>Easy to read (short sentences)</li>
        <li>Your images described in words</li>
        <li>No underscores gluing words together in the address (only checked when present)</li>
        <li>No very long page address (only when over 75 characters)</li>
      </ul>
    </div>
    <div class="cat-scores">
      <h3>What your pages say about your business — 18 of 100 points</h3>
      <ul>
        <li>Enough words on the page — see the note below</li>
        <li>A clear next step for visitors</li>
        <li>Your city mentioned on the page (local pages)</li>
        <li>Phone number or opening hours found (local pages)</li>
        <li>Your Google Business Profile — a reminder to claim it (local pages; this audit cannot see your profile)</li>
      </ul>
    </div>
    <div class="cat-scores">
      <h3>Links and trust — 15 of 100 points</h3>
      <ul>
        <li>Google knows which version of this page is the main one</li>
        <li>How your page looks when someone shares it</li>
        <li>Your business details labelled for Google</li>
        <li>Trust signals present (reviews, experience)</li>
        <li>Links to your other pages</li>
      </ul>
    </div>
    <p style="color:var(--muted);margin-top:14px">53 + 14 + 18 + 15 = 100. Every check inside an area is worth a few points. Fix something, and the points come back.</p>
    <p style="color:var(--muted);margin-top:8px">Up to 7 fixes, ranked by impact — each one shows the points it wins back, the exact steps, and the words to copy-paste. All 7 are free.</p>
    <p style="color:var(--muted);margin-top:8px">A second number, "How citable is this page to AI?", is worked out as: Words AI can quote 30 + The door is open 25 + Headings say the topic 15 + Business details labelled 15 + Title &amp; description 15 = 100. It never changes your 0–100 SEO score.</p>
    <p style="color:var(--muted);margin-top:8px">The word-count check is grouped by its result: under 300 words it sits in "What Google reads", at 300 words or more in "What your pages say about your business". The score is the same either way; only the area bars move.</p>
    <div class="cannot"><b>What this check can't see</b><span>Your rankings, traffic or backlinks. Real-visitor speed. Whether Google has indexed this page. Whether an AI assistant actually names you — the readiness score says whether it can read and quote this page, not whether it will.</span></div>
    <p id="realExampleLine" style="color:var(--muted);margin-top:16px">No example audit on this page yet — the first real one will appear here once it has been run on a real site.</p>
    <button type="button" class="btn btn-ghost" id="btnRealExample" hidden>See a real audit</button>
  </section>
```

---

## C. Results-area static text

### C1 — Honesty-line fallback "27 checks" → "26 checks", line 1391
OLD:
`        <p class="score-honesty-line" id="honestyLine">This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to.</p>`
NEW: same line with `26 checks` in place of `27 checks`.

### C2 — Good-to-know "two fixes", line 1462
OLD:
`                <li>Do the two fixes above first. Everything else is for later, not for today.</li>`
NEW:
`                <li>Do the first fix above, then work down the list. Everything else is for later, not for today.</li>`

### C3 — Fixes heading + sub, lines 1502–1503
OLD:
```
        <h3 id="freeFixesHeading">Your 2 free fixes</h3>
        <p style="margin:-6px 0 14px">Your 2 free fixes are free forever — no account, no card, and they never expire.</p>
```
NEW:
```
        <h3 id="freeFixesHeading">Your 7 fixes</h3>
        <p style="margin:-6px 0 14px">All 7 are free forever — no account, no card, and they never expire.</p>
```

### C4 — Delete the locked-fixes block, lines 1525–1530
OLD:
```
      <div class="locked-sec" id="lockedSec">
        <h3 id="lockedHeading">Your 7 fixes</h3>
        <p class="locked-count" id="lockedCount">Fix 3 to 7 of the top 7</p>
        <p class="locked-count" id="coverageLine" hidden></p>
        <div class="fix-list" id="lockedList"></div>
      </div>
```
NEW: *(delete the whole block)* — see F9/F10 for the JS side. (The blank line after it stays.)

### C5 — Closing CTA, line 1836
OLD:
`    <p>One link, one score, 2 free fixes, 7 days.</p>`
NEW:
`    <p>One link, one score, 7 free fixes, 7 days.</p>`

---

## D. Learn lessons

### D1 — Lesson 2, "sample audit scores 60", line 1886
OLD:
`<p>The sample audit on the tool scores 60 out of 100, Grade C — a perfectly normal starting point for a real small-business site. The foundations are there and a handful of clear fixes are waiting. It does not mean the site is broken.</p>`
NEW:
`<p>A score of 60 out of 100, Grade C, is a perfectly normal starting point for a real small-business site. The foundations are there and a handful of clear fixes are waiting. It does not mean the site is broken.</p>`

### D2 — Lesson 2, area name mismatch, line 1892
OLD:
`<li><strong>The words on your page — 18 points.</strong> Does the page actually say what people search for, in words they would use?</li>`
NEW:
`<li><strong>What your pages say about your business — 18 points.</strong> Does the page actually say what people search for, in words they would use?</li>`

### D3 — Lesson 2, "+6/+8, 60→74", line 1897
OLD:
`<p>The tool already does this thinking for you. Each fix shows the points it wins back. The two free fixes in the sample are worth +6 and +8 points: about +14 together, taking the sample from 60 to about 74. That is the fastest way up.</p>`
NEW:
`<p>The tool already does this thinking for you. Each fix shows the points it wins back. Do the first fix first — it wins back the most points — then work down the list. That is the fastest way up.</p>`

### D4 — Lesson 2, "your two free fixes", line 1908
OLD:
`<p>Paste your link into SEO Quick Check and get your score out of 100 — with the four areas, the points each fix wins back, and your two free fixes shown in full. Free forever, no account, no email, no card.</p>`
NEW:
`<p>Paste your link into SEO Quick Check and get your score out of 100 — with the four areas, the points each fix wins back, and all 7 fixes shown in full. Free forever, no account, no email, no card.</p>`

### D5 — Lesson 3, Sunrise title example, line 1934
OLD:
`<p><strong>Rewrite the title and description of your homepage.</strong> Make the title say what you do and where, in under 60 characters — for example, &quot;Sunrise Bakery — fresh bread in Austin&quot;. Make the description one or two honest sentences about what a visitor gets. Then search for your business name in a few days and see what Google shows.</p>`
NEW:
`<p><strong>Rewrite the title and description of your homepage.</strong> Make the title say what you do and where, in under 60 characters — for example, &quot;Fresh bread baked daily in Austin | Your Bakery&quot;. Make the description one or two honest sentences about what a visitor gets. Then search for your business name in a few days and see what Google shows.</p>`

### D6 — Lesson 14, `site:sunrisebakery.example`, line 2264
OLD:
`<p>Open Google and type <code>site:</code> followed by your website address, with no space — for example, <code>site:sunrisebakery.example</code> (use your real domain). This shows only the pages Google already has from your site.</p>`
NEW:
`<p>Open Google and type <code>site:</code> followed by your website address, with no space — for example, <code>site:yourwebsite.com</code> (use your real domain). This shows only the pages Google already has from your site.</p>`

### D7 — Lesson 17, "take the two free fixes", line 2386
OLD:
`<p><strong>Run the free audit first, and take the two free fixes.</strong> Before you pay anyone, know what is wrong with your site: paste your link into SEO Quick Check, read your score and your two free fixes, and fix them. Then, if you still want help, you know what you need.</p>`
NEW:
`<p><strong>Run the free audit first, and take all 7 free fixes.</strong> Before you pay anyone, know what is wrong with your site: paste your link into SEO Quick Check, read your score and your 7 fixes, and fix them. Then, if you still want help, you know what you need.</p>`

### D8 — Lesson 18, "Hour 20 research" clause, line 2420
OLD (tail of the further-reading paragraph):
`The unclaimed-listing figure comes from 2026 US samples (InQik; LeadMerlin) reported in our Hour 20 research.`
NEW: *(delete that sentence; the paragraph ends after the third link's `</a>.`)*
Note: the "one in seven listings unclaimed" claim in line 2403 is BORDERLINE (audit B2) —
it is NOT changed here. If the Builder verifies InQik/LeadMerlin, keep it; otherwise
replace line 2403's `in recent US samples, around one in seven listings on Maps was still unclaimed`
with `around one in five listings is missing something basic`.

### D9 — Lesson 19, Sunrise homepage title, line 2437
OLD:
`<p>If your website never mentions your town, Google cannot show you for searches there. Most new business sites make this mistake: beautiful pages that could belong anywhere on earth. Put your town and trade where Google reads first: your homepage title (&quot;Sunrise Bakery — artisan bakery in Austin&quot;), your headings, and your first paragraph. Put your address and phone number on every page, usually in the footer. If you serve several towns, give each important service its own page, in your customers' words: &quot;emergency plumber in Austin&quot; is a page; one line under &quot;our services&quot; is not.</p>`
NEW: same paragraph with `(&quot;Artisan bakery in Austin — Your Bakery&quot;)` in place of
`(&quot;Sunrise Bakery — artisan bakery in Austin&quot;)`.

### D10 — Lesson 21, Sunrise title example, line 2501
OLD:
`<p><strong>Fix it (2 minutes per page):</strong> give each page its own title: what it offers, then business name and town. &quot;Gluten-free birthday cakes — Sunrise Bakery, Austin&quot; beats &quot;Home&quot;.</p>`
NEW:
`<p><strong>Fix it (2 minutes per page):</strong> give each page its own title: what it offers, then business name and town. &quot;Gluten-free birthday cakes — Your Bakery, Austin&quot; beats &quot;Home&quot;.</p>`

### D11 — Lesson 27, `site:sunrisebakery.example`, line 2687
OLD:
`<p>Three searches, in order. First, <code>site:</code> followed by your website address, no space — <code>site:sunrisebakery.example</code>. If your pages appear, Google has indexed them. If nothing appears, stop here: your problem is indexing, and articles 14, 25 and 26 cover it.</p>`
NEW:
`<p>Three searches, in order. First, <code>site:</code> followed by your website address, no space — <code>site:yourwebsite.com</code>. If your pages appear, Google has indexed them. If nothing appears, stop here: your problem is indexing, and articles 14, 25 and 26 cover it.</p>`

---

## E. How it works

### E1 — Step 4 chat bubble, line 1673
OLD:
`            <div class="bubble me">Use this instead: <b>Sunrise Bakery | Fresh Bread, Cakes &amp; Pastries in Austin</b></div>`
NEW:
`            <div class="bubble me">Use this instead: <b>Fresh bread, cakes &amp; pastries in Austin | Your Bakery</b></div>`

---

## F. JavaScript

### F1 — Score note, line 2761 (score 60–79 band)
OLD:
`    ?"A good start — <span class=\"u\">every site begins unseen,</span> and two fixes get Google to notice you."`
NEW:
`    ?"A good start — <span class=\"u\">every site begins unseen,</span> and the fixes below are the way up."`

### F2 — Score-after line, line 2771
OLD:
`    el.innerHTML="<b>"+base+" → about "+Math.min(100,base+freePts)+"</b> once your free fixes are done.";`
NEW:
`    el.innerHTML="<b>"+base+" → about "+Math.min(100,base+freePts)+"</b> once your fixes are done.";`

### F3 — Verdict copy, line 3544 (score 40–59)
OLD (tail of the `vx` string):
`Start with the 2 free fixes below.`
NEW:
`Start with the fixes below.`
(Full line, re-ground by grep for `Start with the 2 free fixes below` — replace only that
phrase; the rest of the line is untouched.)

### F4 — Honesty text, line 3558 (score <40)
OLD (part of the `honestyText` string):
`start with the 2 free fixes below, work through the rest over the week,`
NEW:
`start with fix 1 below, work through the rest over the week,`
(Re-ground by grep for `start with the 2 free fixes below`; replace only that phrase.)

### F5 — Verdict sentence, lines 3596–3599
OLD:
```
    ?"OK, but Google is missing you. Fix the 2 things below first."
    :score>=40
    ?"Your site is hard for Google to read. Fix the 2 things below first."
    :"Google is struggling to understand your site at all. Fix the 2 things below first.";
```
NEW:
```
    ?"OK, but Google is missing you. Start with fix 1 below."
    :score>=40
    ?"Your site is hard for Google to read. Start with fix 1 below."
    :"Google is struggling to understand your site at all. Start with fix 1 below.";
```

### F6 — Remove the "Sample audit" badge branch, lines 3570–3572
OLD:
```
  }else if(isSample){
    $("auditFor").innerHTML='<span class="audit-live-badge"><span class="dot"></span>Sample audit</span><span class="audit-live-url">'+esc(label||"")+'</span>';
  }else{
```
NEW:
```
  }else{
```

### F7 — Suggested title sample branch, line 3670
OLD:
`    if(isSample)return "Sunrise Bakery | Fresh Bread, Cakes & Pastries in Austin";`
NEW: *(delete the line)*

### F8 — Suggested heading sample branch, line 3681
OLD:
`  var sugH1=isSample?sugTitle:topic+(loc&&isLocal&&!hasPhrase(kw,loc)?" in "+loc:"");`
NEW:
`  var sugH1=topic+(loc&&isLocal&&!hasPhrase(kw,loc)?" in "+loc:"");`

### F9 — Kill the 2/5 split, line 3893
OLD:
`  var freeIssues=issues.slice(0,2),lockedIssues=issues.slice(2);`
NEW:
`  var freeIssues=issues,lockedIssues=[];`
(Then `freePts` in `renderFree` is the points of **all** fixes — no further change needed
there. The free report already lists all 7 fixes; the $49 report lists all issues; both
are unchanged by this edit.)

### F10 — `renderFree()`: heading + points line, lines 4124–4138
OLD:
```
  function renderFree(){
    /* Hour 23: fix-first card above the 2 free fixes, outside the
       2-free / 5-locked split; empty unless an AI search crawler is
       blocked in this page's own robots.txt. */
    $("aiFixFirst").innerHTML=aiSearchBlocked(aiRobots)?aiFixFirstHtml(aiRobots):"";
    $("freeFixesHeading").textContent=freeIssues.length===1?"Your 1 free fix":"Your "+freeIssues.length+" free fixes";
    var freePts=freeIssues.reduce(function(sum,c){return sum+(c.points||0)},0);
    freePtsTotal=freePts;
    $("freePointsSummary").textContent=freeIssues.length&&freePts
      ?"Together, your "+freeIssues.length+" free fix"+(freeIssues.length===1?" is":"es are")+" worth about +"+freePts+" points — done fully, "+(freeIssues.length===1?"it would":"they would")+" take your score from "+score+" to about "+Math.min(100,score+freePts)+"."
      :"";
```
NEW:
```
  function renderFree(){
    /* Hour 23: fix-first card above the fixes; empty unless an AI search
       crawler is blocked in this page's own robots.txt. */
    $("aiFixFirst").innerHTML=aiSearchBlocked(aiRobots)?aiFixFirstHtml(aiRobots):"";
    $("freeFixesHeading").textContent=freeIssues.length===1?"Your 1 fix":"Your "+freeIssues.length+" fixes";
    var freePts=freeIssues.reduce(function(sum,c){return sum+(c.points||0)},0);
    freePtsTotal=freePts;
    $("freePointsSummary").textContent=freeIssues.length&&freePts
      ?"Together, your "+freeIssues.length+" fix"+(freeIssues.length===1?" is":"es are")+" worth about +"+freePts+" points — done fully, "+(freeIssues.length===1?"it would":"they would")+" take your score from "+score+" to about "+Math.min(100,score+freePts)+"."
      :"";
```
(The rest of `renderFree` — the `fixList` render, `setScoreAfter`, `watchFixCards()` — is
unchanged. The comment fix above also closes audit R22's first comment item.)

### F11 — Delete `renderLocked()` + its call + simplify the reveal selector
OLD (lines 4139–4151, whole function):
```
  function renderLocked(){
    if(!lockedIssues.length){$("lockedSec").style.display="none";return}
    $("lockedSec").style.display="";
    $("lockedHeading").textContent="Your 7 fixes";
    $("lockedCount").textContent="Fix "+(freeIssues.length+1)+" to "+issues.length+" of the top "+(allIssues.length>7?7:issues.length);
    var covered=issues.reduce(function(sum,c){return sum+(c.points||0)},0);
    var lost=100-score;
    var cov=$("coverageLine");
    if((lost-covered)>=1&&allIssues.slice(7).some(function(t){return (t.points||0)>0})){cov.textContent="Doing all 7 fixes wins back about "+covered+" of the "+lost+" points this page lost — the rest is in the detailed checks below.";cov.hidden=false;}else{cov.textContent="";cov.hidden=true;}
    $("lockedList").className="fix-list";
    $("lockedList").innerHTML=lockedIssues.map(function(c,i){return fixCardHtml(c,i+2)}).join("");
    watchFixCards();
  }
```
NEW: *(delete the whole function)*
OLD (line 4999):
`  renderFree();renderLocked();`
NEW:
`  renderFree();`
OLD (line 5767):
`  var cards=document.querySelectorAll("#fixList .fix-card, #lockedList .fix-card");`
NEW:
`  var cards=document.querySelectorAll("#fixList .fix-card");`

### F12 — Remove the sample guard in `nextCheckLineFor`, line 4202
OLD:
`    if(historyKeyFor(url)===historyKeyFor(SAMPLE_URL))return "";`
NEW: *(delete the line)*

### F13 — Robots tester sample wording, line 4455
OLD (re-ground by grep for `this is the sample, or a pasted page` — apostrophes are
backslash-escaped in the file):
`      return head+'<p>This audit didn\'t read a live robots.txt file, so there\'s nothing to test here — this is the sample, or a pasted page. Run the check on your live website link and this tester will read your real file, line by line.</p></div>';`
NEW: same line with `this is a pasted page.` in place of `this is the sample, or a pasted page.`

### F14 — "Not measured" box: show on every audit, lines 5077–5080
OLD (re-ground by grep for `This score is a practice run`):
```
  var notMeasuredHtml=isSample
    ?'<div class="not-measured"><b>Real-visitor speed — not measured</b><p>Your site has no real visitors yet, so there\'s no real speed to measure. This score is a practice run — check your real speed free in PageSpeed Insights once visitors start arriving.</p></div>'
    :"";
```
NEW:
```
  var notMeasuredHtml='<div class="not-measured"><b>Real-visitor speed — not measured</b><p>Your site has no real visitors yet, so there\'s no real speed to measure. Check your real speed free in PageSpeed Insights once visitors start arriving.</p></div>';
```

### F15 — Report files: drop the sample lines, simplify the positions
OLD (line 5190):
`  var ncLine=isSample?"":nextCheckLineFor(url);`
NEW:
`  var ncLine=nextCheckLineFor(url);`
OLD (line 5192): *(delete the line)*
`  if(isSample)lines.splice(2,0,"Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like.");`
OLD (line 5193):
`  if(ncLine)lines.splice(isSample?5:4,0,ncLine);`
NEW:
`  if(ncLine)lines.splice(4,0,ncLine);`
OLD (line 5201):
`      Array.prototype.splice.apply(lines,[isSample?5:4,0].concat(histLines));`
NEW:
`      Array.prototype.splice.apply(lines,[4,0].concat(histLines));`
OLD (line 5227): *(delete the line)*
`  if(isSample)freeLines.splice(4,0,"Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like.");`
OLD (line 5228):
`  if(ncLine)freeLines.splice(isSample?7:6,0,ncLine);`
NEW:
`  if(ncLine)freeLines.splice(6,0,ncLine);`

### F16 — Delete the sample data block, lines 5686–5705
OLD: the whole block from `/* ---------- sample audit (no link needed) ---------- */`
through the `$("btnSample").addEventListener("click",function(){runSample(true)});` line
(`SAMPLE_URL`, the 13-line `SAMPLE_HTML` string, `runSample()`, the listener).
NEW: *(delete the whole block)* — in its place, put the real-example constant from G1.

### F17 — Delete the load-time auto-run, lines 5887–5888
OLD:
```
/* show the sample audit straight away so the result is visible */
runSample(false);
```
NEW: *(delete both lines)* — nothing runs on load after this edit; the results section stays
hidden until the customer pastes a real link. Confirm: no `analyze()` call remains at load.

### F18 — Error copy: drop the "See the example" tail, line 5682
OLD (tail of the `showError(...)` string; re-ground by grep for `Or tap 'See the example'`):
`…try again in a few minutes. Or tap 'See the example' below to see what a working audit looks like.");`
NEW:
`…try again in a few minutes.");`
(The rest of the message — published-yet / password guidance — is untouched.)

### F19 — Stale / competitor-named comments
OLD (lines 4926–4927):
```
    /* Tab switching only toggles hidden/aria in place — no re-render,
       so anything typed into the AI check form survives a tab switch. */
```
NEW:
```
    /* Tab switching only toggles hidden/aria in place — no re-render,
       so the tab you were on stays put. */
```
OLD (lines 4408–4420, robots-tester comment — re-ground by grep for `SEOmator gives away`):
`     SEOmator gives away a free robots.txt tester; ours runs on the`
NEW:
`     Our tester runs on the`
(and keep the rest of that comment verbatim; only the competitor name and the "ours runs
on the" join change — the sentence must still read correctly: "Our tester runs on the
robots.txt text this audit already fetched for the AI-crawler row — no new fetch, no new
input, no score change, no new fix card.")

### F20 — Missing Fix line: sitemap fail row, line 3448
OLD:
`    add(G1,"Your sitemap — the map Google reads","fail","No sitemap found. Most website builders make one automatically — check your builder's help pages, then send it to Search Console (free).","",0).noIssue=true;`
NEW:
`    add(G1,"Your sitemap — the map Google reads","fail","No sitemap found. Most website builders make one automatically — check your builder's help pages, then send it to Search Console (free).","Ask your builder for your sitemap address (usually yourwebsite.com/sitemap.xml), then send it to Google Search Console (free).",0).noIssue=true;`

### F21 — Missing Fix line: AI-crawler fail row, lines 3425–3431
OLD (the `fix` argument is the `""` just before `,0).noIssue=true;` — re-ground by grep for
`often it's one line under 'User-agent: *'`):
`        +". Check the file for a stray block — often it's one line under 'User-agent: *' that was meant for something else.","",0).noIssue=true;`
NEW:
`        +". Check the file for a stray block — often it's one line under 'User-agent: *' that was meant for something else.","Check your robots.txt file — the fix card above shows the exact lines to copy.",0).noIssue=true;`
(The fix-first card only renders when a crawler is blocked — exactly when this row fails —
so the pointer is always true. The `notchecked` AI/sitemap rows keep their empty fix:
nothing is known to fix.)

### F22 — Per-area count lines on the area rows, lines 3622–3626 + 3640–3645
OLD (area build):
```
  var areaRaw=groupNames.map(function(g){
    var items=checks.filter(function(c){return c.group===g}),tw=0,ew=0;
    items.forEach(function(c){tw+=c.weight;ew+=c.weight*(c.status==="pass"?1:c.status==="warn"?0.45:0)});
    return {name:g,pct:tw?Math.round(ew/tw*100):0,tw:tw};
  });
```
NEW:
```
  var areaRaw=groupNames.map(function(g){
    var items=checks.filter(function(c){return c.group===g}),tw=0,ew=0;
    items.forEach(function(c){tw+=c.weight;ew+=c.weight*(c.status==="pass"?1:c.status==="warn"?0.45:0)});
    var np=items.filter(function(c){return c.status==="pass"}).length;
    var nf=items.filter(function(c){return c.status==="fail"}).length;
    var nw=items.filter(function(c){return c.status==="warn"}).length;
    var nn=items.filter(function(c){return c.status==="notchecked"}).length;
    return {name:g,pct:tw?Math.round(ew/tw*100):0,tw:tw,np:np,nf:nf,nw:nw,nn:nn,n:items.length};
  });
```
OLD (cat-row template, line 3644):
`    return '<div class="cat-row"><b>'+esc(a.name)+'</b><span class="cat-meta"><span class="cat-grade" aria-label="Grade '+letter+'">'+letter+'</span><span class="cat-status" style="color:'+col+'">'+status+'</span><span class="pct">'+a.pct+'%</span></span><div class="bar"><i style="width:'+a.pct+'%;background:'+col+'"></i></div></div>';`
NEW (insert the counts computation before the return, and a counts span after the bar):
```
    var counts=a.np+" of "+a.n+" passed"+(a.nf?" · "+a.nf+" to fix":"")+(a.nw?" · "+a.nw+" to improve":"")+(a.nn?" · "+a.nn+" not checked":"");
    return '<div class="cat-row"><b>'+esc(a.name)+'</b><span class="cat-meta"><span class="cat-grade" aria-label="Grade '+letter+'">'+letter+'</span><span class="cat-status" style="color:'+col+'">'+status+'</span><span class="pct">'+a.pct+'%</span></span><div class="bar"><i style="width:'+a.pct+'%;background:'+col+'"></i></div><span style="color:var(--muted);font-size:.92rem">'+counts+'</span></div>';
```
Counts come from the same `checks` array that made the score — computed live on every
audit, never hardcoded. No new CSS file; the span uses an inline style (existing palette).

---

## G. Real-example mechanism (gated — "needs real proof")

### G1 — "See a real audit" button: mechanism only, no site yet
**Rule: no URL is hardcoded in this build.** In place of the deleted sample block (F16),
add:
```js
/* Real-example audit: a live audit of one real public site, labelled as a live
   example. The URL stays empty until Ayoub names the site AND a live run has been
   captured (live browser or his phone) — never a made-up business, never hardcoded
   numbers. */
var REAL_EXAMPLE_URL="";
```
And in the init code near the other button wiring (after the `$("btnSample")` listener is
gone), add:
```js
if(REAL_EXAMPLE_URL){
  var rb=$("btnRealExample");
  if(rb){
    rb.hidden=false;
    rb.addEventListener("click",function(){
      $("siteUrl").value=REAL_EXAMPLE_URL.replace(/^https?:\/\//,"");
      $("btnAudit").click();
    });
    var rel=$("realExampleLine");
    if(rel)rel.textContent="Tap to run a live audit of a real public site — the same check, on a real site, with nothing made up.";
  }
}
```
**Gate (do not skip):** the button stays hidden (`hidden` attribute in B2) while
`REAL_EXAMPLE_URL` is empty. It is enabled only in a later build, once (1) Ayoub names one
real public site, and (2) a live run of that site has been captured and its score/counts
recorded. The button runs the live audit through the normal path — it never displays
stored numbers.

---

## Checker targets (apply after the build)

1. **No sample anywhere:** grep `Sunrise|sunrisebakery|bikery|SAMPLE_URL|runSample|btnSample|isSample`
   returns 0 hits, except the `isSample` parameter name in the `analyze()` signature (allowed
   to stay, always false) and the audit/spec files themselves (not the page).
2. **No "2 free fixes" anywhere:** grep `2 free fix|two free fix|Fix the 2 things|2 things below`
   returns 0 hits. Grep `free fix` shows only generic singular/plural in the new wording.
3. **Nothing runs on load:** no `analyze()` call at load; the results section is hidden until
   a real link is pasted; no history point is written on load.
4. **Honesty fallback:** static `#honestyLine` says "26 checks".
5. **One fixes list:** one heading "Your 7 fixes", all fix cards in `#fixList`, no `#lockedSec`
   in the HTML, `renderLocked` gone, points line computed from all fixes.
6. **Credibility section present:** `#checks` renders with the four area lists, the
   53/14/18/15 line, the 7-fixes line, the readiness formula line, the limits box, and the
   "No example audit on this page yet" line with the button hidden.
7. **Per-area counts:** on a live audit each `.cat-row` shows "X of Y passed · A to fix ·
   B to improve" (zero parts omitted) and the counts add up to the global `#counts` pills.
8. **Fix lines:** the sitemap fail row and the AI-crawler fail row both render a "Fix:" line
   in Detailed checks; `notchecked` rows still render none.
9. **Sample numbers gone:** no "60/100", "Grade C", "+6", "+8", "60 to about 74" from the
   sample remains anywhere on the page (lesson 2's generic "A score of 60 out of 100, Grade
   C…" sentence is the one deliberate exception — it names no sample).
10. **Untouched:** $49 card wording/position byte-identical to the recorded text in audit §6;
    weights 53/14/18/15 and score formula unchanged; geo card, JSON-LD card, dashboard,
    drafter, robots tester unchanged; no new input, no new fetch.
11. **390px, 0px overflow; desktop unchanged; no console errors** on load and on a live audit.
12. **Legend link gone** from the nav; no other nav link changed.
