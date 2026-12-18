# Hour 22 — JSON-LD structured-data check: extend Area 4's "Schema markup" row (2026-12-16 16:41–17:05)

Second hour of the Hours 21–24 build/test/launch block. Full board entry:
`team-board.md` (Doing). Status: Researcher findings posted; awaiting Coordinator
approval and Builder. Hour 21 stays OPEN — live verification BLOCKED pending
re-share; that is not this hour's task.

## What the row does today (read-only inspection 671a6252, build d633f3d7, 2026-12-16)

- Area 4 is the displayed fourth area, "Links and trust" (15 of 100 points; 57%,
  Grade C in the sample). Its "Schema markup" row is **presence-only**: it counts
  `<script type="application/ld+json">` tags (`schemaCount`) — pass if ≥1, warn if
  0, **never fail**, weight 5. Pass earns full weight 5; warn earns 0.45 × 5 = 2.25.
- The Sunrise Bakery sample (60/100, Grade C) passes with exactly 1 block:
  `{"@type":"Bakery","name":"Sunrise Bakery","address":{"addressLocality":"Austin"}}`.
  Pass detail: "Schema (hidden code labelling your business details) found: 1 block.
  This can earn star ratings and extra detail in results." Warn detail: "Schema is
  hidden code that labels your business details for Google. Local businesses
  especially benefit: it can add hours, ratings and prices to your listing." Warn
  fix: "Add LocalBusiness schema via your SEO plugin or a schema generator."
- `parseHtml()` already walks the parsed JSON-LD to collect `schemaTypes`,
  `schemaName` and city (used for topic/name/local detection) — but the row's status
  does not use those values. The Builder can reuse that walk.
- **The gap:** counting is independent of JSON parsing (each script's parse is
  wrapped in try/catch), so a malformed, broken JSON-LD block still counts toward a
  pass. A site whose only JSON-LD block is broken is told "already good".
- Live fetch (`readPage`): direct fetch first (8s timeout, must look like HTML),
  then Microlink fallback (`api.microlink.io … data.html.selector=html`, 25s). Both
  branches feed the same `parseHtml()`, so a JSON-LD check runs identically on
  either branch — **but whether Microlink preserves `<script>` tags in practice was
  not live-tested** (inspection caveat). If Microlink strips scripts, a live audit
  would report a false "missing". See open question 1.

## Findings (all checked 2026-12-16)

1. **A browser tool can honestly check JSON-LD in three layers — and must stop
   there.** What the fetched HTML gives us: (a) presence — any
   `<script type="application/ld+json">` block; (b) parse validity — `JSON.parse`
   per block, including `@graph` arrays and arrays of objects (multiple blocks are
   normal); (c) the `@type` of each parsed block and, for the common types, whether
   the properties Google requires for a rich result are present. What it must NOT
   claim: Google rich-result eligibility. Google decides whether a rich result
   appears, and "using structured data enables a feature to be present, it does not
   guarantee that it will be present" (Google Search Central, general structured
   data guidelines, quoted in ourseo.tools, updated 47 days ago; visively.com,
   updated 27 days ago). A pass in our row means "Google can read it", never "Google
   will show stars". The Rich Results Test (search.google.com/test/rich-results) is
   the only tool that answers eligibility, and it needs Google's own fetcher — our
   row must point the owner there, not imitate it.
2. **For a brand-new small business, the type that matters is LocalBusiness — and
   Google asks for almost nothing.** LocalBusiness requires exactly two properties:
   `name` and `address` (Google Search Central, Local business structured data, read
   3 Nov 2026 via datalatte.pro, updated 2 days ago; buildrok.com, published 15 Dec
   2026; freeframe.dev, updated 4 days ago). Recommended: `telephone`, `url`,
   `openingHoursSpecification`, `geo` (5+ decimal places), `priceRange`,
   `menu`/`servesCuisine` for food businesses. Use the most specific subtype
   (Bakery, Plumber, Dentist, Restaurant, DaySpa — schema.org lists 30 direct
   LocalBusiness subtypes). Organization has no required properties. Product needs
   `name` plus one of `review`, `aggregateRating` or `offers` for a product snippet.
   BreadcrumbList needs at least two ListItems with `position`, `name` and `item`
   (tidypane.dev, updated 17 days ago). For our customer — a site just created, zero
   traffic — the honest pitch is: this block tells Google who you are, where you are
   and when you are open, so it can show your business properly when someone searches
   your name. It is not a ranking lever and it does not bring traffic by itself.
