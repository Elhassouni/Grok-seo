# GitHub Repos — Top Solutions for SEO Quick Check

**Researcher:** GitHub Repos Researcher. **Date:** 2026-12-17 ~11:48 Africa/Casablanca. **Live version at research time:** v73 (public link serves v73).
**Builds on:** `github-trends-agents-seo-2026-12-17.md` (refreshed 02:45 — Lighthouse, OpenSEO, Unlighthouse, SEOnaut, IMVASA, Shipwork, loophalt/seo-agent-tools, the Claude skills wave, Ryze real-data MCP). This file does NOT re-cover those except where they are the fast path for a server item. Everything new here was checked today.
**Rules:** inspiration only — never copy a repo's code, text, brand or claims; never present a repo's numbers as our own. Licences are recorded exactly as found; MIT/Apache-2.0/BSD are usable with attribution, GPL/AGPL are inspiration-only (their code cannot go in our page), anything unconfirmed is inspiration-only until checked. Star counts are dated snapshots, not quality scores — a 1-star repo created 15 days ago can be exactly on-spec. Our rules stand: one-link-only audit, no invented data, no fake reviews, warm human look, $49 as one quiet card.

## How to read a row

- **Stars + activity** — as found on 2026-12-17, with the source (direct repo open, or a dated roundup).
- **Static-friendly** — runs in a browser / single static page, no server. **Server-needed** — needs a host, a database, an API key, or a scheduler.
- **INSPIRATION TO TAKE** — the pattern, UX shape or data shape we can learn from (always allowed).
- **CODE WE COULD REUSE** — only when the licence allows AND it fits a static page. MIT/Apache-2.0 with attribution; never GPL/AGPL code in our page.

---

## §1 — JSON-LD / schema generators + validators (queue #2)

### bilalnaseer/seo-schema-markup — the static-page blueprint

- **Link:** https://github.com/bilalnaseer/seo-schema-markup
- **Stars + activity:** 2 stars, 178 commits, created 2026-06-20. Verified by direct repo open 2026-12-17 11:48.
- **License:** MIT.
- **What it offers:** 9 free tools — a schema validator plus generators for FAQ, Product, Article, Local Business, Organization, Breadcrumb, Event, Review. Live JSON-LD output with copy, copy-as-`<script>` and download; inline validation with required fields red, recommended amber, in plain English. Vanilla JS, multi-page static HTML, no build step, zero external runtime dependencies, hosted on Cloudflare Pages.
- **Static-friendly:** yes — the whole thing is static pages.
- **Maps to:** queue #2 (JSON-LD generator).
- **INSPIRATION TO TAKE:** one shared rule set (`assets/js/schema-rules.js`) powers both the generators and the validator — required vs recommended in plain English, red vs amber. And the honesty rule in its README: aggregateRating is never hardcoded; ratings only appear when real votes exist.
- **CODE WE COULD REUSE:** the `schema-rules.js` shape (one source of truth for required/recommended props) is MIT — reusable with attribution. Our generator's facts still come only from the audited page.

### denverseo.io — jsonld-lint (tiny, browser-ready)

- **Link:** https://denverseo.io/open-source/ (modules: `robots-ai-check`, `jsonld-lint`)
- **Stars + activity:** stars not listed on the page; small project — judge by the code, not the count. Checked 2026-12-17.
- **License:** MIT, 0 dependencies, runs in browsers or Node.js.
- **What it offers:** `jsonld-lint` checks JSON-LD for syntax errors and missing properties. (Its sibling `robots-ai-check` is in §3.)
- **Static-friendly:** yes — a dependency-free JS module.
- **Maps to:** queue #2 (validate what our generator outputs).
- **INSPIRATION TO TAKE:** a linter small enough to live inside our page — the generator should check its own output before showing it.
- **CODE WE COULD REUSE:** MIT, 0 deps — the lint function is a candidate to vendor with attribution, if the builder confirms it fits the single-file page.

### adobe/structured-data-validator — the heavyweight validator

- **Link:** https://github.com/adobe/structured-data-validator
- **Stars + activity:** created 2025-05-08; stars not verified in this pass.
- **License:** Apache-2.0.
- **What it offers:** JS library validating structured data against schema.org and Google Rich Results; works with `@marbec/web-auto-extractor` (JSON-LD, Microdata, RDFa). Needs the schema.org vocabulary JSON fetched in.
- **Static-friendly:** library, yes — but heavier than we need (full vocabulary fetch).
- **Maps to:** queue #2 (validation reference).
- **INSPIRATION TO TAKE:** validators return structured diagnostics, not a yes/no — every issue explained at once. That is the UX our generator's "missing fact" line should copy.
- **CODE WE COULD REUSE:** Apache-2.0 allows it, but it is overkill for one LocalBusiness block — prefer the denverseo lint or the seo-schema-markup rules shape.

### @avensio/jsonld-schema — typed toolkit (npm)

- **Link:** https://socket.dev/npm/package/@avensio/jsonld-schema (repo: avensio/jsonld-schema)
- **Stars + activity:** not verified in this pass.
- **License:** MIT (package); schema data itself CC BY-SA 3.0.
- **What it offers:** generated typed classes for every schema.org type, validators returning structured `Diagnostic[]` objects, tree-shakeable ESM + TypeScript.
- **Static-friendly:** library, yes — but a build step and a large generated bundle.
- **Maps to:** queue #2 (reference only).
- **INSPIRATION TO TAKE:** diagnostics-first validation (see adobe above).
- **CODE WE COULD REUSE:** no — too heavy for a single static file; the pattern is the takeaway.

