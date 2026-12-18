# Build 1 Checker verification — FAIL (2026-12-16 ~17:45)

## Verdict
**Checker sign-off Build 1: FAIL — one root-cause defect; Build 1 is NOT done.**

## The defect (blocks the whole feature)
`recordHistoryPoint(url, score, checks)` is called at mirror line 2763, inside
`analyze()` — but `var HISTORY_KEY="sqc-history-v1"` is only *assigned* at mirror
line 2994, later in the same `analyze()` invocation. The `var` declaration hoists,
the assignment does not, so at the record call `HISTORY_KEY === undefined`.
Every audit therefore does `localStorage.getItem(undefined)` /
`localStorage.setItem(undefined, …)` — the history is stored under the literal
key `"undefined"`, while `historyBlockHtml()` reads `"sqc-history-v1"` and always
finds nothing.

Proven live in jsdom against the shipped v40/v41 mirror
(`~/workspace/ts-spaces/seo-quick-check/index.html`, 3,727 lines, synced 17:31),
with a logging `localStorage`:
- Load (sample auto-runs): `LS GET undefined -> null`, then
  `LS SET undefined {"sunrisebakery.example/birthday-cakes":[{"d":"2026-12-16","s":60,"f":[…13 failing keys…]}]}` — correct payload, wrong key.
- Then `LS GET sqc-history-v1 -> null`. Dashboard after demo unlock shows the
  empty state: "No checks saved yet for this site. Re-check after fixing and
  your first dot appears here." — 0 dots, no chart, no list, even after
  re-checking the sample twice.
- Consequence: no dot ever appears, the guard can never trigger (it needs ≥2
  points under the right key), and per-site separation is broken in practice
  (all sites share the single `"undefined"` key).

## The fix (one move, verified on a /tmp copy only — artifact untouched)
Move `var HISTORY_KEY="sqc-history-v1",HISTORY_MAX=24;` to just before
`function analyze(` (or move the `recordHistoryPoint` call to after the render
calls). On a /tmp patched copy of the mirror, the full checklist then passes
live in jsdom:
- Sample records under `sqc-history-v1`; dashboard shows 1 dot,
  "16 Dec 2026 — 60 out of 100", plus the "Saved on this device only" line.
- Re-check unchanged sample: still 1 dot (no duplicate). Ticking a fix:
  progress "1 of 7 fixed · 14%", still 1 dot. Reload (new page, same store):
  still 1 dot. Per-site: a seeded second key (`otherbakery.example/`, 70)
  coexists; the sample dashboard shows only its own 1 dot, no "70" anywhere.
- Guard cases (seeded yesterday point + today's sample re-check, all live):
  same score + newly failing → "Your score stayed the same — but something
  changed. What changed: Google not being told which version of the page is
  the main one is now failing…"; clean rise 52→60 → green "It worked — your
  score went up from 52 to 60 since 15 Dec 2026."; drop 66→60 + newly failing
  → names 2 in plain words; drop 66→60 with nothing new failing →
  "Nothing new is failing — the score moved for another reason." + "Good news:
  1 thing that failed before now passes."

## What passed on the shipped build (unchanged)
- Sample intact: Sunrise Bakery, 60/100, Grade C, 25 check rows, 2 free fixes
  (+6/+8, "60 to about 74"), 5 locked, breakdown 53 + 14 + 18 + 15 = 100,
  $49 wording verbatim ("$49 once. No subscription, no trial, no card stored,
  no auto-renewal"), order-card line updated to "re-check your score and watch
  it move over time".
- One link box only (`#siteUrl`); no keyword/description/location/signup fields
  (reviewName/reviewSite are the pre-existing honest review form).
- 9 Learn SEO lessons present; warm look intact (desktop + 390px screenshots
  viewed from the artifact audit harness's 17:31 fresh-load capture).
- History block copy correct when it renders: "Your score over time",
  "Each dot is a real check of this site…", "Saved on this device only — we
  don't keep your scores anywhere else. Clearing this browser's data clears
  the history." No server/account/email claim in the block.
- Ticking a fix adds no history point (tick path calls paintScore/
  renderDashboard only — no recordHistoryPoint call; code-confirmed).
- No fake reviews/testimonials/counts/photos; no copied competitor text
  (no SEOmator/Seobility/Sitechecker/SEOptimer strings in page text).
- Fresh-load layout from the harness's 17:31 audit bundle
  (`audits/2026-12-16T17-31-17Z-001965400/report.json`): 390px scroll width
  390, 0px overflow, no clipped nodes, no console errors (only the 2
  pre-existing sandbox-blocked Google Fonts fetch failures).

## Method caveat (why this is jsdom, not artifact.inspect)
`artifact.inspect` was NOT available in this session — loading the artifact
namespace returned only restore/share/unshare (same limitation recorded in
`build-1-2-3-specs.md`). I verified the shipped build's source instead: the
local mirror is the v40/v41 build source (synced 17:31, includes the guard
fix), driven live in jsdom (the same harness the Hour 22 Builder used) with a
logging localStorage, plus the harness's own 17:31 fresh-load capture for
layout/screenshots. A direct headless-Chrome run was not possible here
(Chrome refuses to start without the Hatch WebGL domain policy file+SHA, and
the manual launch could not reach the localhost server). The defect is
deterministic JS `var`-hoisting semantics — identical in a real browser, not
environment-dependent — but a browser-capable agent should still re-run the
unlock → re-check flow on the preview build after the fix lands, to
screenshot-confirm the dot and one guard case.

## What the Builder must do next
1. Apply the one-line move above (new artifact.edit) and re-verify.
2. Re-run this Checker pass on the fixed build; only a PASS closes Build 1.
3. Do NOT start Build 2 until Build 1 is signed off PASS.
