# Hour 59 — Build Spec: Stale-Preview Sentence (Google Still Shows My Old Title)

**Status:** SPEC ONLY — NOT applied. Written for the apply-hour Builder.
**Date:** 2026-12-18 ~06:00 Africa/Casablanca
**Source research:** `hidden_files/hour-59-reddit-pains-research.md` (Hour 59, "Google still shows my old title")
**Artifact:** `seo-quick-check`

---

## 1. Grounding — the build this spec is written against

- **Inspection:** `cc9c5ffb-080b-4b3d-91ce-54267eb623e8` (repair_authorized: false, 2026-12-18 ~05:49–05:51)
- **Build id:** `0a86813c-edef-4ef9-9512-b0b675b7ca1c`
- **Manifest built_at:** `2026-12-18T05:48:21.109626183+00:00` (CVM manifest `2026-12-18T05:48:22.266988798+00:00`, same source SHA)
- **Content SHA-256:** `0cbd994538d062c350f421cb4ff0a631c06083d356c6367fefe676ebd2f2b12d`
- **Previous build:** `468fc42e` (2026-12-18T04:49:53Z, SHA `2f3171f9…`) — superseded by this build.
- **Inspection verdict:** PASS with two noted caveats (see §6).
- **Public link:** NOT re-shared — still serves v89. Do not re-share.

The Hour 54 bridge paragraph has landed in this build and was verified in the grounding inspection: "Everything above is free and stays free — the $49 Fix-It Report is the same score, 7 fixes and 7-day plan in one file to keep." appears verbatim, exactly once, directly after the "Check another website" button and directly before `#orderCard`, in desktop and 390px renders. The mirror copy (`~/workspace/ts-spaces/seo-quick-check/index.html`, 5,717 lines) shows it as a plain `<p>` at line 1516. The bridge edit added exactly 2 lines to the file (5,715 → 5,717: the paragraph plus one blank line).

**Anchor line re-grounded:** the Google preview card muted line is at mirror line **1487** — the same line number the research file cites. The bridge edit sits below it (line 1516), so the anchor did not shift. The line number is confirmed against the post-Hour-59 mirror, not carried from the research file alone.

---

## 2. The change (one sentence appended to one existing line, nothing else)

In the Google preview card (`#serpCard`), append the staleness half to the existing muted line. The rewrite half stays word-for-word; only the new clause is added.

**Current text (mirror line 1487, verbatim, exactly once in the file):**

> This is what your page asks Google to show — Google sometimes rewrites titles and descriptions.

**New text (verbatim, exactly once):**

> This is what your page asks Google to show — Google sometimes rewrites titles and descriptions, and it may still show your old title for a few days or weeks after you change it, until it visits your page again.

---

## 3. Exact insertion point

- **Element:** `<div class="card" id="serpCard">` — the "What Google shows" card.
- **Anchor markup (verified from the post-Hour-59 build source, mirror lines 1484–1490):**

```html
<div class="card" id="serpCard">
  <div class="label">What Google shows</div>
  <p class="hand serp-doodle-label">this is how Google shows you <svg class="doodle-arrow" id="serpDoodle" viewBox="0 0 40 34" width="34" height="30" aria-hidden="true"><path d="M6 4 C 14 16, 22 20, 30 26 M 24 22 L 30 28 L 34 20"/></svg></p>
  <p style="color:var(--muted);font-size:.92rem;margin:-6px 0 12px">This is what your page asks Google to show — Google sometimes rewrites titles and descriptions.</p>
  <div class="serp-url"><span class="serp-favicon" id="serpFav">S</span><span id="serpUrl"></span></div>
  <div class="serp-title" id="serpTitle"></div>
  <div class="serp-desc" id="serpDesc"></div>
  <div class="serp-note" id="serpNote"></div>
</div>
```

- **What changes:** only the text inside the muted `<p>` on line 1487. Its tag, inline style, position and siblings are untouched.
- **What does NOT change:** `#serpNote` (mirror line 1491, fires only when there is no description at all), the serp title/description/URL elements, the drafter, the robots tester. No new element, no new CSS/JS/id/link/input/signup.
- **Sample-proves-it:** the sample's preview card shows the same muted line (Sunrise Bakery), so the sample proves the change renders.

---

## 4. What stays untouched

- **Sample audit:** Sunrise Bakery, 60/100 Grade C, 26 checks (4 fix / 10 improve / 12 good), all 7 fix cards, 7-day plan — unchanged.
- **$49 card wording:** heading "Get the full report — $49", the "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not" line, its four bullets, and the reassure line "No signup. No email. No password. No payment now — this demo just unlocks your report" — all unchanged, byte for byte.
- **Hour 54 bridge paragraph** (line 1516) — unchanged.
- **Hero teaser:** the landed "all 7 fixes" line (mirror line 1299) — unchanged.
- **Hour 58's clock sentence — different element, different clock:** the re-check prompt (mirror line 1458) reads "This check updates as soon as your changes are published — Google itself typically needs 3–6 months to show the benefit in search." Hour 58's queued appendage ("That 3–6 month wait starts the day you publish a fix — not the day you read this audit — so the sooner a fix goes live, the sooner Google can start on it.") is a different sentence about a different clock (3–6 months for the ranking benefit to show) in a different element (the "Fixed something?" prompt in the score area). This change is about the snippet clock (days to weeks for the stored title to update) in the preview card. Do NOT touch the re-check prompt in this change, and do NOT merge the two sentences.
- **Both "Google is slow" lines reading together:** once Hour 58's clock sentence lands (it queues before this one), the page will carry two timing lines in two places — "a few days or weeks" at the preview card, "3–6 months" at the re-check prompt. They describe different waits (snippet update vs benefit showing) and must read correctly together, not contradict each other. The apply-hour Checker must verify both lines as a pair after Hour 58 lands; if they read as the same promise twice, flag it — do not reword either line inside this change.
- **One-link rule:** no new input, no keyword/description/location/signup field, no email field.
- **No new CSS, id, JS, link, or styling class.** The edit is text inside an existing `<p>` only.
- **No score, points, price, or fix-count change.**

