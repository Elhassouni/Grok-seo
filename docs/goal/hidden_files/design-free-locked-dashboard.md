# SEO Quick Check — Design spec: free / locked / dashboard / 7-day plan
Date: 2026-12-15 · Tool: SEO Quick Check (artifact slug `seo-quick-check`, v10 → v11)
Model: free first check → $49 Fix-It Report (test price, already agreed) unlocks the rest in a demo flow. No signup, email, password, payment, login, or Stripe/checkout anywhere.

## 1. Hero / free-result layout (unchanged structure)

- Hero, mobile-first 390px, no overflow, no clutter:
  - Headline (keep): "Paste your link. Find out why Google isn't showing you."
  - Subline, one line: "Free. No signup. Takes about a minute."
  - One field only: label "Your website link", placeholder e.g. `yourwebsite.com`
  - One green full-width button: "Check my website — free"
- Free result, in this order, single column:
  1. Score card: big score /100 + letter grade + "Your live audit" badge with the audited URL (real-link audits only; sample shows Sunrise Bakery, 60/100, Grade C).
  2. One-line plain-English verdict, e.g. "Google can find your site, but a few simple things are holding it back."
  3. "Your 2 free fixes" — the 2 highest-impact issues, fully shown (see §2).
  4. Locked section (see §2) + order step (see §3).
  5. 7-day plan (see §5): Days 1–2 open, Days 3–7 locked.
  6. Small footer link: "Check another website" (resets to hero, keeps one-link flow).

## 2. The 2-free vs locked split

Issue inventory: 7 issues total per audit. Free = the top 2 by impact. Locked = the other 5.
Free issues (fully shown, exactly as today): issue title in plain English, one line "Why it matters", red "HIGH IMPACT" tag, and a "Do this:" step list. Example free issues for the sample: (1) page title too long / unclear, (2) meta description missing.
Locked issues — teaser cards, NOT full detail:
- Each locked card shows: lock icon, issue title in plain English (e.g. "Only one main heading", "No sitemap for Google", "Page is slow on phones"), one line "Why it matters", and a blurred/greyed strip where the "Do this:" steps would be.
- Blur rule: title + why-it-matters are readable; the fix steps and any copy-paste text are blurred/hidden, never readable. No copy-paste fixes, no Google preview, no full 7-day plan in the free view.
- Card footer: "Locked — in the full report".
- Locked area header above the 5 cards: "5 more fixes waiting" + count "2 of 7 shown free".

## 3. Order step — "Get the full report — $49 Fix-It Report (test price)"

- One clear order card directly under the free fixes, before the locked cards:
  - Heading: "Get the full report — $49"
  - Sub: "Fix-It Report (test price)"
  - "You get:" checklist (4 items, plain English):
    - All 7 issues with copy-paste fixes
    - Your Google preview — how your site looks in search
    - Your 7-day plan, one small task a day
    - Your personal dashboard to tick fixes off and track progress
  - Reassurance line: "No signup. No email. No password. No payment now — this demo just unlocks your report."
  - Button (green, full-width): "Get the full report — $49"
  - Small print under button: "Test price. Demo only — no payment is taken."
- On click (demo flow, no checkout): button records interest, then unlocks in place — locked cards unblur, Google preview appears, full 7-day plan opens, dashboard section appears, and a short confirmation line shows: "You're in — your full report is unlocked." No redirect, no login screen, no form.

## 4. Personal dashboard (per-audit, working demo — not a fake account)

- Appears after unlock, directly under the score card (or as a "Your dashboard" section reachable from the result). Labelled with the audited site: "Your dashboard — [audited URL / Sunrise Bakery]".
- Layout, single column, 390px:
  1. Score row: score /100 + grade, same as result.
  2. Progress bar (full-width, green fill): "3 of 7 fixed" + % — updates live as boxes are ticked.
  3. Counts row: "✓ Fixed: 3" · "Still to fix: 4" (two small pills).
  4. "Next step for today" card (highlighted, top of list): the next unticked issue, its "Do this:" first step, and its day from the 7-day plan (e.g. "Today: Day 3 — … · about 15 min").
  5. Fix checklist: all 7 issues as rows, each with a tick box, issue title, and day label (Day 1–7). Ticking a box marks it fixed, updates the progress bar and counts, and moves "Next step for today" to the next unticked issue. Unticking reverses it. State lives in the demo for that audit only (no account, no login).
  6. When all 7 are ticked: "All done — nice work. Re-check your site in a week to see your new score." + "Check another website" link.
- Copy-paste fixes live inside each checklist row (expandable "Show the fix" per row) once unlocked.

## 5. Professional 7-day plan

- Section heading: "Your 7-day plan — one small task a day".
- One card per day, Days 1–7, each with: Day number + task title, "What to do" (2–4 short steps), "Time: about X min" (10–30 min each), "How to check it worked" (one concrete check, e.g. "Search Google for your site name — your new title shows up").
- Mapping (fixed): Day 1 → free issue 1, Day 2 → free issue 2, Days 3–7 → the 5 locked fixes, one per day, in impact order.
- Free view: Day 1 and Day 2 cards fully open; Days 3–7 show title + time only, steps blurred/locked with "Locked — in the full report".
- Unlocked view: all 7 days fully open; each day card links to its dashboard checklist row ("Tick it off in your dashboard").

## 6. Button / copy wording (plain English, use as written)

- Hero button: "Check my website — free"
- Order button: "Get the full report — $49"
- Unlock confirmation: "You're in — your full report is unlocked."
- Locked card footer: "Locked — in the full report"
- Dashboard heading: "Your dashboard"
- Next-step label: "Next step for today"
- No jargon anywhere: no "on-page", "crawl", "indexation", "SERPs" in customer copy.

## 7. What must NOT change

- One-link only: the customer gives only their website link. No keyword, description, location, interest, business-type, or signup/email/password fields — ever.
- Sample stays Sunrise Bakery, 60/100, Grade C, until a real link is audited.
- Mobile-first 390px, no horizontal overflow, no clutter.
- No copied competitor text, numbers, testimonials, or pricing. No prices beyond the agreed $49 Fix-It Report test price. No Stripe/checkout, no payment collection, no owner playbook on the public page.
- Keep existing v10 elements in the free view: score, top fixes with red HIGH IMPACT tags, "Do this:" steps, area bars. Google preview and downloadable report move behind the unlock (preview locked, report = the unlocked full report).
