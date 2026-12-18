# Design-Polish Edit Spec — SEO Quick Check (Builder handoff)

Prepared 2026-12-16 by Specialist 2 (Builder) from the brief in
`design-polish-brief.md` and the verified v38 source
(`space-versions/seo-quick-check/v38/tree/index.html`, 3,447 lines).

## ⚠️ Blocker — why this is a spec, not an applied edit

`artifact.edit` and `artifact.inspect` are **not available in this subagent
session**: loading the `artifact` tool namespace returned only
`artifact.restore`, `artifact.share`, `artifact.unshare`. The artifact tree's
own `AGENTS.md` also says to build only through the web-artifact tools and
never hand-edit the bundle — so the source was read, not touched. The parent
agent (which has the artifact tools) should apply this spec with **exactly
one `artifact.edit` call, `edit_complexity: high`**, on slug
`seo-quick-check` (current live version v38), then verify with
`artifact.inspect` (desktop + 390px mobile). No other agent should re-do the
research — every anchor below was copied verbatim from v38.

## What the edit adds (brief's ranked hooks 1–7 + one-time animations)

1. Hero 3-step strip under the link box (1 Paste your link · 2 We read your
   page · 3 Your score + first fix) — tilted sticker chips, Caveat numbers in
   coral/marigold/teal.
2. Human voice under the score (`#scoreNote`, Caveat, wobbly marigold
   underline): score-band text, e.g. 60–79: "A good start — every site begins
   unseen, and two fixes get Google to notice you."
3. Score count-up 0 → score (~800ms, ease-out) + ring draws via the existing
   `.ring-arc` 0.8s transition; before → after line (`#scoreAfter`):
   "60 → about 74 once your free fixes are done."
4. No. 1 free fix is the biggest card: 3px marigold border, slight tilt,
   marigold shadow, handwritten "Start here — this one matters most ↓" flag.
   Locked 5 stay below, untouched.
5. Google preview card (`#serpCard`) gets a handwritten label "this is how
   Google shows you" + a small hand-drawn arrow (SVG stroke draw, ~600ms,
   once) pointing at the preview.
6. "What happens next" journey strip: dots fill marigold one by one as the
   owner scrolls past (existing dashed path kept, dots were already there).
7. Fix cards keep their existing "Do this:" steps and "Why it matters" line —
   untouched. Fix cards pop in once (fade + rise 8px, 200ms, staggered
   80ms, IntersectionObserver, once).
8. Tick a fix in the dashboard → a hand-drawn check draws itself on that fix
   card (~250ms), the card number turns green, and the ring + number grow by
   that fix's points (e.g. 60 → about 74); the after-line updates to
   "You were 60 — now about 74 with 1 fix ticked."
9. $49 card button gets a gentle marigold underline draw on first view.
10. Buttons already press (`.btn-primary:active` translateY exists in v38) —
    do NOT add a second press effect.

## Hard rules (unchanged from the task)

- Keep the warm look (cream dotted paper, coral/marigold/teal/plum, sticker
  cards, Caveat labels, marigold ring). No dark space, glass, neon, glow.
- Keep everything underneath exactly as is: one link box only, same Sunrise
  Bakery 60/100 Grade C sample, same 2 free fixes (+6/+8, 60 → ~74), same
  "$49 once. No subscription, no trial, no card stored, no auto-renewal",
  same sections/order, 7-day plan, dashboard, Google preview, honest empty
  Reviews, 9 "Learn SEO" lessons.
- Animations: one-time only, transform/opacity only, ≤300ms except the
  ~800ms count-up, nothing loops, nothing hides/delays the score or fixes.
  `prefers-reduced-motion` is already handled globally in v38 (line 31:
  `*{transition:none!important;animation:none!important}`) plus an explicit
  fallback in the new CSS below.
- No testimonials, counts, stars, fake anything, no signup/email/paywall.
- Do NOT share the public link.

## Sub-edit 1 — CSS (insert immediately before the closing `</style>` tag)

