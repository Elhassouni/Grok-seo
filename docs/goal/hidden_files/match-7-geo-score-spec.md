# Spec — Match #7: Per-page GEO score, formula printed (second number)

**Queue item:** gap-map §3 #7 ("Per-page GEO score with the formula printed"), map row A2.
**Artifact:** `seo-quick-check` (live v76 at spec time; mirror `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,433 lines, modified 2026-12-17 12:46).
**Status:** SPEC-ONLY. Do NOT edit the artifact. The artifact is locked — Hour 42 Checker sign-off not yet posted (board: window shut until it posts). This spec is ready to apply in a free window after the lock lifts, in queue order, after Team A's #2 is dual-signed or when Team A announces nothing.
**Size:** MEDIUM. Rubric + per-engine readiness from data already read. No new fetch, no new input, no score change to the 0–100 SEO score.

---

## 1. WHAT + exact copy

A separate "How citable is this page to AI?" score, 0–100, with its formula printed underneath. It is a **SECOND number** — never mixed into the 0–100 SEO score, never changing the weights 53/14/18/15, never changing any check, fix or grade. It answers one question a brand-new owner asks after the audit: *can an AI assistant quote this page?*

**What it scores — five categories, only from data the audit already read:**

| # | Category (points) | Data it reads (already in `analyze()`) |
|---|---|---|
| 1 | Words AI can quote — 30 | Word count + topic coverage checks (G3 rows, lines 3112–3116) |
| 2 | The door is open — 25 | AI search crawlers in robots.txt (`aiRobots`, lines 3021–3054) |
| 3 | Headings say the topic — 15 | H1 + H2 checks (G2 rows, lines 3104–3108) |
| 4 | Business details labelled — 15 | Schema state (`schemaRow`, `schema.state`: `"valid"` / `"invalid"` / `"missing"`, lines 2662–2710) |
| 5 | Title & description say the topic — 15 | Title-topic + description-topic checks (G2 rows, lines 3091–3093, 3101–3102) |

Total: 30 + 25 + 15 + 15 + 15 = **100**. The formula is printed on the card, verbatim, so the owner can see where every point came from.

**What it does NOT score:**
- **llms.txt — not checked, worth nothing, shown as a separate row outside the 100.** The audit does not read `/llms.txt` today (grep: `llms.txt` appears only in Learn copy, lines 2010, 2365, and the Good-to-know fold, line 1388 — no fetch, no check). The card says so plainly instead of inventing a verdict. When queue #4 (llms.txt generator + verdict) lands, this row can become a scored category — until then it is "not checked", never a guessed number.
- **Block-level citability — NOT included, said plainly on the card.** It needs an LLM to judge which paragraph an assistant would quote (gap-map A2). No tool on this page can judge that honestly.

**Copy — our own plain-English words, no copied competitor text:**

- Card heading: `How citable is this page to AI?`
- Card sub-line (directly under the heading): `A second number — it never changes your 0–100 SEO score above. It says whether an AI assistant can find, read and quote this one page.`
- Score line: `[N] out of 100` (same "out of 100" shape as `#scoreNum`, line 1283)
- Formula line (printed under the score, verbatim): `Words AI can quote 30 + The door is open 25 + Headings say the topic 15 + Business details labelled 15 + Title & description 15 = 100`
- Per-category lines (each shows its points, e.g.): `Words AI can quote — 30 of 30`, `The door is open — 25 of 25`, and so on, with one plain sentence each (see §3 rubric for the sentence per outcome).
- llms.txt row (outside the 100, verbatim): `Your llms.txt file — not checked. This audit doesn't read that file, so it gives no points either way.`
- Block-level line (verbatim): `This score doesn't judge which paragraph an assistant would quote — that takes a person reading it, not a one-link check.`
- Per-engine readiness (three lines under the score, plain names only — the same plain names the Hour 23 badge uses, line 2957):
  - `ChatGPT search — allowed in` / `ChatGPT search — blocked`
  - `Claude search — allowed in` / `Claude search — blocked`
  - `Perplexity search — allowed in` / `Perplexity search — blocked`
- Not-checked state (sample audit, or robots.txt unreadable — verbatim): `Some parts couldn't be checked on this page — run the audit on your live link to see your number.`
- Honest limit line (verbatim, on the card): `A high number here doesn't mean an assistant will quote you — it means it can. Whether it does is decided by the assistant, every time it answers.`

**Copy rules:**
- Never call it a "GEO score" in customer-facing copy without the plain words beside it — the heading is the plain question, the word GEO never appears on the card. (The gap-map's "GEO" is the internal name; customers get the question.)
- Never promise a citation, a mention, or a ranking. The limit line above is mandatory.
- No competitor names, no copied SEOmator wording, no "like the GEO audit" anywhere. SEOmator's per-page GEO score is waitlist-only, NOT live (gap-map §7) — do not copy it as shipped.
- No volumes, no percentages presented as measured traffic, no invented numbers. Every point comes from the rubric in §3, computed from checks already on the page.

---

## 2. PLACEMENT (grounded anchors, live v76)

The card is a **new block inside the results area, after the honesty lines and before the "What happens next" strip** — it sits with the score it relates to, and the three honesty lines stay together above it.

**Exact anchors (verified by grep in the live v76 mirror):**

- The score-how `<details>` closes at line 1321 (`</details>`); the three honesty lines are lines 1322–1324; `#thinPageLine` is line 1325 (`<p class="score-honesty-line" id="thinPageLine" hidden></p>`).
- The "What happens next" block opens at line 1329 (`<div class="what-next" aria-labelledby="what-next-h">`).
- **Insert the new card between line 1325 and line 1329** — after `#thinPageLine`, before `<div class="what-next" …>`.

**Markup shape (follow the page's existing card pattern, e.g. `.cat-scores` at lines 1297–1301):**

```html
<div class="geo-card" id="geoCard">
  <h3>How citable is this page to AI?</h3>
  <p class="sub">A second number — it never changes your 0–100 SEO score above. It says whether an AI assistant can find, read and quote this one page.</p>
  <p class="geo-score"><span id="geoScoreNum">–</span><span> out of 100</span></p>
  <p class="geo-formula">Words AI can quote 30 + The door is open 25 + Headings say the topic 15 + Business details labelled 15 + Title &amp; description 15 = 100</p>
  <ul id="geoCats"></ul>
  <ul id="geoEngines"></ul>
  <p class="geo-note">Your llms.txt file — not checked. This audit doesn't read that file, so it gives no points either way.</p>
  <p class="geo-note">This score doesn't judge which paragraph an assistant would quote — that takes a person reading it, not a one-link check.</p>
  <p class="geo-note">A high number here doesn't mean an assistant will quote you — it means it can. Whether it does is decided by the assistant, every time it answers.</p>
</div>
```

Notes on the markup:
- The card renders only as part of a rendered audit result (same as `#catScores`, line 1300, and the honesty lines) — it is filled by `renderResults`/`analyze()` from data already computed, never from a new fetch.
- `#geoCats` lists the five categories with points earned and one plain sentence each (§3). `#geoEngines` lists the three per-engine lines. Both are rendered by JS from `aiRobots` / `checks` / `schema` — no new HTML per site.
- Styling: reuse existing classes only — `.cat-scores` pattern, `.sub`, plain paragraphs. No new CSS file, no new colour, no new font. Warm look stays (dotted paper, coral/marigold/teal/plum — never dark futuristic 3D). If the Builder needs one new class for the card, it must be a plain card style only.
- IDs: all new and unique — `#geoCard`, `#geoScoreNum`, `#geoCats`, `#geoEngines`. Nothing reuses an existing id.

**Why this spot and not the dashboard:**
- The dashboard (`#dashboard`, line 1437) already holds three solutions (history + guard, AI checker, first keywords). The GEO score is a score, not a dashboard job — it belongs next to the score it explains, in the results flow, where the "How your score is worked out" strip (line 1303) already teaches the owner to read a formula.
- Placing it after the honesty lines keeps the three honesty lines (1322–1324) and `#thinPageLine` (1325) together and verbatim, and keeps "What happens next" (1329) as the next thing the owner reads.

---

## 3. BEHAVIOUR (rubric — exact points, from data already read)

The GEO score is computed in `analyze()` from values already in scope. No new fetch, no new `readPage` call, no new robots.txt or sitemap call. Each category is scored from the check statuses the audit already computed (`checks` array, line 3004) plus `aiRobots` (lines 3021–3054) and `schema` (line 3082, `schema.state`).

**Rubric (Builder: implement exactly this; Checker: recompute by hand from the audit on screen):**

| Category | Points | Rule (from data already read) |
|---|---|---|
| 1. Words AI can quote | 30 / 15 / 0 | "Substantial content" row passes (600+ words) AND "Page text covers the topic" passes → **30**. Either one is warn (300–599 words, or topic only partly covered) → **15**. "Short page" fails (under 300 words) or topic barely mentioned → **0**. Sentence shown: pass — `Your page has enough words, about one thing, for an assistant to quote.`; partly — `Your page says something, but an assistant has little to quote yet — write more about the one thing you sell.`; fail — `There is almost nothing here for an assistant to quote — write what you sell first.` |
| 2. The door is open | 25 / 15 / 5 / 0 / not checked | From `aiRobots.blocked` (tokens OAI-SearchBot, Claude-SearchBot, PerplexityBot; plain names line 2957). All three allowed → **25**. One blocked → **15**. Two blocked → **5**. All three blocked → **0**. `aiRobots.state` is `"notchecked"` (sample) or `"unreadable"` (robots.txt couldn't be read) → category shows **"Not checked"** and the total shows the not-checked state (§1), never a guessed total. Sentence shown: all allowed — `ChatGPT search, Claude search and Perplexity search can all read this page.`; blocked — `[plain names of blocked crawlers] can't read this page yet — check your robots.txt file.` (same plain-name list the Hour 23 badge builds, lines 3042–3044). |
| 3. Headings say the topic | 15 / 8 / 0 | H1 matches the topic AND 2+ H2 subheadings → **15**. H1 matches OR H2s present → **8**. No H1, or H1 doesn't match and no H2s → **0**. Sentence shown: pass — `Your main heading and subheadings tell an assistant what this page is about.`; partly — `Your headings say something, but not clearly enough for an assistant to follow.`; fail — `An assistant can't tell from your headings what this page is about.` |
| 4. Business details labelled | 15 / 8 / 0 | `schema.state === "valid"` → **15**. `"invalid"` (code present but broken) → **8**. `"missing"` (no schema at all) → **0**. Sentence shown: valid — `Your business details are labelled for Google and AI — name, what you do, and when you're open.`; invalid — `Your business-details code is there but broken, so Google and AI can't read it.`; missing — `Nothing on this page labels your business details for Google or AI.` |
| 5. Title & description say the topic | 15 / 8 / 0 | Title says the topic AND description mentions the topic → **15**. One of the two → **8**. Neither → **0**. Sentence shown: pass — `Your title and description both say what this page is about.`; partly — `One of your title or description says the topic — the other doesn't.`; fail — `Neither your title nor your description says what this page is about.` |

**Total and states:**
- Total = sum of the five categories (max 100). Shown as `[N] out of 100` in `#geoScoreNum`.
- If the door category is "not checked" (sample audit, or robots.txt unreadable), the total is NOT shown as a number: `#geoScoreNum` shows `–` and the not-checked line (§1) appears instead. The other four categories still show their points — only the total waits for a live audit. This matches the robots.txt tester's own sample behaviour (lines ~4049–4052: "this is the sample… Run the check on your live website link").
- The score never feeds back into the 0–100 SEO score, the grade pill, the area shares (`roundedShares`, lines 3245–3250), the 7 fixes, or either report file. It is computed after the SEO score and written only into `#geoCard`.
- Per-engine readiness (`#geoEngines`): three lines, from `aiRobots.blocked` — `ChatGPT search — allowed in` / `— blocked`, same for Claude search (Claude-SearchBot) and Perplexity search (PerplexityBot). If `aiRobots.state` is `"notchecked"` or `"unreadable"`, the three lines read `ChatGPT search — not checked`, and so on. Plain names only, never the token alone (the Hour 23 badge pattern, lines 2957, 3203).
- The card does not change on re-check except by re-running the same rubric on the new audit — it is recomputed fresh each time `analyze()` runs, like `#catScores`.

---

## 4. UNTOUCHED (must not change in this build)

- **The 0–100 SEO score, weights and grade** — `53 + 14 + 18 + 15 = 100` (line 1780), `scoreHowLine` (line 1303, JS lines 3245–3250), `#catScores` (line 1300), grade pill, points-won-back on fixes. The GEO number is written only into `#geoCard`; no weight, no share, no grade changes.
- **All 26–27 check rows** — `analyze()` lines 3010–3141. No row added, removed, reworded or reweighted. The GEO rubric reads their statuses; it does not change them.
- **Honesty lines** — lines 1322–1324 verbatim, `#thinPageLine` line 1325 (Hour 41). The card sits after them, it does not replace or reword any of them.
- **AI row + Hour 23 badge/card** — lines 3013–3055 (AI row), badge line 3203, `aiFixFirst` card. Untouched; the GEO card reads `aiRobots`, it does not change the row or the badge.
- **Schema check row (Hour 22)** — line 3082. Untouched; the rubric reads `schema.state`.
- **Robots.txt tester** — rendered at lines ~4049–4055 inside `#suggestBox` (line 1465). Untouched.
- **Dashboard** — `#dashboard` line 1437: history + guard, AI checker ("Does AI name you?", line 4204), first keywords. Untouched. The GEO card is not a fourth dashboard solution.
- **$49 card** — `#orderCard` lines 1476–1491: heading `Get the full report — $49`, sub `Fix-It Report (test price)`, price line `For one website — your top fixes, written so you can do them this week.` (line 1478), `$49 once…` line, `#btnUnlock` line 1489, fineprint line 1490. Wording and position unchanged.
- **One-link rule** — no new input of any kind. The card reads data the audit already collected from the one link (`#siteUrl`, line 1241).
- **Sample audit** — Sunrise Bakery, 60/100, Grade C (`SAMPLE_URL` line 5228). The GEO card on the sample shows the not-checked state (§3) and does not change the sample score.
- **Learn lessons (21), drafter, fixes, "What happens next", FAQ, Reviews** — untouched.
- **No new fetch** — no robots.txt, sitemap, llms.txt or page fetch is added. The Microlink budget is unchanged (a live audit is usually 4 calls; this card adds zero).

---

## 5. CHECKER TARGETS (apply hour)

1. **Card present, second number only:** the "How citable is this page to AI?" card renders after the honesty lines and before "What happens next", on a live audit and on the sample. The 0–100 SEO score, weights, grade and area bars are byte-identical to v76.
2. **Formula printed verbatim:** `Words AI can quote 30 + The door is open 25 + Headings say the topic 15 + Business details labelled 15 + Title & description 15 = 100`, and the five category lines add up to the total shown.
3. **Rubric recomputed by hand:** for a live test site, the Checker recomputes all five categories from the audit on screen (word count, topic rows, robots.txt, H1/H2 rows, schema row, title/description rows) and the card's points match exactly.
4. **Per-engine lines correct:** the three lines match the site's real robots.txt (checked independently, e.g. by opening `/robots.txt`): allowed vs blocked per engine, plain names only.
5. **Not-checked state:** on the sample audit the total shows `–` with the not-checked line, the door category shows "Not checked", and the other four categories still show their points. No guessed total on the sample.
6. **llms.txt row honest:** the card says "not checked" for llms.txt, gives it no points, and no llms.txt fetch appears in the code (grep `llms.txt` in JS fetch paths returns only the existing Learn/fold mentions).
7. **No block-level claim:** the card carries the "doesn't judge which paragraph" line; no citability percentage per paragraph, no "will be quoted" promise anywhere.
8. **Sample intact:** Sunrise Bakery still 60/100, Grade C, 7 fixes free, 7-day plan.
9. **390px, 0px overflow:** the card, formula line and engine lines wrap cleanly at 390px; desktop unchanged.
10. **No console errors** on load, on sample audit, on a live audit.
11. **$49 card unchanged:** wording, position, `#btnUnlock` behaviour identical to v76.
12. **No other diff:** the edit touches only the new card HTML, its render code in `analyze()`/`renderResults`, and (if needed) one plain card style. No check row, no fetch, no score code changed.

---

## 6. EXPLICITLY NOT BUILT

- No block-level citability (needs an LLM judgement — gap-map A2, NOT BUILDABLE honestly).
- No llms.txt fetch or verdict (queue #4's job; this card says "not checked" until then).
- No per-engine score beyond allowed/blocked (no "readiness score" per engine, no ranking of engines).
- No change to the 0–100 SEO score, its weights, its grade, or any check row.
- No new input, no account, no email, no signup, no payment, no Search Console connection.
- No new fetch or Microlink call.
- No "GEO" jargon in customer copy; no competitor names or copied wording.
- No change to any other queue item (#2–#6, #8–#14).

---

## 7. CONFLICT CLAUSE

- **Superseded if built first:** if the hourly team or Team A builds a per-page AI/citability score before this spec is applied, this spec is superseded — compare the two rubrics, keep the honest one (formula printed, llms.txt not checked, no block-level claim), and record which shipped. Do not build a second GEO card.
- **Depends on #4 for one row only:** when queue #4 (llms.txt generator + verdict) lands, the llms.txt row may gain a verdict — that is #4's change, not this spec's. This spec does not fetch llms.txt.
- **Artifact lock:** do not apply while an hourly build is in flight or the board shows the artifact locked. Apply only in a free window, one change at a time, with TWO independent Checker sign-offs (Team C rule, Ayoub 12:48) before the next queue item starts.
- **Scope:** if Ayoub picks a scope that excludes this item (gap-map §8), it waits.

---

## Appendix — grounded anchors (live v76, verified by grep)

| Anchor | Location in `~/workspace/ts-spaces/seo-quick-check/index.html` |
|---|---|
| Score area `#scoreNum` / `#counts` / `#catScores` | lines 1283 / 1293 / 1300 |
| `scoreHowLine` / `scoreHowList` | lines 1303 / 1306; JS lines 3245–3250 |
| Honesty lines (3) + `#thinPageLine` | lines 1322–1325 |
| Insert point: `#thinPageLine` / `.what-next` opens | lines 1325 / 1329 |
| Weights `53 + 14 + 18 + 15 = 100` | line 1780 |
| `checks` array | line 3004 |
| AI row + `aiRobots` | lines 3013–3055; `aiRobots` 3021, 3031, 3040, 3054 |
| Plain names map (Hour 23) | line 2957 |
| v67 sitemap row | lines 3062–3068 |
| Schema row + `schemaRow` states | line 3082; `schemaRow` lines 2662–2710 (`"missing"` 2663, `"invalid"` 2667, `"valid"` ~2710) |
| Title/description/H1/H2 rows | lines 3085–3108 |
| Content rows (word count, topic) | lines 3112–3116 |
| Area groups (READ/EASY/BIZ/TRUST) | lines 3145–3154 |
| Area shares / `roundedShares` | lines 3236–3255 |
| `#freeFixes` / `#fixList` | lines 1401 / 1406 |
| `#dashboard` / `#dashBody` | lines 1437 / 1440 |
| `#suggestBox` / robots.txt tester render | lines 1465 / ~4049–4055 |
| `#orderCard` / `#btnUnlock` / fineprint | lines 1476–1491 / 1489 / 1490 |
| Audit `</section>` / `#how` opens | lines 1494 / 1497 |
| `#learn` | line 1729 |
| llms.txt mentions (Learn + fold only, no fetch) | lines 1388, 2010, 2365 |
| `SAMPLE_URL` | line 5228 |
| Public link (share text) | line 5275 |
