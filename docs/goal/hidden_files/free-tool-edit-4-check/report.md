# Free-Tool Edit 4 — Builder Report: "Write my title and description for me" (the drafter)

**Status: BUILT and VERIFIED on a scratch copy. Ready to apply. Live mirror NOT touched.**

- Live version grounded: v62, mirror `~/workspace/ts-spaces/seo-quick-check/index.html`
  sha256 `2da483749404f90c0a3020208361e8f50fbb9352bebe8e9844611fc93b2765a0`
  (byte-identical to `~/workspace/space-versions/seo-quick-check/v62/tree/index.html`, 4,736 lines).
- Scratch copy: `patched.html` in this folder (4,875 lines, +139 vs v62; diff is exactly the 4 edits below).
- Verification: `driver.js` (headless Chromium, desktop 1280 + mobile 390, plus two synthetic
  live audits through the form with the Microlink request intercepted), `observations.json`,
  `wordcheck.js` (independent Node word-set proof), screenshots `d-*` / `m-*`.

## What was built

The existing **"Copy-paste improvements" box (`#suggestBox`) was EXTENDED into the drafter** —
no duplicate card was added. The box keeps its heading, intro, "Suggested main heading" and
"Search intent advice" items, and now shows:

- **Title option 1 + Title option 2**, **Description option 1 + Description option 2** —
  each with a live character count in its label, a plain-word verdict underneath, and a Copy button.
- A limits line: "Google shows about the first 60 characters of a title and about the first 155
  of a description — aim for 50–60 for a title and 120–160 for a description."
  (the tool's own existing length rules: titles 50–60, descriptions 120–160).
- Verdicts: "Good length — Google shows the whole thing." / "Too long for Google — it will cut
  off here." / "A bit short — you have room to say more."
- **Thin-text honesty:** when the page has fewer than 40 words, or two titles + two descriptions
  cannot be built from its own words, the box shows only:
  "Your page only gives me {real count} words to work with — add one sentence about what you
  sell and I'll draft a better one." — no invented copy.
- Every draft is checked word by word against the page's own words (title, meta description,
  headings, body text, business name, city) before it is shown; a candidate with a word the
  page does not contain is dropped. Fallback names ("Your Business") and topics ("Your Service")
  are never used in a draft.
- Same code path for the sample and live audits; no sample-only special case except that the
  sample's option 1 title is the pre-existing hard-coded suggestion (already page-words-only).
- The downloadable report keeps using option 1 as the suggested title/description, as before.
- No new fetch, no new input, no new data, no score/points change, no new link, no email/account/signup wording.

## Two defects found and fixed during verification (in the scratch copy)

1. **H1 run-on:** flattened body text joins the H1 to the first paragraph with no full stop
   ("...in Leeds Pedal Works has repaired..."), so a draft could be built from that garbled
   sentence. Fixed: `pageSentences` cuts each H1 out first, leaving a sentence boundary.
2. **Doubled opening:** an opener (business name / H1) could be prepended to a sentence that
   already starts with the same words ("Pedal Works — Pedal Works has repaired...").
   Fixed: `openerOk` skips the opener when the sentence already opens with it.

## Verification results (all on the patched scratch copy)