```css
/* ---- Design polish (brief 2026-12-16): warm hook elements, one-time motion only ---- */
.hand{font-family:"Caveat",cursive;font-weight:700;color:var(--accent)}
/* 1 — hero 3-step strip */
.hero-steps{list-style:none;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:20px 0 0;padding:0}
.hero-steps li{background:var(--panel);border:2px solid var(--line);border-radius:999px;padding:8px 16px 8px 10px;font-weight:700;font-size:.98rem;box-shadow:3px 3px 0 rgba(55,37,26,.08)}
.hero-steps li:nth-child(1){transform:rotate(-1.2deg)}
.hero-steps li:nth-child(2){transform:rotate(.8deg)}
.hero-steps li:nth-child(3){transform:rotate(-.6deg)}
.hero-steps .step-n{font-family:"Caveat",cursive;font-size:1.5rem;font-weight:700;line-height:1;display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;color:#fff;margin-right:8px;vertical-align:-7px}
.hero-steps li:nth-child(1) .step-n{background:var(--coral)}
.hero-steps li:nth-child(2) .step-n{background:var(--sun-deep)}
.hero-steps li:nth-child(3) .step-n{background:var(--teal)}
/* 2 — human voice under the score + before → after line */
.score-note{font-size:1.45rem;line-height:1.3;margin:10px 0 0}
.score-note .u{text-decoration:underline wavy var(--sun-deep) 2px;text-underline-offset:4px}
.score-after{font-weight:700;margin:8px 0 0;color:var(--ink)}
.score-after b{color:var(--accent)}
/* 3/4 — fix cards pop in once; No.1 fix lifted */
.fix-card.reveal{opacity:0;transform:translateY(8px)}
.fix-card.reveal.in{opacity:1;transform:none;transition:opacity 200ms ease,transform 200ms ease}
#fixList .fix-card:first-child{border:3px solid var(--sun-deep);rotate:-.4deg;box-shadow:10px 10px 0 rgba(244,185,66,.55)}
.top-flag{font-size:1.5rem;margin:0 0 8px;color:var(--coral)}
.done-tick{display:none;flex:none;width:34px;height:34px}
.fix-card.done .done-tick{display:block}
.done-tick path{stroke:var(--green);stroke-width:3.5;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:26;stroke-dashoffset:26}
.fix-card.done .done-tick path{stroke-dashoffset:0;transition:stroke-dashoffset 250ms ease}
.fix-card.done .num{background:var(--green)}
/* 5 — doodle arrow on the Google preview card */
.serp-doodle-label{font-size:1.5rem;margin:0 0 10px;color:var(--coral)}
.serp-doodle-label svg{vertical-align:-6px;margin-left:2px}
.doodle-arrow path{stroke:var(--coral);stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:60;stroke-dashoffset:60}
.doodle-arrow.drawn path{stroke-dashoffset:0;transition:stroke-dashoffset 600ms ease}
/* 6 — journey strip dots fill as you scroll */
.what-next li::before{transition:background 200ms ease,box-shadow 200ms ease}
.what-next li.step-on::before{background:var(--sun-deep);box-shadow:0 0 0 2px var(--sun-deep)}
/* $49 button: gentle marigold underline draw on first view */
#btnUnlock{border-bottom:4px solid transparent}
#btnUnlock.underlined{border-bottom-color:var(--sun);transition:border-bottom-color 300ms ease}
@media (max-width:620px){
  .hero-steps{gap:8px}
  .hero-steps li{font-size:.92rem;padding:7px 12px 7px 8px}
  .score-note{font-size:1.35rem}
}
@media (prefers-reduced-motion:reduce){
  .fix-card.reveal{opacity:1;transform:none}
  .done-tick path,.doodle-arrow path{stroke-dashoffset:0}
}
```

## Sub-edit 2 — Hero 3-step strip (insert after the second `.reassure` line)

Anchor (verbatim, v38 hero):
```html
    <p class="reassure">Works on any website — yours or a competitor's. No account, no email, no verification.</p>
```
Insert after it, before `<div class="example-teaser">`:
```html
    <ol class="hero-steps" aria-label="How it works in three steps">
      <li><span class="step-n" aria-hidden="true">1</span>Paste your link</li>
      <li><span class="step-n" aria-hidden="true">2</span>We read your page</li>
      <li><span class="step-n" aria-hidden="true">3</span>Your score + first fix</li>
    </ol>
```

