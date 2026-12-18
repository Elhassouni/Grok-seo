# Hour 57 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 57 (first hour of the Hours 57–60 block). **Date:** Friday 2026-12-18.
**Topic:** Competitors, deeper — "can read" is not "does mention": one conditional honesty line under the score, shown only when the AI row passes (Researcher: `hour-57-competitors-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new conditional honesty-line paragraph, `id="aiMentionLine"`, class `score-honesty-line`, `hidden`, directly after the Hour 56 GBP line (`id="gbpLine"`, queued ahead of this change), shown only when the AI row labelled "AI assistants can read this page" passes. No score/points/price/input change; no new fetch, link, email or signup. The AI row itself (wording, status, weight 0) is UNCHANGED — the fail copy's overstatement is a later hour's own reword (Researcher open question 2).

## 0. Judgement calls the Builder made — read this first

Four calls, each one-word-overridable by the Coordinator:

1. **The line is conditional with an id and a render set — it follows the low-score line's shape, not the Hour 55 static shape.** Unlike Hour 55's cross-tool line (static, always visible), this line is true only when the AI row passes. It follows the shape of the Hour 51 low-score line and the Hour 39/46 conditional lines: empty hidden paragraph in static HTML, JS fills it and removes `hidden` only when the condition holds, otherwise hides it and clears its text. The condition tests the `checks` array for a row labelled "AI assistants can read this page" with status `"pass"` — the same condition as the row passing. Do not make it static: on a blocked or not-checked audit the line would be a lie.
2. **The condition must test status as well as label — the regex alone is not enough.** The not-checked row's label is "AI assistants can read this page — not checked" (mirror line 3257), which matches `/AI assistants can read this page/i`. A label-only test would show the line on a not-checked audit. The render set in §2b therefore tests label AND `status === "pass"`. The apply-hour Builder must keep both halves of the test.
3. **The insert point is recorded as "directly after gbpLine" even though gbpLine does not exist yet — and the apply hour must follow the ordering rule in §5, not improvise.** The GBP line (Hour 56) has NOT landed (0 hits by byte-level grep, §1). If GBP lands first, this line goes directly after it. If this change somehow lands first, it must sit where gbpLine will go — i.e. directly after the Hour 52 no-change line (`id="noChangeLine"`, mirror line 1365) — and the GBP line then lands directly before it, so the final stack order is no-change → GBP → aiMention. Either way the final order is the same; the apply hour must not insert this line anywhere else (not after the Hour 28 line, not after the low-score line, not at the end of the stack after "What happens next"). See §5.
4. **The sample-proves-it claim is adopted, with the sample's assumed pass recorded honestly (§7 item 1).** The sample audit (Sunrise Bakery) takes the else branch (mirror line 3282, `isLive=false`) and the AI row passes with `aiPassCopy`, so the line DOES appear on the sample — the sample proves it, unlike Hour 51's conditional line. But the pass is assumed, not measured: no robots.txt is ever fetched for the sample, and the dashboard's own door line says so ("Not checked here — this audit did not read a live robots.txt file", inspection-confirmed). That does not weaken the line — the line is about what the row's pass must not be read as, and the row does pass on the sample — but the Checker must not describe the sample's AI pass as a measured robots.txt result. The Coordinator decides whether the sample-proves-it framing is right given the sample is fictional; the spec records the question, it does not answer it.

One further note: this spec's grounding rests on a read-only inspection of the captured build plus the latest captured audit document-text, cross-checked by byte-level grep over the local mirror (§1). No live-browser run was performed. The Checker verifies the rendered behaviour live in the apply hour.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `c8a1f83c-b43e-4328-b59f-8da795e3dfce` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id or its verdict — all anchors below were re-grounded by this inspection and by byte-level grep over the mirror.
- **Live build in the bundle:** built **2026-12-18T03:47:21.077048094+00:00** (`.space-build/manifest.json`) / **2026-12-18T03:47:22.186705983+00:00** (`.space-build-cvm/manifest.json`, same `source_standard_sha256`), content SHA-256 **`a14d48287cdf7547525a6140342098af49a162559a4858e4536eda1fa8ba05ff`**, current build id **`e24f16c2-4bb2-4aa5-8f21-48a3d926fb22`** (from the inspection snapshot; no build-id field exists in either manifest — only `built_at` and `content_sha256`). This is the build the task named as the post-Hour-57 build (Hour 53's progress sub-line landed in it) — verified, not assumed.
- **Mirror cross-check:** `~/workspace/ts-spaces/seo-quick-check/index.html`, **464,697 bytes, 5,714 lines**, modified 2026-12-18 03:47:03. Every anchor in §2–§3 was confirmed in the mirror by mechanical grep/sed as well as by the inspection's chunked read. Where the two disagree, §7 says so.
- **Mirror SHA note (honest):** the mirror file's own SHA-256 is `b5f802cefc30014ea74710e93ea94aafada97088a260930ab886bee0f9244849`, which differs from the manifest's content SHA `a14d4828…`. The manifest SHA is the build's content SHA (source standard), not a hash of the mirrored file — the two are not expected to match. Cite the manifest SHA (`a14d4828…`) as the build identity, not the mirror file hash.
- **Version label gap (recorded honestly, same as Hours 44–56):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89 and the public link still serves v89 — this build is preview-only until re-shared with Ayoub's approval. Do not cite any other v-number until a version marker exists in the build.
- **Line-number note:** line numbers below come from the mirror (`wc -l` 5,714) and agree with the Researcher's mirror line numbers for the AI row (3243, 3271–3275, 3282) and the honesty stack (1358–1365). The inspection read the build in chunks and its absence claim for `gbpLine`/`aiMentionLine` rested on chunked reads ("probable"); this spec upgrades that to **confirmed** by byte-level grep over the whole mirror file (0 hits for each id, §5). **The apply-hour Builder must still re-ground line numbers against the then-live build and must not apply by line number alone — anchor on the `gbpLine` id (or, if it is still absent, on the `noChangeLine` id per §5) and on the low-score render set verbatim.**
- **Sample state (inspection + latest captured audit `audits/2026-12-18T03-47-22Z-363147491/document-text.txt`, nav 200, mobile overflow 0px):** Sunrise Bakery, 60/100, Grade C, 26 checks (4 to fix · 10 to improve · 12 already good), area shares 53 + 14 + 18 + 15 = 100, verdict "OK, but Google is missing you. Fix the 2 things below first.", "60 → about 74 once your free fixes are done." The AI row appears in the rendered Detailed checks "Already good" tier with ✓ and the full `aiPassCopy` text. The rendered honesty line reads "26 checks" (JS overwrite from `checks.length`).
- **Absence-evidence caveat (honest, and stronger than the inspection's):** the mirror greps in this spec ARE byte-level (`grep -c` over the whole 5,714-line file): `aiMentionLine` 0, `gbpLine` 0, "done-for-you"/"done for you" 0, "$149"/"$299" 0 (the last two as a combined `149|299` count 0), "Another tool will give you a different number" (Hour 55) 0, "Everything above is free and stays free" (Hour 54) 0. Absence for those strings is confirmed by grep, not probable. The inspection's one gap was that it had no shell/grep, so its absence claims rested on chunked reads — corrected here by grep (§5, §7 item 6).

## 2. The change — exact old text / new text (verbatim)

The change touches exactly two places: one static paragraph and one render set. Nothing else.

### 2a. The new paragraph — directly after the Hour 56 GBP line

**Location:** the verdict card's honesty-line stack. The honesty lines today, in order, verbatim (static text; the fourth, sixth, seventh and eighth are set/emptied at render — see §3):

1. `id="honestyLine"` — Hour 28 line: "This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to." (static placeholder; runtime overwrite sets it from `checks.length` — see §3.)
2. Hour 33 "doesn't check" line: "This audit doesn't check your rankings, traffic or backlinks. A brand-new site has none of those yet — those numbers live in Search Console, free, once people start visiting."
3. Hour 38 third honesty line: "A perfect score would still mean no visitors on day one — the score says Google can read your page, not that anyone is searching for it."
4. `<p class="score-honesty-line" id="thinPageLine" hidden></p>` — Hour 39 thin-page line (empty, hidden in static HTML).
5. Hour 43 "Do this first" line: "Do this first: start with fix 1 below — it wins back the most points. Then re-check your site and watch the score move."
6. `<p class="score-honesty-line" id="guessedTopicLine" hidden></p>` — Hour 46 guessed-topic line (empty, hidden in static HTML).
7. `<p class="score-honesty-line" id="lowScoreLine" hidden></p>` — Hour 51 low-score line (empty, hidden in static HTML).
8. `<p class="score-honesty-line" id="noChangeLine" hidden></p>` — Hour 52 no-change line (empty, hidden in static HTML; **has landed** — see §5).

**New paragraph** (verbatim — copy exactly, including the em-dash and the single quotes around 'Does AI name you?'; empty in static HTML, `hidden` attribute present, no new CSS, the `.score-honesty-line` style already applies):

```html
        <p class="score-honesty-line" id="aiMentionLine" hidden></p>
```

Inserted directly after the Hour 56 GBP line (`id="gbpLine"`), inside the same score block, before the "What happens next" strip. **Anchor on the `gbpLine` id verbatim, not on a line number** — the queue ahead will shift lines. **Adjacency note:** the new line is a separate paragraph — do not merge it into the GBP line, and do not reword the GBP line. The two lines are siblings: Hour 56 says the profile mark is a reminder, not a grade; this line says the AI pass is access, not a mention. **If `gbpLine` is still absent at apply time** (it is absent now, §5), insert directly after the no-change line (`id="noChangeLine"`) — the place where gbpLine will go — so that when GBP lands it slots in directly before this line and the final order is no-change → GBP → aiMention (§0 call 3, §5).

**No `aiMentionLine` exists today.** Byte-level grep over the whole mirror: 0 hits. The apply-hour Builder re-verifies by grep before applying.

### 2b. The render set — next to the low-score render set in `renderResults`

Add, next to the `lowScoreLine` render set (see §3), the following (double-quoted JS string, matching the existing low-score render style — the copy contains single quotes around 'Does AI name you?' and an apostrophe-free body, so double quotes are safe):

```js
if (checks.some(function(c){return /AI assistants can read this page/i.test(c.label) && c.status === "pass";})) { $("aiMentionLine").hidden = false; $("aiMentionLine").textContent = "This row only says AI assistants can read your page — not whether they mention your business when someone asks. That takes asking them yourself, over days; the 'Does AI name you?' section below gives you the exact questions."; } else { $("aiMentionLine").hidden = true; $("aiMentionLine").textContent = ""; }
```

**Behaviour:** the line is shown and filled ONLY when the checks contain a row labelled "AI assistants can read this page" with status `"pass"` — the same condition as the row passing. Otherwise it is hidden and its text is cleared, so a later audit on the same page load never leaves a stale line showing. When the AI row is blocked (fail) the line stays hidden — the Hour 23 badge and note already cover the blocked case. When robots.txt could not be read (row "not checked") the line stays hidden — the row itself already says "nothing is scored either way". When the row is absent the line stays hidden and the page is byte-identical to before. No new fetch, no new check row, no score or points change (the row already carries weight 0), no new input, no email, no account, no signup, no link, no promise, no date. It does not move with the score and does not change with it — it is true whenever the AI row passes, which is the point. The line never appears in the $49 report or the free report (it is a page line, not a report line — the reports already carry the AI row itself).

**Why this exact form:**
- Same pattern as the Hour 51 low-score line: hidden empty paragraph, JS-filled only when the condition holds, cleared otherwise. The sample audit (60/100, Grade C) DOES prove it — the sample's AI row passes (else branch, mirror line 3282), so the condition holds on the sample, unlike Hour 51's conditional line.
- The status test is load-bearing (§0 call 2): the not-checked label shares the same prefix, so a label-only test would wrongly show the line on a not-checked audit.
- The text is a fixed string with no interpolation, so no quoting hazard beyond the single quotes handled by double quotes above. The em-dash is the Researcher's exact copy — keep it.
- Rendered text (verbatim): `This row only says AI assistants can read your page — not whether they mention your business when someone asks. That takes asking them yourself, over days; the 'Does AI name you?' section below gives you the exact questions.`
- The line deliberately does NOT say the assistants will mention the business once the fixes are done — being allowed in is necessary, not enough, and no fix on the page can make an assistant name the business.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The Hour 52 no-change line — the fallback insertion-point anchor (used only if `gbpLine` is still absent).** Static HTML (verbatim, mirror line 1365):

```html
        <p class="score-honesty-line" id="noChangeLine" hidden></p>
```

Render JS (verbatim, mirror line 3733): only when `isLive && histRec && histRec.skipped`, `hidden=false` and `textContent = 'This check found nothing new since your last check today — same score, same fixes still to do — so no new dot was added to your history. Fix something above, then re-check and the line will move.'`; otherwise `hidden=true` and `textContent=''`. The new line goes directly after the GBP line once it lands, or directly after this element if GBP has not landed yet (§0 call 3, §5).

**The low-score line's render set — the behaviour precedent.** Verbatim (mirror line 3461):

```js
  if (score < 40) { $("lowScoreLine").hidden = false; $("lowScoreLine").textContent = "A score this low is normal for a brand-new site — it is a list of missing basics, not a penalty, and not a broken site. The fixes below are small jobs, not a rebuild."; } else { $("lowScoreLine").hidden = true; $("lowScoreLine").textContent = ""; }
```

The new `aiMentionLine` render set (§2b) copies this shape exactly, with the condition swapped from `score < 40` to "checks contain an AI row with status pass". Do not copy the `score < 40` condition onto it. The render sets for the other conditional lines sit at the same place (mirror lines 3459–3460, thin-page `wc<40` and guessed-topic `topicGuessed&&wc>=40`; line 3458 sets the Hour 28 line from `checks.length`).

**The `.score-honesty-line` style — no new CSS.** Verbatim (mirror lines 876–877):

```css
.score-honesty-line{margin-top:12px;background:#fff6e6;border:2px dashed var(--sun-deep);
  border-radius:22px;padding:16px 20px;color:var(--muted);font-size:.98rem;line-height:1.55}
```

Cream `#fff6e6`, dashed sunrise-orange border — the new line reuses it exactly, like every other honesty line.

**The "What happens next" strip — the element after the stack, untouched.** Verbatim (mirror lines 1366–1370): the stack's closing `</div>` at line 1366, then `<div class="what-next" aria-labelledby="what-next-h">` and `<h3 id="what-next-h">What happens next</h3>`. The new line goes before this strip, never after it.

**The AI row — UNCHANGED this hour.** Verbatim (mirror lines 3240–3242, comment; 3243 pass copy; 3257 not-checked; 3271–3282 fail/pass):

```js
  /* AI search crawlers vs robots.txt — live audits only; the sample and
     pasted-code audits keep the pass below exactly as before. Weight 0 in
     every state, so this row never moves the score or the area shares. */
  var aiPassCopy="Nothing on your site blocks the AI assistants that answer search questions, so ChatGPT, Claude and Perplexity can all read this page. A brand-new site usually has no robots.txt file at all — that means everything is allowed, and this row is here to catch an accidental block.";
```

```js
    add(G1,"AI assistants can read this page — not checked","notchecked","We couldn't read this site's robots.txt file just now, so this row isn't checked — nothing is scored either way. Check the file yourself, or run the audit again in a minute.","",0).noIssue=true;
```

```js
      add(G1,"AI assistants can read this page","fail",
        "Something in your robots.txt file blocks an AI assistant that answers search questions — "+aiWho+" can't read this page, so "
        +(aiBlocked.length===1?"it can't show up in that assistant's answers":"they can't show up in those assistants' answers")
        +". Check the file for a stray block — often it's one line under 'User-agent: *' that was meant for something else.","",0).noIssue=true;
    }else{
      add(G1,"AI assistants can read this page","pass",
        aiPassCopy+(aiAccess.trainingBlocked?" Blocking training crawlers is your choice — it doesn't hide you from search answers.":""),"",0);
    }
  }else{
    /* no robots.txt file (404), the sample audit, or pasted code */
    if(isLive&&robots&&robots.state==="missing")aiRobots={state:"allowed"};
    add(G1,"AI assistants can read this page","pass",aiPassCopy,"",0);
  }
```

Weight **0** in every state (comment line 3240–3242, and the `0` argument in every `add` call) — the one row in the audit that is already honest about being advice, not a measurement. The Researcher's cited line numbers (3243, 3271–3275) re-verify exactly against this build; the fail copy spans 3271–3275 as cited. The row's wording, status and weight are UNCHANGED this hour; the fail copy's overstatement ("can't show up in that assistant's answers" — an assistant that cannot fetch this page can still name the business from training data, another page or a listing) is a later hour's reword, not folded into this line (Researcher open question 2).

**The Hour 23 badge and note — the blocked case's own copy, untouched.** Static HTML (verbatim, mirror lines 1322, 1327):

```html
            <p class="ai-blocked-badge" id="aiBlockedBadge" hidden></p>
            <p class="ai-score-note" id="aiScoreNote" hidden></p>
```

Render JS (verbatim, mirror lines 3428–3437):

```js
  var aiBadge=$("aiBlockedBadge"),aiNote=$("aiScoreNote");
  if(aiSearchBlocked(aiRobots)){
    aiBadge.textContent="AI search blocked — "+aiPlainNameList(aiRobots.blocked)+" can't read this page yet.";
    aiBadge.hidden=false;
    aiNote.textContent="Fixing the AI block adds no points, but it lets AI assistants read your page — the score can't show that yet.";
    aiNote.hidden=false;
  }else{
    aiBadge.hidden=true;aiBadge.textContent="";
    aiNote.hidden=true;aiNote.textContent="";
  }
```

Shown only when `aiSearchBlocked(aiRobots)`. On the common case — the row passing — nothing in the score block says what the pass does not mean; that is what this line adds. Verbatim, do not reword.

**The dashboard's "Does AI name you?" section — the section the line points to, confirmed present and accurately described.** The block is built by `aiBlockHtml` (mirror lines 4448–4472, verbatim):

```js
    var head='<div class="ai-block"><h4>Does AI name you?</h4>'
      +'<p class="ai-sub">Checked '+esc(fmtAiDate(new Date()))+' — this is what your page gives AI assistants to work with.</p>'
      +'<p class="ai-note"><b>Being allowed in is necessary, but it is not enough on its own.</b> An assistant that can read your page still needs the facts on it — that is what the fixes above give it.</p>'
      +aiDoorHtml(st)
      +robotsTesterHtml(st)
      +(built.generic?'<p class="ai-note">We couldn\u2019t tell from your page what you sell or where — the questions below are general ones. Fix the title and main headline first, then re-check.</p>':"")
      +'<p class="ai-note">Ask each question yourself in ChatGPT, Claude or Perplexity, then record what happened below. We can\u2019t see what AI assistants actually answer — they don\u2019t report back to this page.</p>';
```

and the footnote (same block):

```js
    var foot='<p class="ai-limit">This tool cannot ask ChatGPT, Claude or Perplexity for you — it has no server and no way to ask them in the background every day. That daily checking is what the big tools\u2019 $29\u2013$99 a month subscriptions pay for. Here, you ask the questions yourself, and this page gives you the exact questions, keeps the dated record, and shows the trend. Every result here is a real answer you saw yourself, with a date — never a made-up number.</p>'
```

The heading is exactly `Does AI name you?` — the line's quoted pointer matches it character for character. The section gives the owner five buyer questions (`buildAiQuestions`, mirror line 4192, returns up to 5: "Where can I find … in [city]?", "Best … in [city]?", "[name] [city] — what do they sell?", "Where can I get … near me?", "Is there a/an [type] in [city] open now?", topped up to 3 honest generic questions, never past 5), a dated answer log ("It named me" / "It did not name me" / "It named someone else instead"), and the trend. The rendered sample audit shows the heading at document-text line 402 with sub-line "Checked 18 Dec 2026 — this is what your page gives AI assistants to work with." and the "Being allowed in is necessary…" note at line 404. The section sits in the dashboard, **below** the score block in page order (source line 4453 vs score block ~1358–1365; rendered heading after the score), so the line's "section below" is accurate. **Pointer-accuracy note:** the dashboard's door line for the sample honestly says "Not checked here — this audit did not read a live robots.txt file" (inspection-confirmed) — the line points at the questions, not at a measured door result, and its wording ("gives you the exact questions") says exactly that. Verbatim, do not reword any of it.

**The sample — shows the line.** Sunrise Bakery scores 60/100 Grade C, and the sample audit takes the else branch (mirror line 3282, `isLive=false`), so the AI row passes and the condition holds. The Checker verifies this change on the sample audit; no live audit is needed to prove the line appears, though a live blocked audit and a live not-checked audit are needed to prove it hides (§6 items 2–3).

**The reports — the line never appears in them.** The $49 file builder and the free file builder use only their own line pushes. No report line is added, removed or reworded.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Score, weights 53/14/18/15, grade bands | Weights strip renders "53 + 14 + 18 + 15 = 100" (inspection + latest audit). No weight, threshold or score line is in the edited region. The AI row already carries weight 0, so this change cannot move the score. |
| Grade pill and its thresholds | Sample 60 maps to Grade C; grade thresholds unchanged. |
| Verdict sentence and its four bands | Sample verdict "OK, but Google is missing you. Fix the 2 things below first." verbatim and unchanged. |
| Report verdicts vt/vx | Unchanged; the line never appears in the $49 or free file (§3). |
| All eight existing honesty lines | §2a, verbatim; the conditional lines' render sets are untouched. The new line is a ninth (tenth once Hour 55 lands), separate paragraph — never merged into any existing line. |
| Thin-page line (Hour 39) | HTML `id="thinPageLine"` hidden/empty (§2a) and its `wc<40` render set (mirror line 3459), verbatim. |
| Guessed-topic line (Hour 46) | HTML `id="guessedTopicLine"` hidden/empty (§2a) and its `topicGuessed&&wc>=40` render set (mirror line 3460), verbatim. |
| Low-score line (Hour 51) | HTML `id="lowScoreLine"` hidden/empty (§2a) and its `score<40` render set (mirror line 3461), verbatim (§3). Hidden and empty at the sample score of 60 (inspection-confirmed). |
| No-change line (Hour 52) | HTML `id="noChangeLine"` hidden/empty (§2a) and its re-check render set (mirror line 3733), verbatim (§3). |
| "Do this first" line (Hour 43) | §2a item 5, verbatim. |
| "What happens next" strip, timelines, fold, plan | The strip follows the honesty block (§3); no line in it is touched. |
| All 7 fixes, their copy and points | Fix cards are rendered from `checks`; no fix code is in the edited region. The line labels the row, it does not change it. |
| $49 card (`#orderCard`), its wording and position at the end of the page | Untouched; no done-for-you line exists in the file (§5). |
| Drafter, topic chip, Learn 27 (cards 22–27 landed), Reviews, dashboard and its three builds, history storage | No code path shared with the honesty-line render. The dashboard Build 2 block, its five questions, its answer log and its "$29–$99" footnote stay verbatim (§3). |
| The AI row itself (wording, status, weight 0) | §3, verbatim. The fail copy's overstatement is a later hour's reword, not this one. |
| The Hour 23 badge/card and `aiScoreNote` | §3, verbatim — the blocked case keeps its own note. |
| The robots.txt tester, the sitemap and AI-robots notchecked rows | Verbatim (§3). |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised, no competitor named | The line promises nothing about Google and names no rival (no link to Mangools, Otterly, SEOmator or Ahrefs). It says the row does not answer the mention question — it does not claim the assistants will mention the business once the fixes are done. |
| No new fold item | Hour 27: the fold sequence must stop growing. The line is a score-block paragraph, not a fold item. |
| No dated line or strip | No date anywhere in the new line. |
| The HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence | Stay HELD and are NOT applied. |
| The Hour 28 line's static "27 checks" placeholder | Pre-existing (static says 27, JS sets 26 — inspection-confirmed). Do not bundle a fix into this build; it is a second change to a different paragraph. |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the five queued changes ahead of it.** It does not depend on Hour 53, the done-for-you line, Hour 54's bridge sentence, Hour 55's cross-tool line or Hour 56's GBP line landing first. Each was checked against the live build (inspection `c8a1f83c`, build 2026-12-18T03:47:21Z, SHA `a14d4828…`, build id `e24f16c2…`) by byte-level grep over the mirror:

- **Hour 53 progress sub-line — HAS LANDED in this build.** 1 hit for "slower sites can take up to a minute" by grep. It lives in the progress block, a different surface from the score block. No shared code. Its landing is what makes this the post-Hour-57 build the task named.
- **Done-for-you line — NOT landed. GATED on Ayoub's approval** (board: the offer itself is unapproved; if he says no, that queued line must NOT be applied either). 0 hits for "done-for-you"/"done for you" and 0 hits for "$149"/"$299" in the whole file by grep. It is a file line (free-report builder) — a different surface from the score block. No shared code. This change does not advertise done-for-you work and does not depend on that decision.
- **Hour 54 bridge sentence — NOT landed.** 0 hits for "Everything above is free and stays free" by grep (text from `hour-54-build-spec.md` §2). It goes directly after the "Check another website" button and directly before `#orderCard` — a different surface from the score block. No shared code.
- **Hour 55 cross-tool line — NOT landed.** 0 hits for "Another tool will give you a different number" by grep (text from `hour-55-build-spec.md` §2). It inserts after the Hour 28 line, at the START of the stack, while this change inserts after the GBP line at the END — no shared code, no ordering hazard between the two paragraphs.
- **Hour 56 GBP line — NOT landed.** 0 hits for `gbpLine` in the whole file by grep (confirmed, upgrading the inspection's chunked-read "probable" to grep-confirmed). It inserts directly after the no-change line (`id="noChangeLine"`, mirror line 1365) — the same spot this line anchors after. **Adjacency rule (the ordering the apply hour must follow):** the final stack order must be no-change → GBP → aiMention. If GBP lands first, insert this line directly after `gbpLine`. If this change somehow lands first, insert it directly after `noChangeLine` (where gbpLine will go) and the GBP line then lands directly before it. Either way the final order is identical; the apply hour must not insert this line anywhere else, and must not merge the two lines. The queue is process discipline, not a technical dependency — the surfaces are independent (score block vs progress block vs `#orderCard` vs report files). If Hours 54/55/56 never land, this line still applies unchanged — it does not need any of them.
- **Hour 49 teaser fix — HAS LANDED.** 3 hits for "all 7 fixes" by grep, including the hero teaser (mirror line 1299): "Sunrise Bakery is a sample site, not yours. Its score, all 7 fixes and 7-day plan are shown below…". It is a hero line, a different surface. No shared code.
- **Queue discipline still applies:** per the Researcher, this change queues AFTER Hour 56's GBP line (full queue: Hour 53 progress sub-line [LANDED] → done-for-you line → Hour 54 bridge sentence → Hour 55 cross-tool line → Hour 56 GBP line → this line), so the Checker verifies one change at a time.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one new empty hidden paragraph `<p class="score-honesty-line" id="aiMentionLine" hidden></p>` directly after the GBP line (or directly after the no-change line if GBP has not landed yet, per §5), and (b) one new render set next to the low-score render set (§2b). Nothing else in the file changed — no CSS added, no existing line reworded, no weight or score formula touched.
2. **Rendered line, on the sample audit** (Sunrise Bakery 60/100, Grade C — the sample's AI row passes, so this line is static-conditional on the sample and the sample DOES prove it, unlike Hour 51's conditional line): the score block shows, directly after the GBP line (or after the no-change line if GBP has not landed) and before "What happens next": `This row only says AI assistants can read your page — not whether they mention your business when someone asks. That takes asking them yourself, over days; the 'Does AI name you?' section below gives you the exact questions.` — verbatim.
3. **Line ABSENT (hidden) on a live audit where the AI row is blocked** (Hour 23 badge and `aiScoreNote` present instead) **and on one where robots.txt could not be read** (row "not checked") — the Builder picks one of each and records it. A stale line left showing after a blocked or not-checked audit is a FAIL. The not-checked case is the regression the label-only test would cause (§0 call 2) — the Checker must test it explicitly.
4. **All eight existing honesty lines intact and verbatim** (§2a), including the thin-page line's conditional behaviour on a <40-word page, the guessed-topic line's conditional behaviour on a guessed-topic page, the low-score line's conditional behaviour on an under-40 page, and the no-change line's conditional behaviour on a same-day identical re-check; the GBP line intact and verbatim once it has landed; the new line is a separate paragraph in `.score-honesty-line` style, not merged into any existing line.
5. **Sample intact** (60/100, Grade C, 26 checks 4/10/12, +6/+8, $49 once) — the score MUST still be 60, since this change takes no points and adds none (the AI row already carries weight 0); **score weights unchanged** (53/14/18/15); **the AI row unchanged** in wording, status and points on the sample audit (the line labels the row, it does not change it).
6. **"Does AI name you?" pointer accurate:** the dashboard section exists with the exact heading `Does AI name you?`, below the score block, and gives the exact questions (five buyer questions, dated answer log) — the line's pointer must be checked against the rendered dashboard, not just the source.
7. **390px:** line wraps, 0px overflow, no clipped text. The line is long (two sentences, one with a quoted section name) — check the wrap on a narrow viewport.
8. **No new input, no email/account/signup wording, no link, no promise, no date** anywhere in the new line; **$49 card wording verbatim and unchanged**; **no claim the assistants will mention the business once the fixes are done**; **no promise of a mention score or a date by which one appears**.
9. **Reports unchanged:** the $49 and free files contain no "This row only says AI assistants can read your page" line; their verdicts are byte-identical.
10. **Queue state:** Hours 53/54/55/56 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them. In particular the build must NOT introduce the done-for-you line (GATED) or the Hour 55 cross-tool line or the Hour 56 GBP line except as the queued predecessor this line anchors after. `noChangeLine` intact (landed, §5).
11. **Builder re-verified the anchors against the live artifact first** (anchor on the `gbpLine` id — or the `noChangeLine` id per §5 — and the low-score render set verbatim, not on line numbers) and re-ran the §5 absence checks by grep, since the grounding inspection's absence evidence for `gbpLine`/`aiMentionLine` rested on chunked reads, not grep (§1).

## 7. Open items / things that did not ground cleanly

1. **The sample-proves-it question — Coordinator decision needed (not a Builder improvisation).** The line shows on the sample because the sample's AI row passes — but the pass is assumed, not measured: no robots.txt is ever fetched for the sample, and the dashboard's own door line says "Not checked here" for the sample. Is showing the line on the sample right, given the sample is fictional? Points for yes: the line is about what the row's pass must not be read as, and the row does pass on the sample — the misreading the line corrects is exactly what a reader of the sample would make, and the sample is the page's trust device. Points for no: the sample's pass is a code-path default, not evidence about any real site, so a line that says "this row only says…" sits under a row that, on the sample, says nothing measured at all. Recommendation: **keep the line on the sample** (§0 call 4) — the correction belongs where the misreading happens, and the sample is where the owner first reads the pass. But the Coordinator may overrule (e.g. hide the line on `isLive=false` audits), which is a one-condition change to §2b, and the Checker must record its own verdict (§6 item 2).
2. **The fail copy's overstatement — a later hour's own reword, not this one.** The blocked-row text says the assistant "can't show up in that assistant's answers", but an assistant that cannot fetch this page can still name the business from training data, another page or a listing. Recommended: a later hour's own reword of the fail copy (mirror lines 3271–3275), not folded into this line — it changes a check row's wording, needs its own Checker, and the blocked case already has the Hour 23 badge and note to verify against. (Researcher open question 2.)
3. **Ten honesty lines under the score — later-hour review item, not a defect.** After this lands the score block carries ten `.score-honesty-line` paragraphs (nine once Hour 56 lands first, ten once Hour 55 lands first — the counts depend on queue order): five always visible (Hour 28, Hour 55 cross-tool, Hour 33, Hour 38, Hour 43) plus five conditional (thin-page, guessed-topic, low-score, no-change, GBP) plus this one — six conditional once this lands. Most owners still see five, since the conditional lines only appear when their condition holds — but a local owner on a re-check of a thin, guessed-topic, low-scoring page with a passing AI row could see all ten at once. Same concern as Hour 51's open question 6, Hour 55's open question 2 and Hour 56's open question 3: if the Coordinator wants a cap, a later hour can revisit the score block as a whole, not by cutting this line. (Researcher open question 3. Count note: the Researcher's "ten" counts the queued Hour 55 and Hour 56 lines as landed; this build has eight today — the apply-hour Builder re-counts by id.)
4. **Same sentence in the free/$49 report files? (Researcher open question 4.)** Recommended: no this hour. The AI row itself is already in the reports with its fix text; the label belongs on the page, in front of the score, where the owner reads the grade. Same answer as Hour 51's open question 4, Hour 55's open question 4 and Hour 56's open question 4.
5. **The dashboard footnote's "$29–$99 a month" range (Researcher open question 5) — not this change.** Checked this hour, it still holds (Otterly Lite €29, SEOmator Starter $49, Growth $99), but the market now runs wider (Mangools Pro $34.90–$49, Ahrefs custom prompts from $50, Brand Radar Index $199, all-platforms $699). The footnote is not wrong, but a later hour could reword it to "tens of dollars a month" or name the range it actually covers. Not this change — the dashboard is untouched.
6. **Inspection discrepancy on absence — resolved by grep, recorded here.** The grounding inspection reported `gbpLine`/`aiMentionLine` absent on the strength of chunked reads of the score HTML and the `analyze()` honesty code ("probable"). The mirror grep (0 hits for each id across the whole 5,714-line file) confirms the absence. The verdict in §5 (NOT landed) rests on the grep, not on the inspection's impression.
7. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26 (inspection-confirmed). Flagged by Checkers of Hours 48, 49, 51, 52 and 56, and by this hour's inspection. Do not bundle a fix into this build — it is a second change to a different paragraph block. (The inspection's recommended modification #2 suggests fixing it; NOT adopted here — it is outside this change's scope, and the Coordinator decides it as its own one-line change.)
8. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T03:47:21–22Z + SHA-256 `a14d4828…` + build id `e24f16c2-4bb2-4aa5-8f21-48a3d926fb22`, not by a v-number. The board calls the public link v89 and the public link still serves v89; the apply-hour Builder should re-ground against the then-live build.
9. **Public link state not verified by this inspection.** The inspection used the captured harness audit (2026-12-18T03:47:22Z), not a live-browser or public-link load. This build is preview-only until re-shared with Ayoub's approval. Do not claim the public link shows it.
10. **No `$49` download has ever been captured.** Checker item 9 stays source-level unless a live download capture is possible in the apply hour.
11. **No live-browser render was performed in this spec's grounding.** The rendered (post-JS) honesty-line count and conditional-line visibility in a real audit were not observed live by the inspection; the Checker verifies them live in the apply hour (§6 items 2–4, 6–7). The inspection's evidence is the captured audit document-text plus source, which is sufficient to ground a one-line conditional change but not to prove the on-screen behaviour.

## 8. Sources

- Researcher: `hidden_files/hour-57-competitors-research.md` (one concrete change, queued after Hour 56's GBP line; open questions 1–6 carried in §0/§5/§7).
- Board: `hidden_files/team-board.md` (Hour 57 entry; queue: Hour 53 progress sub-line → done-for-you line → Hour 54 bridge sentence → Hour 55 cross-tool line → Hour 56 GBP line → this line).
- Live ground: inspection `c8a1f83c-b43e-4328-b59f-8da795e3dfce` (build 2026-12-18T03:47:21Z, SHA `a14d4828…`, build id `e24f16c2-4bb2-4aa5-8f21-48a3d926fb22`); mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (5,714 lines, 464,697 bytes, modified 2026-12-18 03:47:03; manifest `.space-build/manifest.json` built 2026-12-18T03:47:21Z, same SHA); latest captured audit `audits/2026-12-18T03-47-22Z-363147491/document-text.txt` (nav 200, mobile overflow 0px).
- Prior art: Hour 56 spec (`hour-56-build-spec.md`) — style model, and its GBP line is the queue neighbour this line anchors after (§5); Hour 55 spec (`hour-55-build-spec.md`) — its cross-tool line is queued ahead (§5); Hour 54 spec (`hour-54-build-spec.md`) — its bridge sentence is queued ahead (§5); Hour 53 spec (`hour-53-build-spec.md`) — style model, and its progress sub-line has landed in this build (§5); Hour 51 spec (`hour-51-build-spec.md`) — the conditional hidden-line + render-set shape this change copies.
