# Checker verification — Build 3 "First keywords" — FAIL

Verdict: **FAIL — three defects, all in the phrase builder. Builds 1 and 2 stay PASS; nothing else regressed.**

Verified live in headless Chromium (`/opt/meta-chromium/chrome`, puppeteer-core) against the shipped mirror
`~/workspace/ts-spaces/seo-quick-check/index.html` (4,111 lines; Build 3 code confirmed present:
`.keywords-block` CSS line 1142, `keywordsBlockHtml` line 3404, `kwPagePhrases` ~line 3360,
`renderDashboard` appends `html+=keywordsBlockHtml(st)` immediately after `html+=aiBlockHtml(st)` line 3473–3474).
Probe: `hidden_files/build3-check/driver/probe.js`, full results `hidden_files/build3-check/results.json`,
screenshots `00–06` in the same folder. Paste + sample only — **zero Microlink requests** (none needed;
paste/sample audits never fetch robots.txt), so no quota was spent and no 429 was hit.
Public-link re-verification stays **PENDING** — Ayoub decided 2026-12-16 17:44 NOT to go live; the public link
still shows a pre-Hour-16 build and was never re-shared. `artifact.inspect` is unavailable in subagent sessions,
so this is a mirror verification, not a preview-build one — a browser-capable agent should still
screenshot-confirm on the preview build when possible.

Correct wait used throughout: btnAudit re-enabled AND `#progress` loses `.show` before unlocking
(the page auto-runs the sample on load; scoreNum alone reads mid-count-up, e.g. "7", while the ring animates).

## Defect 1 (BLOCKING — sample phrase 1 is a phantom phrase; expected phrase missing)

Observed live, sample Sunrise Bakery, dashboard unlocked, desktop + 390px mobile:

1. **celebration birthday Austin** — "People looking for celebration birthday in Austin — your birthday-cakes page should say this."
2. birthday cakes Austin
3. daily bread Austin
4. Sunrise Bakery Austin
5. bakery Austin

Required (task brief): "daily bread Austin", "birthday cakes Austin", "celebration cakes Austin",
"Sunrise Bakery Austin", "bakery Austin" — in that order. So phrase 1 is wrong and
"celebration cakes Austin" never appears at all.

"celebration birthday" appears nowhere in the page as a phrase. Its words trace individually
("celebration" in the H1 and in "celebration cakes"; "birthday" in the H1) but the PAIR is invented
by the builder: `auditState.pageText` is `p.h1s.join(" ") + " " + content` (line 2830), and `content`
is the whole body text — which already contains the H1. So the word stream is
"…Birthday Cakes for Every **Celebration** | **Birthday** Cakes for Every Celebration Welcome to…"
and `kwPagePhrases` reads the adjacent pair across that seam. Proved by extracting the shipped
`kwPagePhrases`/`cleanAiTopic`/`AI_STOP_WORDS`/`KW_GENERIC` verbatim into Node and running them on the
real sample pageText: returns `["celebration birthday","daily bread"]`. With the H1 duplication removed
(body text only, which already contains the H1) the same shipped code returns
`["daily bread","celebration cakes"]` — exactly the brief's slots a and c. The builder's own Node check
missed this because its six cases evidently never ran the real sample pageText through the shipped
function (its claimed "daily bread"/"celebration cakes" derivation does not survive the live run).

Smallest fix (one place): stop scanning across the H1/body seam. Either build `pageText` from the body
text alone (it already contains the H1) at line 2830, or strip the leading duplicate H1 inside
`kwPagePhrases` before pairing. `aiFactsLine` (Build 2) only checks word presence via `indexOf`, so
removing the duplication does not change any Build 2 fact line. Re-check target: sample phrase 1
becomes "daily bread Austin" and "celebration cakes Austin" appears as phrase 3 (or in the
slot the builder's ordering puts it — the brief's list is the expected order).

## Defect 2 (BLOCKING — fewer than five phrases whenever one slot is empty)

"Exactly five phrases" fails in three of the five probed states:

- Homepage, no city, no schema (Maple Street Bakery, `https://maplestreetbakery.example/`): only **4** —
  "fresh bread", "fresh bread pastries", "pastries baked", "Maple Street Bakery" (no city suffixes, correct).
- City with no topic (Blue River Plumbers, no URL, schema Plumber + Denver): only **4** —
  "leaks clogs Denver", "clogs installs Denver", "Blue River Plumbers Denver", "plumber Denver".
- Homepage with city in text but no schema (same Maple paste with Portland in title/H1/body): only **4**,
  same four phrases as the no-city case, no Portland anywhere (city comes only from schema — pre-existing
  analyser behaviour, not a Build 3 invention; listed here only because it leaves the block at four).

Root cause: the only fill-to-five fallback is `type + topic` (`if(cands.length<5&&type&&topic)`),
which needs BOTH a type and a topic. No-schema pages have no type; no-topic pages have no topic.
Smallest fix: let `kwPagePhrases` return more than two distinct page phrases (it currently caps at two)
and use further distinct page phrases to fill to five before the type+topic fallback — never inventing a
word, only using more of the page's own phrases. Re-check target: every non-empty state shows exactly
five phrases (sample, homepage no-city, city-no-topic, slug paste, Maple paste).

## Defect 3 (BLOCKING — adjacent-pair scan turns comma lists into salad phrases)

Same `kwPagePhrases` mechanism, same fix family as Defect 1. Observed live:

