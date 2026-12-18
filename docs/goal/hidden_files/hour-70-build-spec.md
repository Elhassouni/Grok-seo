# Hour 70 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 70 (second hour of the Hours 69–72 block). **Date:** Friday 2026-12-18.
**Topic:** "What the free audit costs you" — the email trade; the $49 card never states the no-email term where the buyer decides (Researcher: `hour-70-how-they-sell-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new static paragraph in `#orderCard`, directly after the "Yours to keep" paragraph and before "You get:". No existing line is reworded. Queued after Hour 69's meta-description reword.

## 0. Judgement calls the Builder made — read this first

Two corrections and three calls. The corrections matter because a wrong queue head would misdirect the next apply hour.

1. **CORRECTION — the board's Hour 70 entry is now stale on the queue head.** The board says the Builder "applies Hour 65's coverage line" — that is DONE (Hour 70 Job 1, this hour, build `e2816154`, §1). The queue head is **Hour 66**, not Hour 65. The Researcher's queue table already carries this correction; this spec confirms it by independent grep (§5). The Coordinator should update the board so no later hour re-applies Hour 65.
2. **CORRECTION — none needed to the Researcher's grounding.** Every anchor the Researcher cites was re-verified by exact-text grep against the post-Job-1 mirror by this Builder and is verbatim correct: mirror size/line count/mtime (§1), `#orderCard` 1522, "Yours to keep" 1528, "You get:" 1529, reassure line 1536, hand-off text 1454, JS setter 4903, free-file "No signup, no email wall." 5064, "email wall" 3 hits, "No email" 2 hits, and every queue count in §5. The Researcher's file contains no grounding error to correct — stated explicitly so the apply hour does not go hunting for one. One string-variant note, not an error: the Researcher greps Hour 68's new text as "This check only reads that the tag is there" (0 hits); the Hour 70 build log grepped it as "Your page has a canonical tag" (also 0 hits). Both readings agree Hour 68 is still queued; the apply hour should grep both strings.
3. **Report-file impact IS decided here — and the Researcher's "page only" claim is CORRECT this time** (unlike Hour 63, where the same claim was wrong). Verified in source by this Builder (§3): neither report builder carries any `.order-once` paragraph — "Yours to keep", "No cheaper step" and "$49 once" occur only in the static card HTML (lines 1526–1528). The $49 file interpolates check details (`c.detail`) in FULL CHECKS, but this new line is static card copy, not a check detail, so it cannot flow into either file. The free file already carries "No signup, no email wall." as its second line (5064) — the phrase is consistent across page and file; nothing in either file needs changing. The apply-hour Checker still verifies both report files byte-identical (§6 item 9) — the claim is verified, not assumed.
4. **Open question 1 (checkout receipt email) is a Coordinator decision, NOT a spec fix.** The line is worded to the file's delivery ("the file comes as a download, not an email"), which stays true when a payment route goes live and the checkout asks for an email for the receipt — but whether that reading holds is Ayoub's call, and payments are parked by his decision (2026-12-17 03:16). Do not reword the line in the apply hour to cover the checkout; do not re-ask Ayoub about payments. The reassure line ("No payment now — this demo just unlocks your report") will need rewording when payments go live; that is the same later decision, not this change.
5. **Adjacent anchor, distinct paragraph.** Hour 66's comparison line goes between "No cheaper step" (1527) and "Yours to keep" (1528); this line goes after "Yours to keep" and before "You get:" (1529). If Hour 66 lands first, every anchor below shifts by +1 line, but the verbatim texts are unchanged — the apply-hour Builder anchors on the texts, never on the numbers.

## 1. Grounded against the live artifact (read-only)

- **Post-Job-1 build (Hour 70 Job 1, Hour 65's coverage line landed):** build id **`e2816154-b326-43b2-a68d-6bc27b52ba6b`**, built **2026-12-18T16:47:29Z**, content SHA-256 **`a1f56f54a4fda6c26bd3e89bf4196b8e1dbc684c148ed7aebaf58bda57f59c2b`** (per the Hour 70 build log, inspection `9ab16b7b-303b-45be-9eca-19d831585154`, outcome probable — see §7 item 5).
- **Mirror verified by this Builder (not taken on trust):** `~/workspace/ts-spaces/seo-quick-check/index.html`, **467,742 bytes, 5,730 lines, mtime 2026-12-18 16:47:10 UTC**, mirror SHA-256 `25660e68a3a09c5f7fb20e80ce189ebf49483882b25ebed114b7a4133f55b893`. Size, line count and mtime match the Researcher's stated mirror exactly. The mirror SHA differs from the build-system content SHA (`a1f56f54…`) — the same manifest-vs-mirror pattern recorded in Hours 62/65/69/70 Job 1, not a defect.
- **Pre-change snapshot (Hour 70 Job 1):** `hidden_files/hour-70-pre-change/index.html`, 467,253 bytes, 5,725 lines, SHA `d7a6a3f3…` — the post-Hour-69 build `dca09487` (built 2026-12-18T15:48:09Z, SHA `b6d4f9b7…`). The +489-byte delta (467,253 → 467,742, +5 lines) is Job 1's coverage line; the Researcher's "mirror changed under this research" note is correct.
- **The apply-hour Builder must re-ground line numbers against the then-live build and must not apply by line number alone** — Hours 66–69 landing ahead of this change will shift lines further. Anchor on the element id `#orderCard` and the verbatim texts.
- **Version label gap (recorded honestly, same as Hours 44–46, 51, 55, 60, 65):** no v-number string exists in the build evidence. The spec cites timestamp + SHA + build id; the board calls the public link v89. Do not cite any other v-number until a version marker exists in the build.

## 2. The change — exact new text (verbatim)

One new static paragraph, directly after the "Yours to keep" paragraph and before "You get:". No existing line is reworded.

### 2a. The anchor — the purchase-terms block in `#orderCard` (mirror lines 1526–1529)

```html
<p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>
<p class="order-once">No cheaper step to buy first — $49 once is the only paid step on this page.</p>
<p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
<p class="you-get">You get:</p>
```

The new paragraph goes **between** the "Yours to keep" paragraph and the "You get:" paragraph. It uses the existing `order-once` class — **no new CSS** (the class already has its rules at lines 452 and 621; the new paragraph inherits exactly what its two siblings get). No new JS, no new id, no new input, no link.

### 2b. The new paragraph — verbatim (copy exactly, including the em-dash)

```
No email wall — the file comes as a download, not an email.
```

**New text** (the three adjacent paragraphs after the edit):

```html
<p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
<p class="order-once">No email wall — the file comes as a download, not an email.</p>
<p class="you-get">You get:</p>
```

**Why this exact form:**
- It borrows "email wall" from our own free file (line 5064: "No signup, no email wall.") and our own hand-off text (line 1454) — our wording, not a competitor's.
- It names the delivery mechanism (download, not inbox), the one part of the purchase we control and can promise today — the `#orderNote` fineprint already says the report downloads as a .txt file (line 1538).
- It says nothing about the payment step, so it stays true when a payment route goes live and the checkout asks for an email for the receipt (finding 5, open question 1 — a Coordinator decision, §0 call 4).
- It does not touch the reassure line ("No signup. No email. No password…", line 1536) — that line stays verbatim; it describes the demo, this line describes the file.
- The word "email" appears only in the negative ("No email wall"), as in the existing reassure line. No email collection, no signup form, no account is created or implied.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**The whole `#orderCard` block — untouched except for the one insertion (mirror lines 1522–1540):**

```html
<div class="order-card" id="orderCard">
  <h3>Get the full report — $49</h3>
  <p class="sub">Fix-It Report (test price)</p>
  <p class="order-price-line">For one website — your top fixes, written so you can do them this week.</p>
  <p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>
  <p class="order-once">No cheaper step to buy first — $49 once is the only paid step on this page.</p>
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

**Report-file impact — verified in source by this Builder (see §0 call 3):**
- "Yours to keep", "No cheaper step" and "$49 once" occur **only** in the static card HTML (lines 1526–1528) — 1 hit each in the whole 5,730-line file. Neither report builder interpolates them.
- The $49 file (`lines` array, ~line 5037) interpolates check details (`c.detail`) in FULL CHECKS — a static card paragraph is not a check detail and cannot flow in. It prints "THE TOP 7 ISSUES, IN IMPACT ORDER:" and lists every check row; no card line is proposed for it.
- The free file (`freeLines`, line 5064) already opens with "Hand this to whoever fixes your website, or keep it for yourself. No signup, no email wall." — the phrase is consistent across page and file; nothing in either file needs changing. **Page only; no report-file edit.**
- The hand-off text (1454) and its JS setter (4903) already say "No signup, no email wall: the download is yours straight away" — the free side names the term; this change brings it to the paid card. Untouched by this change.

**The hero — untouched, and the reason the card line is needed.** Hero reassure (line 1282): "Just one box. Paste your link, press the button, and get your check in about a minute. No account. No email." — that is about the free audit. The card is about the purchase; the promise has to travel to the card.

**"email wall" in the whole file — 3 hits, none inside `#orderCard`:** hand-off text (1454), its JS setter (4903), free report builder (5064). **"No email" (capital N) — 2 hits:** hero reassure (1282), card reassure (1536). After this change "email wall" becomes 4 hits and "No email wall" becomes 1 hit (the new paragraph) — the Checker counts both (§6 item 8).

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Score, weights 53/14/18/15, grade bands | No points taken or added; sample MUST stay 60/100 Grade C. |
| All 7 fix cards, their copy and points tags, the coverage line (Hour 65, landed Job 1) | No fix code is touched; the new paragraph is static card copy in a different section. |
| "Yours to keep" paragraph, "$49 once" line, "No cheaper step" line | Same elements, verbatim, unchanged — the new paragraph is a sibling between two of them. |
| "You get:" and all four bullets (including `id="orderIssuesBullet"`) | No bullet text touched; the bullet's JS setter (line 3743) is untouched. |
| Reassure line (1536), button text, `#orderNote` (1538, still hidden until the tap), both fineprints | Verbatim and unchanged; the demo fineprint ("Test price. Demo only — no payment is taken.") stays. |
| Sub "(test price)" | Unchanged. |
| Hour 66 comparison line, Hour 67 HTTPS reword, Hour 68 canonical reword, Hour 69 meta reword | All still queued (0 hits each, §5) — do not touch, do not add. |
| Hour 61 sample-label, Hour 62 "no cheaper step", Hour 63 social reword, Hour 64 verdict reword, Hour 65 coverage line | All landed (§5) — present as found; untouched. |
| Both report files | No report-file edit; both byte-identical expected (§6 item 9). |
| Drafter, Learn 27, Reviews, dashboard and its three builds, history storage | No code path shared with the new paragraph. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No refund/guarantee line, no support-contact line | Still Ayoub's unanswered decisions (Hour 42 OQ1) — not re-opened by this change. |
| No ranking promised, no competitor named, no date | The line promises a delivery mechanism, not a Google outcome, and names no rival. |
| "27 checks" static placeholder (Hour 28 line) | Pre-existing, flagged by many Checkers, NOT bundled (same call as Hour 55 §0 item 2 / Hour 60 §4 / Hour 65 §4). |

## 5. Queue interaction — QUEUED after Hour 69's meta-description reword

**Verdict: this change CAN apply independently of the queued changes ahead of it, but queue discipline still applies — it queues AFTER Hour 69's meta reword.** It does not depend on Hours 66–69 landing first. Each queued line was checked against the post-Job-1 build by byte-exact whole-file grep by this Builder (mirror 467,742 bytes, 5,730 lines):

- **Hour 61 sample-label line — HAS LANDED.** 2 hits: "Sample audit — Sunrise Bakery is a made-up example site" (both report builders).
- **Hour 62 "no cheaper step" line — HAS LANDED.** 1 hit: "No cheaper step to buy first" (line 1527).
- **Hour 63 social-row reword — HAS LANDED.** 1 hit for the new text ("Your page has a sharing title"); 0 hits for the old text ("When someone shares your page, it shows a proper title and image.").
- **Hour 64 80+ verdict reword — HAS LANDED (Hour 69).** 1 hit for the new verdict text ("its basics are clear and easy for Google to read"); old verdict 0 hits.
- **Hour 65 coverage line — HAS LANDED (Hour 70 Job 1, this hour).** 1 hit: "Doing all 7 fixes wins back about"; `coverageLine` 2 hits (element line 1471, logic line 3997). This is the correction to the board (§0 call 1).
- **Hour 66 comparison line — NOT landed.** 0 hits for "Your free report above already has your score and all 7 fixes". **Queue head.**
- **Hour 67 HTTPS pass reword — NOT landed.** 0 hits for "Your address starts with https://"; old text still present (1 hit: "Google trusts secure pages and browsers don't warn visitors away.").
- **Hour 68 canonical pass reword — NOT landed.** 0 hits for "This check only reads that the tag is there" (Researcher's string) and 0 hits for "Your page has a canonical tag" (build log's string); old text still present (1 hit: "You've told Google which version of this page is the main one.").
- **Hour 69 meta-description reword — NOT landed.** 0 hits for "all 7 fixes, and a 7-day plan"; old text still present (1 hit: "your 2 free fixes, and a 7-day plan", line 9).
- **Hour 70 email-wall line (this change) — NOT landed.** 0 hits for "No email wall — the file comes as a download, not an email."
- **Full queue after this hour:** Hour 66 comparison line → Hour 67 HTTPS pass reword → Hour 68 canonical pass reword → Hour 69 meta-description reword → **Hour 70 email-wall line**.
- **None of the still-queued lines shares this change's insertion point.** Hour 66's line goes between "No cheaper step" and "Yours to keep"; this line goes after "Yours to keep" and before "You get:". Adjacent anchors, distinct paragraphs; the change applies independently of Hours 66–69 landing first. The queue is process discipline, not a technical dependency. If Hours 66–69 never land, this line still applies unchanged.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly one new `<p class="order-once">` element directly after the "Yours to keep" paragraph and before "You get:". Nothing else in the file changed — no JS added, no CSS added, no existing line reworded, no new element anywhere else. Byte-diff pre-change snapshot vs new mirror and confirm. (Note: Job 1's verification was probable, not byte-confirmed — see §7 item 5 — so the apply-hour Checker should capture a pre-change snapshot before editing and run the byte-diff itself, per the Hour 63 lesson.)
2. **New paragraph present verbatim** in `#orderCard`, directly after "Yours to keep" and before "You get:", in `.order-once` style: `No email wall — the file comes as a download, not an email.` — verbatim, including the em-dash, exactly once in the whole file.
3. **Neighbours byte-identical:** "$49 once" line (1526), "No cheaper step" line (1527), "Yours to keep" line (1528), "You get:" (1529), all four bullets (including `id="orderIssuesBullet"`), reassure line (1536), button text ("Get the full report — $49"), `#orderNote` (1538, still hidden until the tap) and both fineprints all verbatim and unchanged. Sub "(test price)" unchanged.
4. **No new CSS rule, no new JS, no new id, no new input, no link, no promise, no date, no competitor name** anywhere in the new line — the word "email" appears only in the negative ("No email wall"), as in the existing reassure line. The `.order-once` rules at lines 452 and 621 are unchanged.
5. **Sample intact** (60/100, Grade C, 26 checks 4/10/12, +6/+8, all 7 fixes, 7-day plan, 53+14+18+15=100) — the score MUST still be 60; **score weights unchanged** (53/14/18/15); **coverage line unchanged** (Hour 65, "Doing all 7 fixes wins back about 31 of the 40 points…").
6. **390px:** the line wraps, 0px overflow, no clipped text. The new line is a short sentence (~60 characters) — the Checker confirms it wraps cleanly on a phone-width render and does not push the "You get:" list out of view. Ideally with an expanded screenshot of the `#orderCard` section at 390px (Job 1's inspection lacked one for its own change — see §7 item 5).
7. **One-link rule holds:** exactly one visible `#siteUrl`; no email/account/signup wording added anywhere except the new line's negative.
8. **Counts:** "email wall" is 4 hits in the whole file (1454, 4903, 5064, plus the new paragraph); "No email wall" is exactly 1 hit (the new paragraph); "No email" (capital N) is still 2 hits (1282, 1536) — the new line does not add a "No email" hit because its text is "No email wall", counted separately.
9. **Reports:** both report files byte-identical to the pre-change snapshot. The $49 file does not gain the card line and the free file's second line ("No signup, no email wall.") is unchanged. No downloaded .txt was captured for this spec — the Checker captures one if possible (Hours 60/63/64/65/69 inspections had none either).
10. **Wording check:** confirm the line as rendered cannot be read as "no email is involved anywhere in buying" — it says the *file* comes as a download, not an email. It says nothing about the checkout, which is the honest boundary (finding 5). If the Checker finds it reads as a blanket no-email promise, that is a FAIL to send back to the Builder — do not reword it in the check.
11. **Queue state:** Hours 61–65 landed lines intact (1 hit each; Hour 61 label 2 hits, both report builders); Hours 66/67/68/69 queued lines intact if they landed first (each on its own surface); if not landed, still 0 hits — this build must not introduce any of them.
12. **Builder re-verified the anchors against the live artifact first** (anchor on `#orderCard` and the verbatim "Yours to keep" / "You get:" texts, not on line numbers — lines 1528/1529 at spec time will have shifted after Hours 66–69 land) and re-ran the §5 absence checks by grep.

## 7. Open items / things that did not ground cleanly

1. **Board queue-head correction (carried for the Coordinator).** The board's Hour 70 entry still says the Builder "applies Hour 65's coverage line" — done in Job 1 this hour. Queue head is Hour 66 (§0 call 1, §5). The Coordinator should note the correction on the board so no later hour re-opens it.
2. **Open question 1 — checkout receipt email (carried, for Ayoub, NOT a spec fix).** When a payment route is chosen, check whether its checkout asks the buyer for an email for the receipt. If it does, the queued line stays true as worded (it is about the file's delivery, not the checkout) — but the Coordinator should confirm that reading with Ayoub rather than assume it, and the reassure line will need rewording at the same time. Payments are parked by Ayoub's decision (2026-12-17 03:16); do not re-ask until he brings it up.
3. **Refund / guarantee — still Ayoub's decision, not a research gap.** Hour 42 OQ1 (refund rule) and the support-contact question (Hours 45–48 block update) remain unanswered. This hour confirms there is nothing left to research on either: the competitor terms are all recorded (Hours 42/44/48/50/62/66). What is missing is Ayoub picking the terms, not more competitor reading.
4. **Evidence gaps, honest (carried from Hour 70 Job 1).** No live audit runnable in the sandbox (Microlink blocked); no downloaded .txt captured; no expanded 390px screenshot of the card section exists — the new line's actual wrapping is verified by measurement (0px overflow, no clipping) plus a screenshot at apply hour (§6 item 6). The card is static HTML, not audit-dependent, so the sample audit renders it identically.
5. **Job 1 verification was probable, not byte-confirmed.** The Hour 70 build log records that no byte-diff was run directly in this phase (artifact-file access restricted after the edit; the post-edit mirror could not be diffed against the pre-change snapshot). This spec's grounding rests on the Researcher's mirror greps (re-verified by this Builder by exact-text grep, §1/§5) plus the build log's inspection — not on a byte-diff. The apply-hour Checker must capture its own pre-change snapshot and byte-diff (§6 items 1 and 9) rather than inherit the gap.
6. **Static "27 checks" placeholder vs rendered 26 (pre-existing, not this spec's defect).** The static honesty line reads "27 checks" while the rendered audit says "26 checks". Do not bundle a fix into this change.
7. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-18T16:47:29Z + SHA-256 `a1f56f54…` + build id `e2816154-b326-43b2-a68d-6bc27b52ba6b`, not by a v-number. The board calls the public link v89; the apply-hour Builder should re-ground against the then-live build.
8. **Public link state not verified.** No live-browser run was available to this spec's grounding. The public link is a separate share step; do not claim it shows this build until it is re-shared and checked. Preview only — do NOT re-share.

## 8. Sources

- Researcher: `hidden_files/hour-70-how-they-sell-research.md` (one concrete change, queued after Hour 69's meta-description reword; open questions 1–3 carried in §0/§7 — with the §0 call 1 board correction and the §0 call 2 note that its grounding needed no correction).
- Board: `hidden_files/team-board.md` (Hour 70 entry; queue as corrected in §5 — Hour 65 landed in Job 1 this hour).
- Build log: `hidden_files/hour-70-build-log.md` (Job 1 — Hour 65 coverage line applied, build `e2816154`, built 2026-12-18T16:47:29Z, SHA `a1f56f54…`; pre-change snapshot `hidden_files/hour-70-pre-change/index.html`, 467,253 bytes, 5,725 lines).
- Live ground: this Builder's own exact-text greps against the mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (467,742 bytes, 5,730 lines, mtime 2026-12-18 16:47:10 UTC, mirror SHA `25660e68…`) — all anchors, queue counts, "email wall"/"No email" counts and report-builder checks in §1/§3/§5 were run directly, not copied from the Researcher.
- Prior art: Hour 65 spec (`hour-65-build-spec.md`) — the style model for this spec, the anchor-on-text rule, and the report-file flow-through lesson; Hour 63 spec (`hour-63-build-spec.md`) — the "state file impact, don't claim page-only without checking" lesson (applied here in §0 call 3, where the claim checked out); Hour 69 spec (`hour-69-build-spec.md`) — the queue-correction style.
