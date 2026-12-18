# Hour 45 — Builder: build-ready apply spec (SPEC-ONLY, no edit made)

**Hour:** 45 (first hour of the Hours 45–48 block). **Date:** Thursday 2026-12-17.
**Topic:** Reddit/social pains, deeper — after the first SEO score (Researcher: `hour-45-reddit-pains-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** rework the EXISTING dated return line in the dashboard — interval +7 days → +1 calendar month, wording to the Researcher's text. No new line is added.

## 0. Correction to the Researcher's grounding — read this first

The Researcher's file states "there is NO dated return line anywhere" and "for the sample audit (latest entry 17 Dec 2026) it reads 'Check again on 17 Jan 2027'". **Both are contradicted by the live build:**

- A dated return line **already exists**: `nextCheckLineFor(url)` returns `"Check again on Thursday 24 December — that's when your 7-day plan finishes. Come back then and watch the line move."` for a real audit whose latest history entry is 17 Dec 2026 (17 Dec + 7 days). Checker F already saw it live on 2026-12-17 ~00:43–00:46 ("live Guardian audit history 70→75→80 with guard + 'Check again on Thursday 24 December' lines").
- The sample audit **never shows the line**: `nextCheckLineFor` returns `""` for the sample URL (mirror line 4177; build-copy line 5924), and the $49 file builder suppresses it for the sample too (mirror line 5121). The Researcher most likely looked at the sample (or an empty history), where the line is deliberately blank — and mistook that for "no line exists".
- **Consequence:** this hour's change is a rework of an existing line (interval + wording), NOT an addition. Adding a second "Check again on" line would duplicate it. The spec below is written on that corrected basis. The Coordinator should correct the research record; the Researcher's finding 4 ("'Monthly' with no date is a wish; a date is an appointment") still stands as the reason to change the interval — a 7-day return date is the plan-finish date, not the monthly rhythm the page teaches ("check back monthly").

## 1. Grounded against the live artifact (read-only)

- **Inspection:** `673f1de7-7fa5-4a97-a074-674c77966065` (repair_authorized: false). No repair or edit made.
- **Live build in the bundle:** built **2026-12-17T14:21:48Z** (`.space-build-cvm/manifest.json`; `.space-build/manifest.json` built 2026-12-17T14:21:46Z), content SHA-256 `11ddb92b247b7e30a21fbe31891138f68bdad4f54c68c06a7a48fee3fb4aff0f`, current build id `ec288249-c083-461d-b8b6-58a6035117d4` (Hour 43 D1 fix). Same timestamp + SHA as the board's live build (board calls it v76).
- **Version label gap (recorded honestly, same as Hour 44):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The board and Researcher call this build **v76**; MEMORY.md (updated during this hour, 2026-12-17 ~15:51) records it as **v78 in preview** (Roadmap applied as v77 + one-word fix v78). Same build either way — timestamp + SHA below are unambiguous — but the apply-hour Builder should record whichever label the then-live build reports. Do not cite v79 or any later number until a version marker exists in the build.
- **Roadmap-removal order (Ayoub, 2026-12-17 15:51, during this hour):** Ayoub ordered the Roadmap REMOVED from the customer site (and a separate site built for Imran). Removal is queued; it does not touch this change's code (dashboard history vs Roadmap section, different surfaces), but if it lands before the apply hour, line numbers will shift — re-ground then, per §1 above.
- **Line-number note:** the inspection read `.space-build-cvm/index.html` (8,224 lines); the local mirror `~/workspace/ts-spaces/seo-quick-check/index.html` is 5,819 lines with the same content SHA. Line offsets differ between the two copies. Both sets are cited below (mirror first, build-copy second). **The apply-hour Builder must re-ground line numbers against the then-live build and must not apply by line number alone — anchor on the unique code text.**
- **Sample state (inspection audit):** Sunrise Bakery, 60/100, Grade C, 26 checks, exactly one visible `#siteUrl`.

## 2. The change — exact old text / new text (verbatim)

The change touches exactly two places in the dashboard history code. Nothing else.

### 2a. The return-line string — `nextCheckLineFor(url)`

**Location:** mirror lines **4176–4193**; build-copy lines **5923–5937**. The function as it stands (verbatim):

```js
  function nextCheckLineFor(url){
    if(historyKeyFor(url)===historyKeyFor(SAMPLE_URL))return "";
    var all=loadHistory();
    if(all===null)return "";
    var list=all[historyKeyFor(url)]||[];
    if(!list.length)return "";
    var last=list[list.length-1];
    if(!last||typeof last.d!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(last.d))return "";
    var p=last.d.split("-"),y=+p[0],m=+p[1],d=+p[2];
    var base=new Date(Date.UTC(y,m-1,d));
    if(base.getUTCFullYear()!==y||base.getUTCMonth()!==m-1||base.getUTCDate()!==d)return "";
    return "Check again on "+fmtNextCheckDate(last.d)+" — that's when your 7-day plan finishes. Come back then and watch the line move.";
  }
```

**Old return line** (mirror line 4187; build-copy line 5937), verbatim:

```js
    return "Check again on "+fmtNextCheckDate(last.d)+" — that's when your 7-day plan finishes. Come back then and watch the line move.";
```

**New return line** (verbatim — copy exactly, including the em-dash and the year in the date):

```js
    return "Check again on "+fmtHistDate(addOneMonth(last.d))+" — come back then and re-check to see your new score.";
```

**Rendered result** (latest entry 17 Dec 2026): `Check again on 17 Jan 2027 — come back then and re-check to see your new score.`

**Why this exact form:**
- `fmtHistDate` (mirror lines 4164–4167; build-copy 5911–5914) already renders `YYYY-MM-DD` as `D Mon YYYY` ("17 Jan 2027") — the Researcher's exact wording, with the year, no weekday. Reusing it means no new date-format code.
- The "7-day plan finishes" clause is dropped because the interval is no longer 7 days; the new wording is the Researcher's verbatim text.
- Every guard in the function stays exactly as it is: sample → `""`, `loadHistory()` null → `""`, empty list → `""`, malformed or impossible date → `""`. The change cannot invent a date where none exists.

### 2b. The +1-month helper — new function `addOneMonth(dstr)`, placed directly above `nextCheckLineFor`

**New code** (verbatim — copy exactly):

```js
  function addOneMonth(dstr){
    var p=dstr.split("-"),y=+p[0],m=+p[1],d=+p[2];
    var ty=m===12?y+1:y,tm=m===12?1:m+1;
    var lastDay=new Date(Date.UTC(ty,tm,0)).getUTCDate();
    var dd=Math.min(d,lastDay);
    return ty+"-"+("0"+tm).slice(-2)+"-"+("0"+dd).slice(-2);
  }
```

**Why this exact form:**
- Calendar month, not 30 days: 17 Dec 2026 → 17 Jan 2027; 31 Jan → 28 Feb (clamped to the last day of the target month — naive `setMonth` would roll 31 Jan forward to 3 Mar, which would be a wrong appointment); 31 Dec 2026 → 31 Jan 2027 (year boundary handled).
- Returns `YYYY-MM-DD`, the same format `fmtHistDate` already parses — no format conversion anywhere.
- `fmtNextCheckDate` (mirror lines 4169–4175; build-copy 5916–5921, the +7-day formatter) becomes unused after this change. **Leave it in place, do not delete it** — dead-code removal is a separate tidy-up for a later hour; deleting it in this build would widen the diff and risk touching the wrong lines. Record it as dead code in the apply-hour log.

### 2c. Placement — UNCHANGED

The line stays exactly where it is: inside `historyBlockHtml`, rendered as `<p class="history-saved">` directly after the "Saved on this device only" note, before the next dashboard block (mirror lines 4266–4269; build-copy line 6012). The Researcher's placement note ("immediately after the history entries (and the 'Saved on this device only' note), before the next dashboard block") describes this current position, so no move is needed. Moving it above the note would be a second change; do not do it in this build.

## 3. Surrounding code (verbatim, for the apply-hour Builder)

**History storage — untouched.** `HISTORY_KEY="sqc-history-v1"`, `HISTORY_MAX=24` (mirror line 3381; build-copy line 5160). `loadHistory()` / `saveHistory()` read/write `localStorage` under that key (mirror 4139–4146; build-copy 5853–5863). `recordHistoryPoint(url,score,checks)` (mirror 4148–4167; build-copy 5876–5902) stores each point as `{d:"YYYY-MM-DD", s:score, f:[failing keys]}` with today's date, capped at 24, and skips an identical same-day re-check. `historyKeyFor(url)` (mirror 4136–4138; build-copy 5849–5851) normalises the URL (lowercase, strip scheme/`www.`/trailing slash, `"sample"` fallback). None of this is touched.

**`historyBlockHtml(url)` — untouched except through the shared function.** Mirror lines 4203–4270; build-copy lines 5954–6012. Called from the dashboard render at mirror line 4913 (`html+=historyBlockHtml(st.url);` — build-copy line 7105), followed by `aiBlockHtml(st)` and `keywordsBlockHtml(st)`. The history branch (mirror 4216–4269) builds the SVG chart, the HTML date labels, `<ul class="history-list">` items (`fmtHistDate(p.d)+" — "+p.s+" out of 100"`, mirror line 4237), the guard div, the Saved note, then `(ncLine?'<p class="history-saved">'+ncLine+'</p>':"")`. The empty-list branch (mirror 4211–4214; build-copy line 5961) returns early with the Saved note and **no** `ncLine` — so "no history entry → show nothing" is already the behaviour, not something this spec has to add. The `loadHistory()`-null branch (mirror 4208–4210; build-copy line 5957) returns an error paragraph with no Saved note and no line.

**The $49 / free file builders — same shared function, changed as a consequence.** Mirror line 5121 (`var ncLine=isSample?"":nextCheckLineFor(url);` — build-copy line 7372) splices the line into the $49 file at mirror line 5123 / build-copy 7374; mirror line 7415 in the build-copy splices it into the free file too. Because both files call `nextCheckLineFor`, their dated line changes from "+7 days, plan finishes" to "+1 month, re-check" in the same build, with no extra edit. This is an in-scope consequence of changing the shared function, not a second change — but the Checker must verify it (see §6, item 4). If the Coordinator wants the files to keep the 7-day line, the apply-hour Builder must instead scope the change to a page-only copy of the function — that is a different spec; do not improvise it in the apply hour.

## 4. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| History storage, key, format, cap | `sqc-history-v1`, 24, `{d,s,f}`, `YYYY-MM-DD` — none of the storage functions are in the edited region (§3). |
| Sample guard | `nextCheckLineFor` returns `""` for `SAMPLE_URL` (mirror 4177; build-copy 5924) — unchanged. The sample dashboard still shows its history list but no dated line. See §7 item 1: this is a Coordinator decision, not a Builder improvisation. |
| Empty-history and invalid-date guards | Early returns in `nextCheckLineFor` (mirror 4178–4192) and the empty-list branch of `historyBlockHtml` (mirror 4211–4214) — untouched. No history → no line, exactly as the Researcher specified. |
| Latest-entry rule | `list[list.length-1]` (mirror 4184) — untouched. Multiple history points → the latest date drives the appointment. |
| Placement, class, Saved note | The `<p class="history-saved">` render (mirror 4266–4269; build-copy 6012) and the Saved note text — untouched. No CSS change; `.history-saved` already styled (mirror line 1144). |
| "check back monthly" lines | Lines 1365, 3548, 3557, 3560, 3563 (page) and 5122, 5150, 5158, 5183 (files) — untouched. The dated line is the concrete appointment; "monthly" stays the rule, as the Researcher recommended. |
| Guard div, chart, date labels, history list | All inside `historyBlockHtml` outside the edited lines — untouched. The history-chart date-label overflow history (Hour 31 defect, free-tool Edit 6 fix) is not reopened. |
| Hour 44 "START HERE" file line (queued) | Different position (before `fixes.forEach`, mirror line 5134), different text, no shared code with `nextCheckLineFor` — untouched. The $49 file's `ncLine` splice (mirror 5123) sits above it and does not interact with it. |
| Hour 41 bullets rewrite, Hour 42 confirmation line, Hour 43 "Do this first" line (all queued) | None has landed (0 hits for each in the live build per Hour 44's verification); none touches `nextCheckLineFor`, `fmtNextCheckDate`, `fmtHistDate`, or `historyBlockHtml`. Untouched. |
| $49 card (`#orderCard`), fixes, plan, drafter, Learn 21, Reviews, share button | No code path shared with the edited functions; untouched. |
| Score, weights 53/14/18/15, honesty lines, thin-page line | None in the edited region; untouched. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl`. |
| No ranking promised | The line promises a re-check date only — never a place in Google. |

## 5. Queue interaction — INDEPENDENT, but queued in sequence

**Verdict: this change CAN apply independently of the four queued changes ahead of it.** It does not depend on Hour 41, 42, 43, or 44 landing first:

- **Hour 41 bullets rewrite** — touches `$49` card copy (page HTML). The history code never reads card copy. No shared code.
- **Hour 42 confirmation line** — touches page DOM under `#btnUnlock` and display logic in/around `downloadFullReport()`. No shared code with `nextCheckLineFor` or `historyBlockHtml`.
- **Hour 43 "Do this first" line** — touches page HTML after the thin-page line. Different surface (score area, not dashboard history). No shared code.
- **Hour 44 "START HERE" file line** — touches the `$49` file builder at `fixes.forEach` (mirror 5134). This change touches the same *file builder function* only through the shared `ncLine` splice at mirror 5121–5123, which is a different line and a different string: Hour 44's line is a static insert before fix 1; this change alters what `nextCheckLineFor` returns. The two edits do not conflict textually and neither needs the other — but because both land in the same downloaded file, the Checker must verify both lines together if Hour 44 lands first (see §6, item 4). No shared code with the insertion point itself.
- **None of the four has landed**, so there is also no ordering hazard from their text.
- **Queue discipline still applies:** per the board, this change queues AFTER Hour 44's line so the Checker verifies one change at a time. The apply-hour Builder re-grounds the function (line numbers may shift if earlier builds land first) and applies this spec on the then-current file. If Hour 44's line never lands, this line still applies unchanged — it does not need it.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly (a) one new helper function `addOneMonth` directly above `nextCheckLineFor`, and (b) one changed return line inside `nextCheckLineFor`. Nothing else in the file changed. `fmtNextCheckDate` is still present (now unused — recorded, not a defect).
2. **Rendered line, real URL (the sample cannot prove this — see §7 item 1):** on a real (non-sample) URL with a history entry dated 17 Dec 2026, the dashboard "Your score over time" block shows, directly after the "Saved on this device only" note: `Check again on 17 Jan 2027 — come back then and re-check to see your new score.` — verbatim, with the year, no weekday, no "7-day plan" clause. No second "Check again on" line anywhere on the page (0 duplicates).
3. **Edge cases in code (and live where possible):** no history entry → no line (empty-list branch); multiple history points → the latest date drives it (e.g. entries 17 Dec 2026 + 24 Dec 2026 → "Check again on 24 Jan 2027"); malformed date in storage → `""`; sample URL → no line (guard intact); 31 Jan entry → 28 Feb (clamp, not 3 Mar); 31 Dec entry → 31 Jan next year.
4. **Downloadable files (standing limitation: no `$49` download has ever been captured, so this stays source-level unless a live capture is possible):** the $49 file's `ncLine` splice and the free file's splice now carry the +1-month wording; Hour 44's START HERE line is present above fix 1 if it landed first (and still 0 hits if it has not — this build must not introduce it). Free file contains no "START HERE".
5. **Regression clean:** sample intact (Sunrise Bakery 60/100 Grade C, 26 checks), exactly one visible `#siteUrl`, 0px overflow at 390px, no console errors; "check back monthly" lines, guard div, history chart, AI checker, and keywords blocks unchanged; `$49` card wording/position as established.
6. **Queue state:** Hour 41/42/43 queued lines intact if they landed first; if not landed, still 0 hits — this build must not introduce any of them.

## 7. Open items / things that did not ground cleanly

1. **Sample shows no dated line — Coordinator decision needed (not a Builder improvisation).** The Researcher's example ("Sample entry 17 Dec 2026 → 17 Jan 2027") assumes the sample shows the line, but the code deliberately suppresses it for the sample (`nextCheckLineFor` returns `""` for `SAMPLE_URL`; file builder line 5121 repeats the guard). Recommendation: **keep the guard** — the sample is a demo of a fictional bakery, not the visitor's own site, so a dated appointment for it would be a fake appointment; and the sample's own history list already shows without the line. Consequence the Coordinator must accept: the Checker **cannot verify this change on the sample** — verification item 2 needs a real URL with a stored history entry (a live audit, or a seeded `sqc-history-v1` entry for a non-sample URL, disclosed like Checker F's Guardian seeding). If Ayoub/the Coordinator wants the sample to show it, that is a separate one-line decision (remove the sample guard in `nextCheckLineFor` and at file-builder line 5121) — do not bundle it into this build.
2. **Research grounding corrected (§0).** The research file's "no dated return line anywhere" is wrong; the line has existed since at least the merge (Checker F, 2026-12-17 ~00:43). The Researcher's finding 4 still stands as the rationale (7-day plan-finish date ≠ monthly rhythm), but the research record should be corrected so a later hour does not re-"discover" the same gap.
3. **Line-number offsets differ between copies (§1).** Mirror 5,819 lines vs build-copy 8,224 lines, same content SHA. The apply-hour Builder must anchor on unique code text, not line numbers, and record which copy it grounded against.
4. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-17T14:21:48Z + SHA-256, not by a v-number. The board calls it v76; the apply-hour Builder should re-ground against the then-live build.
5. **Public link state not verified.** The bundle contains no public-link fetch, so whether the public link serves this build or the older v73 is not established here (board: still v73, not re-shared).
6. **No `$49` download has ever been captured.** Checker item 4 stays source-level unless a live download capture is possible in the apply hour.
7. **Re-check buttons never click-tested live (Researcher open question 5, carried).** Whether re-checking adds a new dated dot to the history is still unverified; only Ayoub tapping re-check in the preview can prove it. This change assumes `recordHistoryPoint` works as written; it does not test it.

## 8. Sources

- Researcher: `hidden_files/hour-45-reddit-pains-research.md` (one concrete change, queued after Hour 44; grounding corrected in §0 above).
- Board: `hidden_files/team-board.md` (Hour 45 entry; queue: Hour 41 bullets → Hour 42 confirmation line → Hour 43 "Do this first" line → Hour 44 "START HERE" file line → this change).
- Live ground: inspection `673f1de7-7fa5-4a97-a074-674c77966065` (build-copy line numbers) + mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (5,819 lines, mtime 2026-12-17 14:21:18Z; mirror line numbers), both built 2026-12-17T14:21:46–48Z, SHA-256 `11ddb92b…aff0f`.
- Prior art: Checker F verdict (board, merge section) — saw the existing "Check again on Thursday 24 December" line live on a real Guardian audit.
