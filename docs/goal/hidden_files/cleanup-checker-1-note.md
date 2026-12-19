# Checker 1 note — SEO Quick Check cleanup build (preview v120)

**Role:** Checker 1 (independent), verify only — no edits made.
**Artifact:** `seo-quick-check`, live preview v120 (counting-rule repair; v119 bakery sweep; v118 cleanup).
**Inspection:** `950ad53d-5e4d-4d07-9447-2f44c06e8ff9`, submitted 2026-12-18 20:51 UTC.
**Evidence base:** harness rendered text (audit 2026-12-18T20-48-26Z, `document-text.txt`, 119,980 chars), harness report 20:48, source scan. No live browser was available to this subagent — live acts are WITHHELD, not passed.
**Overall verdict: NOT SIGNED OFF.** (a)(b)(c) PASS. (d) FAIL — one confirmed defect (weights). (e)(f-desktop)(g-live-parts) WITHHELD on missing live evidence only.

---

## (a) Removal set — PASS

- Rendered text + source scan: zero hits for "Sunrise Bakery", "SAMPLE_URL", "SAMPLE_HTML", "runSample".
- No sample audit loads on page load. Page shows hero with empty link box (placeholder `yoursite.com`), credibility section, hidden results, and the line: "No example audit on this page yet — the first real one will appear here once it has been run on a real site."
- "See a real audit" button is hidden; `REAL_EXAMPLE_URL=''` in source. The only audit entry is the form submit handler calling `analyze(..., true, false, ...)` — `isSample=false`. No auto-run on load.
- "Bakery"/"bakery" survive only as code-internal schema-type tokens, never rendered as a business example: localTypes regex `/bakery/`, `LOCAL_BUSINESS_TYPES` key `bakery:'Bakery'`, orderVerb regex `/(bakery|restaurant|...)/`, `KW_NAME_TYPES bakery:1`, and comments "e.g. Bakery" / "Maple Street Bakery".
- `isSample` occurs at least once as the `analyze()` parameter name; it is never passed `true` — the submit passes `false`, and no sample call site was found.

**Caveats (evidence limits, not defects):** hit counts are manual-scan based, not grep-verified (no shell/grep tool in this subagent). Two source ranges (approx. lines 1800–2400 and 2905–3300) were not re-read in this pass, though the harness rendered text covering the same content showed no bakery/sample terms in the portions returned.

## (b) Credibility section — PASS

"What the check looks at" renders in both source and harness aria snapshot / document-text:
- Counts 13 / 6 / 5 / 5 = 29 lines (What Google reads 13, How quick and easy 6, What your pages say 5, Links and trust 5).
- Headings "53 of 100 points", "14 of 100 points", "18 of 100 points", "15 of 100 points"; formula "53 + 14 + 18 + 15 = 100".
- "Up to 7 fixes, ranked by impact — each one shows the points it wins back, the exact steps, and the words to copy-paste. All 7 are free."
- AI formula: "Words AI can quote 30 + The door is open 25 + Headings say the topic 15 + Business details labelled 15 + Title & description 15 = 100. It never changes your 0–100 SEO score."
- Honest-limits block: "What this check can't see — Your rankings, traffic or backlinks. Real-visitor speed. Whether Google has indexed this page. Whether an AI assistant actually names you."
- Counting-rule line present directly under the lists, verbatim: "Counting the list: it shows 29 lines, but that's 26 checks — the word-count check is one check shown in two areas, and two items (\"AI assistants can read this page\" and your sitemap) carry 0 points and aren't counted in the 26."

## (c) $49 Fix-It Report card — PASS (wording/position, with visibility caveat)

- Exactly one $49 card, inside `#results` after the JSON-LD box, the "Check another website" link, and the bridge line "Everything above is free and stays free — the $49 Fix-It Report is the same score, 7 fixes and 7-day plan in one file to keep."
- Verbatim wording:
  - Heading: "Get the full report — $49"
  - Sub: "Fix-It Report (test price)"
  - "For one website — your top fixes, written so you can do them this week."
  - "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not."
  - "No cheaper step to buy first — $49 once is the only paid step on this page."
  - "Your free report above already has your score and all 7 fixes. This one adds your score over time, every check, the suggested title, description and heading, and the 7-day plan."
  - "Yours to keep — the file downloads to your device and never expires. Re-read it any time."
  - Bullets: "Your score over time — every check you've run, dated, in one file. It's the proof the fixes worked." / "All 7 fixes with the copy-paste steps, in the same file" / "Every check, pass or fail, plus the suggested title, description and heading" / "Your 7-day plan, one small task a day, in the same file"
  - "No signup. No email. No password. No payment now — this demo just unlocks your report."
  - Button: "Get the full report — $49"
  - Fine print: "Test price. Demo only — no payment is taken."
- Caveat: `#results` is hidden until an audit runs, so the card is not visible on initial load; How it works / Research / FAQ / Reviews / Learn follow it on the page. No baseline text from the pre-cleanup build exists in the evidence bundle, so "unchanged" is judged against the recorded v120 wording only.

## (d) Weights — FAIL (confirmed defect)

