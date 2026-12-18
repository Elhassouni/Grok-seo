# Hour 15 — AI visibility checks (2026-12-16 09:41–10:10)

Third hour of the Hours 13–16 block ("what makes a good audit"). Topic: what a
one-link tool can honestly check about AI visibility vs what it can't.
Full research: `hour-15-ai-visibility-research.md`.

## Findings (Researcher, all checked 2026-12-16)

1. A one-link audit can honestly check whether AI assistants are let in — the
   door check: which AI crawlers robots.txt lets in by name (GPTBot,
   OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot),
   whether /llms.txt exists, semantic HTML / parseable structure, and whether
   JSON-LD matches the visible text. That is SEOmator's five GEO checks in its
   free audit. A brand-new site usually has no robots.txt at all, so everything
   is allowed — the failure to catch is an accidental block.
2. llms.txt is a nice-to-have, never a score-maker — Google says so itself:
   "You don't need to create new machine readable files... as Google Search
   itself doesn't use them" and creating one "will neither harm nor help your
   site's visibility or rankings" (Search Central guide, llms.txt note added
   15 Jun 2026). Ahrefs (137,210 domains, May 2026): 28% publish llms.txt,
   but 97% of those files received zero requests all month. Lighthouse marks a
   missing file "Not Applicable" because providing it is optional.
3. About one in five popular sites blocks AI training crawlers — but almost
   nobody blocks AI search crawlers. Datacensus scan 14 Dec 2026 (top 10,000
   sites): 22.8% block at least one AI crawler; GPTBot 15.2%, ClaudeBot 14.0%.
   OAI-SearchBot only ~6.7% blocked; ~74% of GPTBot blockers leave AI search
   open. Traps for a brand-new owner are accidental: wildcard `Disallow: /`,
   or a firewall returning 403 to GPTBot despite robots.txt allowing it (15% of
   84 SEO agency sites, 11 Dec 2026 study).
4. JSON-LD has to agree with what visitors see — a one-link audit can honestly
   diff the two. Google's structured data guidelines: markup must describe
   visible content; a mismatch can make a page ineligible for rich results.
   The drift is mundane (edited headline, stale JSON-LD, second Organization
   block). SEOmator runs this as one of its five GEO checks.
5. "ChatGPT quotes you" cannot be a one-off check. SparkToro/Gumshoe ran 12
   prompts 2,961 times: under a 1 in 100 chance ChatGPT returns the same brand
   list twice. About 100 runs needed to pin visibility within ±10 points.
   First Page Digital (2,549 questions daily, Oct–Nov 2026): ChatGPT cited
   only about half of the previous day's sites for the same question. Honest
   tools report a rate over repeated runs, never a yes/no from one check.

## Competitor check

- **SEOmator** — free audit's five GEO checks are the honest set this hour is
  built on; AI/GEO readiness fails on 54.6% of audits ("2026's most-failed new
  category"). Separate free GEO audit tool, no signup. Note: it scores llms.txt
  as a check even though Google ignores the file.
- **Seobility** — AI-bot robots.txt checks and AI Visibility Tracking are paid
  only (Premium €59.90/month); free Basic plan has no AI prompts and no AI-bot
  check.
- **Sitechecker** — AI Visibility Tracker runs each prompt once a day per model
  and reports a rate over repeated runs (the honest pattern); Basic $99/month,
  14-day trial, no permanent free plan.
- Gap filled: none of the three tells a brand-new, zero-traffic owner in plain
  words what an AI-visibility check can and can't say. Our strip says it free,
  in plain words, on the page. Inspiration only, nothing copied.

## The one concrete change

Seventh strip, same warm hand-made style (cream #fff8ea, dashed sunrise-orange
border), directly under the "What this score can — and can't — tell you" strip.
Exact copy: heading "Can AI assistants find you yet? — check the door, not
the answer"; "This score can check whether AI assistants are allowed in: your
robots.txt, your page's headings and structure, and whether the hidden
description of your page matches what visitors actually see."; "It can't tell
you whether ChatGPT quotes you — the same question gets a different answer
almost every time, so one check would be a coin toss. That's a job for asking
again and again over weeks, not a one-off score."; "And skip the llms.txt file
for now: Google says it doesn't use it, and almost no AI assistant asks for
it. A brand-new site is better off with one clear page Google and AI can both
read." No points added or taken — the strip explains, it doesn't score.

## Coordinator decisions (logged on board, 10:06)

1. Strip only this hour — a real AI-visibility check row (robots.txt
   AI-crawler line, JSON-LD line) touches the check engine and needs its own
   hour; candidate for Hour 16. Same precedent as Hour 13.
2. Keep "skip the llms.txt file for now" as written — Google ignores the file,
   97% of published llms.txt files got zero requests, Lighthouse marks a
   missing file "Not Applicable". "For now" already softens it.

## Build + check

- Builder: seventh strip in place, exact copy, build
  e203135c-ef37-4075-8aa8-673e67e2ab37. No score, breakdown, sample audit or
  other strip touched; no AI-visibility check row added.
- Checker: PASS, inspection 76c3e696-9d8e-41f4-b26c-b081a40476f1 (latest render
  2026-12-16T09-45-17Z). Seventh strip verbatim in the right place, all seven
  strips in order, sample audit intact (Sunrise Bakery, 60/100, Grade C,
  53/14/18/15 unchanged), one-link rule holds, 390px mobile 0px overflow, no
  console errors.
- Caveats: strip confirmed via rendered DOM text/aria snapshot, not a pixel
  screenshot — same caveat as Hours 8–14; a live-browser scrolled crop of all
  seven strips remains the suggested follow-up. No numeric char-diff vs the
  Hour 14 build was produced in this inspection — the "only difference"
  conclusion rests on rendered-text comparison. Public link NOT updated — it
  still serves the previously approved version; a new user-approved share is
  required.

## Next

- Hour 16 is the last hour of the Hours 13–16 block; the 4-hour block update
  to Ayoub is due after Hour 16. Candidate Hour 16 topic: a real AI-visibility
  check row in the audit (robots.txt AI-crawler access / JSON-LD match), per
  the Hour 15 Coordinator decision.