3. **Invalid JSON-LD fails in a small, recognisable set of ways — all detectable
   from the fetched HTML.** Layer 1, syntax (the whole block becomes invisible to
   Google; Search Console lists it under "Unparsable structured data"): trailing
   commas after the last property (the classic template-loop bug), unescaped quotes
   and line breaks, comments (`// …` — JSON has no comments), smart quotes pasted
   from a word processor, empty template values, and a `</script>` inside a string
   cutting the block in half (ferret.marshmallow.dev, updated 57 days ago;
   patrickstox.com, updated 151 days ago; tidypane.dev; launchscaler.com, updated
   79 days ago). Layer 2, schema (parses but fails a rule): wrong or missing
   `@context`, misspelled type or property (JSON-LD is case-sensitive), missing
   required property (Product without `offers`/`review`/`aggregateRating`), wrong
   value type (a price written as `"$9.99"` instead of `9.99`), wrong nesting
   (`aggregateRating` next to Product instead of inside it). Layer 3, policy:
   markup must match what visitors see — "don't mark up content that is not visible
   to readers of the page" (Google general guidelines, via Hour 16 research and
   tidypane.dev); ratings that appear only in the JSON-LD, a price that differs from
   the page, an FAQ the page doesn't show. A mismatch can bring a structured-data
   manual action: the page loses rich-result eligibility (Google states it does not
   affect ranking in web search).
4. **The rich-result payoff has shrunk — our copy must not sell what Google
   retired.** FAQ rich results stopped appearing on 7 May 2026 and their
   documentation was removed in June 2026; HowTo results ended in 2023
   (klepha.com, updated 20 Nov 2026; smarterseo.com, updated 7 days ago;
   datalatte.pro). Google's search gallery (Dec 2026) lists 25 features, including
   Local business, Organization, Product, Review snippet, Breadcrumb, Article, Event
   and Video (marketeer.pro, updated 5 days ago). Two traps for our row: (a) a site
   whose only JSON-LD is FAQPage is valid markup that earns nothing in Google any
   more — the row must not praise it; (b) no self-serving stars — a LocalBusiness or
   Organization page that hosts reviews about itself is not eligible for star review
   snippets (klepha.com). The existing pass copy ("This can earn star ratings and
   extra detail in results") is a soft "can", but the new valid-state copy should say
   the honest version: valid markup makes the page *eligible*; Google decides whether
   to show anything.
5. **The sample stays safe, and the score does not move.** The sample's one block
   parses, has `@type: Bakery`, a `name` and an `address` — so under the new rule it
   still passes with weight 5, and Sunrise Bakery stays 60/100, Grade C. The warn
   branch already exists (missing = warn, 2.25 points); the new "invalid" state uses
   the same warn status, so no scoring change and no new fail branch. A warn on a
   live audit becomes a fix issue (priority 58, about 20 minutes, per the
   inspection's code-derived note) — which is right: a broken block is a real fix,
   and the fix card is where the owner learns the block is broken rather than
   missing. Microlink quota note: this check reads the page HTML the audit already
   fetched — it costs zero extra Microlink calls, unlike the Hour 21 robots.txt
   fetch. It does not make the 25/day cap worse.

## Competitor check (briefing re-read + fresh checks 2026-12-16)

- **SEOmator** — no change, still the deepest schema handling of the three. Free
  GEO audit: Schema Markup is 10% of its six-category weighted score
  (seomator.com/geo-audit-tool, last updated 92 days ago); "your JSON-LD is diffed
  against what is missing" and five AI platforms get readiness scores; Quick Scan
  does "citability, crawlers and schema on one page in about five seconds". Free SEO
  audit: 19 Structured Data rules (Schema.org markup, Article, Organization, FAQ,
  Product, Breadcrumb) inside 373–398 rules across 20 categories (SEOmator CLI skill,
  raw.githubusercontent.com; agenticskills.io, updated 9 days ago); five GEO checks
  include "whether your JSON-LD matches the visible text". It also generates JSON-LD
  you can paste. Free, no signup. What to steal: the JSON-LD-vs-visible-text diff is
  the deeper check — but it needs server-side rendering and a second pass, so it is
  a later hour, not this one. Our row does presence + validity + type, which is the
  honest browser-fetchable slice.
- **Seobility** — no change. Free SEO Checker lists "rich snippets including
  OpenGraph and Schema" under Meta information (seobility.net/en/seocheck, last
  updated 89 days ago; martech.zone, updated 54 days ago) and evaluates "over 200
  SEO-relevant factors"; free Basic is 5 checks a day (quartzspire.com, updated 10
  days ago). But the free tier's schema handling is surface-level: a June 2026
  comparison (seocheckpilot.com, updated 192 days ago) finds Seobility has "no
  structured data validation beyond surface detection" in the free check — presence,
  not validity. Our gap to beat: Seobility's free user is told schema exists, not
  whether Google can read it. Our invalid state is the piece they don't give free.
