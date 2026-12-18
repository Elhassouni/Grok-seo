# Hour 26 — Checker note (apply hour: "Your next check" date line)

Date: 2026-12-16 ~21:00. Checker: Hour 26 Checker (subagent).
Spec checked: `hidden_files/hour-25-next-check-date-spec.md` + apply targets
(l)–(o) from `hidden_files/hour-25-checker-note.md`.
Build checked: the build after v50 (Builder's Hour 25 apply; mirror
4,294 lines at check time — see drift note below).
Artifact: `seo-quick-check`, inspection `3348034f-0f32-4b97-9163-e754193a92b5`
(latest audit 2026-12-16T20:52:09Z, desktop 1440px + mobile 390px +
full-page screenshots, document-text 69,542 chars).

## Verdict: FAIL — sign-off WITHHELD (evidence incomplete, NOT a code defect)

No code defect was found. The build's logic passes every executable test
(22/22, see §2) and everything observable on first load passes (§1).
But the change's PRIMARY surface — the dated line inside the dashboard
"Your score over time" block after the $49 demo unlock — was never seen
rendered: the inspection captured **0 observes / 0 acts, no unlock click,
no unlocked-state screenshot**. Per the Checker brief ("never approve a
change it has not actually seen rendered") the hour cannot be signed off.
**Builder action: none indicated. Coordinator action: get a live
click-through** (Ayoub tapping the demo unlock in the preview card, or a
browser-capable agent) and screenshot the dashboard; until then this hour
stays open. Do NOT call this hour done on this note.

## 1. Live render — what was SEEN (inspection 3348034f)

- **(a) Sample, first load — PASS.** "Sample audit — Sunrise Bakery ·
  sunrisebakery.example/birthday-cakes", **60 out of 100, Grade C**,
  "60 → about 74 once your free fixes are done", 3 to fix / 10 to improve /
  12 already good; areas 48% / 57% / 57% / 85%. The strings
  "23 December", "Your score over time" and the dated line occur NOWHERE
  in the full document text — no line on first load.
- **(a) Sample, dashboard after unlock — UNVERIFIED.** Dashboard is
  `[hidden]` before unlock; `renderDashboard` only runs via
  `setUnlocked()`. No unlock click was captured, so whether the sample
  history block shows zero dots / empty state (and no line) was not
  established. This is the same undetermined state as Hours 20–24.
- **(j) One-link rule — PASS (audit form).** Exactly one visible
  website-link input (label "Your website link", placeholder
  "yoursite.com", button "Check my website — free"); aria snapshot lists
  exactly one textbox; no keyword/description/location/email/signup field
  in the audit form. Nuance (pre-existing, not this change): page-wide
  there are other inputs in secondary contexts — a hidden fallback
  textarea, the hidden Reviews form (name, second website-link input,
  star radios, words textarea), 7-day-plan checkboxes, dashboard inputs
  rendered only after unlock. None is an audit input.
- **(k) Sample otherwise intact — PASS.** "How your score is worked out:
  53 + 14 + 18 + 15 = 100". Fix 1 wins back about **+6 points**, Fix 2
  about **+8 points**; "Your 2 free fixes are free forever — no account,
  no card, and they never expire." $49 wording verbatim: "Get the full
  report — $49", "$49 once. No subscription, no trial, no card stored, no
  auto-renewal — your free audit stays yours whether you buy or not.",
  "No signup. No email. No password. No payment now — this demo just
  unlocks your report.", "Test price. Demo only — no payment is taken."
  Five locked fixes (3–7) render below.
- **(f) 390px mobile — PASS.** viewport 390, scroll_width 390,
  **overflow_px 0, verdict pass**, no horizontal scrollers, no
  clipped/unreachable controls. No JS console errors.
- **(i) No email/account/signup wording near the line — PASS (source).**
  The line string occurs once in source (the helper return); no
  email/reminder/account wording anywhere near it.

## 2. Code execution — shipped functions run verbatim in node (22/22 PASS)

The exact shipped functions (`HISTORY_KEY`, `historyKeyFor`,
`loadHistory`, `saveHistory`, `failingKeys`, `recordHistoryPoint`,
`fmtHistDate`, `fmtNextCheckDate`, `nextCheckLineFor`, `SAMPLE_URL`)
were extracted verbatim from the mirror and executed in node with a
localStorage stub (`/tmp/h26-funcs.js`, `/tmp/h26-test.js` — scratch,
not deliverables). All 22 assertions PASS:

- **(b)** Real site, check 2026-12-16 → exact line: "Check again on
  Wednesday 23 December — that's when your 7-day plan finishes. Come
  back then and watch the line move." Weekday verified independently
  with `date -d` (16 Dec 2026 = Wednesday; 23 Dec 2026 = Wednesday).
- **(c)** Earlier check 2026-12-09 → "Wednesday 16 December" (date
  moves with the newest point).
- **(e)** Site A (9 Dec) → 16 December; site B (16 Dec) → 23 December;
  per-site keys, never crossed.
- **(d)** Storage blocked (localStorage throws) → `""`, no throw.
- **(l) Malformed-date guard — PASS (8 cases).** `d` of "not-a-date",
  "2026-13-45", "2026-02-30", "2026-12-16x", "2026-1-6", null,
  undefined, 123 → all return `""`, no throw, no garbled text. The
  caller validates `YYYY-MM-DD` by regex AND round-trips the date
  through UTC (rejects 30 Feb, month 13).
- **(m)** Same-day identical re-check skipped (1 point, date unchanged);
  same-day different-score re-check appends a point with the same `d`
  (date still unchanged). Both honest behaviours confirmed.
- **(n)** Pasted-code audit (fallback key `"sample"`) is NOT gated out:
  `nextCheckLineFor("")` returns the line. The sample gate compares
  against `historyKeyFor(SAMPLE_URL)` =
  `sunrisebakery.example/birthday-cakes`, a different key.
- **(o)** Second audit in the same load replaces the line (B shows its
  own date; A still shows its own).
- **(j) Rollover — PASS.** 2026-12-30 → "Wednesday 6 January";
  2026-12-28 → "Monday 4 January"; 2026-02-28 → "Saturday 7 March".
  All weekdays independently verified with `date -d`.
- Empty history → `""`. Sample URL → `""` (gate).

This is execution of the shipped code, not a live render: it proves the
logic, not that the dashboard paints it. Live targets (b)–(e), (l)–(o)
remain UNVERIFIED as rendered output.

## 3. Code review — placement and gates match the spec

- `fmtNextCheckDate` (mirror 3113): UTC arithmetic, weekday + day + full
  month, no year — as spec §2.4. `nextCheckLineFor` (3120): sample gate
  by URL-key comparison; `loadHistory() === null` → `""`; empty list →
  `""`; malformed `d` → `""`; exact §3 copy.
- Dashboard (3201–3204): line appended as LAST element after the
  "Saved on this device only" note, before `</div>`, in the non-empty
  branch only; both empty-state branches (storage-blocked, no-checks)
  untouched.
- Reports (3820, 3822, 3846): `ncLine = isSample ? "" :
  nextCheckLineFor(url)`; full report spliced at index 4 (directly under
  the score line, before "Intent:"); free report spliced at index 6
  (directly under the score line, before the blank line). One shared
  helper for both surfaces, as spec §4 requires.
- **(h) Build 1 history/guard unchanged (source).** Return order is
  head + chart + dated list + guard + saved note + next-check line;
  guard logic and `recordHistoryPoint` untouched. Builds 2 and 3 blocks
  untouched by this edit (no `ncLine` reference outside the history
  block and the two report builders; the line string occurs exactly once
  in source). Live rendering of (h) after unlock is UNVERIFIED with the
  rest of the dashboard.
- **(g) Downloaded reports — UNVERIFIED live.** Splice positions and
  the shared helper are correct in source, and the report strings are
  built inside `analyze()` after the point is recorded, so the
  just-saved point is the last point. But no report file was downloaded
  or read in this check — the two surfaces agreeing in a real download
  was not observed.

## 4. UNVERIFIED (live) — the full list

(a-dashboard) sample history block after unlock; (b) first real audit
line rendered; (c) later-date re-check moves the rendered date;
(d) private-browsing render; (e) second site's rendered date;
(g) both downloaded reports contain the line and date;
(h-dashboard) Build 1 history/guard rendered with the line in place;
(k-stability) line's date unchanged on a next-day reload (logic says
yes — computed from the stored point, never from today — but no
next-day reload was observed); (l)–(o) as rendered output. All of these
need one live click-through: tap "Get the full report — $49", screenshot
the dashboard, run a real audit, download both reports.

## 5. Caveats and drift notes

- Mirror is **4,294 lines** at check time, not 4,269 as the Builder
  reported — 25 lines of drift (or a miscount). The helpers + call sites
  account for ~25 lines, so this is most likely a counting difference,
  not a missing edit; the code found in the mirror is complete and
  matches the Builder's description exactly. Not a defect.
- Inspection capture showed 2 Google Fonts fetch failures
  (ERR_SOCKS_CONNECTION_FAILED); fallback fonts render. Capture-environment
  artifact, not a page defect.
- The inspection harness cannot click: this is the same limitation that
  left the dashboard undetermined in Hours 20–24. If the harness still
  cannot click, Ayoub tapping the demo unlock in the preview card
  himself is the only route to the missing evidence.
- No message to Ayoub this hour (block update due after Hour 28).
- No public re-share (Ayoub's 2026-12-16 17:44 decision stands).
