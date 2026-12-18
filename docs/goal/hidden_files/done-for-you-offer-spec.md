# Done-For-You Offer — build-ready apply spec (SPEC ONLY, no edit made)

**Date:** Thursday 2026-12-17 ~23:21 Africa/Casablanca.
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new line in the FREE downloadable report file only, between the "RE-CHECK AFTER FIXING:" line and the final Note line.
**Gate status: OPEN.** Ayoub said YES on 2026-12-17 23:20 to offering done-for-you fixes at $149–$299. The Hour 50 gate ("do not apply on a 'no'") is lifted. The line is approved to be applied — in queue order (see §5).

**Price pick — Ayoub: $299 (2026-12-17 23:22 Africa/Casablanca).** Recorded as Ayoub's pick for the done-for-you offer: **$299 flat fee** for the recommended scope (all 7 fixes + Google Search Console + Business Profile setup + re-check with before/after score, WordPress/Wix/Shopify). No tier split invented — the spec never said $299 = all 7 fixes as a tier; $299 is recorded as the flat fee for the recommended scope. **The scope itself is still Ayoub's call** (all 7 vs top 3 only, §4) — the price pick does not settle it. The $299 figure does NOT go in the file line (§2b stays exactly as written, no price in it); it is the figure Ayoub names in chat when a buyer asks.

## 0. What this spec is

Hour 50 already wrote a full build-ready spec for this exact change (`hidden_files/hour-50-build-spec.md`, grounded against the 20:49:46Z build, SHA `e03732ed…`, 5,526 lines). This spec does NOT replace it — it re-grounds it against the live build, records what Ayoub's YES changes and does not change, answers the Hour 50 spec's open item 1, and updates the queue. The apply-hour Builder should read both specs; where they differ, this one wins (it is grounded later).

Researcher for this offer: `hidden_files/done-for-you-offer-research.md` (2026-12-17 ~23:21). Hour 50 research: `hidden_files/hour-50-sales-research.md`. Owner playbook (PRIVATE — never put on the public page): `workspace/proactivity/seo-owner-playbook-private.md`.

## 1. Grounded against the live artifact (read-only)