- Learn lesson 2 states: "What Google reads on your page — 53 points", "How quick and easy your site is to use — 14 points", "What your pages say about your business — 18 points", "Links and trust — 15 points", "53 + 14 + 18 + 15 = 100."
- The "How your score is worked out" strip is computed per audited page from check weights (source: `scoreHowLine = 'How your score is worked out: ' + roundedShares.join(' + ') + ' = 100'`, shares = area weight total / totalW, largest-remainder rounded to sum 100).
- For a typical all-pass local page the source weights sum to READ 66 / EASY 21 / BIZ 34 / TRUST 20 of 141, i.e. shares ≈ 47/15/24/14 — not 53/14/18/15. This mechanism also explains the v116 observation of 46/14/25/15 for a different page state.
- On page load the strip is uncomputed: `scoreHowLine` default text is just "How your score is worked out" with an empty `scoreHowList`, so no computed numbers are visible until a live audit runs. No live audit exists in the evidence bundle, so no observed computed strip for v120.
- The computed strip and Learn lesson 2 therefore disagree **by construction**, not by a one-off rendering slip. A customer who runs an audit and compares the strip with the lesson (or the credibility headings) will see two different weightings.

**Fix (recommended):** either re-balance the per-check weights in `analyze()` so the computed area shares equal 53/14/18/15 for the standard local audit (and re-check the shares for non-local and failing-page states), or change the static credibility headings and Learn lesson 2 to state the computed shares honestly. Then verify with a browser-capable live audit on a real site.

## (e) Live acts — WITHHELD (no live browser available)

- No clipboard read, no Copied timing measurement, no scrollWidth at 1440px, no credibility screenshots — this subagent has no live browser and the harness audit contained no Copy act.
- Source-derived behaviour only (unobserved live): the delegated `[data-copy]` handler copies `el.textContent.trim()` via `navigator.clipboard.writeText` with an `execCommand` fallback, sets the button to "Copied", and restores "Copy" after `setTimeout 2000ms` — i.e. "Copied" shows for 2.0s. The JSON-LD Copy button uses the same handler with `data-copy='jsonldCode'`.
- The 343-character expectation can only hold for one specific audited page's facts: the JSON-LD block is built per page with `JSON.stringify` from the page's own facts (name, description, url, city), linted by re-parsing, and the displayed length is `jsonldText.length + ' characters'` — page-dependent, not a fixed 343.

## (f) Overflow and errors — WITHHELD for desktop

- Harness report 20:48: mobile viewport 390px `scrollWidth` 390, `overflow_px` 0, verdict "pass"; `console_errors` [] and `console_warnings` []; `external_fetch_failures` 4, all Google Fonts stylesheet loads failing with `net::ERR_SOCKS_CONNECTION_FAILED` in the capture sandbox (fonts.googleapis.com) — no JS console errors.
- Desktop (1440px) `scrollWidth` is not recorded in the report.

## (g) Re-verification — WITHHELD in part

- **#7 AI-readiness card — partial PASS:** formula verbatim present statically in the geo card: "Words AI can quote 30 + The door is open 25 + Headings say the topic 15 + Business details labelled 15 + Title & description 15 = 100"; sample gauge shows "–" (`geoScoreNum` "–") with `geoWord` empty — no plain word on load, which is spec-correct. The five rubric categories and three engine rings are NOT in the initial render: `#geoCats` and `#geoEngines` are empty until `renderGeoScore` runs after a live audit, so they are unobserved.
- **#2 JSON-LD card — source only:** block is built per audited page with `JSON.stringify` from the page's own facts (name, description, url, city), linted by re-parsing; displayed length is page-dependent, not a fixed 343. Copy button is the generic `[data-copy]` handler (see (e)). No live audit in evidence, so the 343-character block and its live Copy behaviour are unobserved.

---

## Open hypothesis (needs a live audit to confirm or refute)

The credibility note claims the word-count check sits in "What Google reads" under 300 words and in "What your pages say" at 300+, but the area-mapping code seen maps the content check to the business area by label regex regardless of word count — this may make the area bars move differently than the note says. Needs a live audit at both word counts.

## Preservation requirements

- Keep the credibility section exactly as verified: 13/6/5/5 lists, the counting-rule line verbatim, the 53/14/18/15 formula, the 7-fixes line, the AI-readiness formula and the honest-limits lines.
- Keep the $49 Fix-It Report card wording and its position at the end of the audit results (after the bridge line "Everything above is free and stays free…") unchanged; keep it a single quiet card.
- Keep the removal: no sample audit on load, no made-up business, `REAL_EXAMPLE_URL` stays empty until a real site is named and a live run captured.
- Keep the AI-readiness gauge showing "–" with no plain word before a live audit, and keep the JSON-LD generator building only from facts already on the audited page (no invented phone/address/hours).
- Do not re-share the public link (still v89) as v120 until the weights fix is verified by a live audit.

## What still needs Ayoub's phone (or a browser-capable checker)

1. A live audit on a real site, recording: the computed "How your score is worked out" strip (after the weights fix), the JSON-LD block length and a real clipboard read after tapping Copy with the "Copied" duration, `scrollWidth` at 1440px and 390px, and screenshots of the credibility section at both widths.
2. The live-audit rendering of the AI-readiness rubric categories and three engine rings, and the $49 card's rendered (post-audit) state.

## Unavailable evidence

- Live browser access: no click, real clipboard read, "Copied" timing, 1440px scrollWidth, or credibility-section screenshots — items (e), (f) desktop, and the live parts of (g) are WITHHELD, not verified.
- No live audit run exists in the evidence bundle: the computed strip, the live JSON-LD block and its character length, the AI-readiness rubric categories/engine rings, and the $49 card's rendered (post-audit) state were never observed live in v120.
- Desktop scrollWidth at 1440px is not recorded in the 20:48 harness report (only mobile 390px / 0px overflow).
- Exact hit counts for the removal terms are manual-scan based, not grep-verified; two source ranges (approx. lines 1800–2400 and 2905–3300) were not re-read; the isolated inspection database (app.db) could not be opened.
- No credibility-section screenshots at 1440px or 390px exist in the evidence bundle.
