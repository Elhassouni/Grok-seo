# Hour 69 — Build Spec: Meta Description Reword ("2 free fixes" → "all 7 fixes")

**Status:** SPEC ONLY — NOT applied. Written for the apply-hour Builder.
**Date:** 2026-12-18 ~15:51 Africa/Casablanca
**Source research:** `hidden_files/hour-69-competitors-research.md` (Hour 69, "competitors, deeper — what a free-audit page shows above the fold, and what Google still says about us")
**Artifact:** `seo-quick-check`

---

## 1. Grounding — the build this spec is written against

- **Build:** post-Hour-69-Job-1 build — Hour 64's 80+ verdict reword applied this hour (Job 1). Build id `dca09487-9b7f-4d79-ac04-5cfe07701c39`, manifest built_at 2026-12-18T15:48:09.544740665+00:00, content SHA-256 `b6d4f9b7f0c224fe3e02f94a8cb638bb7b147ab1ce111993e37d12de668f02ea` (from fresh read-only inspection `7e8ec72b-dca4-4fd9-90ab-c75fa87e4536`).
- **Mirror:** `.space-build/index.html` 467,253 bytes, 5,725 lines. Pre-change snapshot for Job 1 (`hidden_files/hour-69-pre-change/index.html`) was 467,220 bytes — Job 1 added exactly 33 bytes in two lines, no line added or removed.
- **Public link:** NOT re-shared — still serves v89. Do not re-share.

