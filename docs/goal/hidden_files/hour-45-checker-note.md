# Hour 45 — Checker note (SPEC-ONLY, no build landed)

**Hour:** 45 (first hour of the Hours 45–48 block). **Date:** Thursday 2026-12-17.
**Verdict: PASS.** The Hour 45 build spec is correctly grounded against the live build. No defect found. No artifact edit made.
**Inspection:** `b3c50fc4-b5ee-48be-8b34-72541ac0658b` (repair_authorized: false) — my own independent inspection; I did NOT read or copy the Builder's inspection id or verdict.
**Live build inspected:** built **2026-12-17T15:54:30Z**, content SHA-256 `d0d77c70dd9f20c55337b1673a1924e261bbbf81d7ccba069605c3828f2861ef`, build id `0f618b6a-b23d-484d-91ee-7f41610f132d`. **This is a NEWER build than the spec's grounding** (spec: 2026-12-17T14:21:48Z, SHA `11ddb92b…aff0f`) — the Roadmap-removal build landed between the spec and this check (mirror 5,819 → 5,433 lines). The spec's code grounding still holds on the new build; line numbers shifted as the spec warned. No v-number exists in the build evidence (no v76/v78/v79 label in either manifest or inspected source).

## 1. Spec grounding — CONFIRMED, including the Builder's correction of the Researcher

- `nextCheckLineFor(url)` exists (current mirror line 3790; spec cited 4176 on the pre-removal mirror — shift expected) and reads verbatim as the spec quotes it, including the sample guard (`if(historyKeyFor(url)===historyKeyFor(SAMPLE_URL))return "";`), the null/empty/malformed-date guards, and the return line:
  `"Check again on "+fmtNextCheckDate(last.d)+" — that's when your 7-day plan finishes. Come back then and watch the line move."`
- `fmtNextCheckDate` adds exactly 7 days (Date.UTC(y, m-1, d+7)) and formats weekday + day + month, so a 17 Dec 2026 entry yields "Thursday 24 December" — the Builder's claim is confirmed.
- **The Researcher's "NO dated return line anywhere" is refuted.** The dated line already exists for real (non-sample) URLs; the Researcher looked at the sample, where it is deliberately suppressed. Checker F already saw it live on a real Guardian audit. The spec's rework basis (not an addition) is correct.
- The proposed rework is correctly described: `fmtHistDate` renders `YYYY-MM-DD` as "D Mon YYYY" ("17 Jan 2027" from 2027-01-17), so `fmtHistDate(addOneMonth(last.d))` produces exactly the Researcher's wording with the year and no weekday: `Check again on 17 Jan 2027 — come back then and re-check to see your new score.` The `addOneMonth` helper as specced (calendar month, clamped — 31 Jan → 28 Feb, 31 Dec → 31 Jan) is the correct form for that call.

## 2. Placement — CONFIRMED

- Inside `historyBlockHtml`, the render is the Saved note followed by `(ncLine?'<p class="history-saved">'+ncLine+'</p>':"")` (current mirror lines 3882–3883; spec cited 4266–4269 pre-removal). The dated line is a second `<p class="history-saved">` directly after the "Saved on this device only" note, before the next dashboard block. The empty-history branch returns early with the Saved note only and no line — "no history → nothing" is already the behaviour. Multiple points → `list[list.length-1]` drives it (latest date).

## 3. Independence — CONFIRMED (0 hits, verified independently)

- My own grep of the current mirror: 0 hits each for "START HERE: Do fix 1 first", "Your report is downloading", "Do this first: start with fix 1 below", "17 Jan 2027", and "addOneMonth". The inspection independently confirms none of those strings in the inspected source sections or the full rendered document text (119,973 chars). None of Hours 41/42/43/44 has landed — the absence is EXPECTED (spec-only hour), not a defect.
- Hour 44's START HERE line is a different string at a different position (before `fixes.forEach`, mirror ~5134 in the old numbering) with no shared code with `nextCheckLineFor` — confirmed independent.
- **Builder's shared-function caveat CONFIRMED:** both report files call the shared `nextCheckLineFor` — mirror line 4735 `var ncLine=isSample?"":nextCheckLineFor(url);` spliced into the $49 file, and the inspection confirms the same splice in the free file. So the $49/free files' dated line changes in step with this rework. The Checker at apply time must verify both lines together if Hour 44 lands first.

## 4. Sample guard — CONFIRMED, and the spec is still verifiable

- The rendered sample dashboard shows the 17 Dec 2026 history entry ("17 Dec 2026 — 60 out of 100") and the Saved note, with NO "Check again on…" line after it. The sample guard works as the Builder described.
- Consequence accepted (spec §7 item 1): the reworked line itself cannot be verified on the sample — verification at apply time needs a real URL with stored history (live audit, or a seeded `sqc-history-v1` entry for a non-sample URL, disclosed like Checker F's Guardian seeding). The function, guards, render path and date arithmetic are all verified from code; only the end-to-end rendered real-URL line is unobserved. That is an evidence gap, not a spec defect.

## 5. Standard checks — all PASS (no-change confirmation, nothing edited this hour)

- Sample intact: Sunrise Bakery, 60/100, Grade C, 26 checks (4 to fix / 10 to improve / 12 already good = 26).
- Exactly one visible `#siteUrl` input (single `<input id="siteUrl" type="url">` in the hero form).
- $49 card wording/position as established: heading and button "Get the full report — $49", inside the results section after "Check another website" and before "How it works"; copy includes "$49 once. No subscription, no trial, no card stored, no auto-renewal" and "Test price. Demo only — no payment is taken."
- 390px mobile: 0px overflow (viewport 390, scroll width 390). No console errors (only sandbox-blocked Google Fonts fetches, not application JS errors).

## Evidence gaps and observations (honest, not defects)

1. **Rendered real-URL dated line not captured** — see §4. Needs a live audit or seeded history at apply time.
2. **Absence is section-read + rendered-text based, not a byte-level grep of the whole bundle** — no shell/grep in the inspection session; my mirror grep covered the current mirror file. Apply-hour Builder to grep.
3. **No $49 download has ever been captured** — the file builders' dated line stays source-level only.
4. **Public link state unverified** (board: still v73, not re-shared).
5. **Pre-existing observation, not this spec's defect:** the static HTML fallback text for `#honestyLine` says "27 checks" while `analyze()` overwrites it at render time with 26 (Hour 44's checker noted the same). The rendered count is correct (26).
6. **Build moved during this hour:** spec grounded on 14:21:48Z / SHA `11ddb92b…`; this check ran against 15:54:30Z / SHA `d0d77c70…` (Roadmap removal). All spec anchors re-grounded cleanly on the new build; the apply-hour Builder must re-ground again against the then-live build, per the spec's own instruction — anchor on code text, not line numbers.
7. No v-number exists in the build evidence. The board calls the pre-removal build v76; MEMORY.md records v78 in preview. This check cites timestamp + SHA only.