- City-no-topic paste: "leaks clogs Denver" and "clogs installs Denver" — from the body list
  "Leaks, clogs, installs — our Denver plumbers do it all." Nobody searches "leaks clogs" or
  "clogs installs"; they are adjacent list items, not phrases. (The Hour 24 spec banned exactly this:
  "Real word order only — jumbled salad ('cakes Austin bakery') is banned.")
- Homepage pastes: "pastries baked" — reversed word order from the H1 "Fresh bread, pastries baked daily"
  (people search "baked pastries" / "fresh pastries", not "pastries baked").

Smallest fix (same place as Defect 1, inside `kwPagePhrases`): split the word stream into clauses on
`, ; : — –` (and sentence ends) and only pair words inside one clause — a comma-list item can then never
pair with the next item. Re-check target: no phrase in any probed state is two list items joined, and
the slug paste keeps its clean five ("leak repairs Denver", "plumbing services Denver",
"licensed plumbers Denver", "Example Plumbing Denver", "plumber Denver").

## What PASSED — checklist by item

1. **Block present, order right.** Dashboard order in `dashBody` HTML: history (idx 4116) < AI (4946) <
   keywords (12432); `orderOk: true` in every probed state. Block renders after demo unlock.
2. **Five phrases / order — FAIL** (Defects 1–2 above). Sample is 5 items but wrong item 1 and wrong order;
   three states show 4.
3. **Tracing — FAIL for phrase 1** (Defect 1: "celebration birthday" is a seam artefact, not a page phrase).
   Everything else traces word-by-word: "birthday cakes" → cleaned topic from slug `birthday-cakes`;
   "Sunrise Bakery" → business name; "bakery" → schema type `Bakery`; "Austin" → schema city;
   "daily bread" → body ("From daily bread to…"). "ordering" verb only for food/store types (bakery → "ordering
   daily bread"); plumber pastes correctly use "looking for".
4. **Page labels honest — PASS.** Sample: all five lines say "your birthday-cakes page" (never "your homepage").
   Homepage pastes: "your homepage". No-URL paste: "this page should say it." Slug paste:
   "your plumbing-services page".
5. **No invented numbers — PASS.** The "We don't know how many people search these phrases — no tool on this
   page can count searches, and any number here would be made up. These are phrases a new site can aim at
   first because they say exactly what you do and where you are." line is present verbatim in every
   non-empty state. Only digits in the block are the 1–5 list numbers and the "$49 once" footer note.
   No volume/difficulty/ranking/visitor/"searches a month" number anywhere.
6. **States — PARTIAL.** (a) Homepage no city: phrases without city ✓ + town line verbatim
   ("We don't know where you are from this page — add your town to your homepage and re-check, and these
   phrases get stronger.") ✓ + "your homepage" ✓ — but only 4 phrases (Defect 2). (b) No topic AND no city:
   honest empty state verbatim ("We couldn't tell from your page what you sell or where, so we can't suggest
   phrases yet — fix the title and main headline first, then re-check.") with NO phrases ✓, and the same
   empty state correctly replaces the sample block in the same page load (stale-clear test ✓).
   (c) City with no topic: phrases from name/type/city only ✓ — but only 4, two of them salad (Defects 2–3).
7. **Builds 1–2 intact — PASS.** Build 1: "Your score over time", 1 dot, "Saved on this device only…"
   line, history under `sqc-history-v1` key `sunrisebakery.example/birthday-cakes`, never "undefined";
   survives reload. Build 2: Door "Not checked here" line on sample/paste audits (correct — no live
   robots.txt read); exactly one "For AI assistants:" line on each of the 7 fix cards, none on check rows
   or dashboard rows; Answer log save → "First time named — 16 Dec 2026. ChatGPT named you for
   'Where can I find birthday cakes in Austin?'" + dated line, survives reload, per-website.
   Sample questions still 5 clean ones incl. "Is there a bakery in Austin open now?".
8. **Unchanged — PASS.** Sample 60/100 Grade C; 2 free fixes +6 (Day 1, ~10 min) / +8 (Day 2, ~15 min),
   "worth about +14 points … from 60 to about 74"; $49 wording verbatim ("$49 once. No subscription,
   no trial, no card stored, no auto-renewal"); 53/14/18/15 strip present; one link box (`#siteUrl`);
   9 Learn SEO lessons (titles listed in results.json); warm look intact (desktop + mobile block
   screenshots viewed: `05-desktop-keywords-block.png`, `06-mobile-keywords-block.png`);
   7-day plan heading + hand-off panel untouched; reviews honest ("No reviews yet").
9. **Technical — PASS.** 390px mobile 0px horizontal overflow, no clipped text in the keywords block,
   no console errors, no page errors (both viewports). Desktop + mobile screenshots viewed.
   (Note: in the mobile *element* screenshot the sticky "Check my site — free" bar overlaps the block —
   that is a capture artefact of element screenshots with a fixed bar, not counted; the full-page mobile
   run found 0px overflow and no clipped keywords text.)

## Re-check targets after the fix

1. Sample: exactly "daily bread Austin", "birthday cakes Austin", "celebration cakes Austin",
   "Sunrise Bakery Austin", "bakery Austin" in that order.
2. Every non-empty state (sample, homepage no-city, city-no-topic, slug, Maple): exactly five phrases.
3. No phrase is a seam pair or two list items joined — re-run the city-no-topic and homepage pastes
   and read every phrase aloud as a search.
4. Regression sweep: items 1, 4–9 above (order, labels, verbatim lines, Builds 1–2, unchanged, 390px).
5. Public link: still PENDING — do not re-share until Ayoub says go live (2026-12-16 17:44 decision stands).
