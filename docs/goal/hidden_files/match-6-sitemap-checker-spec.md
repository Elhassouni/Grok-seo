# Spec — Match #6: Standalone sitemap checker (shelf item)

**Queue item:** gap-map §3 #6 ("Standalone sitemap checker"), map row B2.
**Artifact:** `seo-quick-check` (live v74 at spec time; mirror `~/workspace/ts-spaces/seo-quick-check/index.html`).
**Status:** SPEC-ONLY. Do NOT edit the artifact. The artifact is locked — Hour 41 Checker sign-off not yet posted, and a second Phase 2 team is working queue #2–#5. This spec is ready to apply in the first free window after the lock lifts.
**Revision:** v2 — revised after Checker FAIL (see `match-6-checker-note.md`). Defect 1 fixed by the Checker's preferred fix (pre-fill from `#siteUrl`, no visible second input); Defect 2 fixed (all nine drifted line numbers corrected, plus two further corrections found on re-grep: `#fixList` and `#orderCard`). Awaiting Checker re-sign-off.
**Size:** SMALL. Reuses existing fetch code; no new score, no new check row, no new input of any kind.

---

## 1. WHAT + exact copy

A small "Check a sitemap" box — a second door into the same check the audit already runs (v67 row). The box has **no link input of its own**. It checks the sitemap of the site the customer already gave for the audit: it reads the current value of the audit input `#siteUrl` and fetches the sitemap named in robots.txt, or `/sitemap.xml`, and says in plain words what it found.

**Copy — our own plain-English words, no copied competitor text:**

- Box heading: `Check a sitemap`
- Box intro (one line under the heading): `A sitemap is the list of pages you want Google to find. This checks the sitemap of the site you just audited — if it can be read, and how many pages it lists.`
- Link line (shown when the audit box holds a link): `Checking the sitemap for: [the link from the audit box above]`
- Empty state (shown when the audit box is empty — see §3): `Paste your link in the audit box above first — this checks the sitemap of the site you just audited.`
- Button: `Check my sitemap — free`
- Small print under the button: `Free. No account, no email, no signup.`
- Result — found with a real count: `Found it. Your sitemap lists [N] pages for Google to find.`
- Result — found, count unknowable: `Found it. Your sitemap can be read, but we couldn't count its pages this time — some sitemaps are too big or split across files to count honestly.`
- Result — not found: `No sitemap found. Most website builders make one automatically — check your builder's help pages, then send it to Search Console (free).`
- Result — couldn't check: `We couldn't read your sitemap this time. Try again in a minute — a sitemap you can't read now doesn't mean your site is broken.`
- Result — the sitemap address, shown under every result: `Checked: [the exact sitemap address that was fetched]`
- Working state (button while fetching): `Checking…`
- Bad link error (same text as the audit's bad-link error, line 5204 — the call site; `showError` is defined at line 5195): `That doesn't look like a website link. Try something like yourwebsite.com`

**Copy rules:**
- The count is the real number from the file. Never invent a count, never round, never guess.
- "Found" is only ever said when the file was actually read and parsed as a sitemap. A 200 body that is HTML, a challenge page, or anything that is not a sitemap is "couldn't check", never "found" and never "not found".
- No score, no grade, no points, no "pass/fail" — the box reports a fact, it does not grade the site.
- No mention of competitors, no "like SEOmator/IMVASA", no copied competitor wording anywhere on the box.
- There is no second input label or placeholder anywhere on the box — the duplicate `Your website link` label from v1 of this spec must not ship. The box never asks for a link; it uses the one already given.

---

## 2. PLACEMENT (grounded anchors, live v74)

The box is a **new standalone section between the audit section and the "How it works" section** — visible on page load, without running an audit first. That is the whole point of a second door: the v67 row only appears after an audit; this box must be findable by someone who has not audited yet. (It still needs a link typed in the audit box above before it can run — see the empty state in §1/§3 — but it does not need an audit to have run.)

**Exact anchors (verified by grep in the live v74 mirror):**

- The audit section closes at line 1493: `</section>` (sticky bar `#stickyBar` is line 1492).
- The next section opens at line 1496: `<section id="how" aria-labelledby="how-h">`.
- **Insert the new section between those two lines** — after the audit section's closing `</section>` and before `<section id="how" …>`.