- **Sitechecker** — no change. A free Schema Markup Checker tool exists (enter a URL,
  it reports the structured data types and validation errors with fixes —
  nadiamohamed.me, updated 30 days ago) and the free Chrome extension "detects and
  validates structured data (Schema.org)… see which schema markup and types are
  used" (sitechecker.pro; Chrome Web Store, extension v4.4.1 updated 20 Mar 2026).
  But the full-site audit is paid only — no free plan, Basic $89–$99/month
  (marketraa.com, updated 3 Jul 2026; earlier hours: $99/month) — and Sitechecker
  does not generate schema. The gap this hour fills: none of the three gives a
  brand-new owner, inside a free one-link audit, a plain-English line that names
  their business type and says whether the block Google reads is actually readable.
  SEOmator comes closest but buries it in a 172-check report; ours is one row, in
  words a new owner understands. Inspiration only, nothing copied.

## Verdict on the fallback

The JSON-LD extension **is** honestly checkable from a browser fetch — presence,
parse validity, `@type` and required-property presence for the common types are all
readable from the HTML the audit already fetches, and the three states map cleanly
onto the existing pass/warn row. **No fallback needed.** SEOmator's score-cap idea
(cap a blocked page's score instead of only flagging a row) stays a Hours 23–24
candidate, not this hour — it is a scoring-policy change, not a check, and it needs
its own decision.

## ONE concrete change (for Builder)

Extend Area 4's existing "Schema markup" row **in place** — same row, same weight
5, same placement under "Links and trust", same 53/14/18/15 weights, same score
maths, same sample audit. No new row, no new area, no new strip.

1. **Detection — reuse the existing `parseHtml()` walk.** For each
   `<script type="application/ld+json">` block already counted: try `JSON.parse`.
   Collect the `@type`(s) of every block that parses — including `@graph` arrays and
   arrays of objects, and nested types. For LocalBusiness types also note whether
   `name` and `address` are present. Do NOT fetch anything new and do NOT add a
   Microlink call: this check reads the HTML the audit already fetched.
2. **Three states (pass / warn / warn — never fail):**
   - **Valid — pass** (status `pass`, full weight 5): at least one block parses AND
     has a usable `@type` (a non-empty string, not `Thing`). Detail names the type in
     plain English (see mapping below). Copy: "Found your business details, labelled
     for Google ([plain type, e.g. Bakery]). Google can read who you are, where you
     are and when you're open. Google decides whether to show the extra detail —
     this only makes you eligible." The sample block (`Bakery`, name, address) must
     still pass, so Sunrise Bakery stays 60/100.
   - **Invalid — warn** (status `warn`, 2.25 points, becomes a fix card): block(s)
     present but NONE parses, OR a parsed block has no usable `@type`. Detail names
     the problem in plain words: "Your page has business-details code, but Google
     can't read it — it's broken. [specific reason when known, e.g. 'the code has a
     comma in the wrong place' for a trailing comma / 'the code isn't finished' for
     a truncated block / 'the code has no business type in it' for a missing
     @type]." Fix: "Ask whoever built your site to fix the broken block — or remove
     it and add fresh LocalBusiness code with a schema generator — then check it
     free in Google's Rich Results Test." Do NOT invent a specific syntax error the
     parser cannot name; if the reason is unknown, say only "it's broken" and give
     the same fix.
   - **Missing — warn** (status `warn`, as today): no `application/ld+json` block
     at all. Copy unchanged: "Schema is hidden code that labels your business
     details for Google. Local businesses especially benefit: it can add hours,
     ratings and prices to your listing." Fix unchanged: "Add LocalBusiness schema
     via your SEO plugin or a schema generator."
3. **Plain-English type mapping** (use the most specific type found; if several
   blocks, name the business one first): LocalBusiness subtypes → the subtype in
   plain words, e.g. `Bakery` → "Bakery", `Plumber` → "Plumber", `Restaurant` →
   "Restaurant", `Dentist` → "Dentist"; `Organization` → "your business";
   `Product` → "your product"; `Article`/`BlogPosting`/`NewsArticle` → "your
   article"; `BreadcrumbList` → "your page trail"; `Event` → "your event";
   `WebSite` alone → "your website" (valid, but note it says nothing about the
   business — the detail should add "It says what your site is, not what your
   business is — add your business details too."). **FAQPage only:** still valid
   markup, but the detail must add "Google stopped showing FAQ extras in May 2026,
   so this block no longer earns a special result — add your business details
   instead." Never promise star ratings, prices in results, or any rich result —
   the row says "eligible", never "will show".
4. **Required-property check, light touch only:** for a LocalBusiness type, if
   `name` or `address` is missing, the block still passes (it parses and has a
   type) but the detail adds: "It's missing [your business name / your address] —
   add it so Google can show your business properly." Do NOT fail it and do NOT
   add a second row. For Product, if `name` is present but none of `offers`,
   `review`, `aggregateRating` is present, add the same style of note. Keep this to
   LocalBusiness and Product only — no per-type required-property table.
5. **What stays untouched:** score, 53/14/18/15 weights, weight 5, row placement
   ("Links and trust"), sample audit (Sunrise Bakery 60/100, 1 block, still a
   pass), all other rows, all seven strips, the $49 card, the 2 free fixes. One-link
   rule holds — no new input, no keyword/description/location/signup field.
6. **Checker live-test targets after the build** (same pattern as Hour 21 — live
   verification needs the re-shared link; code verification first): a page known to
   carry valid JSON-LD (e.g. seomator.com — its own audit reports valid schema;
   confirm via the tool's Microlink path) — expect pass naming the type; a page
   with no JSON-LD (e.g. a plain new small-business site from the Hour 20 list) —
   expect the missing warn; a page with a deliberately broken block — no stable
   public site serves one, so cover it with a unit test (canned page with a trailing
   comma in the JSON-LD) exactly as Hour 21 did for the Cloudflare challenge page.
   **Microlink check (required):** run one live audit against a JSON-LD page with
   the direct fetch forced to fail, to confirm Microlink returns the `<script>`
   tags. If it strips them, the row must read "not checked" on the Microlink path,
   never a false "missing" warn — Builder to add that guard only if the test proves
   it is needed.

## Open questions for Coordinator

1. **Microlink script preservation — Checker must live-test.** If Microlink strips
   `<script type="application/ld+json">` tags, a live audit would wrongly warn
   "missing" on a site that has valid JSON-LD. Recommended: Checker runs the
   forced-Microlink test in (6) above; if scripts are stripped, Builder adds a
   "not checked" state on the Microlink path (Hour 17 precedent: a failed fetch
   must never render as a pass — here, an unknowable fetch must never render as a
   warn either).
2. **Pass copy softening.** The current pass copy says "This can earn star ratings
   and extra detail in results." The new valid copy says "eligible" instead. Should
   the Builder replace the old pass copy outright with the new one, or keep the old
   sentence and append the eligibility line? Recommended: replace — one sentence,
   honest, no "can earn" phrasing that a new owner reads as a promise.
3. **FAQPage-only sites.** Recommended handling is in the spec (valid, but add the
   May 2026 note). If the Coordinator prefers, FAQPage-only could instead stay a
   plain pass with no note — but the note costs one sentence and stops an owner
   paying for a block that earns nothing.
4. **SEOmator score-cap idea** — still a Hours 23–24 candidate, not this hour.
   Recommended: log it, don't build — this hour's change is a check, not a scoring
   policy.
