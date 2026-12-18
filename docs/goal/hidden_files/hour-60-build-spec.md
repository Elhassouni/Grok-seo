# Hour 60 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 60 (fourth hour of the Hours 57–60 block). **Date:** Friday 2026-12-18.
**Topic:** The mobile row's pass overstates what was measured — "Your page is set up to display properly on phones" from one viewport tag (Researcher: `hour-60-audit-quality-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one string change in the `analyze` function — the PASS branch detail of the "Mobile setup (viewport)" row only. No new line, no new CSS/JS/input/link/signup. No score change; fail branch, weight 8, label untouched. Queued after Hour 59's stale-preview line.

## 0. Judgement calls the Builder made — read this first

Three calls, each one-word-overridable by the Coordinator:

1. **NOT page-only — the reword flows into the $49 file automatically, and no second edit is needed.** The $49 file builder (`downloadFullReport`, ~lines 4900–5050) carries the pass detail in its "FULL CHECKS:" list (mirror line 5045): `checks.forEach(... "[PASS] " + c.label + " — " + c.detail ...)`, which iterates ALL checks including passes. It reuses the same `c.detail` string, so the new wording appears in the $49 file with no extra edit — desirable, since the file is the thing the owner keeps. The free file (`freeReportText`, ~lines 5052–5084) lists fix rows only (`freeIssues` + `lockedIssues`); the mobile row passes on the sample, so the pass detail never appears in the free file. The apply-hour Builder makes NO report-file edit; the Checker verifies the $49 file's FULL CHECKS line carries the new wording and no stale copy remains (§6 item 9). This answers the Researcher's open question 5.
2. **The three siblings are NOT folded in.** The summary mapping ("Your page fits phone screens", line 3747), the "Good to know" fold line ("The 'viewport' setting is what makes a page fit a phone screen.", line 3763) and the area label ("readable on a phone", line 1823) say the same thing in different strings, in different functions. Per the Researcher's open question 2, they are separate one-line changes for later hours, each with its own Checker look. Consequence recorded honestly: after this lands, the row itself is honest while the summary line under it still says "fits phone screens". Do not reword any sibling inside this change.
3. **Queue-state discrepancy — grep wins over the inspection's looser matches.** My grounding inspection (`86413fe5`, §1) reported the GBP, aiMention and clock lines "PRESENT verbatim", but it had no grep tool and matched pre-existing related lines, not the queued sentences: the GBP "list item + G4 row" it cited are pre-existing copy, not Hour 56's `gbpLine` (id + render text); the aiMention line it cited is the pre-existing `aiScoreNote` ("Fixing the AI block adds no points…"), not Hour 57's line ("This row only says AI assistants can read your page…"); the clock sentence it cited is the pre-existing 3–6 months timeline text, not Hour 58's appended sentence ("That 3–6 month wait starts the day you publish a fix…"); and the "Hour 59 bridge line" it cited at line 1517 is Hour 54's bridge sentence ("Everything above is free and stays free…"), not Hour 59's stale-preview clause. Byte-exact whole-file grep (§5) confirms all four queued sentences are absent (0 hits each). The apply-hour Builder re-verifies by grep; it must NOT re-add any queued line inside this change, and must NOT treat the inspection's queue claims as landed. The Researcher's "Hour 58's clock sentence has LANDED (mirror line 1458)" claim appears to refer to the base 3–6 months sentence in the re-check prompt, not the appended Hour 58 sentence — the appendage is absent (§7 item 2).

