# Hour 51 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 51 (third hour of the Hours 49–52 block). **Date:** Thursday 2026-12-17.
**Topic:** Low-score panic — "is my site broken, or is the tool lying?" (Researcher: `hour-51-reddit-pains-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one conditional honesty line (`id="lowScoreLine"`, `.score-honesty-line` style, directly after the Hour 46 guessed-topic line), shown only when the audited page scores under 40. No score/points/price/input change; no new fetch, link, email or signup.

## 0. Judgement calls the Builder made — read this first

Four calls, each one-word-overridable by the Coordinator:

1. **Threshold is `<40` exactly as the Researcher wrote it.** The 40–59 band already carries reassurance in its report verdict ("these are copy-and-settings fixes, not a rebuild" — Researcher finding 3, mirror line 3204; this inspection did not re-quote that phrase verbatim, so the apply-hour Builder confirms it when grounding). The threshold question (<40 vs <60) stays **OPEN** for a later hour — do not widen the condition silently in the apply hour. If the Coordinator wants 40–59 covered too, the copy needs rewording ("A score in this range…"), so it is a separate decision, not a one-number change.
2. **The stale verdict sentence is NOT bundled.** "Fix the 2 things below first" appears in all four verdict bands (see §1). Rewording it (e.g. "Start with fix 1 below") is a separate one-line fix in a later hour. This build touches only the new line.
3. **Thin-page line and low-score line CAN both show.** Unlike Hour 46's `&&wc>=40` gate (thin line only on a thin guessed page), the two conditions here are independent: `wc<40` fires the thin line, `score<40` fires this line. A thin under-40 page shows both — the thin line says the content checks measure one missing thing, this line says the score is not a penalty. That is intended, not a defect. If the Coordinator wants mutual exclusion, the apply-hour change is one clause — add `&&wc>=40` to §2b. Do not improvise the other way in the apply hour.
4. **The line does NOT go into the report files.** Neither the $49 file nor the free file gets this line. The reports already carry the under-40 verdict "Effectively invisible — but fixable", and the panic happens on the page, in front of the red pill, not in the file (Researcher open question 4, recommendation: no this hour).

One further note: the inspection worker that grounded this spec recommended applying the Hour 47–51 queue as a single combined copy-only edit. That is **not** adopted — the board's queue discipline is one change at a time with two-Checker sign-off each, and Hour 50's done-for-you line is gated on Ayoub's approval. This spec covers the Hour 51 line only.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `fe25a398-1d8d-4043-a225-0b7ec9613819` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id or its verdict — all anchors below were re-grounded by this inspection.
- **Live build in the bundle:** built **2026-12-17T21:51:52.432432607+00:00** (`.space-build/manifest.json`) / **2026-12-17T21:51:53.595959039+00:00** (`.space-build-cvm/manifest.json`, same `source_standard_sha256`), content SHA-256 **`8b1950d9e6c90aec946dffe6db53a6eb055b186395d71e32b6f23b72d0045914`**, current build id **`e55cc911-7d5e-4582-957f-44b902028202`**. Canonical `index.html` is **5,428 lines**. This is the build the task named as the post-Hour-51 build (Hour 46's guessed-topic line landed) — verified, not assumed.
- **Version label gap (recorded honestly, same as Hours 44–46):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA; the board calls the public link v89 and this preview build is the Hour 51 build. Do not cite any other v-number until a version marker exists in the build.
- **Line-number note:** the inspection read `.space-build/index.html` (5,428 lines) in paged reads; the Researcher's mirror (`~/workspace/ts-spaces/seo-quick-check/index.html`) was 430,019 bytes at research time and is a build behind. Line offsets differ between copies. **The apply-hour Builder must re-ground line numbers against the then-live build and must not apply by line number alone — anchor on the unique code text.**
- **Sample state (inspection audit):** Sunrise Bakery, 60/100, Grade C (teaser shows `<b>60</b>/100`; Learn article 2 states "The sample audit on the tool scores 60 out of 100, Grade C" and "the two free fixes in the sample are worth +6 and +8 points: about +14 together, taking the sample from 60 to about 74"). No hard-coded 60 or 26 in the code — score and check count are computed by `analyze()`. The computed sample score was not executed by the inspection; 60/100 Grade C is inferred from the teaser, Learn article 2 and the grade thresholds (§3).
- **Absence-evidence caveat (honest):** the inspection subagent had no grep/shell search tool, so absence claims in §5 rest on paged visual reads, with a few 50KB-truncated chunk tails not individually re-read. Confidence for absence is "probable", not confirmed. The apply-hour Builder re-verifies the §5 absences by grep before applying.

## 2. The change — exact old text / new text (verbatim)

The change touches exactly two places. Nothing else.

### 2a. The new paragraph — directly after the guessed-topic line

**Location:** the verdict card's honesty-line stack. The six `.score-honesty-line` paragraphs today, in order, verbatim (static text; the first, fourth and sixth are set/emptied at render — see §3):

1. `id="honestyLine"` — Hour 36 honest counts: "This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to." (static placeholder; runtime overwrite sets it from `checks.length` — see §3.)
2. Hour 33 "doesn't check" line: "This audit doesn't check your rankings, traffic or backlinks. A brand-new site has none of those yet — those numbers live in Search Console, free, once people start visiting."
3. Hour 38 third honesty line: "A perfect score would still mean no visitors on day one — the score says Google can read your page, not that anyone is searching for it."
4. `<p class="score-honesty-line" id="thinPageLine" hidden></p>` — Hour 39 thin-page line (empty, hidden in static HTML).
5. Hour 43 "Do this first" line: "Do this first: start with fix 1 below — it wins back the most points. Then re-check your site and watch the score move."
6. `<p class="score-honesty-line" id="guessedTopicLine" hidden></p>` — Hour 46 guessed-topic line (empty, hidden in static HTML). It is the **last** honesty line in the verdict card, immediately after the "Do this first" line and before the closing `</div>` of the verdict card, followed by the "What happens next" and "If Google doesn't show your pages yet" blocks.

**New paragraph** (verbatim — copy exactly, including the `hidden` attribute; no new CSS, the `.score-honesty-line` style already applies):

```html
        <p class="score-honesty-line" id="lowScoreLine" hidden></p>
```

Inserted directly after the guessed-topic line, inside the same score block, before the closing `</div>` and the "What happens next" strip. **Adjacency note:** the guessed-topic line is the last line in the stack, so there is no later queued line competing for this insertion point — but the apply-hour Builder must still re-ground the insertion point, since Hours 47–50 may have landed first and shifted lines (their lines live on other surfaces, so the stack order itself is unaffected — see §5).

### 2b. The render set — in `analyze()`, directly after the guessed-topic set

**Location:** inside `function analyze(html,url,label,isLive,isSample,robots,sitemap,pageHeaders){`. The guessed-topic set as it stands (verbatim, from the inspection):

```js
if(topicGuessed&&wc>=40){$("guessedTopicLine").hidden=false;$("guessedTopicLine").textContent=topic==="Your Service"?"We couldn't tell what this page is about, so we used 'Your Service' as a stand-in — the topic checks below are grading that guess, not your business. Write one clear sentence about what you sell, then re-check.":"We guessed your page is about '"+topic+"' from one word in your page address or title — if that's wrong, the topic checks below are grading the wrong thing. Write one clear sentence about what you sell, then re-check.";}else{$("guessedTopicLine").hidden=true;$("guessedTopicLine").textContent="";}
```

**New lines, inserted directly after it** (verbatim — copy exactly; the condition is the same `score<40` test the grade pill already uses):

```js
if(score<40){$("lowScoreLine").hidden=false;$("lowScoreLine").textContent="A score this low is normal for a brand-new site — it is a list of missing basics, not a penalty, and not a broken site. The fixes below are small jobs, not a rebuild.";}else{$("lowScoreLine").hidden=true;$("lowScoreLine").textContent="";}
```

**Why this exact form:**
- Same pattern as the thin-page and guessed-topic lines: hidden element, text set at render, `hidden` removed only when the condition holds; the `else` branch clears both, so a re-check that scores 40 or more hides the line again by itself.
- `score` is already in scope in `analyze()` — it is the variable the grade pill and verdict sentence read (see §3). No new variable, no new function.
- The text is a fixed string (no interpolation), so no quoting hazard. The em-dashes are the Researcher's exact copy — keep them.
- Rendered text (verbatim): `A score this low is normal for a brand-new site — it is a list of missing basics, not a penalty, and not a broken site. The fixes below are small jobs, not a rebuild.`
- The line says the SCORE is not a penalty — a property of the number, not a diagnosis of the site. It does not claim the site has no manual action, which the tool cannot check (Researcher open question 5). Do not widen the wording without a manual-action check the tool does not run.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The score variable — held at render time in `analyze()`.** The score is a weighted pass/warn/fail percentage, computed in `analyze()` (verbatim, from the inspection):

```js
checks.forEach totalW+=c.weight; earned+=c.weight*(status==='pass'?1:status==='warn'?0.45:0);
var score=totalW?Math.round(earned/totalW*100):0;
```

`score` is a plain number in `analyze()` scope. The grade pill, the verdict sentence and this line's render set all read that same `score` — there is no separate score variable and no second computation to keep in sync.

**The grade and the grade pill — the `<40` band this line matches.** (verbatim, from the inspection):

```js
var grade=score>=85?"A":score>=70?"B":score>=55?"C":score>=40?"D":"F";
gradeEl.textContent='Grade '+grade; gradeEl.className='grade-pill'+(score>=85?' good':score<40?' bad':'');
```

Only ≥85 gets `good`, only <40 gets `bad`; 40–84 gets the default (amber) pill with no extra class. The dashboard render duplicates the same ≥85 good / <40 bad logic. The sample's 60 maps to C (55–69). **Do not touch the thresholds or the pill logic** — this line reuses the existing `score<40` test, it does not add a band.

**The verdict sentence — `#verdictSentence`, bands 80/60/40 (NOT the 85/60/40 bands of vt/vx).** (verbatim, from the inspection):

- score≥80: "Your site is in good shape, Google can find and understand it."
- score≥60: "OK, but Google is missing you. Fix the 2 things below first."
- score≥40: "Your site is hard for Google to read. Fix the 2 things below first."
- under 40: "Google is struggling to understand your site at all. Fix the 2 things below first."

The under-40 verdict is the stale sentence the Researcher flagged: it ends "Fix the 2 things below first" — the same stale "2 free fixes" family as Hour 49's hero teaser. **Verbatim and unchanged this hour** (see §0 call 2). The new line sits directly under the score, above the verdict sentence's band text in reading order — it frames the verdict, it does not replace it.

**The report verdicts — vt/vx, bands 85/60/40, used in the downloadable report text, NOT in `#verdictSentence`.** (verbatim, from the inspection):

- ≥85: vt "Strong page — now it's about authority".
- ≥60: vt "Close — a few fixes from competing" / vx "The foundation is there... Fix the 7 fixes below first..."
- ≥40: vt "Google can see you, but has little reason to rank you" / vx "...Start with the 2 free fixes below."
- under 40: vt **"Effectively invisible — but fixable"** / vx "Right now Google has almost nothing to rank... Work through the 7 fixes below first..."

The under-40 vt/vx are **verbatim and unchanged** this hour. The 40–59 band's "these are copy-and-settings fixes, not a rebuild" line (Researcher finding 3, mirror line 3204) was **not re-quoted verbatim by this inspection** — the apply-hour Builder confirms it when grounding; it is not touched either way.

**The thin-page set — untouched, and the precedent for the condition pattern.** Shown only when `wc<40` (verbatim behaviour from the inspection). `wc` is already in scope in `analyze()`.

**The Hour 36 honest-counts runtime overwrite — untouched.** `honestyLine` is overwritten at runtime to "This score is our own measure of your page — "+checks.length+" checks, all run on this one page. ..." (dynamic count, vs the static "27 checks" placeholder). The static "27 checks" vs rendered 26 mismatch is pre-existing (see §7 item 3); do not bundle a fix into this build.

**The sample — never shows the line.** Sunrise Bakery scores 60/100 Grade C, so `score<40` is false and the line stays hidden. The sample audit therefore renders byte-identical apart from the hidden paragraph. The Checker cannot verify this change on the sample (see §7 item 1).

**The reports — the line never appears in them.** The $49 file builder and the free file builder use only the vt/vx strings (§3 above), which are unchanged. No report line is added, removed or reworded (§0 call 4).

**"penal" — 0 hits.** The inspection saw no occurrence of the substring "penal" anywhere in the inspected source sections (including "penalty"/"penalised" forms). Closest related wording is Learn article 14 "That is normal, not a punishment." and Learn article 2 "It does not mean the site is broken." — both in Learn, not next to the score. Absence is "probable" per §1 (no grep available in the inspection); the apply-hour Builder re-verifies by grep.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Score, weights 53/14/18/15, grade bands | Score strip "53 + 14 + 18 + 15 = 100"; grade thresholds `85/70/55/40` (§3). No weight, threshold or score line is in the edited region. |
| Grade pill and its thresholds | `gradeEl.className='grade-pill'+(score>=85?' good':score<40?' bad':'')` (§3), verbatim. |
| Verdict sentence and its four bands | §3, verbatim — including the stale "Fix the 2 things below first" in all four bands (separate fix, §0 call 2). |
| Report verdicts vt/vx, incl. under-40 "Effectively invisible — but fixable" | §3, verbatim. |
| All six existing honesty lines | §2a, verbatim; the Hour 36 line's runtime overwrite is untouched. The new line is a seventh, separate paragraph — never merged into any existing line. |
| Thin-page line (Hour 39) | HTML `id="thinPageLine"` hidden/empty (§2a) and its `wc<40` render set, verbatim. |
| Guessed-topic line (Hour 46) | HTML `id="guessedTopicLine"` hidden/empty (§2a) and its `topicGuessed&&wc>=40` render set (§2b), verbatim. |
| "Do this first" line (Hour 43) | §2a item 5, verbatim. |
| "What happens next" strip, timelines, fold, plan | The strip follows the honesty block; no line in it is touched. |
| All 7 fixes, their copy and points | Fix cards are rendered from `checks`; no fix code is in the edited region. The line labels the score, it does not change it — no row is softened or skipped on a low score (the severity tiers already order them). |
| $49 card (`#orderCard`), its wording and position at the end of the page | Untouched; Hour 48's "Yours to keep" line has not landed (§5). |
| Drafter, topic chip, Learn 21, Reviews, dashboard and its three builds, history storage | No code path shared with the honesty-line render. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised | The line promises nothing about Google; it names what the score is not and the one fact (the fixes are small jobs), then the fixes below do the work. |
| No new fold item | Hour 27: the fold sequence must stop growing. The line is a score-block paragraph, not a fold item. |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the four queued changes ahead of it.** It does not depend on Hour 47, 48, 49 or 50 landing first. Each was checked against the live build (inspection `fe25a398`, build 2026-12-17T21:51:52Z, SHA `8b1950d9…`):

- **Hour 47 failed-read error reword** — NOT landed. The live failed-read error is still the OLD text verbatim: "We couldn't read that page from its link — the site may block outside readers, need a login, or be down. Check the link is right and the page is public, then try again in a minute." (FAQ version: "It said my page couldn't be read. Why? Some sites block outside readers, sit behind a login, or are temporarily down..."). It lives in the audit submit handler's `.catch` / `showError` / `#formError` — a different surface from the score block. No shared code.
- **Hour 48 "Yours to keep" line** — NOT landed. No "Yours to keep" anywhere in the inspected source (closest: hand-off "the download is yours straight away" and order card "your free audit stays yours whether you buy or not"). It lives in `#orderCard`, directly after the "$49 once" line — a different surface from the score block. No shared code.
- **Hour 49 teaser line** — NOT landed. The hero sample teaser still reads "Sunrise Bakery is a sample site, not yours. Its score, 2 free fixes and 7-day plan are shown below" — "all 7 fixes" occurs elsewhere (hand-off, order bullets, How-it-works Step 4) but NOT in the hero teaser. It is one static line in the hero — a different surface from the score block. No shared code.
- **Hour 50 done-for-you line** — NOT landed. No done-for-you line anywhere in the inspected source. It is a file line (report builders) — a different surface from the score block. No shared code. **GATED on Ayoub's approval** (board: the offer itself is unapproved; if he says no, that queued line must NOT be applied either). This change does not advertise done-for-you work and does not depend on that decision.
- **None of the four has landed**, so there is also no ordering hazard from their text.
- **Queue discipline still applies:** per the Researcher and the board, this change queues AFTER Hour 47's failed-read error reword (which queues after Hour 46's guessed-topic line, now landed) so the Checker verifies one change at a time. The queue is process discipline, not a technical dependency — the surfaces are independent (score block vs `#formError` vs `#orderCard` vs hero teaser vs report files). If Hours 47–50 never land, this line still applies unchanged — it does not need any of them.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one new hidden paragraph `id="lowScoreLine"` directly after the guessed-topic line, (b) one new render set in `analyze()` directly after the guessed-topic set. Nothing else in the file changed.
2. **Rendered line, under-40 audit (the sample cannot prove this — see §7 item 1):** on a live audit of a real low-scoring page (a fresh builder page titled "Home" with H1 "Welcome" — the same page Hour 46's Checker needs — expecting a score under 40 on most runs), the score block shows, directly after the guessed-topic line's position and before "What happens next": `A score this low is normal for a brand-new site — it is a list of missing basics, not a penalty, and not a broken site. The fixes below are small jobs, not a rebuild.` — verbatim.
3. **Line ABSENT (hidden) on the sample audit** (Sunrise Bakery 60/100, Grade C) and on any audit scoring 40 or more — sample byte-identical apart from the hidden paragraph. The red "bad" pill must NOT appear on the sample (60 ≥ 40).
4. **Thin-page interaction (§0 call 3):** on a <40-word under-40 page, BOTH the thin-page line and the low-score line show (independent conditions). If the Coordinator overruled the independence call, only one shows — the Checker must verify whichever behaviour the Coordinator chose.
5. **Guessed-topic interaction:** on a ≥40-word guessed-topic page scoring under 40, the guessed-topic line AND the low-score line both show (both conditions hold, different lines, different text). On a ≥40-word guessed-topic page scoring 40 or more, only the guessed-topic line shows.
6. **All six existing honesty lines intact and verbatim** (§2a), including the thin-page line's conditional behaviour on a <40-word page and the guessed-topic line's conditional behaviour on a guessed-topic page; the new line is a separate paragraph in `.score-honesty-line` style, not merged into any existing line.
7. **Sample intact** (60/100, Grade C, 26 checks, 2 free +6/+8, $49 once); **score weights unchanged** (53/14/18/15); **all rows unchanged** in wording, status and points on the under-40 audit (the line labels the score, it does not change it); **grade pill and verdict sentence verbatim and unchanged** on both the sample and the under-40 audit (under-40 verdict still ends "Fix the 2 things below first" — stale, but a separate fix).
8. **390px:** line wraps, 0px overflow, no clipped text.
9. **No new input, no email/account/signup wording, no link, no promise, no date** anywhere in the new line; **$49 card wording verbatim and unchanged**; **no "penal" claim about the site itself** — the line says the score is not a penalty, it does not claim the site has no manual action.
10. **Reports unchanged:** the $49 and free files contain no `lowScoreLine` and no new line; their under-40 verdict "Effectively invisible — but fixable" is byte-identical.
11. **Queue state:** Hour 47/48/49/50 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them.
12. **Builder re-verified the anchors against the live artifact first** (anchor on the guessed-topic line's HTML and render-set text verbatim, not on line numbers) and re-ran the §5 absence checks by grep, since this spec's absence evidence is "probable" (§1).

## 7. Open items / things that did not ground cleanly

1. **Sample cannot verify this change — Coordinator decision needed (not a Builder improvisation).** The sample scores 60/100, so the line never shows on the sample by design. The Checker needs a real low-scoring page (a fresh builder page titled "Home" with H1 "Welcome", the same page Hour 46's Checker needs, scores under 40 on most runs) to verify items 2–5. Recommendation: **keep the sample as it is** — a demo bakery scoring 60 should not show a low-score line. Do not weaken the sample's title, slug or content to force the line to appear.
2. **Threshold — under 40 only (§0 call 1).** The 40–59 band already says "not a rebuild" in its report verdict, so it needs this line less. If the Coordinator wants 40–59 covered too, the threshold is one number in the same condition — but the copy would need rewording ("A score in this range…"), so it is a separate decision, not a silent widening.
3. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26. Do not bundle a fix into this build — it is a second change to the same paragraph.
4. **Stale "Fix the 2 things below first" in the verdict sentence (all four bands, §3) — separate one-line fix, NOT bundled.** Same stale "2 free fixes" family as Hour 49's hero teaser. Recommended: a later hour rewords it (e.g. "Start with fix 1 below"), not folded into this change — this hour's line is conditional and the verdict sentence is not.
5. **Honesty-line stack is growing — later-hour review item, not a defect.** After this lands the score block carries **seven** `.score-honesty-line` paragraphs: four always visible (Hour 36 honest counts, Hour 33 "doesn't check", Hour 38 perfect-score, Hour 43 "Do this first") plus three conditional (Hour 39 thin-page, Hour 46 guessed-topic, this low-score line). Most owners still see four, since the conditional lines only appear when their condition holds. Same concern as Hour 46's open question 2 and the Researcher's open question 6: if the Coordinator wants a cap, a later hour can revisit the score block as a whole, not by cutting this line.
6. **"Not a rebuild" 40–59 report-verdict phrase not re-quoted verbatim by this inspection.** The Researcher cites it at mirror line 3204; the inspection's vx quotes for the ≥40 band were truncated ("...Start with the 2 free fixes below."). The apply-hour Builder confirms the phrase when grounding; it is untouched either way.
7. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-17T21:51:52–53Z + SHA-256 `8b1950d9…5914` + build id `e55cc911-7d5e-4582-957f-44b902028202`, not by a v-number. The board calls the public link v89; the apply-hour Builder should re-ground against the then-live build.
8. **Public link state not verified.** The bundle contains no public-link fetch, so whether the public link serves this build or an older one is not established here (board: v89, re-shared 21:10; this build landed 21:51 and is preview-only until re-shared).
9. **No `$49` download has ever been captured.** Checker item 10 stays source-level unless a live download capture is possible in the apply hour.
10. **No live-browser render was performed in this spec's grounding.** The rendered (post-JS) honesty-line count, grade pill and guessed-topic line visibility in a real audit were not observed by the inspection; the Checker verifies them live in the apply hour (items 2–5).

## 8. Sources

- Researcher: `hidden_files/hour-51-reddit-pains-research.md` (one concrete change, queued after Hour 47's failed-read error reword; open questions 1–6 carried in §0/§7).
- Board: `hidden_files/team-board.md` (Hour 51 entry; queue: Hour 46 guessed-topic line → Hour 47 failed-read error reword → Hour 48 "Yours to keep" line → Hour 49 teaser line → Hour 50 done-for-you line, GATED on Ayoub's approval).
- Live ground: inspection `fe25a398-1d8d-4043-a225-0b7ec9613819` (build 2026-12-17T21:51:52Z, SHA `8b1950d9…`, 5,428 lines; build id `e55cc911-7d5e-4582-957f-44b902028202`).
- Prior art: Hour 46 spec (`hour-46-build-spec.md`) — style model, and its guessed-topic line is the insertion-point anchor; Hour 39 thin-page line (live); Hour 43 "Do this first" line (live); Hour 47 spec (`hour-47-build-spec.md`), Hour 48 spec (`hour-48-build-spec.md`), Hour 49 spec (`hour-49-build-spec.md`), Hour 50 spec (`hour-50-build-spec.md`) — queue-independence evidence in §5.
