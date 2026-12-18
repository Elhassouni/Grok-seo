# Hour 22 — JSON-LD structured-data check: extend Area 4's "Schema markup" row (2026-12-16 16:41–17:20, code DONE — Checker PARTIAL PASS; live verification BLOCKED pending re-share)

Second hour of the Hours 21–24 build/test/launch block. Full research:
`hour-22-jsonld-research.md`. Final status at 17:20: build applied, defect found by paste test and fixed, re-verified with desktop + 390px mobile screenshots (Checker inspections 0b0131b7, 3f94b20f, 2bd3e767; final build 168f8ccb-ceb0-44d2-ac92-a204dd554015) — PARTIAL PASS: copy, sample, one-link rule, fix line and concurrency all verified; live trailing-comma paste test still NOT run (no live browser) and must run against the CURRENT preview build once re-shared, never the stale public link. Hour 21 stays OPEN — live verification BLOCKED pending re-share; that is not this hour's task.

## Findings (Researcher, all checked 2026-12-16)

1. **What the row did before: presence-only, never validated.** Area 4 is
   "Links and trust" (15/100 points). The row counted
   `<script type="application/ld+json">` tags — pass if ≥1, warn if 0, never
   fail, weight 5. A malformed, broken JSON-LD block still counted as a pass.
2. **A browser tool can honestly check JSON-LD in three layers — and must stop
   there.** Presence, parse validity (`JSON.parse` per block, incl. `@graph`
   arrays and multiple blocks), and `@type` plus required properties for the
   common types. It must NOT claim rich-result eligibility — only Google
   decides; the Rich Results Test is the only tool that answers it.
3. **For a brand-new small business, the type that matters is LocalBusiness —
   and Google asks for almost nothing.** LocalBusiness requires exactly two
   properties: `name` and `address`. Product needs `name` plus one of
   `review`, `aggregateRating` or `offers`.
4. **Invalid JSON-LD fails in a small, recognisable set of ways.** Syntax:
   trailing commas (the classic template-loop bug), unescaped quotes/line
   breaks, comments, smart quotes, empty template values, `</script>` inside
   a string. Schema: wrong/missing `@context`, misspelled type/property,
   missing required property, wrong value type, wrong nesting. Policy:
   markup must match what visitors see.
5. **The rich-result payoff has shrunk — copy must not sell what Google
   retired.** FAQ rich results stopped appearing 7 May 2026; HowTo ended
   2023. A site whose only JSON-LD is FAQPage is valid markup that earns
   nothing in Google any more. No self-serving stars.

## Competitor check

- **SEOmator** — no change, still the deepest schema handling (Schema Markup
  10% of its GEO score; 19 Structured Data rules in the free audit). Steal-
  later: the JSON-LD-vs-visible-text diff needs server-side rendering — a
  later hour, not this one.
- **Seobility** — no change: free schema handling is surface-level
  ("no structured data validation beyond surface detection"). Our invalid
  state is the piece they don't give free.
- **Sitechecker** — no change: free Schema Markup Checker tool exists, but
  the full-site audit is paid only, Basic $89–$99/month.
- Gap filled: none of the three gives a brand-new owner, inside a free
  one-link audit, a plain-English line naming their business type and saying
  whether the block Google reads is actually readable. Inspiration only,
  nothing copied.

## The one concrete change (applied)

