# Hour 62 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 62 (second hour of the Hours 61–64 block). **Date:** Friday 2026-12-18.
**Topic:** Sales, deeper — "The first dollar": one "no cheaper step" line in the $49 card, stating that $49 once is the only paid step on the page (Researcher: `hour-62-sales-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new static paragraph reusing the existing `.order-once` class, directly after the "$49 once" paragraph and directly before the "Yours to keep" paragraph, inside `#orderCard`. Exact copy: "No cheaper step to buy first — $49 once is the only paid step on this page." No score/points/price/input change; no new CSS, no new JS, no new id, no new fetch, no link, no email, no signup, no date, no competitor price. The line is always visible — on the sample exactly as on a real audit — because the $49 card is always visible at the end of the page.

## 0. Judgement calls the Builder made — read this first

Five calls, each one-word-overridable by the Coordinator:

1. **The line is static with no id and no JS — it follows the Hour 55 static shape, not the conditional honesty-line shape.** Unlike the Hour 57 aiMention line (conditional, id + render set), this claim is true on every view of the page: the page has exactly one paid element (the $49 card); everything else is free, and there is no trial price, monthly plan or cheaper tier anywhere in the file (0 hits for "cheaper", "only paid", "trial price", "monthly plan" in the whole mirror, §5). A condition would be machinery for a fact that never varies. Static HTML, one line, no render set.
2. **Reuse `.order-once`, do not invent a class — and the reuse is safe because BOTH `.order-once` rules were verified (§3).** The class has a base rule (mirror line 452) and a later warm-theme override inside the card scope (mirror line 621, amber background, dashed sunrise border). Both neighbours (lines 1525, 1526) are inside `#orderCard`, so the override governs them — and it will govern the new line identically, since the new line sits between them in the same card. No new CSS rule is needed or wanted.
3. **The insert point is recorded as "directly after the $49 once paragraph, directly before Yours to keep" — anchor on the exact text of both neighbours, never on line numbers.** The Researcher's cited line numbers are off by one at the block edges (§1, §7 item 1): the bridge is at 1519 not 1518, the card opens at 1521 not 1520. The two anchor paragraphs themselves (1525, 1526) match the Researcher's numbers exactly, but the apply hour must still anchor on their verbatim text, because Hours 58–61 landing first would shift every line below them.
4. **The Researcher's queue corrections are adopted, with the Hour 61 error recorded, not repeated (§5, §7 item 2).** Hour 57's aiMention line HAS landed (verified at mirror lines 1368 and 3468, and by the inspection's build identity) — it is off the queue. Hour 58's clock sentence has NOT landed (0 hits by exact-text grep; the re-check prompt at line 1461 still reads the old text) — Hour 61's research file claimed it had landed, and that claim is wrong; Hour 61's own Checkers verified it absent. The correct queue after this hour is Hour 58 clock → Hour 59 stale-preview → Hour 60 mobile reword → Hour 61 sample-label → this line.
5. **The inspection's "27 checks" recommendation is NOT adopted.** The grounding inspection (f27bae12) flagged the static `#honestyLine` saying "27 checks" while the rendered audit says 26, and recommended changing it to 26. That is a second change to a different paragraph, pre-existing since before this hour, already flagged by Checkers of Hours 48, 49, 51, 52, 56 and by the Hour 57 spec (§7 item 7). It is recorded in §7 item 3 and stays out of this build.

One further note: this spec's grounding rests on a read-only inspection of the captured build plus the latest captured audit document-text, cross-checked by byte-level grep over the local mirror (§1). No live-browser run was performed. The Checker verifies the rendered behaviour live in the apply hour.

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `f27bae12-b13d-418d-9023-4c0faf0198ae` (repair_authorized: false). No repair or edit made. Independent read-only inspection; I did NOT read or copy the Researcher's inspection id or its verdict — all anchors below were re-grounded by this inspection and by byte-level grep over the mirror.
- **Live build in the bundle:** built **2026-12-18T08:45:45.715480793+00:00** (`.space-build/manifest.json`) / **2026-12-18T08:45:46.87Z** (`.space-build-cvm/manifest.json`, same `source_standard_sha256`), content SHA-256 **`9ede169d7dd12c912087c5889168664d4b75db903a6134b98a39569b9226aac1`**, current build id **`d10d6eef-5cca-45cc-a50b-09c26b53d6c3`** (from the inspection snapshot; no build-id field exists in either manifest — only `built_at` and `content_sha256`). This is the build the task named as the post-Hour-62 build (Hour 57's aiMention line landed in it) — verified, not assumed.
- **Mirror cross-check:** `~/workspace/ts-spaces/seo-quick-check/index.html`, **466,234 bytes, 5,722 lines**, modified 2026-12-18 08:45. Every anchor in §2–§3 was confirmed in the mirror by mechanical grep/sed as well as by the inspection's chunked read. Where the two disagree, §7 says so.
- **Mirror SHA note (honest):** the mirror file's own SHA-256 is `b5114c0c0712d2b5280332218e02bbe572892878bdd9f596274bb1ef8d4c57f4`, which differs from the manifest's content SHA `9ede169d…`. The manifest SHA is the build's content SHA (source standard), not a hash of the mirrored file — the two are not expected to match. Cite the manifest SHA (`9ede169d…`) as the build identity, not the mirror file hash.
- **Line-count discrepancy (recorded honestly, §7 item 1):** the Researcher cites the mirror as 466,234 bytes, **5,720 lines**. The mirror now reads **5,722 lines** at the same byte size. The byte size matches exactly; the two-line difference is consistent with the aiMention build adding one HTML paragraph line and one render-set line after the Researcher's read (the post-Hour-61 mirror was 5,720 lines). All anchors in this spec were re-verified by exact-text grep against the 5,722-line mirror, so the discrepancy does not affect the change — but the apply hour must re-ground line numbers again, and anchor on text.
- **Version label gap (recorded honestly, same as Hours 44–57):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89 and the public link still serves v89 — this build is preview-only until re-shared with Ayoub's approval. Do not cite any other v-number until a version marker exists in the build.
- **Sample state (inspection + latest captured audit `audits/2026-12-18T08-45-47Z-038795366/document-text.txt`, nav 200, mobile overflow 0px):** Sunrise Bakery, 60/100, Grade C, 26 checks (4 to fix · 10 to improve · 12 already good), area shares 53 + 14 + 18 + 15 = 100. The rendered audit shows the bridge sentence, both $49 paragraphs, and the score breakdown verbatim. No console errors except 4 Google Fonts fetch failures in the harness environment (sandbox egress blocks, not a page defect).
- **Absence-evidence caveat (honest, and stronger than the inspection's):** the mirror greps in this spec ARE byte-level (`grep -c` over the whole 5,722-line file): "No cheaper step to buy first" 0, "cheaper" 0, "only paid" 0, "trial price" 0, "monthly plan" 0, Hour 58 clock sentence 0, Hour 61 sample label "Sample audit — Sunrise Bakery" 0 (§5). Absence for those strings is confirmed by grep, not probable. The inspection's one gap was that it had no shell/grep, so its absence claims rested on chunked reads — corrected here by grep (§5, §7 item 4).

## 2. The change — exact old text / new text (verbatim)

The change touches exactly one place: one new static paragraph. Nothing else. No JS, no CSS, no id.

### 2a. The new paragraph — directly after the "$49 once" paragraph, directly before "Yours to keep"

**Location:** inside `#orderCard`, between its two existing `.order-once` paragraphs.

**Old text** (verbatim — the two adjacent paragraphs, mirror lines 1525–1526; copy exactly, including the em-dashes):

```html
        <p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>
        <p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
```

**New text** (verbatim — the same two paragraphs with one new paragraph inserted between them; 8-space indent, same as its neighbours; copy exactly, including the em-dash):

```html
        <p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>
        <p class="order-once">No cheaper step to buy first — $49 once is the only paid step on this page.</p>
        <p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
```

**The new paragraph on its own** (verbatim — this is the entire diff):

```html
        <p class="order-once">No cheaper step to buy first — $49 once is the only paid step on this page.</p>
```

Inserted directly after the "$49 once" paragraph (mirror line 1525) and directly before the "Yours to keep" paragraph (mirror line 1526), inside `#orderCard`. **Anchor on the "$49 once" text verbatim, not on a line number** — the queue ahead will shift lines. **Adjacency note:** the new line is a separate paragraph — do not merge it into either neighbour, and do not reword either neighbour. The three lines are siblings in order: price terms → no cheaper step → ownership. **No `id` is added** — the line is identified by its exact text; the Checker greps for it (§6 item 1). **No render set is added** — the line is static HTML, always visible, on the sample exactly as on a real audit.

**No "No cheaper step" line exists today.** Byte-level grep over the whole mirror: 0 hits for "No cheaper step to buy first", 0 for "cheaper", 0 for "only paid". The apply-hour Builder re-verifies by grep before applying.

**Behaviour:** the line renders on every view of the page — sample, live and re-check — in the same place, directly under the "$49 once" line and above "Yours to keep". It never appears in the $49 report or the free report (it is a card line, not a report line). It does not move with the score and does not change with it. It does not touch the download: the button, `downloadFullReport`, and `#orderNote` behave exactly as today. It states a fact about this page only — it names no competitor, no competitor price, no trial, no subscription, no date, and it promises nothing about rankings.

**Why this exact form:**
- Same class as its neighbours, so it inherits their look exactly (§3) — the three price facts read as one block, not as a new element.
- The copy reuses the page's own "$49 once" wording, so no new copy to learn; the em-dash matches the neighbours' punctuation.
- The claim is true by construction: the page has exactly one paid element (the $49 card); every other surface — the audit, the 7 fixes, the drafter, the robots tester, the dashboard, the 7-day plan, both report downloads in the demo — is free, and there is no trial price, monthly plan or cheaper tier anywhere in the file (0 hits, §1/§5).
- Static, not conditional: the claim never varies between audits, so a render set would be dead machinery. The sample proves it trivially — the card is always visible at the end of the page.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The `#orderCard` block — the insertion site.** Verbatim (mirror lines 1521–1537; the Researcher's cited 1520–1536 is off by one at both edges, §1/§7 item 1 — the paragraphs themselves match):

```html
      <div class="order-card" id="orderCard">
        <h3>Get the full report — $49</h3>
        <p class="sub">Fix-It Report (test price)</p>
        <p class="order-price-line">For one website — your top fixes, written so you can do them this week.</p>
        <p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>
        <p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
        <p class="you-get">You get:</p>
        <ul>
          <li id="orderIssuesBullet">Your score over time — every check you've run, dated, in one file. It's the proof the fixes worked.</li>
          <li>All 7 fixes with the copy-paste steps, in the same file</li>
          <li>Every check, pass or fail, plus the suggested title, description and heading</li>
          <li>Your 7-day plan, one small task a day, in the same file</li>
        </ul>
        <p class="reassure-line">No signup. No email. No password. No payment now — this demo just unlocks your report.</p>
        <button class="btn btn-primary" id="btnUnlock" type="button">Get the full report — $49</button>
        <p class="fineprint" id="orderNote" hidden>Your report is downloading — it's a .txt file called seo-quick-check-audit.txt. If nothing appears, tap the button again.</p>
        <p class="fineprint">Test price. Demo only — no payment is taken.</p>
      </div>
```

**The Hour 54 bridge sentence — the paragraph directly above the card, untouched.** Verbatim (mirror line 1519, not 1518 as the Researcher cited):

```html
      <p>Everything above is free and stays free — the $49 Fix-It Report is the same score, 7 fixes and 7-day plan in one file to keep.</p>
```

It sits directly above `#orderCard`, preceded by the "Check another website" button line (mirror line 1517). Verbatim, do not reword. The new line goes inside the card, never in this bridge sentence.

**The `.order-once` style — no new CSS.** TWO rules, both verified (mirror lines 452 and 621; inspection-confirmed in the built source):

```css
.order-once{background:var(--accent-soft);border-radius:12px;padding:12px 14px;font-weight:600;margin-bottom:14px}
```

```css
.order-once{background:var(--amber-bg);border:2px dashed var(--sun-deep);border-radius:16px}
```

The first is the base rule; the second is the warm-theme override in the card scope (it follows `.order-card h3` in the stylesheet). Both existing paragraphs sit inside `#orderCard`, so the override governs their rendered look — amber background, dashed sunrise border, rounded 16px. The new paragraph, inserted between them in the same card, is governed by the same override and looks identical. No new CSS rule is needed; do not add one.

**The honesty-line stack — the count this change does NOT touch.** Eleven `.score-honesty-line` paragraphs (mirror lines 1358–1368): Hour 28 (1358), Hour 55 cross-tool (1359), Hour 33 (1360), Hour 38 (1361), `thinPageLine` (1362), Hour 43 "Do this first" (1363), `guessedTopicLine` (1364), `lowScoreLine` (1365), `noChangeLine` (1366), `gbpLine` (1367), `aiMentionLine` (1368). This change adds nothing to the stack — it is a card paragraph, not a honesty line. The stack stays at eleven.

**The sample — shows the line.** Sunrise Bakery scores 60/100 Grade C, and the $49 card is always visible at the end of the page, so the line appears on the sample exactly as on a real audit. The Checker verifies this change on the sample audit; no live audit is needed to prove the line appears.

**The reports — the line never appears in them.** The $49 file builder and the free file builder use only their own line pushes. No report line is added, removed or reworded.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| "$49 once" paragraph verbatim | §2a/§3, mirror line 1525. The new line sits after it; it is not reworded, merged or moved. |
| "Yours to keep" paragraph verbatim | §2a/§3, mirror line 1526. Same — not reworded, merged or moved. |
| Card heading "Get the full report — $49" (1522) | §3, verbatim. |
| Sub "Fix-It Report (test price)" (1523) | §3, verbatim — "(test price)" stays; removing it is Ayoub's call when payments go live. |
| Price line "For one website — your top fixes, written so you can do them this week." (1524) | §3, verbatim. |
| "You get:" + all four v82 bullets verbatim (1527–1531, incl. `id="orderIssuesBullet"`) | §3, verbatim. |
| Reassure line "No signup. No email. No password. No payment now — this demo just unlocks your report." (1533) | §3, verbatim. |
| Button text "Get the full report — $49" (1534) | §3, verbatim. |
| `#orderNote` verbatim and still hidden until the tap (1535) | §3, verbatim. |
| Fineprint "Test price. Demo only — no payment is taken." (1536) | §3, verbatim. |
| Hour 54 bridge sentence verbatim (1519) | §3, verbatim. |
| Score, weights 53/14/18/15, grade bands | Weights strip renders "53 + 14 + 18 + 15 = 100" (mirror line 1829; inspection + rendered audit). No weight, threshold or score line is in the edited region. |
| All eleven honesty lines verbatim | §3, mirror lines 1358–1368; `gbpLine` render set line 3467 and `aiMentionLine` render set line 3468 untouched. |
| Thin-page line, guessed-topic line, low-score line, no-change line | HTML ids + render sets verbatim (§3); this change adds no render set and touches no JS. |
| All 7 fixes, their copy and points | Fix cards are rendered from `checks`; no fix code is in the edited region. |
| $49 and free report files byte-identical | No report-builder line is in the edited region; the new line is a card paragraph, not a report line (§3). |
| Drafter, robots tester, dashboard and its three builds, history storage, 7-day plan, Learn, Reviews, all strips | No code path shared with the card paragraph. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised, no competitor named or priced | The line names no rival and no competitor price; it states our own price is the only paid step. It promises nothing about Google. |
| No new fold item | Hour 27: the fold sequence must stop growing. The line is a card paragraph, not a fold item. |
| No dated line or strip | No date anywhere in the new line. |
| The HELD Hour 29 sequencing line and HELD Hour 30 "first check" sentence | Stay HELD and are NOT applied. |
| The Hour 28 line's static "27 checks" placeholder | Pre-existing (static says 27, JS sets 26 — inspection-confirmed). Do not bundle a fix into this build; it is a second change to a different paragraph (§0 call 5, §7 item 3). |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the four queued changes ahead of it.** It does not depend on Hour 58, Hour 59, Hour 60 or Hour 61 landing first. Each was checked against the live build (inspection `f27bae12`, build 2026-12-18T08:45:45Z, SHA `9ede169d…`, build id `d10d6eef…`) by byte-level grep over the mirror:

- **Hour 53 wait line — HAS LANDED in this build.** 1 hit for "slower sites can take up to a minute" by grep. It lives in the progress block, a different surface from the card. No shared code.
- **Hour 54 bridge sentence — HAS LANDED in this build.** 1 hit for "Everything above is free and stays free" by grep (mirror line 1519). It sits directly above `#orderCard` — adjacent, but a different paragraph on a different surface; this change does not reword it. No shared code.
- **Hour 55 cross-tool line — HAS LANDED in this build.** 1 hit for "Another tool will give you a different number" by grep (mirror line 1359, second honesty paragraph). It is a score-block paragraph, a different surface from the card. No shared code.
- **Hour 56 GBP line — HAS LANDED in this build.** 2 lines for `gbpLine` by grep: hidden paragraph at mirror line 1367 and render set at line 3467, with the exact Hour 56 wording. Score-block paragraph, different surface. No shared code.
- **Hour 57 aiMention line — HAS LANDED in this build.** 2 lines for `aiMentionLine` by grep: hidden paragraph at mirror line 1368 and render set at line 3468, with the exact Hour 57 wording and the label-AND-status-pass condition. This is the landing that makes this the post-Hour-62 build the task named. **Queue correction (Researcher, adopted):** the task brief's queue still listed aiMention as queued; it is not — it landed in Hour 62's Builder job (build `d10d6eef`, 08:45:45Z). The correct queue now starts at Hour 58.
- **Hour 58 clock sentence — NOT landed.** 0 hits for "That 3–6 month wait starts the day you publish a fix" by grep, and the re-check prompt at mirror line 1461 still reads the old text ("Google itself typically needs 3–6 months to show the benefit in search") with no clock sentence. **Correction:** Hour 61's research file claimed this sentence had landed ("Hour 58's clock sentence has LANDED since Hour 59's research"); that claim is wrong — Hour 61's own Checkers verified it ABSENT at 08:21–08:30, and this spec re-verifies it absent. It stays queued, first in line. It is a re-check-prompt line, a different surface from the card. No shared code.
- **Hour 59 stale-preview line — NOT landed.** The 2 "stale" hits in the mirror are Learn-article text about freshness (mirror lines 2509, 2512), not the preview line. Still queued. It is a preview-note line, a different surface. No shared code.
- **Hour 60 mobile-row pass-detail reword — NOT landed.** The old detail "Your page is set up to display properly on phones, where most searches happen." is still present (1 hit). Still queued. It is a check-row detail, a different surface. No shared code.
- **Hour 61 sample-label line — NOT landed.** 0 hits for "Sample audit — Sunrise Bakery" by grep. Still queued. It touches both report builders, a different surface from the card. No shared code.
- **Done-for-you line — PRESENT (landed Hour 58, after the gate lifted when Ayoub picked $299).** Not re-checked by grep this hour beyond the board's record; it is a free-file-builder line, a different surface. No shared code. This change does not advertise done-for-you work.
- **Queue discipline still applies:** per the Researcher, this change queues AFTER Hour 61's sample-label line (full correct queue: Hour 58 clock sentence → Hour 59 stale-preview line → Hour 60 mobile-row pass-detail reword → Hour 61 sample-label line → this line), so the Checker verifies one change at a time. The queue is process discipline, not a technical dependency — the surfaces are independent (card vs re-check prompt vs preview note vs check row vs report files). If Hours 58–61 never land, this line still applies unchanged — it does not need any of them.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly one new line — `<p class="order-once">No cheaper step to buy first — $49 once is the only paid step on this page.</p>` — directly after the "$49 once" paragraph and directly before the "Yours to keep" paragraph, inside `#orderCard`. Nothing else in the file changed — no CSS added, no JS added, no existing line reworded, no weight or score formula touched.
2. **Rendered line, on the sample audit** (Sunrise Bakery 60/100, Grade C — the card is always visible, so the sample DOES prove it): the $49 card shows, directly after the "$49 once" line and before "Yours to keep": `No cheaper step to buy first — $49 once is the only paid step on this page.` — verbatim, in `.order-once` style (amber background, dashed sunrise border, same as its neighbours).
3. **"$49 once" line, "Yours to keep" line, heading, sub "(test price)", price line, all four bullets (including `id="orderIssuesBullet"`), reassure line, button text, `#orderNote` (still hidden until the tap) and fineprint all byte-identical** (§3); **bridge sentence verbatim** (mirror line 1519).
4. **Sample intact** (60/100, Grade C, 26 checks 4/10/12, +6/+8, $49 once) — the score MUST still be 60, since this change takes no points and adds none; **score weights unchanged** (53/14/18/15).
5. **390px:** line wraps, 0px overflow, no clipped text. The line is one sentence — check the wrap on a narrow viewport, and that the three `.order-once` boxes still stack cleanly.
6. **No new CSS rule, no new JS, no new id, no new input, no email/account/signup wording, no link, no promise, no date, no competitor price** anywhere in the new line; **exactly one visible `#siteUrl`**; **no claim the $49 is a trial, a subscription or a monthly plan**.
7. **Reports unchanged:** the $49 and free files contain no "No cheaper step to buy first" line; their verdicts are byte-identical.
8. **Queue state:** Hours 58/59/60/61 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them. In particular the build must NOT introduce the Hour 58 clock sentence, the Hour 59 stale-preview line, the Hour 60 mobile reword or the Hour 61 sample-label line. `aiMentionLine` intact (landed, §5); `gbpLine` intact (landed, §5).
9. **Builder re-verified the anchors against the live artifact first** (anchor on the "$49 once" text verbatim, not on line numbers) and re-ran the §5 absence checks by grep, since the grounding inspection's absence evidence rested on chunked reads, not grep (§1).

## 7. Open items / things that did not ground cleanly

1. **Line-number drift between the Researcher's read and this spec — recorded, not a defect.** The Researcher cites the mirror as 466,234 bytes, 5,720 lines, card lines 1520–1536, bridge line 1518. The mirror now reads 5,722 lines; the card opens at 1521, the bridge is at 1519, and the card closes at 1537. The byte size matches exactly (466,234), and the two anchor paragraphs ($49 once 1525, Yours to keep 1526) match the Researcher's numbers exactly — so the drift is confined to the block edges and the line count, consistent with the aiMention build adding lines after the Researcher's read. The apply hour anchors on text, not numbers (§0 call 3, §6 item 9). If the Coordinator wants the Researcher's file corrected, that is a one-line note, not a rebuild.
2. **Hour 61's research file wrongly claimed Hour 58's clock sentence had landed — corrected here, and it belongs in the Hours 61–64 block update.** The sentence is absent (0 hits; re-check prompt line 1461 still the old text), verified twice independently — by Hour 61's own Checkers at 08:21–08:30 and by this spec's grep. The task brief's queue listing Hour 57's aiMention line as still queued is likewise out of date (it landed in Hour 62's Builder job, build `d10d6eef`). Both corrections belong in the block update so the queue is not misread again. (Researcher open question 1.)
3. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static `#honestyLine` paragraph says "27 checks"; the runtime overwrite sets it from `checks.length`, so the rendered sample says 26 (inspection-confirmed). Flagged by Checkers of Hours 48, 49, 51, 52 and 56, by the Hour 57 spec (§7 item 7), and again by this hour's inspection, which recommended fixing it to 26. NOT adopted here — it is a second change to a different paragraph, and the Coordinator decides it as its own one-line change. (The inspection's recommended modification; NOT adopted — it is outside this change's scope.)
4. **Inspection discrepancy on absence — resolved by grep, recorded here.** The grounding inspection reported the card lines present on the strength of chunked reads of the built source and the rendered audit document-text. The mirror grep (0 hits for each absent string across the whole 5,722-line file; 1 hit each for the landed Hour 53/54/55 lines; 2 lines each for `gbpLine`/`aiMentionLine`) confirms both the presences and the absences. The verdicts in §5 rest on the grep, not on the inspection's impression.
5. **Same sentence in the free report file's handoff? (Researcher open question 2.)** Recommended: not this hour. The file is the thing the owner keeps and hands over, so the sentence would reach the hand-off reader — but the card is where the buying decision happens, and one change in one place is the hour's discipline. A later hour can test the file version as its own one-line change, with its own Checker.
6. **The $49 file's score-history section has still never been seen downloaded (Hour 41 open question 2, still open).** This change touches the same card that unlocks that file, so the apply-hour Checker should note — not prove — whether the history section appears in the sample's $49 download, and record it honestly. A live $49 download check is still owed, by Ayoub on his own site if the sandbox cannot run it. (Researcher open question 6.)
7. **Evidence gap, honest (Researcher open question 5, carried).** The competitor prices in the Researcher's file were read from December 2026 review and comparison pages (which quote the vendors' own pricing pages), not from each vendor's own pricing page directly, and AnswerThePublic's own price varies by promotion ($9 billed yearly, $11 month-to-month, some sources $20). No competitor price is printed on our card, so the apply-hour Checker does not need to re-verify them — but if the block update quotes any price to Ayoub, it should carry the "checked December 2026, confirm at checkout" caveat. The mirror verification in this spec (0 hits for "cheaper"/"only paid"/"trial price"/"monthly plan"; aiMention present; clock sentence, stale-preview line, mobile reword and sample label absent) is first-hand and exact.
8. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T08:45:45–46Z + SHA-256 `9ede169d…` + build id `d10d6eef-5cca-45cc-a50b-09c26b53d6c3`, not by a v-number. The board calls the public link v89 and the public link still serves v89; the apply-hour Builder should re-ground against the then-live build.
9. **Public link state not verified by this inspection.** The inspection used the captured harness audit (2026-12-18T08-45-47Z), not a live-browser or public-link load. This build is preview-only until re-shared with Ayoub's approval. Do not claim the public link shows it.
10. **No `$49` download has ever been captured.** Checker item 7 stays source-level unless a live download capture is possible in the apply hour.
11. **No live-browser render was performed in this spec's grounding.** The rendered card behaviour in a real audit was not observed live by the inspection; the Checker verifies it live in the apply hour (§6 items 2, 5). The inspection's evidence is the captured audit document-text plus source, which is sufficient to ground a one-line static change but not to prove the on-screen behaviour. No screenshot of the $49 card region was examined in this inspection; verification is textual (source + rendered document text).

## 8. Sources

- Researcher: `hidden_files/hour-62-sales-research.md` (one concrete change, queued after Hour 61's sample-label line; open questions 1–6 carried in §0/§5/§7).
- Board: `hidden_files/team-board.md` (Hour 62 entry; queue: Hour 58 clock sentence → Hour 59 stale-preview line → Hour 60 mobile-row pass-detail reword → Hour 61 sample-label line → this line; Checker 1 sign-off PASS, inspection `ead83dd7`, note `hidden_files/hour-62-checker-note-1.md`).
- Live ground: inspection `f27bae12-b13d-418d-9023-4c0faf0198ae` (build 2026-12-18T08:45:45Z, SHA `9ede169d…`, build id `d10d6eef-5cca-45cc-a50b-09c26b53d6c3`); mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (5,722 lines, 466,234 bytes, modified 2026-12-18 08:45; mirror file SHA `b5114c0c…`); latest captured audit `audits/2026-12-18T08-45-47Z-038795366/document-text.txt` (nav 200, mobile overflow 0px).
- Prior art: Hour 57 spec (`hour-57-build-spec.md`) — style model for this spec; Hour 61 spec (`hour-61-build-spec.md`) — its sample-label line is the queue neighbour ahead of this change (§5); Hour 54 spec (`hour-54-build-spec.md`) — its bridge sentence sits directly above this change's card (§3); Hour 55 spec (`hour-55-build-spec.md`) — its static-line shape is the precedent for this change (§0 call 1).
