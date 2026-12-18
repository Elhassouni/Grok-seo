# Checker 6b — Free-Tool Edit 6 fixes (Defects 1–3), live v66 — VERDICT: PASS

Independent checker. I built/edited nothing. All evidence is from the live build only.
No file under `hidden_files/free-tool-edit-6-check/` (including Builder 6b's
`patched.html` and its observations) was used as evidence. Builder 6b's report
was read only to know what it claimed; every claim below was re-proved by my
own driver and my own RFC 9309 evaluator on live v66.

## Grounding

- Live mirror `~/workspace/ts-spaces/seo-quick-check/index.html` sha256
  `bfa50c3bcedce993867ba90206ea25a0924fb68589691d31f57992eb68002824`
  — identical to `~/workspace/space-versions/seo-quick-check/v66/tree/index.html`
  (5,202 lines, +62 vs v65). The build checked IS live v66.
- Method: headless Chromium (puppeteer-core, `/opt/meta-chromium/chrome`),
  desktop 1280px + mobile 390px, fresh browser context per run (isolated
  localStorage/history), against the live mirror. Synthetic live audits were
  driven end-to-end through the form with the network intercepted (the sandbox
  blocks all external requests; intercepted responses carried
  `Access-Control-Allow-Origin: *`).
- **A real live-site audit is UNDETERMINED**: no real website could be reached
  from this sandbox. Every live-audit verdict below is from the intercepted
  fixtures, compared against hand-computed expectations and my independent
  evaluator (longest match wins, named group replaces `*`, multiple named
  groups for one crawler merge, Allow wins ties, no matching rule = allowed).
  Evaluator sanity-tested on 4 hand cases before use (see `evaluator.js`).
- The live file contains all four edit markers (`aiSearchNames`,
  `robotsFixSplit`, `starDeciding`, carried `*` rules) — corroboration only;
  the verdict rests on the browser runs below.

## Defect 1 — Star draft (FIXED)

- Fixture `narrowStarDollar`: `User-agent: *` + `Disallow: /admin/` +
  `Disallow: /$`. Live draft (`#robotsFixStar`, verbatim):
  ```
  User-agent: Googlebot
  User-agent: GPTBot
  User-agent: ClaudeBot
  User-agent: PerplexityBot
  Disallow: /admin/
  Allow: /$
  ```
  It flips the deciding pattern (`Allow: /$`) AND carries the `*` group's
  other line (`Disallow: /admin/`) — not the bare `Allow: /$` that would
  fail. Prose now says the `*` group's other lines "are copied in here and
  still apply to them".
- My evaluator, draft applied at the top of the fixture: the ONLY changes
  across 8 tokens × 5 paths are the four crawlers on `/` (blocked → allowed).
  `/admin/` stays **blocked** for all four; CCBot, AhrefsBot, OAI-SearchBot,
  Bingbot unchanged on every path. **FIXED.**
- Extra probe `starMixedAllow` (`*` + `Disallow: /admin/` + `Allow: /public/`
  + `Disallow: /$`): draft carries `Allow: /public/` too; only the four on
  `/` change; `/admin/` stays blocked, `/public/x` stays allowed, bystanders
  unchanged.
- Unchanged as required: `starBlock` (`* Disallow: /`) still yields the old
  draft (four named agents + `Allow: /`, original prose), byte-identical
  wording; its evaluator changes are all four on all paths, as intended.

## Defect 2 — Shared-group draft (FIXED)

