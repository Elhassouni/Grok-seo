# Match #8 — Failed-read recovery copy ("is your site published yet?")

**Spec-only — DO NOT edit the artifact.** Spec Builder for gap-map queue #8.
**Source:** `hidden_files/competitor-match-gap-map.md` §3 queue #8; Hour 40 finding 5
(`hidden_files/hour-40-build-test-research.md:54`, `hour-40.md:18`).
**Artifact:** SEO Quick Check, slug `seo-quick-check`, goal `first-1-from-seo-saas`.
**Live mirror grounded against:** `~/workspace/ts-spaces/seo-quick-check/index.html`
— 5,404 lines, 421,736 bytes, modified 2026-12-17 11:45 (live v74 at spec time).
**Artifact-lock state:** the artifact is locked — Hour 41 Checker sign-off not yet posted,
and a second Phase 2 team is working queue #2–#5. Apply this spec only in a free window
(board shows no hourly build in flight). If the hourly team builds this first, this spec
is superseded (see §7).
**Size:** SMALL. Copy only, in the existing error. No new element, no new input, no CSS,
no JS logic change, no new fetch, no score change.

---

## 1. WHAT + exact copy

**What:** the failed-read error names the likeliest cause and the next step, in plain
words. Today the error says only "try again in a minute", which fixes none of the four
ways a brand-new site is unreadable. Brand-new sites are usually Wix / Squarespace /
Shopify / Webflow, and the four common ways to be unreadable are:

| # | Cause (Hour 40 finding 5) | Words in the new copy |
|---|---|---|
| 1 | Unpublished / still in launch mode | "still unpublished" |
| 2 | Password-locked / members-only | "password-locked" |
| 3 | Indexing switched off | "hidden from search engines" (plain words for indexing off) |
| 4 | Platform bot protection (403/429) | "blocked by the builder's own bot protection" |

The 403/429 codes are the technical name of cause 4, not owner-facing words: they are
NOT shown in the copy. (Per Hour 40's source, Wix's own protection has no setting to
change — so the copy never promises the owner can switch bot protection off; it says
"check that", i.e. check the settings that can be changed, then re-check.)

**Exact new error string** (one `showError(...)` string, verbatim — including the
apostrophe in "couldn't" and the em-dash after "link"):

> We couldn't read that page from its link — the site may block outside readers, need a login, or be down. Check the link is right and the page is public, then try again in a minute. If it's a new site on Wix, Squarespace, Shopify or Webflow, it's often still unpublished, password-locked, hidden from search engines, or blocked by the builder's own bot protection — check that in your builder's settings, then re-check.

**What changed vs today:** the first two sentences are byte-identical to the existing
error. Only the third sentence is added. It is our own plain-English wording — no
competitor text copied. The wording stays hedged ("often", "check that") because the
handler cannot know which cause it was (see §3): it never asserts a specific cause,
never promises a fix, and never claims a score.

**FAQ twin — same sentence, second anchor:** the FAQ answer "It said my page couldn't
be read. Why?" (mirror line 1644) repeats the same explanation today. Apply the same
added sentence there so the two strings cannot diverge:

> Some sites block outside readers, sit behind a login, or are temporarily down. If that happens, check the link is right and the page is public, then try again in a minute. If it's a new site on Wix, Squarespace, Shopify or Webflow, it's often still unpublished, password-locked, hidden from search engines, or blocked by the builder's own bot protection — check that in your builder's settings, then re-check. The audit reads your page from its link — nothing else to fill in.

Only the one sentence is added, in the same position (after "try again in a minute.");
the final sentence ("The audit reads your page from its link — nothing else to fill in.")
is unchanged.

---

## 2. PLACEMENT / anchors (grounded in the live v74 mirror — anchor by exact string, not line number; Hour 41's thin-page line may shift line numbers before apply time)