- **Live build at grounding:** built **2026-12-17T22:53:03Z**, content SHA-256 `36e8760279a683ce2e66592860b357ca3e9039a072150115c27a51d0ace06f27` (manifest `.space-build/manifest.json`), canonical `index.html` **5,527 lines**. This is the post-Hour-52 build (Hour 52's failed-read error reword landed in preview; Hour 52 is BLOCKED on runtime evidence, not DONE — the build is live in preview, unsigned at runtime).
- **Version label gap (recorded honestly, same as Hours 45/48/49/50):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The board calls the public link v89; this spec cites timestamp + SHA and does not claim a v-number the evidence cannot show.
- **What landed since the Hour 50 spec:** Hour 51's guessed-topic line is present (line 3275: `if(topicGuessed&&wc>=40){$("guessedTopicLine")…`). Hour 52's failed-read reword is in the build (per the Hour 52 log; not re-verified here — it touches the submit handler, not the file builder).
- **The target line is still absent:** the exact sentence "Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check." has **0 hits** in the canonical `index.html` (mechanical grep, this grounding).
- **The tail anchors still hold exactly** (mechanical grep, this grounding):
  - `freeLines.push("","RE-CHECK AFTER FIXING: …` — line **4891** (1 of 2 "RE-CHECK AFTER FIXING:" hits in the file; the other is the $49 builder, line 4858).
  - `freeLines.push("","Note: this only covers the one page you checked…` — line **4892**, followed by `freeReportText=freeLines.join("\n");` (line 4893).
  - The two pushes are adjacent — nothing sits between them.
- **Hour 50 spec §7 item 1 — ANSWERED:** the Hour 45 dated line (`ncLine`) splices at line 4864 (`if(ncLine)freeLines.splice(6,0,ncLine);`) — near the top of the free file, NOT in the tail. The new line goes directly after the re-check push and directly before the Note push, with no ordering hazard.

## 2. The change — exact old text / new text (verbatim)

One new push in the **free** report builder only (`freeLines` / `freeReportText`, inside `analyze()`). Nothing else.

### 2a. Old text (verbatim — the last content added to `freeLines`, lines 4891–4892)

```js
freeLines.push("","RE-CHECK AFTER FIXING: once your changes are published, paste your link into SEO Quick Check again to see your score move. Google itself typically needs 3–6 months to show the benefit in search — check back monthly.");
freeLines.push("","Note: this only covers the one page you checked. To see if Google lists you, search site:yourwebsite.com in Google Search Console, and check speed in PageSpeed Insights.");
freeReportText=freeLines.join("\n");
```

### 2b. New text (verbatim — insert one push between the two, same `push("", …)` shape)

```js
freeLines.push("","RE-CHECK AFTER FIXING: once your changes are published, paste your link into SEO Quick Check again to see your score move. Google itself typically needs 3–6 months to show the benefit in search — check back monthly.");
freeLines.push("","Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check.");
freeLines.push("","Note: this only covers the one page you checked. To see if Google lists you, search site:yourwebsite.com in Google Search Console, and check speed in PageSpeed Insights.");
freeReportText=freeLines.join("\n");
```

**Rendered result** (end of the free `.txt`, in order): the 7 fixes, then a blank line, the "RE-CHECK AFTER FIXING:" line, a blank line, "Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check.", a blank line, and finally the Note line.

**Why this exact form (unchanged from Hour 50):**
- The copy is the Researcher's own words, verbatim — no price, no promise, no turnaround, no guarantee, no new input/link/email/signup.
- The `push("", …)` shape matches both neighbouring pushes, so the file's blank-line rhythm is unchanged and the Note line stays the file's final line.
- "the person who sent you this check" reuses the page's own voice — the hand-off re-check prompt already says "Then tell the person who sent you this check your new score — it's the proof the fixes worked."

## 3. What Ayoub's YES changes — and what it does not

| Question | Answer |
|---|---|
| Does the YES unblock the line? | **Yes.** Hour 50 queued it GATED ("do not apply on a 'no'"). The YES lifts the gate. The line may now be applied, in queue order (§5). |
| Does the YES put a price in the file? | **No.** The YES was to "$149–$299" — a range, not a figure. The line stays exactly as written: its job is to start a conversation in chat, where Ayoub names the four things. Naming the range in the file is possible in principle now, but NOT recommended until he picks an exact figure or explicitly confirms he wants the range printed. Do not add a price in the apply hour. |
| Does the $299 pick (23:22) put a price in the file? | **No.** $299 is Ayoub's pick for the offer — the flat fee for the recommended scope — but the file line stays exactly as written (§2b), with no price in it. Ayoub names the $299 figure in chat when a buyer asks. Do not add "$299" to the file line in the apply hour unless he explicitly confirms he wants the price printed. |
| Does the YES settle the scope? | **No.** See §4. The file line does not name a scope either — it just says "these fixes". |
| Does the YES change the placement? | **No.** Free file only, between the re-check line and the Note line. Not on the page, not in the $49 file. |

## 4. Scope recommendation — and the call still owed

**Recommended scope (evidence-backed, NOT Ayoub-confirmed):** all 7 fixes, plus Google Search Console + Business Profile setup, plus a re-check showing the before/after score — on WordPress, Wix or Shopify. That is literally what the owner playbook's Step 3 describes ("You apply the fixes on their site… set up Google Search Console + Business Profile, re-check and show the new score"), and it matches Shazz SEO's $149–$299 "standard fixes" band (2–5 days).

**The competing reading — top 3 only — is real and market-backed:** onetimeseo's $297 Quick Start fixes the 3 highest-impact issues in 48 hours, and the playbook's own WhatsApp line says "fix the top issues". Top 3 could be a tier (e.g. $149 top 3 / $299 all 7), but no tiering has been agreed.

**Flagged as Ayoub's call.** He has never said which scope he will sell. The file line is safe either way — it names no scope — but before the first reply asks "how much?", he needs the answer ready (see §7).

## 5. Queue interaction

Board queue after Hour 52 (2026-12-17 ~23:10): Hour 48 "Yours to keep" line → Hour 49 teaser line → Hour 51 low-score line (queued after Hour 47) → Hour 52 no-change line (queued after Hour 48) → **Hour 50 done-for-you line (this change, gate now OPEN)**.

**Verdict: this change CAN apply independently of the queued changes ahead of it.** It touches only the `freeLines` tail push — one statement in one builder function, with no shared code with any queued insertion point (Hour 48: static paragraph in `#orderCard`; Hour 49: hero teaser copy; Hour 51: page paragraph after the thin-page line; Hour 52: re-check honesty line). The Hour 50 spec §5 independence analysis still holds on this build. **Queue discipline still applies:** apply in board order so the Checker verifies one change at a time. The apply-hour Builder re-grounds the tail anchors against the then-live build first (anchors have shifted before and will again).

## 6. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| The $49 full-report builder (`lines` / `fullReportText`) | Its tail is a **separate** push statement (`lines.push(...)`, lines 4858–4859) with byte-identical strings — editing `freeLines` cannot touch it. The $49 file must NOT gain this line: the $49 buyer bought the do-it-yourself file, and Hour 44's "START HERE" line (line 4841) already gives them their first step. |
| The page itself | The line is a file-builder push only. No page copy changes: the $49 card still says the fixes are "written so you can do them this week", the hand-off still says "Hand it to whoever fixes it", fix steps still say "or ask whoever built your site to". The line appears on no rendered page surface. |
| The free file's 7-day plan (absence) | No "7-DAY PLAN:" push exists in the `freeLines` block; the plan is only in the $49 full report. This change does not add it to the free file. |
| The re-check line and Note line | Both byte-identical before and after; neither moves. Only the new push sits between them. |
| Score, weights 53/14/18/15, all 7 fixes, fix order, "WHAT THIS SCORE MEANS:", area shares, dated return line | None in the edited region; the edit is one push at the tail. The dated line splices at line 4864 and is untouched. |
| Download wiring | `updateHandOff()` sets `lastReport=freeReportText`, so "Download free report (.txt)" downloads the FREE file; `downloadFullReport()` (the $49 button) downloads `fullReportText`. Wiring untouched. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised | The line asks the owner to ask a person — it promises no service, price, date, or place in Google. |

## 7. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly one new `freeLines.push` between the re-check push and the Note push. Nothing else in the file changed. Confirm with a mechanical grep over the built `index.html`.
2. **Free file content (source level; a real download is the only full proof — see §8, item 4):** the free `.txt` ends, in order: 7 fixes → blank → "RE-CHECK AFTER FIXING: …" → blank → "Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check." → blank → "Note: this only covers the one page you checked. …" as the final line. The new line appears **exactly once** in the whole source; "RE-CHECK AFTER FIXING:" still 2 hits, the Note line still 2 hits.
3. **$49 file byte-identical:** its tail unchanged (re-check push, Note push, `fullReportText=lines.join("\n")` — no done-for-you line), its 7-day plan section intact, Hour 44's "START HERE" line still present exactly once in the $49 builder, free builder still free of it.
4. **Free file dated line (Hour 45, landed):** the free file's dated return line reads the +1-month wording ("Check again on 17 Jan 2027 — come back then and re-check to see your new score." for a 17 Dec 2026 entry), not the old 7-day wording.
5. **Page unchanged:** no new line on any rendered page surface — sample, live audit, hand-off, $49 card, fixes, plan, dashboard, Learn, Reviews all byte-identical. No new input, link, fetch, script, CSS, price, or payment wiring.
6. **Regression clean:** sample intact (Sunrise Bakery 60/100 Grade C, 26 checks), exactly one visible `#siteUrl`, 0px overflow at 390px, no console errors.
7. **Queue state:** Hours 48/49/51/52 queued lines intact if they landed first; if not landed, still 0 hits — this build must not introduce any of them.

## 8. Open items / things Ayoub still owes

1. **Scope:** all 7 fixes, or top 3 only? (And is the Search Console + Business Profile setup and re-check included?) Recommendation in §4; his call.
2. **Price: PICKED — $299 flat fee (Ayoub, 2026-12-17 23:22).** Recorded as the flat fee for the recommended scope (all 7 fixes + Search Console + Business Profile setup + re-check). No tier split invented. The $299 figure does NOT go in the file line — Ayoub names it in chat when a buyer asks. Scope itself (§4) still his call.
3. **Turnaround and guarantee:** how many days can he commit to (research floated 2–5 days from Shazz, 48h for top-3 from onetimeseo — neither is his commitment), and what promise does he make if something isn't right? Competitor shape is a replacement/re-do promise, never a ranking promise.
4. **How the buyer pays — flagged, not re-asked.** Payments are parked by his 2026-12-17 03:16 decision (Stripe not connected, no bank linked), so a $149–$299 job has no payment route yet. The offer can't close without it. Do not re-ask about linking a bank until he brings it up — just record that the first done-for-you reply will need a payment answer.
5. **Same line in the $49 file?** Recommended: no. The $49 buyer bought the DIY file; revisit only if free-file replies ask for the fixes to be done.
6. **No free `.txt` download has ever been captured.** The tail is verified at code level only; a real tap on "Download free report (.txt)" in the apply hour is the only proof the downloaded file ends as §2b shows. (Same standing limitation as the $49 download.)
7. **Pre-existing tidy-up, not this change:** the static HTML honesty line says "27 checks" while the rendered sample shows 26. One-word alignment fix for a later hour.
8. **Public link state not verified here.** The bundle contains no public-link fetch; board says the public link serves v89 (re-shared 21:10, live-browser check 21:27 saw v89's layout). This build is preview-only until re-shared.

## 9. Sources

- Researcher (this offer): `hidden_files/done-for-you-offer-research.md` (2026-12-17 ~23:21).
- Hour 50 research: `hidden_files/hour-50-sales-research.md` (market band, FatJoe / The HOTH / Loganix, the queued line).
- Hour 50 spec: `hidden_files/hour-50-build-spec.md` (grounded 20:49:46Z, SHA `e03732ed…`, 5,526 lines — superseded on grounding by §1, kept as the change's origin).
- Board: `hidden_files/team-board.md` (Hour 50 entry; queue after Hour 52).
- Owner playbook (PRIVATE): `workspace/proactivity/seo-owner-playbook-private.md` (Step 3 scope; never on the public page).
- Live ground (this spec): mechanical grep over canonical `index.html`, build 2026-12-17T22:53:03Z, SHA `36e87602…`, 5,527 lines.