### ksanyok/schema-validator — validator as CLI + Action

- **Link:** https://github.com/ksanyok/schema-validator (via promopilot.link)
- **Stars + activity:** not verified in this pass.
- **License:** MIT.
- **What it offers:** Node CLI, library and GitHub Action validating JSON-LD, Microdata and RDFa from a URL or pasted code, in three layers; honest limit stated on the tin (JS-added markup not seen).
- **Static-friendly:** the library could run in a browser; the CLI/Action are server-side.
- **Maps to:** queue #2 (reference).
- **INSPIRATION TO TAKE:** state the honest limit next to the result ("only Google's Rich Results Test can confirm a rich result") — the same honesty our audit already practices.
- **CODE WE COULD REUSE:** MIT allows it; not needed — the denverseo lint is smaller.

### @ranklabs/schema — typed JSON-LD mappers (npm)

- **Link:** https://ranklabs.ai/blog/introducing-ranklabs-schema (npm: `@ranklabs/schema`)
- **Stars + activity:** announced 2026-02-11; stars not verified in this pass.
- **License:** not confirmed in this pass — treat as inspiration-only until checked.
- **What it offers:** typed inputs, pure mapper functions, graph-first `@graph` composition (one script tag, no duplication), `prepareJsonLd` strips empty fields and warns on bad structure.
- **Static-friendly:** library, yes.
- **Maps to:** queue #2 (reference).
- **INSPIRATION TO TAKE:** one `@graph`, one script tag, empty fields stripped before output — our generator should never emit an empty property.
- **CODE WE COULD REUSE:** no until the licence is confirmed.

---

## §2 — llms.txt generators + validators (queue #4)

### 4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz — 20 zero-dependency tools in one repo

- **Link:** https://github.com/4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz
- **Stars + activity:** stars/activity not verified in this pass (README last crawled 53 days ago).
- **License:** MIT. Every tool is one file, zero dependencies, Node 18+.
- **What it offers:** 20 terminal tools, including `llms-txt-generator` (crawls a site, builds `llms.txt` + `llms-full.txt`), `llms-txt-validator` (checks structure, absolute URLs, required sections), AI crawler access checks, answer-engine scoring, schema generation/validation, broken-link and keyword-intent tools. Plus `SEO-Powerhouse/`, a curated library of established open-source SEO software (including gego).
- **Static-friendly:** the tools are Node CLI, not browser code — but each is a single file, so the *logic* ports to a browser easily.
- **Maps to:** queue #4 (generator + validator checklists).
- **INSPIRATION TO TAKE:** the validator's checklist is exactly our "quality verdict": one H1, blockquote summary, `- [Title](url)` links, absolute URLs, required sections present. And the shape — one small file per job.
- **CODE WE COULD REUSE:** MIT — the validator's check list can be ported (not pasted) into our verdict logic with attribution.

### AnswerDotAI/llms-txt — the spec itself

- **Link:** https://github.com/AnswerDotAI/llms-txt
- **Stars + activity:** 2,699 stars, last activity 2026-09-24 (ranking 2026-11-22).
- **License:** Apache-2.0.
- **What it offers:** the authoritative llms.txt specification and reference.
- **Static-friendly:** a spec, not code.
- **Maps to:** queue #4 (ground truth for the verdict).
- **INSPIRATION TO TAKE:** none needed — it is the reference our verdict must match.
- **CODE WE COULD REUSE:** n/a (spec).

### rishu685/BrandRadar — GEO platform with llms.txt built in