## Sub-edit 3 — Score note + after-line (insert after the verdict sentence)

Anchor (verbatim):
```html
            <p class="verdict-sentence" id="verdictSentence"></p>
```
Insert after it:
```html
            <p class="score-note hand" id="scoreNote"></p>
            <p class="score-after" id="scoreAfter"></p>
```

## Sub-edit 4 — Doodle label on the Google preview card

Anchor (verbatim):
```html
          <div class="label">What Google shows</div>
```
Insert after it:
```html
          <p class="hand serp-doodle-label">this is how Google shows you <svg class="doodle-arrow" id="serpDoodle" viewBox="0 0 40 34" width="34" height="30" aria-hidden="true"><path d="M6 4 C 14 16, 22 20, 30 26 M 24 22 L 30 28 L 34 20"/></svg></p>
```

## Sub-edit 5 — Fix card: done-tick slot + "Start here" flag

Anchor (verbatim, `fixCardHtml`):
```js
    return '<article class="fix-card" id="fix-'+(i+1)+'"><div class="fix-card-top"><div class="num" aria-label="Fix '+(i+1)+'">'+(i+1)+'</div><span class="fix-tags">'+impactTag(c,priorityFor(c)>=78)+effortTag(timeFor(c))+pointsTag(c)+'</span></div>'
```
Replace with:
```js
    return '<article class="fix-card" id="fix-'+(i+1)+'"><div class="fix-card-top"><div class="num" aria-label="Fix '+(i+1)+'">'+(i+1)+'</div><span class="fix-tags">'+impactTag(c,priorityFor(c)>=78)+effortTag(timeFor(c))+pointsTag(c)+'</span><span class="done-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 13 L10 18 L19 6"/></svg></span></div>'
      +(i===0?'<p class="hand top-flag">Start here — this one matters most ↓</p>':"")
```
Note: `i===0` only fires for the first FREE fix — the locked list calls
`fixCardHtml(c,i+2)`, so its cards never get the flag.

## Sub-edit 6 — JS helpers (insert immediately before `function esc(s){...}`)

Anchor (verbatim, v38 line 1835):
```js
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
```
Insert before it:
```js
/* ---- design polish: score count-up + ring, human note, before→after line ---- */
var reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var freePtsTotal=0; /* set by renderFree: points of the free fixes */
function paintScore(n,animate){
  var el=$("scoreNum"),arcEl=$("scoreArc");
  n=Math.max(0,Math.min(100,Math.round(n)));
  if(arcEl){
    var ringC=2*Math.PI*58;
    arcEl.style.strokeDasharray=ringC;
    arcEl.style.strokeDashoffset=ringC*(1-n/100);
    arcEl.style.stroke=n>=70?"var(--green)":n>=40?"var(--sun-deep)":"var(--red)";
  }
  if(!el)return;
  if(!animate||reducedMotion){el.textContent=n;return;}
  var start=null,from=0,to=n;
  if(el.textContent!=="–"&&el.textContent!==""){from=parseInt(el.textContent,10)||0;}
  function frame(ts){
    if(start===null)start=ts;
    var p=Math.min(1,(ts-start)/800),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(from+(to-from)*e);
    if(p<1)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function setScoreNote(score){
  var el=$("scoreNote");if(!el)return;
  el.innerHTML=score>=80
    ?"Looking good — <span class=\"u\">keep it that way.</span>"
    :score>=60
    ?"A good start — <span class=\"u\">every site begins unseen,</span> and two fixes get Google to notice you."
    :score>=40
    ?"A good start — <span class=\"u\">most new sites begin here,</span> and the fixes below are the way up."
    :"Every site starts somewhere — <span class=\"u\">these fixes are the first steps.</span>";
}
function setScoreAfter(base,freePts,doneCount,earned){
  var el=$("scoreAfter");if(!el)return;
  if(doneCount>0){
    el.innerHTML="You were <b>"+base+"</b> — now about <b>"+Math.min(100,base+earned)+"</b> with "+doneCount+" fix"+(doneCount===1?"":"es")+" ticked.";
  }else if(freePts>0){
    el.innerHTML="<b>"+base+" → about "+Math.min(100,base+freePts)+"</b> once your free fixes are done.";
  }else{el.textContent="";}
}
```

