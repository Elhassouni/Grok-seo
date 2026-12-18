# Hour 24 — First keywords: Build 3 spec refinement (Builder)

Hour 24 of the SEO Quick Check sprint, last hour of the Hours 21–24 build/test/launch block.
Date: 2026-12-16. Builder only — **SPEC FILE, no artifact edit.**

**Status: SPEC ONLY. The artifact was NOT touched this hour.** The artifact is locked for the Build 2 defect fix, and Build 3 must NOT start until Build 2 is Checker-signed PASS (board: Build 2 stays OPEN). This file is queued for the apply hour after Build 2 passes.

**What this file is:** a refinement (patch) of the Build 3 spec in `build-1-2-3-specs.md`, §Build 3 ("First keywords — five winnable phrases, easiest first"). It replaces the spec's phrase-building rules with the Researcher's one concrete change (Hour 24 research: `hour-24-first-keywords-research.md`). It does NOT rewrite the whole Build 3 spec. At apply time the applying agent reads this file **together with** the original Build 3 spec and applies this file's rules wherever they differ; everything else in the original spec stands as written.

Audience (Ayoub, 2026-12-16 02:25): someone who JUST created their website and gets zero traffic. Every line of copy must speak to a brand-new site with no traffic yet.
Rules: inspiration only — never copy a competitor's service, numbers, testimonials or text. One-link rule: the customer gives only their website link, no keywords, description, location or signup.

---

## §0 — Grounding: anchors in the Build 3 spec (verified 2026-12-16 ~18:55)

All line numbers below are against `hidden_files/build-1-2-3-specs.md` as it stands at spec-writing time (476 lines total). The applying agent MUST re-ground them against the live file at apply time — the file moves as Builds 2 and 3 land (the Hour 23 precedent: the local mirror moved +28 lines during a single verification).

| Anchor | Location in `build-1-2-3-specs.md` |
|---|---|
| Build 3 heading | line 392: `# BUILD 3 — First keywords (five winnable phrases, easiest first)` |
| Placement (`#dashBody`, after the Build 2 AI checker block) | lines 394–397 |
| "What it shows" + ordering rule ("Easiest first = most specific first") | lines 399–406 |
| Example list — **REPLACED by §3 of this file** | lines 411–418 |
| "We don't know" volume line (verbatim, kept) | lines 422–427 |
| "Which page" rule — **CORRECTED by §4 of this file** | lines 428–432 |
| Honest empty state (verbatim, kept) | lines 433–436 |
| "Each phrase is plain text the customer can copy" | lines 437–438 |
| Anchors to confirm at apply time | lines 440–448 |
| Verification checklist for the Checker (Build 3) — **EXTENDED by §7 of this file** | lines 450–459 |
| Apply order (Build 3 only after Build 2 is signed off) | lines 463–473 |
| OpenSEO guardrail — **UNCHANGED, still in force** | line 476 |

No anchor cited in this file is stale at writing time. If any anchor has moved or changed wording by apply time, the applying agent says so on the board rather than guessing.

---

## §1 — Why the spec needs refining: three defects in Build 3 as written

1. **The example list breaks the spec's own ordering rule.** The rule (lines 404–406) says "Easiest first = most specific first". The example (lines 411–418) puts a 3-word phrase first ("fresh bread Austin"), a brand phrase fourth, and a jumbled phrase last ("cakes Austin bakery" — nobody types that; "bakery Austin fresh pastries" is not a phrase anyone types either). A Builder following the example instead of the rule would ship word-salad orderings.
2. **The "which page" rule contradicts its own example.** The rule (lines 428–432) says "Only name pages that exist in the audit (the audited URL); do not invent other page URLs". The example names a "birthday-cakes page" (lines 413–414 and 418) that the audit never saw. A brand-new site may have no such page, and the owner would be told to put words on a page that does not exist.
3. **The spec is missing the topic-cleaning precondition.** Build 3 phrases are built from the same `auditState.name` / `auditState.topic` / city inputs as Build 2's buyer questions. The Build 2 re-check probe (2026-12-16 18:12–18:17, on the board) proved the topic cleaner still lets CTA filler through: the plumber paste asks "Where can I find call today in Denver?" and the yoga paste asks "Where can I get every body near me?". Without the cleaner fix, the keywords block prints the same salad as keywords — "call today Denver" as a phrase an owner is told to target.

