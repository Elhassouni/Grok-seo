# Hour 64 — Build Spec: 80+ Verdict Reword (Stop Vouching for Google)

**Status:** SPEC ONLY — NOT applied. Written for the apply-hour Builder.
**Date:** 2026-12-18 ~11:00 Africa/Casablanca
**Source research:** `hidden_files/hour-64-verdict-top-band-research.md` (Hour 64, "what makes a good audit, deeper — the top band claims Google can find you")
**Artifact:** `seo-quick-check`

---

## 1. Grounding — the build this spec is written against

- **Build:** post-Hour-64 build — Hour 59's stale-preview line applied this hour (Job 1). Mirror copy (`~/workspace/ts-spaces/seo-quick-check/index.html`, 5,722 lines, 466,510 bytes, modified 2026-12-18 10:50).
- **Mirror SHA-256:** `84f086236628edc1f340892ddc70bc8175aa948d0aefd9fcd5020b9a75ca9f29`
- **Pre-change snapshot (Hour 64, Job 1):** `hidden_files/hour-64-pre-change/index.html` — SHA `82c4bbea…`, 466,395 bytes. Job 1's edit added exactly 115 bytes (one clause, same line count).
- **Build id / manifest timestamp / content SHA:** PENDING the Job 1 build handoff at spec-writing time (`artifact.status` still showed the edit build running; the mirror had already synced the new source). Per the Hour 56 lesson, no build id or SHA is claimed from the mirror alone. The apply-hour Builder re-grounds against the live artifact first (see §7.10) and records the real build id, manifest timestamp and content SHA from a fresh `artifact.inspect`.
- **Public link:** NOT re-shared — still serves v89. Do not re-share.

