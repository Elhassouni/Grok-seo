# Checker note 2 — Spec #6 (revision): Standalone sitemap checker

**Checker sign-off: PASS — spec #6 (revision)**

Spec file: `hidden_files/match-6-sitemap-checker-spec.md` (v2, revised after the original FAIL)
Checked against: live mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (live v74; mirror has no version stamp in-file, so "v74" is taken from the spec/gap-map, not re-proven here).
Method: read-only grep of the mirror. No artifact edit, no spec edit. No live-artifact render was possible in this session (no browser control available to a subagent), so verification is by mirror grep only — the same limitation as the original note. This PASS clears the *spec* to build in a free window; the build itself still needs its own Checker sign-off against the spec's §5 targets (desktop + 390px mobile, rendered, with the four states tested on real sites).

## Defect 1 — FIXED (was blocking)

The v1 defect was the box's own `#sitemapUrl` input with the duplicate `Your website link` label, breaking the one-link rule as written. The v2 spec adopts the Checker's preferred fix, and it is stated consistently in every place it matters:

- **No input of any kind in the box** (§2 markup + §3 step 1 + §4 + §6): no `#sitemapUrl`, no hidden field, no `<input>` at all. The form holds only the read-only `#sitemapFor` line, the `#sitemapError` line and the `#btnSitemap` button. The handler reads the audit input `#siteUrl` directly at submit time.
- **No second label/placeholder:** the duplicate `Your website link` / `yoursite.com` pair from v1 is explicitly forbidden from shipping (§1 copy rules, §5 target 2). The box never asks for a link.
- **Empty state stated exactly, three times, identically** (§1, §2/§3, §5 target 3): on load with an empty audit box, `#sitemapFor` shows `Paste your link in the audit box above first — this checks the sitemap of the site you just audited.` and `#btnSitemap` is disabled; the box fetches nothing and shows no result.
- **Live sync stated exactly** (§3): on every `input` event on `#siteUrl`, `#sitemapFor` updates immediately — typing a link switches it to `Checking the sitemap for: [the link]` and enables the button, with no audit run required; clearing `#siteUrl` returns the box to the empty state and disables the button. A submit attempt while empty shows the empty-state line and focuses `#siteUrl`; it never fetches.
- **One visible audit link input remains:** `#siteUrl` (line 1241, label line 1240) inside `#auditForm` (line 1237). No rule change was made and none is claimed — the standing page-level one-link rule is followed as written, which is what the original note required.

## Defect 2 — FIXED (all nine drifted line numbers corrected)

Every correction from the original note's table is now correct in the spec, re-verified by grep:

| Anchor | Spec v2 says | Mirror (verified) |
|---|---|---|
| `#siteUrl` input | line 1241 | **1241** (1240 is the `<label>`) |
| `#formError` | line 1245 | **1245** |
| Audit trust lines | lines 1252–1253 | **1252–1253** |
| `#freeFixes` / `#fixList` | lines 1401 / 1406 | **1401 / 1406** |
| `#lockedSec` / `#lockedList` | lines 1424 / 1427 | **1424 / 1427** |
| `showError` definition / bad-link error call | def 5195, call 5204 | **5195 / 5204** |
| Audit submit chain | lines 5212–5213 | **5212–5213** |
| `SAMPLE_URL` | line 5225 | **5225** |
| `parseRobotsTxt` | line 5097 | **5097** |

## Appendix claim check — the two corrections to the note's own "verified exact" lines are CONFIRMED

The v2 appendix claims two of the original note's "verified exact" lines were themselves off. Both claims are true, verified by grep:

- **`#fixList` is line 1406, not 1405.** Line 1405 is the `#freePointsSummary` paragraph (`<p class="free-points" id="freePointsSummary"></p>`); the `<div class="fix-list" id="fixList">` is line 1406. The original note's table entry was wrong; the spec's correction is right.
- **`#orderCard` spans lines 1475–1490, not 1475–1488.** Line 1488 is the `#btnUnlock` button, line 1489 is the fineprint (`Test price. Demo only — no payment is taken.`), line 1490 is the card's closing `</div>`. The original note's "1475–1488" stopped two lines short; the spec's 1475–1490 is right.

## All other anchors re-verified by grep (no drift)