---

## 5. Queue interaction — queues after Hour 58's clock sentence

- **Verdict: INDEPENDENT, sequenced after Hour 58.** This change touches one static line in `#serpCard`; Hour 58's clock sentence touches the re-check prompt (line 1458). No shared markup, no shared text, no shared JS. Applying this change does not require Hour 58 to land first, and it does not block any queued change from landing later — but the queue order is Hour 58 first, so that the apply-hour Checker can verify the two "Google is slow" lines together (see §4).
- **Queue order (for the record):** Hour 54 bridge (LANDED, build `0a86813c`) → Hour 55 cross-tool line → Hour 56 GBP line → Hour 57 aiMention line → Hour 58 clock sentence → **this stale-preview line**.
- **Queue state verified by grep on the post-Hour-59 mirror (Job 1):** Hour 55 cross-tool line 0 hits; Hour 56 `gbpLine` 0 hits; Hour 57 `aiMentionLine` 0 hits; Hour 58 clock sentence ("That 3–6 month wait starts…") 0 hits; Hour 53 new progress sub-line present (line 1279, old text 0 hits); done-for-you free-file line present (line 5081). Do NOT mistake pre-existing copy for the queued lines: the "If you serve customers nearby, set up your free Google Business Profile…" sentence in "Your first visitors" (line 1436) is NOT the queued gbpLine, and the per-card `aiSignalFor()` "For AI assistants:" line is NOT the queued aiMentionLine.

---

## 6. Grounding caveats carried from inspection `cc9c5ffb`

1. **No baseline diff:** the inspection evidence contains no pre/post diff against the Hour 54 baseline, so "no other element moved / nothing new introduced" for the Hour 59 build is inferred (single source write + matching rendered text), not byte-proven. The apply-hour Checker should re-verify by grep that the muted line changed in exactly one place.
2. **Console:** `console_errors` is empty, but the harness logged 4 Google Fonts resource failures as `console.error` (sandbox egress block on fonts.googleapis.com, not page JavaScript). Same standing sandbox limitation as prior hours — not a defect.
3. **No cropped screenshot** of the bridge / `#orderCard` junction at 390px, and **no live-audit render** observed (sample audit only; sandbox blocks the live fetch). Standing evidence gaps, same as Hours 51/52/55/56.
4. **Mirror SHA note:** the mirror copy grepped for Job 1 (`sha256 bb9f2739…`) does not byte-match the inspection's content SHA (`0cbd9945…`) — the mirror is the synced source copy, not the built bundle, so grep-based absence counts rest on the mirror, not on the inspected build bytes. The inspection's rendered-text checks corroborate the bridge and sample independently.

---

## 7. Verification checklist for the apply-hour Checker

1. The muted line in `#serpCard` reads exactly as §2's new text, verbatim, exactly once, in desktop and 390px renders.
2. The rewrite half ("Google sometimes rewrites titles and descriptions") is unchanged word-for-word inside the new sentence.
3. Sample intact: Sunrise Bakery, 60/100 Grade C, 26 checks (4 fix / 10 improve / 12 good), all 7 fixes, 7-day plan.
4. $49 card wording unchanged (heading, price line, four bullets, reassure line) — compare against §4.
5. Hero teaser "all 7 fixes" line unchanged; Hour 54 bridge paragraph unchanged.
6. Hour 58's clock sentence (if it has landed by the apply hour) and this line read correctly together as two different clocks in two different places — record both texts in the check note.
7. Exactly one visible `#siteUrl`; 0px horizontal overflow at 390px; no console errors (page JS; font-fetch sandbox failures excepted, see §6.2).
8. No new CSS, id, JS, link, input, or signup/email wording introduced; no other element moved. Grep-verify the new sentence occurs exactly once in the whole file.
9. Record the new build id, manifest timestamp and content SHA from the fresh inspection.
10. Checker sign-off: PASS/FAIL + what was seen, on the team board. FAIL goes back to the Builder with the defect written on the board; do not call the hour done on a FAIL.

---

## 8. Open items

1. **Page-only vs report file?** Should the same sentence go into the free report file, or page-only? Lean page-only — the comparison happens on the page, in front of the preview, not in the file. **Do NOT decide here** — flag for the apply-hour Coordinator. Note Hour 58 OQ2 is the same open question for the clock sentence; decide both together, since both are "Google is slow" lines.
2. **"A minute or so" one-word fix** (Hour 57/58 parked item — Hour 53's "up to a minute" understates the ~66s worst case) is still parked, not this change.
3. **Evidence gap, honest:** no direct Reddit thread URL was captured in the Hour 59 research — the pain is evidenced by four independent December 2026 guides plus Google's own title-link documentation, but a direct r/SEO or r/smallbusiness thread link is still outstanding; worth one check on the next Reddit-pains hour.
4. **AI-search lag** (old titles can keep showing in AI answers too) is noted but NOT in this change — it belongs with Hour 57's AI row, not the Google preview. A later hour can decide whether the AI row needs the same one-line treatment.
5. **"27 checks" placeholder** stays a known pre-existing item (not this hour).
6. Public link still serves v89 — re-share only on Ayoub's explicit ask.