One further note: the inspection's sample score (60/100, Grade C) is a hand recomputation from SAMPLE_HTML, not a rendered runtime run, and its inspection database could not be opened — same limitation as Hour 55 §1. The apply-hour Checker verifies the rendered sample live (§6 item 4).

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `86413fe5-0833-49f4-9946-d9e674c27e02` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's or Job 1 Builder's inspection ids or verdicts — all anchors below were re-grounded by this inspection plus my own byte-exact grep over the local mirror.
- **Live build in the bundle:** built **2026-12-18T06:48:12Z** (`.space-build/manifest.json`), content SHA-256 **`bf7a5017f0d540e091c3820a756bd3c7bea45c473211c41eecfaf53d65f1c4b4`**, current build id **`f68bdeef-12f8-4249-85df-ce17d6aa8553`**. This is the build the task named as the current build (post-Hour-60 Job 1 build, Hour 55 cross-tool line landed) — verified, not assumed. `.space-build-cvm/manifest.json` records the same source SHA-256, so both copies are the same source.
- **Mirror agreement:** the local mirror (`~/workspace/ts-spaces/seo-quick-check/index.html`, 465,210 bytes, 5,718 lines, modified 2026-12-18 06:47) agrees with the inspection's `.space-build/index.html` line numbers exactly — the anchor is line 3308 in both. The mirror is one line longer than the Researcher's 5,717-line mirror (+1: Job 1's inserted cross-tool paragraph) and 244 bytes larger, consistent with that paragraph. **Line-number note:** the Researcher's mirror line numbers are all +1 in this build (3307→3308, 3003→3004, 3386→3387, 3746→3747, 3762→3763, 1822→1823, 5514→~5515). **The apply-hour Builder must re-ground line numbers against the then-live build and must not apply by line number alone — anchor on the pass-detail text verbatim.**
- **Version label gap (recorded honestly, same as Hours 44–46, 51 and 55):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89. Do not cite any other v-number until a version marker exists in the build.
- **Sample state (inspection audit + grep):** Sunrise Bakery, 60/100, Grade C; the score is computed in `analyze()` (`score = Math.round(earned/totalW*100)`, grade C at >=55), hand-recomputed from SAMPLE_HTML as total weight 157, earned 93.45, 59.5% → 60 — matching the hard-coded hero teaser ("Example: a bakery's result, 60/100") and Learn article 2 ("scores 60 out of 100, Grade C"). The sample HTML carries the viewport tag (SAMPLE_HTML, ~line 5515: `<meta name="viewport" content="width=device-width, initial-scale=1">`), so the sample's mobile row PASSES — the sample proves the new wording. Rendered counts 4 to fix + 10 to improve + 12 already good = 26 checks. The weights strip renders "53 + 14 + 18 + 15 = 100".

## 2. The change — exact old text / new text (verbatim)

The change touches exactly one string, in one place. Nothing else.

### 2a. The row — `analyze()`, group G1, mirror line 3308

**Location:** the `analyze` function, group G1 ("1 · Can Google find and show it?"), immediately after the https/URL-slug checks and immediately before the "Canonical tag" row. The full row, verbatim (from the inspection and confirmed by grep):

```js
add(G1,"Mobile setup (viewport)",p.viewport?"pass":"fail",p.viewport?"Your page is set up to display properly on phones, where most searches happen.":"A viewport tag is the setting that makes a page fit a phone screen. Without it, your page may look tiny on phones — and Google checks the mobile version first.",p.viewport?"":"Add the viewport meta tag, or switch to a mobile-responsive theme.",8);
```

**Old text — the PASS branch detail only (verbatim, exactly once in the file — grep count 1):**

> Your page is set up to display properly on phones, where most searches happen.

**New text (verbatim — copy exactly, including the em-dash and the apostrophe in "doesn't"; double-quoted JS string, matching the existing style):**

> Your page has the viewport setting, so a phone can size it to the screen. This check only reads that one setting — it doesn't open the page on a phone, so check the text and buttons on a real phone.

**The edited row after the change (verbatim, for the apply-hour Builder to diff against):**

```js
add(G1,"Mobile setup (viewport)",p.viewport?"pass":"fail",p.viewport?"Your page has the viewport setting, so a phone can size it to the screen. This check only reads that one setting — it doesn't open the page on a phone, so check the text and buttons on a real phone.":"A viewport tag is the setting that makes a page fit a phone screen. Without it, your page may look tiny on phones — and Google checks the mobile version first.",p.viewport?"":"Add the viewport meta tag, or switch to a mobile-responsive theme.",8);
```

**Anchor on the pass-detail text verbatim** ("Your page is set up to display properly on phones, where most searches happen."), not on a line number — the Researcher's mirror line 3307 is a build behind and the queue ahead will shift lines further. **Adjacency note:** the change is inside one `add(...)` call — replace only the pass-branch string (the first string after `p.viewport?`). Do not touch the fail branch, the fix string, the label, or the weight, all of which sit in the same line.

**Why this exact form:**
- Same pattern as the Hour 46 guessed-topic line and Hour 56 GBP line: label first, say what the check actually measured, then say what the owner should do instead of trusting the tick. The sentence borrows its shape from the tool's own fix card (§3), which already tells the owner to open the page on their phone.
- The text is a fixed string with no interpolation, so no quoting hazard. The apostrophe in "doesn't" is safe inside the double-quoted JS string; do not switch the string to single quotes.
- Rendered text (verbatim): `Your page has the viewport setting, so a phone can size it to the screen. This check only reads that one setting — it doesn't open the page on a phone, so check the text and buttons on a real phone.`
- The new sentence appears on every audit where the mobile row passes — nearly every modern site, including the sample — because the condition it corrects (a pass that overstates) holds whenever the row passes. That is the point: it is a correction to the row's own sentence, not a conditional flag.
- No link to PageSpeed Insights in the row (plain text only, matching the other rows — the page already points to PSI for speed at line ~2021). No new check, no render engine, no weight change.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The parser — the one DOM query, untouched.** Mirror line 3004 (verbatim, from the inspection and grep):

```js
viewport:!!doc.querySelector('meta[name="viewport"]'),
```

The row turns that boolean straight into a pass. There is no render anywhere in the audit: no tap-target, font-size, horizontal-scroll or content-width measurement exists in `analyze` (the Researcher searched it; the only "overflow" hits are CSS `overflow-wrap` on the page itself). The tool fetches HTML through Microlink and parses the DOM; it never opens the page in a browser.

**The fail branch — untouched, and honest already.** Verbatim (same line 3308):

> A viewport tag is the setting that makes a page fit a phone screen. Without it, your page may look tiny on phones — and Google checks the mobile version first.

Fail fix, verbatim, untouched: "Add the viewport meta tag, or switch to a mobile-responsive theme."

**The score formula — untouched.** Mirror line 3387 (verbatim):

```js
checks.forEach(function(c){totalW+=c.weight;earned+=c.weight*(c.status==="pass"?1:c.status==="warn"?0.45:0)});
```

A pass earns the full weight 8. This change takes no points and adds none — the sample score MUST still be 60.

**The row's priority — untouched.** `priorityFor` gives the mobile row priority 84 (Researcher mirror line 3683), the sixth-highest in the audit. Unchanged.

**The detail render — the row's sentence reaches the page here.** Mirror line 3922 (verbatim):

```js
return '<p class="why-label">Why it matters</p><p class="why-text">'+esc(c.detail)+'</p>'
```

The new sentence renders as the row's "Why it matters" text on every passing audit. The page's check-detail render at line 4944 and the not-measured render at 4983 also use `esc(c.detail)` — same string, same flow-through.

**The fix card — untouched, and the source of this sentence's shape.** Mirror lines 3564–3567 (verbatim):

```js
if(/Mobile setup/i.test(label))return[
  "Open this page on your phone. If the text looks tiny and you have to pinch to read it, this is why.",
  "Switch to a mobile-friendly (responsive) theme in your website editor or template — or ask whoever built the site to add the mobile viewport setting.",
  "Check the page on your phone again: the text should be readable straight away, with no zooming."];
```

The fix card only appears when the row fails. This change puts its shape where the owner reads the pass. Do not reword the fix card.

**The sample — proves the new wording.** SAMPLE_HTML carries the viewport tag (~line 5515), so Sunrise Bakery's mobile row passes and contributes its full 8 points. The Checker verifies the new sentence on the sample audit; no live second audit is needed to see it.

**The reports — the reword flows, nothing to edit (see §0 call 1).** The $49 file builder reuses `c.detail` in two places: `lastTop3` (line 4913, fix rows only — the passing mobile row is NOT included there) and the "FULL CHECKS:" list (line 5045, ALL checks including passes: `"[PASS] Mobile setup (viewport) — " + c.detail`). The free file builder (`freeReportText`, ~lines 5052–5084) lists fix rows only (`freeIssues`/`lockedIssues` with `c.detail`), so the pass detail never appears in it. No report-file edit is needed or wanted — the single string change flows to every surface that prints it.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Score, weights 53/14/18/15, grade bands | Score formula line 3387 unchanged; pass still earns full weight 8; sample MUST stay 60/100 Grade C. |
| Row label "Mobile setup (viewport)" | Same line 3308, verbatim. |
| Fail branch + fail fix | §3, verbatim; fail copy already describes the tag's role honestly. |
| Weight 8, priority 84, status logic | Same line 3308 / `priorityFor`; no logic change. |
| Summary mapping ("Your page fits phone screens") | Mirror line 3747, verbatim — sibling, NOT this change (§0 call 2). |
| "Good to know" fold line ("The 'viewport' setting is what makes a page fit a phone screen.") | Mirror line 3763, verbatim — sibling, NOT this change. |
| Area label ("readable on a phone", 14 points) | Mirror line 1823, verbatim — sibling, NOT this change. |
| Fix card (lines 3564–3567) | §3, verbatim. |
| Hour 28 honesty line, Hour 33 "doesn't check" line, Hour 38 third honesty line, Hour 39 thin-page line, Hour 43 "Do this first" line, Hour 46 guessed-topic line, Hour 51 low-score line, Hour 52 no-change line | None shares this change's string; the honesty-line stack is untouched. |
| Hour 55 cross-tool line (landed, line 1359) | Present, verbatim, exactly once — do not re-add or reword. |
| Hour 56 GBP line, Hour 57 aiMention line, Hour 58 clock sentence, Hour 59 stale-preview line | All still queued (0 hits each, §5) — do not touch, do not add. |
| Hour 54 bridge sentence, Hour 58 done-for-you line (free file only, no price) | Present as found; untouched. |
| "What happens next" strip, timelines, fold, plan | No line in them is touched. |
| All 7 fixes, their copy and points | Fix cards are rendered from `checks`; no fix code is in the edited string. |
| $49 card (`#orderCard`), its wording and position at the end of the page | Untouched; no price, link or signup added. |
| Drafter, topic chip, Learn 27, Reviews, dashboard and its three builds, history storage | No code path shared with the row's detail string. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised, no competitor named | The new sentence promises nothing about Google and names no rival. It says what the check measured and what to do instead. |
| No dated line or strip | No date anywhere in the new sentence. |
| "27 checks" static placeholder (Hour 28 line) | Pre-existing, flagged by many Checkers, NOT bundled (same call as Hour 55 §0 item 2). |

## 5. Queue interaction — QUEUED after Hour 59's stale-preview line

**Verdict: this change CAN apply independently of the queued changes ahead of it, but queue discipline still applies — it queues AFTER Hour 59's stale-preview line.** It does not depend on Hours 55–59 landing first. Each queued line was checked against the live build by byte-exact whole-file grep over the mirror (this spec's grounding), plus the inspection's paged reads (see §0 call 3 for the discrepancy):

