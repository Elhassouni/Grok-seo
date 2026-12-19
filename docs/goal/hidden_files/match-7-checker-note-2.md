# Checker 2 note — Match #7 AI-readiness card (inspection 3cd43e48)

**Role:** Checker 2 — second INDEPENDENT sign-off for Competitor-Match #7, the AI-readiness card ("How citable is this page to AI?") on SEO Quick Check (artifact slug `seo-quick-check`). Inspected from scratch; did NOT read Checker 1's note (inspection 338d0280) or the Builder's verdict before inspecting.

**Build inspected:** live preview v116, built 2026-12-18T20:13:44Z (build id 2c94ac86-b2b6-4d5a-a477-0f4ce6b70adb). Public muse.ai link still serves v89 — NOT re-shared, not checked.

**Verdict: WITHHELD overall** — on evidence gaps only, not on defects found. (a) PASS, (b) PASS, (c) PASS, (d) WITHHELD, (e) WITHHELD (live part only), (f) WITHHELD (desktop/screenshots), (g) WITHHELD (byte-identity), (h) PASS. No code change is required by this inspection.

## Per-item verdicts

### (a) Readiness card renders — PASS
- Card renders in the results area in the document-text/aria snapshot: after the honesty lines (incl. aiMentionLine "This row only says AI assistants can read your page — not whether they mention your business...") and immediately before "What happens next".
- Heading "How citable is this page to AI?" (h3) with sub "A second number — it never changes your 0–100 SEO score above. It says whether an AI assistant can find, read and quote this one page."
- Formula line verbatim in source (~line 1415, "Title &amp; description" in HTML) and rendered document-text: "Words AI can quote 30 + The door is open 25 + Headings say the topic 15 + Business details labelled 15 + Title & description 15 = 100".
- Sample rubric rendered: "Words AI can quote — 0 of 30 ... Fix: write what you sell first, in plain words, then add more about it."; "The door is open — Not checked ... Not checked — we couldn't read this page's robots.txt file, so we don't know which AI search crawlers are allowed in." (no Fix line — correct, it is not-checked, not failed/partly-scored); "Headings say the topic — 8 of 15 ... Fix: put the topic in your main heading and add a subheading for each section."; "Business details labelled — 15 of 15" (full score, no Fix line — correct); "Title & description — 0 of 15 ... Fix: rewrite your title and description so both say what the page is about."
- Sample gauge is SPEC-CORRECT: total shows "– out of 100", geoWord empty (no plain word), geoNotChecked line "Some parts couldn't be checked on this page — run the audit on your live link to see your number.", count line "Search engines not checked on this page — run the audit on your live link to see which ones can read it." — NOT "N of 3". Three engine rings only: "ChatGPT search not checked", "Claude search not checked", "Perplexity search not checked". The plain word and "N of 3" count apply ONLY when a live audit returns a number (spec §3). This corrects Checker 1's (a) withholding, which demanded them on the sample.
- llms.txt line verbatim: "Your llms.txt file — not checked. This audit doesn't read that file, so it gives no points either way." Block-level line verbatim: "This score doesn't judge which paragraph an assistant would quote — that takes a person reading it, not a one-link check." Honest-limit line verbatim: "A high number here doesn't mean an assistant will quote you — it means it can. Whether it does is decided by the assistant, every time it answers."
- Word "GEO" appears nowhere in rendered document-text customer copy (full 119,889-char capture scanned); "geo" appears only as internal code identifiers (renderGeoScore, geoCard, geoScoreNum, geoWord) and in a code comment listing JSON-LD recommended field "geo" — not customer-facing copy. No new input in the card (no input elements in geoCard static HTML or rendered card); renderGeoScore reads only checks/aiRobots/schema already computed, no fetch call in that function.

### (b) Rubric thresholds — PASS
Located in source `renderGeoScore()`, `.space-build/index.html` ~lines 3330–3400: cat1 wordsPts 0 on fail / 30 on pass+pass / 15 otherwise; cat2 doorPts null when not checked, 25 when 0 blocked, 15/5/0 for 1/2/3 blocked; cat3 headPts 15 both pass / 8 one pass / 0; cat4 schemaPts 15 valid / 8 invalid / 0; cat5 tdPts 15 both pass / 8 one pass / 0; total null when doorPts null; geoWord: total>=80 "Excellent", >=60 "Good", else "Needs work". All exactly as spec §3.

### (c) Sample audit intact — PASS
"Sunrise Bakery · sunrisebakery.example/birthday-cakes 60 out of 100 Grade C", "4 to fix 10 to improve 12 already good" (= 26 checks), honesty line "26 checks", "Your 7 fixes" / 7 fix cards (2 free + 5), weights "How your score is worked out: 53 + 14 + 18 + 15 = 100".
- Artefact found (not a defect): static HTML fallback text for honestyLine says "27 checks" but JS overwrites it at render to the correct 26 — rendered output is 26. The fallback should say 26; trivial fix, not a sign-off blocker.

### (d) Manual log gone — WITHHELD (evidence gap, not a defect)
- AI tab heading exact in source aiBlockHtml(): "<h4>Can AI assistants read and quote this page?</h4>" and in rendered document-text under dashboard: "#### Can AI assistants read and quote this page?".
- No manual-log form/input renders in the AI tab in document-text; the tab contains only the door line, robots tester text and the limit paragraph.
- Exhaustive 0-hit search for "aiLog"/"AI_LOG"/"data-ai-" NOT completed — no grep/exec tool is available to this inspector; paged source sections inspected (~1500 of 5893 lines, incl. all AI/readiness code) showed no such strings. The Builder's mirror grep reported 0 hits, but as an independent checker I do not take the Builder's word.

