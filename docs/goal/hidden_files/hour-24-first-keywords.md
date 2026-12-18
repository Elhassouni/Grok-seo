# Hour 24 — First keywords for a brand-new site

- Sprint: Tue 2026-12-15 19:39 → Fri 2026-12-18 19:39 Africa/Casablanca. Last hour of the Hours 21–24 build/test/launch block.
- Ran: 2026-12-16 18:41–18:59. Team model: Coordinator → Researcher → Builder → Checker.
- Full research: `hidden_files/hour-24-first-keywords-research.md`. Spec: `hidden_files/hour-24-first-keywords-spec.md`. Checker note: `hidden_files/hour-24-checker-note.md`.
- Artifact NOT touched this hour (locked for the Build 2 defect fix). Hour 24 produced a SPEC ONLY, same pattern as Hour 23. Checker sign-off: PASS (SPEC ONLY).

## Topic

First keywords for a brand-new site — how the top competitors pick winnable phrases for a zero-authority, zero-traffic site, and what a one-link, no-server tool can honestly show — to validate/refine the Build 3 spec (`build-1-2-3-specs.md` §Build 3) before the build team applies it.

## Findings (5)

1. **KWFinder (Mangools) judges "easy" from the real results page.** KD 0–100 is built from the Link Profile Strength (Moz DA/PA + Majestic CF/TF) of every URL on page one, weighting weak pages in. Bands 0–14 easy, 15–29 still easy, 30–49 possible. KD is cached up to 30 days and costs one SERP lookup per keyword; its Relative KD re-scores against your own page — so a zero-link site faces the hardest version of every keyword.
2. **Ubersuggest's winnable shape is the Questions tab** (what/why/how/when/where/can), which "maps directly to how people prompt AI tools". Free tier is 3 searches a day — a sample, not a plan. Its difficulty scores run low and drift (~23 points off when un-refreshed; volumes 46% high vs Google Ads in a Dec 2026 check).
3. **"Easiest first" honestly means long-tail, local, question — never volume.** Four 2026 guides agree: target KD under 20, under 10 in the first 90 days, 5+ word question phrases. "Ten keywords at 100 searches each beat one keyword at 5,000 you'll never rank for." The real test: open a private window and check whether weak pages (forums, Reddit, small blogs, old pages) rank in the top 10.
4. **LowFruits is the purest proof "easy" is a property of the results page.** It flags "weak spots" (low-authority domains, forums, pages whose titles miss the keyword) and says 2+ weak spots in the top 10 = winnable; it deliberately keeps tiny-volume phrases other tools discard. Its Keyword Golden Ratio must NOT be borrowed — it needs a volume number we cannot honestly know.
5. **What a static one-link tool can honestly derive — and the inherited defect.** Five phrases can be built from the audited page's own name/topic/city/schema words, no extra fetch or key. It must never invent volumes, difficulty scores, rankings, or a "rank in 3–6 months" promise; OpenSEO re-confirmed NOT an option (Docker + DataForSEO key; our page is static, no server, no key). Critically, Build 3 inherits the Build 2 defect: the 18:12–18:17 probe proved the topic cleaner still lets CTA filler through ("Where can I find call today in Denver?", "Where can I get every body near me?") — without the cleaner fix, the keywords block prints salad as keywords. The Build 3 spec's example list already shows the risk ("cakes Austin bakery" is not a phrase anyone types), and its "which page" rule contradicts its own example (names a "birthday-cakes page" the audit never saw).

## Competitor intel (standing rule)

- **Mangools / KWFinder** — the one this hour. Five tools in one subscription; bundle Basic $61/month vs SEO-only $49/month (re-verified live 2026-12-16 evening); free 5 lookups/day. It earns by quota-only plan differences, with the 500-prompt AI bundle as the hook. Ubersuggest and LowFruits covered as second/third.

## The one concrete change