| Check | Result |
|---|---|
| Sample (Sunrise Bakery): 2 titles + 2 descriptions | PASS — T1 "Sunrise Bakery \| Fresh Bread, Cakes & Pastries in Austin" (56, good), T2 "Birthday Cakes for Every Celebration \| Sunrise Bakery" (53, good), D1 "Visit us today to see what is fresh. We are open seven days a week, Monday to Sunday, 7am to 6pm, and our staff will be happy to help you choose." (145, good), D2 "Sunrise Bakery — We offer a wide range of items for every occasion. From daily bread to special celebration cakes, there is something for everyone." (147, good). 6 items total in the box (4 drafts + heading + intent), each draft with count + verdict + Copy button. Screenshots `d-suggest-box.png`, `m-suggest-box.png` |
| Every word in every draft appears on the page | PASS — `wordcheck.js`: 0 missing words across sample desktop, sample mobile and the bike page (12 draft options checked); label counts match actual lengths; verdicts match the length rules |
| Copy button click-test | PASS — clicked the first draft's Copy button; clipboard captured exactly "Sunrise Bakery \| Fresh Bread, Cakes & Pastries in Austin"; button showed "Copied" |
| Verdict logic, all branches | PASS — `lengthVerdict` unit tests 11/11 (too long / good / short for titles and descriptions, at the 60/50 and 160/120 boundaries) |
| Thin-text case | PASS — synthetic page with almost no text (Joe's Plumbing, 3 words by the tool's own count) shows only "Your page only gives me 3 words to work with — add one sentence about what you sell and I'll draft a better one." No draft items, no invented copy. Screenshot `d-thin-box.png`. NOTE: the tool counts 3 words, not 4, because its flattened body text joins "Plumbers" and "We" into one token ("PlumbersWe") — pre-existing parser flattening, not an Edit 4 defect; the message uses the tool's own real count |
| Drafts change on a different page | PASS — synthetic bike-shop page (Pedal Works, Leeds) drafts entirely different copy from its own words: "Bike Repairs in Leeds \| Pedal Works" (35, "A bit short"), "Expert Bike Repairs in Leeds | Pedal Works" (42, "A bit short"), two descriptions (140 + 155, both "Good length"). 0 draft values shared with the sample. Screenshot `d-bike-box.png` |
| Sample intact | PASS — 60/100, Grade C, "How your score is worked out: 53 + 14 + 18 + 15 = 100", "Together, your 2 free fixes are worth about +14 points — done fully, they would take your score from 60 to about 74." |
| Dashboard free and visible | PASS — `display` is not none, on sample and both synthetic audits |
| All 7 fixes shown | PASS — 7 fix cards on sample and both synthetic audits |
| $49 card wording/position unchanged | PASS — rendered "$49": 3, all inside `#orderCard`; DOM order `lockedSec → planList → dashboard → serpCard → checksFold → orderCard` (unchanged) |
| One-link rule | PASS — exactly 1 input in `#auditForm` on all runs; no new input; no email/account/signup wording added |
| Overflow / errors | PASS — 0px horizontal overflow desktop 1280 and mobile 390; zero page errors. Only console entries are the pre-existing Google Fonts fetch failure (`ERR_TUNNEL_CONNECTION_FAILED`, sandbox-blocked, same as Edits 1–3) and, on the synthetic live audits, the expected sandbox network failures for the fake domains / aborted robots.txt Microlink calls (interception test harness, not page errors) |
| Live audit | PARTIAL (same standing limitation as Edits 1–3): the sandbox blocks all external requests, so a real live site could not be audited. Instead the form was driven end-to-end with the Microlink request intercepted and fulfilled with canned page HTML — the full live code path (readPage → analyze → render) ran for both synthetic pages, including the robots.txt unreadable branch |

## Pre-existing observations (not Edit 4 defects)

- The sticky nav bar overlaps the suggest-box element screenshots mid-scroll (fixed-position bar over
  content in element captures). Same pre-existing sticky-bar behaviour noted in the merge check.
  Document overflow is 0px; nothing is hidden in normal scrolling.
- The history-chart date-label overflow (94px, desktop, "17 Dec 2026") from Hour 31 / Edit 3 is
  still present in v62 and untouched by this edit — still needs the fix-or-accept call.
- The suggest box lives inside the collapsed "Detailed checks" fold (`#checksFold`), as before —
  the drafter is one tap inside it, same as the old suggestions were.

## Files in this folder

- `patched.html` — the verified scratch copy (v62 + the 4 edits below, nothing else)
- `driver.js` — verification driver (sample desktop + mobile, copy click-test, thin + bike synthetic audits via Microlink interception)
- `observations.json` — full machine-readable results
- `wordcheck.js` — independent Node word-set + verdict proof (run: `node wordcheck.js`)
- `driver-output.txt` — driver stdout
- `d-suggest-box.png`, `d-suggest.png`, `d-full.png` — desktop sample
- `m-suggest-box.png`, `m-full.png` — mobile 390 sample
- `d-thin-box.png` — thin-page honest message
- `d-bike-box.png` — bike-shop drafts
- `report.md` — this file

---

# EXACT ARTIFACT.EDIT REQUEST — paste as-is (4 edits, grounded against live v62)

Apply these 4 edits to the `seo-quick-check` artifact (live v62, 4,736 lines), in order.
Nothing else changes.

## Edit 1 — CSS for the drafter lines (after line 233)

OLD:
```
.suggest-item .v{font-weight:600;margin:4px 0 10px;overflow-wrap:anywhere}
```