- **Hour 55 cross-tool line — HAS LANDED.** Present verbatim, exactly once, mirror line 1359: "Another tool will give you a different number for the same page — each tool checks different things and weights them differently. Compare the fixes they agree on, and track this score against itself." It lives in the honesty-line stack; this change is in `analyze()` — no shared code, no ordering hazard.
- **Hour 56 GBP line — NOT landed.** 0 hits for `id="gbpLine"` and 0 hits for "The Google Business Profile item below is marked as needing work". (The inspection's "GBP line PRESENT" matched pre-existing GBP copy — the "Your first visitors" list item and the G4 GBP row — not the queued `gbpLine`.) It is a honesty-stack line; no shared code with this change.
- **Hour 57 aiMention line — NOT landed.** 0 hits for "This row only says AI assistants can read your page". (The inspection's "aiMention line PRESENT" matched the pre-existing `aiScoreNote` — "Fixing the AI block adds no points…" — not the queued line.) No shared code.
- **Hour 58 clock sentence — NOT landed.** 0 hits for "That 3–6 month wait starts the day you publish a fix". The re-check prompt (mirror line 1459) still ends at "…show the benefit in search." with no appendage. (The inspection's "clock sentence PRESENT" matched the pre-existing 3–6 months timeline/re-check text.) No shared code. See §7 item 2 — Hour 58 is marked DONE on the board, yet its sentence is absent; flag, do not fix inside this change.
- **Hour 59 stale-preview line — NOT landed.** 0 hits for "it may still show your old title for a few days or weeks". The preview-card muted line (mirror line 1488) still reads "This is what your page asks Google to show — Google sometimes rewrites titles and descriptions." (The inspection found no line with the word "stale" anywhere and hypothesised the SERP note is the intended line — that hypothesis is NOT adopted here: the queued sentence's exact wording is known from the Hour 59 spec, and it is absent.) No shared code.
- **None of the still-queued lines shares this change's string** (the pass branch of line 3308). The only string that could ever compete for this spot is the pass detail itself, which is this change.
- **Queue discipline still applies:** per the Researcher and the board, this change queues AFTER Hour 59's stale-preview line (full queue: Hour 55 cross-tool → Hour 56 GBP → Hour 57 aiMention → Hour 58 clock sentence → Hour 59 stale-preview → this change), so the Checker verifies one change at a time. The queue is process discipline, not a technical dependency — the surfaces are independent (honesty stack vs re-check prompt vs preview card vs one `add()` call). If Hours 56–59 never land, this reword still applies unchanged — it does not need any of them.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one string changed inside the line-3308 `add()` call — the pass-branch detail only. Nothing else in the file changed — no JS added, no CSS added, no existing line reworded, no new element.
2. **New pass sentence present verbatim in the mobile row's detail on the sample audit** (Sunrise Bakery 60/100, Grade C — the sample HAS the viewport tag, so the sample DOES prove it): the row's "Why it matters" text reads `Your page has the viewport setting, so a phone can size it to the screen. This check only reads that one setting — it doesn't open the page on a phone, so check the text and buttons on a real phone.` — verbatim.
3. **Old sentence absent everywhere in the source:** "Your page is set up to display properly on phones, where most searches happen." — exactly one occurrence today (line 3308, confirmed by grep); after the change, 0 hits in the source AND in both report builders' output strings (the $49 file's FULL CHECKS list must carry the new wording, not the old one — see item 9).
4. **Fail branch verbatim and unchanged** (same line): "A viewport tag is the setting that makes a page fit a phone screen. Without it, your page may look tiny on phones — and Google checks the mobile version first." — plus the fail fix "Add the viewport meta tag, or switch to a mobile-responsive theme." unchanged.
5. **Sample intact** (60/100, Grade C, 26 checks 4/10/12, +6/+8, $49 once) — the score MUST still be 60, since this change takes no points and adds none; **score weights unchanged** (53/14/18/15); **row label, weight 8 and priority 84 unchanged**; **grade pill and verdict sentence verbatim and unchanged**. The rendered sample score must be confirmed by a live run in the apply hour (this spec's 60 is a hand recomputation, §1).
6. **390px:** the row wraps, 0px overflow, no clipped text. The new sentence is longer than the old one (two sentences, ~200 characters) — the Checker confirms it wraps cleanly on a phone-width render and does not push the row's badge or fix text out of view.
7. **No new input, no email/account/signup wording, no link, no promise, no date, no named competitor** anywhere in the new sentence; **$49 card wording verbatim and unchanged**; **no claim the tool now renders the page** — the sentence says the opposite.
8. **Siblings untouched:** summary mapping still "Your page fits phone screens" (line 3747), fold line still "The 'viewport' setting is what makes a page fit a phone screen." (line 3763), area label still "readable on a phone" (line 1823) — recorded as still overstating, for later hours, not fixed here.
9. **Reports:** the $49 file's FULL CHECKS section carries the NEW pass wording for the mobile row (`[PASS] Mobile setup (viewport) — Your page has the viewport setting…`) and no stale copy of the old sentence anywhere in the file; the free file contains no pass-detail copy of this row (it lists fix rows only) and is otherwise unchanged. No report-file edit was made — the flow-through is via the shared `c.detail` string (§0 call 1, §3).
10. **Queue state:** Hour 55 cross-tool line intact (landed, §5); Hours 56/57/58/59 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them.
11. **Builder re-verified the anchors against the live artifact first** (anchor on the pass-detail text verbatim, not on line numbers — line 3308 today will have shifted after Hours 56–59 land) and re-ran the §5 absence checks by grep, since the inspection's queue claims were looser matches (§0 call 3).

## 7. Open items / things that did not ground cleanly

1. **Evidence gap, honest (Researcher open question 6, carried):** the claim that a tagged-but-broken page passes rests on code reading (the parser is one DOM query, line 3004; no render exists in the file). No live audit of a known non-responsive page with a viewport tag was run this hour, and none was run for this spec either. Worth one check on a later hour: audit a fixed-width page with a viewport tag and watch the row pass green.
2. **Hour 58's clock sentence is absent although Hour 58 is marked DONE on the board.** The board records Hour 58 DONE ~04:55 with two Checker PASSes, and the Researcher wrote that the clock sentence "has LANDED (mirror line 1458)". Byte-exact grep over the current build finds 0 hits for the appended sentence, and the re-check prompt (line 1459) ends without it. Either the sentence never landed, or a later build dropped it. This spec does NOT re-add it — that is Hour 58's own line, for its own apply hour — but the Coordinator should ask Hour 58's Builder/Checkers why the sentence is absent before this change's apply hour, since the queue order assumes it lands first.
3. **The siblings still overstate after this lands (Researcher open question 2, carried).** After this change the row is honest while the summary mapping ("Your page fits phone screens"), the fold line and the area label ("readable on a phone") still claim a phone test the audit never ran. Recommended: separate one-line changes in later hours, not folded into this one — they live in different functions and each needs its own Checker look.
4. **The score question (Researcher open question 3, carried).** Should the row's weight (8) or its pass be revisited, since a tag is worth less than a rendered test? Recommended: a later hour's own change, not this one — it changes scores (a page that only has the tag would drop points, and the sample's 60 would move), and it needs its own Checker to verify the sample score, the honest-counts line, the fix tiers and both report files. This hour's copy fix has to exist first so the owner can see what the row actually measured — the Hour 46/56 precedent (label first).
5. **The capability question (Researcher open question 4, carried).** Should the audit ever measure the phone layout for real (a rendered check, or a PSI pointer like line ~2021 does for speed)? Recommended: not as a build — a static one-link fetch cannot render, and PSI's own lab mobile audits are being retired. The honest ceiling for this tool is the sentence this spec proposes. A later hour can decide whether line ~2021's PSI pointer should also mention layout, or whether that belongs in Learn.
6. **Report-file flow-through is source-level, not download-captured.** The $49 file's FULL CHECKS flow-through (§0 call 1) is verified in source only — no $49 download has ever been captured. Checker item 9 stays source-level unless a live download capture is possible in the apply hour.
7. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26. Do not bundle a fix into this change.
8. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T06:48:12Z + SHA-256 `bf7a5017…4b4` + build id `f68bdeef-12f8-4249-85df-ce17d6aa8553`, not by a v-number. The board calls the public link v89; the apply-hour Builder should re-ground against the then-live build.
9. **Public link state not verified.** The inspection did not re-verify the public-link (muse.ai) served version, and no live-browser run was available to this spec's grounding — the rendered sample score is a hand recomputation, not a fresh live load. The public link is a separate share step; do not claim it shows this build until it is re-shared and checked.
10. **No live-browser render was performed in this spec's grounding.** The rendered (post-JS) row detail, grade pill and 390px wrap in a real audit were not observed live by the inspection; the Checker verifies them live in the apply hour (items 2, 5, 6).

## 8. Sources

- Researcher: `hidden_files/hour-60-audit-quality-research.md` (one concrete change, queued after Hour 59's stale-preview line; open questions 1–7 carried in §0/§7).
- Board: `hidden_files/team-board.md` (Hour 60 entry; queue: Hour 55 cross-tool → Hour 56 GBP → Hour 57 aiMention → Hour 58 clock sentence → Hour 59 stale-preview → this change; Hour 60 Job 1 build `f68bdeef`, 06:48:12Z).
- Live ground: inspection `86413fe5-0833-49f4-9946-d9e674c27e02` (build 2026-12-18T06:48:12Z, SHA `bf7a5017…`, build id `f68bdeef-12f8-4249-85df-ce17d6aa8553`) + byte-exact whole-file grep over the local mirror (`~/workspace/ts-spaces/seo-quick-check/index.html`, 465,210 bytes, 5,718 lines).
- Prior art: Hour 55 spec (`hour-55-build-spec.md`) — style model; Hour 56 spec (`hour-56-build-spec.md`) — the "label first" precedent and the anchor-on-text rule; Hour 59 spec (`hour-59-build-spec.md`) — the queued stale-preview sentence's exact wording, used for the §5 absence check.
