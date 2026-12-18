# Roadmap Build Spec — SEO Quick Check (artifact slug `seo-quick-check`)

**Status:** SPEC-ONLY — **revision 2** (2026-12-17 ~13:05). Revision 1 (written 2026-12-17 ~12:50) got a Checker FAIL (~13:00, `hidden_files/roadmap-checker-note.md`, 6 small defects); this revision fixes all 6 (D1–D6, see the revision note at the end of this header) and plans for TWO independent Checker sign-offs per Ayoub's 12:48 order. Grounded against the live mirror — revision 1 grounded it at 5,404 lines (modified 2026-12-17 11:52, thin-page line at line 3229 → live v75); **the mirror has since moved: now 5,433 lines (modified 2026-12-17 12:46), Hour 42's share button has landed in it (`btnShareScore` at line 1421, handler at line 5272). Everything below that button is +1 line stale in revision 1's numbers (footer 2418 not 2417, `#orderCard` 1476 not 1475, `#learn` 1729 not 1728, thin-page line 3232 not 3229); the `</style>` anchor is still line 1213. Anchor on the verbatim text in §2, not on line numbers — the numbers below are re-grounded to the 5,433-line mirror, and §9 precondition 2 still requires re-grounding at apply time.**
**Lock:** Hour 42 owns the artifact until its Checker sign-off ("Share my score" button, started 12:41). Do NOT edit while Hour 42 is in flight. Apply in the next free window after Hour 42's Checker PASS, and re-ground the anchors first — Hour 42's share button has already landed in the mirror (`btnShareScore` at line 1421), shifting line numbers below it by +1; anchor on the verbatim text, §2, not on line numbers.
**Copy source:** `hidden_files/roadmap-outline.md` (17 Dec 2026, 114 items). Card titles + one-line descriptions are transcribed VERBATIM from the outline. Do not reword, shorten, or "improve" them. Do not invent any item, number, date, or URL that is not in the outline.
**Size:** one HTML insertion (~750–850 lines) + one CSS insertion (~90 lines). See §9 for the one-edit plan and the split fallback.
**Revision 2 changes (Checker FAIL ~13:00 → this revision):** D1 — §3c counts corrected: repos (28) → (34), internal files (12) → (10); D2 — all 6 unverified entries now read exactly "URL not recorded — ask the team" (GTmetrix and HubSpot variants fixed, extra detail kept as a separate clause); D3 — queue #6–#9 titles restored with their full parentheticals; D4 — dead `.roadmap` selector changed to `#roadmap`; D5 — "$49 … end of page" card title reworded to "$49 Fix-It Report (one quiet card, never a paywall)" — a Coordinator-level wording call, because §1 proves the card is mid-page, not at the end (the one deliberate deviation from the outline's verbatim title, noted in §4); D6 — §9 gains an apply-time rule for the Hour 42 cards (move #27 to Done with live wording, or explicitly accept the 17 Dec 12:40 snapshot — the apply hour must pick one and record it); two independent Checker sign-offs planned in §9/§10 per Ayoub's 12:48 order; line numbers re-grounded to the 5,433-line mirror (+1 shift, see Status above); two Checker observation nits also fixed (§7 dotted-paper line 486 → 487, `.pill.info` "teal-soft" → peach-soft).

---

## 1. PLACEMENT DECISION — AFTER the $49 card (after Learn, before the footer)

**Decision, plainly: the Roadmap section goes AFTER the $49 card in page order — as the last content section on the page, directly after the Learn section (`#learn`) and immediately before the `<footer>`.**

### Why — and a premise correction the apply hour must know

The task brief assumed the $49 card closes the page. **On live v75 it does not.** Grounded page order (mirror):

1. `#audit` — the audit results, and `#orderCard` (the $49 card) sits INSIDE it at line 1476, as the last block of the audit results (`</section>` at line 1494)
2. `#how` — "How it works" (line 1497)
3. `#research` (line 1570)
4. Three-numbers section (line 1617)
5. `#faq` (line 1630)
6. `#reviews` (line 1665)
7. `#learn` — "Learn SEO — free" (line 1729, closes line 2416)
8. `<footer>` (line 2418)

So the $49 card is ALREADY mid-page — five sections follow it. Putting the Roadmap after Learn does **not** newly bury the $49 card; its position relative to the audit, and its status as the single paid offer on the page, are completely unchanged.

The alternative the brief offered — placing the Roadmap BEFORE the $49 card — was considered and **rejected on grounding**: "before #orderCard" can only mean inside `#audit`, between the detailed-checks fold and the $49 card. That would wedge a ~800-line engineer board into the middle of the audit results flow, between the owner's fixes and the report offer, where every visitor would have to scroll past it to finish their audit. It also contradicts the order ("near the end of the page"). Do not do it.

**What stays true:** the $49 card keeps its exact wording and its exact position inside the audit results; it remains the ONE paid offer on the page; the Roadmap is a free appendix after all customer-facing content. The footer still closes the page.

---

## 2. EXACT ANCHORS (verbatim from live v75 mirror)

### HTML insertion anchor — insert the whole new section immediately BEFORE this line (line 2418):

```
  <footer>SEO Quick Check — a free audit in plain English. Scores are guidance from what your page itself shows, not a guarantee of ranking. SEO results typically take weeks to months; anyone promising instant #1 rankings is selling something.</footer>
```

The line directly above it (line 2416) is the close of the Learn section:

```
  </section>
```

preceded by (end of Learn card 21, verbatim):

```
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
```

So the insertion point is: **after the `</section>` that closes `#learn`, before the `<footer>` line.** The `<footer>` line is unique in the file (1 hit) — anchor on it, not on line numbers.

### CSS insertion anchor — insert the new CSS immediately BEFORE this line (line 1213):

```
</style>
```

Anchor on the last CSS rule directly above it (verbatim):

```
@media (max-width:620px){
  .keywords-block{padding:14px}
}
```

### Anchors the build must NOT touch

