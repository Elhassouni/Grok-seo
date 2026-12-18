# Hour 24 — Checker note (SPEC ONLY)

Date: 2026-12-16 ~19:00. Checker: Hour 24 Checker.
Spec under verification: `hidden_files/hour-24-first-keywords-spec.md` (Builder, ~18:55).
Artifact: NOT touched this hour (Build 2 lock respected). This note is read-only verification of the SPEC file only — nothing rendered, so no screenshots exist for this hour.

## Verdict: PASS (SPEC ONLY — NOT a live-build PASS)

The spec is correct, complete, grounded in the Build 3 spec as it stands, and safe to apply after Build 2 is Checker-signed PASS. The Researcher's flagged contradiction is genuinely fixed, the five-slot ladder is internally consistent, and the Checker targets are the right ones, with four additions below.

---

## 1. Anchors checked against `build-1-2-3-specs.md` (476 lines, as the spec claims)

Every anchor in the spec's §0 was verified by direct read/grep. All correct, none stale:

| Anchor (spec §0) | Claimed | Found |
|---|---|---|
| Build 3 heading | line 392 | line 392: `# BUILD 3 — First keywords (five winnable phrases, easiest first)` ✓ |
| Placement (`#dashBody`, after Build 2 block) | lines 394–397 | lines 394–397, verbatim ✓ |
| "What it shows" + ordering rule | lines 399–406 | heading line 399; "Easiest first = most specific first" lines 405–406 ✓ |
| Example list (REPLACED by §3) | lines 411–418 | 411 "fresh bread Austin"; 413–414 "birthday cakes Austin" + "your birthday-cakes page"; 415 "bakery Austin fresh pastries"; 416 "Sunrise Bakery Austin"; 418 "cakes Austin bakery" + "your birthday-cakes page" ✓ |
| "We don't know" volume line (kept) | lines 422–427 | bullet starts line 422; the verbatim line itself is lines 424–427 ✓ |
| "Which page" rule (CORRECTED by §4) | lines 428–432 | bullet starts line 428 ✓ |
| Honest empty state (kept) | lines 433–436 | lines 433–436 ✓ |
| "Each phrase is plain text…" | lines 437–438 | line 437 ✓ |
| Anchors to confirm at apply time | lines 440–448 | heading line 440 ✓ |
| Verification checklist (EXTENDED by §7) | lines 450–459 | heading line 450, items through line 458 ✓ |
| Apply order | lines 463–473 | heading line 463; section runs to ~472 (guardrail heading at 474) — accurate within a line ✓ |
| OpenSEO guardrail (UNCHANGED) | line 476 | line 476 is the guardrail body paragraph (heading at 474) ✓ |

Two verbatim quotes re-checked word for word against the spec file:
- "We don't know" line (§5): spec's quote matches file lines 424–427 exactly, em dash included. ✓
- Honest empty state (§2(c)): spec's quote matches file lines 433–436 exactly. ✓

## 2. The flagged contradiction — FIXED, does not survive

The Researcher's finding: the Build 3 spec's rule (lines 428–432, "do not invent other page URLs") contradicts its example, which names a "birthday-cakes page" the audit never saw (lines 413–414 and 418 — both confirmed above). The refinement fixes it three ways:
- §3 deletes the whole example list outright ("deleted and must not be reused").
- §4 replaces the rule with audited-page-only ("your homepage" only when the audited page IS the homepage, else "the page you just checked"; "never name a second page").
- All five sample plain lines in §3 say "Your homepage should say this" — no second page named anywhere in the refinement.

No "birthday-cakes page", no invented page name or URL survives anywhere in the refinement. ✓

## 3. Precondition grounding — the defect is real, the gate is load-bearing

