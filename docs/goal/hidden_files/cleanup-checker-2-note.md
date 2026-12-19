# Checker 2 Note — Cleanup Build, Preview v118

**Inspection ID:** 1aaad8c2-5465-4a74-a027-3d6413138aa6
**Date:** 2026-12-18 ~20:51 UTC
**Artifact:** seo-quick-check, preview v118 (build manifest 2026-12-18T20:48:26Z)
**Role:** Checker 2 — independent, second check. Verify only; no edits made.
**Outcome:** WITHHELD overall — the cleanup itself verifies, but the build is NOT fully signable. Live acts need a real audit run on the preview; the AI heading needs fixing or the spec correcting; the live weights strip needs checking against 53/14/18/15.

## Verdicts per item

### (a) Removal set — PASS (rendered)
- Rendered page (latest audit aria snapshot + document-text): no "Sunrise Bakery", no "Bakery", no sample score/audit on load.
- Page opens with only the hero input `[input url: yoursite.com]` visible, and the text: "No example audit on this page yet — the first real one will appear here once it has been run on a real site."
- A second URL input exists only inside the collapsed "Leave a review" form (hidden until opened).
- Source residue (not rendered): "bakery" appears in the localTypes regex and in a code comment "(e.g. Bakery)", and `analyze()` still takes an `isSample` parameter. "SAMPLE_URL", "SAMPLE_HTML" and "runSample" were not seen in the portions of index.html read.

### (b) Credibility section — PASS
- Hand-counted from the rendered lists in the aria snapshot / document-text: "What Google reads" 13 items, "How quick and easy" 6, "What your pages say" 5, "Links and trust" 5 = **29 lines**.
- Arithmetic: 29 − 1 duplicate word-count check (shown in both area 1 and area 3) − 2 zero-point items ("AI assistants can read this page", "Your sitemap, the map Google reads") = **26**. Matches the page's counting line.
- The counting-rule line sits directly under the four lists, followed by "53 + 14 + 18 + 15 = 100", the "Up to 7 fixes … All 7 are free" line, the readiness formula "Words AI can quote 30 + The door is open 25 + Headings say the topic 15 + Business details labelled 15 + Title & description 15 = 100", the word-count grouping note, and the "What this check can't see" honest-limits block.

### (c) Per-area count lines — WITHHELD (live rendering unobserved)
- Code formula verified in source: `areaRaw` computes np/nf/nw/nn per area from the `checks` array and renders counts as `np + ' of ' + n + ' passed'` plus conditional "· nf to fix" / "· nw to improve" segments.
- Hand-recompute from `analyze()` for a typical local page: G1 9 + G2 6 + G3 8 + G4 3 = 26 checks; reassignment gives READ 12, EASY 4, BIZ 5, TRUST 5 = 26.
- BUT: no audit was run in the evidence, so the rendered per-area lines are hidden in document-text and cannot be matched against the code.
- AND: the code omits the "· 0 to fix" / "· 0 to improve" segments when the count is 0, so the exact specified "X of Y passed · A to fix · B to improve" format is not always rendered verbatim.

### (d) The two new Fix lines — PASS in source / WITHHELD live
- Sitemap fail row carries Fix: "Ask your builder for your sitemap address (usually yourwebsite.com/sitemap.xml), then send it to Google Search Console (free)."
- AI-crawler fail row carries Fix: "Check your robots.txt file — the fix card above shows the exact lines to copy." plus `aiFixFirstHtml()` quoting the exact blocking robots.txt lines and "Delete those lines from your robots.txt file".
- Both fixes render via `checkRowHtml`'s `<p class="fix">` when present (fail states only; pass/notchecked rows have no Fix).
- No audit run exists in the evidence, so neither Fix line was seen rendered.

### (e) $49 card and weights — PASS with a live-weights caveat
- $49 card present once, at the end of the hidden audit region, after the bridge "Everything above is free and stays free — the $49 Fix-It Report is the same score, 7 fixes and 7-day plan in one file to keep.", headed "Get the full report — $49 / Fix-It Report (test price)" with "$49 once. No subscription, no trial, no card stored, no auto-renewal".
- Credibility weights strip reads "53 + 14 + 18 + 15 = 100" and Learn lesson 2 ("How your score works") states the same four areas 53/14/18/15 and "53 + 14 + 18 + 15 = 100" — they agree.
- **Caveat:** the audit's own strip (`scoreHowLine`) is computed from real check weights (`roundedShares`), not hard-coded; a hand estimate for a typical all-pass local page gives roughly 47/15/24/14, so the live strip likely does NOT read 53/14/18/15 on real audits. Unobserved — no audit was run.

### (f) Live acts — WITHHELD
- No live acts were available to this inspector: probe-ui/summary.json records observes 0, acts 0, acts_ok 0; the latest audit report contains no act screenshots.
- No JSON-LD Copy click, no clipboard byte comparison, no Copied→Copy flip timing, no documentElement.scrollWidth at 1440px, and no credibility-section screenshots at either width exist in the evidence.

