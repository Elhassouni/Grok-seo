# Free-Tool Edit 1 — Builder Report

**Status: PATCH READY AND VERIFIED ON A COPY — NOT YET APPLIED LIVE.**
**Live version: still v59** (sha256 `b27b1e30486fc96615084376cf97288a07da29c3ad6e3cacf4ee672da736c55d`).
No new live version number exists yet — see Blocker below.

## Blocker — artifact.edit is not available to this subagent

`artifact.edit` returns: "Unknown tool `artifact.edit`: no exact match exists in this
agent's advertised tool list. This is a non-retryable availability result."
The artifact namespace loadable in this session contains only
`artifact.restore`, `artifact.share`, `artifact.unshare` — no edit/inspect/list/status.
I did NOT hand-edit the live mirror or version files: that would corrupt the version
store (v59's recorded sha would stop matching) and the tree AGENTS.md says to build
only through the web-artifact tools. The parent agent (which has artifact.edit) needs
to run the single edit below; it is written to paste in as-is.

## Grounded mechanism (live v59, by id/function — never line numbers alone)

The dashboard gate is THREE places, not one. Removing only `display:none` would show
an EMPTY dashboard shell, because `renderDashboard()` is only ever called when unlocked:

1. HTML: `<div class="dashboard" id="dashboard" style="display:none">`
2. `resetLockedState()` (runs once at load, before `runSample(false)`):
   `$("dashboard").style.display="none";` — re-hides it on every load.
3. Audit render flow: `if(auditState.unlocked){renderDashboard()}` — the only
   renderDashboard call in the audit path; `renderDashboard()` fills `#dashBody`
   (Build 1 `historyBlockHtml`, Build 2 `aiBlockHtml`, Build 3 `keywordsBlockHtml`).
   Those three builders contain NO `unlocked` gating — they render full content
   whenever renderDashboard runs.
   Other renderDashboard call sites are inside `setUnlocked()` and inside the
   dashboard's own checkbox/AI-log handlers — untouched.

Banner refs (all of them): the `#unlockBanner` div, `$("unlockBanner").classList.add("show")`
in `setUnlocked`, `$("unlockBanner").classList.remove("show")` in `resetLockedState`.
No other references exist. Dead `.unlock-banner` CSS rules are left in place (same
precedent as the merge's allowed dead CSS).

## Exact patch (8 replacements, each occurring exactly once in v59)

Apply to slug `seo-quick-check` via one `artifact.edit` call with this request:

> Free the dashboard (Free-Tool Edit 1, live v59). ONE change only.
>
> 1. Make the dashboard (#dashboard) visible by default: remove the inline
>    style="display:none" gate on the dashboard div so Builds 1–3 (score over
>    time, AI checker, first keywords) render and are visible on every audit
>    result — sample and live — WITHOUT any click on the $49 button.
> 2. Delete the two $49 lines inside the dashboard: (a) in the Build 2 AI-checker
>    footer (the ai-limit paragraph), remove ONLY the sentence "This AI checker
>    is included in your $49 once — no extra charge, no subscription." — keep
>    the rest of that paragraph unchanged; (b) in Build 3, delete the whole
>    keywords-note line "Free in your dashboard, and included in your $49 once
>    — no extra charge, no subscription."
> 3. Delete the post-unlock banner element (#unlockBanner, "You're in — your
>    full report is unlocked.") AND remove or guard any JavaScript that
>    references it (the show/remove calls in setUnlocked/resetLockedState) so
>    no JS error occurs.
> 4. Do NOT change anything else: locked fixes stay locked, Google preview stays
>    blurred, suggest box stays hidden, the $49 card stays where it is with its
>    wording unchanged, the unlock flow (setUnlocked / auditState.unlocked) is
>    otherwise untouched. Do NOT touch the score, sample, fixes, plan, strips,
>    Learn section, Reviews, FAQ, or the one-link rule. Warm hand-made look
>    only; no new input, no email/account/signup wording anywhere.
>
> GROUNDING — the gate is three places, not one; all three must change or the
> dashboard shows empty: (a) the inline style="display:none" on the #dashboard
> div; (b) the `$("dashboard").style.display="none";` line inside
> resetLockedState() (runs once at load before the sample audit); (c) the audit
> flow line `if(auditState.unlocked){renderDashboard()}` — make it an
> unconditional `renderDashboard();`. The three dashboard block builders
> (historyBlockHtml, aiBlockHtml, keywordsBlockHtml) contain no unlocked gating.

Equivalent exact string replacements (verified against v59, each count == 1):
- `<div class="dashboard" id="dashboard" style="display:none">` →
  `<div class="dashboard" id="dashboard">`
- delete line `      <div class="unlock-banner" id="unlockBanner" role="status">You're in — your full report is unlocked.</div>`
- delete `    $("unlockBanner").classList.add("show");`
- delete `    $("unlockBanner").classList.remove("show");`
- delete `    $("dashboard").style.display="none";` (inside resetLockedState only)
- `  if(auditState.unlocked){renderDashboard()}` → `  renderDashboard();`
- delete ` This AI checker is included in your $49 once — no extra charge, no subscription.`
  (tail of the ai-limit paragraph; the rest of the paragraph is unchanged)
- delete line `      +'<p class="keywords-note">Free in your dashboard, and included in your $49 once — no extra charge, no subscription.</p></div>';` →
  `      +'</div>';`

## Verification — patched copy (work/index-patched.html, sha256 4ba2d35e21a8f30464045fa68d197e0c46cca3baadee0c28f8c8a4b169245f7d)

Driver: work/driver.js (puppeteer-core + /opt/meta-chromium/chrome, file://, fresh profile).
Full results: observations.json. Screenshots in this folder.

| Check | Desktop 1280×900 | Mobile 390px |
|---|---|---|
| Dashboard visible, NO click | YES — display:block, 5936px tall, 6038 chars | YES — display:block, 8710px tall |
| Build 1 "Your score over time" | YES — 1 history item "17 Dec 2026 — 60 out of 100" | YES, same |
| Build 2 "Does AI name you?" | YES — 5 buyer questions + answer log ("Your answer log") | YES, same |
| Build 3 "Your first keywords" | YES — 5 phrases (daily bread / birthday cakes / celebration cakes / Sunrise Bakery / bakery Austin) | YES, same |
| $49 lines in dashboard | GONE — dashHas49 false, both sentences absent | GONE |
| #unlockBanner | GONE (element absent) | GONE |
| $49 button click | NO JS error; dashboard stays visible; order card hides (existing unlock behaviour) | n/a (clicked on desktop) |
| Sample intact | 60/100, Grade C, 53+14+18+15=100, 2 free +6/+8, 60 → about 74 | Same |
| $49 card wording | Verbatim incl. "$49 once. No subscription…" + "Test price. Demo only — no payment is taken." | Same |
| One-link rule | Exactly 1 input in #auditForm (#siteUrl) | Same |
| Horizontal overflow | 0px (scrollW 1280 = clientW 1280) | 0px (390 = 390) |
| Console / page errors | 0 page errors; only 1 console entry: Google Fonts fetch ERR_TUNNEL_CONNECTION_FAILED (pre-existing sandbox-blocked font fetch, no proxy in this driver — same class of failure prior checkers recorded) | Same |
| email/account/signup wording | Counts identical to v59 (59/54/7 in source) — no new wording; remaining hits are pre-existing hero/$49-card copy | Same |

Diff v59 → patched copy: exactly 8 changed regions, all inside this edit's scope
($49 occurrences 9 → 7; the 2 removed are the dashboard lines; remaining 7 are the
$49 card ×3, 2 CSS comments, plan paywall note and free-report teaser — all Edit 3's
territory, untouched here).

## Pre-existing observations (not defects in this edit)

- Sticky nav bar overlaps content in element screenshots while scrolling (Checker 1b
  already flagged this as pre-existing sticky-bar behaviour).
- The dashboard element screenshots (d3, m3) are very tall (whole dashboard); m3 was
  downscaled for viewing — see work/m3-mobile390-dashboard-top-small.png.
- Live-audit rendering of the freed dashboard (real site, not sample) was NOT tested:
  no Microlink calls were spent; the Checker should run one live audit on the new
  version to confirm renderDashboard runs on the live path too (same code path as
  the sample, line 4303 area).

## Files

- [report.md](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-check/report.md) — this file
- [observations.json](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-check/observations.json) — full driver results
- [d1-desktop-sample-top.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-check/d1-desktop-sample-top.png), [d2-desktop-sample-full.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-check/d2-desktop-sample-full.png), [d3-desktop-dashboard.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-check/d3-desktop-dashboard.png), [d4-desktop-after-unlock-click.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-check/d4-desktop-after-unlock-click.png)
- [m1-mobile390-sample-top.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-check/m1-mobile390-sample-top.png), [m2-mobile390-sample-full.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-check/m2-mobile390-sample-full.png), [m3-mobile390-dashboard.png](sandbox://workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-1-check/m3-mobile390-dashboard.png)
- work/index-patched.html — the exact patched file (sha256 above); work/driver.js — reusable verification driver for the Checker on the real new version (point FILE at the live mirror).
