# Spec — Match #12: "See what Google itself says" pointer (dashboard line)

**Queue item:** gap-map §3 #12 ("'See what Google itself says' pointer (dashboard line)"), map row C8.
**Artifact:** `seo-quick-check` (live v76 at spec time; mirror `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,433 lines, modified 2026-12-17 12:46).
**Status:** SPEC-ONLY. Do NOT edit the artifact. The artifact is locked — Hour 42 Checker sign-off not yet posted. Apply in a free window, in queue order, after Team A's #2 is dual-signed or when Team A announces nothing.
**Size:** SMALL. One dashboard line + two plain directions. Static copy in the dashboard render. No fetch, no connection, no data claimed, no score change.

---

## 1. WHAT + exact copy

One line at the end of the dashboard pointing the owner at their own free first-party proof — the numbers this tool cannot see, in the owner's own accounts. The audit cannot read Search Console, cannot read ChatGPT, and cannot see AI traffic (gap-map §5 rule 3: never present unobserved AI mentions as measured). So instead of claiming the data, the dashboard tells the owner exactly where to look at it themselves.

**Exact copy — our own plain-English words, no copied competitor text:**

- Block heading: `See what Google itself says`
- Intro line (verbatim): `This tool can't see your visitors, your rankings, or whether AI assistants mention you — those numbers live in your own free accounts, not here.`
- Direction 1 — Search Console (verbatim): `Google Search Console (free, your own account) has a Generative AI report — it shows clicks from AI Overviews and AI Mode. It was added on 1 December 2026, so it only covers visits since then.`
- Direction 2 — OpenAI Business Hub (verbatim): `OpenAI's Business Hub (beta, from 10 November 2026) shows when ChatGPT mentions your site and what people clicked.`
- Closing line (verbatim): `We don't read any of this — open your own accounts and look. If the numbers are empty, your site is just new; check again in a few weeks.`

**Copy rules:**
- Directions only — no data claimed, no connection, no account, no API key, no "connect Search Console" button, no link. The owner opens their own accounts themselves.
- Dates are the gap map's verified dates (Search Console AI report 1 Dec 2026; OpenAI Business Hub beta 10 Nov 2026) — quoted as facts about the services, not as our data. Do not update the dates without re-verifying them.
- Never say "your AI traffic is…" or any number. Never say "Google says you rank…". The honest sentence is the intro line: the tool can't see these numbers.
- "If the numbers are empty, your site is just new" — the only reassurance, and it is about newness, not a promise of future traffic.
- No competitor names (Traffic Doctor is the gap-map match for the shape — not named on the page), no copied wording.

---

## 2. PLACEMENT (grounded anchors, live v76)

The block is **the last block in the dashboard body** — after the three existing dashboard solutions, so the owner reads it after history + guard, the AI checker, and first keywords, as the "and for the numbers we can't see, look here" step.

**Exact anchors (verified by grep in the live v76 mirror):**

- Dashboard HTML: `#dashboard` line 1437, `<div id="dashBody"></div>` line 1440.
- Dashboard assembly (in `renderFree`, lines 3724+, assembly at lines ~4528–4530):
  ```js
  html+=historyBlockHtml(st.url);
  html+=aiBlockHtml(st);
  html+=keywordsBlockHtml(st);
  $("dashBody").innerHTML=html;
  ```
  - `historyBlockHtml` — "Your score over time" block, defined line 3819.
  - `aiBlockHtml` — "Does AI name you?" block, defined line 4204.
  - `keywordsBlockHtml` — "Your first keywords" block, defined line 4419.
- **Insert one line after the `keywordsBlockHtml` line and before `$("dashBody").innerHTML=html;`:**
  ```js
  html+=gscPointerHtml();
  ```
  with a small new function `gscPointerHtml()` beside the other three block builders, returning the static block below.

**Markup shape (follow the dashboard's existing block pattern — `history-block`, `ai-block`, `kw-block`):**

```html
<div class="gsc-pointer"><h4>See what Google itself says</h4>
<p>This tool can't see your visitors, your rankings, or whether AI assistants mention you — those numbers live in your own free accounts, not here.</p>
<p>Google Search Console (free, your own account) has a Generative AI report — it shows clicks from AI Overviews and AI Mode. It was added on 1 December 2026, so it only covers visits since then.</p>
<p>OpenAI's Business Hub (beta, from 10 November 2026) shows when ChatGPT mentions your site and what people clicked.</p>
<p>We don't read any of this — open your own accounts and look. If the numbers are empty, your site is just new; check again in a few weeks.</p></div>
```

Notes on the markup:
- Static HTML returned by `gscPointerHtml()` — no data, no fetch, no parameters. It renders on every dashboard (sample and live audits alike), because it points at the owner's own accounts, not at the audited page.
- Styling: reuse the dashboard's existing block styles (same heading + paragraph pattern as `history-block` / `ai-block`). No new CSS file, no new colour, no new font. Warm look stays.
- No new id is required; if the Builder adds one, it must be unique (suggested `gscPointer` on the wrapping div — grep first; no `gscPointer` exists on the page today).
- The block is inside `#dashBody`, so it is visible on load with the free dashboard (no $49 tap, no unlock).

**Why the end of the dashboard and not the results area:**
- The dashboard is where the owner returns — history, the AI log, the keywords. The pointer belongs with the watching: it tells the owner where the numbers they can't see here live. The results area already has the honesty lines (1322–1324) and the #10 "What we don't check" table saying the same limits; the dashboard line is the action that follows from them ("go look yourself"), not a repeat of the table.
- The #10 table's AI-mentions row already points at the dashboard's answer log; this block is the other half of that pointer (the log records what the owner asked; this block says where the real numbers live).

---

## 3. BEHAVIOUR

- None beyond rendering. The block is static text inside the dashboard render. It does not fetch, does not read storage, does not change with the audit, the score, or the URL.
- It renders on the sample dashboard and on every live dashboard.
- No button, no link, no input. The owner leaves the page to open their own accounts — nothing on this page opens them.

---

## 4. UNTOUCHED (must not change in this build)

- **Dashboard blocks** — history + guard (`historyBlockHtml`, line 3819; guard lines 3852–3873), AI checker (`aiBlockHtml`, line 4204 — door + signals + manual answer log), first keywords (`keywordsBlockHtml`, line 4419 — 5 winnable phrases, no invented volumes). Order and content unchanged; the pointer is appended after them, nothing inside them moves.
- **Dashboard storage** — `HISTORY_KEY "sqc-history-v1"` (line 2995), `auditState.fixed` checkboxes. Untouched. The pointer reads and writes no storage.
- **Honesty** — the pointer never claims the tool read Search Console, ChatGPT, or any AI traffic. The AI checker already says this honestly (line ~4212: "We can't see what AI assistants actually answer — they don't report back to this page.") — the pointer agrees with it and does not reword it.
- **$49 card** — `#orderCard` lines 1476–1491, `#btnUnlock` line 1489, fineprint line 1490. Wording and position unchanged. The pointer never mentions the $49 report.
- **Score, weights, checks, fixes, Learn, drafter, sitemap row, robots.txt tester, honesty lines, #10 table** — untouched.
- **One-link rule** — no new input of any kind. No email capture, no account, no signup.
- **Sample audit** — Sunrise Bakery, 60/100, Grade C (`SAMPLE_URL` line 5228). The pointer renders on the sample dashboard unchanged.

---

## 5. CHECKER TARGETS (apply hour)

1. **Block present, last in dashboard:** "See what Google itself says" renders as the last block in `#dashBody` on the sample and on a live audit — after history, AI checker and first keywords — with all five paragraphs verbatim (§1).
2. **Dashboard blocks unchanged:** history + guard, AI checker (door + signals + answer log), first keywords — content and order byte-identical to v76 apart from the appended block.
3. **No data claimed:** grep the block for any number, percentage, "your traffic", "your ranking", "you were mentioned" — zero hits. The block claims no measurement.
4. **No connection:** grep for `Search Console` API, `fetch`, `http`, `<a `, `connect`, `sign in` inside the new block — zero hits. No link, no button, no input.
5. **Dates verbatim:** "1 December 2026" and "10 November 2026" appear exactly as in §1.
6. **390px, 0px overflow:** the block wraps cleanly at 390px; desktop unchanged.
7. **No console errors** on load and on sample audit.
8. **Sample intact:** Sunrise Bakery still 60/100, Grade C, 7 fixes free.
9. **$49 card unchanged:** wording, position, `#btnUnlock` behaviour identical to v76.
10. **No other diff:** the edit adds only `gscPointerHtml()` and the one assembly line. No other function, block or line changed.

---

## 6. EXPLICITLY NOT BUILT

- No Search Console connection, no API key, no data fetch of any kind.
- No "your AI traffic" number, no rank, no clicks, no mentions presented as measured.
- No link to Search Console or to OpenAI (directions in plain words only).
- No email capture, no account, no signup, no "connect your account" step.
- No change to the AI checker, the answer log, or the "we can't see" line — the pointer agrees with them, it does not replace them.
- No change to any other queue item (#2–#11, #13–#14).

---

## 7. CONFLICT CLAUSE

- **Superseded if built first:** if the hourly team or another Phase 2 team adds a Search Console / AI-report pointer before this spec is applied, this spec is superseded — compare the two, keep the honest one (directions only, no data claimed, no connection), and record which shipped. Do not build a second pointer.
- **If the dates change:** if Search Console or OpenAI rename or move these reports, the copy needs a fresh verification before apply — do not guess a new menu path or date. The Builder re-verifies the two dates at apply time; if either is stale, the line is dropped or corrected on the board, not guessed.
- **Artifact lock:** do not apply while an hourly build is in flight or the board shows the artifact locked. Apply only in a free window, one change at a time, with TWO independent Checker sign-offs (Team C rule, Ayoub 12:48) before the next queue item starts.
- **Scope:** if Ayoub picks a scope that excludes this item (gap-map §8), it waits.

---

## Appendix — grounded anchors (live v76, verified by grep)

| Anchor | Location in `~/workspace/ts-spaces/seo-quick-check/index.html` |
|---|---|
| `#dashboard` / `#dashBody` | lines 1437 / 1440 |
| Dashboard assembly (history → AI → keywords) | lines ~4528–4530 |
| `historyBlockHtml` ("Your score over time") | line 3819 |
| `aiBlockHtml` ("Does AI name you?") | line 4204 |
| AI checker "we can't see" line | line ~4212 |
| `keywordsBlockHtml` ("Your first keywords") | line 4419 |
| `renderFree` | line 3724 |
| `HISTORY_KEY "sqc-history-v1"` | line 2995 |
| Honesty line 2 (Search Console, free) | line 1323 |
| Learn lesson 5 (Search Console) | lines 1860–1887 |
| `#orderCard` / `#btnUnlock` / fineprint | lines 1476–1491 / 1489 / 1490 |
| `SAMPLE_URL` | line 5228 |