NEW:
```
.suggest-item .v{font-weight:600;margin:4px 0 10px;overflow-wrap:anywhere}
.draft-limits{color:var(--muted);font-size:.95rem;margin:0 0 14px}
.draft-verdict{font-size:.92rem;color:var(--muted);margin:0 0 10px}
.draft-thin{margin:0}
```

## Edit 2 — drafter helper functions (insert after `detectName`, before `classifyIntent`)

OLD:
```
  if(p.host)return titleCase(p.host.replace(/^www\./,"").split(".")[0].replace(/[-_]/g," "));
  return "Your Business";
}
function classifyIntent(kw,isLocal){
```

NEW:
```
  if(p.host)return titleCase(p.host.replace(/^www\./,"").split(".")[0].replace(/[-_]/g," "));
  return "Your Business";
}

/* ---------- title/description drafter (free-tool Edit 4) ----------
   Drafts use ONLY words that appear on the page we already read — its
   title, description, headings, body text, business name and city.
   Every candidate is checked word by word against that set before it
   is shown; a candidate with a word the page does not contain is
   dropped, never shown. No new fetch, no new data, no score change. */
function pageWordSet(p){
  var set={};
  words([p.title,p.meta,p.h1s.join(" "),p.content,p.schemaName,p.city,p.ogSiteName].join(" ")).forEach(function(w){set[w]=1});
  return set;
}
function onlyPageWords(text,set){return words(text).every(function(w){return !!set[w]})}
function trimWords(text,max){
  if(text.length<=max)return text;
  var cut=text.slice(0,max),sp=cut.lastIndexOf(" ");
  if(sp>Math.floor(max*0.6))cut=cut.slice(0,sp);
  return cut.replace(/[,;:\-–—]$/,"").trim();
}
/* plain-word verdicts against the tool's own length rules: titles
   50–60 characters, descriptions 120–160 */
function lengthVerdict(len,kind){
  var lim=kind==="title"?60:160,short=kind==="title"?50:120;
  if(len>lim)return "Too long for Google — it will cut off here.";
  if(len<short)return "A bit short — you have room to say more.";
  return "Good length — Google shows the whole thing.";
}
function pageSentences(content,h1s){
  /* body text is flattened, so the H1 runs straight into the first
     paragraph with no full stop between them ("...in Leeds Pedal
     Works has repaired..."). Cut each H1 out first, leaving a
     sentence boundary, so no draft is built from that run-on. */
  var text=String(content||"");
  (h1s||[]).forEach(function(h){
    h=String(h||"").trim();
    if(!h)return;
    var i=text.indexOf(h);
    if(i>-1)text=text.slice(0,i)+". "+text.slice(i+h.length);
  });
  var sents=text.match(/[^.!?]+[.!?]+/g)||[];
  return sents.map(function(s){return s.replace(/\s+/g," ").trim()}).filter(function(s){return words(s).length>=6});
}
function draftTitles(p,topic,name,loc,isLocal,sugTitle,wordSet){
  var out=[],seen={};
  function add(t){
    if(!t)return;
    t=trimWords(t.replace(/\s+/g," ").trim(),60);
    if(t.length<20||t.length>60)return;
    if(name==="Your Business"&&t.indexOf(name)>-1)return;
    if(topic==="Your Service"&&t.indexOf(topic)>-1)return;
    if(!onlyPageWords(t,wordSet))return;
    var key=t.toLowerCase();
    if(seen[key])return;
    seen[key]=1;out.push(t);
  }
  var locSuffix=(loc&&isLocal&&!hasPhrase(topic,loc))?" in "+loc:"";
  add(sugTitle);
  add((p.h1s[0]||"")+" | "+name);
  add(topic+" | "+name);
  add(name+" | "+topic);
  add(topic+locSuffix);
  add((p.title||"").split(/[|\-–—:]/)[0].trim());
  return out.slice(0,2);
}
function draftDescriptions(p,name,wordSet){
  var sents=pageSentences(p.content,p.h1s);
  var openers=[];
  if(name&&name!=="Your Business")openers.push(name+" — ");
  var h1=(p.h1s[0]||"").trim();
  if(h1)openers.push(h1+". ");
  var cands=[];
  function add(text,start,used){
    if(!text)return;
    text=text.replace(/\s+/g," ").trim();
    if(text.length<90||text.length>160)return;
    if(!onlyPageWords(text,wordSet))return;
    if(cands.some(function(c){return c.text.toLowerCase()===text.toLowerCase()}))return;
    cands.push({text:text,len:text.length,start:start,used:used});
  }
  var i,j;
  function openerOk(o,i){
    /* no doubled opening: if the sentence already starts with the
       business name (or the H1), the bare sentence is the candidate */
    var head=o.trim().replace(/[—.]$/,"").trim();
    return !(head&&sents[i].toLowerCase().indexOf(head.toLowerCase())===0);
  }
  for(i=0;i<sents.length;i++){
    add(sents[i],i,[i]);
    openers.forEach(function(o){if(openerOk(o,i))add(o+sents[i],i,[i])});
    if(i+1<sents.length){
      add(sents[i]+" "+sents[i+1],i,[i,i+1]);
      openers.forEach(function(o){if(openerOk(o,i))add(o+sents[i]+" "+sents[i+1],i,[i,i+1])});
    }
  }
  /* best first: 120–160 characters, then 100–119, then 90–99;
     closest to 145 inside each band; the two picks must not share
     a sentence, so the options are genuinely different */
  cands.sort(function(a,b){
    var sa=a.len>=120?0:a.len>=100?1:2,sb=b.len>=120?0:b.len>=100?1:2;
    if(sa!==sb)return sa-sb;
    return Math.abs(a.len-145)-Math.abs(b.len-145);
  });
  var out=[],used={};
  cands.forEach(function(c){
    if(out.length>=2)return;
    if(c.used.some(function(u){return used[u]}))return;
    c.used.forEach(function(u){used[u]=1});
    out.push(c.text);
  });
  return out;
}
function classifyIntent(kw,isLocal){
```