§2(b) requires phrase-building from `cleanAiTopic` (or its successor) after the Build 2 defect fix. Grounded against the local mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (3,965 lines — no further drift since Hour 23's check; it was 3,937 → 3,965 during Hour 23 and still reads 3,965 now):
- `cleanAiTopic` exists at mirror line 3196; `buildAiQuestions` at 3209. The function reference in §2(b) is real.
- The current cleaner strips only name/city words and `AI_STOP_WORDS` — it has NO CTA/filler strip. "call today", "contact us", "learn more" and "every body"-style H1 words would pass straight through if they sit in the topic or URL slug. The Build 2 defect the precondition guards against is therefore real and still present in the mirror, and §2(a)'s hard gate (Build 3 waits for the cleaner fix + Checker PASS) is correctly framed, not decorative.

## 4. Internal consistency — five-slot ladder, precondition, empty state, audited-page-only, the two verbatim lines

- **Ladder vs the spec's ordering rule.** Original rule: "Easiest first = most specific first". Ladder: question (7 words) → most specific service+city (5) → service+city (3) → brand+city (3) → broader head term (4). Slot 5 is longer in words than slots 3–4 but broadest in meaning — the ladder orders by intent-specificity, not word count, which matches the research (head terms belong to established sites; the 2026 guides' 5+ word guidance is about the winnable end). A Builder must NOT re-order by word count; the spec's fixed order ("exactly these five slots, in this order") prevents that. Consistent.
- **Precondition vs the ladder.** Slot 1 reuses the Build 2 buyer-question shape, so it inherits any remaining word salad — the spec says so explicitly (§3, slot 1) and the §2 precondition exists to prevent it. No contradiction; the dependency is stated, not hidden.
- **Empty state.** §2(c) triggers on "no usable cleaned topic" and replaces the whole block; it never sits beside invented phrases. Consistent with the original spec's empty state (lines 433–436, quoted verbatim). See §6 below for the one gap: partial detection.
- **Audited-page-only.** §4 is consistent with the corrected rule and with §3's sample lines. The only wording the applying agent must get right is the homepage/non-homepage switch, which §7 target 5 tests.
- **"Google it yourself" line (§5(d)).** Present verbatim as specified. It is the honest replacement for a difficulty score and matches the research (KWFinder shows the ten results; LowFruits flags weak spots; all four 2026 guides say "open a private window and look at the top 10"). It sends the owner to Google, off the tool — the Researcher's open question 3, resolved in the spec as "keep as specified". No conflict with the one-link rule: it is advice text, not a link or a new input.
- **"Why these five" line (§5(e)).** Present verbatim as specified, placed directly under the block heading alongside the kept "we don't know" line. See the minor note in §5 below.
- **One-link rule.** The block is display-only: no new input, no keyword/description/location/signup field. ✓
- **Honesty rules.** No invented volumes, difficulty scores, rankings or visitor numbers anywhere in the refinement; no "rank in 3–6 months" promise; OpenSEO explicitly NOT embedded (§6, guardrail line 476 in force — static page, no server, cannot hold a DataForSEO key). ✓

## 5. Minor notes for the applying agent (NOT defects — no FAIL, no board defect)

1. **Slot 4 is called "the easiest slot to win" (§3) while the ladder is ordered "easiest first".** Terminological tension only: "easiest" in the ladder means the most specific winnable phrase for a *new* customer first; slot 4 is easiest to rank but brings no new customers. The fixed slot order and the plain line ("people who already heard your name") both prevent confusion. Do not re-order the ladder by "easiest to rank" (brand first).
2. **The "why these five" line slightly over-claims for slot 5.** It says "fewer sites compete for them" for all five, but slot 5's own plain line says "bigger sites compete for it now". The slot-5 line corrects it in place, so the owner is not misled — read the heading line as a statement about the set (vs head terms), with slot 5 as the labelled exception.
3. **"Aim for the next phrase down the list" has no next phrase after slot 5.** The "Google it yourself" line is general guidance over the list; for slot 5 the honest reading is the slot-5 line itself ("aim for this later"). If the owner checks slot 5 and finds big brands, there is nothing below it — the slot-5 label already says so.
4. **§0's "Apply order" range (463–473) is accurate within a line** — the section ends at ~472 before the guardrail heading at 474. Trivial; no correction needed.

## 6. GAP — partial detection is unspecified (open question for the apply hour, not a FAIL)