| Anchor | Mirror location (v74) | Exact existing text / code |
|---|---|---|
| **Primary — the failed-read error** | line 5220, inside the `.catch` of the `#auditForm` submit handler (lines 5200–5223) | `showError("We couldn't read that page from its link — the site may block outside readers, need a login, or be down. Check the link is right and the page is public, then try again in a minute.");` |
| Handler around it | lines 5195–5198 `showError(msg)` / `hideError()`; lines 5218–5221 `.catch(function(){ stopProgress(); btn.disabled=false; btn.textContent="Check my website — free"; showError(...); });` | The `catch` fires when `Promise.all([readPage(url), fetchRobotsTxt…fetchSitemap…])` rejects — i.e. both the direct fetch and the Microlink reader (`readPage`, lines 4818–4852) failed. Replace ONLY the string literal inside `showError(...)` on line 5220. |
| Error element | line 1245 | `<p class="form-error" id="formError" role="alert"></p>` inside `<form class="quick" id="auditForm" novalidate>` (lines 1238–1251). `showError` sets its `textContent` and adds class `show` (CSS `.form-error` line 76, `.form-error.show` line 77). No element change. |
| **Secondary — FAQ twin** | line 1644, inside `<summary>It said my page couldn't be read. Why?</summary>` | `<p>Some sites block outside readers, sit behind a login, or are temporarily down. If that happens, check the link is right and the page is public, then try again in a minute. The audit reads your page from its link — nothing else to fill in.</p>` Insert the new sentence after "try again in a minute." and before "The audit reads…". |
| Invalid-link error (NOT this error — do not touch) | line 5204 | `showError("That doesn't look like a website link. Try something like yourwebsite.com");` — a different failure (bad URL, before any fetch). Leave verbatim. |
| Sample audit (regression anchor) | lines 5226–5240 (`SAMPLE_URL="https://sunrisebakery.example/birthday-cakes"`, `SAMPLE_HTML` with `<title>Sunrise Bakery …`) | Sample scores 60/100, Grade C (Learn lesson 2, line 1767: "60 out of 100, Grade C"; teaser score line 1260: `<b>60</b><span>/100</span>`). Untouched by this change. |
| $49 card (regression anchor) | lines 1476–1488 | `<h3>Get the full report — $49</h3>`, `<p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal…`, `<button … id="btnUnlock" …>Get the full report — $49</button>`. Untouched. |

**Paste-fallback status (verified in the live mirror):** there is NO paste-fallback element
left to remove or restore — grep for `class="fallback"` / `id="fallback"` returns zero
hits. Only dead CSS remains (`.fallback` rules, lines 84–88 and 547) and two unrelated
identifiers that share the word: `copyText`'s internal `fallback()` (clipboard fallback,
lines ~5248–5250) and the sitemap `fallback` URL variable (line 4955). None of these is
the removed paste fallback and none is touched. Merge Edit 2's removal stands: this spec
adds NO textarea, NO second input, NO "paste your page" path of any kind.

---

## 3. BEHAVIOUR

- **Still fails honestly on an unreadable page — never a pass on a failed read.** The
  `.catch` path is unchanged: on a failed read the page shows ONLY the error in
  `#formError`, calls `stopProgress()`, re-enables `#btnAudit` ("Check my website — free"),
  and never calls `analyze(...)`. No score, no grade, no fixes, no dashboard, no report
  is shown for a page that was not read. The added sentence changes words only.
- **No status-code branching.** The handler receives no usable status: the direct fetch
  and the reader both throw generic `Error("http "+r.status)` / `Error("reader "+r.status)`
  / `Error("empty")` / `Error("not html")` inside `readPage`, and the outer `.catch`
  discards the error object entirely (`.catch(function(){…})`). Do NOT try to detect
  403 vs 429 vs unpublished from the error — the copy is deliberately generic ("often",
  "check that") because the tool cannot tell which of the four causes it was.
- **No recovery input.** No new field, button, link, or textarea. The only action offered
  is the one already there: fix the setting in the builder, then press "Check my website
  — free" again (the same `#btnAudit` submit; the re-check prompt `#btnRecheck`, line 1420,
  is not involved — it only appears after a successful audit).
- **No new fetch, no new call budget.** The change is a string literal; `readPage`,
  `fetchRobotsTxt`, `fetchSitemap` and the Microlink path are untouched.
- **Wrapping:** the error is a plain `<p>` whose text wraps (`.form-error`, line 76);
  the longer string wraps to more lines at 390px. That is expected — do not add CSS,
  do not shorten the sentence to fit one line, do not truncate.

---

## 4. UNTOUCHED

- **One-link rule** — no paste fallback, no second input, no keywords/description/location/
  signup field. The customer still gives only their website link (`#siteUrl`, line 1241).
  The dead `.fallback` CSS (lines 84–88, 547) is left as-is (harmless, out of scope).
- **Error honesty** — the failure still shows as a failure; no score, no partial audit,
  no "probably fine" on a failed read. The invalid-link error (line 5204) is verbatim.
- **$49 Fix-It Report card** (lines 1476–1488, `#btnUnlock`) — wording, position and
  behaviour unchanged; still ONE quiet card at the end.
- **Score, weights and sample** — 0–100 score, "How your score is worked out" strip
  (line 1303, `scoreHowLine`, 53/14/18/15 via line 3247), Sunrise Bakery sample 60/100
  Grade C — unchanged.
- **All 7 fixes, free** — fix cards, points-won-back, severity tiers, drafter — unchanged.
- **Free dashboard** — re-check + score over time + guard, AI checker, first keywords —
  unchanged.