**Anchors re-grounded by this Builder against the post-Hour-64 mirror (do NOT trust the Researcher's line numbers blindly — see §6 for the one correction):**

- Verdict ternary `≥80` branch: mirror line **3445** (same as Researcher cited).
- Band strip high band: mirror line **1345** (same as Researcher cited).
- Grade thresholds: line 3391 (`A` from 85, `B` from 70) — unchanged.
- Report-file verdict `vt`: lines 3393–3396 — a DIFFERENT string, unchanged.
- `≥80` honesty text: line 3400 — unchanged.
- Hour 33 "doesn't check" line: line 1360 — unchanged.
- Good to know fold line: line 1422 — unchanged.
- Score note (`setScoreNote`) mid branch: line **2695** — unchanged, NOT this change (see §8.3).
- Report files' "can't see whether Google has indexed this page" lines: 5023 ($49 file), 5060 (free file) — unchanged.
- "27 checks" static placeholder: line 1358 — pre-existing, NOT this change.
- Hour 59's stale-preview line landed this hour at line 1490 (verified 1 hit, verbatim) — it sits BELOW the band strip and ABOVE the verdict ternary; because it changed text inside one line only, it did not move either anchor's line number.

---

## 2. The change (one sentence reworded in two places, nothing else)

The top band's claim "Google can find and understand it" is replaced in both places it is printed as a verdict/band label. The new wording describes the page, not Google — borrowed from the `≥80` honesty text's own shape ("Your page's basics are in good shape").

**Place 1 — verdict sentence, mirror line 3445 (the `verdictSentence` ternary's `≥80` branch):**

Current text (verbatim, exactly once in the file as a full sentence):

> "Your site is in good shape, Google can find and understand it."

New text (verbatim):

> "Your site is in good shape — its basics are clear and easy for Google to read."

**Place 2 — band strip, mirror line 1345 (static `<p class="band" data-band="high">`):**

Current text (verbatim, exactly once in the file):

> "80 or more — in good shape; Google can find and understand it."

New text (verbatim):

> "80 or more — in good shape; the basics are clear and easy for Google to read."

---

## 3. Exact insertion points

- **Place 1 anchor markup (verified from the post-Hour-64 mirror, lines 3444–3451):**

```js
  $("verdictSentence").textContent=score>=80
    ?"Your site is in good shape, Google can find and understand it."
    :score>=60
    ?"OK, but Google is missing you. Fix the 2 things below first."
    :score>=40
    ?"Your site is hard for Google to read. Fix the 2 things below first."
    :"Google is struggling to understand your site at all. Fix the 2 things below first.";
  var bandKey=score>=80?"high":score>=60?"mid":score>=40?"low":"vlow";
```

- **Place 2 anchor markup (verified from the post-Hour-64 mirror, lines 1344–1348):**

```html
            <div class="score-bands" aria-label="What the score means">
            <p class="band" data-band="high"><b>80 or more</b> — in good shape; Google can find and understand it.</p>
            <p class="band" data-band="mid"><b>60 to 79</b> — OK, but Google is missing you.</p>
            <p class="band" data-band="low"><b>40 to 59</b> — hard for Google to read.</p>
            <p class="band" data-band="vlow"><b>Under 40</b> — Google is struggling to understand your site at all.</p>
            </div>
```

- **What changes:** only the two quoted strings above. No tag, class, threshold, weight, grade, highlight logic (`bandKey` / `data-band` toggle, lines 3451–3453) or JS structure changes.
- **What does NOT change:** the other three verdict branches and the other three band lines, verbatim. No new element, no new CSS/JS/id/link/input/signup. No score, weight, grade or behaviour change.
- **Sample-proves-it — NO, by design:** the sample scores 60/100 Grade C, so it renders the MID verdict ("OK, but Google is missing you. Fix the 2 things below first.") and highlights the mid band. The `≥80` sentence never renders on the sample. The apply-hour Checker verifies the top band by code reading (see §7.1) and must NOT claim the sample proves it.

---

## 4. What stays untouched

- **Sample audit:** Sunrise Bakery, 60/100 Grade C, 26 checks (4 fix / 10 improve / 12 good), all 7 fix cards, 7-day plan — unchanged. The sample MUST still score 60, since this change takes no points and adds none.
- **Score, weights, grades:** 53/14/18/15 strip, grade thresholds (A from 85, line 3391), band thresholds (80/60/40) — unchanged.
- **Report files:** both use `vt` (lines 3393–3396: "Strong page — now it's about authority" for ≥85), NOT the verdict sentence. The new wording appears on the page only, never in either downloaded report. The Checker verifies the old sentence is absent from both files (see §7.9).
- **Honesty lines, all verbatim:** Hour 28 "27 checks" placeholder (line 1358, pre-existing), Hour 33 "doesn't check" line (line 1360), Hour 38 third honesty line, Hour 39 thin-page line, Hour 43 "Do this first" line, Hour 46 guessed-topic line, Hour 51 low-score line, Hour 52 no-change line, Hour 55 cross-tool line, Hour 56 GBP line, Hour 57 aiMention line, Hour 58 clock sentence (live), the `≥80` honesty text (line 3400 — it is already right).
- **Queued lines ahead of this one — do NOT touch:** Hour 59 stale-preview (LANDED this hour, line 1490), Hour 60 mobile-row reword, Hour 61 sample-label, Hour 62 "no cheaper step", Hour 63 social-row pass reword.
- **$49 card and ALL its wording, and its position at the end of the page** — unchanged.
- **Score note (`setScoreNote`, lines 2690–2700)** — unchanged, including the mid-band sibling at line 2695 (see §8.3). Different string, different function, later hour's change.
- **Learn lesson 14's "Try it on your site" paragraph (line 2223)** — unchanged in this change, but flagged: see §6, correction 1.
- **One-link rule:** no new input, no keyword/description/location/signup field, no email field.
- **No new CSS, id, JS, link, or styling class.** The edit is text inside two existing strings only.

---

## 5. Queue interaction — queues after Hour 63's social-row reword

- **Verdict: INDEPENDENT, sequenced last in the current queue.** This change touches two strings (verdict ternary, band strip) that no queued change touches. Hour 60 touches the mobile row, Hour 61 touches the two report builders, Hour 62 touches `#orderCard`, Hour 63 touches the social row's PASS branch. No shared markup, no shared text, no shared JS.
- **Queue order (for the record):** Hour 58 clock sentence (LANDED, Hour 63) → Hour 59 stale-preview (LANDED, Hour 64 Job 1) → Hour 60 mobile-row reword → Hour 61 sample-label → Hour 62 "no cheaper step" → Hour 63 social-row pass reword → **this 80+ verdict reword**.
- **Queue state verified by exact-text grep on the post-Hour-64 mirror (this Builder):** Hour 58 clock sentence ("That 3–6 month wait starts the day you publish a fix") 1 hit; Hour 59 stale-preview ("it may still show your old title for a few days or weeks") 1 hit, line 1490; Hour 60 new mobile detail ("This check only reads that one setting") 0 hits — old detail ("Your page is set up to display properly on phones") still present, 1 hit; Hour 61 sample label ("Sample audit — Sunrise Bakery is a made-up example site") 0 hits; Hour 62 ("No cheaper step to buy first") 0 hits; Hour 63 new social sentence ("it doesn't check the share image") 0 hits — old sentence ("When someone shares your page, it shows a proper title and image.") still present, 1 hit. Hour 54 bridge ("Everything above is free and stays free") 1 hit.

---

## 6. Researcher grounding corrections (Hour 63 precedent — Builder corrects, Coordinator decides)

1. **THIRD occurrence of the phrase missed — Learn lesson 14, line 2223.** The Researcher claimed the old verdict sentence occurs exactly once in the whole file (line 3445) and the old band text exactly once (line 1345). Those two counts are correct for the FULL strings. But the PHRASE "Google can find and understand it" occurs **3 times**, not 2: the third is in Learn lesson 14 ("Why your pages aren't showing up — and the 5-minute check that tells you", `<summary>` line 2193), in the "Try it on your site" paragraph at line 2223: "Paste your link into SEO Quick Check and get your score out of 100. It reads your page and tells you, in plain words, whether Google can find and understand it — and what to fix first. Free forever, no account, no email, no card."
   - It is a DIFFERENT sentence (marketing/CTA copy inside a lesson, not the verdict), so it is NOT folded into this change — this spec still changes exactly two places.
   - But it makes the SAME overclaim in a third place, in the lesson that teaches indexing. Flagged here as open question 1 (§8.1) for the Coordinator: reword it in a later hour (suggested: "whether your page is clear and easy for Google to read"), or leave lesson copy alone. The apply-hour Checker must NOT claim the old phrase is gone from the whole file after this change — it will still be at line 2223.
2. **No other grounding errors found.** All other Researcher line numbers re-verified exact against the post-Hour-64 mirror: verdict 3445, band strip 1345, grade 3391, `vt` 3393–3396, honesty 3400, Hour 33 line 1360, fold 1422, score note 2690–2700 (mid branch 2695), report lines 5023/5060, "27 checks" placeholder 1358, band highlight logic 3451–3453. Queue counts re-verified (see §5); the Researcher's queue note was written against the post-Hour-63 mirror, before Hour 59 landed — Hour 59 is now LANDED, which this spec records.
3. **Researcher's honest gap stands:** no live 80+ audit was runnable (sample scores 60; sandbox blocks the live Microlink fetch). The top-band sentence is verified by code reading only — see §7.1.

---

## 7. Verification checklist for the apply-hour Checker

1. New `≥80` sentence present verbatim in BOTH places — the verdict ternary's `≥80` branch (line 3445 at spec time) and the high band line (line 1345) — **verified by code reading of both strings**, because the sample scores 60 and therefore does NOT prove the top-band sentence. If a live audit of a page scoring 80+ can be run, that audit proves it — otherwise the Checker records the live proof as outstanding, not as a pass, and does NOT claim the sample proves it.
2. Old verdict sentence ("Your site is in good shape, Google can find and understand it.") absent as a verdict/band string (exactly one occurrence before, line 3445) and old band text ("in good shape; Google can find and understand it.") absent (exactly one occurrence before, line 1345). NOTE: the phrase "Google can find and understand it" will STILL occur once, at Learn lesson 14 line 2223 — that is the flagged third occurrence (§6.1), not a missed edit. Do not FAIL on it; record it.
3. The other three verdict branches and the other three band lines verbatim and unchanged, and the sample still renders the mid verdict ("OK, but Google is missing you. Fix the 2 things below first.") with the mid band highlighted.
4. Sample intact: Sunrise Bakery, 60/100 Grade C, 26 checks (4 fix / 10 improve / 12 good), all 7 fixes, 7-day plan. The score MUST still be 60.
5. Score weights unchanged (53/14/18/15); grade thresholds unchanged (A from 85); band thresholds unchanged (80/60/40); band highlight logic unchanged.
6. 390px: verdict sentence and band strip wrap, 0px horizontal overflow, no clipped text; exactly one visible `#siteUrl`; no page JS errors (Google Fonts sandbox failures excepted).
7. $49 card wording unchanged (heading, price line, four bullets, reassure line, bridge paragraph); Hour 54 bridge unchanged; Hour 59 stale-preview line (line 1490) unchanged; Hour 58 clock sentence unchanged.
8. No new CSS, id, JS, link, input, or signup/email wording introduced; no other element moved. Grep-verify each new sentence occurs exactly once in the whole file.
9. Both report files checked for the old sentence — absent in both (they use `vt`; the new wording should reach neither file). Record which was checked and the result.
10. Builder first re-verifies both anchors against the live artifact (lines 1345 and 3445 at spec time; re-ground after Hours 60/61/62/63 land, since line numbers will have shifted) and records the new build id, manifest timestamp and content SHA from a fresh inspection.
11. Checker sign-off: PASS/FAIL + what was seen, on the team board. FAIL goes back to the Builder with the defect written on the board; do not call the hour done on a FAIL.

---

## 8. Open items

1. **Third occurrence — Learn lesson 14, line 2223** (see §6.1). Same overclaim ("whether Google can find and understand it") in the "Try it on your site" paragraph of the indexing lesson. NOT in this change — Coordinator to decide: a later hour rewords it (suggested: "whether your page is clear and easy for Google to read"), or lesson copy is left alone. Do NOT decide here.
2. **The band mismatch** (Researcher OQ2): the "high" verdict band starts at 80 but the `≥80` honesty text only applies from 85, and Grade A starts at 85 (line 3391). A site scoring 80–84 gets the "in good shape" verdict and Grade B, while its honesty text is the 60–84 one ("Your page's basics are mostly in place"). Later hour's own change — either move the high band to 85 or reword the 80–84 honesty text; do not fold it into this line.
3. **The mid-band sibling** (Researcher OQ3): the 60–79 score note (line 2695): "A good start — every site begins unseen, and two fixes get Google to notice you." Two fixes do not get Google to notice a page; indexing does, on Google's clock. Same overclaim, one band down. Later hour's own change — reword to "two fixes get your page ready for Google to notice" or similar; NOT part of this spec.
4. **The indexing question** (Researcher OQ4): should the tool ever tell the owner whether Google has actually indexed the page? Recommended: not as a build — the tool cannot ask Google from a static page; the honest move is the Search Console step the page already recommends. A later hour can decide whether the re-check prompt or Learn should carry the "check in Search Console whether Google has found you" step more prominently.
5. **Evidence gap, honest:** no live 80+ audit was run — the new top-band sentence is verified by code reading only (sample scores 60, proves the mid band). The standing sandbox limitation (Microlink blocked) means the live proof is likely outstanding, not failed. Same honest pattern as Hours 60 and 63.
6. **"27 checks" placeholder** (line 1358) stays a known pre-existing item (not this change). The static pre-JS fallback says 27 while the engine renders 26.
7. **Job 1 build id/SHA pending:** at spec-writing time the Hour 64 Job 1 build handoff had not arrived (`artifact.status` still "running"; mirror already synced). The apply-hour Builder must record the post-Hour-64 build id, manifest timestamp and content SHA from a fresh inspection — do not carry the mirror SHA (`84f08623…`) as the build SHA.
8. Public link still serves v89 — re-share only on Ayoub's explicit ask.
