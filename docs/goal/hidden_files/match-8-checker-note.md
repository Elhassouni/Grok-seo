# Checker note — Match #8 Failed-read recovery copy (spec-only)

**Checker sign-off: PASS — spec #8**

Spec checked: `hidden_files/match-8-failed-read-spec.md` (queue #8, gap map §3).
Scope of this check: SPEC-ONLY. No artifact edit, no spec edit. Read-only verification
against the live mirror `~/workspace/ts-spaces/seo-quick-check/index.html`.

## Inspection

- `artifact.inspect` was NOT available to this Checker: the loaded artifact namespace
  exposes only `restore` / `share` / `unshare` (no inspect function), so no inspection id
  exists for this check. Verification was done by exact-string grep against the live
  mirror instead.
- Live mirror at check time: 5,404 lines, 421,736 bytes, modified 2026-12-17 11:45 —
  exactly the file the spec says it was grounded against (live v74). All anchors below
  were verified in that file.

## Anchors verified (all match the spec exactly)

1. **Primary error (line 5220)** — verbatim match:
   `showError("We couldn't read that page from its link — the site may block outside readers, need a login, or be down. Check the link is right and the page is public, then try again in a minute.");`
   Inside the `.catch` of the `#auditForm` submit handler (submit handler ~lines 5200–5223;
   `.catch` calls `stopProgress()`, re-enables `#btnAudit` as "Check my website — free",
   and never calls `analyze(...)`). `showError`/`hideError` at lines 5195–5198 as stated.
2. **Handler cannot know the cause** — confirmed: `readPage` (lines 4818–4852) throws
   generic `Error("http "+r.status)` / `Error("reader "+r.status)` / `Error("empty")` /
   `Error("not html")`, and the outer `.catch(function(){…})` discards the error object
   entirely. No per-cause detection is possible; the spec's hedged copy is the honest
   response. `Promise.all([readPage(url), fetchRobotsTxt…fetchSitemap…])` as stated.
3. **FAQ twin (line 1644)** — `<summary>` at line 1643, answer paragraph at line 1644,
   verbatim match:
   `<p>Some sites block outside readers, sit behind a login, or are temporarily down. If that happens, check the link is right and the page is public, then try again in a minute. The audit reads your page from its link — nothing else to fill in.</p>`
   The spec's line-1644 citation is correct (the paragraph, not the summary).
4. **Invalid-link error (line 5204)** — verbatim, distinct failure (bad URL, before any
   fetch): `showError("That doesn't look like a website link. Try something like yourwebsite.com");`
5. **Error element (line 1245)** — `<p class="form-error" id="formError" role="alert"></p>`
   inside `#auditForm`; `showError` sets `textContent` + class `show`. No element change needed.
6. **One visible audit input** — `#siteUrl` at line 1241, the only input in the audit form.
   (Other `<input>`s elsewhere on the page are not audit inputs: the Reviews form
   `reviewName`/`reviewSite`/rating radios at lines 1680–1695, the AI answer-log fields
   at lines 4213–4214, and dashboard tick checkboxes at lines 4522/4572. The spec's
   checker target 6 wording "still exactly one input" should be read as one audit input;
   see minor note below.)
7. **Paste fallback absent** — grep for `class="fallback"` / `id="fallback"` returns zero
   hits; no "paste your page / paste the HTML / paste your content" wording anywhere.
   Dead `.fallback` CSS remains at lines 84–88 and 547, plus the unrelated identifiers the
   spec names: `copyText`'s internal `fallback()` (lines ~5248–5250) and the sitemap
   `fallback` URL variable (line 4955). None is the removed paste fallback; none is touched.
8. **Sample intact** — `SAMPLE_URL="https://sunrisebakery.example/birthday-cakes"` at
   line 5225, `SAMPLE_HTML` with `<title>Sunrise Bakery …` from line 5226; teaser
   `<b>60</b><span>/100</span>` at line 1260; "60 out of 100, Grade C" at lines 1767 and 1770.
9. **$49 card (lines 1476–1488)** — `<h3>Get the full report — $49</h3>`,
   `$49 once. No subscription, no trial, no card stored, no auto-renewal…` (line 1479),
   `<button … id="btnUnlock" …>Get the full report — $49</button>` (line 1488). One quiet
   card at the end, as stated.
10. **Honesty lines + score strip** — three `.score-honesty-line` paragraphs at lines
    1322–1324, `#thinPageLine` at line 1325, `scoreHowLine` at line 1303 (weights via
    line 3247). Untouched by this spec.
11. **Gap-map consistency** — queue #8 (§3) says "One plain line + 'check that, then
    re-check' — no paste fallback, no new input. Must not touch: one-link rule, error
    honesty, $49 card." The spec matches that scope exactly. KEEP list (one-link-only,
    free dashboard, 7 free fixes, $49 as one quiet card) is not touched anywhere in §4/§6.

