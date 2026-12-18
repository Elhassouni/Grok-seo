# Build 3 THIRD re-check — Checker note (2026-12-16 ~20:20)

## Verdict: PASS

Build 3 "First keywords" is DONE. The third fix closes the last defect.
All three builds are now signed off PASS: Build 1 "Did it work?" PASS,
Build 2 "Does AI name me?" PASS, Build 3 "First keywords" PASS.

Verified live in headless Chromium against the shipped mirror
`~/workspace/ts-spaces/seo-quick-check/index.html` (fix code confirmed
present in the mirror first: `KW_FIRST_VERBS`, 62/62 exact against the
spec list, guard at both pair scans — `kwPagePhrases` line 3436 and the
`kwPageWords` pair scan line 3493 — plus the `kwPageWords` single-word
admission line 3485). Probes:
`hidden_files/build3-recheck3/driver/probe-fixtures.js` (exact FAIL #2
fixtures, copy of the recheck2 probe), `probe-b12.js` (proxy-on,
post-unlock Build 1/2 checks + determinism + screenshots), results
`results2.json` + `results-b12.json`, screenshots `07`–`17`. Zero
Microlink requests, no 429. Public link NOT re-verified (pending —
Ayoub decided 2026-12-16 17:44 not to go live; public link still shows
a pre-Hour-16 build).

## Checklist evidence

1. **FAILING STATE — PASS.** Homepage no-city paste, EXACT FAIL #2
   fixture (Maple Street Bakery, H1 "Fresh bread, pastries baked
   daily", https://maplestreetbakery.example/, og:site_name, no
   schema): exactly five, in order — "fresh bread", "fresh bread
   pastries", "celebration cakes", **"sourdough bakery"**,
   "Maple Street Bakery". "bake fresh" is GONE. Identical in three
   independent fresh browser runs (fixtures probe once, probe B
   determinism twice). **Judgement on "sourdough bakery": honest and
   sensible — PASS.** "sourdough" is a real page word (body: "for
   sourdough, croissants and celebration cakes"), "bakery" is the
   name-ending type word, and "sourdough bakery" is a phrase a person
   genuinely types. Element screenshot `14-home-kw-element.png` shows
   it rendered.
2. **REGRESSION — PASS.** Sample: exactly the five brief phrases in
   exact order ("daily bread Austin", "birthday cakes Austin",
   "celebration cakes Austin", "Sunrise Bakery Austin",
   "bakery Austin"). Slug paste: exactly five clean phrases including
   "licensed plumbers Denver" ("leak repairs Denver",
   "plumbing services Denver", "licensed plumbers Denver",
   "Example Plumbing Denver", "plumber Denver"). Blue River
   city-no-topic: exactly the five expected, in order ("leaks Denver",
   "clogs Denver", "installs Denver", "Blue River Plumbers Denver",
   "plumber Denver"). All six banned phrases ("celebration birthday",
   "leaks clogs", "clogs installs", "pastries baked", "baked daily",
   "bake fresh") absent in every state — grep over both results files
   returns nothing.
3. **BLOCK PRESENT — PASS.** Post-unlock dashboard h4 order: "Day 1 —
   Your page title is too long and unclear", "Your score over time",
   "Does AI name you?", "Your answer log", "Your first keywords" —
   history < AI < keywords.
4. **TRACEABILITY — PASS** (verified word-by-word against the actual
   `SAMPLE_HTML` in the mirror, lines ~4091–4104): "daily bread" and
   "celebration cakes" are in the sample body ("From daily bread to
   special celebration cakes"); "birthday cakes" traces to the cleaned
   slug topic (URL sunrisebakery.example/birthday-cakes; also H1
   "Birthday Cakes for Every Celebration"); "Sunrise Bakery" to the
   schema name / og:site_name; "bakery" to schema `@type: "Bakery"`;
   "Austin" to schema addressLocality. No untraceable word.
5. **LABELS HONEST — PASS.** Sample: "your birthday-cakes page"
   (never "your homepage"); homepage audits: "your homepage";
   no-URL paste: "this page should say it."
6. **NO INVENTED NUMBERS — PASS.** The "We don't know how many
   people search these phrases — no tool on this page can count
   searches, and any number here would be made up. These are phrases
   a new site can aim at first because they say exactly what you do
   and where you are." line is present verbatim in every state;
   `kwHasNumbers` false; no volume/difficulty/ranking number anywhere
   in the block.
7. **STATES — PASS.** (a) Homepage no-city: city-less phrases + town
   line verbatim ("We don't know where you are from this page — add
   your town to your homepage and re-check, and these phrases get
   stronger.") + "your homepage" label. (b) No topic + no city: empty
   state verbatim ("We couldn't tell from your page what you sell or
   where, so we can't suggest phrases yet — fix the title and main
   headline first, then re-check") with NO phrases; stale-clear works
   (sample then nothing-paste in the same load shows the empty state).
   (c) City with no topic: phrases built from name/type/city + page
   words only, exactly five.
8. **BUILDS 1–2 INTACT — PASS.** Build 1 history: "Your score over
   time", exactly 1 dot / 1 li, saved-on-this-device line, key
   `sqc-history-v1`, never "undefined". Build 2 AI: Door "Not checked
   here" per-crawler line, exactly one "For AI assistants:" on each
   of the 7 fix cards (sigPerCard [1×7]), Answer log save works with
   a dated entry ("16 Dec 2026 — ChatGPT — … — It named me") +
   "First time named — 16 Dec 2026. ChatGPT named you for …" win,
   5 clean sample questions incl. "Is there a bakery in Austin open
   now?".
9. **UNCHANGED — PASS.** Sample Sunrise Bakery 60/100 Grade C; 2 free
   fixes +6/+8; $49 wording verbatim (textContent and innerText);
   53/14/18/15 strip; one link box only; 9 Learn SEO lessons (titles
   verified); warm look intact (screenshots viewed); 7-day plan (7
   days) + hand-off panel untouched; "No reviews yet" honest line, no
   fake reviews/counts/photos.
10. **TECHNICAL — PASS.** 390px mobile 0px horizontal overflow
    (scrollWidth 390 = innerWidth 390) on city and home cases; desktop
    + mobile screenshots viewed (`10`–`17`); with the egress proxy on:
    zero console errors, zero page errors, zero failed requests. (The
    fixtures probe without the proxy logged 9×
    `ERR_TUNNEL_CONNECTION_FAILED` font-fetch errors — the known
    harness artifact, not the page.)

## Minor observations (NOT defects)

- The plain line under a fill phrase names only the fill word, not
  the full phrase: "People looking for sourdough — your homepage
  should say this." under phrase "sourdough bakery" (same shape on
  the Portland variant: phrase "oregon bakery", line "People looking
  for oregon"). Labels stay correct and honest; the phrase itself is
  fine. Cosmetic only — no checklist item is violated.
- Portland-in-text variant (not a checklist case) fills with "oregon
  bakery" — state + type word, both from the page; plausible as a
  search shape ("Denver bakery"-style), weaker than "sourdough
  bakery" but not salad.
- The sticky "Check my site — free" button overlaps phrase 1's line
  in the 390px *element* screenshot (`17`) — a capture artifact of
  element screenshots with a fixed-position button, not a page
  defect (DOM overflow is 0px; viewport screenshots render cleanly).

## Caveats

- Mirror verification only (artifact.inspect unavailable in subagent
  sessions) — a browser-capable agent should still screenshot-confirm
  on the preview build when possible.
- Public-link re-verification stays PENDING — do NOT re-share.
- All three builds are DONE: Build 1 PASS, Build 2 PASS, Build 3 PASS.