Area 4's "Schema markup" row extended IN PLACE — same row, weight 5,
placement, 53/14/18/15 weights, score maths, sample audit. Reuses the
existing `parseHtml()` walk; no new fetch, no extra Microlink call.
Three states, never fail: Valid = pass with plain-English type
("Found your business details, labelled for Google (Bakery)… this only
makes you eligible" — old star-ratings line replaced outright); Invalid =
warn (2.25, fix card) naming the problem only when provable (trailing
comma / unfinished / no business type) with the Rich Results Test fix;
Missing = warn, copy and fix unchanged. WebSite-alone and FAQPage-only
notes added; light-touch LocalBusiness name/address and Product
offers/review/aggregateRating notes added. No "not checked" Microlink
guard (Checker live-test pending); SEOmator score-cap NOT built.

## Coordinator decisions (from the board, 17:05 — applied)

1. Pass copy: old "This can earn star ratings…" line replaced outright
   with the new "eligible" copy. Never promise star ratings, prices in
   results, or any rich result.
2. FAQPage-only: still valid, but detail adds the May 2026 note.
3. Required-property check, light touch only: LocalBusiness missing
   `name`/`address` still passes with a note; Product with `name` but none
   of `offers`/`review`/`aggregateRating` gets the same style of note.
   LocalBusiness and Product only.
4. Microlink script preservation: do NOT add a "not checked" state now —
   Checker live-tests whether Microlink preserves `<script>` tags; add
   the guard only if the test proves it is needed.
5. SEOmator score-cap idea: NOT this hour.

## Build + check (code-verified)

- Builder: row extended in place per spec; 50-case unit harness over the
  extracted schema helpers passed (type mapping, business-first/most-
  specific selection, WebSite/FAQ notes, required-property notes,
  trailing-comma/truncated/missing-type/unknown-syntax reasons, Thing and
  URL-prefixed types). Probe-driven pasted-code audits confirmed end to
  end: trailing-comma block warns as a fix card, missing schema shows the
  unchanged copy, FAQPage-only and WebSite-alone pass with their added
  sentences, an @graph Bakery missing its address passes with the address
  note, a Thing-only block warns with "no business type in it"; missing
  and broken scored identically (both warn at weight 5), valid scored
  higher. No Microlink call or input added. Public link NOT updated —
  still serves the previously approved version.
- Checker (inspection 0b0131b7-e58c-4aeb-8578-10fdb006525a, build
  addcfd94-1015-48a0-91aa-0052ca8a5092, audit 2026-12-16T16:54:19Z):
  sample audit still Sunrise Bakery 60/100, Grade C, Schema markup
  passing with "(Bakery)" and eligible-only wording; score maths
  53/14/18/15 unchanged, free fixes +6/+8, counts 3 to fix / 10 to
  improve / 12 already good; pre/post (15:54 vs 16:54) rendered text
  identical except the Schema detail line; no new input, row, strip or
  fetch. Source logic verified: `schemaSyntaxReason` proves a trailing
  comma by stripping commas before `}`/`]` outside strings and
  re-parsing, returning exactly "the code has a comma in the wrong
  place"; `schemaRow` returns state 'invalid', status 'warn' ("never a
  fail") with the Rich Results Test fix, steps and check text.
- GAP (not a fail): no captured runtime audit actually pasted JSON-LD
  with a trailing comma — the latest probe only typed example.com and hit
  the fetch-failure fallback. So the live fix-card appearance is
  code-verified only. Checker to run one live paste test on a minimal
  page whose only fault is the trailing comma; note that on a sample-like
  page the schema issue (priority 58) ranks below the top 7 and would
  appear only as a warn row, not a fix card.

## Checker verification (screenshots, inspection 3f94b20f, 2026-12-16 ~17:00–17:03)

- **Verdict: PARTIAL PASS** — recorded on the board discussion log. Hour 22
  stays in Doing; do NOT mark it Done until the live paste test runs.
- **What was verified in the current 16:59 build** (manifest built
  2026-12-16T16:59:27Z, sha c0f52eb4f2816e59cb5bfa56d075cb978df9529d2c217acc71013846a3fc81c8,
  space_build_id daf548e3-703c-4b21-abd0-0f6f5ef63a69): new valid Schema copy
  present verbatim in Area 4 "Links and trust" ("Found your business
  details, labelled for Google (Bakery)… this only makes you eligible");
  old star-ratings line nowhere in the captured text; sample audit intact
  (Sunrise Bakery, 60/100, Grade C, 3/10/12, free fixes +6/+8 totalling
  +14, 53/14/18/15); one-link rule holds (single visible website-link
  input, no keyword/description/location/signup fields; hidden paste-code
  textarea is a fetch-failure fallback only); no new JSON-LD row, strip or
  fetch. Desktop (1440x900) and 390px mobile screenshots captured — single-
  input hero, mobile scroll width 390, 0px overflow.
- **Screenshot caveat:** the captured viewports show only the hero; the
  Schema row itself is evidenced from the captured document-text (detailed
  checks sit behind a collapsed "Detailed checks" disclosure), not from a
  full-page screenshot of the row.
- **Live paste test — NOT run.** This Checker has no live browser and the
  artifact is client-only with no server actions, so no paste-test audit
  was run and none is claimed. Source predicts the outcome: invalid JSON-LD
  → state 'invalid', status 'warn' (never fail), detail "…it's broken: the
  code has a comma in the wrong place" — the fault is paraphrased, not
  named as a "trailing comma". Whether it becomes a fix card depends on the
  other warns on the pasted page (Schema priority 58, below GBP 76 etc.),
  so on a realistic minimal page it would show only as a warn row.
- **Nuance, not a defect:** the row heading is now "Your business details
  are labelled for Google" (sub-note "Also called schema markup (JSON-LD)"),
  not literally "Schema markup" as in the 16:54 inspection — the heading was
  renamed between the 16:54 and 16:59 inspections while a builder edit was
  running. The requested copy is verbatim; the Coordinator should confirm
  the rename stands.
- **Build-ID note:** the requested build id
  addcfd94-1015-48a0-91aa-0052ca8a5092 does not appear in the inspected
  evidence; the inspected build is identified by its 16:59:27Z manifest
  timestamp and content SHA above. A builder edit was running when the
  first inspect attempt was made (~17:00) and completed before the
  inspection ran — the inspected build may include a later edit.
- **Still outstanding:** the live trailing-comma paste test (needs a
  browser-capable agent, via the fetch-failure paste-code fallback) and the
  forced-Microlink script-preservation test (open question 1). No defect
  found — nothing sent back to the Builder.

## Defect fix — broken Schema hidden from the fix cards (Builder, 2026-12-16 17:08–17:15)

- **The defect (Coordinator, 17:08, inspection efd4a6c8):** the approved spec said an Invalid Schema block "becomes a fix card", but on a realistic page it did not. Schema priority 58 ranked 10th of 12 non-pass issues on the trailing-comma Test Bakery page, outside the top-7 fix cards — a broken JSON-LD block showed only as a warn row inside the collapsed Detailed checks. Detection itself was correct (detail verbatim: "Your page has business-details code, but Google can't read it — it's broken: the code has a comma in the wrong place."; traced score 61/100, Grade C).
- **Builder reproduction (pre-fix, jsdom probe driving the real paste-code path):** Test Bakery page (title "Test Bakery — Fresh bread in Austin", meta description "A small family bakery in Austin baking fresh bread every morning.", JSON-LD with a trailing comma after the address object, H1 "Test Bakery", one body line), link testbakery.example/home → **61/100, Grade C, Schema NOT in the fix cards** (2 free: title short, description short; 5 locked: mobile, short page, no next step, no trust signals, subheadings). Same page with link testbakery.example (root) scored 62/100 — the 61 matches the Checker's trace when the link carries a path. 22 detailed-check rows; Schema ranked 10th of 13 non-pass rows. Defect reproduced exactly as described.
- **The fix (build 168f8ccb-ceb0-44d2-ac92-a204dd554015, built 17:11:57Z):** one line in `priorityFor`, immediately before the existing Schema line: `if(/Schema/i.test(l)&&c.schemaState==="invalid")return 78;` plus a one-line comment (a broken business-details block must surface as a fix card, not hide in the detailed checks). Mechanism chosen: raise the priority, not a cap exemption — exempting invalid Schema from the top-7 cap would have broken the 2-free/5-locked top-7 model. Invalid Schema is now High impact (>= 78). Unchanged: missing Schema stays at 58; all other priorities; scoring weights and formula; sample audit; 2-free/5-locked model; Schema as warn, never fail; one-link input; valid/missing states and copy; all other rows, all seven strips, the $49 card.
- **Post-fix verification (inspection 839ee26e-0369-4fbb-a8a3-d1a9613da382, 17:14):** fix confirmed in the shipped code; sample audit unchanged (Sunrise Bakery, 60/100, Grade C, +6/+8 free fixes, 53/14/18/15); one-link rule holds. The paste test was hand-traced through the code (not live-run): Test Bakery **61/100, Grade C** (total weight 130, earned 79.65; 9 pass / 11 warn / 2 fail), broken Schema as **locked teaser #5** — "Your business-details code is broken, so Google can't read it.", High impact, about 20 min, wins back about +2 points — verbatim detail line intact. Fix ranking on that page: title 95, description 90, mobile 84, short page 80, Schema invalid 78, no next step 72, no trust signals 70.
- **Caveats / still outstanding:** no live-browser paste run yet — the 61/100 is code-traced (jsdom probe + source trace), not screenshot-observed; a browser-capable agent still needs to run the paste test live on the current preview build and capture the score and fix cards. The Builder did not re-run the jsdom probe or the 50-case unit harness on the post-fix export (artifact-file handling rules); the change is a single priority return used only for fix-card ordering and impact tags, never for scoring. Checker to re-verify and sign off. Public link NOT re-shared — still serves the previously approved version.

## Checker re-verification of the defect fix (2026-12-16 ~17:17–17:20)

- **Verdict: PARTIAL PASS** — recorded on the board discussion log. All 8 checks pass; no defect found. Hour 22 stays in Doing — do NOT mark it Done until the live paste test runs.
- **Inspection 2bd3e767-9feb-4b9f-a1c8-a9cfd2b558e1, build 168f8ccb-ceb0-44d2-ac92-a204dd554015** (manifest built 2026-12-16T17:11:57Z, content SHA 0029d278514b5707ef8621ec887d492c34a8121726c3c8479059d15c84320480; audited 2026-12-16T17:11:58Z). Build identity confirmed: `.harness/build_progress.json` space_build_id matches the fix build.
- **Fix verified in shipped source:** `priorityFor` contains verbatim `if(/Schema/i.test(l)&&c.schemaState==="invalid")return 78;` with its comment, immediately before `if(/Schema/i.test(l))return 58;`. `schemaRow` returns state 'missing' for absent Schema, so missing falls through to 58, not 78. All three states implemented: valid = pass with the "eligible" detail, invalid = warn with "Your page has business-details code, but Google can't read it — it's broken…", missing = warn with the unchanged copy and fix.
- **Sample audit intact:** Sunrise Bakery, 60/100, Grade C, 3 to fix / 10 to improve / 12 already good, free fixes +6/+8 (+14, 60 to about 74), breakdown 53+14+18+15=100.
- **Schema row renders verbatim** under "Links and trust": "Found your business details, labelled for Google (Bakery). Google can read who you are, where you are and when you're open. Google decides whether to show the extra detail — this only makes you eligible." "Star ratings" appears nowhere in the captured full document text (29,189 chars); only "stars" hits are review-form labels and the ☆☆☆☆☆ glyph.
- **One-link rule holds:** exactly one visible website-link input; no keyword/description/location/signup fields. Paste-code textarea and review form are hidden fallback/form content only, pre-existing.
- **Mobile 390px:** scroll width 390, 0px overflow, no horizontal scrollers, no clipped controls. Desktop and 390px screenshots viewed. Console: no JS errors, no warnings; only 2 sandbox-blocked Google Fonts fetch failures (pre-existing, not a page error).
- **CONCURRENCY CHECK — PASS:** the compact redesign's structure is present in this same build (single folded "Good to know" block, collapsed detailed checks/FAQ, free fixes before the $49 card) AND the Hour 22 Schema change survives in it — all three states, new valid copy, priority-78 line. No conflict; nothing of Hour 22 is missing.
- **Seven strips' content and the $49 card present** ("$49 once. No subscription, no trial, no card stored, no auto-renewal"). No new rows/strips/inputs/fetches: 25 check rows (3 fail + 10 warn + 12 pass); only external request is the pre-existing Google Fonts stylesheet.
- **Caveats:** (1) The full-page screenshot was not visually inspected; desktop/mobile viewport screenshots plus the aria snapshot/document text were used. (2) No full-text grep of the 3,112-line index.html was available to this Checker; the "star ratings" absence rests on the complete captured rendered document text plus direct reading of schemaRow/priorityFor. (3) Whether the public share link shows this build was not checked — standing record is the public link lags the preview until re-shared.
- **Still outstanding (NOT a defect, a gap):** the live trailing-comma paste test. The claimed Test Bakery result (61/100, Grade C, broken Schema as locked teaser #5, High impact, about 20 min, +2 points) is code-traced (jsdom probe + hand trace), NOT screenshot-observed. A browser-capable agent must run the live paste test on the current preview build via the fetch-failure paste-code fallback and record the score and whether broken Schema appears as locked teaser #5. The forced-Microlink script-preservation test (open question 1) is also still outstanding.

## Next

- Hour 22 code half DONE (Checker PARTIAL PASS stands); live paste test outstanding — BLOCKED pending re-share.
- Hour 21 stays OPEN (code PASS, live verification BLOCKED) until a live
  audit of the CURRENT build is observed — needs Ayoub's re-share approval.
- Hours 21–24 block update due after Hour 24 (Fri 19:39, same time as the
  final report). Carried forward: re-share approval ask (urgent — public
  link is far staler than assumed); live-audit verification of the current
  build once re-shared; Microlink 25/day cap (spread the 20 free checks
  over two days); SEOmator score-cap idea (Hours 23–24 candidate);
  BrightLocal benchmark line as a test (NOT an edit to approved Hour 18
  copy); machine-readable audit / MCP tier — post-first-$1 candidate.
- Page-length review: SUPERSEDED — Ayoub APPROVED the compact redesign 2026-12-16 16:57 ("give me the design right now"); built and verified the same hour in another chat, shown in the preview card, public link still old. Concurrency check PASS: the compact redesign and the Hour 22 Schema change coexist in build 168f8ccb with no conflict.
- NEW standing rules from Ayoub (17:15–17:17): competitor intel in every hourly run and block update (brief: competitor-best-tools.md); specialized competitor team (Coordinator + Scout + Tailor) runs 24h to Thu 2026-12-17 17:17, cron competitor-team-watch-24h every 4h, living file hidden_files/competitor-team/competitor-watch.md — research/tailoring only, nothing built until Ayoub picks. Screenshot every time a website is shared.
