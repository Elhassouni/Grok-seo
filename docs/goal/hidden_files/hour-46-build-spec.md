# Hour 46 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 46 (second hour of the Hours 45–48 block). **Date:** Thursday 2026-12-17.
**Topic:** What makes a good audit, deeper — the guessed topic (Researcher: `hour-46-audit-quality-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one conditional honesty line (`id="guessedTopicLine"`, `.score-honesty-line` style, directly after the Hour 39 thin-page line), shown only when the topic came from a weak rung of `detectTopic`. Requires `detectTopic` to return a provenance flag only — no fallback-order change, no score/weights/fixes/price change, no new input.

## 0. Judgement call the Builder made — read this first

The Researcher's file contains two statements that point in different directions on one edge case, and the spec below resolves it explicitly so the Coordinator can overrule it in one word:

- Finding 5: "a thin page that also falls back to 'Your Service' shows the thin line only — the thin line already says the content checks are all measuring one missing thing, which covers the guess there too."
- Behaviour §(3): the new line "removes `hidden` and sets the text ONLY when `topicGuessed` is true" — with no `wc` condition mentioned.

The spec implements **finding 5**: the guessed-topic line fires only when `topicGuessed` is true **and** `wc>=40` (i.e. the thin-page line is not showing). On a thin guessed-topic page the owner sees the thin line only; on a wordy guessed-topic page they see the guessed-topic line only. The two lines are siblings that never both fire. If the Coordinator wants both lines on a thin guessed page, the apply-hour change is one clause — drop `&&wc>=40` from §2c. Do not improvise the other way in the apply hour.

One further note: the inspection that grounded this spec suggested surfacing the guessed flag in the topic chip ("We guessed your page is about: …"). That is **not** adopted — the Researcher explicitly lists the chip reword under "EXPLICITLY NOT BUILT" (deferred to a later hour; the line corrects the chip in context). The chip text stays verbatim this hour.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `c4ed875a-1c06-4803-be05-514a2251b084` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id (`566b3d7c`) or its verdict — all anchors below were re-grounded by this inspection and by the local mirror.
- **Live build in the bundle:** built **2026-12-17T16:14:57Z** (`.space-build/manifest.json`) / **2026-12-17T16:14:59Z** (`.space-build-cvm/manifest.json`), content SHA-256 `447cf8b44b6033febb494db1b2b6a2ddcba94527ea82305e9eac1cdc9a5f1c13`, current build id `e228df9c-87d8-4443-ae52-8a818fd861b0`. The board calls this build **v80** (Legend / Imran review landed 16:14); the mirror is 458,800 bytes, modified 2026-12-17 16:14:49.
- **Version label gap (recorded honestly, same as Hours 44–45):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA; the board's v80 label is the sprint record's name for the same build. Do not cite any other v-number until a version marker exists in the build.
- **Line-number note:** the inspection read `.space-build-cvm/index.html` (8,341 lines); the local mirror `~/workspace/ts-spaces/seo-quick-check/index.html` is 5,974 lines with the same content. Line offsets differ between the two copies (the CVM copy carries a runtime wrapper; e.g. `detectTopic` is mirror 3327 vs CVM 5049). Both sets are cited below (mirror first, build-copy second). **The apply-hour Builder must re-ground line numbers against the then-live build and must not apply by line number alone — anchor on the unique code text.**
- **Sample state (inspection audit):** Sunrise Bakery, 60/100, Grade C, 26 checks (4 to fix / 10 to improve / 12 already good), exactly one visible `#siteUrl`. No hardcoded 60 or 26 in the code — score and check count are computed by `analyze()`.

## 2. The change — exact old text / new text (verbatim)

The change touches exactly three places. Nothing else.

### 2a. The new paragraph — directly after the thin-page line

**Location:** mirror line **1482**; build-copy line **1483**. The four `.score-honesty-line` paragraphs today (mirror 1479–1482; build-copy 1480–1483) are, verbatim:

1. `id="honestyLine"` — Hour 36 honest counts (text overwritten at render from `checks.length`, mirror 3772 / CVM 5513).
2. Hour 33 "doesn't check" line (no id).
3. Hour 38 third honesty line ("A perfect score would still mean no visitors on day one…", no id).
4. `<p class="score-honesty-line" id="thinPageLine" hidden></p>` — Hour 39 thin-page line.

**New paragraph** (verbatim — copy exactly, including the `hidden` attribute; no new CSS, the `.score-honesty-line` style at mirror 876–877 already applies):

```html
        <p class="score-honesty-line" id="guessedTopicLine" hidden></p>
```

Inserted directly after the thin-page line, inside the same score block, before the closing `</div>` and the "What happens next" strip (`<div class="what-next" …>` follows immediately after, mirror 1485). **Adjacency warning — Hour 43:** Hour 43's queued "Do this first" line is specced for this exact same insertion point (directly after the thin-page line, `.score-honesty-line` style). If Hour 43 lands first, this paragraph goes directly after Hour 43's line instead — the stack order becomes thin-page → Do-this-first → guessed-topic. Same element, same style, different id and text; no textual conflict, but the apply-hour Builder must re-ground the insertion point and not insert between the thin-page line and Hour 43's line.

### 2b. The provenance flag — `detectTopic` returns `{topic, guessed}`

**Location:** mirror lines **3327–3340**; build-copy lines **5049–5063**. The function as it stands (verbatim, mirror copy):

```js
function detectTopic(p,url){
  var slug="";
  try{slug=new URL(url).pathname}catch(e){}
  var slugWords=significant(slug.replace(/[-_/]/g," ").replace(/\.(html?|php|aspx?)$/i,""));
  if(slugWords.length>=2)return titleCase(slugWords.slice(0,4).join(" "));
  var h1Words=significant(p.h1s[0]||"");
  if(h1Words.length>=2)return titleCase(h1Words.slice(0,4).join(" "));
  var seg=(p.title||"").split(/[|\-–—:]/)[0];
  var segWords=significant(seg);
  if(segWords.length>=1)return titleCase(segWords.slice(0,4).join(" "));
  if(slugWords.length===1)return titleCase(slugWords[0]);
  return "Your Service";
}
```

**New function** (verbatim — copy exactly; every return becomes an object; the fallback order and every string returned are unchanged):

```js
function detectTopic(p,url){
  var slug="";
  try{slug=new URL(url).pathname}catch(e){}
  var slugWords=significant(slug.replace(/[-_/]/g," ").replace(/\.(html?|php|aspx?)$/i,""));
  if(slugWords.length>=2)return {topic:titleCase(slugWords.slice(0,4).join(" ")),guessed:false};
  var h1Words=significant(p.h1s[0]||"");
  if(h1Words.length>=2)return {topic:titleCase(h1Words.slice(0,4).join(" ")),guessed:false};
  var seg=(p.title||"").split(/[|\-–—:]/)[0];
  var segWords=significant(seg);
  if(segWords.length>=1)return {topic:titleCase(segWords.slice(0,4).join(" ")),guessed:segWords.length===1};
  if(slugWords.length===1)return {topic:titleCase(slugWords[0]),guessed:true};
  return {topic:"Your Service",guessed:true};
}
```

**Why this exact form:**
- "Guessed" is true for exactly the three weak rungs the Researcher names: (a) first title segment with exactly one significant word (`segWords.length===1`), (b) single-word slug, (c) the `"Your Service"` fallback. A topic from a slug or H1 with ≥2 significant words, or a title segment with ≥2 significant words, returns `guessed:false`.
- The fallback order is **not** changed (slug → H1 → title segment → single slug → fallback). Only the return shape changes.
- Note the rung order matters for the flag: the single-word slug rung is only reached when the title segment yields zero significant words (the title-segment rung returns on `>=1`), so a one-word title segment and a one-word slug can never both claim the same audit — the flag is unambiguous.
- `significant()` (mirror 3029; STOP list mirror 3028, including `home`, `welcome`, `page`, `website`, `site`, `best`, `top`, `new`, words ≤2 chars dropped) is untouched.

**The caller — `analyze()`, mirror line 3540 (inside `function analyze(html,url,label,isLive,isSample,robots,sitemap,pageHeaders){`, mirror 3537).** `detectTopic` has exactly one caller in the build (verified by full-file scan: only the definition and this line match). Old line, verbatim:

```js
  var topic=detectTopic(p,url),kw=topic.toLowerCase();
```

New line, verbatim:

```js
  var topicInfo=detectTopic(p,url),topic=topicInfo.topic,topicGuessed=topicInfo.guessed,kw=topic.toLowerCase();
```

`topic` stays a plain string everywhere downstream, so every use of it — the topic rows (mirror 3615, 3634, 3657, 3660), the chip (mirror 3767 / CVM 5500), the drafter calls, the intent classifier, the "Topic detected" report lines (mirror 3813, 5277, 5310) — is byte-identical. No other line needs to change for the flag to exist.

### 2c. The render set — in `analyze()`, directly after the thin-page set

**Location:** mirror line **3773**; build-copy lines **5514–5516**. The thin-page set as it stands (verbatim, mirror copy):

```js
  if(wc<40){$("thinPageLine").hidden=false;$("thinPageLine").textContent="This page has only "+wc+" words Google can read — write what you sell first, then re-check. The content checks below are all measuring that one missing thing.";}else{$("thinPageLine").hidden=true;$("thinPageLine").textContent="";}
```

**New lines, inserted directly after it** (verbatim — copy exactly; the `topic==="Your Service"` branch picks the fallback text, otherwise the single-word text with the real topic interpolated):

```js
  if(topicGuessed&&wc>=40){$("guessedTopicLine").hidden=false;$("guessedTopicLine").textContent=topic==="Your Service"?"We couldn't tell what this page is about, so we used 'Your Service' as a stand-in — the topic checks below are grading that guess, not your business. Write one clear sentence about what you sell, then re-check.":"We guessed your page is about '"+topic+"' from one word in your page address or title — if that's wrong, the topic checks below are grading the wrong thing. Write one clear sentence about what you sell, then re-check.";}else{$("guessedTopicLine").hidden=true;$("guessedTopicLine").textContent="";}
```

**Why this exact form:**
- Same pattern as the thin-page line: hidden element, text set at render, `hidden` removed only when the condition holds; the `else` branch clears both, so a re-check that finds a strong topic hides the line again by itself.
- `&&wc>=40` is the §0 decision (finding 5): on a thin guessed page only the thin line shows. `wc` is already in scope in `analyze()` (the thin-page set on the same line uses it).
- The fallback text names `'Your Service'` in single quotes inside a double-quoted JS string; the single-word text interpolates the real topic (`'"+topic+"'`), e.g. "Cakes". The topic is title-cased significant words, so no apostrophe or quote can break the string.
- Rendered fallback text: `We couldn't tell what this page is about, so we used 'Your Service' as a stand-in — the topic checks below are grading that guess, not your business. Write one clear sentence about what you sell, then re-check.`
- Rendered single-word text (topic "Cakes"): `We guessed your page is about 'Cakes' from one word in your page address or title — if that's wrong, the topic checks below are grading the wrong thing. Write one clear sentence about what you sell, then re-check.`

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The topic rows the line refers to — untouched in wording, status and points.** G1 address row (mirror 3615): "Address doesn't mention the topic", warn 5. G2 title rows (mirror 3634): "Title never says '"+kw+"'", fail 12. Description (mirror 3643): "Description doesn't mention the topic", warn 6. H1 (mirror 3648): "Main heading doesn't match the topic", warn 9. G3 coverage (mirror 3657): "Page text barely mentions '"+kw+"'", fail 11. G3 opening (mirror 3660): "Topic missing from the opening", warn 7. Up to 23 points of fail weight (12 + 11) can rest on the invented phrase — the line labels that, it does not change it.

**The drafter guard — untouched.** Mirror 3397 / CVM 5123, inside `draftTitles` → `add()`: `if(topic==="Your Service"&&t.indexOf(topic)>-1)return;` (paired with the `name==="Your Business"` guard). The drafter still refuses to build copy around the placeholder; this spec does not touch the drafter, its thin message, or its guard.

**The topic chip — untouched.** HTML `<span class="topic-chip" id="topicChip"></span>` (mirror 1451 / CVM 1452); JS mirror 3767 / CVM 5500: `$("topicChip").textContent="We read your page as being about: "+topic;`. The chip keeps saying "We read your page as being about: Your Service" on a guessed audit this hour — the line below the score corrects it in context. The chip reword is a later hour's change.

**The sample — never shows the line.** `SAMPLE_URL="https://sunrisebakery.example/birthday-cakes"` (mirror 5769 / CVM 8084): slug `/birthday-cakes` → `slugWords` = ["birthday","cakes"] (2 significant words) → first rung → `{topic:"Birthday Cakes",guessed:false}`. The sample audit therefore renders byte-identical apart from the hidden paragraph. The Checker cannot verify this change on the sample (see §7 item 1).

**The reports — the line never appears in them.** The $49 file builder ("Topic detected: "+topic, mirror 5277) and the free file builder (mirror 5310) and the page "Topic detected" line (mirror 3813) use only the `topic` string, which is unchanged. No report line is added, removed or reworded.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| `detectTopic` fallback order and returned strings | §2b: order slug → H1 → title segment → single slug → fallback; every returned string identical, only the return shape changes. |
| Score, weights 53/14/18/15, grade bands | Score strip "53 + 14 + 18 + 15 = 100" (mirror 1937); grade thresholds (mirror 3700). No weight, threshold or score line is in the edited region. |
| All four existing honesty lines | Mirror 1479–1482 / CVM 1480–1483, verbatim; the Hour 36 line's runtime overwrite (mirror 3772 / CVM 5513) is untouched. The new line is a fifth, separate paragraph — never merged into any existing line. |
| Thin-page line (Hour 39) | HTML mirror 1482 / CVM 1483 and JS mirror 3773 / CVM 5514–5516, verbatim. The `wc<40` gate is reused, not reworded. |
| "What happens next" strip, timelines, fold, plan | The strip follows the honesty block (mirror 1485); no line in it is touched. |
| All 7 fixes, their copy and points | Fix cards are rendered from `checks` by `fixCardHtml`; no fix code is in the edited region. |
| $49 card (`#orderCard`), its wording and position at the end of the page | Card heading "Get the full report — $49" (mirror 1634), button `#btnUnlock` (mirror 1646). Untouched. |
| Drafter, its thin message, its `"Your Service"` guard | Mirror 3397 / CVM 5123, verbatim. |
| Topic chip text | Mirror 3767 / CVM 5500, verbatim. |
| History storage, dashboard, Builds 1–3, Learn 21, Reviews, share button | No code path shared with `detectTopic` or the honesty-line render. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl` (mirror 1398 / CVM 1399). |
| No ranking promised | The line promises nothing about Google; it names the guess and the one fix (write one clear sentence), then a re-check. |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the five queued changes ahead of it.** It does not depend on Hour 41, 42, 43, 44 or 45 landing first. Each was checked against the live build (mirror grep + inspection full-file scan of all 8,341 CVM lines):

- **Hour 41 bullets rewrite** — NOT landed. The $49 card still carries the old four bullets (CVM 1640–1643: "All 7 fixes in one file, each with copy-paste fixes" / "Your Google preview…" / "Your 7-day plan, one small task a day" / "Every check, pass or fail, in the same file"). Card copy is page HTML; `detectTopic`/`analyze()` never read it. No shared code.
- **Hour 42 confirmation line** — NOT landed. Full-file scan found no confirmation line and no distinct post-unlock confirmation text (the only nearby wording is the re-check prompt). It would touch page DOM under `#btnUnlock` and display logic in/around `downloadFullReport()`. No shared code with `detectTopic` or the honesty-line render.
- **Hour 43 "Do this first" line** — NOT landed. No literal "Do this first" string in the build (closest: fix-card flag "Start here — this one matters most ↓", CVM 5936, a different surface). **Adjacency only:** Hour 43's line is specced for the same insertion point (directly after the thin-page line). If it lands first, this line goes after it (§2a). No shared code, no textual conflict — but the apply-hour Builder must re-ground the insertion point.
- **Hour 44 "START HERE" file line** — NOT landed. No literal "START HERE" string in the build; the report builders contain no such line. It touches the $49 file builder before `fixes.forEach`; this change touches no file builder. No shared code.
- **Hour 45 dated-return rework** — NOT landed. `nextCheckLineFor` still returns the 7-day line: `"Check again on "+fmtNextCheckDate(last.d)+" — that's when your 7-day plan finishes. Come back then and watch the line move."` (mirror 4342 / CVM 6054). It touches dashboard history and the report files' `ncLine` splice; this change touches `detectTopic`/`analyze()` only. No shared code. (The inspection notes the dated-return *mechanism* exists with no in-code attribution to Hour 45 — the mechanism predates the rework; the rework itself, the +1-month wording, has not landed.)
- **None of the five has landed**, so there is also no ordering hazard from their text.
- **Queue discipline still applies:** per the board, this change queues AFTER Hour 45's rework (which queues after Hour 44's line) so the Checker verifies one change at a time. The apply-hour Builder re-grounds the function (line numbers may shift if earlier builds land first) and applies this spec on the then-current file. If Hours 41–45 never land, this line still applies unchanged — it does not need any of them.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one new hidden paragraph `id="guessedTopicLine"` directly after the thin-page line (after Hour 43's line if that landed first), (b) `detectTopic` returning `{topic,guessed}` with the same order and strings, (c) one changed caller line in `analyze()`, (d) one new render set directly after the thin-page set. Nothing else in the file changed.
2. **Rendered line, fallback case (the sample cannot prove this — see §7 item 1):** on a live audit of a real page whose title/H1/slug give no ≥2-word topic (e.g. a fresh builder page titled "Home" with H1 "Welcome", expecting the `"Your Service"` fallback), the score block shows, directly after the thin-page line's position and before "What happens next": `We couldn't tell what this page is about, so we used 'Your Service' as a stand-in — the topic checks below are grading that guess, not your business. Write one clear sentence about what you sell, then re-check.` — verbatim.
3. **Single-word case verified separately if a live page can be found:** one-word title segment ("Cakes | Sunrise Bakery") or one-word slug ("/cakes"), expecting: `We guessed your page is about 'Cakes' from one word in your page address or title — if that's wrong, the topic checks below are grading the wrong thing. Write one clear sentence about what you sell, then re-check.` — verbatim, with the real topic filled in.
4. **Thin-page interaction (§0 decision):** on a <40-word guessed-topic page, only the thin-page line shows (guessed-topic line hidden); on a ≥40-word guessed-topic page, only the guessed-topic line shows. If the Coordinator overruled the `&&wc>=40` gate, both lines show on the thin page instead — the Checker must verify whichever behaviour the Coordinator chose.
5. **Line ABSENT (hidden) on the sample audit** (Sunrise Bakery 60/100, Grade C, topic "Birthday Cakes") and on any audit whose topic came from a ≥2-word slug/H1/title segment — sample byte-identical apart from the hidden paragraph.
6. **All four existing honesty lines intact and verbatim** (mirror 1479–1482 / CVM 1480–1483), including the thin-page line's conditional behaviour on a <40-word page; the new line is a separate paragraph in `.score-honesty-line` style, not merged into any existing line.
7. **Sample intact** (60/100, Grade C, 26 checks, 2 free +6/+8, $49 once); **score weights unchanged** (53/14/18/15); **all topic-dependent rows unchanged** in wording, status and points on the guessed-topic audit (the line labels the rows, it does not change them — the 12-pt title fail and 11-pt coverage fail still stand on the guessed topic).
8. **390px:** line wraps, 0px overflow, no clipped text.
9. **No new input, no email/account/signup wording, no link, no promise, no date** anywhere in the new line; **$49 card wording verbatim and unchanged**; **topic chip text verbatim and unchanged** ("We read your page as being about: …") on both the sample and the guessed-topic audit.
10. **Reports unchanged:** the $49 and free files contain no `guessedTopicLine` and no new line; their "Topic detected" line is byte-identical.
11. **Queue state:** Hour 41/42/43/44/45 queued lines intact if they landed first (Hour 43's line, if present, sits directly before this one); if not landed, still 0 hits — this build must not introduce any of them.

## 7. Open items / things that did not ground cleanly

1. **Sample cannot verify this change — Coordinator decision needed (not a Builder improvisation).** The sample's topic ("Birthday Cakes", 2-word slug) is a strong rung, so the line never shows on the sample by design. The Checker needs a real guessed-topic page (a live audit, or a page whose title/H1/slug give no ≥2-word topic) to verify items 2–4. Recommendation: **keep the sample as it is** — a demo bakery with a clear topic should not show a guessed-topic line. Do not weaken the sample's title/slug to force the line to appear.
2. **`&&wc>=40` gate (§0).** The Researcher's finding 5 and behaviour §(3) disagree on thin guessed pages; this spec follows finding 5 (thin line only). One-clause change if the Coordinator wants both lines. The Checker must verify whichever behaviour was chosen (item 4).
3. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite (mirror 3772 / CVM 5513) sets it from `checks.length`, so the rendered sample says 26. The inspection recommends fixing the placeholder separately (change to "26 checks" or drop the hard-coded count). Do not bundle it into this build — it is a second change to the same paragraph.
4. **Imran board header says "describes live v78" (pre-existing known defect).** The live build is the 16:14 build the board calls v80. One-line fix, already queued; not this spec.
5. **Line-number offsets differ between copies (§1).** Mirror 5,974 lines vs build-copy 8,341 lines, same content SHA. The apply-hour Builder must anchor on unique code text, not line numbers, and record which copy it grounded against.
6. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-17T16:14:57–59Z + SHA-256 `447cf8b4…f1c13`, not by a v-number. The board calls it v80; the apply-hour Builder should re-ground against the then-live build.
7. **Public link state not verified.** The bundle contains no public-link fetch, so whether the public link serves this build or the older v73 is not established here (board: still v73, not re-shared).
8. **No `$49` download has ever been captured.** Checker item 10 stays source-level unless a live download capture is possible in the apply hour.
9. **Chip reword deferred (Researcher OQ5, carried).** The chip still says "We read your page as being about: Your Service" with full confidence on a guessed audit; this line corrects it in context. A later hour that rewords the chip should keep this line as well — the line names the consequence (the rows grade the guess), which the chip alone cannot say.

## 8. Sources

- Researcher: `hidden_files/hour-46-audit-quality-research.md` (one concrete change, queued after Hour 45; finding 5 vs §(3) resolved in §0 above).
- Board: `hidden_files/team-board.md` (Hour 46 entry; queue: Hour 41 bullets → Hour 42 confirmation line → Hour 43 "Do this first" line → Hour 44 "START HERE" file line → Hour 45 dated-return rework → this change).
- Live ground: inspection `c4ed875a-1c06-4803-be05-514a2251b084` (build-copy line numbers) + mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (5,974 lines, 458,800 bytes, mtime 2026-12-17 16:14:49Z; mirror line numbers), both built 2026-12-17T16:14:57–59Z, SHA-256 `447cf8b4…f1c13`.
- Prior art: Hour 39 thin-page line (live, mirror 1482/3773); Hour 43 spec (`hour-43.md`) — its "Do this first" line shares this insertion point; Hour 45 spec (`hour-45-build-spec.md`) — style model for this spec, and its `nextCheckLineFor` rework is confirmed NOT landed (7-day wording still present, mirror 4342).
