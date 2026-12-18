# Build 3 SECOND re-check — Checker note (2026-12-16 ~20:05)

## Verdict: FAIL

Build 3 "First keywords" is NOT done. One defect remains, same salad class as
"baked daily". Both FAIL #2 targets were re-tested live in headless Chromium
against the shipped mirror `~/workspace/ts-spaces/seo-quick-check/index.html`
(fix code confirmed present in the mirror first: `KW_ADVERBS` at line 3364,
adverb-second guard inside `kwPagePhrases` at 3412, singles fill in
`keywordsBlockHtml`). Probes: `hidden_files/build3-recheck2/driver/probe.js`
(probe2.js = exact FAIL #2 fixtures, probe3.js = proxy-on + post-unlock
Build 1/2 checks + determinism, probe4.js = element screenshots), full
results `hidden_files/build3-recheck2/results.json` (probe 1, own fixtures),
`results2.json` (probe 2, exact FAIL #2 fixtures), `results3.json`
(probe 3), screenshots `kw-home-block.png` + `kw-city-block.png` (element
captures) and `07/08/09` (viewport captures). Zero Microlink requests, no 429.
Public link NOT re-verified (pending — Ayoub decided 2026-12-16 17:44 not to
go live; public link still shows a pre-Hour-16 build).

## Defect — "bake fresh" is still salad (checklist 1)

Homepage no-city paste, EXACT FAIL #2 fixture (Maple Street Bakery,
H1 "Fresh bread, pastries baked daily", URL https://maplestreetbakery.example/,
og:site_name, no schema): observed phrases, in order:
1. fresh bread
2. fresh bread pastries
3. celebration cakes
4. **bake fresh** — "People looking for bake fresh — your homepage should say this."
5. Maple Street Bakery

Judgement: "bake fresh" is NOT an honest, sensible phrase a person would
type. Nobody searches "bake fresh" — it is a verb + adjective fragment, the
head of "We bake fresh bread" after the pair scan kept (bake, fresh): the
guards only check the pair's SECOND word (-ed/-ing ending or adverb), so a
bare base-form verb as FIRST word slips through, exactly as "baked" did
before the second fix. It is the same salad defect in a new slice: the
second fix closed the adverb-second hole ("baked daily" is gone everywhere)
but left the verb-first hole open. Confirmed deterministic: identical output
in three independent fresh browser runs (probe 2 once, probe 3 twice) plus
the element screenshot `kw-home-block.png`, which shows item 4 rendered as
"bake fresh". Same five, including "bake fresh", on the Maple-Portland-in-text
variant too. The builder's "weddings bakery" fill phrase never reproduced in
any run — on a schema fixture the type slot fills with "bakery" instead, and
on the no-schema FAIL #2 fixture the filler is "bake fresh".

Smallest fix: in `kwPagePhrases` (and the same pair scan inside
`kwPageWords`), also drop a pair whose FIRST word is a common base-form verb
— a small explicit list (bake, make, fix, offer, serve, provide, do, get,
call, visit, order, buy, find, choose, enjoy, take, help, work, …). It must
NOT be a blanket first-word -ed/-ing drop: "licensed plumbers", "smoked
salmon" and "fixed prices" must survive, as the second fix already proved.
Then re-check live that the slot fills with a real phrase and the list still
reaches exactly five on this fixture.

## What PASSED (re-verified live)

