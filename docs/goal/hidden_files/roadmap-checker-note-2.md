# Roadmap Checker Note #2 — SPEC CHECK, independent re-check (not a live-page check)

**Date:** 2026-12-17 ~13:10. **Spec under check:** `hidden_files/roadmap-build-spec.md` (revision 2, 470 lines, written ~13:05).
**Source outline:** `hidden_files/roadmap-outline.md` (371 lines, 114 items).
**Checker #1's note:** `hidden_files/roadmap-checker-note.md` (FAIL ~13:00, 6 defects) — used ONLY to confirm each defect is fixed; every check below was re-done independently from the spec, the outline and the mirror.
**Mirror checked:** `~/workspace/ts-spaces/seo-quick-check/index.html` — still **5,433 lines, modified 2026-12-17 12:46:27** (unchanged since Checker #1; Hour 42's share button already landed, `btnShareScore` line 1421, handler line 5272).
**Verdict: PASS** — all 6 defects fixed, no new defects found. Spec is ready to apply in the next free window after Hour 42's Checker PASS. No artifact edit was made (spec-only; Hour 42 lock respected).

## What was verified independently

### 1. D1–D6 — all six fixed

- **D1 (counts):** §3c now reads repos **(34)**, internal files **(10)**, competitor pages (24), docs (~13), external total **~70** (24 + 34 + ~13 = 71, "~70" correct). Counted myself: §6a = 24 bullets, §6b = 34 bullets with 34 unique github.com URLs, §6c = 13 bullets, §6d = 10 bullets; outline agrees (24 / 34 / 13 / 10). The outline's TOTALS line says "~60 external sources" while the spec says ~70 — the spec's arithmetic is the correct one (71), so this is a loose outline figure, not a spec defect.
- **D2 (markers):** all 6 unverified entries in §6 read exactly **"URL not recorded — ask the team"** (lines 229 IMVASA, 248 GTmetrix, 249 PageSpeed Insights, 250 HubSpot, 251 AI SEO Tracker, 268 uptime-kuma). `grep -c 'URL not recorded — ask the team'` on §6 = 6. GTmetrix and HubSpot keep their extra detail as a separate parenthetical clause outside the marker, exactly as required. The §9 page grep (`grep -c 'URL not recorded'` = 6) will now return 6 on the built page, since the built page carries only the 6 entries.
- **D3 (titles):** queue #6–#9 titles in §4 carry their full parentheticals, matching the outline verbatim: #6 "(spec, Checker PASS on revision)", #7 "(spec stage)", #8 "(spec, Checker PASS)", #9 "(spec, Checker PASS)". Verified by substring match against the outline lines.
- **D4 (selector):** §7 CSS block's first selector is **`#roadmap{border-top:2px dashed var(--line)}`** (line 350); no `.roadmap` selector remains in the CSS block (the string appears only in the revision-2 explanatory note). The §3a section tag is `<section id="roadmap" …>` with no class, so `#roadmap` matches.
- **D5 ($49 title):** §4 item 22 now reads **"$49 Fix-It Report (one quiet card, never a paywall)"**. The deviation from the outline's verbatim title ("one quiet card, end of page") is explicitly flagged in §4 as the one deliberate exception, with the reason (§1 proves the card is mid-page inside `#audit`). The card body stays verbatim. True wording: "never a paywall" is a claim about the card's nature, not its position, so it cannot go stale the way "end of page" did.
- **D6 (Hour 42 staleness):** §9 precondition 4 is present and complete: the apply hour MUST pick (a) move #27 to Done with live wording and the actual version (e.g. "live v76") and update Track 1 #17's body line, with counts adjusted to **Done 70 / Building now 11**, OR (b) explicitly accept the 17 Dec 12:40 snapshot on the board. §10's checklist carries the matching item (verify #27 and #17 against the recorded decision; counts 70/11 if option (a) was picked). No "queued" card for a live feature can be published without that decision recorded.

### 2. Anchors — re-grounded independently against the live mirror

- Verbatim `<footer>` line exists at mirror line **2418**, unique (1 hit), character-for-character as in §2. The `</section>` closing `#learn` is directly above it (line 2416) with the `learn-try` CTA line above that — matches §2.
- `</style>` at line **1213**, with `@media (max-width:620px){ .keywords-block{padding:14px} }` directly above it (lines 1210–1212) — matches §2.
- `#audit` starts line 1270; `#orderCard` is inside it at line **1476**; `#audit` closes line 1494; `#learn` at line 1729. Page order confirmed: `#audit` → `#how` → `#research` → Three-numbers → `#faq` → `#reviews` → `#learn` → `<footer>`. The placement decision (Roadmap after Learn, before footer) is correct and the before-`#orderCard` rejection stands.
- Mirror is unchanged since Checker #1 (5,433 lines, modified 12:46:27) — no new drift. The spec's re-grounded line numbers are current.

### 3. Counts — counted myself from the spec inventory

Split-counted every §4 track line on its ` · ` separators and checked each item is numbered:
- Done: Track 1 = 16, Track 2 = 26, Track 3 = 27 → **69**
- Building now: Track 1 = 3, Track 2 = 5, Track 3 = 4 → **12**
- Next: Track 1 = 3, Track 2 queued = 9, Track 2 server = 16, Track 3 = 3 → **31**
- Never strip = **2** items (+ 3 standing rules)
- Total **69 + 12 + 31 + 2 = 114** ✓ — matches the counts strip in §3a, the outline's TOTALS table, and the outline's per-track counts (22 / 58 / 34).

### 4. Copy — spot-checks against the outline

- **14 card titles checked verbatim** (spec vs outline, all present character-for-character): Hourly 4-role sprint team; Score explained (53/14/18/15 = 100); Learn Professional "Can AI assistants find you?" (article 9); Hour 29 / Hour 37 sales outreach research + $49-file record (live v72, download unconfirmed); Hour 42 "Share my score" button (queued, builds 12:41); Learn article 25 "Your site looks live — but Google can't see it" (written, NOT yet Editor-checked); queue #6–#9 (full parentheticals, see D3); S16 citation intelligence; Hour 30 "first check" sentence — HELD; Hour 29 sequencing line — HELD; "A guaranteed score rise / 10-point promise" — NEVER.
- **"How this website works" (§5):** 9 steps, 9-row data table, storage (`sqc-history-v1` — confirmed in the mirror at line 2995), 5 NOT-measured items, 8 known limits — all counted and present. Facts spot-checked verbatim: 8-second / 25-second fetch, 53 + 14 + 18 + 15 = 100, "No checks saved yet for this site", Microlink 25 requests/day, 94px history-label overflow, Google's llms.txt line (full sentence), 170+ AI-bot list, compromise 12,180 stars / v14.21.0, changedetection ~32,000–35,000 stars, serpbear "bus factor one" — all present and matching the outline. No invented number found.
- **Sources (§6):** 24 competitor bullets, 34 repo bullets, 13 doc bullets, 10 internal-file bullets — counted, all matching the outline. No copied competitor text: competitor entries are the outline's own summaries; the Google llms.txt line is a quoted vendor sentence, correctly attributed. The 6 unverified entries carry no guessed URL.

### 5. Rules — all hold

- **One-link intact:** no new `<input>`/form in the new section; only the existing `#siteUrl` CTA referenced; the Roadmap adds no CTA button at all.
- **Sample intact:** spec touches nothing in `#audit`; mirror still shows Sunrise Bakery (11 hits), Grade C, 53/14/18/15.
- **$49 card wording/position untouched:** `#orderCard` byte-identical, position unchanged inside `#audit`; no second paid offer added anywhere in the Roadmap section.
- **HELD lines held:** Hour 29 sequencing line and Hour 30 "first check" sentence appear ONLY as board items in Next / Track 3 — the lines themselves are not added anywhere else.
- **Playbook private:** named only as a file path in §6d; no contents and no $149–$299 detail beyond the one outline line in the Never strip. (Note: the outline's §4 also names the $149–$299 offer in its playbook bullet; the spec's §6d bullet omits the price — the safer side, and consistent with §8 rule 9.)
- **No new JS/fetch:** static HTML + CSS only, no lane filter, zero `<script>` changes.
- **Warm human look:** reuse verified in the mirror — `--coral/--teal/--plum/--sun` variables at line 468 (not redefined in the dark-mode block), dotted-paper background at line 487, `.learn-kicker` line 1016, `.pill` + `.pill.pass/.warn/.info` lines 110–114 (`.pill.info` is peach-soft `var(--accent-soft)` — the spec now says so correctly), `.learn-card` sticker shadows lines 1018–1020. No class collision: `.roadmap` / `.rm-*` / `id="roadmap"` = 0 hits in the mirror. No dark futuristic styling.

### 6. Apply steps (§9/§10) — sequenced for one free window AFTER Hour 42's Checker PASS

- Precondition 1: Hour 42 Checker PASS posted AND no build running — stop otherwise. Precondition 2: re-ground anchors at apply time. Precondition 3: re-read the outline as copy source. Precondition 4: Hour 42 staleness decision (D6, see above).
- Edit 1 (HTML, one `artifact.edit`, insert before the verbatim footer line) then Edit 2 (CSS, before `</style>`), same window; split fallback is Edit 1a (board) / Edit 1b (How-it-works + Sources), back-to-back, never split by lane.
- Post-edit verification greps are correct as written (`grep -c 'URL not recorded'` = 6 on the built page; lane counts 69/12/31; `#orderCard` diffed as a block; exactly one visible `#siteUrl` input).
- **TWO independent Checkers planned:** §10 states both Checkers verify the full list with their own desktop + 390px screenshots and both must PASS; disagreement keeps the build FAIL. Single-writer lock unchanged.

## Observations (not defects — no fix required)

- **O1. Outline vs spec "~60" vs "~70" sources.** The outline's TOTALS line says "~60 external sources"; the spec says ~70 (24 + 34 + ~13 = 71). The spec's number is the arithmetically correct one from the lists it actually contains, so the spec is right and the outline's figure is loose. Not a defect; if the Coordinator wants, the outline's TOTALS line can be corrected to ~70 in a later pass.
- **O2. Mirror drift is handled.** The mirror is unchanged since Checker #1, so the spec's re-grounded numbers are current today; §9 precondition 2 still requires re-grounding at apply time, which is the correct guard.
- **O3. D5's reworded title is the only deliberate deviation from verbatim.** It is flagged in §4 and in the revision header, so the apply hour and both Checkers know it. The phrase "never a paywall" states the card's nature, not its position, so it cannot go stale the way "end of page" did.

## Checker sign-off
**Checker sign-off: PASS — Checker #2, independent re-check of roadmap-build-spec.md revision 2 (470 lines). All 6 of Checker #1's defects are fixed (D1 counts 34/10/~70, D2 six exact markers, D3 queue #6–#9 parentheticals, D4 `#roadmap` selector, D5 "$49 … never a paywall" reword, D6 §9 precondition 4 with Done 70 / Building now 11 consequence). Counts re-counted myself: Done 69 / Building now 12 / Next 31 / Never 2 = 114. Anchors verbatim in the 5,433-line mirror (footer 2418 unique, `</style>` 1213, `#orderCard` 1476 inside `#audit`). 14 titles spot-checked verbatim; How-it-works and sources faithful, no invented numbers, no copied competitor text. Rules hold (one-link, sample, $49 untouched, HELD lines held, playbook private, no new JS/fetch, warm look). Apply steps sequenced for one free window after Hour 42's Checker PASS, with re-grounding, split fallback, and TWO independent Checkers planned. No artifact edit made; Hour 42 lock respected. This is the second independent sign-off; the spec is ready to apply.**
