# Hour 55 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 55 (third hour of the Hours 53–56 block). **Date:** Friday 2026-12-18.
**Topic:** Cross-tool score disagreement — "Three tools, three different scores — which one do I trust?" (Researcher: `hour-55-reddit-pains-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new static honesty-line paragraph, no id, no JS, no CSS, directly after the Hour 28 honesty line (`id="honestyLine"`), before the Hour 33 "doesn't check" line. Always visible on every audit, including the sample. No score/points/price/input change; no new fetch, link, email or signup.

## 0. Judgement calls the Builder made — read this first

Three calls, each one-word-overridable by the Coordinator:

1. **The line is fully static — no id, no `hidden`, no render set.** Unlike Hour 51's low-score line (conditional, JS-filled), this line is true on every audit: the owner compares tools regardless of the score. It follows the shape of the Hour 38 third honesty line (also no id, always visible). Do not add an id or a condition in the apply hour — a condition would hide the line exactly when the owner needs it (after running a second tool).
2. **The stale static "27 checks" placeholder in the Hour 28 line is NOT bundled.** The inspection's recommended modification (change the static text to "26 checks") is recorded in §7 item 3 and NOT adopted: it is a second change to the same paragraph, and the render JS already corrects the count to `checks.length` (26) on every audit. The apply-hour Builder must not reword the Hour 28 line, merge the new line into it, or touch its count.
3. **The line does NOT go into the report files.** Neither the $49 file nor the free file gets this line. The comparison happens on the page, in front of the score, not in the file; the reports already carry the verdicts (Researcher open question 4, recommendation: no this hour).

One further note: the inspection subagent had no grep/search tool, so the absence findings in §5 rest on targeted reads, not a byte-exhaustive full-file search (see §1). The apply-hour Builder re-verifies the §5 absences by grep before applying.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `6086035e-e8aa-4e4b-978f-76d296e2e378` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id or its verdict — all anchors below were re-grounded by this inspection.
- **Live build in the bundle:** built **2026-12-18T01:48:51.168610459+00:00** (`.space-build/manifest.json`) / **2026-12-18T01:48:52.434866084+00:00** (`.space-build-cvm/manifest.json`, same `source_standard_sha256`), content SHA-256 **`f479a256d0c72ae427897cb6f0205b3b5a560d88062d0219b61efcc1097268c6`**, current build id **`f4d8e185-7166-4ae3-9d6b-e5d9b1b69080`**. This is the build the task named as the current build (Hour 55 build) — verified, not assumed.
- **Version label gap (recorded honestly, same as Hours 44–46 and 51):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89. Do not cite any other v-number until a version marker exists in the build.
- **Line-number note:** the inspection read the built `index.html` in paged reads; the Researcher's mirror (`~/workspace/ts-spaces/seo-quick-check/index.html`) was 431,357 bytes at research time and is a build behind (post-Hour-54 build c3b06b46, SHA `57a06fce…`). Line offsets differ between copies. **The apply-hour Builder must re-ground line numbers against the then-live build and must not apply by line number alone — anchor on the Hour 28 line's text verbatim.**
- **Sample state (inspection audit):** Sunrise Bakery, 60/100, Grade C; rendered counts 4 to fix + 10 to improve + 12 already good = 26 checks (9 + 6 + 8 + 3 across the four groups). The weights strip is JS-generated: static HTML has only `<span id="scoreHowLine">How your score is worked out</span>`; JS sets it to `'How your score is worked out: ' + roundedShares.join(' + ') + ' = 100'`, and the latest captured audit (2026-12-18T01:48:52Z) renders "How your score is worked out: 53 + 14 + 18 + 15 = 100" with areas What Google reads on your page 53, How quick and easy your site is to use 14, What your pages say about your business 18, Links and trust 15.
- **Absence-evidence caveat (honest):** the inspection had no grep/search tool, so absence claims in §5 rest on targeted reads of the honesty block, the render/report JS, the sample data and the file tail — not a byte-exhaustive full-file search. Three mid-file spans (CSS ~lines 61–1049, Learn articles ~lines 2320–2800, and part of the robots-tester code ~lines 4200–4600) were not read line-by-line, though neither string would plausibly live there. Confidence for absence is "probable", not confirmed. The apply-hour Builder re-verifies the §5 absences by grep before applying.

## 2. The change — exact old text / new text (verbatim)

The change touches exactly one place. Nothing else.

### 2a. The new paragraph — directly after the Hour 28 honesty line

**Location:** the verdict card's honesty-line stack. The honesty lines today, in order, verbatim (static text; the first, fourth, sixth and seventh are set/emptied at render — see §3):

1. `id="honestyLine"` — Hour 28 line: "This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to." (static placeholder; runtime overwrite sets it from `checks.length` — see §3.)
2. Hour 33 "doesn't check" line: "This audit doesn't check your rankings, traffic or backlinks. A brand-new site has none of those yet — those numbers live in Search Console, free, once people start visiting."
3. Hour 38 third honesty line: "A perfect score would still mean no visitors on day one — the score says Google can read your page, not that anyone is searching for it."
4. `<p class="score-honesty-line" id="thinPageLine" hidden></p>` — Hour 39 thin-page line (empty, hidden in static HTML).
5. Hour 43 "Do this first" line: "Do this first: start with fix 1 below — it wins back the most points. Then re-check your site and watch the score move."
6. `<p class="score-honesty-line" id="guessedTopicLine" hidden></p>` — Hour 46 guessed-topic line (empty, hidden in static HTML).
7. `<p class="score-honesty-line" id="lowScoreLine" hidden></p>` — Hour 51 low-score line (empty, hidden in static HTML; **has landed** — see §5).

**New paragraph** (verbatim — copy exactly, including the em-dashes; no id, no `hidden` attribute, no new CSS, the `.score-honesty-line` style already applies):

```html
        <p class="score-honesty-line">Another tool will give you a different number for the same page — each tool checks different things and weights them differently. Compare the fixes they agree on, and track this score against itself.</p>
```

Inserted directly after the Hour 28 honesty line (`id="honestyLine"`), inside the same score block, before the Hour 33 "doesn't check" line and before the "What happens next" strip. **Anchor on the Hour 28 line's text verbatim** ("This score is our own measure of your page —"), not on a line number — the Researcher's mirror line 1357 is a build behind and the queue ahead will shift lines further. **Adjacency note:** the new line is a separate paragraph — do not merge it into the Hour 28 line, and do not reword the Hour 28 line. The two lines are siblings: Hour 28 says the score is ours, this line says the other tool's number will differ.

**No render set.** There is no JS to add: the paragraph is static HTML, always visible, exactly like the Hour 38 third honesty line. It does not move with the score and does not change with it — it is true whenever the owner compares tools, which is the point.

**Why this exact form:**
- Same pattern as the Hour 38 third honesty line: static paragraph, no id, always visible. The sample audit (60/100, Grade C) DOES prove it — unlike Hour 51's conditional line, this one renders on every audit including the sample.
- The text is a fixed string with no interpolation, so no quoting hazard. The em-dashes are the Researcher's exact copy — keep them.
- Rendered text (verbatim): `Another tool will give you a different number for the same page — each tool checks different things and weights them differently. Compare the fixes they agree on, and track this score against itself.`
- The line says tools measure different things — both can be right. It does not claim our score is the correct one or that other tools are wrong, and it names no competitor.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The Hour 28 line — static HTML and runtime overwrite, both untouched.** Static (verbatim, from the inspection):

```html
<p class="score-honesty-line" id="honestyLine">This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to.</p>
```

Render JS overwrites it on every audit (verbatim, from the inspection):

```js
$("honestyLine").textContent="This score is our own measure of your page — "+checks.length+" checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to.";
```

The sample audit builds 26 checks, so the rendered line reads "26 checks" while the static source still says "27". The static "27 checks" vs rendered 26 mismatch is pre-existing (see §7 item 3); do not bundle a fix into this build. **Preservation requirement from the inspection:** keep the JS behaviour that sets the count from `checks.length` — it is the only thing making the displayed count (26) correct; do not "fix" the count by hard-coding 26 in the static HTML without also keeping the dynamic update, or live audits with a different check count would go stale again.

**The conditional hidden lines — untouched, and the contrast with this change.** Their render sets (verbatim behaviour from the inspection):

- `thinPageLine` shown only if word count < 40, text: "This page has only '+wc+' words Google can read — write what you sell first, then re-check. The content checks below are all measuring that one missing thing." (sample has 133 words, so hidden/empty in the sample render).
- `guessedTopicLine` shown only if `topicGuessed && wc>=40`, text: "We guessed your page is about '"+topic+"' from one word in your page address or title — if that's wrong, the topic checks below are grading the wrong thing. Write one clear sentence about what you sell, then re-check." (or a "Your Service" stand-in variant).
- `lowScoreLine` shown only if `score < 40`, text: "A score this low is normal for a brand-new site — it is a list of missing basics, not a penalty, and not a broken site. The fixes below are small jobs, not a rebuild." (sample score 60, so hidden/empty).

This change adds no condition and no render set — it is static, unlike all three. Do not copy their hidden/JS pattern onto it.

**The weights strip — untouched, and the recipe the new line points at in spirit, not in text.** Static HTML has only `<span id="scoreHowLine">How your score is worked out</span>`; JS sets it to `'How your score is worked out: ' + roundedShares.join(' + ') + ' = 100'`, rendering "53 + 14 + 18 + 15 = 100" (see §1). The new line does not name the weights — the Researcher considered and rejected the variant "…Judge a score by what it checked: ours is the 53/14/18/15 split below" because it duplicates the strip on the same page and makes the line longer and harder to read on a phone. If the Coordinator prefers the explicit pointer to the weights, it is a one-phrase swap in the same line, not a new change.

**The sample — shows the line.** Sunrise Bakery scores 60/100 Grade C, and this line is static and always visible, so the sample DOES prove it (unlike Hour 51's conditional line). The Checker verifies this change on the sample audit; no live second-tool run is needed.

**The reports — the line never appears in them.** The $49 file builder and the free file builder use only the vt/vx strings, which are unchanged. No report line is added, removed or reworded (§0 call 3).

**"Another tool" — 0 hits.** The inspection found no line with the exact text "Another tool will give you a different number" in the honesty block, render JS, report-text builders, sample data, or file tail. The closest wording is the Hour 28 line's own "No outside tool can see how Google rates you, so we never claim to." Absence is "probable" per §1 (no grep available in the inspection); the apply-hour Builder re-verifies by grep.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Score, weights 53/14/18/15, grade bands | Weights strip renders "53 + 14 + 18 + 15 = 100" (§1/§3). No weight, threshold or score line is in the edited region. |
| Grade pill and its thresholds | Sample 60 maps to Grade C; grade thresholds unchanged (Hour 51 spec §3, `85/70/55/40`). |
| Verdict sentence and its four bands | Verbatim and unchanged; the stale "Fix the 2 things below first" in all four bands is a separate fix, not bundled (§7 item 4). |
| Report verdicts vt/vx | Unchanged; the line never appears in the $49 or free file (§0 call 3). |
| All seven existing honesty lines | §2a, verbatim; the Hour 28 line's runtime overwrite is untouched. The new line is an eighth, separate paragraph — never merged into any existing line. |
| Thin-page line (Hour 39) | HTML `id="thinPageLine"` hidden/empty (§2a) and its `wc<40` render set, verbatim. |
| Guessed-topic line (Hour 46) | HTML `id="guessedTopicLine"` hidden/empty (§2a) and its `topicGuessed&&wc>=40` render set, verbatim. |
| Low-score line (Hour 51) | HTML `id="lowScoreLine"` hidden/empty (§2a) and its `score<40` render set, verbatim. |
| "Do this first" line (Hour 43) | §2a item 5, verbatim. |
| "What happens next" strip, timelines, fold, plan | The strip follows the honesty block; no line in it is touched. |
| All 7 fixes, their copy and points | Fix cards are rendered from `checks`; no fix code is in the edited region. The line labels the comparison, it does not change the score — no row is softened or skipped. |
| $49 card (`#orderCard`), its wording and position at the end of the page | Untouched; no "Yours to keep" line was found by the inspection (see §5). |
| Drafter, topic chip, Learn 21, Reviews, dashboard and its three builds, history storage | No code path shared with the honesty-line render. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised, no competitor named | The line promises nothing about Google and names no rival ("no 'Semrush says…'"). It says tools measure different things — both can be right. |
| No new fold item | Hour 27: the fold sequence must stop growing. The line is a score-block paragraph, not a fold item. |
| No dated line or strip | No date anywhere in the new line. |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the queued changes ahead of it.** It does not depend on Hour 52, Hour 53, the done-for-you line or Hour 54's bridge sentence landing first. Each was checked against the live build (inspection `6086035e`, build 2026-12-18T01:48:51Z, SHA `f479a256…`):

- **Hour 51 low-score line — HAS LANDED.** `lowScoreLine` EXISTS as an empty hidden `<p id="lowScoreLine">` in the static HTML, with its `score<40` render set. The Researcher's queue said it "applies this hour" — it has. It lives in the same honesty-line stack but at the END of it (after the guessed-topic line), while this change inserts after the FIRST line — no shared code, no ordering hazard between the two paragraphs. The apply-hour Builder re-grounds the stack order first, since the stack now has seven paragraphs.
- **Hour 52 no-change line — NOT landed.** `noChangeLine` does NOT exist: no such element in the honesty block and no reference to it in the inspected render JS (which references only `honestyLine`, `thinPageLine`, `guessedTopicLine` and `lowScoreLine`). It is a score-block line on a different surface position from this change's insertion point; no shared code.
- **Hour 53 progress sub-line — NOT verified landed.** The inspection was not asked to check the progress block, and its absence was not established by this inspection — the apply-hour Builder confirms its state by grep when grounding. It lives in the progress block, a different surface from the score block. No shared code.
- **Done-for-you line — NOT verified landed.** The inspection found no done-for-you line in the inspected source (and no "Yours to keep" line either, see §4). It is a report-file line, a different surface from the score block. **GATED on Ayoub's approval** (board: the offer itself is unapproved; if he says no, that queued line must NOT be applied either). This change does not advertise done-for-you work and does not depend on that decision.
- **Hour 54 bridge sentence — NOT verified landed.** The inspection was not asked to check it, and its absence was not established by this inspection — the apply-hour Builder confirms its state by grep when grounding. It is a bridge sentence, not a score-block paragraph. No shared code.
- **None of the still-queued lines shares the insertion point** (directly after the Hour 28 line). The only line that could ever compete for this spot is the Hour 28 line itself, which is untouched.
- **Queue discipline still applies:** per the Researcher and the board, this change queues AFTER Hour 54's bridge sentence (full queue: Hour 51 low-score line → Hour 52 no-change line → Hour 53 progress sub-line → done-for-you line → Hour 54 bridge sentence → this line), so the Checker verifies one change at a time. The queue is process discipline, not a technical dependency — the surfaces are independent (score block vs progress block vs `#orderCard` vs report files). If Hours 52–54 never land, this line still applies unchanged — it does not need any of them.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one new static paragraph directly after the Hour 28 honesty line, with no id and no `hidden` attribute. Nothing else in the file changed — no JS added, no CSS added, no existing line reworded.
2. **Rendered line, on the sample audit** (Sunrise Bakery 60/100, Grade C — this line is static and always visible, so the sample DOES prove it, unlike Hour 51's conditional line): the score block shows, directly after the Hour 28 honesty line and before the Hour 33 "doesn't check" line: `Another tool will give you a different number for the same page — each tool checks different things and weights them differently. Compare the fixes they agree on, and track this score against itself.` — verbatim.
3. **Line visible on a live audit too** (any real page, any score): the line is static, so it must appear on every audit, not only the sample. The Checker confirms it on one live audit if one is run for another item.
4. **All seven existing honesty lines intact and verbatim** (§2a), including the thin-page line's conditional behaviour on a <40-word page, the guessed-topic line's conditional behaviour on a guessed-topic page, and the low-score line's conditional behaviour on an under-40 page; the new line is a separate paragraph in `.score-honesty-line` style, not merged into the Hour 28 line.
5. **Sample intact** (60/100, Grade C, 26 checks, 2 free +6/+8, $49 once); **score weights unchanged** (53/14/18/15); **all rows unchanged** in wording, status and points; **grade pill and verdict sentence verbatim and unchanged**.
6. **390px:** line wraps, 0px overflow, no clipped text.
7. **No new input, no email/account/signup wording, no link, no promise, no date, no named competitor** anywhere in the new line; **$49 card wording verbatim and unchanged**; **no claim our score is the correct one or that other tools are wrong**.
8. **Reports unchanged:** the $49 and free files contain no "Another tool will give you a different number" line; their verdicts are byte-identical.
9. **Queue state:** Hour 52/53, done-for-you and Hour 54 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them. `lowScoreLine` intact (landed, §5).
10. **Builder re-verified the anchors against the live artifact first** (anchor on the Hour 28 line's HTML and text verbatim, not on line numbers) and re-ran the §5 absence checks by grep, since this spec's absence evidence is "probable" (§1). The apply-hour Builder also confirms the Hour 53 progress sub-line and Hour 54 bridge sentence states by grep, since this inspection did not establish them.

## 7. Open items / things that did not ground cleanly

1. **Honesty-line stack is growing — later-hour review item, not a defect.** After this lands the score block carries **eight** `.score-honesty-line` paragraphs: **five** always visible (Hour 28 honest counts, this line, Hour 33 "doesn't check", Hour 38 perfect-score, Hour 43 "Do this first") plus **three** conditional (Hour 39 thin-page, Hour 46 guessed-topic, Hour 51 low-score). Most owners still see five, since the conditional lines only appear when their condition holds. Same concern as Hour 51's open question 6 and the Researcher's open question 2: if the Coordinator wants a cap, a later hour can revisit the score block as a whole, not by cutting this line.
2. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26. The inspection recommended changing the static text to "26 checks" — NOT adopted here (§0 call 2): it is a second change to the same paragraph, and hard-coding 26 without the dynamic update would go stale again on a live audit with a different check count. A later hour can fix the placeholder; do not fold it into this line.
3. **Stale "Fix the 2 things below first" in the verdict sentence (all four bands) — separate one-line fix, NOT bundled.** Same stale "2 free fixes" family as Hour 49's hero teaser. Recommended: a later hour rewords it (e.g. "Start with fix 1 below"), not folded into this change — this hour's line is static and the verdict sentence is not.
4. **Variant wording considered and rejected (Researcher open question 3).** "…Judge a score by what it checked: ours is the 53/14/18/15 split below." Kept out: it duplicates the strip that sits on the same page, and it makes the line longer and harder to read on a phone. If the Coordinator prefers the explicit pointer to the weights, it is a one-phrase swap in the same line, not a new change.
5. **Same sentence in the free/$49 report files? (Researcher open question 4.)** Recommended: no this hour. The comparison happens on the page, in front of the score, not in the file; the reports already carry the verdicts.
6. **Hour 53 progress sub-line and Hour 54 bridge sentence states not established by this inspection.** The inspection was not asked to check either. The apply-hour Builder confirms both by grep when grounding (§6 item 10). Neither shares this change's insertion point, so neither blocks it.
7. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T01:48:51–52Z + SHA-256 `f479a256…7268c6` + build id `f4d8e185-7166-4ae3-9d6b-e5d9b1b69080`, not by a v-number. The board calls the public link v89; the apply-hour Builder should re-ground against the then-live build.
8. **Public link state not verified.** The inspection did not re-verify the public-link (muse.ai) served version, and no live-browser run was available to the inspection subagent — rendered values were taken from the captured audit document-text (2026-12-18T01:48:52Z), not a fresh live load. The public link is a separate share step; do not claim it shows this build until it is re-shared and checked.
9. **No `$49` download has ever been captured.** Checker item 8 stays source-level unless a live download capture is possible in the apply hour.
10. **No live-browser render was performed in this spec's grounding.** The rendered (post-JS) honesty-line count, grade pill and conditional-line visibility in a real audit were not observed live by the inspection; the Checker verifies them live in the apply hour (items 2–5).

## 8. Sources

- Researcher: `hidden_files/hour-55-reddit-pains-research.md` (one concrete change, queued after Hour 54's bridge sentence; open questions 1–5 carried in §0/§7).
- Board: `hidden_files/team-board.md` (Hour 55 entry; queue: Hour 51 low-score line → Hour 52 no-change line → Hour 53 progress sub-line → done-for-you line → Hour 54 bridge sentence → this line).
- Live ground: inspection `6086035e-e8aa-4e4b-978f-76d296e2e378` (build 2026-12-18T01:48:51Z, SHA `f479a256…`, build id `f4d8e185-7166-4ae3-9d6b-e5d9b1b69080`).
- Prior art: Hour 51 spec (`hour-51-build-spec.md`) — style model, and its low-score line has now landed (§5); Hour 38 third honesty line (live) — the static, no-id shape this change copies; Hour 28 honesty line (live) — the insertion-point anchor.
