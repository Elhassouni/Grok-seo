# Hour 25 — Spec: "Your next check" date line

Date: 2026-12-16. Status: SPEC ONLY — artifact LOCKED for the Build 2
empty-`<pre>` fix (build team owns it). Apply only after Build 2 is
Checker-signed PASS. Do NOT touch the artifact until then.
Research: `hidden_files/hour-25-followup-funnel-research.md`.
Board: `hidden_files/team-board.md` (Hour 25 entry, Doing).
Grounding mirror: `~/workspace/ts-spaces/seo-quick-check/index.html`
(4,111 lines, read 2026-12-16 — the mirror has drifted since the research
was written, which said 3,986 lines; every anchor below was re-grounded
this hour). The mirror is READ-ONLY grounding; never edit it.

## §0 — Anchors (verified against the mirror this hour)

All line numbers are mirror lines as read 2026-12-16. The applying agent
must re-ground each one against the live artifact before editing — if any
anchor has moved, use the new location and note it on the board.

| Anchor | Mirror line | Verbatim / detail |
|---|---|---|
| History storage key | 2378 | `var HISTORY_KEY="sqc-history-v1",HISTORY_MAX=24;` |
| `historyKeyFor(url)` | 3079 | Normalises URL: lowercase, strips protocol, strips `www.`, strips trailing slashes; empty → `"sample"`. One history per audited website. |
| `loadHistory()` / `saveHistory()` | 3083 / 3086 | `localStorage` get/set of `HISTORY_KEY`, JSON object keyed by normalised URL. Both wrapped in try/catch; `loadHistory()` returns `null` when storage is blocked. |
| `recordHistoryPoint(url,score,checks)` | 3092 | Builds one point `{d:"YYYY-MM-DD", s:score, f:[...]}` from the stored date string; skips a same-day point with the same score and same failing set. Called at 2831 (see below). |
| `fmtHistDate(dstr)` | 3109 | `"16 Dec 2026"` — short month name, day, year. Existing formatter; the new line needs its OWN formatter (see §2). |
| `historyBlockHtml(url)` | 3127 | Builds `<div class="history-block"><h4>Your score over time</h4>` + sub-line. **Moved since the research** (research said ~3103; now 3127). |
| History block, storage-blocked empty state | 3131–3132 | `"Your history could not be saved on this device (for example, private browsing blocks it). The score above is still yours to use."` |
| History block, no-checks empty state | 3135–3137 | `"No checks saved yet for this site. Re-check after fixing and your first dot appears here."` + the "Saved on this device only" note. |
| History block, return with chart + guard + saved note | 3181–3182 | `return head+svg+'<ul class="history-list">'+items+'</ul>'+guard+'<p class="history-saved">Saved on this device only — we don\'t keep your scores anywhere else. Clearing this browser\'s data clears the history.</p></div>';` — **the next-check line is inserted immediately before `</div>`, after this `<p class="history-saved">` note.** |
| History block called from dashboard | 3472 | `html+=historyBlockHtml(st.url);` inside `renderDashboard()`, after the Build 1 block. |
| `recordHistoryPoint` call site | 2831 | `recordHistoryPoint(url,score,checks);` — immediately after the `auditState` object is built (2830), at the end of `analyze()`. Unconditional: sample and live alike. |
| `auditState` object | 2830 | `{issues, freeIssues, lockedIssues, score, grade, url, label, unlocked, fixed, name, topic, city, aiRobots, bizType, pageText}` — **it carries NO `isSample` flag.** The applying agent must NOT assume one exists. |
| Sample URL | 3932 | `var SAMPLE_URL="https://sunrisebakery.example/birthday-cakes";` — normalises under `historyKeyFor` to `sunrisebakery.example/birthday-cakes`. |
| Sample audit run | 3947 | `analyze(SAMPLE_HTML,SAMPLE_URL,"Sunrise Bakery · sunrisebakery.example/birthday-cakes",false,true);` — the sample runs through `analyze()`, so it records a history point at 2831 like any live audit. |
| 7-day plan heading | 1389 | `<h3 id="planHeading">Your 7-day plan — one small job a day</h3>` |
| 7-day plan, Day 7 filler | ~3630 (in the `fillers` block) | `"Re-run this audit and note your new score"` — the plan already ends in a re-audit; the new line gives that re-audit its date. |
| Re-check prompt | 1357–1359 | `"<b>Fixed something?</b> Re-check your site to see your score move. This check updates as soon as your changes are published — Google itself typically needs 3–6 months to show the benefit in search."` — **UNTOUCHED by this change** (see §5). |
| Full report text | ~3643 (`lines` array) | `"Score: "+score+"/100 (Grade "+grade+") — "+vt` is the score line. **The report has NO history section and NO score-history section** — see §4 for where the line goes instead. |
| Free report text | ~3665 (`freeLines` array) | Same score line: `"Score: "+score+"/100 (Grade "+grade+") — "+vt`. Also no history section. |
| Report download wiring | 3557, 4025 | `lastReport=full?fullReportText:freeReportText;` — both report strings are built inside `analyze()`, AFTER the history point is recorded at 2831, so the stored last point is available when the report text is built. |