## The added sentence — own words, honest, no over-promise

> If it's a new site on Wix, Squarespace, Shopify or Webflow, it's often still unpublished, password-locked, hidden from search engines, or blocked by the builder's own bot protection — check that in your builder's settings, then re-check.

- Own plain-English wording; no competitor text copied. The 403/429 codes are correctly
  kept out of the owner-facing copy.
- Hedged ("often", "check that") — never asserts a specific cause, never promises a fix,
  never claims a score. Failure stays a failure: the `.catch` path is string-only, no
  score/grade/fixes/dashboard on a failed read.
- "Then re-check" points at the existing `#btnAudit` submit; no new input, fetch, CSS,
  or JS logic. The four causes match Hour 40 finding 5 as cited, and Learn already
  teaches the same causes (line 1341 "hide from search engines" switch; line 2158
  builder hide-settings), so the error points at material the page already explains.

## Judgement call — the FAQ twin (second anchor)

**The second anchor is right; strictly one-string scope would be worse.** The FAQ answer
at line 1644 today repeats the same explanation as the error ("Some sites block outside
readers… try again in a minute"), so editing only the error would leave the page
contradicting itself: a user who reads the FAQ after a failed read would get the old,
less helpful explanation. The spec adds the identical sentence in the identical position
(after "try again in a minute.") and keeps the FAQ's final sentence
("The audit reads your page from its link — nothing else to fill in.") unchanged, so the
two strings cannot diverge. That is a copy-consistency edit, not scope creep — the change
is still one sentence, in two places where the same sentence already lives.

## Minor notes (not defects — no spec change required)

- **Line-number drift, §2:** `SAMPLE_URL` is at line 5225, not inside the cited range
  5226–5240 (`SAMPLE_HTML` starts at 5226). Trivial; the spec itself says to anchor by
  exact string, not line number, and §7 requires re-grounding before apply. No fix needed.
- **Checker target 6 wording:** "still exactly one input (`#siteUrl`)" is loose as
  written — the page has other inputs (Reviews form, AI answer log, dashboard ticks).
  In context it clearly means one audit input, and the apply-hour checker should verify
  "one input in the audit form / no new input anywhere", which is what the target
  intends. No spec change required, but the apply-hour checker should read it that way.
- **"Check that" after bot protection:** the added sentence lists "blocked by the
  builder's own bot protection" and then says "check that in your builder's settings".
  The spec's §1 note already handles this honestly — Wix's protection has no setting to
  change, so "check that" means check the settings that can be changed — and the sentence
  never promises bot protection can be switched off. A reader could still briefly read
  "check that" as implying a toggle exists for bot protection; the hedge ("often") and
  the spec's own reasoning make this acceptable for a copy-only change. If the Builder
  wants extra safety at apply time, "check those settings" would be marginally clearer,
  but the spec as written is honest and I do not require the change.

## Scope check

- Touches only the two quoted strings (error line 5220, FAQ line 1644). No element, CSS,
  JS logic, fetch, score, weight, sample, fix, dashboard, honesty line, Learn lesson,
  or $49-card change. HELD lines (Hour 29 / Hour 30) are not re-added; the `/robots.txt` /
  `Disallow: /` wording is not put in the error or FAQ. §7 conflict clause is sound:
  if the hourly team lands failed-read copy first, this spec is void and must not be
  applied on top.

**Checker sign-off: PASS — spec #8**