- `#orderCard` (line 1476) and everything inside it — byte-identical, including the four "You get" bullets (Hour 43 may rewrite those bullets later, ONLY on Ayoub's yes — not this build).
- `#how` "How it works" (line 1497) — the new section is a different thing; see §3.
- `#learn` (line 1729) and the footer (line 2418) — insert between them only.
- `#siteUrl` / `#auditForm` — exactly one visible audit input stays.

---

## 3. STRUCTURE + EXACT HEADING COPY

One new `<section>` with id `roadmap`, containing THREE sub-sections in this order:

### 3a. The board — heading copy (verbatim)

```
<section id="roadmap" aria-labelledby="roadmap-h">
  <div class="sec-head">
    <p class="learn-kicker">for the engineers — everything we are doing, in one place</p>
    <h2 id="roadmap-h">Our roadmap</h2>
    <p>Every team, tool and article behind this free audit — what is live, what is being built now, and what is next. No signup, no hidden work: if it is on this board, you can check it against the tool itself.</p>
    <p class="rm-note">Status note: this board is dated 17 December 2026 and describes live v75. Anything built after that date is not on it yet.</p>
  </div>
```

Board layout (static HTML, no JS — see §7):

- **Three lane columns** (desktop side-by-side, stacked on mobile): **Done** (69 items) / **Building now** (12 items) / **Next** (31 items). Lane header shows the lane name + count + a status pill (Done = `.pill pass`, Building now = `.pill warn`, Next = `.pill info`).
- **Inside each lane, three track groups in fixed order:** Agents & teams (coral) → Tools & features (teal) → Content (plum). Each track group has a coloured track header (left border + track name + its count in that lane).
- **Each item = one card:** bold title + one plain-English line (verbatim from the outline) + a small status tag naming the version/date where the outline gives one (e.g. "live v75", "spec done 12:05", "needs a server"). No invented tags — if the outline gives no version, no tag.
- **"Never" strip** below the lanes (NOT a fourth lane): heading "Never — refused even with a server", with the 2 refused items + the 3 standing honesty rules from the outline. This keeps lane semantics honest: "Next" means "we intend to build it", "Never" means "we refuse to build it".
- **Counts strip** under the board intro: "Done 69 · Building now 12 · Next 31 · Never 2 · 114 items in total." (69 + 12 + 31 + 2 = 114 — Checker verifies the count.)

### 3b. "How this website works" — heading copy (verbatim)

```
  <div class="sec-head">
    <h2 id="how-site-h">How this website works</h2>
    <p>This is the engineer version — how the tool itself works under the hood. The short version for owners is "How it works" further up the page. Every claim here names where it lives, so you can check it.</p>
  </div>
```

Contents, in order (full copy in §5): (1) the audit flow, 9 numbered steps; (2) data-source table, 9 rows; (3) where things are stored (localStorage `sqc-history-v1`, no server/account/email) + the device-bound consequence; (4) what is NOT measured (5 items); (5) known limits (8 items).

### 3c. "Sources & resources" — heading copy (verbatim)

```
  <div class="sec-head">
    <h2 id="sources-h">Sources &amp; resources</h2>
    <p>Everything below is something the teams actually read — a vendor page, a repo, a doc or a file — while building this tool. Only resources genuinely seen are listed; nothing is invented. Where a date is given, it is the date the team checked it.</p>
  </div>
```

Contents, in order (full list in §6): (1) competitor pages verified live (24); (2) GitHub repos actually opened (34); (3) docs and guides actually read (~13); (4) internal files an engineer can open (10). External sources in total: 24 + 34 + ~13 = ~70. The 6 URLs the outline marks unverified appear as **"URL not recorded — ask the team"** (no guessed URL — see §6).

---

## 4. ROADMAP BOARD CONTENT — transcription rule + title inventory

**Rule:** for every item, copy the outline's bold title as the card title and the outline's one-line description as the card body, verbatim. The inventory below lists titles only, so the Checker can count; the one-line bodies live in `roadmap-outline.md` and must be copied from there, not paraphrased. Lane/track counts in brackets are the Checker's count targets. **One deliberate exception to verbatim (Coordinator-level wording call, revision 2 / D5):** item 22's outline title says "one quiet card, end of page", but §1 proves the $49 card is mid-page inside `#audit` — so the card title is reworded to "$49 Fix-It Report (one quiet card, never a paywall)". The card body stays verbatim from the outline; only the title's false "end of page" claim is corrected. No other title is reworded.

### LANE: Done (69)

**Track 1 — Agents & teams (16):** 1. Hourly 4-role sprint team (Coordinator → Researcher → Builder → Checker) · 2. Coordinator role · 3. Researcher role · 4. Builder role · 5. Checker role · 6. Sales role (dormant) · 7. Competitor watch team (Coordinator + Scout + Tailor + Verifier) · 8. Blog team (Writer + Editor) · 9. Free-tool team (Coordinator + Hook Auditor + 6 edit Builders/Checkers) · 10. Merge team (Merge Coordinator + Checkers 1b/2/3b/F) · 11. Template team (14 agents) · 12. GitHub researcher 1 · 13. GitHub researcher 2 · 14. Phase 2 first team (Competitor-Match Coordinator + Builder team) · 15. Phase 2 second team · 16. Hourly sprint, Hours 1–41.

**Track 2 — Tools & features (26):** 1. One-link audit · 2. Score out of 100 with a grade · 3. Score explained (53/14/18/15 = 100) · 4. 26–27 checks, in plain English · 5. 7 fixes, all free, with points won back · 6. "Hand it to whoever fixes it" download panel · 7. 7-day plan · 8. Free dashboard, three parts · 9. Google preview (unblurred) · 10. Title/description drafter · 11. Severity tiers on the check rows · 12. Robots.txt tester (4 crawlers) · 13. AI-crawler check row · 14. Sitemap check row · 15. JSON-LD / schema check row · 16. X-Robots-Tag header check · 17. "What happens next" timeline strip · 18. Help strips under the score · 19. Three honesty lines (+ conditional thin-page line) · 20. "Doesn't check" honesty (Hour 33 line) · 21. Free report download (.txt) + copy · 22. $49 Fix-It Report (one quiet card, never a paywall) · 23. Reviews section (honest, empty) · 24. Learn SEO path on the page · 25. Live audit badge + "Your live audit" URL · 26. FAQ (trimmed).

**Track 3 — Content (27):** 1. Learn SEO 101 — "How Google finds your website" (article 1) · 2. Learn SEO 101 — "How your score works" (article 2) · 3. Learn SEO 101 — "What is SEO, really?" (article 12) · 4. Learn Beginner — "Your title and description" (article 3) · 5. Learn Beginner — "Headings that tell Google what your page is about" (article 4) · 6. Learn Beginner — "Get Google to find you: Search Console and your sitemap" (article 5) · 7. Learn Beginner — "Your first 5 pages" (article 10) · 8. Learn Beginner — "Your first week" (article 11) · 9. Learn Intermediate — "Words people search for" (article 6) · 10. Learn Intermediate — "Links that help, links that hurt" (article 7) · 11. Learn Intermediate — "How long does SEO take?" (article 13) · 12. Learn Intermediate — "Why your pages aren't showing up" (article 14) · 13. Learn Intermediate — "Internal links" (article 15) · 14. Learn Intermediate — "Seven mistakes every new website makes" (article 21) · 15. Learn Professional — "Speed and phones" (article 8) · 16. Learn Professional — "Can AI assistants find you?" (article 9) · 17. Learn Professional — "Core Web Vitals, in plain words" (article 16) · 18. Learn Professional — "When to hire help — and what it should cost" (article 17) · 19. Learn Professional — "Will ChatGPT recommend my business?" (article 20) · 20. Learn Local — "Your Google Business Profile" (article 18) · 21. Learn Local — "Local SEO for a new business" (article 19) · 22. Hour 18 — Outreach pack (20 free checks) · 23. Hour 19 — Reply-handling pack · 24. Hour 20 — List-building pack · 25. Hour 25 — Follow-up funnel spec · 26. Hour 34 — Reply-ask line (live v69) · 27. Hour 29 / Hour 37 — Sales outreach research + $49-file record (live v72, download unconfirmed).

### LANE: Building now (12)

**Track 1 — Agents & teams (3):** 17. Hourly team, Hours 41–44 block (in flight) · 18. Phase 2 build window team · 19. Blog team, next cycle (~17:19).

**Track 2 — Tools & features (5):** 27. Hour 42 — "Share my score" button (queued, builds 12:41) · 28. Queue #2 — copy-paste JSON-LD generator (spec done 12:05, unapplied) · 29. Queue #3 — "What to write next", one article idea (spec done, unapplied) · 30. Queue #4 — llms.txt generator + quality verdict (spec done 12:05, unapplied) · 31. Queue #5 — 14-crawler AI access check (spec done, unapplied).

**Track 3 — Content (4):** 28. Learn article 22 — December 2026 core update (written, Editor-passed, not yet on the site) · 29. Learn article 23 — January 2027 core update (written, Editor-passed, not yet on the site) · 30. Learn article 24 — How to get into Google's AI answers (written, Editor-passed, not yet on the site) · 31. Learn article 25 — "Your site looks live — but Google can't see it" (written, NOT yet Editor-checked).

### LANE: Next (31)

**Track 1 — Agents & teams (3):** 20. Hour 43 queued change (needs Ayoub's call) · 21. Competitor watch, cycle 6 (due ~14:45, final summary 17:17) — carry the outline's tag: **unverified — ask the team** (time inferred from the 4-hourly rhythm) · 22. A server team (not formed).

**Track 2 — Tools & features, queued + specced (9):** 32. Queue #6 — standalone sitemap checker (spec, Checker PASS on revision) · 33. Queue #7 — per-page GEO score, formula printed (spec stage) · 34. Queue #8 — failed-read recovery copy (spec, Checker PASS) · 35. Queue #9 — download feedback on phones (spec, Checker PASS) · 36. Queue #10 — "What we don't check" full table · 37. Queue #11 — printable 26-check checklist · 38. Queue #12 — "See what Google itself says" pointer · 39. Queue #13 — jargon-free wording pass · 40. Queue #14 — embed snippet.

**Track 2 — Tools & features, needs a server (16):** 41. S1 — real lab speed test · 42. S2 — live "does AI name me?" weekly check · 43. S3 — hallucination / fact check · 44. S4 — cross-device score history + shareable report link · 45. S5 — keyword volumes / difficulty · 46. S6 — rank tracking (daily, by keyword/place/device) · 47. S7 — Google Business Profile grade · 48. S8 — backlink data · 49. S9 — monitoring / change alerts / uptime · 50. S10 — live content score vs top-ranking pages · 51. S11 — whole-site sitemap generator · 52. S12 — white-label PDF reports · 53. S13 — MCP server / AI-assistant integration · 54. S14 — Chrome extension / toolbar · 55. S15 — TF-IDF content tool · 56. S16 — citation intelligence. Each server card carries the tag **"Needs a server"** and the one-line body from the outline (which already says why it cannot run on the static page).

**Track 3 — Content (3):** 32. Apply articles 22–25 to the site · 33. Hour 30 "first check" sentence — HELD, do not apply · 34. Hour 29 sequencing line — HELD, do not apply. (Both HELD items stay on the board as "Next" with the HELD tag, so an engineer can see they exist and are deliberately not applied — do NOT apply the lines themselves.)

### NEVER strip (2 items + 3 standing rules)

- 57. A guaranteed score rise / "10-point promise" — NEVER.
- 58. Done-for-you fixes as a page feature — NEVER (as a build). (One line in the body, verbatim from the outline: it is Ayoub's $149–$299 done-for-you offer in the private owner playbook — an owner decision, not a build. Do NOT put the playbook's contents or pricing detail on the page beyond that one line; the playbook itself stays private at `workspace/proactivity/seo-owner-playbook-private.md` and is NOT linked.)
- Standing honesty rules (also never): exact keyword volumes presented as exact; AI mentions presented as measured when unobserved; a "whole-site" audit from one link without crawling the site.

---

## 5. "HOW THIS WEBSITE WORKS" — full copy (condensed from the outline, facts kept exact)

### 5a. The audit flow — 9 numbered steps (use an `<ol class="rm-steps">`)

1. **One link in.** The visitor pastes one website link into the single visible input `#siteUrl` in `#auditForm`. There are no other audit inputs — no keywords, description, location, interest or signup fields. (Verify: `free-tool-hooks-audit.md`; Checker brief re-checks this on every build.)
2. **The page is fetched.** The tool's `readPage` function tries a direct fetch of the page first (about an 8-second timeout), then falls back to the Microlink reader proxy (about 25 seconds). A browser cannot fetch another site directly because of CORS, so the proxy is the route that gets the HTML. (Verify: `hour-17-robots-fetch.md`.)
3. **The HTML is parsed in the browser.** Title, description, headings, words, images, links and JSON-LD are read from the fetched page itself. The topic is guessed from the page's own words (`detectTopic`) when the page does not state it plainly. (Verify: `hour-39.md`; `hour-22-jsonld.md`.)
4. **robots.txt is fetched the same way.** The robots.txt fetch rides the same two-stage pattern (direct, then Microlink proxy) with no new dependency, and is parsed under RFC 9309 rules: most specific group wins, longest rule wins, Allow wins ties. (Verify: `hour-17-robots-fetch.md`; `match-5-crawlers-spec.md`.)
5. **The sitemap is fetched.** The sitemap named in robots.txt, or `/sitemap.xml`, is fetched and its page count read when it can be counted. (Verify: `hour-32-sitemap-row-spec.md`; `match-6-sitemap-checker-spec.md`.)
6. **Headers are checked.** The page's HTTP headers are read (via the Microlink reader, which exposes them), so an `X-Robots-Tag: noindex` header is caught even when the page itself has no noindex tag. (Verify: `hour-35.md`; live v70.)
7. **The checks run and the score is added up.** 26–27 checks run (the sample runs 26; two conditional address rows only run when they apply) and the score is the sum of four areas: 53 + 14 + 18 + 15 = 100. (Verify: `hour-36.md`; `learn/02-how-your-score-works.md`.)
8. **Results render.** Score ring + grade, the 7 fixes with points/effort/impact, the 7-day plan, the free dashboard, the Google preview, the drafter, the detailed check rows, the honesty lines and the $49 card — all rendered by `renderResults` in the same single static page. (Verify: `hour-40-build-test-research.md`.)
9. **The owner acts, then re-checks.** The "Hand it to whoever fixes it" panel downloads or copies the free report; "Re-check after fixing" (`#btnRecheck`) runs the audit again and the dashboard compares the new score with the old one. (Verify: `hour-34.md` / `hour-36.md`.)

### 5b. Where each check's data actually comes from — table (9 rows, 3 columns: Data / Source / Verified in)

| Data | Source | Verified in |
|---|---|---|
| Page title, description, headings, words, images, links | The fetched page's own HTML, via `readPage` (direct fetch → Microlink proxy) | `hour-17-robots-fetch.md` |
| Robots.txt rules + AI-crawler access | The site's own `/robots.txt`, fetched the same two-stage way, parsed under RFC 9309 | `hour-17-robots-fetch.md`; `match-5-crawlers-spec.md` |
| Sitemap presence + page count | The sitemap named in robots.txt or `/sitemap.xml`, via `fetchSitemap` | `hour-32-sitemap-row-spec.md`; `match-6-sitemap-checker-spec.md` |
| Structured data (schema) | JSON-LD parsed out of the fetched page | `hour-22-jsonld.md` |
| Header noindex | The page's HTTP `X-Robots-Tag` header, exposed by the Microlink reader | `hour-35.md` |
| Title/description drafts | Words from the audited page only — nothing invented; the drafter refuses on near-empty pages | free-tool Edit 4, v63 |
| First keywords (5 phrases) | Words from the site's own pages, easiest first — no volumes, because the tool has no keyword database | `hour-24-first-keywords.md`; gap map A6 |
| AI checker ("Does AI name me?") | The owner's own manual answers, logged by hand — the tool does NOT ask any AI engine | gap map A3 / Build 2 |
| Score over time | Past scores the visitor ran themselves, stored in their own browser (see §5c) | `hour-31.md`; gap map C1 |

### 5c. Where things are stored

- **Score history lives in the visitor's own browser only.** History is kept in `localStorage` under the key `sqc-history-v1`, per browser per device. There is no server, no account, no email and no database. (Verify: `hour-40-build-test-research.md`; `hour-31.md`.)
- **Consequence an engineer must know:** audit on the phone Monday, re-check on the laptop Thursday → no history, and the dashboard says "No checks saved yet for this site". Private browsing, cleared cache, a new phone or a different browser resets it the same way. (Verify: `hour-40-build-test-research.md` finding 3.)
- **The $49 file carries the history out of the browser.** The $49 Fix-It Report file includes a "YOUR SCORE OVER TIME" section (v72) so the record travels as a file — but the file must never be sold as a record that follows the owner across devices. (Verify: `hour-39.md`; `hour-40-build-test-research.md` open question 5.)
- **Reports are plain-text downloads.** Both reports are `.txt` files built in the browser; the downloaded free report contains no link back to the tool. (Verify: `hour-40-build-test-research.md`; `free-tool-hooks-audit.md` hook #16.)
- **No tracking of shares or audits.** The planned "Share my score" button sends nothing to us and records nothing; sharing happens only on the owner's tap. (Verify: `hour-40-build-test-research.md`.)

### 5d. What is NOT measured (5 items, as a plain list)

- **Rankings, traffic, backlinks** — the audit never checks them, and the page says so in its honesty line. (Hour 33 line, live v68; gap map A7/B10.)
- **Real-visitor speed** — there is no speed check row; the page says speed is "not measured" rather than inventing a number. (Verify: `hour-36.md`; gap map B9.)
- **AI mentions** — the AI checker is a manual log of answers the owner checked themselves, not a live measurement; nothing is presented as an AI mention unless the owner observed it. (Verify: gap map §5 item 3.)
- **Keyword volumes** — no volumes are shown anywhere, because the tool has no keyword database; the 5 first-keyword phrases carry no numbers. (Verify: `hour-24-first-keywords.md`; gap map A6.)
- **Whole-site health** — the audit is honestly one page; a whole-site crawl needs a server and is not claimed. (Verify: gap map §5 item 4.)

### 5e. Known limits (8 items, as a plain list — keep the "open / unverified" wording where the outline has it)

1. **Microlink free tier: 25 requests/day.** A live audit usually takes 4 calls (page + robots.txt + sitemap + llms.txt once queue #4 lands), so the tier covers about 6 full audits a day; the 20 free checks need spreading over about 4 days, not 2. (Verify: `team-board.md` Phase 2 free-window note, 12:10.)
2. **Live audits fall back honestly when a page cannot be read.** If the page cannot be fetched, the audit fails with a plain error and no score — it never invents a pass, and since merge Edit 2 there is no paste fallback (the one-link rule forbids it). (Verify: `team-board.md` merge section; `match-8-failed-read-spec.md`.)
3. **The sandbox cannot verify live audits.** Every Checker note records live-audit rendering as UNDETERMINED (sandbox network blocks external requests, no Microlink quota spent in checks); only a real tap by Ayoub on his phone, or a live-browser run, proves a live audit end to end. (Verify: `free-tool-hooks-audit.md` method note; `hour-39.md`; `hour-40-checker-note.md`.)
4. **The $49-file download was never captured.** The v72 $49-file "YOUR SCORE OVER TIME" section has no Checker sign-off because no $49/free report download was ever captured — only a real tap on the $49 demo unlock proves it. (Verify: gap map §6 OPEN; `phase2-second-team-report.md`.)
5. **History-chart date labels can overflow on desktop.** With a single history point the "17 Dec 2026" label truncated (94px overflow) on v60–v63; with 2 points it did not reproduce on v64 — reproduction depends on history state, and it needs a live check or a fix. (Verify: `free-tool-hooks-audit.md` follow-up note; `team-board.md` Checker 5 verdict.)
6. **File downloads do not work in in-app WebViews.** Download gives no feedback after the tap on phones today (queue #9 fixes the feedback, not the download itself). (Verify: `hour-40-build-test-research.md` finding 4; `match-9-download-feedback-spec.md`.)
7. **Static-vs-rendered count gap.** The static HTML honesty line says "27 checks" as pre-JavaScript text; the rendered page sets it from `checks.length` (sample: "26 checks"). This is per the Hour 36 spec, not a defect. (Verify: `hour-38.md`; `hour-40-checker-note.md`.)
8. **No version label on the page.** There is no version number shown on the page itself; build timestamps are the only identifier, so "v75" is the team's label, not something a visitor sees. (Verify: `hour-40.md` builder note.)

---

## 6. "SOURCES & RESOURCES" — full list (transcribe URLs exactly; do not "fix" or guess any)

### 6a. Competitor pages the teams verified live (vendor pages, checked 2026-12-16/17)

- **SEOmator** — free audit (251 checks, 20 categories), 29 free tools, GEO Audit; https://seomator.com/free-tools and https://seomator.com/pricing ; docs https://docs.seomator.com/getting-started/plans — verified 2026-12-17.
- **IMVASA** — free 210-check audit, shareable report link, ~12 free single-job checkers, free MCP server — verified 2026-12-17. **URL not recorded — ask the team.**
- **Ahrefs Free** — Site Audit 170+ checks, Health Score over time, 5,000 crawl credits/project/month; https://ahrefs.com/pricing — verified 2026-12-17.
- **Seobility** — free SEO Checker, 3 checks/day no account; https://www.seobility.net/en/pricing/ — verified 2026-12-17, with a caveat: one Oct 2026 hands-on review found the free Basic audit shows only the first 3 rows of each report.
- **SEOptimer** — free one-page audit, letter grades, free generators; https://www.seoptimer.com/pricing/ — verified 2026-12-16/17.
- **Sitechecker** — no free plan, $99/mo Basic; free Schema Markup Checker https://sitechecker.pro/schema-markup/ ; free Chrome extension https://sitechecker.pro/seo-chrome-extension/ ; AI visibility tracker https://sitechecker.pro/ai-visibility-tracker/ — verified 2026-12-16/17.
- **Ubersuggest** — free account 3 searches/day; https://neilpatel.com/ubersuggest/ — help article dated Jul 2025, re-check before quoting to a customer.
- **Semrush** — https://www.semrush.com/prices — checked 2026-12-15/16.
- **Moz** — https://moz.com/products/pro/pricing — checked 2026-12-16.
- **SpyFu** — https://www.spyfu.com/pricing — checked 2026-12-16.
- **SE Ranking** — https://seranking.com/subscription.html — checked 2026-12-16.
- **Screaming Frog** — https://www.screamingfrog.co.uk/seo-spider/ — checked 2026-12-16.
- **Surfer** — https://surfer.ai/pricing — checked 2026-12-16.
- **Mangools** — https://mangools.com/plans-and-pricing — checked 2026-12-16.
- **99Visibility** — free $0/mo plan, hallucination detection from Starter $49/mo; https://www.99visibility.com/pricing , https://www.99visibility.com/compare , https://www.99visibility.com/docs/billing-and-plans — verified 2026-12-17.
- **Rank.ai** — free grade (12 questions), GBP audit; https://www.rank.ai/grade , https://www.rank.ai/gbp-audit — verified 2026-12-16/17.
- **Trackbase** — free AI visibility checker (email-gated); https://trackbase.ai/free-ai-visibility-checker — verified 2026-12-16.
- **Vekteur** — free SEO audit (email-gated); https://www.vekteur.com/en/tools/free-seo-audit and https://www.vekteur.com/en/insights/free-seo-audit-tools — verified 2026-12-17.
- **Otterly** — 7-day trial only, Lite $29/mo; https://otterly.ai — prices re-confirmed 2026-12-17.
- **Sitebulb** — no free plan, Lite $18/mo; https://sitebulb.com/pricing — checked 2026-12-16.
- **GTmetrix** — free Basic $0, login now required, 5 tests/mo for 3 months; Lite $5.99/mo — verified 2026-12-17. **URL not recorded — ask the team.** (It is the pricing URL that was not recorded.)
- **PageSpeed Insights** — free, unlimited, no account, no history, no field data for a new page — noted 2026-12-16/17, not re-checked this hour. **URL not recorded — ask the team.**
- **HubSpot AI Search Grader** — free one-time check — found in watch cycle 4 (2026-12-17 06:45). **URL not recorded — ask the team.** (Neither the URL nor the verification date was recorded.)
- **AI SEO Tracker** — $49 ONCE for a 7-day 6-engine AI baseline — found in watch cycle 4. **URL not recorded — ask the team.**

### 6b. GitHub repos the researchers actually opened (checked 2026-12-17)

Top 5 (ranked by how much they speed up our launch):

- **robots-dot-txt/robots.txt** — MIT, 1 star, created 2026-12-02; RFC 9309 rules + weekly-refreshed 170+ AI-bot database with purposes, browser-ready, no dependencies. https://github.com/robots-dot-txt/robots.txt/ — opened 2026-12-17 11:48.
- **denverseo robots-ai-check + jsonld-lint** — MIT, 0 dependencies, browser-ready; 18-agent list and JSON-LD lint. https://denverseo.io/open-source/ — checked 2026-12-17.
- **bilalnaseer/seo-schema-markup** — MIT, 2 stars, 178 commits, created 2026-06-20; 9 static tools, one shared rules file for required/recommended props. https://github.com/bilalnaseer/seo-schema-markup — opened 2026-12-17 11:48.
- **spencermountain/compromise** — MIT, 12,180 stars, last commit 2026-12-15, v14.21.0; browser NLP, tokenizer-only tier for noun extraction. https://github.com/spencermountain/compromise — opened 2026-12-17 11:48.
- **4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz** — MIT, 20 single-file zero-dependency tools incl. llms.txt generator/validator. https://github.com/4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz — checked 2026-12-17.

Server fast paths:

- **every-app/open-seo** — MIT, ~30,800 stars, last commit 2026-12-15; Docker one image (Postgres + API + MCP + worker + dashboard), DataForSEO pay-as-you-go. https://github.com/every-app/open-seo
- **danishashko/geo-aeo-tracker** — MIT, 295 stars; local-first AI-visibility dashboard, IndexedDB, owner's own API keys. https://github.com/danishashko/geo-aeo-tracker
- **dgtlmoon/changedetection.io** — Apache-2.0, ~32,000–35,000 stars, v0.60.10; scheduled page-change detection + alerts. https://github.com/dgtlmoon/changedetection.io
- **louislam/uptime-kuma** — MIT, ~96k stars, last commit 2026-12-17; uptime + SSL checks. **URL not recorded — ask the team.**
- **GoogleChrome/lighthouse** — Apache-2.0, ~31k stars, v13.8.0 (2026-12-09). https://github.com/GoogleChrome/lighthouse
- **towfiqi/serpbear** — MIT, ~2,200 stars, v3.1.2, last commit 2026-10-30; rank tracking, single maintainer (bus factor one). https://github.com/towfiqi/serpbear
- **Alexanderhe1212/open-backlink-kit** — MIT, created 2026-12-07; zero-dependency SEO/GEO auditor + local MCP server. https://github.com/Alexanderhe1212/open-backlink-kit
- **pieroxy/lz-string** — MIT, 4,445 stars; URL-safe compression for shareable links. https://github.com/pieroxy/lz-string
- **AnswerDotAI/llms-txt** — Apache-2.0, 2,699 stars; the llms.txt specification itself. https://github.com/AnswerDotAI/llms-txt

Second researcher's finds (2026-12-17 11:50 — listed there, not re-verified in this outline):

- **maxheadroom/ai.robots.txt** — MIT, v2.3 released 2026-12-06; maintained AI-crawler table. https://github.com/maxheadroom/ai.robots.txt
- **sherwinvishesh/OpenGSO** — Apache-2.0, 398 stars; audit 0–100 outputting llms.txt + robots.txt + sitemaps. https://github.com/sherwinvishesh/OpenGSO
- **rishu685/BrandRadar** — MIT, 16 stars, created 2026-10-27; GEO platform with llms.txt generator/validator (server app, inspiration only). https://github.com/rishu685/BrandRadar
- **ibtiprogramming/IbtiCleanText** — MIT, created 2026-10-31; in-browser TF-IDF word ranking. https://github.com/ibtiprogramming/IbtiCleanText/
- **adobe/structured-data-validator** — Apache-2.0, created 2025-05-08; structured-data validation library. https://github.com/adobe/structured-data-validator
- **ksanyok/schema-validator** — MIT; Node CLI/library/Action validating JSON-LD, Microdata, RDFa. https://github.com/ksanyok/schema-validator
- **shaul1991/search-visibility** — https://github.com/shaul1991/search-visibility
- **umutxyp/Seo-Promt-Master** — https://github.com/umutxyp/Seo-Promt-Master
- **nirholas/AuditKit** — https://github.com/nirholas/AuditKit
- **omerbatutandogan/seekwide** — https://github.com/omerbatutandogan/seekwide
- **Charismax99/Testro** — https://github.com/Charismax99/Testro
- **codefrydev/WebsiteProfiling** — https://github.com/codefrydev/WebsiteProfiling
- **tmolavi/siteprobe** — https://github.com/tmolavi/siteprobe
- **wespreadjam/openaeo** and **xenetdev/openaeo** — https://github.com/wespreadjam/openaeo , https://github.com/xenetdev/openaeo
- **ai-robots-txt/ai.robots.txt** — https://github.com/ai-robots-txt/ai.robots.txt
- **microlinkhq/metascraper** — https://github.com/microlinkhq/metascraper
- **jshemas/openGraphScraper** — https://github.com/jshemas/openGraphScraper
- **ekalinin/sitemap.js** — https://github.com/ekalinin/sitemap.js
- **samber/the-great-gpt-firewall** — licence not confirmed, inspiration only. https://github.com/samber/the-great-gpt-firewall/
- **llms-txt-io/llms-txt-validator** and **aiamatrix/llms-txt-validator** — licences not confirmed, inspiration only. https://github.com/llms-txt-io/llms-txt-validator , https://github.com/aiamatrix/llms-txt-validator

Licence rule the researchers kept (include as a note under this list): MIT/Apache-2.0/BSD usable with attribution; GPL/AGPL inspiration-only, never in our page; anything unconfirmed is inspiration-only until checked. Star counts are dated snapshots (17 Dec 2026), not quality scores.

### 6c. Docs and guides the teams actually read

- **Google Search Central — SEO Starter Guide.** https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- **Google Search Central Blog, 30 Oct 2026 — "Supporting a shared AI training control for websites".** https://developers.google.com/search/blog/2026/10/ai-training-control
- **Google Search Central Blog, 1 Dec 2026 — "How to be heard within the AI search conversation" (Danny Sullivan).** https://developers.google.com/search/blog/2026/12/the-ai-search-conversation
- **Google's Guide to Optimizing for Generative AI Features, updated 2 Dec 2026** — the line the llms.txt card must carry: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them." https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- **Google Search Central Blog.** https://developers.google.com/search/blog
- **Search Engine Journal — December 2026 core update rollout.** https://www.searchenginejournal.com/google-december-2026-core-update-rollout/601825/
- **Search Engine Journal — January 2027 core update.** https://www.searchenginejournal.com/google-january-2027-core-update/601905/
- **Search Engine Roundtable — December 2026 core update.** https://www.seroundtable.com/google-december-2026-core-update-42666.html ; **January 2027 preannouncement.** https://www.seroundtable.com/google-preannounces-january-2027-core-update-42786.html
- **Search Engine Land — December 2026 core update began 2 Dec.** https://searchengineland.com/google-december-2026-core-update-began-rolling-out-december-2nd-503537
- **Web Share API ladder (for queue #1):** https://www.10loc.dev/posts/web-share-api-for-a-native-share-sheet ; https://www.webshareapi.com/permission-flows-progressive-enhancement/copy-to-clipboard-fallback-patterns/ ; https://github.com/yankeeinlondon/obsidian-kind-model/blob/HEAD/.claude/skills/browser/web-share.md
- **Builder-site visibility (for Learn article 25):** https://seoaudit.software/help/fix-shopify-wix-squarespace-crawl/ ; https://figment.so/blog/website-builder-site-not-on-google ; https://support.wix.com/en/article/preventing-search-engines-from-indexing-your-site ; https://support.squarespace.com/hc/en-us/articles/360022365512-Controlling-who-can-access-your-site-s-pages ; https://digitalwiz.io/blog/why-is-my-new-website-not-showing-up-on-google
- **Search Console AI reporting (for queue #12):** https://digidot.io/insights/search-console-ai-clicks-ctr ; https://ipand.io/blog/search-console-generative-ai-report
- **Ahrefs / Backlinko / Semrush / Moz public SEO guides** — used as Learn sources; full list with per-article notes in `learn/sources.md` (e.g. https://ahrefs.com/blog/seo-tips/ , https://ahrefs.com/seo/seo-basics , https://backlinko.com/hub/seo/moz-pro , https://www.semrush.com/blog/how-can-i-start-seo-as-a-beginner/ , https://www.searchenginejournal.com/seo/learn-seo/).

### 6d. Internal files an engineer can open to verify this roadmap

- Sprint board and rules: `hidden_files/team-board.md`, `hidden_files/team-charter.md`, `hidden_files/role-brief-researcher.md`, `hidden_files/role-brief-checker.md`.
- Gap map (KEEP list, queue #1–#14, server S1–S16, refused items): `hidden_files/competitor-match-gap-map.md`.
- Phase 2 specs: `hidden_files/match-2-jsonld-spec.md`, `match-3-article-idea-spec.md`, `match-4-llms-spec.md`, `match-5-crawlers-spec.md`, `match-6-sitemap-checker-spec.md`, `match-8-failed-read-spec.md`, `match-9-download-feedback-spec.md`, `hidden_files/phase2-second-team-report.md`.
- GitHub research: `hidden_files/github-repos-top-solutions.md`, `hidden_files/github-repos-researcher-2.md`, `hidden_files/github-trends-agents-seo-2026-12-17.md`.
- Competitor watch: `hidden_files/competitor-team/competitor-watch.md` (cycles 1–5), `hidden_files/competitor-team/scout-findings.md`, `hidden_files/competitor-team/tailor-proposals.md`.
- Free-tool rebuild: `hidden_files/free-tool-hooks-audit.md`, `hidden_files/free-tool-competitor-solutions.md`, `hidden_files/free-tool-edit-1-check/` … `free-tool-edit-6b-checker/` (per-edit Checker evidence).
- Hour logs: `hidden_files/hour-01.md` … `hour-41.md` (plus per-hour research/spec/checker-note files).
- Learn articles + sources: `hidden_files/learn/index.md`, `hidden_files/learn/01-…-25-….md`, `hidden_files/learn/sources.md`, `hidden_files/learn/editor-checklist.md`.
- Outreach packs: `hidden_files/hour-18-outreach-pack.md`, `hour-19-reply-pack.md`, `hour-20-list-building-pack.md`.
- Owner playbook (private, NOT for the public roadmap): `workspace/proactivity/seo-owner-playbook-private.md` — named here only so an engineer knows it exists; its contents are not on this page.

---

## 7. STYLE — warm human look, reuse first, new CSS named

**Look:** the site's existing warm hand-made look. Dotted paper background is already on `body` (line 487: `radial-gradient(circle,rgba(188,72,32,.08) 1.6px,transparent 1.8px)`, 27px grid). Headings already use Bricolage Grotesque; body Figtree; handwritten labels use Caveat (`.hand`). **NOT dark futuristic** — no new dark section, no glow, no 3D.

**Reuse these existing classes (verified in live v75 CSS):**

- `.sec-head` + `.sec-head h2` / `.sec-head p` — section headers (same as `#how`, `#learn`).
- `.learn-kicker` — small kicker line above the H2 (same as Learn's "a free course, right here").
- `.card` — white panel, `var(--line)` border, `var(--radius)`, `var(--shadow)` — base for roadmap cards and lane panels.
- `.learn-card` shadow pattern — the sticker offset shadow: `box-shadow:7px 7px 0 rgba(244,185,66,.5)` with `:nth-child(3n+2)` teal `rgba(14,124,107,.35)` and `:nth-child(3n)` plum `rgba(122,51,85,.28)` (lines 1018–1020). Mirror this pattern for lane panels, not a new shadow language.
- `.pill` + `.pill.pass` (green) / `.pill.warn` (amber) / `.pill.info` (peach-soft) / `.pill.fix` (red) — lane + status tags. Reuse; do not invent new pill colours.
- `.label` — small uppercase label inside cards.
- `.kicker` — mono uppercase kicker (used in `.step .kicker`).
- Track colours — already defined as CSS variables at line 468: `--coral:#e4572e` (Agents), `--teal:#0e7c6b` (Tools), `--plum:#7a3355` (Content); marigold `--sun:#f4b942`. These variables are NOT redefined in the dark-mode block, so they render the same in both modes — same as the existing `.learn-card` shadows. Do not add new colour variables.

**New CSS needed (insert before `</style>`, line 1213 — paste this block verbatim, only adjusting selectors if the Checker finds a clash):**

```css
/* Roadmap — Miro-style board (spec 2026-12-17, grounded v75) */
#roadmap{border-top:2px dashed var(--line)}
.rm-note{color:var(--muted);font-size:.95rem}
.rm-counts{font-weight:700;margin-top:14px}
.rm-lanes{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:28px;align-items:start}
.rm-lane{background:var(--panel);border:2px solid var(--line);border-radius:var(--radius);padding:18px;box-shadow:7px 7px 0 rgba(244,185,66,.5)}
.rm-lane:nth-child(2){box-shadow:7px 7px 0 rgba(14,124,107,.35)}
.rm-lane:nth-child(3){box-shadow:7px 7px 0 rgba(122,51,85,.28)}
.rm-lane>h3{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0}
.rm-lane>h3 .count{color:var(--muted);font-size:.9rem;font-weight:600}
.rm-track{margin-top:20px}
.rm-track>h4{margin:0 0 10px;padding-left:12px;border-left:6px solid var(--coral);font-size:1rem}
.rm-track.track-tools>h4{border-left-color:var(--teal)}
.rm-track.track-content>h4{border-left-color:var(--plum)}
.rm-track>h4 .count{color:var(--muted);font-size:.85rem;font-weight:600}
.rm-card{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:10px}
.rm-card h5{margin:0 0 4px;font-size:.98rem}
.rm-card p{margin:0;color:var(--muted);font-size:.92rem}
.rm-card .rm-tag{display:inline-block;margin-top:8px}
.rm-never{margin-top:28px;background:var(--panel);border:2px dashed var(--red);border-radius:var(--radius);padding:20px}
.rm-never h3{margin-top:0}
.rm-steps{margin:0;padding-left:22px;display:grid;gap:12px}
.rm-steps li::marker{font-weight:800;color:var(--accent)}
.rm-table{width:100%;border-collapse:collapse;margin-top:12px;font-size:.95rem}
.rm-table th,.rm-table td{text-align:left;vertical-align:top;border-bottom:1px solid var(--line);padding:10px 8px}
.rm-table th{font-size:.82rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}
.rm-sources ul{margin:0;padding-left:20px;display:grid;gap:8px}
.rm-sources li{overflow-wrap:anywhere}
.rm-sources a{overflow-wrap:anywhere;word-break:break-all}
@media (max-width:820px){
  .rm-lanes{grid-template-columns:1fr}
  .rm-table{display:block;overflow-x:auto}
}
```

**Revision 2 (D4):** the first selector above is `#roadmap`, not `.roadmap` — the §3a section tag carries `id="roadmap"` and no class, so a `.roadmap` rule would never match. One-change fix, selector only; the section tag is untouched.

**Mobile rule:** lanes stack to one column at ≤820px (same breakpoint family as the existing 620px keyword rule, widened because 3 lanes need room). The data table scrolls horizontally on small screens rather than wrapping URLs — same pattern as other wide content on the page. Checker verifies 390px: 0px document overflow.

**JS: NONE.** Static HTML + CSS only. **No lane filter** — the brief allowed an optional filter, but the simplest correct choice is static: every card is visible on load, nothing to degrade, nothing to test, no new fetch, no new behaviour. If a later hour wants a filter, it is a separate change with its own Checker sign-off.

---

## 8. RULES (all must hold; Checker fails the build on any breach)

1. **One-link rule intact:** no new `<input>`, no new form, no keyword/description/location/interest/signup field anywhere in the new section. The only link the section asks a visitor to follow is the existing `#siteUrl` CTA (none added — the Roadmap has no CTA button at all).
2. **Sample audit intact:** Sunrise Bakery 60/100 Grade C, weights 53/14/18/15, +6/+8 fixes — untouched (this build does not touch the audit section at all).
3. **No fake numbers:** every count on the board (69/12/31/2/114) is the outline's count; every price/date/star count is the outline's, with its check date. No new number is introduced.
4. **No copied competitor text:** competitor names + facts are the outline's own summaries; no vendor copy, testimonials, or marketing lines are pasted in.
5. **No invented sources:** only the §6 list; the 6 unverified URLs appear ONLY as "URL not recorded — ask the team", never as a guessed link.
6. **$49 card untouched:** `#orderCard` byte-identical — heading, sub, price line, `$49 once` line, all four "You get" bullets, reassure line, button, fineprint. Position unchanged (inside `#audit`, line 1476). No second paid offer is added anywhere in the Roadmap section.
7. **No new fetch, no new JS:** zero `<script>` changes, zero network calls added. The section is static HTML + the §7 CSS.
8. **HELD lines stay held:** the Hour 29 sequencing line and Hour 30 "first check" sentence appear ONLY as board items (§4, Next / Track 3) — the lines themselves are NOT added to the page anywhere else.
9. **Owner playbook stays private:** named only as a file path in §6d; no contents, no $149–$299 detail beyond the one outline line in the Never strip (§4).
10. **No re-share:** this build does not publish. The public link still serves v73 until the main agent re-shares it. Do not describe the public link as updated.

---

## 9. APPLY STEPS — the exact artifact.edit request for the apply hour

**Preconditions (check first, in order):**

1. Read `hidden_files/team-board.md` — confirm Hour 42's Checker PASS is posted AND `artifact.status` shows no build running. If either is unmet, stop: spec-only, do not edit.
2. Re-ground: open the live mirror `~/workspace/ts-spaces/seo-quick-check/index.html` and confirm (a) the `<footer>` line is still verbatim as in §2, (b) `#orderCard` is still at the end of the audit results, (c) `#learn` still closes immediately before the footer. If any anchor moved, re-ground the spec's line numbers (not the anchor text) and note the shift in the hour log.
3. Read `hidden_files/roadmap-outline.md` once more — it is the copy source for all 114 card bodies.
4. **Apply-time rule — Hour 42 staleness (revision 2 / D6):** the outline is a 17 Dec 12:40 snapshot, and this build applies only after Hour 42's Checker PASS, so by apply time the "Share my score" button is LIVE, not queued. Before editing, the apply hour MUST pick one of these two options and record the choice in the hour log:
   - **(a) Move it to Done (preferred):** move card #27 ("Hour 42 — 'Share my score' button") from Building now to Done with its live wording and the version it landed in (e.g. "live v76" — use the actual version from Hour 42's sign-off), update Track 1 #17's body line ("Hour 42 starts 12:41 and builds…") to the live wording, and adjust the lane counts (Done 70 / Building now 11) and the counts strip accordingly; OR
   - **(b) Accept the snapshot:** keep #27 as written ("queued, builds 12:41") and record explicitly on the board that the board is a 17 Dec 12:40 snapshot and the staleness is accepted.
   Do NOT publish "queued" for a live feature without that decision recorded. Whichever option is picked, the two Checkers (§10) verify the card matches the recorded decision.

**Edit 1 (HTML) — one `artifact.edit`:**

- Anchor (verbatim, unique in file): `  <footer>SEO Quick Check — a free audit in plain English. Scores are guidance from what your page itself shows, not a guarantee of ranking. SEO results typically take weeks to months; anyone promising instant #1 rankings is selling something.</footer>`
- Action: insert the entire new `<section id="roadmap">…</section>` immediately BEFORE that footer line, i.e. after the `</section>` closing `#learn`.
- Content: §3 headings (verbatim) + §4 board (all 114 cards, titles + one-line bodies verbatim from the outline, in lane/track order, with the Never strip) + §5 How-it-works (9 steps, 9-row table, storage, NOT-measured, 8 limits) + §6 Sources (all four sub-lists, 6 unverified marked as specified).
- Size: roughly 750–850 lines. If the edit tool rejects it for size, split ONCE into Edit 1a (board §3a+§4) and Edit 1b (§3b+§5 and §3c+§6), both in the same free window, back-to-back, with the two Checkers signing off only after both land. Do not split by lane — a half-board is worse than two sequential edits.

**Edit 2 (CSS) — one `artifact.edit`, same window, after Edit 1:**

- Anchor (verbatim): the closing `</style>` at line 1213, with the `.keywords-block` media rule directly above it (§2).
- Action: insert the §7 CSS block immediately BEFORE `</style>`.
- No other CSS change. No `<script>` change.

**Post-edit verification (Builder, before handing to the two Checkers):**

- `grep -c 'rm-card'` ≈ 114 (+ Never cards counted separately); lane counts 69/12/31; `grep -c 'URL not recorded'` = 6.
- `#orderCard` block byte-identical to pre-edit (diff the block, not the whole file).
- Exactly one visible audit input `#siteUrl`; no new `<input>` in the file.
- Sample strings present: "Sunrise Bakery", "60", "Grade C", "53" weights line.

---

## 10. CHECKER SIGN-OFF CHECKLIST (for the apply hour's Checkers — TWO independent sign-offs)

**Two Checkers required (Ayoub's 12:48 order — double the effort/agents for a quality solution):** this build is signed off by TWO independent Checkers, not one. Checker 1 and Checker 2 each verify the full list below with their own desktop + 390px screenshots; both must post PASS before the build counts as done. If they disagree, the build stays FAIL until the disagreement is resolved on the board. (The single-writer lock is unchanged — one Builder edits; the two Checkers only verify.)

- [ ] Desktop + 390px screenshots of the new section (each Checker takes their own); 390px 0px document overflow; no console errors.
- [ ] Board counts: Done 69, Building now 12, Next 31, Never 2, total 114 — count the rendered `.rm-card` elements per lane. (If the §9 precondition-4 option (a) was picked, the counts are Done 70 / Building now 11 instead — verify against the recorded decision, not the old numbers.)
- [ ] Hour 42 staleness decision recorded (§9 precondition 4): card #27 and Track 1 #17 match whichever option the apply hour picked — live wording in Done, or the snapshot explicitly accepted on the board. No "queued" card for a live feature without that record.
- [ ] Spot-check 10 card bodies word-for-word against `roadmap-outline.md` (at least 3 per lane, incl. one server card and one HELD item).
- [ ] "How this website works": 9 steps present in order; 9-row data table; `sqc-history-v1` named; 5 NOT-measured items; 8 known limits.
- [ ] Sources: all 6 unverified entries read exactly "URL not recorded — ask the team" with NO link; no URL in §6 that is not in the outline.
- [ ] `#orderCard` byte-identical (wording + position); no second paid offer anywhere in the new section.
- [ ] One-link rule: exactly one visible audit input `#siteUrl`; no new inputs/forms.
- [ ] Sample intact: Sunrise Bakery 60/100 Grade C; weights 53/14/18/15; +6/+8.
- [ ] HELD lines (Hour 29 sequencing, Hour 30 "first check") appear ONLY as board items, nowhere else on the page.
- [ ] No new `<script>`, no new fetch, no JS behaviour added; section renders fully with JS disabled (static HTML check).
- [ ] Section order on the page: … Reviews → Learn → Roadmap → footer. $49 card still inside `#audit`.
- [ ] Public link NOT re-shared by this build (main agent's call).

---

## 11. WHAT THIS SPEC COULD NOT GROUND (from the outline — carry forward, do not fix by guessing)

1. **Track 1 #21, competitor watch cycle 6 time (~14:45)** — inferred from the 4-hourly rhythm, marked **unverified — ask the team** in the outline and in §4. The board card must keep that tag.
2. **Per-hour detail for Hours 1–14** — the outline's author skimmed those hour files by title/topic only; their individual builds are summarised in Track 2 where they landed (Hours 1, 8, 9–12). Anything about a single early hour's exact change not in Track 2 is unverified — the board must not claim more than the outline says.
3. **Hour 21/22 live verification** — both hours are PARTIAL PASS (code verified, live verification blocked pending re-share); the outline does not claim them as fully done, and neither does this spec.
4. **The v72 $49-file download and all live-audit renders** — recorded as open/unverified in §5e (items 3–4), not claimed as done. Only a real tap by Ayoub (or a live-browser run) closes them.
5. **The 6 unverified URLs** — IMVASA, GTmetrix pricing, PageSpeed Insights, HubSpot AI Search Grader, AI SEO Tracker, uptime-kuma (§6). The teams verified the products but the exact URLs were not recorded in the files read. They appear as "URL not recorded — ask the team" and must NOT be filled in from memory or search by the apply hour — that would invent a source. If the team later supplies a URL, it is a separate correction with its own source.
6. **Second-researcher repos (§6b)** — listed in `github-repos-researcher-2.md`, not re-verified in the outline; the spec keeps that note on the page.
7. **Mirror staleness risk:** the mirror was modified 2026-12-17 12:46 (5,433 lines); Hour 41's thin-page line IS present (line 3232), so it is v75, but the apply hour must re-ground after Hour 42 lands — Hour 42's share button has already landed in the mirror (`btnShareScore` at line 1421) and shifted line numbers below it by +1 (the Roadmap anchors at the end of the file will shift too; anchor on the verbatim text, §2, not on line numbers).
8. **"How it works" vs "How this website works":** the page already has `#how` "How it works" (4-step visitor flow, line 1496). The new section is deliberately the engineer version; §3b's intro line disambiguates them. If Ayoub later says the two headings confuse owners, the fix is a rename in a later hour — not this build.
