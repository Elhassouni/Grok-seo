# Free-Tool Edit 1 — Independent Checker Report

**Verdict: PASS — live v60 verified.**

**Live version verified: v60** — `~/workspace/space-versions/seo-quick-check/v60/tree/index.html`,
sha256 `0a15431c363c1732bd137382be514ceddc47daa73eb63815735706f49e5dcd3e`.
Working mirror `~/workspace/ts-spaces/seo-quick-check/index.html` is byte-identical
(same sha256) — all checks below ran against the mirror via headless Chromium
(puppeteer-core, fresh profile), re-running the Builder's driver logic independently
plus extra unchanged-area and live-audit checks. Nothing was edited or re-shared.

## Source-level confirmation (all 8 Builder patch points present in v60)

| Expected change | v60 result |
|---|---|
| `unlockBanner` references | 0 (was present in v59) |
| Build 2 sentence "This AI checker is included in your $49 once…" | 0 occurrences |
| Build 3 line "Free in your dashboard, and included in your $49 once…" | 0 occurrences |
| `<div class="dashboard" id="dashboard" style="display:none">` | Gone; div is now `<div class="dashboard" id="dashboard">` |
| `$("dashboard").style.display="none"` in resetLockedState | 0 occurrences |
| `if(auditState.unlocked){renderDashboard()}` | 0 occurrences; unconditional `renderDashboard();` ×3 call sites |
| `$49` occurrences in source | 9 → 7 (the 2 removed are exactly the dashboard lines) |
| ai-limit paragraph | Intact, ends "…never a made-up number." — $49 sentence removed only |
| Remaining `keywords-note` | CSS rule (dead) + the unrelated "We don't know where you are…" line — not the deleted $49 line |
| Dead `.unlock-banner` CSS (3 rules) | Still present, no element — dead CSS only, same precedent as the merge; not a defect |

## Rendered checks (desktop 1280×900 + mobile 390px)

| Check | Desktop | Mobile 390px |
|---|---|---|
| (a) Dashboard visible, NO click | YES — display:block, 5,936px tall, 6,038 chars | YES — display:block, 8,710px tall |
| Build 1 "Your score over time" | YES — 1 history item: "17 Dec 2026 — 60 out of 100" | YES, same |
| Build 2 "Does AI name you?" | YES — 5 buyer questions + "Your answer log" ("No answers recorded yet…") | YES, same |
| Build 3 "Your first keywords" | YES — 5 phrases (daily bread / birthday cakes / celebration cakes / Sunrise Bakery / bakery Austin) | YES, same |
| (b) $49 inside dashboard | NONE — dashHas49 false, both sentences absent | NONE |
| (c) #unlockBanner element | GONE | GONE |
| $49 button click | NO page error; dashboard stays visible (display:block, same 5,936px height); order card hides (pre-existing unlock behaviour) | n/a (clicked on desktop) |
| (d) Sample intact | 60/100, Grade C, "How your score is worked out: 53 + 14 + 18 + 15 = 100", free fixes +6/+8, "60 → about 74" | Same |
| (e) 5 locked fixes still locked | YES — "5 more fixes in the full report", 5 teaser rows | YES |
| Google preview still blurred | YES — serp-locked | YES |
| Suggest box still hidden | YES — display:none | YES |
| $49 card wording/position | Verbatim, unchanged ("Get the full report — $49 … $49 once. No subscription… Test price. Demo only — no payment is taken.") | Same |
| (f) One-link rule | Exactly 1 input in #auditForm (#siteUrl) | Same |
| email/account/signup wording | Source counts identical v59 → v60: 59 / 54 / 7 — no new wording | Same |
| (g) Horizontal overflow | 0px (scrollW 1280 = clientW 1280) | 0px (390 = 390) |
| Console / page errors | 0 page errors; only Google Fonts fetch ERR_TUNNEL_CONNECTION_FAILED (pre-existing sandbox-blocked font fetch, same as prior checkers) | Same |

## (h) Live audit — UNDETERMINED (environmental, not an edit defect)

One live audit was attempted (theguardian.com, submitted via #btnAudit, polled 90s).
It never ran: **every** external request from this sandbox fails with
`net::ERR_TUNNEL_CONNECTION_FAILED` — theguardian.com, its robots.txt, and both
`api.microlink.io` calls. No 429 was seen, so **no Microlink quota was spent**
(25/day free tier untouched). The page stayed on the sample audit throughout.
This is a sandbox-network limitation (even Google Fonts fails the same way), not a
defect in Edit 1. The freed dashboard renders on the sample through the same
unconditional `renderDashboard()` call the live-audit flow now uses, so the live
path differs only in the fetched data, not the gating. A live-audit confirmation
still needs a run from an environment with external network access (or by Ayoub
tapping a real link in the preview).

## Pre-existing observations (not defects in this edit)

- Sticky nav bar overlaps content in element screenshots while scrolling (flagged by
  Checker 1b before; unchanged by this edit).
- Dashboard element screenshots are very tall (whole dashboard); a downscaled mobile
  top-half copy is in `work/m3-top-half-small.png`.
- After the $49 click, body `$49` count drops to 0 because the order card hides —
  pre-existing unlock behaviour; the dashboard itself never contained $49.

## Files

- [observations.json](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/observations.json) — full driver results (desktop, mobile, after-unlock-click, live audit)
- [c1-desktop-sample-top.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/c1-desktop-sample-top.png), [c2-desktop-sample-full.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/c2-desktop-sample-full.png), [c3-desktop-dashboard.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/c3-desktop-dashboard.png), [c4-desktop-after-unlock-click.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/c4-desktop-after-unlock-click.png)
- [m1-mobile390-sample-top.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/m1-mobile390-sample-top.png), [m2-mobile390-sample-full.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/m2-mobile390-sample-full.png), [m3-mobile390-dashboard.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/m3-mobile390-dashboard.png)
- [c5-live-audit-guardian.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/c5-live-audit-guardian.png), [c6-live-audit-dashboard.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-checker/c6-live-audit-dashboard.png) — live-audit attempt (still sample, network blocked)
- work/driver.js — independent checker driver; work/quick-check.js — breakdown/answer-log confirmation run; work/m3-top-half-small.png — downscaled mobile dashboard top
