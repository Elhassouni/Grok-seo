# Checker 6 — Free-Tool Edit 6 (robots.txt tester), live v65 — VERDICT: FAIL

Independent checker. I built/edited nothing. All evidence is from the live build only.

## Grounding

- Live mirror `~/workspace/ts-spaces/seo-quick-check/index.html` sha256
  `3f7ea21b86dc3db28fd1d3125ec4a0bdd32affdc66923a6d81e889c7129b119c`
  — identical to `~/workspace/space-versions/seo-quick-check/v65/tree/index.html`.
  So the build checked IS live v65.
- No file under `hidden_files/free-tool-edit-6-check/` was used as evidence.
- Method: headless Chromium (puppeteer-core, `/opt/meta-chromium/chrome`), desktop
  1280px + mobile 390px, against the live mirror. Synthetic live audits were driven
  end-to-end through the form with the network intercepted (the sandbox blocks all
  external requests, and intercepted responses carried `Access-Control-Allow-Origin: *`;
  my first driver run failed on CORS and produced only sample fallbacks — those
  screenshots were overwritten by the corrected re-run; nothing in this report rests
  on the failed run).
- **A real live-site audit is UNDETERMINED**: no real website could be reached from
  this sandbox (direct fetch and the Microlink reader both blocked). Every live-audit
  verdict below is from the intercepted fixtures, compared against hand-computed
  expectations from RFC 9309 longest-match / Allow-wins-ties rules.

## Defects (smallest first)

### Defect 1 — Star-group draft over-allows: it always says `Allow: /`, never the deciding pattern
- **Fixture** (`narrowStarDollar`): `User-agent: *` + `Disallow: /admin/` + `Disallow: /$`
  (homepage blocked only by `/$`; `/admin/` is a separate, deliberate block).
- **Expected**: a draft that unblocks only the homepage, e.g. a named group with
  `Allow: /$`, keeping `/admin/` blocked — exactly what the *named*-group draft does
  on the parallel fixture (see Non-defect 3).
- **Observed** (`#robotsFixStar`, verbatim):
  ```
  User-agent: Googlebot
  User-agent: GPTBot
  User-agent: ClaudeBot
  User-agent: PerplexityBot
  Allow: /
  ```
  A named group replaces the `*` group for those four crawlers, so following this
  draft lets all four read `/admin/` too — a path the owner deliberately blocked.
  The draft's own prose ("the `*` rules stay as they are for everyone else") is
  true for *other* crawlers but false for these four: for them the `*` rules no
  longer apply at all.
- **Code cause**: `robotsTesterHtml` builds the star draft as a fixed `Allow: /`
  (`starLines`), ignoring `parsed.tester[token].deciding.pattern` entirely; the
  named-group draft, by contrast, flips only the deciding line.
- **Fix direction**: build the star draft from the deciding pattern
  (`Allow: <$deciding-pattern>`), or warn that it also opens every other path the
  `*` group blocks for those crawlers.

### Defect 2 — Shared-group draft silently unblocks crawlers the owner never asked about
- **Fixture** (`shared`, Guardian-style): one group —
  `User-agent: GPTBot / ClaudeBot / CCBot / AhrefsBot` + `Disallow: /`,
  plus `Sitemap: https://fixture.test/sitemap.xml`.
- **Observed** (`#robotsFixG0`, verbatim):
  ```
  User-agent: GPTBot
  User-agent: ClaudeBot
  User-agent: CCBot
  User-agent: AhrefsBot
  Allow: /
  ```
  Prose: "ChatGPT's training crawler and Claude's training crawler are blocked.
  Replace that group in your file with these lines — the blocking line becomes an
  allow line, and the rest of the group stays as it is."
