# Checker note — Spec #6: Standalone sitemap checker (shelf item)

**Checker sign-off: FAIL — spec #6**

Spec file: `hidden_files/match-6-sitemap-checker-spec.md`
Checked against: live mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (live v74; mirror has no version stamp in-file, so "v74" is taken from the spec/gap-map, not re-proven here).
Method: read-only grep of the mirror. No artifact edit, no spec edit. Note: `artifact.inspect` was not available in this session — the loaded artifact namespace exposed only restore/share/unshare — so verification is by mirror grep only, not a live-artifact inspection. No inspection id exists.

## What verified clean

- **Fetch path:** `fetchSitemap` defined line 4953, comment/state contract lines 4935–4952 (`{state:"found",count:N} | {state:"found",count:null} | {state:"missing"} | {state:"unreadable"}`), `fetchRobotsTxt` line 4879, `normalizeUrl` line 4802, `fetchWithTimeout` line 4812, audit submit chain lines 5212–5213 (`fetchRobotsTxt(origin).then(r => fetchSitemap(origin,r))`). All exist and do what the spec says.
- **Honest count rule:** matches the code exactly — `countSitemap` lines 5009–5020 (index: first 5 children summed, >5 children → `count:null`; `parsed.count>0 ? parsed.count : null`, so a 0-page sitemap never shows 0); 404 on a named URL falls back to `/sitemap.xml` once; 4xx on the final URL → `missing`; 5xx / failed read / 200 HTML body → `unreadable`; reader service used at most once per check (`readerUsed` flag). The spec's §3 table is a faithful restatement.
- **Insert point:** audit section closes `</section>` line 1493 (sticky bar `#stickyBar` line 1492); next section opens `<section id="how" …>` line 1496. The spec's "insert between those two lines" is exact.
- **$49 card:** `#orderCard` lines 1475–1488; heading `Get the full report — $49`, sub `Fix-It Report (test price)`, line `$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.`, button `#btnUnlock` `Get the full report — $49`, fineprint `Test price. Demo only — no payment is taken.` — all verbatim as quoted. It is the last thing inside the audit section.
- **v67 sitemap row:** lines 3060–3066, wording as quoted (`"Your sitemap — the map Google reads"`, pass/notchecked/fail). Untouched by the spec.
- **Sample audit:** `SAMPLE_URL` line 5225 (`https://sunrisebakery.example/birthday-cakes`), teaser lines 1262–1263 (Sunrise Bakery, 60/100), score text lines 1767–1770 (60 out of 100, Grade C). Intact.
- **Score/weights:** `53 + 14 + 18 + 15 = 100` line 1779. Honesty lines lines 1322–1324 plus `#thinPageLine` line 1325. `#counts` line 1293. `#freeFixes` line 1401, `#lockedSec` line 1424, `#dashboard` line 1436, `#suggestBox` line 1464, robots.txt tester render lines 4046–4051, Learn lesson 5 lines 1875–1877, `#learn` line 1728. All present.
- **Audit form:** `#auditForm` line 1237, `#siteUrl` line 1241, `#btnAudit` line 1243, `#formError` line 1245, trust lines lines 1252–1253. Bad-link error text at line 5204 (`That doesn't look like a website link. Try something like yourwebsite.com`) and failed-read error at line 5220 — both as quoted.
- **Copy is our own:** all box copy is plain-English original wording; the "not found" result reuses our own v67 row sentence, not competitor text. No competitor names, no copied wording. No score/grade/points in the box. No new audit row, no weight change, no generator, no Search Console connection (Search Console is only *mentioned* in result copy, same as the v67 row — a pointer, not a connection). No account/email/signup/payment/daily cap/history/storage.
- **IDs unique:** grep for `sitemapChecker` / `sitemapUrl` in the live mirror returns nothing — no collision. All classes the markup reuses (`.sec-head`, `.card`, `.quick`, `.quick-grid`, `.btn`, `.btn-primary`, `.form-error`, `.reassure`) exist on the page.
- **Gap-map alignment:** gap-map §3 queue #6 and map row B2 describe exactly this item ("second door into the same check", "same fetch code as the v67 row", "Must not touch: sitemap check row (v67), one-link rule, $49 card"). KEEP list #1 (one-link-only audit), #3 (7 free fixes), #6 (sitemap row + honest counts + honesty lines), #8 ($49 card as one quiet card) all respected by the spec's §4/§6 — except the one-link point below, where the spec redefines the rule instead of following it.

## Defect 1 (blocking) — the box's own #sitemapUrl input breaks the one-link rule as written

**Judgement on the spec's open question: YES, it breaks the rule as written.**

