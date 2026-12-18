# Spec — Match #13: Jargon-free wording pass (free-tool #6)

**Queue item:** gap-map §3 #13 ("Jargon-free wording pass (free-tool #6)").
**Artifact:** `seo-quick-check` (live v76 at spec time; mirror `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,433 lines, modified 2026-12-17 12:46).
**Status:** SPEC-ONLY. Do NOT edit the artifact. The artifact is locked — Hour 42 Checker sign-off not yet posted. Apply in a free window, in queue order, after Team A's #2 is dual-signed or when Team A announces nothing.
**Size:** SMALL. Wording only — extends an existing mechanism. No new element, no new input, no fetch, no score change.

---

## 1. WHAT + exact copy

Flip the remaining check rows to plain words first, technical term in parentheses (or in the note) after — the Vekteur pattern the gap map cites ("Technical terms only appear in parentheses, for whoever looks after your website"). This is a wording pass over rows we already have, not a new feature.

**Key grounding — the mechanism already exists:**
- Check rows already render a plain-words note under the label: `jargonNote(c)` (lines 3526–3538), wired into the row renderer at line 4655 (`(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")`). Ten terms are already covered: noindex, canonical, schema markup (JSON-LD), Open Graph (social sharing tags), viewport (mobile setup), https, robots.txt (AI row), sitemap, H1/H2, alt text.
- **This pass does NOT invent a new mechanism.** It extends `jargonNote()` with the rows whose label or detail still uses a technical term with no explanation, and rewords nothing else. The row labels themselves stay as they are — they are already plain words ("Links to your other pages", "Trust signals present") — the gap is that their details use terms a brand-new owner has not met yet.

**New jargon notes — exact copy (Builder: add these branches to `jargonNote()`, in the same `if(/…/i.test(l))return "…";` shape):**

| Row label pattern (regex on `c.label`) | New note, verbatim |
|---|---|
| `/Links to your other pages\|Few links to your other pages/i` | `"Internal links are links from one page on your site to another page on your site."` |
| `/Trust signals/i` | `"Trust signals are the small proofs on a page — reviews, years in business, a real address — that tell a visitor you are real."` |
| `/Google Business Profile/i` | `"Google Business Profile is the free listing Google shows on the map when someone searches for a business nearby."` |
| `/Address says\|Address doesn't mention\|Underscores in the address\|Very long page address/i` | `"URL is the page's web address — the part after your domain name."` |

**Sweep rule (the rest of the pass):** the Builder greps every check label, detail and fix string in `analyze()` (lines 3010–3141) for these technical terms — `URL`, `internal link`, `trust signal`, `Google Business Profile`, `call to action`, `anchor text`, `word count`, `crawl`, `index`, `ranking power`, `meta description`, `slug` — and for each hit that has no jargon note (or whose note does not explain it), adds a note in the same shape as the four above, in our own plain words. The four notes above are the verified minimum; the sweep catches anything this spec missed. The sweep must NOT reword labels, details or fixes — it only adds notes.

**What "plain words first" means for this pass, exactly:**
- Row labels: already plain — no label is reworded. (Verified: every label in lines 3010–3141 leads with plain words — "No page title", "Your sitemap — the map Google reads", "Secure address (https)" — except the covered terms, which their notes already explain.)
- Details and fixes: not reworded in this pass. If a detail leads with a technical term, the jargon note explains it; rewording details is a bigger pass for a later hour, not this one. (If the Builder finds a detail that is ONLY a technical term with no plain words at all, it is flagged on the board, not silently rewritten.)
- The existing ten notes are verbatim and unchanged — this pass adds branches, it does not edit the existing ones.

**Copy rules:**
- Our own plain-English words. No competitor text. No new claims, no numbers, no volumes.
- Notes explain the term in one sentence, in plain words, with no second technical term inside the explanation (e.g. the URL note says "web address", not "URI" or "path").
- No note is added to a row that is already plain — the pass adds notes, it does not decorate every row.

---

## 2. PLACEMENT (grounded anchors, live v76)

One function, one call site. No new HTML section, no new placement on the page.

**Exact anchors (verified by grep in the live v76 mirror):**

- `jargonNote(c)` — lines 3526–3538. Existing branches (verbatim, do not edit):
  - noindex → `"“Noindex” is a hidden instruction in the page code that tells Google not to list the page."`
  - Canonical → `"The “canonical” setting names the main version of a page, so duplicate versions don't split your ranking power."`
  - Schema markup → `"Also called schema markup (JSON-LD) — hidden code that labels your business details for Google."`
  - Social sharing → `"Also called Open Graph tags — they control the title and image shown when someone shares your link."`
  - Mobile setup → `"The “viewport” setting is what makes a page fit a phone screen."`
  - https → `"Https is the secure version of your web address — the one with the padlock."`
  - AI assistants can read → `"Robots.txt is the file that tells Google and AI assistants which pages they may read."`
  - sitemap → `"A sitemap is a simple file that lists the pages you care about, so Google can find them."`
  - main heading / Subheadings → `"The main heading (H1) is the one big heading at the top; subheadings (H2) break the page into sections."`
  - alt text / images described → `"Alt text is a short written description of a photo, so Google and screen readers can “see” it."`
- Call site — line 4655 (check row renderer): `'<p class="jargon-note">'+esc(jargonNote(c))+'</p>'` rendered only when `jargonNote(c)` returns non-empty. Untouched.
- Check rows the new notes attach to (verified labels in `analyze()`):
  - Internal links — lines 3131–3132: detail `"Internal links spread ranking power and keep visitors exploring."` (the term is in the detail, not the label — the note attaches by label regex).
  - Trust signals — lines 3126–3127: labels `"Trust signals present"` / `"No trust signals"`.
  - Google Business Profile — line 3141: label `"Google Business Profile"` (local-only row).
  - Address rows — lines 3073–3076: labels `"Address says what the page is about"` / `"Address doesn't mention the topic"` / `"Underscores in the address"` / `"Very long page address"`; detail line 3073 uses `"Your URL itself tells Google and customers the topic."`

**Edit:** add the four new `if(...)return "...";` branches to `jargonNote()` before its final `return "";`, plus any further branches the §1 sweep finds. Nothing else changes.

---

## 3. BEHAVIOUR

- Rows that gain a note show it under the label, in the existing `.jargon-note` style, exactly like the ten existing notes. Rows that already have a note are unchanged.
- The notes appear on the sample audit and on live audits, wherever the row appears. Local-only rows (Google Business Profile) show their note only when the row itself appears.
- No score change: `jargonNote` returns text only; it never touches `c.weight`, `c.status` or the score. No fix, dashboard, report or Learn change.
- No new fetch, no storage, no input.

---

## 4. UNTOUCHED (must not change in this build)

- **Existing ten jargon notes** — lines 3526–3538, verbatim. This pass adds branches; it does not edit, reorder or shorten the existing ones.
- **Row labels, details and fixes** — `analyze()` lines 3010–3141. No rewording. The only text added to the page is the new notes.
- **Check statuses, weights, score, grade, area bars** — `53 + 14 + 18 + 15 = 100` (line 1780), `#catScores` (line 1300). Untouched.
- **Row renderer** — line 4655. Untouched (it already calls `jargonNote`).
- **Fix cards, drafter, dashboard, honesty lines, sitemap row, robots.txt tester, Learn 21** — untouched.
- **$49 card** — `#orderCard` lines 1476–1491, `#btnUnlock` line 1489, fineprint line 1490. Wording and position unchanged.
- **One-link rule** — no new input of any kind.
- **Sample audit** — Sunrise Bakery, 60/100, Grade C (`SAMPLE_URL` line 5228). The sample's rows gain the new notes where their labels match; its score is unchanged.

---

## 5. CHECKER TARGETS (apply hour)

1. **Four new notes render:** on a live audit (or the sample, where the rows appear), the internal-links row, trust-signals row, Google Business Profile row (local sample — verify it appears) and address rows each show their §1 note verbatim under the label.
2. **Ten existing notes unchanged:** every pre-existing jargon note renders byte-identical to v76 (spot-check noindex, canonical, schema, Open Graph, viewport, https, AI row, sitemap, H1/H2, alt text).
3. **Sweep verified:** the Checker re-greps all check labels + details + fixes for the §1 term list and confirms every hit now has an explaining note, and no row renders an unexplained technical term. Any term the sweep found beyond the four is listed in the sign-off with its note.
4. **No label/detail/fix reworded:** diff shows only added `jargonNote` branches — no other string in `analyze()` changed.
5. **Score unchanged:** sample still 60/100, Grade C; weights 53/14/18/15; area bars identical.
6. **390px, 0px overflow:** the new notes wrap cleanly at 390px; desktop unchanged.
7. **No console errors** on load and on sample audit.
8. **$49 card unchanged:** wording, position, `#btnUnlock` behaviour identical to v76.
9. **No other diff:** the edit touches only `jargonNote()` (+ sweep branches). No renderer, no row, no score code changed.

---

## 6. EXPLICITLY NOT BUILT

- No rewording of labels, details or fixes (a bigger plain-words rewrite is a later hour, not this pass).
- No new mechanism, no new element, no new section, no new CSS class.
- No notes on rows that are already plain.
- No change to the fix cards' wording (they are not check rows).
- No change to Learn lessons (they already teach the terms in full).
- No change to any other queue item (#2–#12, #14).

---

## 7. CONFLICT CLAUSE

- **Superseded if built first:** if the hourly team or another Phase 2 team runs a jargon pass before this spec is applied, this spec is superseded — compare the two note sets, keep the complete one, and record which shipped. Do not build a second pass on top.
- **Artifact lock:** do not apply while an hourly build is in flight or the board shows the artifact locked. Apply only in a free window, one change at a time, with TWO independent Checker sign-offs (Team C rule, Ayoub 12:48) before the next queue item starts.
- **Scope:** if Ayoub picks a scope that excludes this item (gap-map §8), it waits.

---

## Appendix — grounded anchors (live v76, verified by grep)

| Anchor | Location in `~/workspace/ts-spaces/seo-quick-check/index.html` |
|---|---|
| `jargonNote(c)` (10 existing branches) | lines 3526–3538 |
| Row renderer call site | line 4655 |
| `plainLabel(c)` | line 3509 |
| Check rows (labels/details/fixes) | lines 3010–3141 |
| Internal-links detail ("Internal links spread…") | lines 3131–3132 |
| Trust-signals rows | lines 3126–3127 |
| Google Business Profile row (local-only) | line 3141 |
| Address rows + "Your URL itself…" detail | lines 3073–3076 |
| Weights `53 + 14 + 18 + 15 = 100` | line 1780 |
| `#catScores` | line 1300 |
| `#orderCard` / `#btnUnlock` / fineprint | lines 1476–1491 / 1489 / 1490 |
| `SAMPLE_URL` | line 5228 |