## Sub-edit 7 — Wire the count-up into the render (replaces the direct set)

Anchor (verbatim):
```js
  $("scoreNum").textContent=score;
  var gradeEl=$("gradeText");
```
Replace the first line only:
```js
  paintScore(score,true);
  var gradeEl=$("gradeText");
```
Anchor (verbatim, the arc block right below it):
```js
  var arcEl=$("scoreArc");
  if(arcEl){
    var ringC=2*Math.PI*58;
    arcEl.style.strokeDasharray=ringC;
    arcEl.style.strokeDashoffset=ringC*(1-Math.max(0,Math.min(100,score))/100);
    arcEl.style.stroke=score>=70?"var(--green)":score>=40?"var(--sun-deep)":"var(--red)";
  }
```
Replace with (paintScore now owns the ring; the arc sets its final position
once and the existing `.ring-arc` 0.8s transition draws it):
```js
  setScoreNote(score);
```

## Sub-edit 8 — renderFree: store free points, set after-line, watch cards

Anchor (verbatim):
```js
    var freePts=freeIssues.reduce(function(sum,c){return sum+(c.points||0)},0);
```
Insert after it:
```js
    freePtsTotal=freePts;
```
Anchor (verbatim, end of renderFree):
```js
    $("fixList").innerHTML=freeIssues.length?freeIssues.map(function(c,i){return fixCardHtml(c,i)}).join(""):'<article class="fix-card"><div class="num">✓</div><h4>No major fixes</h4><p>Focus on reviews, fresh content and earning mentions from real local sites.</p></article>';
  }
```
Insert before the closing `}`:
```js
    setScoreAfter(score,freePts,0,0);
    watchFixCards();
```
Anchor (verbatim, end of renderLocked):
```js
    $("lockedList").innerHTML=auditState.unlocked
      ?lockedIssues.map(function(c,i){return fixCardHtml(c,i+2)}).join("")
      :lockedIssues.map(function(c,i){return lockedCardHtml(c,i+2)}).join("");
  }
```
Insert before the closing `}`:
```js
    watchFixCards();
```

## Sub-edit 9 — Dashboard tick grows the ring + draws the check

Anchor (verbatim, in `renderDashboard`):
```js
    Array.prototype.forEach.call($("dashBody").querySelectorAll('input[type="checkbox"]'),function(cb){
      cb.addEventListener("change",function(){
        auditState.fixed[+cb.getAttribute("data-idx")]=cb.checked;
        renderDashboard();renderPlan();
      });
    });
```
Replace with:
```js
    Array.prototype.forEach.call($("dashBody").querySelectorAll('input[type="checkbox"]'),function(cb){
      cb.addEventListener("change",function(){
        var idx=+cb.getAttribute("data-idx");
        auditState.fixed[idx]=cb.checked;
        var card=document.getElementById("fix-"+(idx+1));
        if(card)card.classList.toggle("done",cb.checked);
        var earned=0,doneN=0;
        auditState.issues.forEach(function(c,i){if(auditState.fixed[i]){earned+=c.points||0;doneN++;}});
        paintScore(Math.min(100,auditState.score+earned),false);
        setScoreAfter(auditState.score,freePtsTotal,doneN,earned);
        renderDashboard();renderPlan();
      });
    });
```
Notes: fix-card ids (`fix-1`…`fix-7`) match dashboard issue order; fix
cards are NOT re-rendered by `renderDashboard()`, so the `.done` class
persists. `paintScore(...,false)` updates the number instantly while the
existing `.ring-arc` transition animates the ring.

## Sub-edit 10 — One-time observers (insert immediately before the sticky-bar observer)