- **Honesty lines** — the three `.score-honesty-line` paragraphs (lines 1322–1324) and the
  `#thinPageLine` (line 1325, Hour 41) verbatim; this spec adds no honesty line and
  rewords none.
- **Learn lessons (21), robots.txt tester, sitemap row, honest counts, warm human look**
  — unchanged. (Note: Learn already teaches the same causes — e.g. line 1341 "hide from
  search engines" switch, line 2158 builder hide-settings — the error now points at
  them; no Learn edit is part of this spec.)
- **HELD lines** — Hour 29 sequencing line and Hour 30 "first check" sentence stay
  unapplied (Hour 40 checker-note confirms both absent; this spec does not re-add the
  `/robots.txt` / `Disallow: /` wording to the error or the FAQ).

---

## 5. CHECKER TARGETS (apply hour)

1. **Error copy verbatim on a failed read** — submit an unreadable link (e.g. an
   unpublished / password-locked builder site, or a link that fails both fetch paths);
   `#formError` shows EXACTLY the §1 string, all three sentences, with "Wix, Squarespace,
   Shopify or Webflow", "still unpublished, password-locked, hidden from search engines,
   or blocked by the builder's own bot protection", and "check that in your builder's
   settings, then re-check". No score, no audit section, no `analyze()` output appears.
2. **FAQ twin verbatim** — "It said my page couldn't be read. Why?" shows the §1 FAQ
   string, same added sentence, final sentence intact.
3. **Sample intact** — Sunrise Bakery sample still scores 60/100, Grade C (teaser line
   1260, Learn line 1767); no change to sample copy or score.
4. **390px, 0px overflow** — the longer error wraps inside `.form-error` with no
   horizontal overflow at 390px; desktop unchanged.
5. **No console errors** — no new JS errors; the change is a string literal, so any
   console error is a regression, not an expected side effect.
6. **One visible audit input** — still exactly one input (`#siteUrl`); no textarea, no
   second field, no new button anywhere on the page.
7. **$49 card unchanged** — lines 1476–1488 byte-identical; `#btnUnlock` text and
   behaviour unchanged.
8. **No paste fallback anywhere** — grep `class="fallback"` / `id="fallback"` still zero
   hits; no "paste your page / paste the HTML / paste your content" wording added to
   the error, the FAQ, or anywhere else.
9. **Invalid-link error unchanged** — line 5204 string verbatim ("That doesn't look like
   a website link. Try something like yourwebsite.com").
10. **Honesty lines + thin-page line verbatim** — lines 1322–1325 unchanged.

---

## 6. EXPLICITLY NOT BUILT

- No paste fallback (no textarea, no "paste your page's HTML/code" path) — forbidden by
  the one-link rule; merge Edit 2 removed it deliberately and this spec does not restore it.
- No per-cause detection (no 403 vs 429 vs unpublished branching, no status shown to the
  owner) — the handler cannot know the cause; see §3.
- No link to a Learn article from the error, no new Learn lesson, no builder-settings
  deep links (e.g. per-builder settings paths — the fix cards already carry Wix/Shopify
  paths at lines 3608–3627; this error stays generic).
- No change to the retry behaviour (no auto-retry, no "try again in a minute" timer, no
  countdown) — "then try again in a minute" stays as-is.
- No change to `readPage`, the Microlink reader path, `fetchRobotsTxt`, `fetchSitemap`,
  or any fetch timeout.
- No change to the invalid-link error, the progress UI, `#btnAudit`, `#btnRecheck`, the
  re-check prompt, either report file, the dashboard, the $49 card, or any fix.
- No removal of the dead `.fallback` CSS (lines 84–88, 547) — out of scope for a copy-only
  change; leave it.
- No "Share my score" button (queue #1, Hour 42), no download feedback (queue #9), no
  jargon pass (queue #13) — separate queue items, not folded in.

---

## 7. CONFLICT CLAUSE

**Superseded if the hourly team builds it first.** Hour 40 logged this as "the next
build/test hour's own change" (`hour-40.md:18`, `hour-40-build-test-research.md:131`),
and the gap map queues it as Phase 2 #8 — if an hourly run (or the Phase 2 #2–#5 team)
lands failed-read copy before this spec is applied, this spec is void: do not apply it
on top, do not reword the landed copy to match §1, and note the supersession on the
team board. Likewise, if Ayoub changes the one-link rule (e.g. approves a paste path),
§1's "no paste fallback" constraint falls away and this spec needs a fresh decision
before apply. **Apply-time rule:** re-ground both anchors by exact-string search in the
live mirror before editing — line numbers in §2 are v74 positions and will drift after
Hour 41 (thin-page line) and Hours 42+ land.
