# Hour 67 — Log

**Hour:** 67 (third hour of the Hours 65–68 block; rotation: Reddit/social pains, deeper).
**Date:** Friday 2026-12-18, 13:41–14:07 Africa/Casablanca.
**Status:** DONE — live build, two Checker PASSes. Preview only; public link NOT re-shared (still v89).

## Topic

"Chrome says my site is Not Secure" — the browser-warning pain. Fresh angle: no prior research file mentions the HTTPS row or "Not secure" (grep verified). Fourth member of the Hour 60/63 honesty family: the audit reads five letters (`https://` at the front of the typed address) and then promises "browsers don't warn visitors away", while the certificate — the thing browsers actually warn about — is never checked.

## 5 findings (Researcher: `hour-67-reddit-pains-research.md`)

1. **The pain is real and current** — six independent December 2026 guides describe the same scene (owner opens their own site, browser warns the visitor); five published/updated in the last two weeks. The warning lands worst at the contact form — "a customer about to type their phone number sees a warning and backs out".
2. **Verified live: the row passes on one regex** — mirror line 3302: `if(/^https:\/\//i.test(url))` → pass "Google trusts secure pages and browsers don't warn visitors away." Weight 4, group G1. An expired certificate, a cert covering bare domain but not `www`, or http resources mixed into an https page all pass green with no fix card.
3. **The stakes rose in October 2026** — Chrome 154 turned on "Always Use Secure Connections" for everyone; the label became a permission page before the site loads. Certificates: max 200 days since 15 Mar 2026, 100 days from Mar 2027, 47 days from 2029 (CA/Browser Forum). Mixed content now breaks the page silently instead of warning.
4. **The tool's own fix card already knows the real test** — fix steps (lines 3560–3564): "Open your site and check the address starts with https:// and shows a padlock, with no warning" — but they only appear when the row fails. The fail branch is honest; the pass overstates. Sibling flagged, NOT this change: the fix step says "shows a padlock" but Chrome removed the padlock in 2023 (tune icon now).
5. **The sample proves the pass** — unlike Hour 63: `SAMPLE_URL` is `https://sunrisebakery.example/...` (line 5519), so the sample's security row passes and the latest harness audit renders the sentence.

## Competitor intel

