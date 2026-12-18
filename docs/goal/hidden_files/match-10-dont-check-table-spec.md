# Spec — Match #10: "What we don't check" full table

**Queue item:** gap-map §3 #10 ("'What we don't check' full table"), map row A7.
**Artifact:** `seo-quick-check` (live v76 at spec time; mirror `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,433 lines, modified 2026-12-17 12:46).
**Status:** SPEC-ONLY. Do NOT edit the artifact. The artifact is locked — Hour 42 Checker sign-off not yet posted. Apply in a free window, in queue order, after Team A's #2 is dual-signed or when Team A announces nothing.
**Size:** SMALL. Static copy only. No JS, no fetch, no score change.

---

## 1. WHAT + exact copy

The Hour 33 one-liner grows into a small published table. Today the second honesty line (line 1323) says, in one sentence, that the audit doesn't check rankings, traffic or backlinks. The table says the same thing in full — five things, each "No", with where to look instead — so a visitor never has to guess what the score does and doesn't mean.

**Exact copy — our own plain-English words, no copied competitor text:**

- Table heading: `What this audit doesn't check`
- Table intro (one line under the heading): `Five things this score can't see — and where to check each one free, yourself.`
- Table columns: `What` | `Does this audit check it?` | `Where to look instead`
- Rows (verbatim):

| What | Does this audit check it? | Where to look instead |
|---|---|---|
| Your rankings — where you appear in Google | No | Google Search Console, free — it shows which searches your pages appear in, once people start visiting. |
| Your traffic — how many visitors you get | No | Google Search Console, free — it shows clicks, once people start visiting. |
| Your backlinks — who links to you | No | A backlink checker — this page doesn't have one. |
| Whether your writing is good | No | Ask a real reader. No one-link check can judge writing honestly. |
| Whether AI assistants mention you | No | Ask ChatGPT, Claude or Perplexity yourself, then write down what they say — the dashboard below has a log for exactly that. |

- Closing line under the table (verbatim): `Everything above is free to check yourself. Nothing here needs an account with us — there isn't one.`

**Copy rules:**
- Every row says "No" — never "partly", never "soon", never "with the $49 report". The $49 file does not check these things either, and the table must never imply it does.
- "Where to look instead" names only free, real places the owner can open themselves. Search Console is free (the page already says so, line 1323, and Learn lesson 5 teaches it, lines 1860–1887). The backlink row honestly says this page doesn't have one — do not name a backlink tool we have not verified.
- The AI-mentions row points at the dashboard's own answer log ("Does AI name you?", line 4204) — the honest static version the page already has — and at asking the assistants directly. It never claims the tool asked them.
- No competitor names, no copied Site SEO AI Audit wording. The shape (a published "does not measure" table) is the inspiration; the words are ours.
- No numbers, no volumes, no invented data. No check count is repeated in the table (the static first honesty line says "27 checks" while the rendered audit says 26 — the table does not touch that and does not quote a count).

---

## 2. PLACEMENT (grounded anchors, live v76)

The table is a **small static block directly after the third honesty line, before `#thinPageLine`** — it sits beside the honesty lines it grows from, inside the same results block, so the owner reads it as part of the score's own honesty, not as a footer afterthought.

**Exact anchors (verified by grep in the live v76 mirror):**

- Honesty lines: line 1322 (first, `id="honestyLine"`), line 1323 (second — the Hour 33 line this table grows from: `This audit doesn't check your rankings, traffic or backlinks. A brand-new site has none of those yet — those numbers live in Search Console, free, once people start visiting.`), line 1324 (third).
- `#thinPageLine` is line 1325 (`<p class="score-honesty-line" id="thinPageLine" hidden></p>`).
- **Insert the table between line 1324 and line 1325** — after the third honesty line, before `#thinPageLine`.

**Markup shape (follow the page's existing plain-table pattern; reuse existing classes only):**

```html
<div class="dont-check" id="dontCheck">
  <h3>What this audit doesn't check</h3>
  <p class="sub">Five things this score can't see — and where to check each one free, yourself.</p>
  <table>
    <tr><th>What</th><th>Does this audit check it?</th><th>Where to look instead</th></tr>
    <tr><td>Your rankings — where you appear in Google</td><td>No</td><td>Google Search Console, free — it shows which searches your pages appear in, once people start visiting.</td></tr>
    <tr><td>Your traffic — how many visitors you get</td><td>No</td><td>Google Search Console, free — it shows clicks, once people start visiting.</td></tr>
    <tr><td>Your backlinks — who links to you</td><td>No</td><td>A backlink checker — this page doesn't have one.</td></tr>
    <tr><td>Whether your writing is good</td><td>No</td><td>Ask a real reader. No one-link check can judge writing honestly.</td></tr>
    <tr><td>Whether AI assistants mention you</td><td>No</td><td>Ask ChatGPT, Claude or Perplexity yourself, then write down what they say — the dashboard below has a log for exactly that.</td></tr>
  </table>
  <p>Everything above is free to check yourself. Nothing here needs an account with us — there isn't one.</p>
</div>
```

Notes on the markup:
- Static HTML only. No JS, no render function, no dynamic count. The table is identical on the sample audit and on every live audit.
- The table is visible on every rendered audit (same as the honesty lines) — it is not hidden behind a fold or a click.
- Styling: reuse existing classes only (`.sub`, plain table styling if the page has one — Builder to check; if none exists, plain unstyled table with the page's existing text styles). No new CSS file, no new colour, no new font. Warm look stays. At 390px the table must wrap or stack without horizontal overflow — Builder to verify (§5 target 4); if the page has no table style, the Builder may add the smallest plain stacking style for narrow screens only, and the Checker must verify it adds no overflow.
- ID: one new id only — `#dontCheck`. Nothing reuses an existing id.
- **Placement note for the Builder:** the #7 GEO card is also specced to sit after the honesty lines (after `#thinPageLine`, line 1325, before "What happens next", line 1329). If #7 lands first, this table still goes between lines 1324 and 1325 — above the GEO card. The two do not overlap: table first (1324→1325), GEO card second (after 1325). Apply order decides nothing here; both anchors are exact strings.

**Why this spot and not the FAQ or the Good-to-know fold:**
- The FAQ already has "What can't this audit see?" (line 1652), whose answer points at the Good-to-know fold "What this score can — and can't — tell you" (line 1374). That fold (lines 1374–1380) already lists, in prose, that the score can't see rankings, backlinks, indexing or speed, and tells the owner to check Search Console and PageSpeed Insights free. The table does not replace or reword the fold or the FAQ — it is the same honesty, in the place the owner is already reading the score's limits: directly under the honesty lines. The FAQ answer stays as it is.
- Placing it after the third honesty line keeps all three honesty lines (1322–1324) together and verbatim above it.

---

## 3. BEHAVIOUR

- None. Static copy. The table renders identically on the sample and on live audits, on desktop and at 390px.
- It does not read the audit, the URL, or any storage. It does not change with the score.
- It does not link anywhere. The "where to look instead" column names places in plain words; it does not hyperlink them (no link is needed — Search Console is named in Learn lesson 5 with setup steps, and the dashboard log is on this page).

---

## 4. UNTOUCHED (must not change in this build)

- **The three honesty lines** — lines 1322–1324 verbatim, in place. The table sits after them; it does not replace, reword or merge with any of them. In particular the second line (Hour 33, line 1323) stays exactly as it is — the table grows from it, it does not absorb it.
- **`#thinPageLine`** — line 1325 (Hour 41). Verbatim, in place, still conditional (`wc<40`, JS line 3232).
- **Good-to-know fold "What this score can — and can't — tell you"** — line 1374, items lines 1375–1380. Verbatim. The table is a second telling of the same honesty, not a replacement.
- **FAQ "What can't this audit see?"** — line 1652, answer lines 1653–1654. Verbatim. It still points at the fold; no new pointer to the table is added (the table sits where the owner already is).
- **$49 card** — `#orderCard` lines 1476–1491, `#btnUnlock` line 1489, fineprint line 1490. Wording and position unchanged. The table never mentions the $49 report and never implies it checks these things.
- **Score, weights, checks, fixes, dashboard, Learn, drafter, sitemap row, robots.txt tester** — untouched. This is a static copy insertion only.
- **One-link rule** — no new input of any kind.

---

## 5. CHECKER TARGETS (apply hour)

1. **Table present, five rows:** heading, intro, five rows with "No" in every row, closing line — all verbatim (§1), rendered on the sample audit and on a live audit, directly after the third honesty line and before `#thinPageLine`.
2. **Honesty lines verbatim:** lines 1322–1324 byte-identical to v76; `#thinPageLine` still conditional and still hidden on the sample (sample has 600+ words — verify it stays hidden).
3. **Fold + FAQ unchanged:** Good-to-know fold (line 1374) and FAQ "What can't this audit see?" (line 1652) byte-identical.
4. **390px, 0px overflow:** the table wraps/stacks at 390px with no horizontal overflow; desktop unchanged.
5. **No console errors** on load and on sample audit.
6. **Sample intact:** Sunrise Bakery still 60/100, Grade C, 7 fixes free.
7. **$49 card unchanged:** wording, position, `#btnUnlock` behaviour identical to v76.
8. **No other diff:** the edit adds only the static table block between the two anchor lines. No JS, no CSS beyond (at most) a minimal narrow-screen table style, no other copy changed.
9. **No $49 implication:** grep the table for "$49", "report", "unlock", "full report" — zero hits. The table never suggests paying checks these things.

---

## 6. EXPLICITLY NOT BUILT

- No "Yes" row, no "partly" row, no "with the $49 report" row — every row is "No".
- No links in the table (no Search Console hyperlink, no backlink-tool link, no dashboard anchor link).
- No new honesty line, no rewording of any existing honesty line, fold or FAQ answer.
- No dynamic content — the table never reads the audit, the URL, or storage.
- No page-speed row (the fold already covers speed at line 1379; the gap-map's five rows are the table — speed is not added, to keep the table to what A7 lists).
- No change to any other queue item (#2–#9, #11–#14).

---

## 7. CONFLICT CLAUSE

- **Superseded if built first:** if the hourly team or another Phase 2 team publishes a "doesn't check" table before this spec is applied, this spec is superseded — compare the two tables, keep the honest one (all "No", no $49 implication), and record which shipped. Do not build a second table.
- **Artifact lock:** do not apply while an hourly build is in flight or the board shows the artifact locked. Apply only in a free window, one change at a time, with TWO independent Checker sign-offs (Team C rule, Ayoub 12:48) before the next queue item starts.
- **Scope:** if Ayoub picks a scope that excludes this item (gap-map §8), it waits.

---

## Appendix — grounded anchors (live v76, verified by grep)

| Anchor | Location in `~/workspace/ts-spaces/seo-quick-check/index.html` |
|---|---|
| Honesty lines (3) | lines 1322–1324 (second line = Hour 33, line 1323) |
| `#thinPageLine` | line 1325; JS condition line 3232 (`wc<40`) |
| Insert point: after line 1324, before line 1325 | — |
| "What happens next" opens | line 1329 |
| Good-to-know fold "What this score can — and can't — tell you" | line 1374; items lines 1375–1380 |
| FAQ "What can't this audit see?" | line 1652; answer lines 1653–1654 |
| Learn lesson 5 (Search Console + sitemap) | lines 1860–1887 |
| Dashboard AI log ("Does AI name you?") | line 4204 |
| `#orderCard` / `#btnUnlock` / fineprint | lines 1476–1491 / 1489 / 1490 |
| `#dashboard` | line 1437 |
| `SAMPLE_URL` | line 5228 |
