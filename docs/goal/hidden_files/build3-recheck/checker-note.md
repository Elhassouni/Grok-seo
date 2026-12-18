# Build 3 re-check — Checker note (2026-12-16 ~20:00)

## Verdict: FAIL

Build 3 "First keywords" is NOT done. Two defects, both live in headless Chromium
against the shipped mirror `~/workspace/ts-spaces/seo-quick-check/index.html`
(4,166 lines; fix code confirmed present: H1-duplicate strip + clause split +
-ed/-ing second-word guard inside `kwPagePhrases`, fill-to-five block in
`keywordsBlockHtml`). Probe: `hidden_files/build3-recheck/driver/probe.js`
(reused from the first pass), full results `hidden_files/build3-recheck/results.json`,
screenshots `00–06` + `07-home-no-city-keywords.png` + `08-city-no-topic-keywords.png`.
Zero Microlink requests, no 429. No console errors, no page errors.
Inline script passes `node --check`. Public link NOT re-verified (pending — Ayoub
decided 2026-12-16 17:44 not to go live; public link still shows a pre-Hour-16 build).

## Defect 1 — "baked daily" is still salad (checklist 1d)

Homepage no-city paste (Maple Street Bakery, H1 "Fresh bread, pastries baked daily"):
observed phrases, in order:
1. fresh bread
2. fresh bread pastries
3. **baked daily** — "People looking for baked daily — your homepage should say this."
4. celebration cakes
5. Maple Street Bakery

Judgement: "baked daily" is NOT an honest, sensible phrase a person would type.
Nobody searches "baked daily" — it is a verb + adverb fragment, the tail of
"pastries baked daily" after the -ed guard killed "pastries baked" but let the
next pair through, because the guard only checks the SECOND word of a pair
("baked" as first word is never checked). It is the same salad defect 3 in a
new slice. Confirmed in two independent fresh browser runs (full probe + a
second targeted run, element screenshot `07-home-no-city-keywords.png` shows
it rendered as item 3). The builder's "spec-compliant" call is rejected.

Smallest fix: drop a pair whose FIRST word ends in -ed/-ing too
(`/(ed|ing)$/.test(a)` as well as `b`), so "baked daily" can never form; then
re-check that the slot fills with a real phrase (e.g. "celebration cakes"
already fills slot 4 — the list must still reach exactly five).

## Defect 2 — city-with-no-topic gives only TWO phrases (checklist 1b)

City-no-topic paste (Blue River Plumbers, Denver, H1 "Welcome to Blue River Plumbers"):
observed phrases, in full:
1. Blue River Plumbers Denver
2. plumber Denver

Only two — not five. Root cause: `kwPagePhrases` returns [] for this page
(the clause split leaves no usable pair: "Leaks", "clogs", "installs" are
single-word clauses; "our Denver plumbers do it all" yields nothing once the
city/name/stop words and short words are dropped), and the fill-to-five code
can only fill from `pagePhrases[2..]` — with none, and no topic for the
type+topic fallback, the list stops at name + type. The builder's Node claim
that this state gave "its clean five exactly" is contradicted by the live
browser: confirmed in two independent fresh runs (full probe + targeted
re-run, screenshot `08-city-no-topic-keywords.png`). Note the fix made this
state worse on count than the first pass (4 phrases then, 2 now) — the clause
split removed the two salad phrases and nothing replaced them.

Smallest fix: when the list is still short after the page-phrase fill and the
type+topic fallback, fill the remaining slots from honest page material that
already exists — e.g. single-word service/type phrases the page actually
states (the page's own service words), or the name/type with the city in a
second honest form — never invented words. Any filler must trace word-by-word
to the page. Re-verify live: exactly five in this state.

## What PASSED (re-verified live)

1. (a) Sample: exactly the five brief phrases in exact order —
   "daily bread Austin", "birthday cakes Austin", "celebration cakes Austin",
   "Sunrise Bakery Austin", "bakery Austin". The phantom "celebration birthday
   Austin" is gone. (b) Five phrases: slug paste (leak repairs / plumbing
   services / licensed plumbers / Example Plumbing / plumber, all + Denver) ✓;
   homepage no-city ✓ (count only — see defect 1); Maple-with-Portland-in-text-
   no-schema ✓ (same five as homepage, no city — city comes from schema only).
   (c) Banned phrases gone everywhere: "celebration birthday", "leaks clogs",
   "clogs installs", "pastries baked" — none appear in any state.
2. Block order: history < AI < keywords (`orderOk: true` in every state).
3. Traceability (sample): "daily bread" and "celebration cakes" are page
   H1/body words (proved in pass 1 by body-only scan returning exactly those
   two); "birthday cakes" = cleaned slug topic; "Sunrise Bakery" = business
   name; "bakery" = schema type; "Austin" = city. No untraceable word.
4. Labels honest: sample "your birthday-cakes page" (never "your homepage");
   homepage audits "your homepage"; no-URL paste "this page should say it."
5. No invented numbers: "We don't know how many people search these phrases
   — no tool on this page can count searches, and any number here would be
   made up. These are phrases a new site can aim at first because they say
   exactly what you do and where you are." present verbatim in every state;
   `kwHasVolume: false`.
6. (a) Homepage no-city: town line verbatim ("We don't know where you are
   from this page — add your town to your homepage and re-check, and these
   phrases get stronger.") + "your homepage" label ✓. (b) No topic + no city:
   empty state verbatim ("We couldn't tell from your page what you sell or
   where, so we can't suggest phrases yet — fix the title and main headline
   first, then re-check.") with NO phrases, and stale-clear works (sample
   then nothing paste in the same load shows the empty state) ✓. (c) City
   with no topic: phrases built from name/type/city only ✓ (but only 2 —
   see defect 2).
7. Builds 1–2 intact: Build 1 history — "Your score over time", 1 dot,
   saved-on-this-device line, `sqc-history-v1`, never "undefined", survives
   reload. Build 2 AI — Door "Not checked here" per-crawler line, exactly one
   "For AI assistants:" per fix card on all 7 cards (sigPerCard [1×7], none
   elsewhere), Answer log with dated entry + "First time named — 16 Dec 2026.
   ChatGPT named you…" win, survives reload, 5 clean sample questions
   incl. "Is there a bakery in Austin open now?".
8. Unchanged: sample Sunrise Bakery 60/100 Grade C; 2 free fixes +6/+8
   ("worth about +14 points … from 60 to about 74"); $49 wording verbatim
   ("$49 once. No subscription, no trial, no card stored, no auto-renewal");
   53/14/18/15 strip; one link box only; 9 Learn SEO lessons; warm look
   intact (screenshots viewed); 7-day plan + hand-off panel untouched;
   "No reviews yet" honest line, no fake reviews/counts/photos.
9. Technical: 390px mobile 0px horizontal overflow, no clipped keywords
   text; desktop + mobile screenshots viewed; no console/page errors.

## Caveats

- Mirror verification only (artifact.inspect unavailable in subagent sessions)
  — a browser-capable agent should still screenshot-confirm on the preview
  build when possible.
- Public-link re-verification stays PENDING — do NOT re-share.
- All three builds are NOT done: Builds 1–2 PASS, Build 3 FAIL (second time).