### (g) Overflow and errors — PARTIAL
- Mobile 390px: report mobile_layout records viewport_width 390, scroll_width 390, overflow_px 0, verdict "pass".
- Desktop 1440px: scrollWidth is not recorded anywhere in the report, so 0px overflow at 1440px is unverified.
- Console: report console_errors is [] but external_fetch_failures is 4, all Google Fonts CSS (fonts.googleapis.com) failing with net::ERR_SOCKS_CONNECTION_FAILED and logged as console.error in the samples — a sandbox network block, not a page JS error, but strictly the captured run is not error-free.

### (h) Re-verification (#7 AI card, #2 JSON-LD) — PARTIAL
- AI card (#7) in source (`renderGeoScore`): score out of 100 + gauge (geoArc stroke) + word (Excellent/Good/Needs work), formula verbatim "Words AI can quote 30 + The door is open 25 + Headings say the topic 15 + Business details labelled 15 + Title & description 15 = 100", five rubric categories each with a Fix line when not at full marks, three engine rings (ChatGPT/Claude/Perplexity) with geoEngineCount "N of 3 search engines can read this page".
- **FAIL sub-point:** the rendered heading is "How citable is this page to AI?" (document-text), not the specified "Can AI assistants read and quote this page?" — that exact heading does not appear in the rendered text.
- No manual answer log is visible in the rendered AI section, though `buildAiQuestions`/`aiFactsLine` code exists in source and its rendering was not observed.
- JSON-LD (#2): generator confirmed in source (JSON.stringify from page facts only, lint step, Copy button data-copy="jsonldCode" labelled "Copy"); no 343-char static sample block exists in this build's rendered text, and copy was not clicked, so byte-identity is WITHHELD.

## What closes this out
1. One live run on the preview (not a source re-read): run a real audit on a real site, then (1) click the JSON-LD Copy button, compare the clipboard byte-for-byte with the displayed JSON, and time the Copied→Copy flip; (2) record documentElement.scrollWidth at 1440px and 390px and screenshot the credibility section at both widths; (3) read the rendered per-area count lines and the live scoreHowLine weights strip and compare them with the static 53/14/18/15 — if the live strip differs, either retune the check weights so a typical page computes to 53/14/18/15 or change the static strip to say the shares are worked out per audit.
2. Fix the AI-card heading to the specified "Can AI assistants read and quote this page?" (currently rendered as "How citable is this page to AI?") or correct the specification.
3. Make the per-area count line always render all three segments ("X of Y passed · A to fix · B to improve", including zeros) so the format is exact in every state.

## Hypotheses (source-derived, not proven)
- The live weights strip (roundedShares from actual check weights) likely does not equal 53/14/18/15 on a typical real audit — hand estimate for an all-pass local page is roughly 47/15/24/14 — which would make the static credibility strip and the audit's own strip disagree on the same page.
- The per-area count lines are live-computed correctly in code, but the conditional omission of zero segments means a customer on a strong page may see "12 of 12 passed" with no "0 to fix · 0 to improve" — a format deviation, not a counting error.
- The "343-char sample block" for JSON-LD appears to be a stale expectation from an earlier build: this build generates the JSON-LD from the audited page's facts (JSON.stringify), so there is no static 343-char block to compare byte-for-byte until an audit is run.
- The four Google Fonts console.error entries are sandbox network blocks (ERR_SOCKS_CONNECTION_FAILED), not page JavaScript errors — the page's own console_errors array is empty — so they are unlikely to reproduce on a real device with network access.

## Unavailable evidence
- Any live browser acts: this inspector has no live-browser tool and the harness probe-ui summary records 0 acts, so Copy click, real clipboard contents, Copied→Copy flip timing, and credibility-section screenshots at 1440px and 390px could not be produced.
- documentElement.scrollWidth at 1440px — the latest audit report records only the mobile layout (390px, scroll_width 390, overflow 0); no desktop scrollWidth measurement exists.
- Rendered per-area count lines, rendered Fix lines, rendered AI card, and rendered JSON-LD block — the audit region is hidden in the captured document-text because no audit was run in the evidence; all such claims rest on source code, not rendered output.
- The live-computed weights strip (scoreHowLine / roundedShares) for a real audit — no audit run exists, so the actual numbers a customer would see are unknown.
- Exhaustive full-file grep for "SAMPLE_URL", "SAMPLE_HTML", "runSample" — the inspector read the file in paged chunks, not a whole-file search, so absence is certified only for the rendered page and the portions read.
- Isolated database for this inspection (web_artifacts.inspect_data overview failed: unable to open app.db) — no data-layer evidence was available.

## Preservation requirements
- Keep the rendered page free of any sample audit, made-up business/city/trade name, and fake example on load — the hero must stay one visible link input.
- Keep the credibility section's counted lists and the counting-rule line directly under them (29 lines − 1 duplicate − 2 zero-point = 26) and the 53/14/18/15 formula verbatim.
- Keep the $49 card as a single quiet card at the end, after the "Everything above is free and stays free" bridge, with its current wording.
- Keep the AI-readiness score as a second number that never changes the 0–100 SEO score, with its 30/25/15/15/15 formula and the honest-limits lines.
- Do not re-add a sample audit, sample business, or any invented numbers to satisfy the withheld live-act items — they must be closed by a real live audit and a real Copy tap, not by staged content.
