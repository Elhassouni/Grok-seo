# Hour 49 — Builder: build-ready apply spec for the Researcher's Hour 49 change (SPEC ONLY, no edit made)

**Hour:** 49 (first hour of the Hours 49–52 block). **Date:** Thursday 2026-12-17.
**Topic:** competitors, deeper — how competitors show a sample/demo audit (Researcher: `hour-49-competitors-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one static line change in the hero sample teaser — "2 free fixes" → "all 7 fixes".

## 1. Grounded against the live artifact (read-only)

- **Grounding inspection (pre-apply, Job 0):** `8c9055c5-0321-4bbb-a989-fdd5d4c3609f` (repair_authorized: false). No repair or edit made by that inspection.
- **Live build at grounding:** built **2026-12-17T19:13:55Z**, content SHA-256 `197ce59eb40d40a31925d990081a5c36c7b22647f5e1b9ac84c713ceee2df7b9`, current build id `2c8e5632-a0f1-4fa8-9401-76f08433eb87`.
- **Post-Job-1 build (this spec's grounding):** Hour 49's Job 1 applied Hour 44's "START HERE" line after grounding. Verification inspection `8a3b9264-5eb5-412b-a8b4-1e504ece709f`: built **2026-12-17T19:59:33Z**, content SHA-256 `0313cad44af7536de3865ab25d408ed9b291022d0d36beff7bb342db0ff79de7`, build id `a628ae12-544c-4b2f-a0c0-4ff578e60a0c`, **5,519 lines**. The Job 1 edit inserted one line at line 4832 — after the teaser — so the teaser anchors below are unchanged by Job 1.
- **Version label gap (recorded honestly):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The board calls the public link v82; this spec cites timestamp + SHA and does not claim a v-number the evidence cannot show.
- **Sample state (verification inspection 19:59:34Z audit):** Sunrise Bakery, 60/100, Grade C, 26 checks (4 to fix · 10 to improve · 12 already good), exactly one visible `#siteUrl` textbox, 390px 0px overflow, no console errors.

## 2. Top Structure verdict (Job 0 — from the live build, not the mirror mtime)

**Top Structure HAS landed — in full, as specced.** The Researcher grounded on a mirror modified 19:13:46 (429,614 bytes) and the build behind it is 19:13:55Z, SHA `197ce59e…` — the Top Structure build. Evidence from inspection `8c9055c5`:

- **S1 (Legend → separate page + delete inline board): LANDED as specced.** Nav Legend is `<a class="link" href="https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo">Legend</a>` — the external muse.ai link, exactly as plan §2 S1a. No `<section id="imran-review">`, no inline board, no "describes live v" text anywhere. (The inspection worker framed this as "Legend/Imran NOT landed" because it expected an inline section; the spec wanted the inline section DELETED and Legend linked externally — that is what the build shows. Do NOT "fix" the Legend link back to `#imran-review`.)
- **S3 (dashboard tabs): LANDED** — tabs History · AI check · Keywords (Option A shape: the 3 true `#dashBody` blocks), AI panel shown by default.
- **S3b (formula strip open): LANDED** — `<details class="score-how" open>`, summary "How your score is worked out: 53 + 14 + 18 + 15 = 100".
- **S4 (Learn folded): LANDED** — `<details class="fold-block learn-fold">`, summary "Learn SEO — free · 21 short lessons · SEO 101 ×4 · Beginner ×6 · Intermediate ×4 · Professional ×5 · Local ×2", 21 lessons collapsed inside.
- **S5 (4-chip strip): LANDED** — `<ul class="audit-shows">`: "Your score /100" · "Your 7 fixes" · "Your 7-day plan" · "Your free report".
- **S6 (per-card tier tags): LANDED** — sample mapping verified rendered: fix 1 Fix soon, fix 2 Fix first, fix 3 Fix first, fix 4 Fix first, fix 5 Fix soon, fix 6 Fix soon, fix 7 Nice to have.

Hour 44's spec was therefore re-grounded against this Top Structure build (not the post-Hour-48 build), per the task. Top Structure does NOT re-ground after Hour 49 — it already landed. The apply-hour Builder for this spec re-grounds the teaser line against the then-live build (line numbers may shift if Hours 45–48 land first).

## 3. The change — exact old text / new text (verbatim)

**Location:** the hero sample teaser (`.example-teaser`), inside the hero. The teaser line is a static paragraph; the tag line directly above it reads "Example: a bakery's result, 60/100" and the button directly below it reads "See the example ↓" — both untouched.

**Old text** (verbatim — quoted by grounding inspection `8c9055c5` from the live build; Researcher's mirror line 1298):

```
Sunrise Bakery is a sample site, not yours. Its score, 2 free fixes and 7-day plan are shown below, so you can see exactly what one link gets you.
```

**New text** (verbatim — two words change, "2 free fixes" → "all 7 fixes"):

```
Sunrise Bakery is a sample site, not yours. Its score, all 7 fixes and 7-day plan are shown below, so you can see exactly what one link gets you.
```

**Why this exact form:**
- Since the free-tool rebuild the sample shows all 7 fixes free — the page already says so three times ("Your 7 fixes" twice, "7 free fixes" in the "Free, all of it" card). The teaser is the one line on the page that still describes the old model; it understates the sample by five fixes.
- No new CSS/JS, no new input/link/signup, no change to the sample audit itself, no change to the tag line, the "See the example ↓" button, the "Sample audit" badge, or the sample.
- No new claim: "all 7 fixes" is already true on the page; the line only makes the teaser match it.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| Sample audit itself | Static sample (Sunrise Bakery, 60/100, Grade C, 26 checks) untouched; only the teaser sentence describing it changes. |
| "See the example ↓" button, tag line, "Sample audit" badge | Same teaser block, adjacent lines — not in the edit. |
| $49 card (`#orderCard`) | Not touched. This spec changes hero copy only. |
| $49 file builder / free file builder | Not touched. Hour 44's "START HERE" line (Job 1, build 19:59:33Z) stays exactly as applied; the free builder stays free of it. |
| Score, weights 53/14/18/15, all 7 fixes, 7-day plan, dashboard, Learn 21, Reviews, drafter, Top Structure elements (S3 tabs, S4 fold, S5 strip, S6 tier tags, S1 Legend link) | None of these are in the edited region; the edit is one static text line in the hero. |
| One-link rule | No input, field, email, or signup added. Exactly one visible `#siteUrl` (grounding + verification inspections). |
| No new promise/date/ranking | The line promises only what the sample already shows; no date, no ranking, no signup wording. |

## 5. Queue interaction — INDEPENDENT, queued after Hour 48

**Verdict: this change CAN apply independently of the four queued changes ahead of it.** It touches only the hero teaser — a static text line with no shared code with any queued insertion point:

- **Hour 45 dated-line rework** — touches `nextCheckLineFor` / the dashboard history block (`historyBlockHtml`). Different surface (dashboard vs hero teaser), no shared code. The Researcher's note that both report files call `nextCheckLineFor` does not touch the teaser.
- **Hour 46 guessed-topic line** — shares the insertion point with Hour 43's "Do this first" page line (the score honesty lines after the thin-page line). Different surface (score honesty strip vs hero teaser), no shared code.
- **Hour 47 failed-read error reword** — touches the failed-read error text/path. Different surface, no shared code.
- **Hour 48 "Yours to keep" line** — touches `#orderCard` copy (after the "$49 once" line, before "You get:"). Different surface (order card vs hero teaser), no shared code.
- **None of the four has landed** (Hour 48's Checker 1 verified the HELD/queued lines absent on the post-Hour-48 build; Job 1's verification confirmed the current build contains only Hour 44's new line among the queue), so there is also no ordering hazard from their text.
- **Queue discipline still applies:** per the board and the Researcher, this change queues AFTER Hour 48's "Yours to keep" line so the Checker verifies one change at a time. The apply-hour Builder re-grounds the teaser line against the then-live build and applies this spec on the current file. If Hour 48's line never lands, this line still applies unchanged — it does not need it.

## 6. Observed but NOT changed — the three other stale "2 free fixes" instances

The Researcher found the same stale family in three more places (mirror lines from the 19:13:46 mirror, 429,614 bytes — the apply-hour Builder re-grounds these line numbers; all three sit before Job 1's inserted line 4832, so Job 1 did not move them):

1. **Meta description, mirror line 9:** "get a score, your 2 free fixes, and a 7-day plan".
2. **"One link, one score, 2 free fixes, 7 days" strip, mirror line 1760.**
3. **Learn card, mirror line 1832:** "your two free fixes shown in full".

These are recorded here as **observed-but-NOT-changed**. They are a separate later tidy-up (same one-word truth, "2" → "all 7"), NOT bundled into this spec — the hour's rule is one change, and the Researcher's open question 2 leaves the call to the Coordinator. Do not fold them into this edit.

## 7. Verification checklist for the Checker (apply hour)

1. **Change exact:** the teaser line reads verbatim as §3 new text; the old "2 free fixes" wording is gone from the teaser (0 hits in the teaser); nothing else in the teaser block changed (tag line, button, badge byte-identical).
2. **Sample intact:** Sunrise Bakery, 60/100, Grade C, 26 checks; all 7 fixes and 7-day plan still shown; exactly one visible `#siteUrl`; 390px 0px overflow; no console errors.
3. **Queue state:** Hours 45/46/47/48 queued lines intact if they landed first; if not landed, still 0 hits — this build must not introduce any of them. The three §6 instances are still present verbatim (unchanged) unless the Coordinator separately approved them.
4. **No new surface:** no new input, link, fetch, script, CSS, price change, or payment wiring; no "all 7 fixes" wording added anywhere except the teaser line itself.
5. **Top Structure intact:** S1 Legend external link, S3 tabs, S3b open formula strip, S4 folded Learn row, S5 4-chip strip, S6 tier tags — all still present as in §2.
6. **Hour 44's line intact:** the "START HERE" line still present exactly once in the $49 file builder, free builder still free of it.

## 8. Open items / things that did not ground cleanly

1. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-17T19:59:33Z + SHA-256, not by a v-number. The apply-hour Builder should re-ground line numbers against the then-live build and record whatever version the build reports then.
2. **Teaser line number not re-verified post-Job-1.** The teaser text is quoted verbatim from the pre-Job-1 grounding inspection; Job 1's insertion (line 4832) sits after the teaser, so the anchor is unaffected — but the apply-hour Builder should still confirm the exact line in the then-current source before editing, as line numbers shift with every build.
3. **§6 line numbers are the Researcher's mirror numbers.** They were not independently re-grounded in this spec; the apply-hour Builder re-grounds them only if the Coordinator approves that separate tidy-up.
4. **No `$49` download has ever been captured.** Standing limitation — Hour 44's line (Job 1) is verified at source level only; a live download capture remains UNDETERMINED, not failed.
5. **Public link state not verified.** The public link still serves v82 per the board (verified by Ayoub's phone screenshots 18:26); the Hour 49 build is preview-only — NOT re-shared (`current_build_published: false`).

## 9. Sources

- Researcher: `hidden_files/hour-49-competitors-research.md` (one concrete change, queued after Hour 48).
- Board: `hidden_files/team-board.md` (Hour 49 entry; queue: Hour 44 "START HERE" → Hour 45 dated-line rework → Hour 46 guessed-topic line → Hour 47 failed-read error reword → Hour 48 "Yours to keep" line → this change).
- Live ground: grounding inspection `8c9055c5-0321-4bbb-a989-fdd5d4c3609f` (build 2026-12-17T19:13:55Z, SHA `197ce59e…`) + verification inspection `8a3b9264-5eb5-412b-a8b4-1e504ece709f` (build 2026-12-17T19:59:33Z, SHA `0313cad4…`, 5,519 lines).
- Top Structure plan: `hidden_files/top-structure-build-plan.md` (§10 anchors, re-grounded post-Hour-48).