**Markup shape (follow the page's existing section pattern, e.g. `#how` at lines 1496–1500):**

```html
<!-- STANDALONE SITEMAP CHECKER (match #6) -->
<section id="sitemapChecker" aria-labelledby="sitemap-checker-h" style="padding-top:0">
  <div class="sec-head">
    <h2 id="sitemap-checker-h">Check a sitemap</h2>
    <p>A sitemap is the list of pages you want Google to find. This checks the sitemap of the site you just audited — if it can be read, and how many pages it lists.</p>
  </div>
  <div class="card" id="sitemapBox">
    <form class="quick" id="sitemapForm" novalidate>
      <p class="sitemap-for" id="sitemapFor" aria-live="polite"></p>
      <p class="form-error" id="sitemapError" role="alert"></p>
      <button class="btn btn-primary" id="btnSitemap" type="submit">Check my sitemap — free</button>
    </form>
    <p class="reassure">Free. No account, no email, no signup.</p>
    <div id="sitemapResult" aria-live="polite"></div>
  </div>
</section>
```

Notes on the markup:
- There is **no `<input>` in this box at all** — no `#sitemapUrl`, no hidden field. The form holds only a read-only line (`#sitemapFor`), the error line and the button. The handler reads the audit input `#siteUrl` directly at submit time (see §3). No hidden input is needed and none is added.
- `#sitemapFor` shows one of two things, and nothing else: the link line (`Checking the sitemap for: [link]`) when `#siteUrl` holds a value, or the empty-state line (`Paste your link in the audit box above first — this checks the sitemap of the site you just audited.`) when it is empty. The two never show at once.
- The button is disabled while `#siteUrl` is empty (empty state) and while a check is running.

**Why this spot and not inside the audit:**
- The robots.txt tester (free-tool Edit 6) lives inside the audit's "Detailed checks" fold — `#checksFold` → `#suggestBox`, rendered by JS at lines 4046–4051 — so it only exists after an audit runs. The sitemap box must not repeat that limitation.
- Placing it after the audit section keeps the $49 card (`#orderCard`, lines 1475–1490) as the last thing inside the audit, untouched in position and wording.
- It sits before `#how`, so it is early on the page, next to the audit, and reads as a second tool on the same page — not as part of the audit and not as a footer afterthought.

**Styling:** reuse existing classes only — `.sec-head`, `.card`, `.quick`, `.btn`, `.btn-primary`, `.form-error`, `.reassure`. No new CSS file, no new colour, no new font. Warm look stays (dotted paper, coral/marigold/teal/plum — never dark futuristic 3D). The read-only line `#sitemapFor` uses plain paragraph styling (`.reassure` or equivalent existing muted text); no new class is required — if the Builder needs one, it must be a plain-text style only, no input styling.

**IDs:** all new and unique — `#sitemapChecker`, `#sitemap-checker-h`, `#sitemapBox`, `#sitemapForm`, `#sitemapFor`, `#btnSitemap`, `#sitemapError`, `#sitemapResult`. Nothing reuses an existing id. There is no `#sitemapUrl` anywhere in the build — the id must not exist on the page. The audit form stays `#auditForm` / `#siteUrl` / `#btnAudit` (lines 1237 / 1241 / 1243) — the audit input remains the only website-link input on the page.

---

## 3. BEHAVIOUR (fetch path, states, honest count rule)

**Fetch path — reuse the v67 code, do not write a new fetcher:**

1. **Link source — pre-fill from `#siteUrl`, no second input.** On submit of `#sitemapForm`: `e.preventDefault()`, read the current value of the audit input `#siteUrl` (the same element the audit reads, line 1241) — not a box-owned input, because there is none. Run it through the existing `normalizeUrl()` (line 4802). Invalid → show the bad-link error in `#sitemapError` (same text as the audit's bad-link error, line 5204) and focus `#siteUrl`.
2. Derive `origin` with `new URL(url).origin` (same as the audit submit handler, lines 5210–5211).
3. Run the **exact same two-call chain the audit already runs** (lines 5212–5213):
   ```js
   fetchRobotsTxt(origin).then(function(r){
     return fetchSitemap(origin, r);
   })
   ```
   - `fetchRobotsTxt` is defined at line 4879. `fetchSitemap` is defined at line 4953.
   - Do NOT call `readPage()` — the box does not read the page, only robots.txt and the sitemap. Do NOT call `analyze()`.
   - Do NOT duplicate `fetchSitemap` or `parseRobotsTxt` (line 5097) under a new name. One fetcher, two doors.
4. Render the returned outcome into `#sitemapResult` and show the exact sitemap address that was fetched (the `named` URL, or `origin + "/sitemap.xml"` when no Sitemap: line named one).

**Empty state — the exact behaviour (no audit run yet):**
- On page load, if `#siteUrl` is empty: `#sitemapFor` shows the empty-state line (`Paste your link in the audit box above first — this checks the sitemap of the site you just audited.`), and `#btnSitemap` is disabled. The box does not fetch anything and shows no result.
- Live sync: on every `input` event on `#siteUrl`, update `#sitemapFor` immediately. The moment a link is typed in the audit box — whether or not the audit button has been pressed — `#sitemapFor` switches to the link line (`Checking the sitemap for: [the link]`) and `#btnSitemap` enables. If the audit box is cleared again, the box returns to the empty state and the button disables.
- The box therefore works without an audit having run, as long as a link has been typed above. It never asks for a link itself, and it never runs against an empty or guessed link.
- If the button is somehow submitted while `#siteUrl` is empty (e.g. keyboard submit while disabled state is bypassed), the handler shows the empty-state line and focuses `#siteUrl` — it never fetches.

**The four states — `fetchSitemap` resolves, never rejects, to one of these (lines 4935–4952):**

| Returned state | Box shows |
|---|---|
| `{state:"found", count:N}` | `Found it. Your sitemap lists [N] pages for Google to find.` |
| `{state:"found", count:null}` | `Found it. Your sitemap can be read, but we couldn't count its pages this time — some sitemaps are too big or split across files to count honestly.` |
| `{state:"missing"}` | `No sitemap found. Most website builders make one automatically — check your builder's help pages, then send it to Search Console (free).` |
| `{state:"unreadable"}` | `We couldn't read your sitemap this time. Try again in a minute — a sitemap you can't read now doesn't mean your site is broken.` |

**Honest count rule (from the `fetchSitemap` comment, lines 4935–4952 — the box inherits it, it does not restate it):**
- The count is the real number of `<loc>` entries inside `<url>` elements. For a sitemap index, the first 5 same-origin children are summed; more than 5 children, an off-origin child, or any child that cannot be read honestly means the total is unknowable → `found` with `count:null`, and the box omits the number rather than guessing.
- A named URL that answers 404 falls back to `/sitemap.xml` once. Any 4xx on the final URL means no file there (`missing`). A 5xx, a failed read, or a 200 body that is HTML/a challenge page/not a sitemap is `unreadable` — never a pass, never "not found" on a failed read.
- The reader service (Microlink, 25s) is used at most once per check, only when the direct fetch gets no answer at all — same budget as the v67 row. The box adds no new reader call beyond what one check already spends; note that a visitor who runs both the audit and the box spends up to two reader calls in total (one per check), not one.
- The box never shows a count of 0. A sitemap that parses but lists no pages is `found` with `count:null` (per `countSitemap`: `parsed.count>0 ? parsed.count : null`).

**Other behaviour:**
- While fetching: button disabled, text `Checking…` (same pattern as `#btnAudit` → `Auditing…`, lines 5208–5209). Re-enable and restore `Check my sitemap — free` when done.
- Each submit replaces the previous result in `#sitemapResult`; the box keeps no history and writes nothing to localStorage.
- The box does not touch the audit, the score, the dashboard, or either report. Running it does not change any audit result already on the page, and it does not scroll the page.
- The box works on any website — yours or a competitor's — same as the audit's trust line (line 1253).
- No account, no email, no signup, no payment, no Search Console connection, no sitemap generator. The box only reads a sitemap that already exists; it never builds one (a generator needs a server crawl — gap-map §4 S11).

---

## 4. UNTOUCHED (must not change in this build)

- **Sitemap check row (v67)** — `analyze()` lines 3060–3066 (`"Your sitemap — the map Google reads"`, pass / notchecked / fail wording). The row stays exactly as it is; the box is a second door, not a replacement.
- **`fetchSitemap` (line 4953), `fetchRobotsTxt` (line 4879), `parseRobotsTxt` (line 5097), `normalizeUrl` (line 4802), `fetchWithTimeout` (line 4812)** — reused, not edited, not duplicated.
- **One-link rule** — the page has exactly one visible website-link input: the audit input `#siteUrl` (line 1241, label line 1240) inside `#auditForm` (line 1237). The sitemap box has no input of its own, visible or hidden — it reads `#siteUrl` at submit time (§3 step 1). It must never be wired into `analyze()` or presented as a second audit input. No keyword, description, location, interest or signup field is added anywhere. (This is the Checker's preferred fix for the v1 defect: pre-fill from `#siteUrl`. No rule change was made and none is claimed — the standing page-level rule is followed as written.)
- **$49 card** — `#orderCard` (lines 1475–1490): heading `Get the full report — $49`, sub `Fix-It Report (test price)`, price line `For one website — your top fixes, written so you can do them this week.` (line 1478), line `$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.`, button `#btnUnlock` `Get the full report — $49`, fineprint `Test price. Demo only — no payment is taken.` Wording and position unchanged; it stays the last thing inside the audit section.
- **Score and weights** — 0–100 score, `53 + 14 + 18 + 15 = 100` (line 1779), grade pill, points-won-back on fixes. No new score, no second number, no weight change.
- **All 7 fixes** — `#freeFixes` (line 1401) / `#fixList` (line 1406) and `#lockedSec` (line 1424) / `#lockedList` (line 1427): all 7 stay free, with severity tiers, effort labels and points-won-back. No fix is moved, hidden or reworded.
- **Dashboard** — `#dashboard` (line 1436): re-check + score over time + guard, AI checker, first keywords. Untouched.
- **Honesty lines** — lines 1322–1324 (three lines) plus `#thinPageLine` (line 1325, Hour 41's line, in flight). Verbatim, in place.
- **Honest counts** — `#counts` (line 1293) and the "27 checks" line (line 1322). Untouched.
- **Drafter** — `#suggestBox` "Copy-paste improvements" (line 1464) and the drafter JS (lines 2807, 3292). Untouched.
- **Robots.txt tester** — rendered at lines 4046–4051 inside `#suggestBox`; 4 crawlers, drafts, starter file. Untouched.
- **Learn** — `#learn` section (line 1728), 21 lessons, including lesson 5 on sitemaps (lines 1875–1877). Untouched. The box may link to lesson 5 with the existing anchor text if the Builder finds a natural spot — optional, never required.
- **Sample audit** — Sunrise Bakery, 60/100, Grade C (`SAMPLE_URL` line 5225, sample text lines 1262–1263, 1767–1770). The box does not run on the sample and does not change it.
- **"How it works", research, FAQ, reviews sections** — untouched; only the new section is inserted between the audit and `#how`.

---

## 5. CHECKER TARGETS (apply hour — what the Checker must verify before sign-off)

1. **Box present:** the "Check a sitemap" section renders between the audit section and `#how`, with heading, intro, the link/empty-state line, one button, and the "Free. No account, no email, no signup." line. Desktop + 390px mobile.
2. **No second input:** the page has exactly one visible website-link input (`#siteUrl` in `#auditForm`). No `#sitemapUrl` element exists anywhere on the page (grep the built artifact), no hidden link input exists, and the box's label/placeholder pair `Your website link` / `yoursite.com` does not appear a second time. The box's only link reference is the read-only `#sitemapFor` line.
3. **Empty state verified:** on load with an empty audit box, the sitemap box shows `Paste your link in the audit box above first — this checks the sitemap of the site you just audited.` and `#btnSitemap` is disabled. Typing a link in `#siteUrl` (no audit run) switches `#sitemapFor` to `Checking the sitemap for: [link]` and enables the button. Clearing `#siteUrl` returns the box to the empty state.
4. **All four states render:** found (with count) / found count-null / not found / couldn't check — each verified against a real site where the state is known (a site with a readable sitemap, a sitemap index with more than 5 children or a sitemap over 512 KB for the count-null wording, a site with no sitemap, and a site that blocks the read).
5. **Count matches the real file:** for the "found" test site, the number shown equals the real `<loc>` count in the fetched sitemap (counted independently, e.g. by downloading the file and counting `<loc>` entries). No invented, rounded or guessed number.
6. **No regression in the audit:** the v67 sitemap row still appears with its existing wording on a live audit; `fetchSitemap` is called from one shared definition (no duplicated copy). Running the box does not change any audit result already on the page.
7. **Sample intact:** Sunrise Bakery sample still scores 60/100, Grade C, with its 2 free fixes and 7-day plan.
8. **390px, 0px overflow:** no horizontal scroll at 390px; the box, its link line and button fit the narrow width.
9. **No console errors** on load, on audit submit, and on each sitemap-box state (including the empty state and the live-sync typing).
10. **$49 card unchanged:** `#orderCard` wording (including the line at 1478), position (last inside the audit section) and `#btnUnlock` behaviour identical to v74.
11. **Score, fixes, dashboard, honesty lines, drafter, tester, Learn all unchanged** — spot-check each against §4 above.

---

## 6. EXPLICITLY NOT BUILT

- No sitemap **generator** (building a sitemap needs a server crawl — gap-map §4 S11). The box only reads a sitemap that already exists.
- No new **check row in the audit** — the v67 row is the audit's sitemap row; the box is a separate shelf item, not a second row.
- No new **score, grade, points or weight change** — the box reports a fact, it does not grade.
- No **Search Console connection** and no reading of Search Console data.
- No **new input of any kind** — no second link input, no hidden link input, no file upload, no paste-a-sitemap box, no URL list, no bulk check. The box reads the one link the customer already gave.
- No **account, email, signup, payment, or daily cap** on the box.
- No **history or storage** — the box keeps no record of checks (no localStorage, no server).
- No **crawl of the whole site** — the box fetches one sitemap file (plus, for an index, its first 5 same-origin children, direct fetches only). It does not follow links or list pages itself.
- No **competitor copy** — no SEOmator/IMVASA wording, numbers or claims.
- No change to any other queue item (#1–#5, #7–#14) — this spec is #6 only.

---

## 7. CONFLICT CLAUSE

- **Superseded if built first:** if the first Phase 2 team (#2–#5) or the hourly sprint team builds a standalone sitemap checker before this spec is applied, this spec is superseded — the Builder must not build a second copy. The Builder checks the board and the live artifact before starting; if a "Check a sitemap" box already exists, stop and report it instead of duplicating.
- **Artifact lock:** do not apply while Hour 41 is in flight or the board shows the artifact locked. Apply only in a free window, one change at a time, with its own Checker sign-off (§5) before the next queue item starts.
- **Scope:** if Ayoub picks a scope that excludes shelf items (gap-map §8), this item waits — it is not built until the picked scope includes it.

---

## Appendix — grounded anchors (live v74, verified by grep)

All line numbers below were re-verified by grep against `~/workspace/ts-spaces/seo-quick-check/index.html` during the v2 revision. Anchors are quoted by exact string/id as well as line number.

| Anchor | Location in `~/workspace/ts-spaces/seo-quick-check/index.html` |
|---|---|
| `fetchSitemap(origin, robots)` definition + state contract | comment lines 4935–4952; function line 4953 |
| `fetchRobotsTxt(origin)` | line 4879 |
| `parseRobotsTxt(text, pagePath)` | line 5097 |
| `normalizeUrl(input)` / `fetchWithTimeout(url, ms)` | lines 4802 / 4812 |
| `showError(msg)` definition | line 5195 |
| Bad-link error call (`That doesn't look like a website link…`) | line 5204 |
| Audit submit chain (robots → sitemap → `analyze`) | lines 5212–5213 |
| Audit form `#auditForm`, input `#siteUrl`, button `#btnAudit` | lines 1237 / 1241 / 1243 (label `Your website link` line 1240) |
| `#formError` | line 1245 |
| Audit trust lines ("No account. No email." / "Works on any website…") | lines 1252–1253 |
| Sample teaser (Sunrise Bakery, 60/100) | lines 1262–1263 |
| Score weights `53 + 14 + 18 + 15 = 100` | line 1779 |
| V67 sitemap row in `analyze()` | lines 3060–3066 |
| Honesty lines (3) + `#thinPageLine` | lines 1322–1325 |
| Free fixes `#freeFixes` / `#fixList` | lines 1401 / 1406 |
| Locked fixes `#lockedSec` / `#lockedList` | lines 1424 / 1427 |
| Dashboard `#dashboard` | line 1436 |
| Drafter `#suggestBox` | line 1464 |
| $49 card `#orderCard`, `#btnUnlock` | lines 1475–1490 (fineprint line 1489, `#btnUnlock` line 1488) |
| Audit section close / `#how` opens (insert point) | sticky bar `#stickyBar` line 1492; audit `</section>` line 1493; `<section id="how" …>` line 1496 |
| Robots.txt tester render (inside `#suggestBox`) | lines 4046–4051 |
| Sample `SAMPLE_URL` / `SAMPLE_HTML` | lines 5225–5226 (sample `analyze` call line 5240) |
| Learn lesson 5 (sitemap) | lines 1875–1877 |
| Failed-read error text | line 5220 |

**Corrections made in v2 (vs the v1 spec and the Checker note):** the nine Checker-table corrections were applied as stated (`#siteUrl` 1241, `#formError` 1245, trust lines 1252–1253, `#freeFixes` 1401, `#lockedSec` 1424 / `#lockedList` 1427, `showError` definition 5195 with the bad-link error as the call at 5204, submit chain 5212–5213, `SAMPLE_URL` 5225, `parseRobotsTxt` 5097). Two further corrections found on re-grep and applied here, where the Checker note's own "verified exact" lines were off: `#fixList` is line **1406**, not 1405 (line 1405 is the `#freePointsSummary` paragraph); `#orderCard` spans lines **1475–1490**, not 1475–1488 (fineprint line 1489, closing `</div>` line 1490). Every other anchor in the table was re-grepped and confirmed as stated.