### (e) #2 JSON-LD card re-verification — WITHHELD (live part only)
- Card renders: heading "Your business profile, ready to paste", label "Copy and paste this · 343 characters", Copy button present.
- Displayed JSON (flattened in document-text) is the pretty-printed form of JSON.stringify(obj,null,2) in source; recounting that pretty form from its fields gives exactly 343 characters (single-line form is 323; the 2-space indent + newlines over 10 lines add 20), matching the page label and the source generation. Status/missing lines as rendered: "Your profile has everything Google needs. Still missing: a phone number, your street address, your opening hours." plus three "I couldn't find..." lines.
- LIVE Copy click NOT performed: this subagent has no live-browser tool, and the latest harness audit (2026-12-18T20-13-46Z-288587461) contains no act files / no Copy click — only document-text, probe-network, report and screenshots. Real clipboard comparison and "Copied"→"Copy" timing therefore UNDETERMINED, not failed.

### (f) Layout — WITHHELD (desktop/screenshots)
- Mobile: harness report.json mobile_layout viewport_width 390, scroll_width 390, overflow_px 0, verdict pass; diagnostics mobile_overflow_px 0.
- Desktop: report.json records NO desktop scrollWidth (only mobile_layout is present) — desktop 1440px scrollWidth is UNDETERMINED from the evidence.
- Readiness-card screenshots at 1440px and 390px: NOT available — the full-page screenshot exceeds image validation limits and cannot be viewed, desktop screenshot.png shows only the hero, mobile screenshot shows only the hero. Card wrap/no-sideways-scroll at either width therefore not visually confirmed by this inspector.

### (g) $49 Fix-It Report card — WITHHELD (byte-identity)
- Current wording recorded verbatim (document-text, after JSON-LD card + "Check another website" button, before "How it works"): bridge "Everything above is free and stays free — the $49 Fix-It Report is the same score, 7 fixes and 7-day plan in one file to keep."; heading "Get the full report — $49"; "Fix-It Report (test price)"; "For one website — your top fixes, written so you can do them this week."; "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not."; "No cheaper step to buy first — $49 once is the only paid step on this page."; "Your free report above already has your score and all 7 fixes. This one adds your score over time, every check, the suggested title, description and heading, and the 7-day plan."; "Yours to keep — the file downloads to your device and never expires. Re-read it any time."; bullets "Your score over time — every check you've run, dated, in one file. It's the proof the fixes worked." / "All 7 fixes with the copy-paste steps, in the same file" / "Every check, pass or fail, plus the suggested title, description and heading" / "Your 7-day plan, one small task a day, in the same file"; "No signup. No email. No password. No payment now — this demo just unlocks your report."; button "Get the full report — $49"; "Test price. Demo only — no payment is taken."
- No prior-build $49 text exists in this evidence bundle, so byte-identical-to-before could not be compared.

### (h) Honesty — PASS
- Card is labelled a readiness score: sub "A second number — it never changes your 0–100 SEO score above"; dashboard limit line "This tool cannot ask ChatGPT, Claude or Perplexity for you — it has no server and no way to ask them in the background every day... The readiness score above says whether an assistant can read and quote this page — it doesn't say whether it will. Every number here comes from your page alone, never a made-up number."
- No unobserved AI mention is presented as measured; the sample shows "–" and "not checked" rather than a number.
- Block-level citability explicitly excluded: "This score doesn't judge which paragraph an assistant would quote — that takes a person reading it, not a one-link check."

## Console / network
Latest harness audit (2026-12-18T20-13-46Z): console_errors [], console_warnings [], nav_status 200, settled desktop+mobile. external_fetch_failures 4 — all Google Fonts CSS, "Failed to load resource: net::ERR_SOCKS_CONNECTION_FAILED" (fonts.googleapis.com), i.e. sandbox egress block, not a page JS error. No console error recorded on load or on the sample audit.

## Live-audit behaviour on a real site — UNDETERMINED
Sandbox cannot prove it; not claimed. Only Ayoub's phone tap (or a live-browser agent) can prove the door-checked path (numeric gauge, plain word, "N of 3" count) and the live JSON-LD Copy on a real page.

## What closes this out (live acts only, no code change required)
1. A live-browser pass that clicks the JSON-LD Copy button, reads the real clipboard byte-for-byte against the displayed 343-char block, and times the "Copied"→"Copy" flip (~2s expected).
2. A live-browser pass recording documentElement.scrollWidth at 1440px and 390px plus screenshots of the readiness card at both widths.
3. A live audit on a real site to prove the door-checked path.
4. Trivial artefacts found (not blockers): static HTML honestyLine fallback saying "27 checks" (JS corrects it to 26 at render); stale renderDashboard comment about "anything typed into the AI check form".

## Preservation requirements
- Keep the sample behaviour exactly as verified: door "not checked" → total gauge "–" with no plain word and count line "Search engines not checked on this page — run the audit on your live link to see which ones can read it."
- Keep Sunrise Bakery sample intact: 60/100 Grade C, 26 checks, 7 fixes, weights 53/14/18/15.
- Keep the readiness card labelled as readiness only — never claim the AI engines were asked, never present an unobserved AI mention as measured, keep the block-level exclusion line and the llms.txt "not checked" line.
- Keep the one-link rule: no new fetch and no new input for the readiness card (it must keep reading only checks/aiRobots/schema already computed).
- Keep the $49 card wording/position as recorded verbatim in this note until a deliberate, user-approved change is made.
- Keep the JSON-LD block generated by JSON.stringify(obj,null,2) with the 343-character label; do not hand-edit the displayed JSON.