Refine the Build 3 spec's phrase-building rules (SPEC ONLY — `hidden_files/hour-24-first-keywords-spec.md`):
(a) Precondition: the Build 2 topic-cleaning fix lands and is Checker-signed first; phrases built only from cleaned name/topic/city; honest empty state ("We couldn't tell from your page what you sell or where…") if no usable cleaned topic exists.
(b) A fixed five-slot shape ladder replacing the free-form example: 1. buyer question, 2. most specific service + city, 3. service + city, 4. brand + city labelled "people who already heard your name", 5. broader phrase labelled "aim for this later". Real word order only.
(c) Audited page only — never an invented second page (fixes the spec's "birthday-cakes page" contradiction).
(d) "Google it yourself" line: "Google each phrase in a private window — if small sites, forums or old pages show up on the first page, you can win it."
(e) "Why these five" line: "These phrases say exactly what you do and where you are, so fewer sites compete for them — that is what makes them winnable for a new site, not how many people search them."
Everything else in the Build 3 spec stays untouched.

## Checker sign-off

PASS (SPEC ONLY), 2026-12-16 ~18:59. Every cited anchor verified against `build-1-2-3-specs.md` (476 lines, none stale); both verbatim quotes match word for word; the "birthday-cakes page" contradiction is genuinely fixed. The Build 2 precondition is load-bearing and grounded: `cleanAiTopic` exists in the mirror (line 3196) but strips only name/city words — no CTA/filler strip — so the defect it guards against is real. Sample safety holds (Sunrise Bakery 60/100, Grade C, 53/14/18/15, 2-free/5-locked, $49 untouched); one-link rule and honesty rules hold; OpenSEO not embedded.

Caveats for the apply hour: (1) partial detection unspecified (city missing / name missing has no stated rule; recommended: city missing → empty state; name missing → empty state or a logged four-phrase variant, never a fabricated name); (2) four Checker targets added — slot-5 rendering check, stale-keywords clear test on a second audit in the same page load, non-homepage paste test, missing-city/missing-name edge case; (3) three minor notes (slot 4 called "easiest to win" vs "easiest first" ordering; "why these five" slightly over-claims for slot 5; "next phrase down the list" has no next phrase after slot 5) — none a defect. Live block still needs a rendered check (desktop + 390px, plumber/yoga pastes) in the apply hour, after Build 2 is Checker-signed PASS and anchors are re-grounded.

## Coordinator decisions (open questions answered)

1. If the Build 2 cleaner fix slips, Build 3 waits — agreed (Researcher recommendation). No salad phrases ship.
2. Slot 5 stays inside the five — agreed.
3. "Google it yourself" line as specified — agreed.
4. Checker to test slot 1 specifically on the plumber/yoga pastes — agreed; already in the Checker targets.

## Build 2 re-check — carried forward (NOT signed off)

- The v44 fix (18:12–18:17 probe, `hidden_files/build2-recheck/results.json`): question COUNT fixed (3–5 everywhere), but topic cleaning still leaves word salad on CTA-heavy pages ("call today", "every body"). Defect back to the build-team Builder: strip CTA/filler phrases, never use a bare adjective phrase as the product; re-probe plumber + yoga pastes.
- Live audits all fell back to paste; Guardian/BBC Microlink robots.txt returned 429 — free tier exhausted after ~30+ probe calls today. Netflix live ran (Microlink 200s) but the captured Door still reads "Not checked here" and score "?" — open question whether the live audit completed the AI check.
- Build 2 stays OPEN; Build 3 must not start until Build 2 is signed off PASS. Hour 21 stays OPEN (live verification BLOCKED — Ayoub decided 17:44 NOT to go live right now, no re-share until he says so).

## Block status

- Hours 21–24 build/test/launch block complete as a research block. Hour 21 OPEN (live verification blocked), Hour 22 code PARTIAL PASS / live BLOCKED, Hour 23 spec PASS, Hour 24 spec PASS.
- Hours 21–24 block update due after this hour — draft in this run's final result for the main agent.
- Next: Thu 2026-12-17 rotation repeats deeper (competitors, sales, Reddit/social pains, audit quality, sales outreach, build/test/launch). Final report Fri 2026-12-18 19:39.