- Fixture `shared`: one group `GPTBot / ClaudeBot / CCBot / AhrefsBot` +
  `Disallow: /`, plus sitemap line. Live draft (`#robotsFixSplit0`, verbatim):
  ```
  User-agent: GPTBot
  User-agent: ClaudeBot
  Allow: /
  ```
  Prose names only those two ("they let just these crawlers in, and the
  shared group stays as it is for everyone else in it"). CCBot/AhrefsBot
  appear nowhere in the draft or its prose (they are named only in the
  plain-words rule list, which quotes the file).
- My evaluator, draft applied: the ONLY changes are GPTBot and ClaudeBot
  (blocked → allowed, all paths — deciding pattern is `/`). CCBot and
  AhrefsBot stay **blocked on every path**; Googlebot, PerplexityBot,
  OAI-SearchBot, Bingbot unchanged. **FIXED.**
- Narrow variant `sharedNarrow` (shared group + `Disallow: /admin/` +
  `Disallow: /$`): split draft is `Allow: /$`; only GPTBot/ClaudeBot on `/`
  change; `/admin/` stays blocked for them; CCBot/AhrefsBot stay blocked.
- Whole-group flip preserved where safe: `sharedBlockedOnly` (group of only
  GPTBot + ClaudeBot, both blocked) still gets the whole-group flip
  (`#robotsFixG0`, `Allow: /`), and only those two change.

## Defect 3 — Verdict cross-reference (FIXED)

- Fixture `namedOAI` (`OAI-SearchBot Disallow: /` only). Tester now says,
  verbatim: "All four can read your homepage — but ChatGPT search can't
  read this page yet. See the AI check above; the fix is there." The string
  "nothing to fix here" does NOT appear anywhere in the tester on this run.
  No tester draft for it (no `robotsFix*` code, no tester Copy button).
  Same page, same run: AI row ✕ "OAI-SearchBot for ChatGPT search can't
  read this page", badge visible "AI search blocked — ChatGPT search can't
  read this page yet.", "Fix this first" card present quoting
  `User-agent: OAI-SearchBot / Disallow: /`. All three agree. **FIXED.**
- Allow-all fixture still shows the plain "All four can read your homepage —
  nothing to fix here." (AI row passes, badge hidden, no Fix-first card).
  `narrowStar` likewise still shows the plain verdict.
- Subpage case (audit `/pricing`, `* Disallow: /pricing`): tester now shows
  the qualified verdict — "All four can read your homepage — but ChatGPT
  search, Claude search and Perplexity search can't read this page yet. See
  the AI check above; the fix is there." The wording does NOT claim the
  block is about the homepage; it points at the AI check above, which is
  about the audited page. Badge + Fix-first agree on `/pricing`.

## Regression — all still PASS (as Checker 6 found them)

- **A. Sample intact** — 60/100, Grade C, "53 + 14 + 18 + 15 = 100", free
  fixes +6 (Fix 1) and +8 (Fix 2), "Together, your 2 free fixes are worth
  about +14 points … from 60 to about 74", "3 to fix · 10 to improve ·
  12 already good". 1280px and 390px.
- **B. Free dashboard** — dashboard visible with no $49 click; all 7 fixes
  shown; drafter intact (6 `.suggest-item`s in `#suggestList`); tiers
  intact; `$49` exactly 3 times, all inside `#orderCard`, rendered total 3;
  document order `fixList → dashboard → checksFold → suggestList →
  orderCard` (card last, top 23899px after suggestList 22486px).
- **C. One-link rule** — exactly 1 input in `#auditForm` (`siteUrl`); no
  email/account/signup wording anywhere (body scan false) in sample and
  every fixture.
- **D. Overflow / errors** — 0px horizontal overflow in **all 23 runs**
  (1280px and 390px). Zero page errors everywhere. Only console messages
  are the pre-existing sandbox Google Fonts fetch failure
  (`ERR_TUNNEL_CONNECTION_FAILED`), plus the fixture's own 404/500
  responses on the no-file/unreadable runs (those are the intercepted
  robots.txt responses, not page errors).
- **E. Tester states** — sample: honest "not checked here" state, no
  verdict. No-file (404): starter file `User-agent: * / Allow: /` with all
  four "allowed in", Copy flips to "Copied". Unreadable (500): "We couldn't
  read your robots.txt file just now, so this tester can't run…" — no
  verdict; AI row renders as the "Not checked this time" `.not-measured`
  block. Tester sits inside the dashboard AI block (`.ai-block`), after the
  AI door (`ai-door` child precedes the `suggest-item robots-tester` child),
  NOT in `#checksFold`.
- **F. Fixtures unchanged from Checker 6** — `namedGPT` draft still
  `User-agent: GPTBot / Allow: /`; `namedNarrowDollar` still flips only the
  deciding line (`Disallow: /admin/ / Allow: /$`, only GPTBot on `/`
  changes); `trainingOnly` still two separate per-group drafts;
  `narrowStar` still all four allowed, no draft; `allowAll` still all
  allowed, no draft; `manyRules` still first 20 listed then "…and 5 more
  lines", each quoting its raw line. Sitemap line shown on `shared`
  ("Your file also points to a sitemap: https://fixture.test/sitemap.xml").
- **G. History chart** — dates are plain HTML under the chart
  (`.history-dates`); **zero** `<text>` elements inside `.history-chart` in
  every run. Single-point (sample): one dot, one centred span
  "17 Dec 2026", `.single`. Seeded two-point + audit: 3 dots, 1 line,
  `.history-dates` spans first "10 Dec 2026" / last "17 Dec 2026",
  0px overflow at 1280px and 390px.
- **H. Copy buttons** — first tester Copy button flipped "Copy" → "Copied"
  immediately and stayed "Copied" after 300ms in every draft fixture
  (`namedGPT`, `starBlock`, `shared`, `trainingOnly`, `narrowStarDollar`,
  `namedNarrowDollar`, `sharedNarrow`, `sharedBlockedOnly`,
  `starMixedAllow`) and the no-file starter. Fixtures with no draft have no
  tester Copy button (`namedOAI`, `allowAll`, `narrowStar`, `subpage`,
  `unreadable`, `manyRules`, sample) — correct.
- **I. Fetch count** — exactly 1 robots.txt request per audit in every
  fixture run (sample: 0); the tester reuses the fetched text.
- **Standing rules** — warm human look unchanged (see clips); sample is
  Sunrise Bakery; no fake reviews/numbers; no invented volumes or scores;
  one website-link input only.

## Defects

None. All three Checker 6 defects are fixed on live v66, and no regression
was found in 23 runs.

## Evidence

All under `~/workspace/goals/first-1-from-seo-saas/hidden_files/free-tool-edit-6b-checker/`:

- `report.md` — this file.
- `driver.js` — my own driver (sample + 16 fixtures + 3 mobile runs +
  2 history runs, 1280px/390px, fresh context per run).
- `evaluator.js` — my own independent RFC 9309 evaluator + draft applier
  (sanity-tested on 4 hand cases).
- `clips.js` — tester-card element clips for the 3 fix fixtures.
- `observations.json` — full extracted observations for all 23 runs,
  including per-draft evaluator change lists (`draftEvals`).
- `summary.txt` — readable per-run summary (drafts, evaluator changes,
  verdicts, AI row, badge, Fix-first, copy results, history, errors).
- Screenshots (full-page, one per run): `shot-v66-1280-sample.png`,
  `shot-v66-390-sample.png`, `shot-v66-1280-namedOAI.png`,
  `shot-v66-1280-namedGPT.png`, `shot-v66-1280-starBlock.png`,
  `shot-v66-1280-shared.png`, `shot-v66-1280-narrowStar.png`,
  `shot-v66-1280-narrowStarDollar.png`,
  `shot-v66-1280-namedNarrowDollar.png`, `shot-v66-1280-subpage.png`,
  `shot-v66-1280-trainingOnly.png`, `shot-v66-1280-allowAll.png`,
  `shot-v66-1280-noFile.png`, `shot-v66-1280-unreadable.png`,
  `shot-v66-1280-manyRules.png`, `shot-v66-1280-sharedNarrow.png`,
  `shot-v66-1280-sharedBlockedOnly.png`, `shot-v66-1280-starMixedAllow.png`,
  `shot-v66-390-shared390.png`, `shot-v66-390-starBlock390.png`,
  `shot-v66-390-narrowStarDollar390.png`, `shot-v66-1280-history2pt.png`,
  `shot-v66-390-history2pt390.png`.
- Tester clips (visually checked): `clip-v66-narrowStarDollar-tester.png`
  (draft `Disallow: /admin/` + `Allow: /$`), `clip-v66-shared-tester.png`
  (split draft GPTBot + ClaudeBot only), `clip-v66-namedOAI-tester.png`
  (qualified verdict, no draft).

## Bottom line for the Coordinator

**PASS** — live v66 fixes all three Checker 6 defects, each re-proved
independently with my own evaluator: the star draft flips `Allow: /$` while
carrying `Disallow: /admin/` (only the four crawlers on `/` change); the
shared-group draft is a split group for GPTBot + ClaudeBot only (CCBot and
AhrefsBot stay blocked on every path); the tester no longer says "nothing to
fix here" on a search-crawler-only block and agrees with the badge and
"Fix this first" card. No regressions in 23 runs. Real live-site audit
remains UNDETERMINED (sandbox blocks external requests), as with Checker 6.