1. (a) "baked daily" GONE everywhere — exact FAIL #2 fixture, Maple sparse
   and rich schema fixtures, Portland variant. All four banned phrases
   ("celebration birthday", "leaks clogs", "clogs installs", "pastries
   baked") plus "baked daily" absent in every state. (b) City-no-topic
   FIXED exactly: Blue River Plumbers, Denver, exact FAIL #2 fixture
   (H1 "Welcome to Blue River Plumbers", "Leaks, clogs, installs — our
   Denver plumbers do it all") gives exactly the five expected, in order:
   "leaks Denver", "clogs Denver", "installs Denver",
   "Blue River Plumbers Denver", "plumber Denver" (element screenshot
   `kw-city-block.png`). Defect 2 of FAIL #2 is closed. (c) Sample: exactly
   the five brief phrases in exact order — "daily bread Austin",
   "birthday cakes Austin", "celebration cakes Austin",
   "Sunrise Bakery Austin", "bakery Austin". Slug paste (exact FAIL #2
   fixture, URL exampleplumbing.example/plumbing-services): exactly five
   clean phrases including "licensed plumbers Denver" ("leak repairs
   Denver", "plumbing services Denver", "licensed plumbers Denver",
   "Example Plumbing Denver", "plumber Denver").
2. Block order: history < AI < keywords in every state
   (dash h4 order: Day 1…, "Your score over time", "Does AI name you?",
   "Your answer log", "Your first keywords").
3. Traceability (sample): "daily bread" and "celebration cakes" are in the
   sample page's own H1/body words (SAMPLE_HTML: "From daily bread to
   special celebration cakes"); "birthday cakes" = cleaned slug topic;
   "Sunrise Bakery" = business name; "bakery" = schema type; "Austin" =
   city. No untraceable word.
4. Labels honest: sample "your birthday-cakes page" (never "your
   homepage"); homepage audits "your homepage"; no-URL paste "this page
   should say it."
5. No invented numbers: "We don't know how many people search these
   phrases — no tool on this page can count searches, and any number here
   would be made up. These are phrases a new site can aim at first because
   they say exactly what you do and where you are." present verbatim in
   every state; no volume/difficulty/ranking number anywhere in the block.
6. (a) Homepage no-city: town line verbatim ("We don't know where you are
   from this page — add your town to your homepage and re-check, and these
   phrases get stronger.") + "your homepage" label ✓ (phrase 4 is salad —
   see defect). (b) No topic + no city: empty state verbatim ("We couldn't
   tell from your page what you sell or where, so we can't suggest phrases
   yet — fix the title and main headline first, then re-check.") with NO
   phrases, and stale-clear works (sample then nothing-paste in the same
   load shows the empty state) ✓. (c) City with no topic: phrases built
   from name/type/city + page words only ✓ — exactly five.
7. Builds 1–2 intact: Build 1 history — "Your score over time", exactly 1
   dot (`.history-list li` count), saved-on-this-device line,
   `sqc-history-v1` key, never "undefined". Build 2 AI — Door
   "Not checked here" per-crawler line, exactly one "For AI assistants:"
   per fix card on all 7 cards (sigPerCard [1×7], post-unlock), Answer log
   save works with a dated entry + "First time named" win (log raw:
   `{"sunrisebakery.example/birthday-cakes":[{"d":"2026-12-16","q":"Where
   can I find birthday cakes in Austin?","assistant":"ChatGPT","result":
   "named",…}]}`), 5 clean sample questions incl. "Is there a bakery in
   Austin open now?".
8. Unchanged: sample Sunrise Bakery 60/100 Grade C; 2 free fixes +6/+8;
   $49 wording verbatim ("$49 once. No subscription, no trial, no card
   stored, no auto-renewal", confirmed in textContent and innerText
   post-unlock); 53/14/18/15 strip; one link box only; 9 Learn SEO lessons
   (titles verified); warm look intact (screenshots viewed); 7-day plan +
   hand-off panel untouched; "No reviews yet" honest line, no fake
   reviews/counts/photos.
9. Technical: 390px mobile 0px horizontal overflow (scrollWidth 390 =
   innerWidth 390), no clipped keywords text; desktop + mobile screenshots
   viewed; with the egress proxy on: zero console errors, zero page
   errors, zero failed requests.

## Caveats

- Mirror verification only (artifact.inspect unavailable in subagent
  sessions) — a browser-capable agent should still screenshot-confirm on
  the preview build when possible.
- Public-link re-verification stays PENDING — do NOT re-share.
- Probes 1–2 ran WITHOUT the egress proxy and logged 9×
  `ERR_TUNNEL_CONNECTION_FAILED` resource errors (font fetches); probe 3
  with the proxy shows zero — the errors were a harness artifact, not the
  page.
- All three builds are NOT done: Builds 1–2 PASS, Build 3 FAIL (third
  time). The remaining defect is one phrase on one state; everything else
  in Build 3 now passes, including both original FAIL #2 targets' counts.