- **Cloudflare (the one, NEW as lead):** sells DNS/CDN/DDoS/WAF per domain; strongest solution is Universal SSL — a free, auto-issued and auto-renewed certificate on every plan including Free $0. Earns on Pro $20/mo billed yearly ($25 monthly), Business $200/$250, Enterprise custom (prices checked on Cloudflare's own page 5 Dec 2026).
- **SSL Labs (second, NEW):** Qualys's free SSL Server Test, no account; strongest solution is the A+–F grade over four scored areas (certificate, protocol, key exchange, ciphers) plus browser handshake simulation; T = untrusted cert, M = name mismatch. No disclosed paid tier.
- **Really Simple Security (third, NEW):** WordPress plugin (ex Really Simple SSL), ~3.5M installs, 4.9★; strongest solution is the mixed-content fixer (swaps http:// URLs to https:// on the fly). Free covers SSL setup + redirect + mixed-content fix; Pro $49 first year, renews $69/yr (1 site).

## The one concrete change this hour

**APPLIED (Hour 62's "no cheaper step" line, spec `hour-62-build-spec.md`):** one new static `.order-once` paragraph inside `#orderCard`, directly after the "$49 once" paragraph and directly before "Yours to keep": "No cheaper step to buy first — $49 once is the only paid step on this page." New build `027cc031-537c-4d82-9389-6cba2a63b8a5`, built 2026-12-18T13:48:17Z, SHA `7241a6c6…add1e7`. Pre-change snapshot captured at `hidden_files/hour-67-pre-change/index.html` (466,991 bytes, 5,724 lines, SHA `7c36e1f3…`). Coordinator's own byte-diff: exactly one hunk (`1525a1526`, +112 bytes, 5,724 → 5,725 lines), nothing else differs.

## Researcher's one concrete change (QUEUED, spec `hour-67-build-spec.md`)

Reword the "Secure address (https)" row's PASS branch only: old "Google trusts secure pages and browsers don't warn visitors away." → new "Your address starts with https://. This check only reads the address — it doesn't check your certificate, so open your site on your phone and look for a warning before sharing it widely." No score, weight, label or status change; fail branch, summary mapping, "what happens" line, fix steps untouched. Queued after Hour 66's comparison line.

**Builder corrections to the Researcher (recorded in the spec, not repeated):**
1. **Report parity — the big one.** The Researcher claimed the new sentence "WILL appear in both downloaded report files" because "both builders list every check via c.detail". Wrong for the free file: the $49 file DOES list every check via `c.detail` (FULL CHECKS loop, lines 5050–5051), but the free file builder (`freeLines`, 5059–5091) has no FULL CHECKS section and no `checks.forEach` loop at all — no check detail appears in the free downloaded report. Correct reach: page + $49 file only. Free-file parity would be a second, separate change.
2. **Wrong citation:** the Researcher cites "line 4948, `checkRowHtml`" as "the $49 file's check list" — `checkRowHtml` (4944–4947) is the on-page renderer; the $49 loop is 5050–5051. The cited "free file FULL CHECKS (line 5050)" does not exist.
3. **Line drift:** all anchors shifted +1 after line 1526 (Job 1's paragraph landed); the spec anchors on exact text, not numbers.

## Checker sign-offs

- **Checker 1: PASS** (inspection `b6f8f034`, note `hour-67-checker-note-1.md`). Own fresh inspection; did not copy the Builder's inspection id or verdict. Byte-diff proves exactly one hunk (+112 bytes, 5,724 → 5,725 lines); new line verbatim exactly once at mirror line 1526; sample intact; $49 card byte-identical apart from the added line; exactly one `#siteUrl`; 390px 0px overflow; console errors empty (4 Google Fonts sandbox failures excepted). Queue verified (Hours 53–62 present, 63–67 new texts absent, old texts intact). Evidence gaps: no screenshot scrolled to #orderCard showing the new line wrapping at 390px; no explicit desktop overflow_px value.
- **Checker 2: PASS (probable)** (inspections `df4eedfa` + `27745e28`, note `hour-67-checker-note-2.md`). Independent, own fresh inspections; did not read Checker 1's note or the Builder's inspection id/verdict. Same build, same passes; (f) partial — 0px overflow desktop + 390px but no scrolled-to-`#orderCard` screenshot, so wrapping inferred from CSS + overflow measurement; (b) NOT PROVEN in its session — no byte-diff runnable, line count read as 5,726 (+2 for a +1-line change), unexplained. Recorded as an open item for the Coordinator, not a defect.

## Coordinator ruling — line-count discrepancy RESOLVED

Checker 2's open item (b) is closed by my own diff (run 14:07, after both Checkers): pre-change snapshot SHA verified `7c36e1f3…`, 5,724 lines / 466,991 bytes; current mirror 5,725 lines / 467,103 bytes (+112); `diff` shows exactly one hunk, the new paragraph, nothing else. The "5,726" counts in the Builder's Job 2 inspection and Checker 2's read are a counting-method artefact (splitting content on `\n` counts the trailing newline as an extra empty line) — same file, different counting. Checker 2's PASS stands; item (b) is now proven, not probable. Future hours: cite `wc -l` counts, not split counts.

## Queue after this hour

Hour 63 social-row pass reword → Hour 64 80+ verdict reword → Hour 65 coverage line → Hour 66 comparison line → Hour 67 HTTPS pass reword.

## Open items carried forward

- Support contact + refund rule for the $49 card — still unanswered.
- Done-for-you scope / turnaround / guarantee — still unanswered (Ayoub picked $299 on 2026-12-17 23:22; no reply since).
- Blog team: articles 22/23 date updates + Learn card 28 pending apply in the next spec-only/free window; article 29 Editor check next cycle (~17:19).
- **GitHub Pages (moved during this hour, outside the sprint):** Ayoub enabled Pages himself at 13:51, but the address redirected to the custom domain wisenotes.me, which does not resolve. The domain comes from a CNAME file he added in 2018 to his own repo Elhassouni/Elhassouni.github.io; Muse's attempt to delete it at 14:00 was blocked (403). Ayoub removed the CNAME himself at ~14:05 (confirmed gone via the API), but a live check at 14:06 still redirected to wisenotes.me — likely GitHub propagation or browser cache; re-check scheduled ~14:16. Carried to the final report: the Pages launch is one re-check away from working, or one DNS decision away if the redirect persists.
- Spec open items (Hour 67 build spec): "padlock" word in the HTTPS fix steps (later hour's one-word fix); certificate/mixed-content reading as a later capability change (needs a second check, changes scores); http→https redirect check (needs a second fetch); certificate-expiry reminder; free-file parity for the HTTPS reword is a separate change if wanted.
- Researcher open items: no direct Reddit thread URL captured (third hour running — site:reddit.com query returned nothing; pain evidenced by six December 2026 guides plus Google's October 2026 Chrome change).
- Pre-existing "27 checks" static placeholder vs rendered 26 — standing item, not this change.
- No 390px screenshot scrolled to #orderCard exists yet (both Checkers) — wrapping rests on 0px overflow measurement; only Ayoub tapping the preview on his phone proves the on-screen line.
- No WhatsApp message this hour — Hours 65–68 block update due after Hour 68.