### §0a — GROUNDING CORRECTION (read this first)

The research (§2, §6a) says "the sample audit (Sunrise Bakery 60/100)
shows nothing" — **that is wrong as written against the mirror.** The
sample DOES save a history point: `analyze()` records unconditionally
at 2831, and the sample runs through `analyze()` at 3947 under its own
URL key (`sunrisebakery.example/birthday-cakes`). Without an explicit
gate, the next-check line WOULD appear on the sample dashboard after the
demo unlock — which would break Checker target (a) ("sample unchanged,
no line anywhere").

**Required fix in the apply hour:** gate the line on "not the sample".
Inside `historyBlockHtml(url)`, suppress the line when
`historyKeyFor(url) === historyKeyFor(SAMPLE_URL)` (or equivalently when
the normalised key is `sunrisebakery.example/birthday-cakes`). Inside
`analyze()` for the report text, suppress the line when `isSample` is
true (it is in scope there as a parameter). Do NOT add an `isSample`
field to `auditState` to do this — use the URL-key comparison in the
dashboard function and the existing `isSample` parameter in the report
builder. The Checker must test the sample explicitly (see §7, target a).

No other anchor moved in a way that changes this spec. The research's
other line numbers (re-check prompt 1336–1338, 7-day plan 1544, report
3428) are stale by drift; the table above is the current grounding.

## §1 — What this adds

One line, one date, two surfaces of the same fact.

- **Dashboard:** a single dated line inside the Build 1 score-history
  block ("Your score over time"), as its LAST element, after the chart,
  the dated list, any guard notice, and the "Saved on this device only"
  note. Shown only when at least one REAL check is saved for that site
  (see §2 for the exact gate).
- **Downloaded report:** the same line, same date, same words, in both
  the free `.txt` report and the full `.txt` report (see §4 — the report
  has no history section, so the line goes directly under the score
  line).
- No new input, no email, no account, no signup, no new fetch, no new
  row, no score change, no new storage key. The line is a label computed
  from history that already exists.

## §2 — The date rule (exact)

1. Take the LAST point in the stored history list for the audited site
   (`all[historyKeyFor(url)]`, last element). Read its own date field
   `d` (YYYY-MM-DD). **Add 7 days to that stored date.** That is the
   next-check date.
2. Compute from the STORED point's date — **never from "today" at
   render time.** The date must be stable between visits: opening the
   dashboard tomorrow shows the same date as today, because the stored
   point has not changed. A re-check moves the date, because a re-check
   appends a newer point (unless it is a same-day identical re-check,
   which `recordHistoryPoint` correctly skips — the date then stays put,
   which is the honest behaviour).
3. Date arithmetic: parse `d` as year/month/day and add 7 days in UTC
   (e.g. `new Date(Date.UTC(y, m-1, day + 7))`) so month/year rollover
   and daylight-saving shifts can never move the date by a day.
   December 16 + 7 = December 23; December 30 + 7 = January 6 of the
   next year — the formatter must handle the rollover, not the copy.
4. Format the computed date as **weekday + day + full month name, no
   year**: e.g. "Wednesday 23 December". This needs a NEW formatter
   (the existing `fmtHistDate` gives "23 Dec 2026" — wrong shape).
   Suggested shape, reusing the mirror's existing style:
   ```js
   function fmtNextCheckDate(dstr){
     var parts=dstr.split("-");
     var dt=new Date(Date.UTC(+parts[0],+parts[1]-1,+parts[2]+7));
     var wd=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
     var mo=["January","February","March","April","May","June","July","August","September","October","November","December"];
     return wd[dt.getUTCDay()]+" "+dt.getUTCDate()+" "+mo[dt.getUTCMonth()];
   }
   ```
   **The weekday MUST be computed from the actual check date at apply
   time — never hard-coded.** The example in §3 ("Wednesday 23
   December") was verified this hour for a check on Wednesday
   16 December 2026 (`date -d 2026-12-16` = Wednesday;
   `date -d 2026-12-23` = Wednesday). The applying agent re-verifies
   the weekday for whatever date it tests with — a wrong weekday is a
   Checker FAIL.
5. **When NO line appears (all three are hard gates, not fallbacks):**
   - No check saved yet for this site (empty history list) → no line.
     The history block keeps its existing empty state unchanged.
   - History cannot be saved on this device (`loadHistory()` returns
     `null`, e.g. private browsing) → no line, no error, existing
     empty state unchanged.
   - The audited site is the Sunrise Bakery sample → no line, anywhere
     (dashboard or report). See §0a for WHY this gate is load-bearing
     and HOW to implement it (URL-key comparison in the dashboard;
     `isSample` parameter in the report builder).
   - Never show a line computed from "today" as a fallback, and never
     show a line with a missing or unparseable date. If the last point
     has no valid `d`, show no line.

## §3 — Exact copy (verbatim, our own words)

Dashboard history block, last element, after the "Saved on this device
only" note:

> Check again on Wednesday 23 December — that's when your 7-day plan finishes. Come back then and watch the line move.

The weekday and date in that sentence are COMPUTED (§2.4) — the example
above is for a check on Wednesday 16 December 2026 only. The applying
agent substitutes the computed date for whatever the last saved check's
date actually is. Everything else in the sentence is verbatim and fixed:
the em dash, "that's when your 7-day plan finishes", "Come back then
and watch the line move."

Rules for the copy:
- Plain English, no jargon. No "reminder", no "we'll email you", no
  "we'll remind you" — we will not, and the line must never imply we
  will. No "deadline", no "due", no urgency language — it is a nudge,
  not a deadline.
- The line must not contradict the re-check prompt's honest timeline
  (Google needs 3–6 months for search benefit). The date is the
  7-day plan's finish date, NOT a promise about Google results. If the
  applying agent finds the two lines read as contradictory side by
  side, it says so on the board and does NOT reword either line on its
  own — that is a Coordinator decision.
- Styling: plain text in the history block, same warm look as the
  block (reuse `.history-saved`-style muted text or a plain paragraph;
  no new colours, no new font, no badge, no button). It is a line of
  text, not a card and not a call to action.

## §4 — Placement (exact)

**Dashboard (primary surface).**
Inside `historyBlockHtml(url)` (mirror 3127), in the branch where a
non-empty history list exists. Append the line as the LAST element of
the returned block, immediately after the `<p class="history-saved">`
note and before the closing `</div>` — i.e. modify the return at mirror
3181–3182 only:
```js
return head+svg+'<ul class="history-list">'+items+'</ul>'+guard
  +'<p class="history-saved">Saved on this device only — we don\'t keep your scores anywhere else. Clearing this browser\'s data clears the history.</p>'
  +nextCheckLine   /* new: the §3 sentence, or "" when any §2.5 gate applies */
  +'</div>';
```
- Never above the chart, never above the dated list, never inside the
  guard notice, never in the re-check prompt (1357–1359), never on the
  score ring, never in the order card.
- The empty-state branches (3131–3132 storage-blocked; 3135–3137
  no-checks) are UNTOUCHED — they return without the line.

**Downloaded report (second surface).**
The report has NO history section and NO score-history section (verified
§0: both `lines` and `freeLines` go straight from the score line to
"WHAT THIS SCORE MEANS" / "HOW YOUR SCORE IS WORKED OUT"). Per the
Researcher's recommendation on open question 3 (see §9): insert the
same line verbatim, with the same computed date, **directly under the
score line** in BOTH reports:
- Full report (`lines`, ~3643): immediately after
  `"Score: "+score+"/100 (Grade "+grade+") — "+vt`, before
  `"Intent: "+intent.label`.
- Free report (`freeLines`, ~3665): immediately after the same score
  line, before the `""` blank line that precedes "HOW YOUR SCORE IS
  WORKED OUT".
- Same gate as the dashboard: no line when no real check is saved, when
  storage is blocked, or when `isSample` is true. The report strings
  are built inside `analyze()` after the point is recorded (2831), so
  the just-saved point is the last point — compute from it.
- If the applying agent finds the score line has moved or the report
  structure has changed, it re-grounds and notes the new anchor on the
  board; it does NOT invent a history section in the report.

**The two surfaces must always agree:** same computed date, same
wording. One shared helper for the date (e.g. `fmtNextCheckDate` +
a `nextCheckLineFor(url)` that returns the sentence or `""`) used by
both surfaces — do not compute the date twice in two places.

## §5 — What stays untouched

- Score, grade, and the 53/14/18/15 area shares.
- The 2 free fixes (+6 and +8 points, 60 → about 74) and the 5 locked
  fixes, their copy, order, and points.
- The $49 card and all its wording ("$49 once. No subscription, no
  trial, no card stored, no auto-renewal").
- The 7-day plan (heading, days, copy) — the line only NAMES its finish
  date; it does not change the plan.
- The re-check prompt copy (1357–1359) — unchanged, and no short
  version of the date line is added to it this hour (see §9, question 2).
- History points and guard logic (`recordHistoryPoint`, the guard
  notices, the same-day dedupe rule) — the line reads history, it does
  not write or alter it.
- The sample audit (Sunrise Bakery, 60/100, Grade C) — no line anywhere
  on it, and its score, fixes and plan are unchanged.
- Build 2 AI checker block and Build 3 keywords block (and their
  specs) — untouched.
- All seven strips, the score-explained strip, the honesty strip, the
  Learn SEO lessons, the one-link rule (no new input field of any kind).
- No CSS changes beyond, at most, a one-line class reuse for the new
  paragraph if the applying agent judges the plain `<p>` needs it —
  prefer reusing `.history-saved` styling.

## §6 — Explicitly NOT built

- No email capture, no "email me my report" field, no email address
  input of any kind.
- No drip sequence, no multi-touch follow-up, no scheduled messages.
- No daily cap, no weekly ration, no crawl allowance, no meter of any
  kind on re-checks (re-checks stay free and unlimited).
- No account, no signup, no login, no password.
- No server-side reminder, no push notification, no "we'll remind you"
  promise of any kind, in the line or anywhere near it.
- No change to the re-check prompt, no score change, no points change,
  no new history storage key, no new localStorage key.
- No competitor copy: no SEOmator/Seobility/Sitechecker/Ubersuggest/
  SEOptimer/DreamingAisles wording, numbers, testimonials or design —
  our own words only (the "19% come back" and "80% of sales" figures
  in the research are THEIRS, cited there for context only, and must
  never appear on the page).

## §7 — Checker targets (apply hour, after Build 2 is Checker-signed PASS)

From the research (§6), plus two added this hour (j, k):

- (a) **Sample unchanged:** Sunrise Bakery 60/100, Grade C, no line
  anywhere — dashboard after demo unlock AND both downloaded reports.
  (This is the target the §0a grounding correction protects; test it
  first.)
- (b) First real audit on a known date shows the line, date exactly
  7 days later, weekday correct (verify the weekday independently,
  e.g. `date -d`, never by trusting the page's own rendering).
- (c) Re-check on a later date moves the line's date to 7 days after
  the newest check; a same-day identical re-check leaves the date
  unchanged (dedupe rule).
- (d) Private browsing / storage blocked: no line, no error, history
  empty state exactly as today.
- (e) The line uses the audited site's own history key — a second site
  shows its own date, never the first site's. (Per-site keying via
  `historyKeyFor`.)
- (f) 390px mobile: line wraps, 0px horizontal overflow, dashboard
  intact.
- (g) Downloaded report (free AND full) contains the same line and the
  same date as the dashboard. The two surfaces agree.
- (h) Build 1 history and guard still work unchanged (dots, dated list,
  guard message, "Saved on this device only" note, in the same order).
- (i) No email/account/signup/reminder wording anywhere in the line or
  near it.
- (j) **[Added this hour]** Month/year rollover: a check on 30 December
  shows a January date in the next year with the correct weekday; a
  check on 28 December shows 4 January. (Formatter edge case — test
  by hand-setting the stored point's `d` in devtools.)
- (k) **[Added this hour]** Stability between visits: reload the page
  the next day (or with the clock advanced) — the line's date does not
  move, because it is computed from the stored point, not from today.

Desktop + 390px mobile screenshots required, per the team charter.
FAIL goes back to the Builder with the defect written on the board; do
not call the apply hour done on a FAIL.

## §8 — Queue position

- Apply ONLY after Build 2 is Checker-signed PASS (artifact is locked
  for the Build 2 empty-`<pre>` fix until then). Do not start before.
- Small and independent of Build 3 (first keywords) and of the Hour 23
  badge spec: it touches only `historyBlockHtml` and the two report
  strings — none of the keywords block, the AI block, or the badge
  card. The Builder at apply time takes it in whatever order is
  cleanest relative to Build 3 and the Hour 23 badge spec.
- Estimated size: one helper function + one line in the history-block
  return + one line in each report builder. No new storage, no new
  fetch, no new UI surface.

## §9 — Open questions (Researcher → Coordinator; NO Coordinator decision recorded yet)

The board's discussion log (2026-12-16 ~19:55) records only the
Researcher's recommendations — no Coordinator decision has been posted
for any of these four. They are carried here as OPEN, with the
recommendation noted; the applying agent follows the recommendation
unless the Coordinator posts a different decision before the apply hour.

1. **Queue position** — applies after Build 2 PASS independently of
   Build 3, or waits behind the Hour 23 badge and Hour 24 keywords
   specs? Recommended: after Build 2 PASS, in whatever order the
   Builder finds cleanest; small and independent. (Reflected in §8.)
2. **Surface** — dashboard history block only, or also a short version
   in the re-check prompt for owners who never open the dashboard?
   Recommended: dashboard only this hour — one home for the date, next
   to the history it belongs to; the prompt stays untouched. (Reflected
   in §4 and §5.)
3. **Report inclusion** — if the report has no history/score section to
   hold the line, add it under the score line or drop the report
   surface? Recommended: include under the score line if a score
   section exists, else dashboard only. **Grounded answer this hour:
   a score line DOES exist in both reports (§0), and there is NO
   history section — so the line goes under the score line in both
   reports (§4).** If the Coordinator disagrees, the report surface
   drops and the dashboard surface stands alone.
4. **Wording** — keep "that's when your 7-day plan finishes" or soften
   to "about a week after this check"? Recommended: keep as specified —
   the date is a nudge, not a deadline, and the plan starts on the
   audit day as rendered. (Reflected in §3 verbatim.)

## §10 — Apply-hour checklist for the Builder

1. Re-ground every §0 anchor against the live artifact; note any move
   on the board.
2. Add the `fmtNextCheckDate` helper (or equivalent) and a shared
   `nextCheckLineFor(url)` returning the §3 sentence or `""`.
3. Edit the history-block return (3181–3182) to append the line last.
4. Edit both report builders to insert the line under the score line.
5. Apply the sample gate in both surfaces (§0a).
6. Change nothing in §5. Add nothing in §6.
7. Hand to the Checker with the §7 targets; desktop + 390px
   screenshots; no public re-share.