- **Fetch path:** `fetchSitemap` defined line 4953, state-contract comment lines 4935–4952 (`{state:"found",count:N} | {state:"found",count:null} | {state:"missing"} | {state:"unreadable"}`), `fetchRobotsTxt` line 4879, `normalizeUrl` line 4802, `fetchWithTimeout` line 4812, audit submit chain lines 5212–5213. `countSitemap` lines 5009–5020 confirms the honest-count rule (index: first 5 children summed, >5 → `count:null`; `parsed.count>0 ? parsed.count : null`, so a 0-page sitemap never shows 0); 404 on a named URL falls back to `/sitemap.xml` once; 4xx on the final URL → `missing`; 5xx / failed read / 200 HTML body → `unreadable`; reader service at most once per check.
- **Insert point:** audit section closes `</section>` line 1493 (sticky bar `#stickyBar` line 1492); next section opens `<section id="how" …>` line 1496, with the `#how` sec-head pattern at lines 1496–1500. Inserting between 1493 and 1496 is exact.
- **$49 card:** `#orderCard` lines 1475–1490; heading `Get the full report — $49`, sub `Fix-It Report (test price)`, price line `For one website — your top fixes, written so you can do them this week.` (line 1478), `$49 once…` line, `#btnUnlock` line 1488, fineprint line 1489 — all verbatim as quoted. It is the last thing inside the audit section.
- **v67 sitemap row:** lines 3060–3066, wording as quoted. **Sample audit:** `SAMPLE_URL` line 5225, teaser lines 1262–1263 (Sunrise Bakery, 60/100), score text lines 1767–1770 (60 out of 100, Grade C). **Score/weights:** `53 + 14 + 18 + 15 = 100` line 1779. **Honesty lines** 1322–1324 plus `#thinPageLine` line 1325. **`#counts`** line 1293. **`#freeFixes`** 1401, **`#lockedSec`** 1424, **`#dashboard`** 1436, **`#suggestBox`** 1464, robots.txt tester render lines 4046–4051, **`#learn`** line 1728, Learn lesson 5 lines 1875–1877, failed-read error line 5220. All present and as stated.
- **No collision for new ids:** grep for `sitemapChecker`, `sitemapFor`, `btnSitemap` and `sitemapUrl` in the mirror returns nothing — all eight new ids are free, and `#sitemapUrl` does not exist anywhere on the page. All reused classes (`.sec-head`, `.card`, `.quick`, `.btn`, `.btn-primary`, `.form-error`, `.reassure`) exist on the page.
- **Copy is our own:** all box copy is plain-English original wording; the "not found" result reuses our own v67 row sentence, not competitor text. No competitor names, no copied wording. No score/grade/points in the box. No new audit row, no weight change, no generator, no Search Console connection (Search Console is only *mentioned* in result copy, same as the v67 row — a pointer, not a connection). No account/email/signup/payment/daily cap/history/storage.
- **Gap-map alignment:** gap-map §3 queue #6 and map row B2 describe exactly this item ("second door into the same check", "same fetch code as the v67 row", "no new input type (still one link)" — the revision is stricter than the map's "same one-link form shape" parenthetical, with zero new inputs, which satisfies it). "Must not touch: sitemap check row (v67), one-link rule, $49 card" — all respected. KEEP #1 (one-link-only audit), #3 (7 free fixes), #6 (sitemap row + honest counts + honesty lines), #8 ($49 card as one quiet card) all respected by §4/§6.

## Minor note (not a defect — pre-existing page fact, for the Builder at apply hour)

The spec's §5 target 2 says "the page has exactly one visible website-link input (`#siteUrl` in `#auditForm`)" and that the `Your website link` / `yoursite.com` pair "does not appear a second time". Strictly, the live page already has a second `type="url"` input with that same label/placeholder: `#reviewSite` (line 1685, label line 1684) in the pre-existing reviews form. That input predates this spec, is untouched by it, and is not an audit input — the one-link rule as applied by the sprint has always meant the audit. At apply hour the Builder/Checker should read target 2 as "no second *audit* link input introduced by this build" rather than a literal page-wide count, or the check will trip on the pre-existing reviews field. No spec change is required for this PASS; it is recorded here so the apply-hour check is not confused by it.

## Verdict

**PASS — spec #6 (revision) is cleared to build.** Both defects from the original FAIL are fixed: Defect 1 by the Checker's preferred fix (pre-fill from `#siteUrl`, no second input, empty state + live sync stated exactly and consistently), Defect 2 by correcting all nine drifted line numbers — and the spec's two further corrections to the original note's own lines (`#fixList` 1406, `#orderCard` 1475–1490) are confirmed correct by grep. Every other anchor, the fetch path, the honest-count rule, placement, copy, scope and untouched list re-verified against the live v74 mirror and are sound. Build in the first free window after the artifact lock lifts, one change at a time, with a fresh Checker sign-off against §5 targets 1–11 (rendered, desktop + 390px, four states on real sites) before the next queue item starts.