**Anchors re-grounded by this Builder against the post-Job-1 build (do NOT trust the Researcher's line numbers blindly — see §6 for the corrections and the unverified lines):**

- Meta description: mirror line **9** (same as Researcher cited). Job 1 touched only lines 1345 and 3446, both below line 9, and added no lines — so line 9 is unchanged by Job 1. The apply-hour Builder still re-grounds it first (see §7.10).
- Title: line 8 — unchanged.
- Meta-description reader code: line 2999 (`meta:metaContent('meta[name="description"]')`) — unchanged, NOT this change.
- Hour 64's new verdict/band wording: lines 3446 and 1345 — LANDED this hour, unchanged by this spec.
- "2 free fixes" siblings: lines 1445–1446 (heading/subline), 1771 (closing strip), 3396 and 3410 (score-note strings), 3975 (Hour 23 code comment) — all unchanged, NOT this change.

---

## 2. The change (one attribute value in one line, nothing else)

The meta description still says "your 2 free fixes" about a tool that has given all 7 fixes free since 2026-12-17. The hero says 7; the search result says 2. Change only the meta description's count phrase, borrowing the hero lede's own "Your score and your 7 fixes" shape.

**Place 1 — meta description, mirror line 9 (the only `<meta name="description">` tag):**

Current text (verbatim, exactly once in the file as a full sentence):

> `<meta name="description" content="Free SEO audit in plain English. Paste your website link — that's all — and get a score, your 2 free fixes, and a 7-day plan.">`

New text (verbatim):

> `<meta name="description" content="Free SEO audit in plain English. Paste your website link — that's all — and get a score, all 7 fixes, and a 7-day plan.">`

Only "your 2 free fixes" becomes "all 7 fixes". The rest of the sentence is unchanged, word for word. The title (line 8) is unchanged.

---

## 3. Exact insertion points

- **Place 1 anchor markup (verified from the pre-Job-1 mirror, line 9; Job 1 did not touch it):**

```html
<meta name="description" content="Free SEO audit in plain English. Paste your website link — that's all — and get a score, your 2 free fixes, and a 7-day plan.">
```

- **What changes:** only the quoted attribute value above, inside the existing tag. No tag, class, threshold, weight, grade, check, fix card, plan day, report file or visible layout changes.
- **What does NOT change:** anything visible on the rendered page. The meta description is invisible on the page. No new element, no new CSS/JS/id/link/input/signup.
- **Sample-proves-it — NO, by design:** the sample scores 60/100 Grade C and the meta description never renders on the page at all. The apply-hour Checker verifies this change by source grep of the FULL meta line (see §7.1) and must NOT claim a rendered sample or a live Google snippet proves it.

---

## 4. What stays untouched

- **Sample audit:** Sunrise Bakery, 60/100 Grade C, 26 checks (4 fix / 10 improve / 12 good), all 7 fix cards, 7-day plan — unchanged. The sample MUST still score 60, since this change takes no points and adds none.
- **Score, weights, grades:** 53/14/18/15 strip, grade thresholds (A from 85), band thresholds (80/60/40) — unchanged.
- **Report files:** neither carries the page's meta description. "Free SEO audit in plain English" is exactly 1 hit in the whole file (line 9) — that single hit IS the proof. Both report builders use `vt` for their score line (verified in the Job 1 inspection), not the meta description. The new wording appears in neither downloaded report.
- **Title (line 8):** "SEO Quick Check — Paste your link, get your audit" — verbatim, unchanged.
- **Hero and ALL its copy** (H1, lede, reassure lines, 3-step strip, audit-shows list, example teaser) — verbatim, unchanged.
- **The six other "2 free fixes" occurrences — verbatim, NOT this change:** heading/subline (lines 1445–1446), closing strip (line 1771), score-note strings (lines 3396, 3410), Hour 23 code comment (line 3975). They are siblings for later hours (see §8.2–8.3).
- **Meta-description reader code (line 2999)** — verbatim, unchanged. It is the proof the tool itself treats the meta description as the snippet text.
- **Honesty lines, all verbatim:** Hour 28 "27 checks" placeholder (pre-existing), Hour 33 "doesn't check" line, Hour 38 third honesty line, Hour 39 thin-page line, Hour 43 "Do this first" line, Hour 46 guessed-topic line, Hour 51 low-score line, Hour 52 no-change line, Hour 55 cross-tool line, Hour 56 GBP line, Hour 57 aiMention line, Hour 58 clock sentence (live), Hour 59 stale-preview line (live), Hour 60 mobile-row reword (live), Hour 61 sample-label line (live), Hour 62 "no cheaper step" line (live), Hour 63 social-row pass reword (live), Hour 64 80+ verdict reword (LANDED this hour — do not touch).
- **$49 card and ALL its wording, and its position at the end of the page** — unchanged.
- **Learn lesson 14's "Try it on your site" paragraph (line 2224)** — unchanged in this change (flagged for a later hour, see Hour 64 spec §8.1).
- **One-link rule:** no new input, no keyword/description/location/signup field, no email field.
- **No new CSS, id, JS, link, or styling class.** The edit is text inside one existing attribute value only.

---

## 5. Queue interaction — queues after Hour 68's canonical pass reword

- **Verdict: INDEPENDENT, sequenced last in the current queue.** This change touches one attribute value in the `<head>` that no queued change touches. Hour 65 touches the coverage line, Hour 66 touches the comparison line, Hour 67 touches the HTTPS pass detail, Hour 68 touches the canonical pass detail. No shared markup, no shared text, no shared JS. Hours 65–68 all edit body copy at lines 1300+; none of them can move line 9.
- **Queue order (for the record):** Hour 64 80+ verdict reword (**LANDED, Hour 69 Job 1**) → Hour 65 coverage line → Hour 66 comparison line → Hour 67 HTTPS pass reword → Hour 68 canonical pass reword → **this meta-description reword**.
- **Queue state verified by exact-text grep on the pre-Job-1 mirror (this Builder; Job 1 touched none of these strings):** Hour 64 new verdict/band texts 0 hits before Job 1 (now LANDED — see §6.1); Hour 65 new coverage line ("Doing all 7 fixes wins back about") 0 hits; Hour 66 new comparison line ("Your free report above already has your score and all 7 fixes") 0 hits; Hour 67 new HTTPS reword ("Your address starts with https://") 0 hits — old HTTPS pass ("Google trusts secure pages and browsers don't warn visitors away") still present, 1 hit, line 3303; Hour 68 new canonical reword ("Your page has a canonical tag") 0 hits — old canonical pass ("You've told Google which version of this page is the main one") still present, 1 hit, line 3312; Hour 63 old social sentence 0 hits (LANDED, Hour 68). Hour 54 bridge ("Everything above is free and stays free") 1 hit.

---

## 6. Researcher grounding corrections (Hour 63 precedent — Builder corrects, Coordinator decides)

1. **Queue correction — Hour 64 has LANDED since the research was written.** The Researcher's grounding table lists Hour 64's new verdict text as QUEUED (0 hits, correct at research time, ~15:46). Job 1 of this hour applied it (build `dca09487-9b7f-4d79-ac04-5cfe07701c39`, manifest 2026-12-18T15:48:09Z, content SHA `b6d4f9b7…`). The corrected queue is §5 above: Hours 65–68 still queued ahead of this change; Hour 64 is done. No other queue entry changes.
2. **"2 free fixes" 7-hit count — CONFIRMED exact.** Re-grepped by this Builder on the pre-Job-1 mirror: exactly 7 hits, at lines 9, 1445, 1446, 1771, 3396, 3410, 3975 — the Researcher's lines match exactly. The Checker must therefore grep the FULL meta line, not the phrase: after this change the phrase still has 6 hits, and a phrase grep cannot prove this change.
3. **Line-2999 JS reader claim — CONFIRMED exact.** Line 2999 reads `meta:metaContent('meta[name="description"]'),` — JS code that reads a page's meta description during an audit. Untouched by this change, and it is the proof the tool itself treats the meta description as the snippet text.
4. **Neither report file carries the meta description — CONFIRMED.** "Free SEO audit in plain English" is exactly 1 hit in the whole file (line 9), and the Job 1 inspection confirmed both report builders (`fullReportText`, `freeReportText`) build their score line from `vt`, not from any page meta text. The new wording reaches neither report file.
5. **"all 7 fixes" 3-hit count — CONFIRMED exact.** 3 hits before this change (hero lede, audit-shows list, example teaser). The new meta text makes it 4. The Checker verifies exactly 4 hits after the change, with the fourth at line 9.
6. **Line numbers NOT independently re-verified by this Builder — apply-hour Builder to re-ground:** the hero lede (Researcher: line 1270, "Your score and your 7 fixes, in plain English."), hero step 3 (Researcher: line 1287, "Your score + first fix"), and the three Learn "two free fixes" lines (Researcher: lines 1832, 1843, 2321). None of these is touched by this change, and none was re-grepped here — they are recorded as Researcher-stated only. (Related precedent: the Hour 64 spec's anchors drifted by one line — verdict 3445→3446, lesson 14 2223→2224 — so the apply-hour Builder re-grounds every line number, including line 9, before editing.)
7. **No other grounding errors found.** Meta line 9 verbatim confirmed by this Builder's own grep before Job 1; title line 8, closing strip line 1771, score-note lines 3396/3410, comment line 3975 all confirmed at the cited lines. The Researcher's honest gap stands: Google rewrites snippets and re-crawls on its own clock — see §7.1 and §8.5.

---

## 7. Verification checklist for the apply-hour Checker

1. New meta description present verbatim at line 9 (re-grounded) — **verified by source grep of the FULL meta line**, because "2 free fixes" still has 6 other hits in the file and a phrase grep cannot prove this change. **Google snippet proof is impossible:** Google rewrites snippets sometimes and re-crawls on its own clock, so no Checker can prove the new text is what Google shows tomorrow. The verifiable claim is only that the page now offers Google the true description. Record the live Google proof as outstanding, not as a pass, and do NOT claim the sample or a search result proves it.
2. Old meta sentence ("get a score, your 2 free fixes, and a 7-day plan") absent everywhere in the source (exactly one occurrence before this change, line 9). The Builder confirms the count before and after.
3. "Free SEO audit in plain English" still exactly 1 hit in the whole file, at line 9 — and neither report file carries the new or the old meta text.
4. "all 7 fixes" exactly 4 hits after the change (hero lede, audit-shows list, example teaser, meta description at line 9). "2 free fixes" exactly 6 hits after the change (lines 1445, 1446, 1771, 3396, 3410, 3975).
5. Sample intact: Sunrise Bakery, 60/100 Grade C, 26 checks (4 fix / 10 improve / 12 good), all 7 fixes, 7-day plan. The score MUST still be 60.
6. Score weights unchanged (53/14/18/15); grade thresholds unchanged (A from 85); band thresholds unchanged (80/60/40).
7. 390px: no visible change expected (meta is invisible on the page) — the Checker verifies 0px overflow as usual and records that the change is head-only, so no layout check applies. Exactly one visible `#siteUrl`; no page JS errors (Google Fonts sandbox failures excepted).
8. $49 card wording unchanged (heading, price line, four bullets, reassure line, bridge paragraph); title (line 8) verbatim and unchanged; Hour 64 verdict/band reword (lines 1345/3446) unchanged.
9. No new input, no email/account/signup wording, no link, no promise, no date anywhere in the new text; no new CSS, id, JS, link, input, or signup/email wording introduced; no other element moved. Grep-verify the new meta sentence occurs exactly once in the whole file.
10. Builder first re-verifies the anchor against the live artifact (line 9 at spec time; re-ground after Hours 65/66/67/68 land — those edits are all in the body at lines 1300+, so line 9 should not move, but verify anyway) and records the new build id, manifest timestamp and content SHA from a fresh inspection.
11. Checker sign-off: PASS/FAIL + what was seen, on the team board. FAIL goes back to the Builder with the defect written on the board; do not call the hour done on a FAIL.

---

## 8. Open items

1. **Queue position** — this change queues after Hour 68's canonical pass reword (full queue: Hour 64 LANDED → Hour 65 coverage line → Hour 66 comparison line → Hour 67 HTTPS pass reword → Hour 68 canonical pass reword → this change). The apply-hour Builder must re-ground against the live artifact first (the anchor is line 9 today; Hours 65–68 edit body copy only, so it should stay line 9 — verify anyway).
2. **The "Your 2 free fixes" heading and subline (lines 1445–1446) and the score-note strings (lines 3396, 3410)** — the first two fix cards are still headed "Your 2 free fixes" with "Your 2 free fixes are free forever — no account, no card, and they never expire.", and the score notes still say "Start with the 2 free fixes below." Since all 7 fixes are free, the heading now names a subset as if it were the whole free offer — the same stale count, one section down. Later hour's own change — either rename the section ("Your first 2 fixes") or fold the distinction away; do NOT fold it into this line, which only fixes the search snippet.
3. **The closing strip (line 1771: "One link, one score, 2 free fixes, 7 days.") and the three Learn lines (1832, 1843, 2321)** — the same stale "2" in visible copy and in teaching content. Later hours' own changes, one line each — the strip first (visible on the page), the Learn lines after (they are article content, and article edits go through the blog team's Editor check).
4. **Hero step 3 (line 1287, "Your score + first fix")** — the only hero line that still talks about one fix. It is not wrong (fix 1 is the first thing to do), so it is an observation, not a change. A later hour can decide whether it should read "Your score + 7 fixes" — but that would duplicate the lede directly above it, so the case for changing it is weak.
5. **Evidence gap, honest:** Google rewrites snippets and re-crawls on its own clock, so the new meta text cannot be proven live in search by any Checker. The verifiable claim is only that the page now offers Google the true description. Same honest pattern as Hours 60/63/64: record the live proof as outstanding, not as a pass.
6. **"27 checks" placeholder** (line 1358) stays a known pre-existing item (not this change). The static pre-JS fallback says 27 while the engine renders 26.
7. **Third occurrence — Learn lesson 14, line 2224** (Hour 64 spec §8.1). Same overclaim ("whether Google can find and understand it") in the "Try it on your site" paragraph of the indexing lesson. NOT in this change — Coordinator to decide: a later hour rewords it (suggested: "whether your page is clear and easy for Google to read"), or lesson copy is left alone. Do NOT decide here.
8. Public link still serves v89 — re-share only on Ayoub's explicit ask.