§2(c) triggers the honest empty state only when no usable *cleaned topic* exists. But all five slots need a **city**, and slot 4 needs the **name**:
- Topic + name detected, city missing → every slot needs a city; the spec does not say whether the block shows the empty state or city-less phrases. It must show the empty state (city-less phrases like "fresh bread" with no place are not winnable local phrases and would mislead).
- Topic + city detected, name missing → slots 1–3 and 5 can be built, slot 4 cannot. The spec does not say whether the block shows four phrases, the empty state, or a slot-4 line with a missing name. It must never invent a brand name.

The original spec has the same ambiguity ("If name/topic/city can't be detected" — any vs all), so the refinement did not create it — but the refinement is the place to close it, since §2(c) now defines the trigger precisely for the topic only. **Recommendation for the apply hour:** city missing → empty state; name missing → empty state OR a logged four-phrase variant with slot 4 omitted (never a fabricated name); the applying agent decides, logs the choice on the board, and the Checker tests it (new target 15 below).

## 7. Checker targets (§7) — the right targets, with four additions

Targets 1–11 are correct and testable as written: no filler in any phrase (target 1); slot 1 is a question with the plumber/yoga slot-1 paste tests — "call today" and "every body" must not appear (target 2, the exact Build 2 probe failures); slot 4 brand+city with "people who already heard your name" (target 3); slot 5 broader with "aim for this later" (target 4); audited page only in every plain line (target 5); both new lines verbatim plus the "we don't know" line (target 6); no number anywhere (target 7); CTA-heavy paste test + empty state on no usable topic (target 8); sample unchanged (target 9); mobile 390px 0px overflow, Builds 1–2 intact (target 10); real word order, read aloud (target 11). Four targets are MISSING and must be added at apply time:

12. **Slot-5 rendering check.** Slot 5 renders inside the five with its "aim for this later" label visible and not truncated at 390px, and it is not visually promoted as a phrase to chase now (if all five cards look identical, the label is the only signal — verify it reads at a glance).
13. **Stale-keywords clear test.** Run a second audit in the same page load (a different site after a CTA-heavy paste, or a clean site after a blocked one) — the keywords block must be replaced, never show the previous site's phrases. (Same pattern as Hour 23's stale-badge test.)
14. **Non-homepage paste test.** Audit a non-homepage URL — every plain line must say "the page you just checked", never "your homepage".
15. **Missing-city / missing-name edge case.** Paste a page with a detectable topic but no city, and one with topic+city but no brand name — the block must show the honest empty state (or the behaviour the applying agent logged under §6 above), never city-less phrases, never a slot-4 line with a missing name. A brand-only page (name detectable, no service topic) must likewise show the empty state, not service phrases invented from the name.

## 8. Sample safety — NOTHING changes for Sunrise Bakery

The refinement touches no scoring code, no weights, no fix cards, no $49 wording: it is a spec file only. Sample stays Sunrise Bakery 60/100, Grade C; 53/14/18/15 weights, 2 free fixes (+6/+8, 60 → about 74), 5 locked fixes and the $49 card are all untouched. The sample dashboard will presumably show the keywords block with the worked-example phrases (§10.2: wording finalised from the live page at apply time) — that is expected, not a change to the sample's score. §7 target 9 covers it at apply time. ✓

## Caveats that still stand

- This PASS covers the SPEC file only. The live keywords block still needs a rendered check (desktop + 390px mobile screenshots, plumber/yoga paste tests, targets 12–15) in the apply hour, after Build 2 is Checker-signed PASS and after the spec's anchors are re-grounded against the live artifact and the live spec file.
- The spec's own §0 warning applies: `build-1-2-3-specs.md` moves as Builds 2 and 3 land. All line numbers above were verified against the file as it stands at ~19:00 on 2026-12-16 (476 lines); the applying agent must re-ground them at apply time.
- Build 2 stays OPEN (topic-cleaning defect, board). Build 3 must NOT start until Build 2 is signed off PASS. The §2 precondition is a hard gate, not a preference.
- No live sites were verified in this check (no live browser); nothing here asserts anything about a live site's robots.txt, keywords or rankings. The plumber/yoga paste expectations in §7 target 2 are re-tests of the Build 2 probe failures (2026-12-16 18:12–18:17), to be run live at apply time.