## Edit 3 — wire the drafter into `analyze()` (replaces line 3121)

OLD:
```
  var sugH1=isSample?sugTitle:topic+(loc&&isLocal&&!hasPhrase(kw,loc)?" in "+loc:"");
  var suggestions=[["Suggested page title ("+sugTitle.length+" chars)",sugTitle],["Suggested description ("+sugMeta.length+" chars)",sugMeta],["Suggested main heading",sugH1],["Search intent advice",intent.advice]];
```

NEW:
```
  var sugH1=isSample?sugTitle:topic+(loc&&isLocal&&!hasPhrase(kw,loc)?" in "+loc:"");
  /* drafter (free-tool Edit 4): 2 title options + 2 description options,
     built only from the page's own words. When the page's own text is
     too thin to draft from, the box says so honestly instead of
     inventing copy. The report keeps using option 1 as the suggested
     title/description, as before. */
  var wordSet=pageWordSet(p);
  var dTitles=draftTitles(p,topic,name,loc,isLocal,sugTitle,wordSet);
  var dDescs=draftDescriptions(p,name,wordSet);
  var drafterThin=wc<40||dTitles.length<2||dDescs.length<2;
  var thinMsg=wc<40
    ?"Your page only gives me "+wc+" words to work with — add one sentence about what you sell and I'll draft a better one."
    :"I couldn't draft a title and description from the words on this page yet — add one clear sentence saying what you sell, with your business name, and I'll draft them for you.";
  if(!drafterThin){sugTitle=dTitles[0];sugMeta=dDescs[0];}
  var suggestions=drafterThin?[]:[
    ["Title option 1 · "+dTitles[0].length+" characters",dTitles[0],lengthVerdict(dTitles[0].length,"title")],
    ["Title option 2 · "+dTitles[1].length+" characters",dTitles[1],lengthVerdict(dTitles[1].length,"title")],
    ["Description option 1 · "+dDescs[0].length+" characters",dDescs[0],lengthVerdict(dDescs[0].length,"description")],
    ["Description option 2 · "+dDescs[1].length+" characters",dDescs[1],lengthVerdict(dDescs[1].length,"description")],
    ["Suggested main heading",sugH1],
    ["Search intent advice",intent.advice]
  ];
```

## Edit 4 — render the drafter in `#suggestList` (replaces lines 4239–4241)

OLD:
```
  $("suggestList").innerHTML=suggestions.map(function(s,i){
    return '<div class="suggest-item"><div class="k">'+esc(s[0])+'</div><div class="v" id="sug'+i+'">'+esc(s[1])+'</div><button class="btn btn-ghost copy-btn" type="button" data-copy="sug'+i+'">Copy</button></div>';
  }).join("");
```

NEW:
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

**End of edit request.**