Research basis (Hour 24): KWFinder judges "easy" from the real results page, not a formula; Ubersuggest's Questions tab is the winnable shape; four 2026 guides agree easiest first means long-tail, local, question-shaped, never volume; LowFruits proves "easy" is a property of the results page, which our static tool cannot fetch — so the block must teach the owner the check instead of printing a number. Full research: `hour-24-first-keywords-research.md`.

---

## §2 — Precondition: the Build 2 topic-cleaning fix lands first (new — §2)

**(a) PRECONDITION — do not build Build 3 until this is true.** The Build 2 defect fix (topic cleaner strips CTA/filler phrases and never uses a bare adjective phrase as the product) must be landed and Checker-signed PASS first. Build 3 is queued behind it (see the Apply order, spec lines 463–473, and the board: Build 2 stays OPEN).

**(b) Phrases are built ONLY from cleaned inputs.** Phrase-building uses only the cleaned `auditState.name` / `auditState.topic` / city — i.e. the output of `cleanAiTopic` or its successor after the Build 2 defect fix — plus words already on the audited page. The cleaner must strip CTA/filler phrases including, but not limited to: "call today", "contact us", "learn more", and "every body"-style generic H1 words lifted from a slogan ("Yoga for every body" → "every body" is NOT a product). It must never use a bare adjective phrase as the product.

**(c) Empty-state rule — never build phrases from filler.** If no usable cleaned topic exists (cleaned topic empty, or only filler words remain after cleaning), show the spec's honest empty state, verbatim (spec lines 433–436):

> "We couldn't tell from your page what you sell or where, so we can't suggest phrases yet — fix the title and main headline first, then re-check"

Never build phrases from uncleaned filler words. Never fall back to generic invented phrases. The empty state replaces the whole five-phrase block; it does not sit beside invented phrases.

**(d) Traceability.** The applying agent lists the five phrases it derived and the cleaned topic/city word each one traces to. The Checker verifies each phrase traces to a cleaned topic word the audited page actually supports (§7).

---

## §3 — Fixed five-slot shape ladder, easiest first (replaces the spec's example list, lines 411–418)

The Builder builds exactly these five slots, in this order. This replaces the spec's free-form example list outright — the old examples ("fresh bread Austin", "birthday cakes Austin", "bakery Austin fresh pastries", "Sunrise Bakery Austin", "cakes Austin bakery", spec lines 411–418) are deleted and must not be reused. **Real word order only:** every phrase must read like something a person would type. A keyword-stuffed fragment ("cakes Austin bakery") is banned by this rule, as is any ordering of page words that no person would type.

Each phrase keeps one plain line: what it means and which page targets it (§4). The Sunrise Bakery wording below is the worked example only — wording is finalised from the live page at apply time, and the applying agent must not invent phrases the page doesn't support.

### Slot 1 — A question a buyer asks
- **Shape:** question word + cleaned topic + city.
- **Sample wording:** "where can I buy fresh bread in Austin?"
- **Plain line (sample):** "People asking where to buy fresh bread in Austin. Your homepage should answer this."
- This is the Ubersuggest Questions-tab shape, and the shape buyers now type into AI assistants — the same buyer-question shape Build 2 builds. If Build 2's question builder is still producing word salad on a given page, this slot inherits it: that is exactly what the §2 precondition exists to prevent.

### Slot 2 — Most specific service + city
- **Shape:** the most specific thing the page sells + city.
- **Sample wording:** "fresh sourdough bread in Austin"
- **Plain line (sample):** "People looking for the most specific thing you sell in Austin. Your homepage should say this."

### Slot 3 — Service + city
- **Shape:** the main thing the business does + city.
- **Sample wording:** "bakery in Austin"
- **Plain line (sample):** "People looking for a bakery in Austin. Your homepage should say this."

### Slot 4 — Brand + city
- **Shape:** the business name + city.
- **Sample wording:** "Sunrise Bakery Austin"
- **Plain line (sample):** "People who already heard your name. Your homepage should say this."
- The plain line must carry the honest label **"people who already heard your name"**. This is the easiest slot to win (nobody else targets your name), but it brings no new customers — the line says so by naming who it is for, and nothing in the block may present it as a way to find new customers.