- **Why it is a defect**: the draft returns the *whole* group with the deciding
  line flipped, so following it unblocks **all four** agents — including CCBot and
  AhrefsBot, which the tester never mentions and the owner may have blocked on
  purpose. Nothing in the prose warns that CCBot/AhrefsBot will also be let in;
  the plain-words rule list does name them ("This line blocks … CCBot and
  AhrefsBot from your whole site"), but the draft itself gives no such warning.
  This is the same defect class the Hour 23 "Fix this first" card deliberately
  avoided: that card quotes only the single agent's own line
  (`User-agent: <token>` + `Disallow: <pattern>`) precisely so deleting it unblocks
  only that crawler. The tester undoes that safeguard.
- **Fix direction**: draft a per-crawler fix (e.g. split the blocked crawler(s)
  into their own group with `Allow: /`, leaving the shared group intact), or add
  an explicit warning naming the other agents in the group that will also be unblocked.

### Defect 3 — Tester contradicts the AI row / badge / "Fix this first" card on a search-crawler-only block
- **Fixture** (`namedOAI`): `User-agent: OAI-SearchBot` + `Disallow: /` (ChatGPT
  search blocked; no tester crawler blocked).
- **Observed on the same page, same file**:
  - Tester: "This line blocks ChatGPT search from your whole site. `Disallow: /`" …
    "All four can read your homepage — **nothing to fix here**."
  - AI check row: ✕ "… OAI-SearchBot for ChatGPT search can't read this page…"
  - Badge (visible): "AI search blocked — ChatGPT search can't read this page yet."
  - "Fix this first" card: "Right now ChatGPT search can't read this page… These
    are the exact lines doing it: `User-agent: OAI-SearchBot / Disallow: /` …
    Delete those lines … then re-check."
- **Why it is a defect**: the tester is *technically* scoped to its four crawlers
  (OAI-SearchBot is not one of them), but its verdict is presented unqualified —
  "nothing to fix here" — immediately next to a badge and a fix card saying the
  opposite about the same file, and the tester itself quotes the blocking rule
  for ChatGPT search in the line above. A visitor who trusts the tester will
  leave ChatGPT search blocked while the tool simultaneously tells them to fix it.
- **Fix direction**: when the AI row is blocked for a search crawler the tester
  does not cover, the tester must not say "nothing to fix here" — e.g. add
  "ChatGPT search is blocked too — see 'Fix this first' above" (or extend the
  tester to cover the search crawlers as well).

## What passed (per check)

- **A. Sample intact** — 60/100, Grade C, "53 + 14 + 18 + 15 = 100", free fixes
  +6 and +8 ("Together, your 2 free fixes are worth about +14 points … from 60 to
  about 74"), "3 to fix · 10 to improve · 12 already good". 1280px and 390px.
- **B. Free dashboard / regressions** — dashboard visible with no $49 click;
  all 7 fixes shown; drafter intact (6 `.suggest-item`s in `#suggestList`);
  tiers intact (4 tiers, 3/7/3/12 rows, matching the sample counts); `$49` appears
  exactly 3 times, all inside `#orderCard`, rendered total 3; order-card wording
  unchanged ("Get the full report — $49 Fix-It Report (test price) … $49 once.
  No subscription, no trial, no card stored, no auto-renewal…"); document order
  `fixList → dashboard → checksFold → suggestList → orderCard` (card last).
  Fix 1 "+6", Fix 2 "+8" confirmed by probe.
- **C. One-link rule** — exactly 1 input in `#auditForm` (`siteUrl`); no
  email/account/signup wording anywhere on the page (body scan false) in sample
  and live fixtures.
- **D. Overflow / errors** — 0px horizontal overflow in **all 20 runs**
  (1280px and 390px, sample + every fixture). Zero page errors everywhere. Only
  failed request is the pre-existing sandbox Google Fonts fetch
  (`ERR_TUNNEL_CONNECTION_FAILED`), ignored per brief.
- **E. Tester states** — sample: honest "not checked here" state, no verdict.
  No-file (404): starter file `User-agent: * / Allow: /` with all four "allowed in".
  Unreadable (500): "We couldn't read your robots.txt file just now, so this
  tester can't run — check the file yourself, or run the audit again in a minute"
  — no verdict. (The AI row in the unreadable case renders as a "Not checked this
  time" `.not-measured` block, not a `.check` row — my first extraction missed it
  for that reason; code lines 4577/4610–4612 confirm the rendering path.)
- **F. Synthetic fixtures** (hand-computed expectations; all matched unless listed
  as a defect above):
  - `namedGPT` (`GPTBot Disallow: /`): GPTBot blocked, other three allowed; draft
    exact: `User-agent: GPTBot / Allow: /`. ✓
  - `starBlock` (`* Disallow: /`): all four blocked; star draft exact (four named
    agents + `Allow: /`) — correct here because the deciding pattern is `/`. ✓
  - `narrowStar` (`* Disallow: /admin/` only): all four allowed on the homepage,
    no draft — correct, `/admin/` does not match `/`. (The task's literal narrow
    fixture does **not** produce a draft; the over-allow only appears once a
    homepage-matching rule is also present — Defect 1.)
  - `subpage` (audit `/pricing`, `* Disallow: /pricing`): tester says all four
    allowed **for the homepage**, AI row fails for `/pricing`, badge + "Fix this
    first" quote `Disallow: /pricing`. **The task's premise here was wrong**:
    the tester calls `parseRobotsTxt(r.text || "", "/")` (line 4040) — hardcoded
    homepage — while the AI row uses the audited page path (line 3027). The
    "Tested against your homepage" label is accurate. NOT a defect.
  - `trainingOnly` (GPTBot + ClaudeBot `Disallow: /`): tester shows exactly those
    two blocked with two separate per-group drafts; AI row passes with the
    training note ("Blocking training crawlers is your choice — it doesn't hide
    you from search answers"). Reads consistently. ✓
  - `allowAll` (`* Allow: /`): all four allowed, no draft. ✓
  - `manyRules` (25 rules): first 20 listed, each in plain words with the raw
    `Allow:`/`Disallow:` line quoted, then "…and 5 more lines". ✓
  - `shared`: sitemap line shown ("Your file also points to a sitemap:
    https://fixture.test/sitemap.xml"). ✓ (Draft itself is Defect 2.)
  - `namedNarrowDollar` (GPTBot `Disallow: /admin/` + `Disallow: /$`): draft
    flips **only** the deciding line — `User-agent: GPTBot / Disallow: /admin/ /
    Allow: /$` — keeping `/admin/` blocked. Correct, and the contrast that
    proves Defect 1 is fixable the same way for the star draft.
- **G. History chart** — dates render as plain HTML under the chart
  (`.history-dates`); **zero** `<text>` elements inside `.history-chart` in every
  run. Single-point (sample): one dot, one centred span "17 Dec 2026",
  `.single`. Seeded two-point + audit: 3 dots, 1 line, `.history-dates` spans
  first "10 Dec 2026" / last "17 Dec 2026" (middle point 16 Dec 2026 in the list
  only, by design — only first+last are labelled under the chart), 0px overflow
  at 1280px and 390px. Dots/line render correctly. (Caveat: dots accumulated
  across my fixture runs because all runs shared one browser profile/localStorage
  — a driver artefact, not a product issue. My "single-point attempt" seed ended
  at 2 points because the seeded point's fail-list `[]` did not match the real
  audit's, so dedupe did not apply; single-point is proven by the sample run
  instead.)
- **H. Tester vs AI row / Fix-first agreement** — agrees on `starBlock`,
  `trainingOnly`, `allowAll`, `subpage`, `namedGPT`, `narrowStar`. Disagrees on
  `namedOAI` (Defect 3). The shared-group case is not a disagreement between the
  components — it is the tester draft itself going further than the Fix-first
  card's single-agent approach (Defect 2).
- **I. Copy buttons** — clicked the first tester Copy button in `namedGPT`,
  `starBlock`, `shared`, `trainingOnly`, `narrowStarDollar`, `namedNarrowDollar`
  and the no-file starter: every one flipped "Copy" → "Copied" immediately and
  stayed "Copied" after 300ms. Fixtures with no draft/starter have no tester
  Copy button (`namedOAI`, `allowAll`, `narrowStar`, `subpage`, `unreadable`,
  sample) — correct, nothing to copy.
- **Edit 6 scope items** — tester card sits inside the dashboard AI block
  (`.ai-block`), after the AI door (`ai-door` child precedes the
  `suggest-item robots-tester` child), NOT in `#checksFold`; heading
  "Robots.txt tester"; four crawlers labelled exactly "Google search"
  (Googlebot), "ChatGPT's training crawler" (GPTBot), "Claude's training
  crawler" (ClaudeBot), "Perplexity search" (PerplexityBot). `parseRobotsTxt`
  returns `tester`/`groups`/`sitemaps`; `aiRobots` carries the fetched `text`;
  no second robots.txt fetch observed (one robots.txt request per audit in the
  interception log; the tester reuses the fetched text).
- **Standing rules** — warm human look unchanged (no dark/futuristic redesign);
  sample is Sunrise Bakery; no fake reviews/numbers added; no invented volumes
  or scores (all tester lines quote the fetched file); one website-link input only.

## Evidence

All under `~/workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-6-checker/`:

- `report.md` — this file.
- `driver.js` — the driver (sample + 13 fixtures + history runs, 1280px/390px).
- `probe.js` — follow-up probe (tiers, fix points, $49 card text/position,
  AI-block child order, unreadable re-check).
- `observations.json` — full extracted observations for all 20 runs.
- `summary.txt` — readable per-run summary (tester text, draft code blocks,
  copy results, AI row, badge, Fix-first text, history, errors).
- Screenshots (full-page, one per run): `shot-v65-1280-sample.png`,
  `shot-v65-390-sample.png`, `shot-v65-1280-namedOAI.png`,
  `shot-v65-1280-namedGPT.png`, `shot-v65-1280-starBlock.png`,
  `shot-v65-1280-shared.png`, `shot-v65-390-shared390.png`,
  `shot-v65-1280-narrowStar.png`, `shot-v65-1280-narrowStarDollar.png`,
  `shot-v65-1280-namedNarrowDollar.png`, `shot-v65-1280-subpage.png`,
  `shot-v65-1280-trainingOnly.png`, `shot-v65-1280-allowAll.png`,
  `shot-v65-1280-noFile.png`, `shot-v65-1280-unreadable.png`,
  `shot-v65-1280-manyRules.png`, `shot-v65-390-starBlock390.png`,
  `shot-v65-1280-history2pt.png`, `shot-v65-390-history2pt390.png`,
  `shot-v65-1280-history1pt.png`.

## Bottom line for the Coordinator

FAIL — three defects, all in the copy-paste drafts / verdict wording, all
reproducible from the fixtures above. The tester itself (placement, states,
rule list, sitemap line, verdicts, copy buttons, history-chart fix) is correct;
what is wrong is what the tool tells the owner to paste: the star draft opens
more than the deciding block, the shared-group draft silently unblocks
bystander crawlers, and the "nothing to fix here" verdict contradicts the
tool's own AI-blocked badge on a search-crawler-only block. None of the three
needs a redesign — each is a small, localised fix in `robotsTesterHtml`.
