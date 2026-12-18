# SEO Quick Check — Technical Accuracy Verification
**Date:** 2026-12-15
**Specialist:** Technical Accuracy
**Source audited:** `~/workspace/ts-spaces/seo-quick-check/index.html` (current one-link build, sample: Sunrise Bakery)
**Method:** read the full audit logic (`parseHtml`, `analyze`, sample HTML, fetch code, plan/report text) and checked every limit against web sources dated Dec 2026. Sample score re-computed by hand.

## Verdict
Most checks are technically sound and the tool is unusually honest about its limits (honesty strip, "can't see rankings/backlinks/indexation/speed", FAQ "Will fixing these make me #1?" answered "No"). **7 errors must be corrected** (items E1–E7 below) and **4 gaps** (G1–G4) where the brief promises a check the tool does not run.

## Verified list — each check, correct limit, why it matters

| # | Check | Correct limit (verified) | Why it matters for Google (plain English) |
|---|-------|--------------------------|-------------------------------------------|
| 1 | Title tag | **50–60 characters, topic near the front, unique per page.** Google publishes NO character limit — it truncates by pixel width (~600px desktop); 50–60 is practical guidance, not a rule. Sources: Google title-links docs via acuityscan.com (2026-11-12); ardozdigital.com, re-checked against Google docs 2026-12-09. | The title is the blue headline in search results — the first thing people read before deciding to click. |
| 2 | Meta description | **120–160 characters, plain summary, no stuffing.** Google: no limit; desktop shows ~155–160 chars, mobile ~120; Google often writes its own snippet instead. It is NOT a ranking signal — it affects clicks, not position. Sources: same as #1. | It is your free advert under the headline; a clear one earns the click, a vague one gets ignored or replaced. |
| 3 | H1 | **Exactly one H1 per page** describing that page's topic; H2/H3 in order for sections, never skipped levels. Nuance: Google tolerates multiple H1s (no penalty, per John Mueller) — so "warn", not "fail", is the right severity. Sources: deepfrontend.net, modernwebdevguide.com, llmbestpractices.com (2026). | Headings are the page's table of contents — they tell Google and readers what each part is about at a glance. |
| 4 | HTTPS | Page served over `https://`. | Browsers warn visitors away from "Not secure" pages, and Google prefers secure pages. |
| 5 | Mobile / viewport | `viewport` meta tag present; page must actually work on phones. Google indexes the **mobile version first** (mobile-first indexing). | Most searches happen on phones — if the page is tiny or broken there, Google judges it on that version. |
| 6 | Page speed / Core Web Vitals | **Good = LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1**, all at the **75th percentile of real visits**, mobile and desktop separately. INP replaced FID on 12 Mar 2024. Sources: web.dev thresholds via rgdev.studio, seoryon.com, crawlkind.com (checked Nov–Dec 2026). | Slow or jumpy pages make visitors leave, and Google uses these real-visitor numbers as a ranking signal. |
| 7 | Indexing — noindex | No `noindex` in meta robots or X-Robots-Tag header on pages meant to be found. A stray `noindex` removes the page from results. | A page that tells Google "do not list me" is invisible, however good it is. |
| 8 | Indexing — robots.txt | File at site root must not block the page (`Disallow: /` blocks everything). **robots.txt controls crawling, not indexing** — a blocked page can still appear in results if linked elsewhere; use `noindex` to keep a page out. Sources: codingmarble.com (2026-11-25), llmbestpractices.com. | If Google can't fetch the page, it can't rank it — and a staging rule left live can hide a whole site. |
| 9 | Indexing — sitemap | `sitemap.xml` listing only canonical, indexable pages that return 200; referenced in robots.txt and submitted in Search Console. | It is the map that tells Google which pages exist and should be found. |
| 10 | Canonical | One self-referencing canonical per indexable page (`<link rel="canonical">` pointing at its own URL). | Stops duplicate versions (http/https, ?utm=, trailing slash) splitting the page's ranking power. |
| 11 | Images — alt text | Every meaningful image has short, honest alt text; decorative images get empty alt (`alt=""`). | Google can't see pictures, so alt text is how it understands them — and it is how screen readers describe them. |
| 12 | Images — file size | No Google limit in KB; oversized images slow the page and hurt LCP (#6). Compress and serve sensibly sized images. | Big images are the most common reason a page loads slowly on phones. |
| 13 | Internal links | Link to related pages with descriptive words (not "click here"). No official Google minimum — "3+" is a rule of thumb, not a rule. | Links help Google discover pages and pass authority around the site, and help visitors keep exploring. |
| 14 | Structured data / JSON-LD | Valid Schema.org JSON-LD where relevant (e.g. LocalBusiness for a local firm). **Presence does not guarantee rich results** — Google decides whether to show stars/hours/prices. | It gives Google the facts (hours, ratings, prices) in a form it can show directly in results. |
| 15 | Open Graph | `og:title` (and image) present so shared links show properly. Not a Google ranking factor — a clicks factor. | A shared link with a random title or no image gets far fewer clicks from social media. |
| 16 | URL slug | Short, hyphen-separated, mentions the topic; underscores are NOT treated as word separators by Google. | A clear address tells Google and people what the page is before they open it. |
| 17 | Content depth / topic | Page must actually cover its topic in words people search. **Word count itself is NOT a Google ranking factor** — depth matters because it answers more questions, not because of a number. | Google can only rank a page for a topic the page actually talks about. |
| 18 | Local | City, phone and hours on the page, matching the Google Business Profile. | Local customers search with a place name — if the page never says the city, competitors who do will match instead. |

## Sample audit verified by hand
Sunrise Bakery sample: title 62 chars (correctly flagged too long), meta 98 chars (correctly flagged short + generic), 1 H1, no canonical, no og:title, schema present, 2 images both missing alt, 2 internal links, ~124 words, city "Austin" never mentioned on the page.
Weights sum 157, earned 93.45 → **59.5% → 60/100, Grade C (band 55–69). The stated "60/100, Grade C" is correct.**

## Errors found in the current tool — must be corrected

- **E1 — Title pass band is too lenient.** Code passes any title of 30–60 chars as "length is right", and the "No page title" fix tells users to "Write a 30–60 character title". The verified standard is 50–60. A 30–49-char title currently passes while being below the standard. **Fix:** pass band 50–60; 30–49 = warn ("a bit short"); fix text 50–60.
- **E2 — Issue cap hides problems; "other 5" claim is false.** `issues` is sliced to the top 7 (2 free + 5 locked), but the sample page has **13** non-pass checks — 6 issues never appear anywhere, even in the paid full report. Yet the page says "the full report unlocks the other 5". **Fix:** remove the 7-issue cap, or change all copy to "the top 7 issues" (free 2 + locked 5 of the top 7).
- **E3 — Invented word-count rule.** "Thin content: Under 300 words rarely ranks for anything competitive" and the 600-word pass threshold. Google has said word count is not a ranking factor; 300/600 are the tool's own numbers presented as fact. **Fix:** soften to "Short pages usually answer fewer customer questions" and label the thresholds as the tool's own guide, not a Google rule.
- **E4 — "The first 100 words carry extra weight" is not a documented Google rule.** Keyword prominence is a heuristic, not a stated factor. **Fix:** soften to "putting the topic early helps readers (and Google) see the page matches the search".
- **E5 — "The title is … the strongest on-page signal you control."** Unverified superlative. **Fix:** "one of the most important on-page signals you control".
- **E6 — Invented claim: "This is the most common result we see"** (shown for scores 40–59). There is no data behind this. **Fix:** delete the sentence.
- **E7 — Grade band vs verdict mismatch.** Grade A needs ≥85, but the verdict sentence and green pill switch to "strong" at ≥80. A score of 82 gets Grade B **and** the "Google can find you easily" verdict with a green pill. **Fix:** align — use ≥85 for the strong verdict/green pill, or ≥80 for grade A.

## Over-promising / misleading wording — must be corrected

- **O1 — "Check it the way Google reads it" (hero) and "fetches it — the same way Google's crawler visits it" (FAQ).** False. The tool does a single plain fetch (direct, else api.microlink.io) and parses raw HTML with DOMParser. Googlebot renders JavaScript in a second pass and judges the mobile rendered page. A JS-heavy site can come back nearly empty and get false "thin content" / "no title" fails. **Fix:** "We read the public page's code and check what it shows."
- **O2 — "Nothing is stored here."** The link is sent to a third-party reader (api.microlink.io); the tool cannot promise that service stores nothing. **Fix:** "We don't store your link or results here. The page-reading service we use to fetch your page may log the request — see its privacy policy."
- **O3 — "Your audit shows your page exactly like this" (Google preview).** Google frequently rewrites titles and descriptions, so the preview is what the page *asks* Google to show, not what Google will show. Same caveat applies to "your new title should show as the blue headline" in the fix-check text. **Fix:** "This is what your page asks Google to show — Google sometimes rewrites titles and descriptions."

## Gaps — checks the brief lists that the tool does not run

- **G1 — robots.txt is never checked.** Only the meta `noindex` is read. The tool could fetch `/robots.txt` through the same reader and warn on a blanket `Disallow: /` or a blocked page. Either add it or stop implying indexing coverage.
- **G2 — sitemap.xml is never checked.** No fetch of `/sitemap.xml`, no check it exists or lists the page.
- **G3 — Image file size is never checked.** Only alt text is checked. (Add a note, or check image `src` sizes where fetchable.)
- **G4 — No real speed / Core Web Vitals measurement.** The tool honestly discloses this ("can't see your page speed", points to PageSpeed Insights) — good — but the brief lists speed as a check, so the gap should be explicit on the page, not only in the honesty strip. No fake speed numbers appear anywhere: verified clean.
- **Also shallow (limitations to disclose, not errors):** viewport presence ≠ actually mobile-friendly; canonical presence ≠ correct/self-referencing canonical; noindex check reads only the meta tag, not the X-Robots-Tag header; HTTPS check is URL scheme only (no certificate/mixed-content check); "3+ internal links" is the tool's own threshold, not a Google rule; topic is auto-detected from the URL slug first, so a misleading slug makes every keyword check misfire (the tool does show "We read your page as being about: X", which mitigates this).

## What is honest and should stay
- Honesty strip ("We can only see this one page… not a ranking prediction"), the "What this audit can't see" section, FAQ "Will fixing these make me #1?" answered "No", and the footer disclaimer — all correct and correctly worded.
- "3–6 months to show the benefit" is an industry heuristic, not a Google promise; the tool already says "typically", which is acceptable — keep the "typically".
- No fake Google data, no invented rankings/traffic/backlink numbers, no fake speed scores anywhere in the tool. Verified clean.
- Multiple H1s are correctly a "warn", not a "fail" (matches Google's tolerance).

## Note on the brief
The task brief says "top 3 fixes first"; the tool shows top **2** free fixes (2 free + 5 locked = 7). Not a technical error, but flag to the coordinator: confirm whether 2 or 3 free fixes is intended.

## Sources (all checked 2026-12-15)
- Title/meta lengths: Google title-links & snippet docs via acuityscan.com/blog/title-tag-meta-description-h1-lengths-google-shows (2026-11-12); ardozdigital.com/blog/title-tag-meta-description-length/ (Google docs re-checked 2026-12-09); seobysubham.com/meta-title-description-checker.
- Core Web Vitals: web.dev thresholds via rgdev.studio/resources/blog/core-web-vitals-2026/; seoryon.com/academy/core-web-vitals-inp; crawlkind.com/blog/core-web-vitals-explained/ (web.dev, last updated Oct 2024 / May 2025, checked Nov–Dec 2026).
- Headings/robots/sitemap/canonical: deepfrontend.net/topic/html.seo-basics; modernwebdevguide.com/docs/foundations/seo; llmbestpractices.com/seo/technical; codingmarble.com/guides/technical-seo-checklist-new-website (2026-11-25); webpeak.org/blog/on-page-seo-checklist-newly-built-websites.
