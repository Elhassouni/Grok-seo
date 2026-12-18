# Hour 58 — Build Spec: "The clock that only starts when you publish"

**Hour:** 58 (second hour of the Hours 57–60 block; rotation: how they sell, deeper).
**Date:** Friday 2026-12-18, ~04:53 Africa/Casablanca.
**Status:** SPEC ONLY — QUEUED after Hour 57's aiMention line. NOT applied this hour. Hour 58's build is the done-for-you line, already applied (see §1). Do NOT apply this spec this hour.
**Source:** Researcher findings at `hidden_files/hour-58-how-they-sell-research.md` (read in full). Team board Hour 58 STARTED entry read.
**Rule kept:** one-link only — the customer gives only their website link; no keywords, description, location or signup. Inspiration only — never copied a competitor's service, numbers, testimonials or text.

## 0. Calls made in this spec (Builder's decisions, for the Coordinator)

1. **Queue position confirmed:** this change queues after Hour 57's aiMention line. Full queue ahead of it: done-for-you line (LANDED this hour, §1) → Hour 54 bridge sentence → Hour 55 cross-tool line → Hour 56 GBP line → Hour 57 aiMention line → **this change**. The queue is process discipline, not a technical dependency: this change touches the `.recheck-prompt` paragraph; the queued lines touch the score honesty-line stack (Hours 55–57), the progress block (Hour 53), `#orderCard` (Hour 54) and the free report file (done-for-you). None of those surfaces overlaps this one, so the lines are independent — but they land in queue order, and the apply-hour Builder must re-ground first because line numbers will have shifted several times by then.
2. **Anchor is the paragraph text, not a line number.** Mirror line 1458 today; the apply-hour Builder must anchor on the `.recheck-prompt` paragraph text ("Fixed something?") verbatim, and re-verify the whole queue state (§5) before touching anything.
3. **The free-file question is NOT decided here.** Researcher open question 2 (should the same sentence also go in the free report's "RE-CHECK AFTER FIXING:" line?) is carried forward as an open question for the Coordinator (§7, OQ2). This spec covers the page line only. Do not add the sentence to either report file.
4. **The "27 checks" static placeholder is NOT bundled.** Pre-existing, flagged by many Checkers, NOT this change (Researcher OQ6). Do not fold it in.
5. **The "up to a minute" progress wording is NOT bundled.** Researcher finding 5 shows the realistic worst case for a completed audit is ~66s (absolute ceiling ~82s), while Hour 53's progress line says "up to a minute". That is a later hour's one-word fix (Researcher OQ3), not this change — different paragraph, needs its own Checker.

## 1. Grounding — current live build (verified this hour, Builder's own checks)

- **Build:** `468fc42e-c973-4862-8f59-1fd2905fc88a`, built 2026-12-18T04:49:53Z, content SHA-256 `2f3171f94b8cdd0e9b8f393f5a782d6d4ca725d6c7f8fa04841203b74713c8ec` (inspection `bc5cab42`, read-only, `repair_authorized: false`; corroborated by the CVM manifest with the same SHA).
- **Mirror:** `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,715 lines, 464,823 bytes, modified 2026-12-18 04:49 — the post-Hour-58 done-for-you build. (The Researcher grounded against the pre-Hour-58 mirror, 5,714 lines, build `e24f16c2`; the mirror has re-synced since, +1 line. All anchors below are from THIS build.)
- **Inspection confirmation:** the `.recheck-prompt` block sits inside `<div class="hand-off" id="reportActions">` ("Hand it to whoever fixes it"), immediately after the Download/Copy report buttons and before the "Your 7 fixes" section (`#lockedSec`). The latest audit document-text renders the identical wording in the same position — source and rendered text agree.
- **Done-for-you line — PRESENT (landed this hour, Hour 58's build):** mirror line 5079, in the free report builder: `freeLines.push("","Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check.");` — no price in the file line, per the board. This is the only change Hour 58 applies; this spec is a separate, later change.
- **No version label found:** no human-readable version string such as v97/v98 was found in the manifests or harness files checked; the build is identified by the UUID build id and SHA above, not by a version string. The public link still serves v89 until Ayoub asks for a re-share — this spec does not change that.

## 2. The change — exact old text / new text (verbatim)

**Location:** the `.recheck-prompt` paragraph, mirror line 1458, inside `<div class="recheck-prompt">` (lines 1457–1462), directly above the "Re-check after fixing" button. No new element, no new CSS, no new JS, no new id. The paragraph is static page copy.

**Old text (verbatim, mirror line 1458 — copy exactly):**

```html
          <p><b>Fixed something?</b> Re-check your site to see your score move. This check updates as soon as your changes are published — Google itself typically needs 3–6 months to show the benefit in search.</p>
```

**New text (verbatim — the new sentence appended at the end of the same paragraph, plain text, same paragraph):**

```html
          <p><b>Fixed something?</b> Re-check your site to see your score move. This check updates as soon as your changes are published — Google itself typically needs 3–6 months to show the benefit in search. That 3–6 month wait starts the day you publish a fix — not the day you read this audit — so the sooner a fix goes live, the sooner Google can start on it.</p>
```

**New sentence, on its own (verbatim, including the em-dashes):**

> That 3–6 month wait starts the day you publish a fix — not the day you read this audit — so the sooner a fix goes live, the sooner Google can start on it.

**Surrounding block, unchanged (verbatim, mirror lines 1457–1462):**

```html
        <div class="recheck-prompt">
          <p><b>Fixed something?</b> Re-check your site to see your score move. This check updates as soon as your changes are published — Google itself typically needs 3–6 months to show the benefit in search.</p>
          <p>Then tell the person who sent you this check your new score — it's the proof the fixes worked.</p>
          <button class="btn btn-ghost" id="btnRecheck" type="button" data-action="recheck">Re-check after fixing</button>
          <button class="btn btn-ghost" id="btnShareScore" type="button">Share my score</button>
        </div>
```

**Placement rules:** inside the existing `.recheck-prompt` paragraph (line 1458), after the existing second sentence, before the "Then tell the person…" paragraph (line 1459). Never in the timeline fold (line 1354 — folded away, and a second copy there would be the same sentence twice), never in a fix card, never in the $49 card, never in the 7-day plan, never in the dashboard, never in a report file, never in the Learn section, never inside the collapsed "Good to know" fold, never on the score ring.

**Behaviour:** static text, no condition, no JS — the sentence shows on every audit (live and sample) exactly as the rest of the paragraph does. No new fetch, no new check row, no score or points change, no new input, no email, no account, no signup, no link, no promise, no date. It does not claim a ranking, a date by which one appears, or a visits figure. It does not move with the score and does not change with it — it is true whenever the owner reads the audit, which is the point.

**Why this paragraph (Researcher's finding 3, verified):** the re-check prompt is the visible home for the missing sentence — it is where the owner reads what to do after fixing, and it already names publishing ("as soon as your changes are published"). The "3–6 months" it echoes is the page's own figure, already present in the same sentence; the start-date half comes from Google's published words ("from the time you begin making changes", Google Search Central hiring-an-SEO guide) and Illyes' October 2026 timings (known pages re-checked about every 30 days). No competitor text is copied: Plerdy's priced-problem shape is borrowed only as shape (name what waiting costs, in the currency you honestly have — time, not traffic), never its visits figure, never its daily check, never its $21 floor.

## 3. Sample-proves-it status

**The sample DOES prove it.** The paragraph is static page copy — it appears on the sample audit (Sunrise Bakery, 60/100, Grade C) exactly as on a live audit, and the inspection confirmed the latest audit document-text renders the identical wording in the same position. The apply-hour Checker verifies the new sentence on the sample audit; no live audit is needed to prove the copy. (Live-audit proof remains sandbox-blocked in general — the fetch chain cannot run here — but that is a standing limitation, not a gap for this static change.)

## 4. Untouched

Score, 53/14/18/15 and the "How your score is worked out" strip (including the Researcher's line 1828 — verbatim, do not reword); the timeline fold's three items (lines 1352–1354 — verbatim, do not reword); the "Then tell the person who sent you this check your new score" paragraph (line 1459 — verbatim); both re-check buttons (`#btnRecheck`, `#btnShareScore` — verbatim); the Hour 28 honesty line (do not reword, do not merge); the Hour 33 "doesn't check" line (verbatim); the Hour 38 third honesty line (verbatim); the Hour 39 thin-page line (verbatim); the Hour 43 "Do this first" line (verbatim); the Hour 46 guessed-topic line (verbatim); the Hour 51 low-score line (verbatim); the Hour 52 no-change line (verbatim); the Hour 53 progress sub-line (line 1279 — verbatim, see §0 call 5); the Hour 54 bridge sentence, Hour 55 cross-tool line, Hour 56 GBP line and Hour 57 aiMention line (all queued ahead — do not touch, do not merge); the "What happens next" strip and its copy; all five "Good to know" fold items and their copy; all 7 fixes and their copy; the $49 card and ALL its wording and its position at the end of the page; the 7-day plan; the Hour 25 date line; the Hour 23 badge/card and the `aiScoreNote` (verbatim); the Hour 28 strip; the score verdict lines (lines 3389–3404 — verbatim, do not reword); Learn 27 (cards 22–27 — do not touch); Reviews form; dashboard and its three builds; history storage key and guard logic; the drafter and its thin message; the topic chip text, `detectTopic` and its fallback order; the AI row (its wording, status and weight are UNCHANGED); the robots.txt tester; the sitemap and AI-robots notchecked rows (verbatim); all strips; one-link rule; both report files (the sentence is a page line, not a report line — the free file's "RE-CHECK AFTER FIXING:" line at mirror line 5078 is NOT reworded here). The HELD Hour 29 sequencing line and the HELD Hour 30 "first check" sentence stay HELD and are NOT applied.

## 5. Queue state — verified against THIS build (byte-level grep over the whole mirror)

| Queued / landed item | Expected state | Verified (this build) |
|---|---|---|
| Hour 53 progress sub-line | Present (landed Hour 57) | **Present** — mirror line 1279, 1 hit: "Usually a few seconds — slower sites can take up to a minute." |
| Done-for-you line | Present (landed Hour 58, this hour) | **Present** — mirror line 5079, free report builder (see §1). No price in the file line. |
| Hour 54 bridge sentence ("Everything above is free and stays free…") | Absent (queued) | **Absent — 0 hits.** |
| Hour 55 cross-tool line ("Another tool will give you a different number…") | Absent (queued) | **Absent — 0 hits.** |
| Hour 56 GBP line ("…that mark is a reminder to claim it…") | Absent (queued) | **Absent — 0 hits** (also `id="gbpLine"` 0 hits). |
| Hour 57 aiMention line ("This row only says AI assistants can read your page…") | Absent (queued) | **Absent — 0 hits** (also `id="aiMentionLine"` 0 hits). |
| This Hour 58 sentence ("That 3–6 month wait starts the day you publish a fix…") | Absent (queued, spec only) | **Absent — 0 hits** for both "starts the day you publish a fix" and "sooner a fix goes live". |

**Independence verdict:** the queue is process discipline, not a technical dependency. This change's surface (`.recheck-prompt` paragraph, line 1458) does not overlap any queued line's surface: Hour 54 lands between the "Check another website" button and `#orderCard`; Hours 55–57 land in the score honesty-line stack; Hour 53 is the progress sub-line; the done-for-you line is in the free report builder. None of them touches line 1458 or its neighbours. Applying this sentence in any order relative to them would produce the same page — but the queue order stands, so it lands last.

**"3–6 months" context (verified):** 10 occurrences of "3–6 months" in the mirror — the timeline fold (line 1354), the re-check prompt (line 1458), all four verdict lines (lines 3389, 3398, 3401, 3404), the full report builder's timeline line (line 5016), the full file's RE-CHECK line (line 5045), the free file's timeline line (line 5053) and the free file's RE-CHECK line (line 5078). The Researcher's "four places" counts the four page-visible spots (fold, re-check prompt, verdict lines, footer); the footer occurrence was not re-located by grep this hour — the count of 10 above includes the two report-file copies, so the footer line is among the remaining hits and was not separately confirmed. The apply-hour Checker need only confirm the re-check prompt sentence itself, not re-count the figure.

**Correction to the Researcher's grounding:** the Researcher grounded against the pre-Hour-58 mirror (5,714 lines, build `e24f16c2`, re-check prompt at line 1458). The mirror has since re-synced to the post-Hour-58 build (5,715 lines, build `468fc42e…`, +1 line from the done-for-you edit). The re-check prompt paragraph is still at line 1458 in this build — the +1 line landed after it (line 5079) — but the apply-hour Builder must still re-ground, because Hours 54–57 will shift lines before this change lands.

## 6. Verification checklist for the apply-hour Checker

(a) New sentence present verbatim at the end of the "Fixed something?" paragraph (`.recheck-prompt`, inside `#reportActions`), on the sample audit (Sunrise Bakery 60/100, Grade C — the paragraph is static copy, so the sample DOES prove it).
(b) The rest of the paragraph byte-identical (both existing sentences verbatim, including "Google itself typically needs 3–6 months to show the benefit in search" and the bold "Fixed something?" lead).
(c) The "Then tell the person…" paragraph and both buttons (`#btnRecheck`, `#btnShareScore`) verbatim and unchanged.
(d) The sentence is part of the existing paragraph, not a new element (no new `<p>`, no new id, no new CSS, no new JS).
(e) Sample intact (60/100, Grade C, 26 checks 4/10/12, +6/+8, $49 once) — the score MUST still be 60, since this change takes no points and adds none.
(f) Score weights unchanged (53/14/18/15).
(g) 390px: paragraph wraps, 0px overflow, no clipped text (`.recheck-prompt p` is `flex:1 1 260px`; the buttons go full-width at mobile — confirm the longer paragraph still wraps cleanly).
(h) No new input, no email/account/signup wording, no link, no promise, no date, no visits figure anywhere in the new sentence.
(i) $49 card wording verbatim and unchanged; card still at the end of the page.
(j) Both report files byte-identical to before this build (the sentence is a page line, not a report line — the free file's "RE-CHECK AFTER FIXING:" line is NOT reworded here; the full file's equivalent line likewise untouched).
(k) Queue state re-verified before the build: Builder first re-grounds the anchors against the then-live artifact (build id and SHA will have changed after Hours 54–57 land) and confirms the queued lines ahead have landed in order — or, if any has not, records it and still applies only this sentence, in its own place.
(l) No other lines edited — the build diff is exactly the one paragraph, one sentence appended.

## 7. Open questions carried forward (for the Coordinator — NOT decided in this spec)

1. **Queue position** — this change queues after Hour 57's aiMention line (full queue: done-for-you line → Hour 54 bridge sentence → Hour 55 cross-tool line → Hour 56 GBP line → Hour 57 aiMention line → this change). The apply-hour Builder must re-ground against the live artifact first (line numbers will have shifted several times). The surfaces are independent (re-check prompt vs progress block vs `#orderCard` vs score block vs report files), so the queue is discipline, not dependency.
2. **Should the same sentence also go in the free report's "RE-CHECK AFTER FIXING:" line?** (Researcher OQ2.) Recommended by the Researcher: not this hour. The file is the thing the owner keeps and hands over, so the clock sentence would reach the hand-off reader — but the file line (mirror line 5078) already carries the 3–6 months, and one change in one place is the hour's discipline. A later hour can test the file version as its own one-line change, with its own Checker. **This spec records it as an open question for the Coordinator; it does not decide it, and the apply-hour Builder must not add the sentence to either report file.**
3. **"Up to a minute" understates the worst case** (Researcher OQ3 / finding 5). The realistic worst case for a completed audit is ~66s (absolute ceiling ~82s with a 404 fallback and sitemap-index children), while Hour 53's progress line (mirror line 1279) says "up to a minute". Checker 1's "a minute or so" is the more accurate wording. Recommended: a later hour's one-word fix to the progress sub-line, not folded into this change — it touches a different paragraph, needs its own Checker, and the current line is approximately right for the common case. No change to the fetch chain or its timeouts (finding 5 is a measurement, not a defect).
4. **Plerdy's priced problem cannot be copied** (Researcher OQ4). Our tool has no traffic data, so it must never invent a visits-lost figure for the owner's site. If a later hour wants the priced-problem shape, the honest version is the Search Console pointer that already exists on the page ("those numbers live in Search Console, free"), not a number on our page.
5. **The timeline fold still teaches the wait without a start date** (Researcher OQ5), inside a fold the owner may never open. If the Coordinator wants the clock sentence there too, that is a second placement for a later hour, not this change — one sentence in one place this hour.
6. **The "27 checks" static placeholder vs rendered 26** (Researcher OQ6) — pre-existing, flagged by many Checkers, NOT this change. The JS sets the real count at render; the static text is only visible pre-JS. A later hour can fix the placeholder; do not fold it into this sentence.

## 8. Explicitly NOT built

No change to any score, weight, point or fix card; no rewording of any existing line (including the timeline fold, the verdict lines and the footer — all stay verbatim); no merging the sentence into the timeline fold or any honesty line; no adding the sentence to either report file (see §7 OQ2); no visits-lost or traffic figure anywhere (the tool has no traffic data and must never invent one — Plerdy's move cannot be copied, only its shape); no countdown timer, no "price rises" or limited-slots wording, no fake scarcity of any kind; no change to the progress sub-line ("up to a minute" — see §7 OQ3, a later hour's one-word fix); no change to the fetch chain or its timeouts (finding 5 is a measurement, not a defect); no new fold item (Hour 27: the fold sequence must stop growing); no link to Plerdy, Yoast, SEO PowerSuite, Smart SEO Audit, SEO Control or Google (plain text only, matching the other lines); no dated line or strip; no applying the HELD lines; no re-suggesting any queued or live line listed in the Researcher's header.

## 9. Evidence gaps (honest)

- **Inspection database unavailable:** the isolated inspection database (app.db) could not be opened during inspection `bc5cab42`, so no isolated-data cross-check was possible; grounding rests on the harness/manifest files, source HTML and the latest audit document-text instead. Those three agree (build id, SHA, paragraph text, position).
- **No live-browser load of the public link:** the inspection confirms the captured build only, not what the public link currently serves. The public link still serves v89 until Ayoub asks for a re-share; this spec does not change that, and no claim is made here about the public link.
- **Footer "3–6 months" line not separately re-located** (§5): the Researcher's four-places claim was not fully re-verified by grep — the footer occurrence is among the 10 hits but was not isolated. It does not affect this change, which touches only line 1458.
- **Line numbers will shift:** every line number in this spec is from build `468fc42e…` (mirror 5,715 lines). Hours 54–57 land before this change; the apply-hour Builder must re-ground and anchor on text, not numbers.
