# Hour 56 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 56 (fourth hour of the Hours 53–56 block). **Date:** Friday 2026-12-18.
**Topic:** The row that can never pass — the Google Business Profile row warns on every local audit with no pass path (Researcher: `hour-56-audit-quality-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new conditional honesty-line paragraph, `id="gbpLine"`, class `score-honesty-line`, `hidden`, directly after the Hour 52 no-change line (`id="noChangeLine"`), shown only on local audits (when the Google Business Profile row exists in the checks). No score/points/price/input change; no new fetch, link, email or signup. The score/status fix (row to `"notchecked"`, weight 0) is explicitly NOT this change — it is a later hour's own change (Researcher open question 2).

## 0. Judgement calls the Builder made — read this first

Three calls, each one-word-overridable by the Coordinator:

1. **The line is conditional with an id and a render set — it follows the low-score line's shape, not the Hour 55 static shape.** Unlike Hour 55's cross-tool line (static, always visible), this line is true only when the profile row is on the page. It follows the shape of the Hour 51 low-score line and the Hour 39/46 conditional lines: empty hidden paragraph in static HTML, JS fills it and removes `hidden` only when the condition holds, otherwise hides it and clears its text. The condition tests the `checks` array for a row labelled "Google Business Profile" — the same condition as the row existing, which is `isLocal`. Do not make it static: on a non-local audit the line would be a lie.
2. **The Researcher's strip-rule citation is WRONG in this build and is NOT repeated here.** The Researcher claimed the "How your score is worked out" strip says "A check the tool cannot run carries no points and takes none away." My inspection found that sentence does NOT appear in the strip, nor in the free-report "HOW YOUR SCORE IS WORKED OUT" text — it appears only in Learn lesson 2 ("How your score works"). The label below therefore stands on the row's own detail text ("This audit can't see your profile"), not on a strip sentence that is not there. A later hour may add the sentence to the strip or correct the citation; do not fold it into this change (see §7 item 1).
3. **The stale static "27 checks" placeholder in the Hour 28 line is NOT bundled.** Same call as Hour 55 §0 item 2: the static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26. It is a second change to the same paragraph. The apply-hour Builder must not reword the Hour 28 line, merge the new line into it, or touch its count.

One further note: this spec's grounding rests on a read-only inspection of the captured build source plus the latest captured audit document-text — no live-browser run was performed (see §1). The Checker verifies the rendered behaviour live in the apply hour.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `997ebc23-6dcb-467d-9907-7618a65adfc2` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id or its verdict — all anchors below were re-grounded by this inspection.
- **Live build in the bundle:** built **2026-12-18T02:47:06.969577280+00:00** (`.space-build/manifest.json`) / **2026-12-18T02:47:08.119271743+00:00** (`.space-build-cvm/manifest.json`, same `source_standard_sha256`), content SHA-256 **`a5bbdaa380661fcde772fd31abf42fc60f7fd39b5294a8857505b5ae5e059b0b`**, current build id **`95c08c13-651a-4b04-b616-cb390c340ffe`**. This is the build the task named as the current build (post-Hour-56 build) — verified, not assumed. The `.space-build/index.html` scanned in full is 5,715 lines.
- **No build-id field exists in either manifest** — only `built_at` and `content_sha256`. The build id above comes from the inspection snapshot's `current_build_id`, not from a manifest field. Cite timestamp + SHA + build id; do not invent a manifest build-id field.
- **Version label gap (recorded honestly, same as Hours 44–46, 51 and 55):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89. Do not cite any other v-number until a version marker exists in the build.
- **Researcher attribution corrected — do NOT use the Researcher's line numbers or build id.** The Researcher cited mirror build `e2c44158` with the honesty stack at lines 1358–1365. That mirror had re-synced after the Hour 56 edit landed, so its build attribution is wrong: the pre-edit inspection of `e2c44158` found `noChangeLine` 0 hits, while the edit verification puts `noChangeLine` at line 1365 in the NEW build. This spec anchors on ids and code text verbatim, never on the Researcher's line numbers. **Stack count corrected too:** the task brief said the stack is now NINE paragraphs; my inspection found **EIGHT** `<p class="score-honesty-line">` elements in this build (§2a). The new line makes nine — ten once Hour 55's queued cross-tool line lands first (see §5). The apply-hour Builder re-counts the stack by id, not by the brief's number.
- **Sample state (inspection audit):** Sunrise Bakery, 60/100, Grade C; verdict "OK, but Google is missing you. Fix the 2 things below first."; rendered counts 4 to fix · 10 to improve · 12 already good (nNot=0), 26 checks total; area shares 53 + 14 + 18 + 15 = 100; free fixes worth +14 points (60 to about 74). The sample IS local (Bakery schema, city Austin), so the new line DOES appear on the sample — the sample proves it.
- **No live-browser run was performed in this spec's grounding.** Rendered values were taken from the latest captured audit document-text (`audits/2026-12-18T02-47-08Z-248518938/document-text.txt`, runSample on load), not a fresh live load. The Checker verifies the rendered line live in the apply hour (§6).

## 2. The change — exact old text / new text (verbatim)

The change touches exactly two places: one static paragraph and one render set. Nothing else.

### 2a. The new paragraph — directly after the Hour 52 no-change line

**Location:** the verdict card's honesty-line stack. The honesty lines today, in order, verbatim (static text; the fourth, sixth, seventh and eighth are set/emptied at render — see §3):

1. `id="honestyLine"` — Hour 28 line: "This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to." (static placeholder; runtime overwrite sets it from `checks.length` — see §3.)
2. Hour 33 "doesn't check" line: "This audit doesn't check your rankings, traffic or backlinks. A brand-new site has none of those yet — those numbers live in Search Console, free, once people start visiting."
3. Hour 38 third honesty line: "A perfect score would still mean no visitors on day one — the score says Google can read your page, not that anyone is searching for it."
4. `<p class="score-honesty-line" id="thinPageLine" hidden></p>` — Hour 39 thin-page line (empty, hidden in static HTML).
5. Hour 43 "Do this first" line: "Do this first: start with fix 1 below — it wins back the most points. Then re-check your site and watch the score move."
6. `<p class="score-honesty-line" id="guessedTopicLine" hidden></p>` — Hour 46 guessed-topic line (empty, hidden in static HTML).
7. `<p class="score-honesty-line" id="lowScoreLine" hidden></p>` — Hour 51 low-score line (empty, hidden in static HTML).
8. `<p class="score-honesty-line" id="noChangeLine" hidden></p>` — Hour 52 no-change line (empty, hidden in static HTML; **has landed** — see §5).

**New paragraph** (verbatim — copy exactly, including the em-dash; empty in static HTML, `hidden` attribute present, no new CSS, the `.score-honesty-line` style already applies):

```html
        <p class="score-honesty-line" id="gbpLine" hidden></p>
```

Inserted directly after the no-change line (`id="noChangeLine"`), inside the same score block, before the "What happens next" strip. **Anchor on the `noChangeLine` id verbatim, not on a line number** — the Researcher's mirror line 1365 is from a re-synced mirror and the queue ahead will shift lines further. **Adjacency note:** the new line is a separate paragraph — do not merge it into the no-change line, and do not reword the no-change line. The two lines are siblings: Hour 52 says the re-check found nothing new, this line says the profile mark is a reminder, not a grade.

**No `gbpLine` exists today.** The inspection scanned all 5,715 lines: 0 hits for `id="gbpLine"`. The apply-hour Builder re-verifies by grep before applying.

### 2b. The render set — next to the low-score render set in `renderResults`

Add, next to the `lowScoreLine` render set (see §3), the following (double-quoted JS string, matching the existing low-score render style — the copy contains an apostrophe in "can't", so single quotes would break):

```js
if (checks.some(function(c){return /Google Business Profile/i.test(c.label);})) { $("gbpLine").hidden = false; $("gbpLine").textContent = "The Google Business Profile item below is marked as needing work — but this audit can't see your profile, so that mark is a reminder to claim it, not a grade of the profile itself."; } else { $("gbpLine").hidden = true; $("gbpLine").textContent = ""; }
```

**Behaviour:** the line is shown and filled ONLY when the checks contain a row labelled "Google Business Profile" — the same condition as the row existing, which is `isLocal` (see §3). Otherwise it is hidden and its text is cleared, so a later audit on the same page load never leaves a stale line showing. When the row is absent the line stays hidden and the page is byte-identical to before. No new fetch, no new check row, no score or points change, no new input, no email, no account, no signup, no link, no promise, no date. It does not move with the score and does not change with it — it is true whenever the profile row is on the page, which is the point. The line never appears in the $49 report or the free report (it is a page line, not a report line — the reports already carry the rows themselves).

**Why this exact form:**
- Same pattern as the Hour 51 low-score line: hidden empty paragraph, JS-filled only when the condition holds, cleared otherwise. The sample audit (60/100, Grade C) DOES prove it — the sample is local, so the condition holds on the sample, unlike Hour 51's conditional line.
- The text is a fixed string with no interpolation, so no quoting hazard beyond the apostrophe handled by double quotes above. The em-dash is the Researcher's exact copy — keep it.
- Rendered text (verbatim): `The Google Business Profile item below is marked as needing work — but this audit can't see your profile, so that mark is a reminder to claim it, not a grade of the profile itself.`
- The line deliberately does NOT say the mark goes away once the profile is claimed — it never does, because the row has no pass path (see §3). Promising otherwise would be a second dishonesty.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The Hour 52 no-change line — the insertion-point anchor.** Static HTML (verbatim, from the inspection):

```html
<p class="score-honesty-line" id="noChangeLine" hidden></p>
```

Render JS (verbatim behaviour from the inspection): only when `isLive && recordHistoryPoint` returns `skipped`, `hidden=false` and `textContent = 'This check found nothing new since your last check today — same score, same fixes still to do — so no new dot was added to your history. Fix something above, then re-check and the line will move.'`; otherwise `hidden=true` and `textContent=''`. The new line goes directly after this element in the static HTML, and its render set goes next to this line's render set and the low-score render set.

**The low-score line's render set — the behaviour precedent.** Verbatim from the inspection:

```js
if (score < 40) { $("lowScoreLine").hidden = false; $("lowScoreLine").textContent = "A score this low is normal for a brand-new site — it is a list of missing basics, not a penalty, and not a broken site. The fixes below are small jobs, not a rebuild."; } else { $("lowScoreLine").hidden = true; $("lowScoreLine").textContent = ""; }
```

The new `gbpLine` render set (§2b) copies this shape exactly, with the condition swapped from `score < 40` to "checks contain a Google Business Profile row". Do not copy the `score < 40` condition onto it.

**The Hour 28 line — static HTML and runtime overwrite, both untouched.** Static (verbatim, from the inspection):

```html
<p class="score-honesty-line" id="honestyLine">This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to.</p>
```

Render JS overwrites it on every audit (verbatim, from the inspection):

```js
$("honestyLine").textContent="This score is our own measure of your page — "+checks.length+" checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to.";
```

The sample audit builds 26 checks, so the rendered line reads "26 checks" while the static source still says "27". The static "27 checks" vs rendered 26 mismatch is pre-existing (see §7 item 5); do not bundle a fix into this build. **Preservation requirement from the inspection:** keep the JS behaviour that sets the count from `checks.length` — it is the only thing making the displayed count (26) correct; do not "fix" the count by hard-coding 26 in the static HTML without also keeping the dynamic update, or live audits with a different check count would go stale again.

**The Google Business Profile row — UNCHANGED this hour.** Verbatim from the inspection, inside `if(isLocal){ var G4='4 · Local visibility'; ... }`:

```js
add(G4,"Google Business Profile","warn","This audit can't see your profile, but for local searches the map listing often matters more than the website.","Claim your free Google Business Profile, complete every field, add photos, and ask happy customers for reviews.",9);
```

It is unconditional — no `if`, no pass branch, no condition under which it ever reports anything but "warn". Weight 9. The row's wording, status and weight are UNCHANGED this hour; the status change is a later hour's change (Researcher open question 2).

**`isLocal` — the condition the row (and therefore the line) depends on.** Verbatim from the inspection:

```js
var isLocal=!!loc||p.schemaTypes.some(function(t){return localTypes.test(t)})||(hasPhone&&/\b(open|hours|monday|street|road|avenue|address)\b/i.test(content));
var localTypes=/localbusiness|restaurant|store|bakery|dentist|plumber|electrician|salon|clinic|hotel|cafe|shop|service/i;
```

with `loc=p.city` (schema addressLocality). The sample is local because its Bakery schema carries city Austin. The render set in §2b tests the `checks` array for the label rather than re-testing `isLocal` — the same condition as the row existing, and it stays correct even if `isLocal`'s definition changes later.

**The score formula — UNCHANGED, and why the row costs 4.95 weight-points.** Verbatim from the inspection:

```js
checks.forEach(function(c){totalW+=c.weight;earned+=c.weight*(c.status==="pass"?1:c.status==="warn"?0.45:0)}); var score=totalW?Math.round(earned/totalW*100):0;
```

A warn earns 45% of its weight, so the profile row (weight 9) takes 55% of 9 — 4.95 weight-points — off every local audit. The same 0.45 warn credit is used in the per-area computation. The sample arithmetic closes exactly against the rendered score: 12 pass + 10 warn + 4 fail = 26, total weight 157, earned 93.45, score 93.45/157×100 = 59.52 → 60/100. On the sample's check set, removing the row would give total weight 148, earned 89.4, score 60.41 → still 60 — so the defect is invisible on the demo. But on a near-perfect local page it caps the score at (157−4.95)/157×100 = 96.85 → 97. This change takes no points and adds none; the sample score MUST still be 60 after it lands.

**The fix-card `rowPoints` exception — the code already treats the row as point-free; the score layer does not.** Verbatim from the inspection:

```js
function rowPoints(c){ if(c.status==="pass"||c.status==="notchecked")return 0; if(/Google Business Profile/i.test(c.label))return null; if(!c.weight)return null; return c.weight*(c.status==="fail"?1:0.55)/totalW*100; }
```

The same null is applied in the fix-card points computation: `var points=/Google Business Profile/i.test(c.label)?null:Math.max(1,Math.round(rawPoints));`, rendered as "No score points — wins map clicks" / "No points on this score — this wins map visibility instead". This exception is UNCHANGED this hour (verbatim, do not reword). It is the evidence that the row is advice, not a measurement — the label below is the first step; the score fix is a later hour's change.

**The "How your score is worked out" strip — UNCHANGED, and the corrected citation.** Static intro paragraph (verbatim, from the inspection): "Your score starts at 100. Points are taken off for each check your page fails, and some points are taken off for a check that is only partly done. Each area below can earn this share of the 100 points:" JS sets the summary line to "How your score is worked out: 53 + 14 + 18 + 15 = 100" with list items "What Google reads on your page — 53 of 100 points", "How quick and easy your site is to use — 14", "What your pages say about your business — 18", "Links and trust — 15". **The sentence "A check the tool cannot run carries no points and takes none away." does NOT appear in the strip (nor in the free-report "HOW YOUR SCORE IS WORKED OUT" text); it appears only in Learn lesson 2 ("How your score works").** Do not cite the strip as containing it. Do not reword the strip.

**The notchecked pattern — the honest pattern a later hour's status change would copy.** Verbatim from the inspection, both status `"notchecked"`, weight 0, `.noIssue=true`:

```js
add(G1,"AI assistants can read this page — not checked","notchecked","We couldn't read this site's robots.txt file just now, so this row isn't checked — nothing is scored either way. Check the file yourself, or run the audit again in a minute.","",0).noIssue=true;
add(G1,"Your sitemap — the map Google reads","notchecked","We couldn't read your sitemap this time. Try the re-check — a missing sitemap does not mean your site is broken.","",0).noIssue=true;
```

(The sitemap fail row and the AI-assistants fail row are also weight 0 with `.noIssue=true`.) Both rows are UNCHANGED this hour (verbatim). The profile row is NOT changed to this pattern this hour — that is the later hour's change.

**The sample — shows the line.** Sunrise Bakery scores 60/100 Grade C, and the sample IS local, so the condition holds and the line renders on the sample audit. The Checker verifies this change on the sample audit; no live local-site run is needed to prove the line appears, though a non-local live audit is needed to prove it hides (§6 item 2).

**The reports — the line never appears in them.** The $49 file builder and the free file builder use only the vt/vx strings, which are unchanged. No report line is added, removed or reworded (§0 call 2 in the Hour 55 sense — here, Researcher open question 4, recommendation: no this hour).

**"Google Business Profile" as a label — the line's anchor.** The inspection found the label only in the row itself, the `rowPoints` exception and the fix-card points computation. No `gbpLine` element exists. Absence of `gbpLine` is confirmed by a full 5,715-line scan (unlike Hour 55's "probable" absences, which rested on targeted reads).

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Score, weights 53/14/18/15, grade bands | Weights strip renders "53 + 14 + 18 + 15 = 100" (§1/§3). No weight, threshold or score line is in the edited region. |
| Grade pill and its thresholds | Sample 60 maps to Grade C; grade thresholds unchanged (Hour 51 spec §3, `85/70/55/40`). |
| Verdict sentence and its four bands | Sample verdict "OK, but Google is missing you. Fix the 2 things below first." verbatim and unchanged; the stale "Fix the 2 things below first" in all four bands is a separate fix, not bundled (§7 item 6). |
| Report verdicts vt/vx | Unchanged; the line never appears in the $49 or free file (§0 call 2 / §3). |
| All eight existing honesty lines | §2a, verbatim; the conditional lines' render sets are untouched. The new line is a ninth, separate paragraph — never merged into any existing line. |
| Thin-page line (Hour 39) | HTML `id="thinPageLine"` hidden/empty (§2a) and its `wc<40` render set, verbatim. |
| Guessed-topic line (Hour 46) | HTML `id="guessedTopicLine"` hidden/empty (§2a) and its `topicGuessed&&wc>=40` render set, verbatim. |
| Low-score line (Hour 51) | HTML `id="lowScoreLine"` hidden/empty (§2a) and its `score<40` render set, verbatim (§3). |
| No-change line (Hour 52) | HTML `id="noChangeLine"` hidden/empty (§2a) and its re-check render set, verbatim (§3). |
| "Do this first" line (Hour 43) | §2a item 5, verbatim. |
| "What happens next" strip, timelines, fold, plan | The strip follows the honesty block; no line in it is touched. |
| All 7 fixes, their copy and points | Fix cards are rendered from `checks`; the `rowPoints` GBP exception is verbatim (§3). The line labels the row, it does not change it — no row is softened or skipped. |
| $49 card (`#orderCard`), its wording and position at the end of the page | Untouched; no done-for-you line was found by this inspection in the score block. |
| Drafter, topic chip, Learn 27 (cards 22–27 landed), Reviews, dashboard and its three builds, history storage | No code path shared with the honesty-line render. Learn lesson 2 is where the "cannot run" sentence lives (§3) — do not move or reword it. |
| The profile row itself (wording, status "warn", weight 9) | §3, verbatim. The status change is a later hour's change, not this one. |
| The sitemap and AI-robots notchecked rows | §3, verbatim. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised, no competitor named | The line promises nothing about Google and names no rival. It says the mark is a reminder, not a grade — it does not claim the profile is claimed, complete or graded. |
| No new fold item | Hour 27: the fold sequence must stop growing. The line is a score-block paragraph, not a fold item. |
| No dated line or strip | No date anywhere in the new line. |
| No link to Google Business Profile | Plain text only, matching the other lines. |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the queued changes ahead of it.** It does not depend on Hour 53, the done-for-you line, Hour 54's bridge sentence or Hour 55's cross-tool line landing first. Each was checked against the live build (inspection `997ebc23`, build 2026-12-18T02:47:06Z, SHA `a5bbdaa3…`):