- **Link:** https://github.com/rishu685/BrandRadar
- **Stars + activity:** 16 stars, 16 commits, created 2026-10-27. Verified by direct repo open 2026-12-17 11:48.
- **License:** MIT.
- **What it offers:** Next.js GEO/AEO platform — AI search visibility audit, zero-key demo sandbox, interactive llms.txt generator + validator (compliant `llms.txt` + `llms-full.txt`, live token-density estimator, one-click export, live validator that audits whether a domain serves a correct file), AI crawler + robots.txt auditor, schema playbook (auto-generates SoftwareApplication/Organization JSON-LD).
- **Static-friendly:** no — Next.js + Prisma + MongoDB, needs a Gemini key for live scans.
- **Maps to:** queue #4 (generator + validator UX) and §3 (robots auditor).
- **INSPIRATION TO TAKE:** the token-density estimator next to the generated file, and the "live validator" idea (audit the served file, don't just generate one). The schema playbook is the same job as our queue #2.
- **CODE WE COULD REUSE:** no — server app; take the UX shape only.

### llms-txt-io/llms-txt-validator — validator as a GitHub Action

- **Link:** https://github.com/llms-txt-io/llms-txt-validator
- **Stars + activity:** not verified in this pass.
- **License:** open source (licence not confirmed in this pass — check before reuse).
- **What it offers:** validates an llms.txt in CI with no API key (`uses: llms-txt-io/llms-txt-validator@v1`, or `npx github:llms-txt-io/llms-txt-validator`). Hosted API: 25 free generations + 2,000 validations/month.
- **Static-friendly:** the Action is CI-side; the validation rules are portable.
- **Maps to:** queue #4 (verdict rules).
- **INSPIRATION TO TAKE:** validate where the file lives (CI / the live site), not only at generation time.
- **CODE WE COULD REUSE:** not until the licence is confirmed.

### aiamatrix/llms-txt-validator — validates AND fixes

- **Link:** https://github.com/aiamatrix/llms-txt-validator
- **Stars + activity:** announced open source 2026-10-27; stars/licence not verified in this pass.
- **License:** not confirmed — inspiration-only until checked.
- **What it offers:** validator that reports three findings (exactly one H1, summary as `>` blockquote, links as `- [name](url)`) and auto-fixes the file to valid.
- **Static-friendly:** the check list ports to a browser.
- **Maps to:** queue #4 (verdict checklist).
- **INSPIRATION TO TAKE:** "validate, then offer the fixed file" — our card could show the corrected llms.txt next to the verdict, not just the verdict.
- **CODE WE COULD REUSE:** no until the licence is confirmed.

### OpenGSO — audit 0–100 that outputs llms.txt + robots.txt + sitemaps

- **Link:** https://github.com/sherwinvishesh/OpenGSO
- **Stars + activity:** 398 stars, last activity 2026-11-09 (ranking 2026-11-22).
- **License:** Apache-2.0.
- **What it offers:** evaluates a website (score 0–100) and automatically outputs `llms.txt`, `robots.txt` and XML sitemaps.
- **Static-friendly:** audit suite — needs a host (not a browser snippet).
- **Maps to:** queue #4 and the GEO-score queue item (§3 #7 in the gap map).
- **INSPIRATION TO TAKE:** one audit producing three ready files is the shelf pattern at its best — our tool already does this shape (audit → fixes → files); llms.txt is the next file.
- **CODE WE COULD REUSE:** Apache-2.0 allows it, but it is a suite, not a snippet — take the shape.

---

## §3 — robots.txt parsers, testers, AI-crawler lists (queue #5)

### robots-dot-txt/robots.txt — the #5 engine, brand new

- **Link:** https://github.com/robots-dot-txt/robots.txt/
- **Stars + activity:** 1 star, 5 commits, created 2026-12-02. Verified by direct repo open 2026-12-17 11:48. One star because it is 15 days old — judge by the spec fit, not the count.
- **License:** MIT.
- **What it offers:** validate (errors with line numbers), test any URL for any crawler (RFC 9309), parse, generate, and an AI-bot report — 170+ AI bots from AI Bots DB, refreshed weekly, each with a purpose (training / search / user-fetch / agent / data-provider / unknown). One tiny package, no dependencies; runs in Node, Deno, Bun, browsers and edge runtimes. Ready-made downloads: block-all-AI, block-training-only, block-training+data-collectors. The README's "How matching works" spells out RFC 9309 exactly (most specific group, longest rule wins, Allow wins ties, `*`/`$` wildcards, percent-encoded paths, 4xx = crawl everything, 5xx = crawl nothing). Sibling projects in the same family: `llms-dot-txt` and `user-agents.txt` (named in the README, not separately opened).
- **Static-friendly:** yes — browser-ready library.
- **Maps to:** queue #5 (the 14-crawler expansion) and the robots.txt generator shelf item.
- **INSPIRATION TO TAKE:** the purpose taxonomy is the whole design: block by *purpose*, not by bot name — "stop AI training, keep AI search" is one line. And the validation-rules table (errors vs warnings, each with line number + how to fix) is the checklist our own parser should be tested against.
- **CODE WE COULD REUSE:** MIT, no deps, browser-ready — the library itself is a candidate to vendor with attribution. But our tester already exists and passed Checker 6b; the safer take is the *data* (the 170-bot list with purposes, refreshed weekly upstream) and the *rules table as a test oracle* for our own parser. Do not paste their code over ours without a Builder + Checker pass.

### denverseo.io — robots-ai-check (18 agents, zero deps)

- **Link:** https://denverseo.io/open-source/
- **Stars + activity:** stars not listed; small project.
- **License:** MIT, 0 dependencies, browsers or Node.js.
- **What it offers:** parse a robots.txt and ask whether a given crawler may fetch a given path. RFC 9309 longest-match logic, user-agent groups, wildcards, end anchors, Allow-wins ties. Ships with a list of 18 search and AI user agents.
- **Static-friendly:** yes — a small dependency-free JS module.
- **Maps to:** queue #5 (the 14-crawler list + the matching logic).
- **INSPIRATION TO TAKE:** 18 agents is the right size for our expansion (we need 14); the module is small enough to read end-to-end before trusting it.
- **CODE WE COULD REUSE:** MIT, 0 deps — the 18-agent token list is the fastest verified source for our 14, with attribution. Cross-check each token against ai.robots.txt before shipping.

### maxheadroom/ai.robots.txt — the maintained bot table

- **Link:** https://github.com/maxheadroom/ai.robots.txt
- **Stars + activity:** v2.3 released 2026-12-06 (ranking 2026-12-13).
- **License:** MIT.
- **What it offers:** a table of AI crawlers (name, operator, respects-robots.txt, data use, visit regularity, description) plus ready blocking config files.
- **Static-friendly:** a data table, not code — copy the *facts*, not the file.
- **Maps to:** queue #5 (cross-check for the 14 tokens).
- **INSPIRATION TO TAKE:** every bot row carries its operator's own words on data use — that is the honest labelling our tester should keep (plain names + what the bot does).
- **CODE WE COULD REUSE:** the table is MIT data; use it as the second source when picking the 14 (robots-dot-txt's DB is the first).

### samber/the-great-gpt-firewall — the monthly-updated blocklist

- **Link:** https://github.com/samber/the-great-gpt-firewall/
- **Stars + activity:** updated monthly; 2026-12 update present. Stars/licence not verified in this pass.
- **License:** not confirmed — inspiration-only until checked.
- **What it offers:** a curated robots.txt blocklist for AI agents/crawlers/GPTs, with the user-agent tokens grouped by vendor (OpenAI, Anthropic, Google, Apple, Amazon, Cohere, Perplexity, Common Crawl, Meta, Ai2, Diffbot, Huawei, Petal, Firecrawl, Exa, DuckDuckGo…).
- **Static-friendly:** a text list.
- **Maps to:** queue #5 (third cross-check for tokens).
- **INSPIRATION TO TAKE:** monthly updates as a discipline — our 14 should be re-checked on the same rhythm, not frozen.
- **CODE WE COULD REUSE:** no until the licence is confirmed.

### @sdxc/robots — RFC 9309 + X-Robots-Tag in one package

- **Link:** https://sdxc.dev/pkg/robots (npm: `@sdxc/robots`)
- **Stars + activity:** not verified in this pass.
- **License:** not confirmed — inspiration-only until checked.
- **What it offers:** `parse`, `stringify`, `isAllowed` per RFC 9309 (product-token groups, longest match, `*`/`$` wildcards); `fetch` with RFC fetch outcomes; `directives` reads/writes the per-page `X-Robots-Tag` header and `robots` meta tag.
- **Static-friendly:** library, yes.
- **Maps to:** queue #5 and our Hour 35 X-Robots-Tag row (v70).
- **INSPIRATION TO TAKE:** one package covering both the file *and* the header is the right shape — our audit already checks both, in two places; the pattern says keep them in one place.
- **CODE WE COULD REUSE:** no until the licence is confirmed.

### robots-parser (npm, Sam Clarke) — the small single-file parser

- **Link:** https://www.npmjs.com/package/robots-parser (repo: github.com/samclarke/robots-parser — cited via pkgstats)
- **Stars + activity:** v3.1.2; stars not verified in this pass.
- **License:** MIT.
- **What it offers:** RFC 9309 parser, ~490 lines in one file, zero runtime dependencies, `isAllowed`/`isDisallowed`/`isExplicitlyDisallowed` (for AdsBot-style crawlers), `getSitemaps`, `getPreferredHost`, TypeScript definitions, extensive tests.
- **Static-friendly:** yes — a single file.
- **Maps to:** queue #5 (reference parser).
- **INSPIRATION TO TAKE:** `isExplicitlyDisallowed` is a neat edge our tester should know about (some crawlers ignore the `*` fallback) — a one-line honesty note, not a new feature.
- **CODE WE COULD REUSE:** MIT, single file — a candidate if our parser ever needs replacing; today it doesn't (Checker 6b passed ours).

### Older / stale — noted so nobody re-finds them

- **chrisakroyd/robots-txt-parser** (MIT, 15 stars, last updated Jun 2023) — lightweight, wildcard + caching; old, superseded by the RFC 9309 options above.
- **@flyyer/robotstxt** (pure JS, TS, ESM, browser/Node/ReactNative/Worker) — last updated ~5 years ago per socket.dev; stale, do not use.

---

## §4 — "What to write next" / client-side topic extraction (queue #3)

### spencermountain/compromise — browser NLP, 12k stars

- **Link:** https://github.com/spencermountain/compromise
- **Stars + activity:** 12,180 stars, 679 forks, 6,671 commits, last commit 2026-12-15, v14.21.0 published 2026-11-26. Verified by direct repo open 2026-12-17 11:48.
- **License:** MIT.
- **What it offers:** modest natural-language processing in the browser or Node: tokenize, part-of-speech tag (83 tags), match phrases (`doc.match('the #Adjective of times')`), pull out `.nouns()`, `.people()`, `.places()`, `.numbers()`, `.verbs()`, transform text (tense, plural, contractions). Ships in tiers: `compromise/one` (tokenizer only), `/two` (tagger), `/three` (phrase tools). A TF-IDF stats plugin exists. ~250kb minified for the full build; the tokenizer-only tier is much smaller; ~1MB of text a second for `/one`.
- **Static-friendly:** yes — loads from unpkg with one script tag, no server, no model download.
- **Maps to:** queue #3 (one article idea from the page's own words) and the drafter's word work.
- **INSPIRATION TO TAKE:** nouns + places out of the page's own text is exactly how a question-title is shaped ("Where to buy fresh sourdough in [city]?") — nouns for the thing, places for the city. And the README's honesty is the model: "it makes limited and sensible decisions… it's not as smart as you'd think."
- **CODE WE COULD REUSE:** MIT — but watch the weight. Use `compromise/one` (tokenizer only) if anything, not the full 250kb build; or take the *shape* (tokenize → stop-word filter → top nouns) and keep our hand-rolled counter. The builder decides; the Checker weighs the page weight.

### ibtiprogramming/IbtiCleanText — TF-IDF ranking in the browser

- **Link:** https://github.com/ibtiprogramming/IbtiCleanText/
- **Stars + activity:** created 2026-10-31; stars not verified in this pass.
- **License:** MIT.
- **What it offers:** paste text, get words ranked by importance — tokenization, stop-word filtering (with protected negations), light stemming, part-of-speech heuristics, document-term matrices (raw counts, binary, TF-IDF). No build step, no install — open `index.html`, paste text, run. Runs entirely in the browser, no server endpoint.
- **Static-friendly:** yes — a static page.
- **Maps to:** queue #3 (rank the page's own words to shape the idea).
- **INSPIRATION TO TAKE:** the pipeline order is the lesson: tokenize → stop-word filter → TF-IDF rank → show the top terms with their counts. And its own honesty label: "TF-IDF values are educational text-analysis features, not semantic understanding."
- **CODE WE COULD REUSE:** MIT — the TF-IDF ranking shape ports directly; our page already has the text, so the "paste text" step drops out.

### mkelzubeir/job-radar — TF-IDF ranker, local, in-browser

- **Link:** https://github.com/mkelzubeir/job-radar
- **Stars + activity:** not verified in this pass.
- **License:** not confirmed — inspiration-only until checked.
- **What it offers:** a static site (React + Vite) with a local TF-IDF-style ranker scoring items against an extracted profile, optional `transformers.js` MiniLM embeddings loaded locally; no backend; data never leaves the browser unless the user enables a Claude feature.
- **Static-friendly:** yes.
- **Maps to:** queue #3 (ranking shape) and the "no backend" proof.
- **INSPIRATION TO TAKE:** retrieve-then-rerank — cheap local ranking first, expensive methods only on the strongest candidates. Our one idea needs only the cheap half.
- **CODE WE COULD REUSE:** no until the licence is confirmed.

### Pattern references (not repos to reuse)

- **Zero-backend hybrid search (yuxu.ge)** and **StudyLog Atlas (invokfung.github.io/atlas)** — BM25 keyword search running entirely in the browser (inverted index + metadata, <100ms; semantic layers load later, never required). The pattern: the cheap keyword layer works instantly, the smart layer is progressive enhancement. Our #3 needs only the cheap layer.
- **Note:** nothing here invents topics. Every idea must come from words the page itself contains — that is the queue spec and the honesty rule.

---

## §5 — Share via Web Share API + clipboard fallback (queue #1)

No repo is needed here — the pattern is 13 lines and already fully specified in `hour-40-build-test-research.md`. These sources confirm the exact ladder the Hour 42 build must use:

### The ladder (three rungs, in order)

1. `navigator.share({title, text, url})` — native share sheet, **only inside a user gesture**, `AbortError` means the user cancelled (not a failure). Gate with `navigator.canShare?.(data)` — it returns `false` for data the browser recognises but can't share.
2. `navigator.clipboard.writeText(text)` — the workhorse fallback; covers Firefox desktop (no Web Share API at all) and every evergreen browser; needs a secure context + focus + gesture.
3. Hidden-textarea + `document.execCommand('copy')` — last resort; the only path that reaches non-secure contexts and pre-2019 browsers, and the only one that works in most in-app WebViews (Instagram/TikTok strip `navigator.share`).

### Sources (pattern docs, not code to copy)

- **10loc.dev — "The Web Share API for a native share sheet"** (https://www.10loc.dev/posts/web-share-api-for-a-native-share-sheet): `shareOrCopy` in 13 lines — `canShare` as the single gate, `AbortError` handled, clipboard fallback. The shape our button should follow.
- **webshareapi.com — "Copy-to-Clipboard Fallback Patterns for Sharing"** (https://www.webshareapi.com/permission-flows-progressive-enhancement/copy-to-clipboard-fallback-patterns/): the full ladder with the browser support table (Chrome Android 75+, Safari iOS 12.2+, Chrome Desktop 89+, Firefox Desktop never, in-app WebViews mostly no). Source of the "stripped in WebViews" finding Hour 40 used.
- **yankeeinlondon/obsidian-kind-model — `.claude/skills/browser/web-share.md`** (https://github.com/yankeeinlondon/obsidian-kind-model/blob/HEAD/.claude/skills/browser/web-share.md): the same ladder as a skill doc, plus a `ShareManager` progressive-enhancement class.
- **Our tool already has the fallback:** `copyText` (lines 5244–5255) already does clipboard → textarea. The #1 build adds the `navigator.share` rung on top of it — it must not replace it.

---

## §6 — Score-over-time / history + shareable-report links

### danishashko/geo-aeo-tracker — local-first visibility dashboard (the pattern)

- **Link:** https://github.com/danishashko/geo-aeo-tracker
- **Stars + activity:** 295 stars, 32 commits, 9 releases, first commit Feb 2026, 10 commits in the last 90 days (Elmo comparison table, Oct 2026). An older May 2026 listing said 132 stars.
- **License:** MIT.
- **What it offers:** local-first AI-visibility dashboard across six engines (ChatGPT, Perplexity, Gemini, Copilot, Google AI Overview, Grok); stores everything client-side in IndexedDB, no external database; dashboard + CLI + MCP server; 20-point AEO audits; competitor battlecards.
- **Static-friendly:** runs entirely in the browser (your own keys for fetching).
- **Maps to:** queue §6 (history that survives) and server item A3 (live AI check).
- **INSPIRATION TO TAKE:** IndexedDB instead of localStorage when the history grows — and the discipline that the data lives with the owner, no account, no server. Our Build 1 history (localStorage `sqc-history-v1`) is the same principle, smaller.
- **CODE WE COULD REUSE:** MIT — the IndexedDB history shape is reusable if our history outgrows localStorage; today it hasn't.

### pieroxy/lz-string — the shareable-link compressor

- **Link:** https://github.com/pieroxy/lz-string
- **Stars + activity:** 4,445 stars, 564 forks, 251 commits, npm 1.5.0 (2023), last pushed 2025-08-11, v2 file layout in progress. Verified by direct repo open 2026-12-17 11:48. ~62M npm downloads/week (Aug 2026).
- **License:** MIT.
- **What it offers:** dependency-free JS compression; `compressToEncodedURIComponent` output is URL-safe (no percent-encoding) and made for exactly this job — pack state into a `#` hash fragment so a link restores it with no backend. `compressToUTF16` is the matching pair for localStorage. Adds ~1.6 KB gzipped. Synchronous (blocks the main thread on large jobs — fine for a score + URL).
- **Static-friendly:** yes — one tiny file.
- **Maps to:** queue §6 (a shareable report link without a server) and queue #1's cousin (B10 in the gap map).
- **INSPIRATION TO TAKE:** the honest static cousin of IMVASA/GTmetrix's shareable link: a short link carrying `{url, score, date}` in the hash — the receiver opens it and sees the score, no server stores anything. URL length limits (~2,000–8,000 chars by browser) mean it carries the score, not the full report — say so on the card.
- **CODE WE COULD REUSE:** MIT, 1.6 KB gzipped — the `compressToEncodedURIComponent`/`decompressFromEncodedURIComponent` pair is a direct candidate to vendor with attribution, if the Phase 2 builder wants a "share my score as a link" step after the Hour 42 button.

### History that survives (the server answer, for reference)

- **Ahrefs Free** (vendor, not a repo): Health Score tracked over time, server-side, 3 months history — the honest answer to "history that survives a change of device". We cannot copy it on a static page; our local history + the $49 file carrying it (v72) is the static version. Do not sell the $49 file as a record that follows the owner (Hour 40 open question 5).

---

## §7 — Server-needed fast paths (one repo each)

Each: what it needs (host / key / budget) and how fast it could launch. None of these go in the static page; they are the answer if Ayoub ever picks "the full match".

### Live AI-visibility check — danishashko/geo-aeo-tracker (fastest: zero deploy)

- **Link:** https://github.com/danishashko/geo-aeo-tracker — MIT, 295 stars (see §6).
- **Needs:** nothing to deploy — runs in the browser; the *owner* supplies their own API keys for the engines. For us to offer it as a service: a server + our own keys (OpenAI/Anthropic/Google/Perplexity) + a budget per check.
- **Launch speed:** today, as a pattern reference; as a service, days (keys + a tiny API wrapper). Honest note: a live check can never be free-and-unlimited — every answer costs a model call. Our manual answer log (Build 2) is the free static version and stays.

### Keyword data — every-app/open-seo (fastest full suite)

- **Link:** https://github.com/every-app/open-seo (also duckduckdeploy/openseo) — MIT, ~30,800 stars, last commit 2026-12-15. Covered in the 02:45 trends file; repeated here because it is the fast path.
- **Needs:** Docker (one image: Postgres + API + MCP server + worker + dashboard). Keyword volumes, rankings and backlinks come from DataForSEO, pay-as-you-go ($1 free credit, $50 minimum top-up); GSC/GA data and the crawler are free.
- **Launch speed:** an afternoon on a $5–6/month VPS (Docker Compose up, add the DataForSEO key). The hosted openseo.so version is $10/month + 28% on DataForSEO requests, if self-hosting is too much.

### Lighthouse / speed test — Google Lighthouse (via PageSpeed Insights API)

- **Link:** https://github.com/GoogleChrome/lighthouse — Apache-2.0, ~31k stars, v13.8.0 (2026-12-09). Covered in the trends file.
- **Needs:** no server to run Lighthouse itself — call Google's PageSpeed Insights API (free quota with an API key) and show lab + 28-day field data. Self-hosting Lighthouse (Unlighthouse) is the heavier path and is already in the trends file.
- **Launch speed:** an afternoon (API key + one endpoint). Honest limit stays: no field data exists for a brand-new page — say "not measured" as we already do.

### Rank tracking — towfiqi/serpbear (most mature, but slowing)

- **Link:** https://github.com/towfiqi/serpbear
- **Stars + activity:** ~2,200 stars, 329 forks, last commit 2026-10-30, v3.1.2. Maintenance is slowing: 1 contributor in the last 90 days, health 46/100 (opensourcealternative.dev, Dec 2026).
- **License:** MIT. Next.js + SQLite, Docker.
- **Needs:** a $5–6/month VPS + a SERP API key (Serper, SerpApi, SearchApi, ValueSERP) or your own proxies — SerpBear does not scrape Google itself. GSC integration included; email alerts included; unlimited domains/keywords.
- **Launch speed:** ~20 minutes on a $6/month VPS (one reviewer's timed install) + the SERP key. Flag: single maintainer, bus factor one — if it goes quiet, the scheduled checks are the part to replace, not the data (SQLite export).

### Scheduled re-audits + change alerts — dgtlmoon/changedetection.io

- **Link:** https://github.com/dgtlmoon/changedetection.io
- **Stars + activity:** 32,000–35,000 stars, v0.60.10 (2026-10-26), Apache-2.0. Very active.
- **License:** Apache-2.0 (note: the repo also ships a separate COMMERCIAL_LICENCE.md restricting reselling/hosting for third parties — read both before any hosted use).
- **Needs:** one Docker container (+ optional Playwright sidecar for JS-heavy pages); alerts via Apprise (85+ services: Discord, Slack, Telegram, email, webhooks); MCP included; optional LLM summaries via any provider or local Ollama.
- **Launch speed:** minutes (Docker Compose up, add a URL, set an interval). This is the fastest honest version of "told the day something breaks" (gap-map C2) — it watches the page and diffs it, word by word, on a schedule.
- **Also:** louislam/uptime-kuma (MIT, ~96k stars, last commit 2026-12-17, thriving) is the uptime half of the same job — HTTP/keyword/SSL checks every 20s, 90+ notification channels, status pages. Use Kuma for "is it up", changedetection.io for "did it change".

### Backlink data — every-app/open-seo again (no free keyless index exists)

- **Link:** https://github.com/every-app/open-seo — MIT, ~30,800 stars (see above).
- **Needs:** DataForSEO key (same as keyword data). Backlink totals, history, strongest links, anchors, link intersect.
- **Launch speed:** same afternoon as keyword data — one install covers both.
- **Honest alternative with no key:** Siddarthan999/Crawlspace (MIT, created 2026-11-10, Docker) — self-hosted crawler + audit dashboard, ~40 checks, backlinks from free sources only (your own crawls, Bing Webmaster Tools, Open PageRank). Free, but thin: no paid index behind it. Say so if it is ever offered.
- **Bottom line:** there is no free, keyless, maintained backlink index on GitHub. Anybody offering backlinks free is paying a data vendor behind it.

### MCP server for SEO — Alexanderhe1212/open-backlink-kit (fastest) or OpenSEO (fullest)

- **open-backlink-kit:** https://github.com/Alexanderhe1212/open-backlink-kit — MIT, created 2026-12-07 (10 days old), zero dependencies. `npx` CLI + zero-config local MCP server (JSON-RPC 2.0 over stdio: `audit_seo_geo_url`, `generate_seo_geo_fix_pack`, `generate_seo_geo_growth_plan`, `audit_full_site`, `find_whitehat_backlinks`) + SKILL.md + Chrome extension. 12-point auditor, 30-day growth plan, 3,500+ white-hat backlink targets with live verification.
  - **Needs:** Node.js only, no server, no key for the local MCP. **Launch speed:** minutes (`npx open-backlink-kit`).
- **OpenSEO** (above) has the MCP server built into its Docker image — the fullest path if the suite is already running.
- **sitewalk** (adityaarsharma/sitewalk, MIT, created 2026-05-21): Python MCP server driving the open-source LibreCrawl crawler, 30+ checks, PDF/CSV reports, Docker one command, free 5 audits/month in ChatGPT, self-hosted unlimited. The cleanest "audit inside an AI chat" path.

---

## §8 — Trending TODAY (new vs the 02:45 trends file)

What is new since the sprint's GitHub-trends refresh at 02:45:

1. **robots-dot-txt/robots.txt** (created 2026-12-02, 1 star) — a brand-new RFC 9309 toolkit with a 170+ AI-bot database, browser-ready, MIT. The single most on-spec find of this round. Sibling projects in the same family: `llms-dot-txt`, `user-agents.txt` (named in its README, not separately opened).
2. **Alexanderhe1212/open-backlink-kit** (created 2026-12-07, 10 days old) — zero-dependency SEO/GEO auditor + local MCP server + Chrome extension, MIT.
3. **Siddarthan999/Crawlspace** (created 2026-11-10) — self-hosted crawler + audit dashboard, MIT, backlinks from free sources only.
4. **GEO Optimizer** (geo-optimizer-skill, Auriti Labs) — MIT, 1,137 stars, CLI/Python/MCP; scores a site's AI readability 0–100 and generates fix files. Not in the 02:45 file.
5. **Limelit Open** ("open", limelit-co) — 475 stars, Go, one binary, SQLite, MCP-first, bring your own keys. Self-hosted AI visibility in a single binary.
6. **marmalade** — 97 stars, Show HN 2026-12-02. New AEO/GEO tool, early.
7. **Akii** — 80 stars, MIT, free Claude Code plugin for SEO/AEO/GEO (audit, content plans, schema, link checks).
8. **denverseo.io modules** (`robots-ai-check` + `jsonld-lint`) — MIT, 0 deps, browser-ready, tiny. Not in the 02:45 file; the most directly reusable code found today.
9. **4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz** — MIT, 20 single-file zero-dependency tools (llms.txt generator/validator, AI crawler checks, answer-engine scoring). Not in the 02:45 file.
10. **ZensInk/awesome-open-source-seo** — curated open-source-only list (crawlers, SERP, GEO/AI-search, CLI toolkits), refreshed Oct 2026. New standing watchlist alongside i365dev/awesome-seo.
11. **Uptime Kuma still climbing** — ~96k stars, +2,025 in the last 30 days, last commit today (2026-12-17).
12. **RankSpotAI/awesome-seo-agent-skills** — CC0-1.0, 30 stars, hand-checked Dec 2026; lists vendor skills (SE Ranking, 231 stars) and the big packs (marketingskills 66,331, claude-seo 35,846, geo-seo-claude 12,320 — all Dec 14 commits).

Unchanged from 02:45: Lighthouse (~31k), OpenSEO (~30.8k), the skills wave (marketingskills / claude-seo / geo-seo-claude / seo-skills, all MIT, Dec 2026 commits), loophalt/seo-agent-tools (MIT, 19-tool shelf). No new movement in the agent frameworks (Paperclip, CrewAI, LangGraph, Edict, Brigade).

---

## §9 — Ranked TOP 5 repos overall

Ranked by how much they speed up *our* launch — static-ready, MIT, directly mapped to a queue item:

1. **robots-dot-txt/robots.txt** (MIT, 1 star, created 2026-12-02) — the #5 engine: RFC 9309 rules + a weekly-refreshed 170+ AI-bot database with purposes, browser-ready, no dependencies. Gives us the maintained crawler list and the test oracle for our own parser.
2. **denverseo robots-ai-check + jsonld-lint** (MIT, 0 deps) — two tiny browser-ready modules: the 18-agent list for #5 and the JSON-LD lint for #2. Smallest code, fastest to read end-to-end before trusting.
3. **bilalnaseer/seo-schema-markup** (MIT, 2 stars, 178 commits) — vanilla static, 9 tools; its `schema-rules.js` (one shared rule set for required/recommended props) is the blueprint for #2, including its honesty rule (ratings never hardcoded).
4. **spencermountain/compromise** (MIT, 12,180 stars, last commit 2026-12-15) — browser NLP; the tokenizer-only tier gives #3 real noun-phrase extraction from the page's own text. The biggest and best-maintained library in this file.
5. **4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz** (MIT, 20 zero-dep tools) — the llms.txt generator + validator checklists for #4, and the whole shelf pattern (one small file per job) in a single repo.

Server fast path, if Ayoub ever wants it: **OpenSEO** (MIT, ~30.8k stars, Docker one image, MCP built in, DataForSEO pay-as-you-go) is the single fastest route to keyword/rank/backlink data; **GEO/AEO Tracker** (MIT, browser-only, owner's keys) is the fastest live AI-visibility check with zero deploy; **changedetection.io** (Apache-2.0, ~35k stars, Docker) is the fastest scheduled change-alert path.

---

## §10 — Fastest launch path per queue item (#1–#5)

- **#1 "Share my score" — no repo; 13-line pattern.** `navigator.canShare?.(data)` gate → `navigator.share()` → `navigator.clipboard.writeText()` → hidden-textarea `execCommand` fallback. Already fully specified in `hour-40-build-test-research.md`; our `copyText` already owns the bottom two rungs. Hourly team owns it (Hour 42) — do not build twice.
- **#2 JSON-LD generator — vendor the rule shape, not the code.** Build from page facts only; validate the output against a required/recommended rules file in the `schema-rules.js` shape (MIT, attribute it) and lint it with the `jsonld-lint` pattern; strip empty fields before output (the `@ranklabs/schema` rule); never emit a fact the page doesn't state, and name what's missing.
- **#3 "What to write next" — compromise/one tokenizer + TF-IDF rank.** Tokenize the page's own text, stop-word filter, rank nouns/phrases (IbtiCleanText's pipeline), shape ONE question title from the top noun + the city/place if the page states one. Use the tokenizer-only tier, not the full 250kb build. No volumes, no invented topics.
- **#4 llms.txt generator + verdict — the validator checklist IS the verdict.** One H1, blockquote summary, `- [Title](url)` links, absolute URLs, required sections (from 4mmar1mtiaz's validator + the AnswerDotAI spec). Generate from page facts; carry Google's 2 Dec 2026 line (Google Search doesn't use llms.txt).
- **#5 14-crawler AI check — take the list from AI Bots DB, keep our parser.** Pick 14 tokens by purpose from the robots-dot-txt 170-bot DB (training + search first), cross-check each against ai.robots.txt, and test our own parser against the robots-dot-txt validation-rules table. Checker 6/6b draft rules still apply: a draft must never change a non-blocked crawler's state.

---

## §11 — What changes the build plan

- **#5 gets faster AND better.** A maintained 170-bot list with purposes replaces our hand-kept list, and the RFC 9309 rules table in the robots-dot-txt README is a ready test oracle for our parser. The builder should pick the 14 by purpose (training crawlers + search crawlers first, user-fetchers labelled honestly as "may ignore robots.txt") and cite AI Bots DB as the source in the code comment.
- **#2 gains a validation step the queue spec didn't include.** Generator + validator sharing one rules file (the seo-schema-markup pattern): the card shows the JSON-LD *and* says which required/recommended fields are missing, in plain English. Small addition, same build.
- **#4 gains a concrete verdict checklist** (one H1, blockquote summary, `- [Title](url)`, absolute URLs) instead of a vague "quality verdict". The generator template comes from the same repo.
- **#3 gets real noun-phrase extraction** instead of hand-rolled word counting — but with a weight warning: `compromise/one` only, never the full build, and the Checker must weigh the added kilobytes against the value of one article idea.
- **New lead for #4:** the robots-dot-txt family names a sibling `llms-dot-txt` project — worth one look by the Phase 2 builder for the generator shape (named in a README, not separately verified here).
- **The server answer is now one install, not seven.** If Ayoub ever picks "the full match": OpenSEO on a $5–6/month VPS (Docker, DataForSEO pay-as-you-go) covers keyword data, rank tracking, backlinks and MCP in one image; GEO/AEO Tracker covers live AI visibility with zero deploy; changedetection.io covers scheduled change alerts. Nothing else needs evaluating first.
- **Nothing here changes the KEEP list.** One-link-only, no invented data, warm human look, $49 as one quiet card — every repo above was judged against those rules, and the GPL ones (gego) stay inspiration-only.

---

## Sources

- Direct repo opens 2026-12-17 11:48: robots-dot-txt/robots.txt, bilalnaseer/seo-schema-markup, spencermountain/compromise, rishu685/BrandRadar, pieroxy/lz-string.
- Search results 2026-12-17 11:47–11:48 (browser.search): JSON-LD/schema, llms.txt, robots.txt parsers, AI-crawler lists, client-side TF-IDF, Web Share API, SerpBear, gego, darkvisitors/AI-bots lists, Uptime Kuma, compromise, trending SEO/GEO, changedetection.io, backlink checkers, lz-string.
- Dated roundups cited: agent-engine-optimization.com llms.txt ranking (2026-11-22); vinodsharma.ai 14 repos (checked 2026-12-13); ai-seo-hacker.cc 10 open-source GEO tools (checked 2026-12-13); Elmo open-source AEO comparison (Oct 2026); bestaisibilityapis.com (checked 2026-11-30); openaltfinder.com OpenSEO vs SerpBear (Dec 2026).
- Sprint files: `github-trends-agents-seo-2026-12-17.md` (02:45 refresh), `competitor-match-gap-map.md` (§3 queue, §4 server items), `hour-40-build-test-research.md` (share-button spec).