- The standing rule is page-level, not audit-form-level. Checker brief: "one website-link input". Ayoub's rule (MEMORY.md): "the customer gives only their website link". KEEP #1: "One-link-only audit — customer gives only their website link; no keywords/description/location/signup." Gap-map #6 itself says "no new input type (still one link)".
- The spec's §4 redefines the rule as "the audit form `#auditForm` / `#siteUrl` stays the only audit input" and calls `#sitemapUrl` "the sitemap checker's own input". A spec cannot narrow a standing user rule by rewording it — that needs Ayoub's (or the parent's) explicit decision.
- It is worse than a second input in the abstract: the box's label is **identical** to the audit input's label — both say `Your website link` (audit label line 1240, box label in the spec's markup) — with the identical placeholder `yoursite.com`. A visitor sees two same-labelled link boxes on one page; the second reads as a second audit input, which is exactly what the rule exists to prevent. The spec's §5 target 8 ("the box's `#sitemapUrl` is visibly the sitemap checker's own input") is not met by the spec's own markup: nothing in the label, placeholder or button text distinguishes *whose* link it is from the audit's.
- **What must change in the spec (do not build as written):**
  - Preferred fix — **pre-fill from `#siteUrl`**: the box has no visible link input of its own. It reads the link the customer already pasted for the audit (or, if no audit has run, shows the box with a single line such as "Paste your link above first" / the box's button runs against `#siteUrl`'s value). One visible link input on the page, rule intact. The spec must state the empty-state behaviour explicitly (what the box shows/does when `#siteUrl` is empty).
  - Alternative — **explicit rule change**: if Ayoub/parent decides the one-link rule now means "one *audit* input, plus one input per standalone shelf tool", the spec must record that decision, who made it and when, and the box's label must be changed so it cannot be mistaken for the audit input (e.g. label `Website link to check the sitemap for` is still ambiguous — it must name the tool, e.g. `Your website link — for the sitemap check only`, and the heading/intro must say it checks the same link). Labelling alone does **not** satisfy the rule as currently written; it only satisfies the redefined rule.
  - Either way, the spec's §4 "One-link rule" paragraph and §5 target 8 must be rewritten to match whichever option is chosen, and the duplicate label `Your website link` must not ship as-is.

## Defect 2 (non-blocking but must be fixed) — anchor line numbers drifted; the appendix is not grep-exact as claimed

The spec says anchors were "verified by grep in the live v74 mirror", but several are off. A Builder following them lands on the wrong line. Correct the appendix and §2/§3 references to:

| Anchor | Spec says | Actually (mirror) |
|---|---|---|
| `#siteUrl` input | line 1240 | **line 1241** (1240 is the `<label>`) |
| `#formError` | line 1246 | **line 1245** |
| Audit trust lines | lines 1254–1255 | **lines 1252–1253** |
| `#freeFixes` / `#fixList` | lines 1402–1406 | **`#freeFixes` line 1401**, `#fixList` line 1405 |
| `#lockedSec` / `#lockedList` | lines 1430–1433 | **`#lockedSec` line 1424**, `#lockedList` line 1427 |
| `showError` definition | line 5204 | **line 5195** (line 5204 is the bad-link error *call* — the spec's §3 text "same text as the audit's `showError`, line 5204" is really the call site; reword to "same text as the audit's bad-link error, line 5204") |
| Audit submit chain | lines 5211–5213 | **lines 5212–5213** |
| `SAMPLE_URL` | line 5227 | **line 5225** |
| `parseRobotsTxt` | line 5100 | **line 5097** |

Verified exact (no change needed): `fetchSitemap` comment 4935–4952 / function 4953; `fetchRobotsTxt` 4879; `normalizeUrl` 4802; `fetchWithTimeout` 4812; v67 row 3060–3066; honesty lines 1322–1325; `#counts` 1293; `#dashboard` 1436; `#suggestBox` 1464; `#orderCard` 1475–1488; insert point 1493/1496; tester render 4046–4051; weights 1779; Learn lesson 5 1875–1877; failed-read error 5220.

## Minor notes (not defects)

- Spec §1 says the box "fetches the sitemap named in robots.txt, or `/sitemap.xml`" — accurate.
- Spec §3 says the reader is "used at most once per check" — accurate per `fetchSitemap`'s `readerUsed` flag; note the box adds one *potential* reader call per box check on top of an audit's, which is what the spec says ("adds no new reader call beyond what one audit already spends" — true per check, but a page where a visitor runs both spends up to two; worth one clarifying line, not a defect).
- Spec §4's $49-card quote omits the `order-price-line` ("For one website — your top fixes, written so you can do them this week.", line 1478). Not a defect — the quoted lines are verbatim — but a Builder should be told that line also stays.

## Verdict

**FAIL — do not build this spec as written.** Fix Defect 1 (decide pre-fill vs. explicit rule change, rewrite §4 and §5 target 8, remove the duplicate `Your website link` label) and Defect 2 (correct the nine drifted line numbers), then re-submit for Checker sign-off. Everything else in the spec — fetch path, honest count rule, placement, copy, scope, untouched list — verified against the live mirror and is sound.