- **Hour 52 no-change line — HAS LANDED.** `noChangeLine` EXISTS as an empty hidden `<p id="noChangeLine">` in the static HTML, with its re-check render set. The Researcher verified it this hour at mirror line 1365; this inspection confirms it in the live build. It is the insertion-point anchor for this change — the new line goes directly after it. The apply-hour Builder re-grounds the stack order first, since the queue ahead will shift lines.
- **Hour 53 progress sub-line — NOT verified landed.** This inspection was not asked to check the progress block, and its absence was not established by this inspection — the apply-hour Builder confirms its state by grep when grounding. It lives in the progress block, a different surface from the score block. No shared code.
- **Done-for-you line — NOT verified landed.** This inspection found no done-for-you line in the inspected score block. It is a report-file line, a different surface from the score block. **GATED on Ayoub's approval** (board: the offer itself is unapproved; if he says no, that queued line must NOT be applied either). This change does not advertise done-for-you work and does not depend on that decision.
- **Hour 54 bridge sentence — NOT verified landed.** This inspection was not asked to check it, and its absence was not established by this inspection — the apply-hour Builder confirms its state by grep when grounding. It is a bridge sentence, not a score-block paragraph. No shared code.
- **Hour 55 cross-tool line — NOT verified landed.** This inspection was not asked to check it, and its absence was not established by this inspection — the apply-hour Builder confirms its state by grep when grounding. It inserts after the Hour 28 line, at the START of the stack, while this change inserts after the no-change line at the END — no shared code, no ordering hazard between the two paragraphs.
- **None of the still-queued lines shares the insertion point** (directly after the no-change line). The only line that could ever compete for this spot is the no-change line itself, which is untouched.
- **Queue discipline still applies:** per the Researcher and the board, this change queues AFTER Hour 55's cross-tool line (full queue: Hour 53 progress sub-line → done-for-you line → Hour 54 bridge sentence → Hour 55 cross-tool line → this line), so the Checker verifies one change at a time. The queue is process discipline, not a technical dependency — the surfaces are independent (score block vs progress block vs `#orderCard` vs report files). If Hours 53–55 never land, this line still applies unchanged — it does not need any of them.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one new empty hidden paragraph `<p class="score-honesty-line" id="gbpLine" hidden></p>` directly after the no-change line, and (b) one new render set next to the low-score render set (§2b). Nothing else in the file changed — no CSS added, no existing line reworded, no weight or score formula touched.
2. **Rendered line, on the sample audit** (Sunrise Bakery 60/100, Grade C — the sample IS local, so this line is static-conditional on the sample and the sample DOES prove it, unlike Hour 51's conditional line): the score block shows, directly after the no-change line and before "What happens next": `The Google Business Profile item below is marked as needing work — but this audit can't see your profile, so that mark is a reminder to claim it, not a grade of the profile itself.` — verbatim.
3. **Line ABSENT (hidden) on a non-local audit** (any page with no city, no local schema and no phone/address words — the Builder picks one and records it): `gbpLine` stays hidden and its text stays empty. A stale line left showing after a non-local audit is a FAIL.
4. **All eight existing honesty lines intact and verbatim** (§2a), including the thin-page line's conditional behaviour on a <40-word page, the guessed-topic line's conditional behaviour on a guessed-topic page, the low-score line's conditional behaviour on an under-40 page, and the no-change line's conditional behaviour on a same-day identical re-check; the new line is a separate paragraph in `.score-honesty-line` style, not merged into any existing line.
5. **Sample intact** (60/100, Grade C, 26 checks 4/10/12, +6/+8, $49 once) — the score MUST still be 60, since this change takes no points and adds none; **score weights unchanged** (53/14/18/15); **the profile row unchanged** in wording, status and points on the sample audit (the line labels the row, it does not change it).
6. **390px:** line wraps, 0px overflow, no clipped text.
7. **No new input, no email/account/signup wording, no link, no promise, no date** anywhere in the new line; **$49 card wording verbatim and unchanged**; **no claim the profile is claimed, complete or graded**; **no promise the mark goes away once the profile is claimed**.
8. **Reports unchanged:** the $49 and free files contain no "Google Business Profile item below" line; their verdicts are byte-identical.
9. **Queue state:** Hour 53/54/55 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them. `noChangeLine` intact (landed, §5).
10. **Builder re-verified the anchors against the live artifact first** (anchor on the `noChangeLine` id and the low-score render set verbatim, not on line numbers — the Researcher's mirror line numbers are from a re-synced mirror and are wrong) and re-ran the §5 absence checks by grep, since this spec's grounding used captured source, not a live-browser run. The apply-hour Builder also confirms the Hour 53 progress sub-line, Hour 54 bridge sentence and Hour 55 cross-tool line states by grep, since this inspection did not establish them.

## 7. Open items / things that did not ground cleanly

1. **Strip-rule citation corrected (Researcher finding 2, partially wrong).** The Researcher claimed the "How your score is worked out" strip says "A check the tool cannot run carries no points and takes none away." My inspection found that sentence does NOT appear in the strip or in the free-report text — it appears only in Learn lesson 2 ("How your score works"). The row still breaks the principle the sentence states, and the row's own detail text ("This audit can't see your profile") is the evidence the label rests on — but the spec must not cite the strip as the source. A later hour can either add the sentence to the strip (making the rule visible where the grade is read) or correct the Researcher's citation; do not fold it into this line.
2. **The status change — the later hour's change, not this one.** Should the profile row become `"notchecked"` with weight 0 and `.noIssue=true`, like the sitemap row, so it costs no points? Recommended: a later hour's own change, not this one — it changes scores (a perfect local page would go from a 97 ceiling to 100, and the sample's counts would change from 4/10/12 with the row leaving the warn tier), and it needs its own Checker to verify the sample score, the honest-counts line ("· 1 not checked"), the fix tiers and both report files. This hour's label has to exist first so the owner can see what is being graded — the Hour 46 precedent (open question 4) exactly.
3. **Honesty-line stack is growing — later-hour review item, not a defect.** After this lands the score block carries **nine** `.score-honesty-line` paragraphs (ten once Hour 55's queued cross-tool line lands first): five always visible (Hour 28, Hour 55 cross-tool, Hour 33, Hour 38, Hour 43) plus four conditional (thin-page, guessed-topic, low-score, no-change) plus this one — five conditional once this lands. Most owners still see five, since the conditional lines only appear when their condition holds — but a local owner on a re-check of a thin, guessed-topic, low-scoring page could see all nine (or ten) at once. Same concern as Hour 51's open question 6 and Hour 55's open question 2: if the Coordinator wants a cap, a later hour can revisit the score block as a whole, not by cutting this line. (Count note: the task brief said the stack is now nine paragraphs; this inspection found eight in the live build — the new line makes nine. The apply-hour Builder re-counts by id.)
4. **Same sentence in the free/$49 report files? (Researcher open question 4.)** Recommended: no this hour. The row itself is already in the reports with its fix text; the label belongs on the page, in front of the score, where the owner reads the grade. Same answer as Hour 51's open question 4 and Hour 55's open question 4.
5. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26. NOT adopted here (§0 call 3): it is a second change to the same paragraph, and hard-coding 26 without the dynamic update would go stale again on a live audit with a different check count. A later hour can fix the placeholder; do not fold it into this line.
6. **Stale "Fix the 2 things below first" in the verdict sentence (all four bands) — separate one-line fix, NOT bundled.** Same stale "2 free fixes" family as Hour 49's hero teaser. Recommended: a later hour rewords it (e.g. "Start with fix 1 below"), not folded into this change — this hour's line is a score-block paragraph and the verdict sentence is not.
7. **Hour 53 progress sub-line, Hour 54 bridge sentence and Hour 55 cross-tool line states not established by this inspection.** The inspection was not asked to check any of them. The apply-hour Builder confirms all three by grep when grounding (§6 item 10). None shares this change's insertion point, so none blocks it.
8. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T02:47:06–08Z + SHA-256 `a5bbdaa3…059b0b` + build id `95c08c13-651a-4b04-b616-cb390c340ffe`, not by a v-number. The board calls the public link v89; the apply-hour Builder should re-ground against the then-live build.
9. **Public link state not verified.** The inspection did not re-verify the public-link (muse.ai) served version, and no live-browser run was available to the inspection subagent — rendered values were taken from the captured audit document-text (2026-12-18T02:47:08Z), not a fresh live load. The public link is a separate share step; do not claim it shows this build until it is re-shared and checked.
10. **No `$49` download has ever been captured.** Checker item 8 stays source-level unless a live download capture is possible in the apply hour.
11. **No live-browser render was performed in this spec's grounding.** The rendered (post-JS) honesty-line count, grade pill and conditional-line visibility in a real audit were not observed live by the inspection; the Checker verifies them live in the apply hour (items 2–5).

## 8. Sources

- Researcher: `hidden_files/hour-56-audit-quality-research.md` (one concrete change, queued after Hour 55's cross-tool line; open questions 1–5 carried in §0/§7 — with the §7 item 1 citation correction).
- Board: `hidden_files/team-board.md` (Hour 56 entry; queue: Hour 53 progress sub-line → done-for-you line → Hour 54 bridge sentence → Hour 55 cross-tool line → this line).
- Live ground: inspection `997ebc23-6dcb-467d-9907-7618a65adfc2` (build 2026-12-18T02:47:06Z, SHA `a5bbdaa3…`, build id `95c08c13-651a-4b04-b616-cb390c340ffe`).
- Prior art: Hour 55 spec (`hour-55-build-spec.md`) — style model, and its cross-tool line is queued ahead of this one (§5); Hour 51 spec (`hour-51-build-spec.md`) — the conditional hidden-line + render-set shape this change copies; Hour 52 no-change line (live) — the insertion-point anchor.