### Slot 5 — The broader phrase, as the later target
- **Shape:** the wider service phrase (the head term the owner would guess first).
- **Sample wording:** "best bakery in Austin"
- **Plain line (sample):** "Aim for this later — bigger sites compete for it now. Your homepage should say this."
- The plain line must carry the honest label **"aim for this later"**. Slot 5 stays inside the five (it is not a sixth "later" line outside them): it teaches the ladder — what "later" looks like — and stops the owner googling "best bakery in Austin", seeing big brands, and concluding the tool is wrong.

---

## §4 — Which page: audited page ONLY (corrects the spec's rule, lines 428–432)

Every phrase targets the audited page only:

- Say **"your homepage"** only when the audited page IS the homepage.
- Otherwise say **"the page you just checked"**.
- **Never name a second page.** No "birthday-cakes page", no invented page name, no invented page URL — unless the audited page's own links prove that page exists. In the first build, name no second page at all.

This fixes the contradiction between the spec's rule (lines 428–432: "do not invent other page URLs") and its example (lines 413–414, 418: "your birthday-cakes page"). The rule stands; the example is deleted (§3).

---

## §5 — Two new lines, verbatim

### (d) "Google it yourself" line
After the five phrases, one plain-words line, **verbatim**:

> "Google each phrase in a private window — if small sites, forums or old pages show up on the first page, you can win it. If big brands fill the page, aim for the next phrase down the list."

This is the honest replacement for a difficulty score. KWFinder shows the ten results beside its number; LowFruits flags the weak spots in the top 10; all four 2026 guides say "open a private window and look at the top 10". Our tool cannot fetch the results page (no server, no SERP API, Microlink quota already stretched), but the owner can — in ten seconds, for free. The line teaches the check the tool cannot do for them. It also carries the two plain-words signals LowFruits borrows: forums on page one, and few ranking pages using the phrase in their title, both mean an opening.

### (e) "Why these five" line
Directly under the block heading, keep the spec's "we don't know" volume line (verbatim, spec lines 422–427) and add this line, **verbatim**:

> "These phrases say exactly what you do and where you are, so fewer sites compete for them — that is what makes them winnable for a new site, not how many people search them."

The "we don't know" line, kept verbatim (spec lines 424–427):

> "We don't know how many people search these phrases — no tool on this page can count searches, and any number here would be made up. These are phrases a new site can aim at first because they say exactly what you do and where you are."

---

## §6 — What stays untouched

Everything else in the Build 3 spec stands exactly as written:

- Placement: new block inside the dashboard (`#dashBody`, rendered by `renderDashboard()`), directly AFTER the Build 2 AI checker block (spec lines 394–397).
- Exactly five phrases, easiest first, each with one plain line: what it means and which page targets it (spec lines 399–406, as refined by §3–§4 of this file).
- Phrases come from the site's own pages only — business name, topic, city and the words the audited page already uses (`auditState.name`, `auditState.topic`, city detection, page text). No invented volumes, no difficulty numbers, no rankings, no "rank in 3–6 months" promise, no visitor numbers anywhere in the block.
- The honest empty state when name/topic/city can't be detected (spec lines 433–436; see §2(c)).
- Each phrase is plain text the customer can copy; no links to tools that don't exist (spec lines 437–438).
- Warm styling only, same card style as Builds 1–2 (spec lines 446–447).
- **OpenSEO is NOT embedded** (spec line 476, guardrail in force): OpenSEO runs as its own Docker app and its keyword data comes from DataForSEO, a separate pay-as-you-go API (own key, ~$0.08 per 150 ideas). The page is static, has no server, and cannot hold an API key. OpenSEO stays an owner-side research candidate for later, when Ayoub has a machine with Docker (phone-only right now).
- One-link rule holds: no new input, no keyword/description/location/signup field.
- Sample audit unchanged: Sunrise Bakery 60/100, Grade C. $49 wording, free fixes, all sections unchanged.
- Build 3 still must NOT start until Build 2 is Checker-signed PASS (spec lines 463–473).

---

## §7 — Checker targets for the apply hour

The Checker's verification checklist for Build 3 (spec lines 450–459) is extended by these targets. All of them must pass before Build 3 is signed off:

1. **No filler in any phrase.** No CTA/filler word ("call today", "contact us", "learn more", "every body") appears in any of the five phrases. Every phrase traces to a cleaned topic/city word the audited page actually supports.
2. **Slot 1 is a question** (question word + cleaned topic + city). **Slot 1 on the plumber paste must not contain "call today". Slot 1 on the yoga paste must not contain "every body".** (These are the two Build 2 probe failures, 2026-12-16 18:12–18:17 — the apply-hour Checker re-runs those exact pastes.)
3. **Slot 4 is brand + city** with the plain line carrying **"people who already heard your name"**.
4. **Slot 5 is the broader phrase** with the plain line carrying **"aim for this later"**.
5. **Every plain line names the audited page only** — "your homepage" when the audited page IS the homepage, otherwise "the page you just checked". No invented second page anywhere in the block.
6. **Both new lines present verbatim** — the "Google it yourself" line (§5(d)) and the "why these five" line (§5(e)) — plus the spec's "we don't know" volume line verbatim (§5).
7. **No volume, difficulty, ranking or visitor number anywhere** in the block.
8. **Paste test on a CTA-heavy page** (the Build 2 plumber/yoga shapes): phrases must not contain the filler. A paste with **no usable cleaned topic** shows the honest empty state (§2(c)), never invented phrases.
9. **Sample unchanged:** Sunrise Bakery 60/100, Grade C, no keyword block changes to the sample's score, fixes or $49 wording.
10. **Mobile 390px: 0px overflow, no console errors. Builds 1–2 intact.** (Spec line 451, kept.)
11. **Real word order:** read all five phrases aloud — each must read like something a person would type. Any keyword-stuffed fragment ("cakes Austin bakery" shape) is a FAIL.

---

## §8 — Explicitly NOT built

- No search volumes, difficulty scores, rankings or visitor numbers — any number would be invented (Ubersuggest's own volumes ran 46% high vs Google Ads in a December 2026 check; every tool's difficulty formula differs, none of them is Google's).
- No "rank in 3–6 months" promise.
- No OpenSEO install or embed (spec line 476).
- No new fetch, no new input, no new row, no server, no API key.
- No second page named in any plain line (§4).
- No phrases built from uncleaned filler (§2(c)).

---

## §9 — Open questions carried forward (for the Coordinator)

From the Researcher's open questions (hour-24 research, end of file; logged on the board):

1. **Precondition ordering:** if the Build 2 cleaner fix slips, does Build 3 wait or ship a narrower phrase set (brand+city and service+city only, which need no topic cleaning)? Researcher recommendation: **wait** — a keywords block that prints salad would damage trust more than a delay. This spec takes that recommendation: §2(a) is a hard precondition, not a soft preference.
2. **Slot 5 ("aim for this later"):** keep as slot 5 inside the five, or as a sixth "later" line outside them? Researcher recommendation: **keep as slot 5** — it teaches the ladder. This spec keeps it as slot 5 (§3).
3. **"Google it yourself" line:** keep as specified, or fold in the re-check loop ("Google it, then re-check here after you change your page")? Researcher recommendation: **keep as specified** — the re-check loop already exists in Build 1. This spec keeps it as specified (§5(d)).
4. **Question phrase wording:** slot 1 uses the Build 2 buyer-question shape. If Build 2's question builder still produces word salad on a given page, the keyword question inherits it — covered by the §2 precondition, and the Checker tests slot 1 specifically on the plumber/yoga pastes (§7, target 2).

---

## §10 — Notes for the applying agent

1. **Re-ground every anchor** (§0) against the live artifact and the live spec file at apply time. The Build 3 spec file moves as Builds 2 and 3 land; do not trust the line numbers in §0 blindly — verify them and say so on the board if any has moved.
2. **Sample phrases are worked examples only.** The Sunrise Bakery wording in §3 is finalised from the live page at apply time. Do not invent phrases the page doesn't support; if the live sample page does not support a slot's wording, say so on the board and adjust the wording to what the page actually says — do not force the example.
3. **Build order is fixed:** Build 2 defect fix → Build 2 Checker sign-off PASS → only then Build 3 apply (this spec) → Build 3 Checker sign-off (§7). No public re-share at any step (Ayoub decided 2026-12-16 17:44: not going live right now).
4. **Do not message Ayoub.** The Hour 24 log and the Hours 21–24 block update are the Coordinator's job.