Anchor (verbatim):
```js
if("IntersectionObserver" in window){
  var stickySeen={};
```
Insert before it:
```js
/* ---- design polish: one-time-only reveals (never loop, never hide content) ---- */
function watchFixCards(){
  if(!("IntersectionObserver" in window)||reducedMotion)return;
  if(!window.__revealObs){
    window.__revealObs=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");window.__revealObs.unobserve(en.target);}});
    },{threshold:.12});
  }
  var cards=document.querySelectorAll("#fixList .fix-card, #lockedList .fix-card");
  Array.prototype.forEach.call(cards,function(card,i){
    if(card.classList.contains("in"))return;
    card.classList.add("reveal");
    card.style.transitionDelay=(i*80)+"ms";
    window.__revealObs.observe(card);
  });
}
if("IntersectionObserver" in window&&!reducedMotion){
  var onceObs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      en.target.classList.add("step-on");
      onceObs.unobserve(en.target);
    });
  },{threshold:.4});
  Array.prototype.forEach.call(document.querySelectorAll(".what-next li"),function(li){onceObs.observe(li);});
  var drawObs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      if(en.target.id==="serpCard"){var d=$("serpDoodle");if(d)d.classList.add("drawn");}
      if(en.target.id==="orderCard"){var b=$("btnUnlock");if(b)b.classList.add("underlined");}
      drawObs.unobserve(en.target);
    });
  },{threshold:.3});
  var serpCard=$("serpCard");if(serpCard)drawObs.observe(serpCard);
  var orderCard=$("orderCard");if(orderCard)drawObs.observe(orderCard);
}
```
Safety: if `IntersectionObserver` is missing or reduced motion is on,
`watchFixCards` returns early and cards never get `.reveal`, so nothing is
ever hidden. The global reduced-motion rule (v38 line 31) also kills all
transitions.

## Verification checklist for the parent (after applying the edit)

Run `artifact.inspect` on the new version, desktop + 390px mobile, and
confirm all of these before reporting done:

- [ ] 0px horizontal overflow at 390px; no clipped text anywhere.
- [ ] No console errors.
- [ ] Hero shows the 3-step strip; link box is still the only input.
- [ ] Sample audit (Sunrise Bakery, 60/100, Grade C) renders; number counts
      0 → 60, ring draws; human note + "60 → about 74" line visible.
- [ ] No. 1 free fix card is larger/marigold-bordered with the "Start here"
      flag; both free fixes (+6/+8) and the 5 locked fixes unchanged.
- [ ] Google preview card shows the handwritten label + arrow; $49 card
      wording unchanged ("$49 once. No subscription, no trial, no card
      stored, no auto-renewal").
- [ ] Dashboard: ticking a fix draws the check on its card and grows the
      ring/number; unticking reverses it.
- [ ] Controls still work: Check-my-website button, See-the-example,
      Download/Copy report, Re-check, Copy 2 free fixes, review form,
      7-day plan ticks, 9 "Learn SEO" lessons, FAQ/details.
- [ ] Warm look intact — no dark/glass/neon/glow anywhere; dotted paper,
      coral/marigold/teal/plum, Caveat labels, marigold ring.
- [ ] No new testimonials, counts, stars, signup, email capture or paywall.
- [ ] Do NOT share the public link (it still shows an older version).

## Deliberate deviations from the brief (all safe, all noted)

- Buttons: the brief asked for a 100ms press scale — v38 already has a
  press effect (`.btn-primary:active` translateY + shadow), so no second
  press was added to avoid a conflict. Only the $49 underline draw is new.
- Journey strip: the brief's "dashed path fills marigold as you scroll"
  is implemented as the step dots filling marigold on scroll (the dashed
  path itself already exists in v38 and is kept). A scroll-progress overlay
  on the path would have risked layout bugs for no extra meaning.
- Doodle: a hand-drawn arrow + handwritten label on the Google preview
  (in normal flow, no absolute positioning) instead of a wobbly circle
  overlaid on the preview, to avoid any overlap/clipping risk at 390px.
