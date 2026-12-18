# Hour 4 Log — Free-first journey: 2 free issues, locked full report, personal dashboard

**Sprint:** Tue 2026-12-15 to Fri 2026-12-18 19:39 Africa/Casablanca
**Run time:** Tue 2026-12-15 21:52–22:01 Africa/Casablanca
**Topic:** Ayoub's new customer journey for SEO Quick Check
**Agents:** Designer coordinator (spec at hidden_files/design-free-locked-dashboard.md) + Builder (implemented)
**Artifact:** seo-quick-check, previous live version v10

## What Ayoub asked
Customer experiences the tool, gets ready for the order: free score + just a couple of issues, then after they subscribe / place an order they get the whole detail so they can fix all issues. Every customer gets their own dashboard for their website to fix issues. Days must be professional. The website/service must actually work and help customers, not just show a tool.

## What changed
1. **Free first:** one website link only, score /100 + grade + "Your live audit" badge (sample: Sunrise Bakery, 60/100, Grade C, unchanged). Only 2 free issues fully shown, plain English, red HIGH IMPACT tags, "Do this:" steps. No copy-paste boxes in the free view.
2. **Locked rest:** 5 more issues as teaser cards — readable title + "Why it matters" only, steps and copy-paste text blurred/hidden, footer "Locked — in the full report", header "5 more fixes waiting" + "2 of 7 shown free". Google preview, full check groups, copy-paste suggestions and copy/download report are locked/hidden until unlock.
3. **Order step:** card under the free fixes — "Get the full report — $49", "Fix-It Report (test price)", 4-item "You get" checklist (all 7 issues with copy-paste fixes; Google preview; 7-day plan; personal dashboard), "No signup. No email. No password. No payment now — this demo just unlocks your report.", "Test price. Demo only — no payment is taken." Green full-width button "Get the full report — $49". Click unlocks in place, no redirect, form, checkout, Stripe or payment. Confirmation: "You're in — your full report is unlocked."
4. **Personal dashboard (per-audit demo, no account):** "Your dashboard — [audited URL]", score row, full-width green progress bar "X of 7 fixed" + %, Fixed / Still to fix pills, "Next step for today" card (next unticked issue + first step + plan day + minutes), 7-row checklist with tick boxes and Day 1–7 labels that live-update bar/counts/next step (unticking reverses), expandable "Show the fix" with copy-paste fix, all-done message "All done — nice work. Re-check your site in a week to see your new score." + "Check another website". State is per-audit demo only.
5. **Professional 7-day plan:** "Your 7-day plan — one small task a day", one card per day with "What to do" steps, "Time: about X min" (10–30), "How to check it worked" (one concrete check). Day 1 = free issue 1, Day 2 = free issue 2, Days 3–7 = 5 locked fixes in impact order. Free view: Days 1–2 open, Days 3–7 title + time only, steps locked. Unlocked: all open, each with "Tick it off in your dashboard".
6. **Kept:** v10 score bands, area bars, honesty strip ("What this score means" + "We can only see this one page"), one-link-only hero. Removed "3 fixes" copy and jargon ("on-page", "crawl"/"recrawl", "indexation") from customer copy. No prices besides $49 test price, no owner playbook, no new check names.

## Free vs locked split
- Free: 2 of 7 issues, by impact order from the v10 check set. Sample free 2: "Thin content (133 words)" and "City not mentioned on the page" — NOT title/meta (design spec §2 examples were illustrative; "meta description missing" does not fire for the sample, which has a generic description).
- Locked: 5 issues — Description sounds generic, Google Business Profile, Title too long, Title only partly says the topic, Description too short. Plus Google preview, full plan Days 3–7, copy-paste fixes, downloadable report.

## Verification — incomplete at handoff
- Builder's own jsdom test of the real page: 67/67 checks passed on the sample + 17/17 on a second non-sample page (score 64, Grade C), including unlock flow, tick/untick live updates, all-done state, reset-to-hero, state reset on re-audit. JS syntax clean.
- **artifact.inspect could NOT run:** at 22:01 the artifact was busy — builder d93a9283-2f9a-4137-a12c-eee0ff36fd57 already updating slug seo-quick-check (edit, running). Do not retry inspect until that build finishes.
- **No fresh mobile screenshot yet** for this reason — no screenshot path to report. The parent must re-run artifact.inspect (mobile 390px, 0px overflow, no console errors, no clipped text, free result + dashboard) after the active build finishes.

## Implementation flag — must be confirmed by parent
- Builder reported artifact.edit was not available in its toolset (only restore/share/unshare on load), so it edited the artifact source directly at workspace/ts-spaces/seo-quick-check/index.html (1,515 lines, was 1,246). No version id was issued. The parent should confirm via artifact.status / artifact.inspect whether this registers as a new build/version, and if not, apply the same change via artifact.edit. Do NOT call artifact.share — public link still shows an older version; sharing needs Ayoub's explicit ask.

## Edge cases handled by Builder
- Audits with fewer than 7 failing checks pad the plan with the old generic plan days (no invented check names) and show dynamic counts; zero locked issues auto-unlocks.
- Cosmetic quirk: ticking a dashboard box re-renders the dashboard, closing any open "Show the fix" details.

## What still needs Ayoub's decision
- Whether the free 2 should stay as impact-order (thin content + city not mentioned) or be changed to title/meta instead (one-line ordering change).
- Whether to re-share the public link to publish this build (after inspection passes).
