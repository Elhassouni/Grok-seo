# Competitor-Match queue #4 — llms.txt generator + quality verdict: ready-to-apply spec

**Queue item:** gap-map §3 item 4 (free-tool #5 in the gap map's B5 row; SMALL–MEDIUM). **Matches:** IMVASA llms.txt generator + validator (free); MoxSEO llms.txt Generator and Validator (free); SEOintent llms.txt generator (free); CitedPulse MCP 0–100 GEO Readiness + llms.txt validator (free).
**Date:** Thursday 2026-12-17, ~11:54–12:15 Africa/Casablanca.
**Status:** SPEC ONLY. NOT applied. The artifact is LOCKED — Hour 41's thin-page line has landed as live v74 and Hour 41's Checker sign-off is FAIL (sign-off WITHHELD, `hidden_files/hour-41-checker-note.md`: live thin-page render unverified + the missing else-hide defect). This spec is ready for the next free window, AFTER queue #2 (JSON-LD) and queue #3 ("What to write next") apply — see the NOTE FOR THE APPLY BUILDER at the end.
**Grounded against:** live v74 — the fresh export `~/workspace/your_files/seo-quick-check/seo-quick-check.html` (5,404 lines, exported 2026-12-17 ~11:48; `thinPageLine` present at lines 1325 and 3229 — that is the v74 marker). Every anchor below was read from the export. All line numbers are v74 numbers; the verbatim text is the anchor, the numbers are only a map.

## Source

Gap map `hidden_files/competitor-match-gap-map.md` §1 row B5 + §3 item 4: "two parts, one card: (a) a starter llms.txt built from the page's own facts (name, what it sells, main pages), copy button; (b) if the site already has one, a plain-words verdict on its shape (present / thin / missing). The card carries Google's own line (2 Dec 2026): Google Search doesn't use llms.txt — so the verdict never promises a ranking gain." Format follows `hidden_files/hour-32-sitemap-row-spec.md` (numbered edits, each with verbatim OLD and NEW blocks).

## GitHub check (both files read, plus the llms-dot-txt look)

- **`hidden_files/github-repos-top-solutions.md` §2, §10 item #4 and §11 — read in full.** For queue #4 it names: 4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz (MIT, 20 zero-dependency tools) — its `llms-txt-validator` checklist is "exactly our 'quality verdict'": one H1, blockquote summary, `- [Title](url)` links, absolute URLs, required sections present; the check list "can be ported, not pasted, with attribution". AnswerDotAI/llms-txt (Apache-2.0, 2,699 stars) — the spec itself, ground truth for the verdict. rishu685/BrandRadar (MIT, Next.js server app) — token-density estimator + live validator are **inspiration only, no code reuse** (server app). llms-txt-io/llms-txt-validator — licence not confirmed, inspiration only. aiamatrix/llms-txt-validator — licence not confirmed, but its shape is the model: "validate, then offer the fixed file" — our card shows the corrected llms.txt next to the verdict, not just the verdict. OpenGSO (Apache-2.0, 398 stars) — one audit producing robots.txt + llms.txt + sitemap.xml is the shelf pattern. §10 item #4: "the validator checklist IS the verdict". §11: "#4 gains a concrete verdict checklist … instead of a vague 'quality verdict'. The generator template comes from the same repo."
- **`hidden_files/github-repos-researcher-2.md` §4 — read in full (landed ~12:05).** Its #4 item is the same AnswerDotAI/llms-txt spec (Apache-2.0, 2,699 stars) — it **confirms** rather than changes the verdict-checklist direction ("this is the spec Phase 2 queue #4 must follow — and the honest line that goes with it … is already in the queue"). What the second file **adds**: plainsignal/llmstxt (Apache 2.0, Chrome extension — scans a site's sitemap.xml, converts to LLM-optimised Markdown, exports one ZIP; "100% local, no server" is the shape to copy, **not the code** — it is a browser extension, owner-side); aio-surfaces (MIT — generates four files: llms.txt, aeo.json, entity.json, brand.json, from one typed config; the four-files shape is a **later shelf item, not now**, and aeo.json / entity.json are not standards the way llms.txt is — never present them as such); Yoast SEO (GPLv3 — **inspiration only, never code** — its one-deduplicated-graph shape is queue #2's model, and it now manages llms.txt); OpenGSO again ("one command writes all three root files" — the shelf shape). Nothing in the second file changes this spec's checklist, template, or verdict — the two files agree, and the second file's new items are recorded here so nobody re-finds them as open questions.
- **The llms-dot-txt sibling — LOOKED, found, verified live.** The robots-dot-txt family names a sibling `llms-dot-txt` project (named in its README, not separately verified in the first GitHub file). Checked this hour by direct README read (2026-12-17 ~11:55, crawled <1 minute before reading): **llms-dot-txt/llms-txt** — https://github.com/llms-dot-txt/llms-txt — MIT licence, 1 star, 3 commits, created 2026-12-02, npm package `llms-dot-txt` 1.0.0 published 2026-12-02, part of the AI Bots DB family. One tiny package, no dependencies, runs as a CLI or as a library in Node.js, Deno, Bun, browsers and edge runtimes. **Generator shape taken from it:** `generate({title, summary, sections: [{name, links: [{title, url, notes}]}]})` — title + summary + named sections of `- [Title](url)` links with optional notes after `:`. **Validator rules taken from it** (its table, "tested against the official example and real files from large sites"): errors = file empty; doesn't start with a `# Title`; more than one `# Title`; `###` headings before the first `##` section; a link without a URL; a link that isn't http or https. Warnings = no `> summary` blockquote after the title; a section contains plain text or list items without links; text between a link and its `:`; relative link URLs (`/guide`); duplicate sections or links; empty sections, or `Optional` not being the last section. **Fetch rule taken from it:** `check()` follows redirects and "treats an HTML page served at `/llms.txt` as 'not found', which is common on sites that send every path to their homepage" — our fetch (Edit B) mirrors this with the same HTML guard as robots.txt/sitemap: an HTML body at `/llms.txt` is "unreadable", never parsed as a file. **What it did NOT change:** no code is vendored (our validator and repair are hand-written to the same checklist, in the file's own style); the `llms-full.txt` companion is NOT built (out of the queue item's scope); the `--titles` behaviour (fetch every page for its real title) is NOT built — our starter lists only the pages this audit already knows (Correction 2).

## Verdict of the re-grounding

- **CORRECTION 1 — placement is AFTER "Check another website", BEFORE the $49 card.** The queue item says "one free card, visible on the sample audit and a live audit with no click gate, above the $49 card". The always-visible slots above the $49 card are all spoken for: queue #3's card goes BEFORE the fold (after the example-grid, v74 line 1456); queue #2's card goes AFTER the fold's closing `</details>` and BEFORE "Check another website" (v74 lines 1471–1473). The one free always-visible slot left is immediately AFTER the "Check another website" paragraph (line 1473) and immediately BEFORE `<div class="order-card" id="orderCard">` (line 1475). Final order after #2 + #3 + #4: example-grid → **idea card (#3)** → checksFold (Detailed checks + drafter) → **JSON-LD card (#2)** → check-another → **llms.txt card (#4)** → $49 card. No collision, no shared anchor. Hour 42's "Share my score" button lives in the re-check prompt (lines 1416–1420, `#btnRecheck` line 1420), above this card's area — it does not touch it, but the Builder re-verifies it at apply time.
- **CORRECTION 2 — the starter CANNOT list "main pages": the audit stores no internal link URLs.** The queue item says the starter is built from "name, what it sells, main pages". Verified in the export: `parseHtml` (lines 2712–2780) returns `internalLinks` as a **count** (`internal=links.filter(…).length`, lines 2719–2722, returned as `internalLinks:internal` at line 2780), not a list of URLs; and `fetchSitemap` (lines 4953+) returns only a **count** (`{state:"found",count:N}`), never the URLs. So the only page URLs this audit honestly knows are (a) the audited URL itself and (b) the site root (`origin + "/"`, derived from the audited URL — the site's own address, not a guessed page). The starter therefore lists at most TWO links, and the card says so plainly (§2). No sitemap URL is ever listed, no internal link is ever guessed, no page is ever invented. This is a correction to the queue item's wording, not to its intent: the starter is still built only from the page's own facts.
- **CORRECTION 3 — the call budget: there is no "only when the card is opened", so the fetch runs on every live audit.** The gap map says "at most +1 call, only when the card is opened — Builder to confirm the call budget". The card is always visible (no click gate — that is the queue item's own requirement), so there is no "open" event to gate the fetch on. A scroll-gated fetch (IntersectionObserver) was considered and rejected: the verdict IS the card's content, not a detail — delaying it would leave a blank verdict until the owner scrolls down, and the card sits below the fold area. The fetch therefore runs on every live audit, chained in the existing `Promise.all` exactly like the sitemap fetch (Edit B). **Budget, confirmed:** at most **+1 Microlink call per live audit** over today's audit; worst case **4 Microlink calls per live audit** (page + robots.txt + sitemap + llms.txt), each direct-first with Microlink only as fallback. The hour-32 spec's "the typical live audit costs 0 Microlink calls" is corrected by the Checker evidence: merge Checker 3b's live nytimes.com audit spent **both** Microlink calls (direct failed), and Checker F spent **6 Microlink calls across 2 live audits** (Guardian + Netflix) — in practice the direct fetch fails and the Microlink fallback is the common path. So the honest statement is: a live audit costs **up to 4 Microlink calls, and in practice usually 4** (one per fetch) when the site blocks direct reads; the 25/day free tier therefore covers **about 6 full live audits a day** at worst case. The sample audit costs **0** (no fetch at all — `runSample` never fetches). **The "20-free-checks gate": no such gate exists in code** — 0 hits for any check limit / daily cap in the export. The "20 free checks" is Ayoub's outreach pack (20 checks to hand out), not a limit in the tool; each of those 20 live audits costs up to 4 Microlink calls, so the pack alone can spend most of a day's 25-call tier if every check falls back to Microlink — flagged here, not solved here (a server / paid tier is a post-first-$1 decision).
- **CORRECTION 4 — Google's line is ALREADY on the page, twice, and the card must agree with it, not repeat it differently.** Line 2009 (Learn article, professional level — the "What actually gets you cited" section) carries the full verbatim Google quote from the guide update of 2 December 2026: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them." Line 1388 ("Good to know" accordion, "Can AI assistants find you yet?") says: "And skip the llms.txt file for now (a newer file some sites add to describe themselves to AI assistants): Google says it doesn't use it, and almost no AI assistant asks for it. A brand-new site is better off with one clear page Google and AI can both read." Line 2364 (Learn, closing note) says the same in shorter form. The card's Google line (§2) uses the same plain words — "Google Search doesn't use llms.txt" — and the card's copy agrees with line 1388's stance (don't prioritise this file) while doing a different job (if you want one, here is a correct one). **Line 1388 is NOT edited in this build** — the card and the advice coexist: one says don't prioritise it, the other gives the file away free for owners who want it. The Checker verifies line 1388 byte-identical (§6 target (l)).
- **CORRECTION 5 — "required sections" means one section with a link, not a fixed list.** The AnswerDotAI spec says only the H1 is required; sections are optional. The 4mmar1mtiaz validator's "required sections present" is therefore read as: the file must have **at least one `##` section holding at least one link** — a file that names the site but maps no pages is "thin". There is no fixed list of section names to require (no "Docs" / "Optional" mandate); the owner's own section names are kept verbatim by the repair (§3).
- **CORRECTION 6 — the sample NEVER fetches, so the sample always shows the missing state.** `runSample` (line 5239–5240) calls `analyze(SAMPLE_HTML,SAMPLE_URL,"Sunrise Bakery · sunrisebakery.example/birthday-cakes",false,true)` — no `robots`, no `sitemap`, no `llms` argument. The sample audit therefore never fetches `/llms.txt`, and the card cannot honestly claim the sample site "has" or "hasn't" a file from a fetch it never made. Following the sitemap-row precedent (hour-32 spec §2: the sample shows the not-found state), the sample **always renders the missing state + starter file**, pinned in §2. The Checker must expect exactly that on the sample, not flag it as a failed fetch.
- **Verified anchors (v74, export):** `analyze(html,url,label,isLive,isSample,robots,sitemap,pageHeaders)` line 2995; `name=detectName(p),loc=p.city` line 2999; `wc=words(content).length` line 3110; `drafterThin=wc<40||…` line 3300 (the thin threshold this card reuses); `$("suggestList").innerHTML=…` lines 4705–4712 (Edit C's anchor); `parseHtml` lines 2712–2780 (field list in §2); `detectName` lines 2798–2804 (og:site_name → schema name → title tail → host-derived → `"Your Business"` fallback); `fetchWithTimeout` line 4812; `readPage` lines 4820–4878 (direct 8s, Microlink reader 25s); `looksLikeHtmlNotRobots` line 4859; `fetchRobotsTxt` line 4879 (direct 8s, reader 25s, 4xx = missing, 5xx = unreadable, HTML guard, `<pre>` guard, empty-reader = unreadable); `fetchSitemap` line 4953 (same two stages; index children first 5, direct only); submit handler `Promise.all` lines 5212–5214 + `analyze(…)` call line 5216; `copyText(text,noteEl)` line 5246 (clipboard → textarea fallback); delegated `[data-copy]` handler lines 5257–5261 (copies `el.textContent.trim()`, flips button to "Copied" for 2 seconds); `copyBoxHtml` line 3680 (`.copy-box` + `.k` "Copy and paste this · {N} characters" + `.v` + Copy button); CSS `.suggest` lines 243–244, `.suggest h3` line 199, `.copy-box` lines 142–145 (`.v` has `white-space:pre-wrap` + `overflow-wrap:anywhere`, so the llms.txt keeps its line breaks and long URLs wrap), `.draft-thin` line 249, `.copy-btn` line 146; `esc()` line 2475; exactly one `id="siteUrl"` (line 1241); weights Learn line 1779 ("53 + 14 + 18 + 15 = 100…"); honesty lines 1322–1324 + `thinPageLine` 1325 (JS line 3229); "Your 2 free fixes are free forever…" line 1403; re-check prompt lines 1416–1420; example-grid close line 1456; `#checksFold` line 1459; fold close `</details>` line 1471; check-another line 1473; `#orderCard` lines 1475–1493; `SAMPLE_URL` line 5225, `SAMPLE_HTML` lines 5226–5238, `runSample` line 5239–5240.
- **HELD items confirmed absent (0 hits in the export):** the Hour 29 sequencing line ("Do the 2 free fixes first, re-check your site, then decide on the $49 report") — 0 hits, correctly held, stays out. The Hour 30 "first check" sentence — 0 hits for "first check", correctly held, stays out. Hour 42's "Share my score" button — 0 hits for `btnShareScore`, not built yet; it lives in the re-check prompt (lines 1416–1420), above this card's area.
- **No llms.txt generator exists in v74** — "llms" occurs exactly 3 times in the export, all in existing copy (lines 1388, 2009, 2364 — see Correction 4); 0 hits for `llmsBox` / `llmsBody` / `fetchLlmsTxt` / `validateLlmsTxt` / `repairLlmsTxt`. This spec is not a duplicate.
- **All other queue-item anchors verified:** the AI row ("AI assistants can read this page", lines 3020–3050 area; `#aiFixFirst` div line 1400; `aiFixFirstHtml` line 2962) — untouched; the robots.txt tester (free-tool Edit 6, lines 4000–4205, `.ai-robots-code` line 1086, tester CSS line 1159) — untouched; the $49 card (lines 1475–1493) — untouched; the one-link rule — untouched.

## ONE concrete change (QUEUED for the next free window, after queue #2 and queue #3 — NOT applied now)

Add one "Your llms.txt — a map of your site for AI readers" card to the audit results: a starter llms.txt built only from facts the page already read, with a Copy button — and, when the site already has an llms.txt, a plain-words verdict on its shape (present / thin / missing) against a six-item checklist, with the corrected file shown next to the verdict where the verdict finds fixable faults.

(1) WHAT: one new free card, visible on every audit (sample + live) with no click gate, above the $49 card, outside the Detailed checks fold. It fetches the site's `/llms.txt` on every live audit (Edit B — at most +1 Microlink call, Correction 3) and reads only data `analyze()` already holds in memory for the generator half (`p`, `name`, `meta`, `h1`, `url`, `wc`). No new input, no new check row, no new fix card, no score/points/weights change, no report change, no email/account/signup wording. It is a generator + verdict card, not a check: it never touches the 53/14/18/15 weights, never becomes one of the 7 fixes, and adds no score of its own — the verdict is words, never a number.

(2) EXACT COPY (our own words, confirmed against live copy style — plain-English, brand-new-owner voice; the Google line matches the page's own Learn wording, Correction 4):

- Card heading (static HTML, Edit A): `Your llms.txt — a map of your site for AI readers`
- Card intro (static HTML, Edit A — state-neutral, true in every state): `A small file that lists your key pages for AI assistants. Google Search doesn't use llms.txt — Google said so on 2 December 2026 — so this file will not lift your Google ranking and will not get you named by an AI. It is a tidy map, nothing more.`
- Thin-page line (JS, Edit C — shown ONLY when `wc<40`, the drafter's own threshold, line 3300): `This page has only {N} words on it, so there isn't enough here to build an llms.txt from yet — write what you sell first, then re-check.` — {N} is the real `wc` (line 3110), the same number the Hour 41 thin-page line uses. No file, no verdict, no starter on a thin page.
- No-name line (JS, Edit C — shown ONLY when `name` is the literal fallback `"Your Business"`, `detectName`'s last resort, line 2804): `I couldn't find your business name on this page — add it to your page and re-run.` — no file with a placeholder name is ever shown.
- Missing verdict line (JS, Edit C — sample + live-missing states): `No llms.txt file yet — the starter below is built from this page. Save it as llms.txt at your site's root, then re-check and this card will read it.`
- Starter note line (JS, Edit C — shown ONLY with the starter, two variants by link count): two links — `This starter lists the two pages this check knows about — your homepage and the page you checked. Add your other pages by hand, one link each, in the same shape.` / one link (audited URL is the root) — `This starter lists the one page this check knows about — the page you checked. Add your other pages by hand, one link each, in the same shape.`
- No-description note (JS, Edit C — shown ONLY when the starter has no summary because the page states no meta description and no H1): `I couldn't find a short description on this page — add one and re-run.`
- Unreadable line (JS, Edit C — shown ONLY when the fetch fails): `We couldn't read your site's llms.txt file just now — that doesn't mean it's missing. Check the file yourself, or re-check in a minute.` — mirrors the AI row's not-checked copy (line 3029). No file, no verdict, never a pass.
- Present verdict line (JS, Edit C — all 6 checklist items pass): `Your llms.txt is in good shape — it names your site, sums it up in one line, and lists your pages as full links.`
- Thin verdict line (JS, Edit C — one or more checklist items fail): `Your llms.txt exists, but it needs work — the lines below say what, one by one.`
- Corrected-file line (JS, Edit C — shown ONLY with the corrected file): `Corrected file — paste this over your old one. The fixes keep your own words and page links; they only repair the shape.`
- No-pages line (JS, Edit C — shown ONLY when the found file lists no usable links at all, so there is nothing to repair): `Your file lists no pages at all, so here is a starter built from this page instead — paste it over your old file.`
- Checklist lines (JS, Edit C — one plain line per item, §3; pass lines and fail lines are pinned there).
- Code box labels (JS, Edit C, same shape as `copyBoxHtml` line 3680): starter — `Copy and paste this · {N} characters`; corrected — `Copy and paste this · {N} characters` under the corrected-file line (the label is the same; the line above it says which file it is). Copy button (JS, Edit C): `Copy` — flips to `Copied` for 2 seconds via the existing delegated handler (lines 5257–5261), exactly like every other Copy button on the page.
- No new heading anywhere else, no "free" badge, no link added inside the card, no email/account/signup wording. No claim anywhere on the card that the file lifts a Google ranking, gets the owner cited, gets the owner named by an AI, or brings traffic — the intro forbids all three, in the same words the Learn article already uses (line 2009: "It will not get you cited on its own").

(3) THE GENERATOR, THE VERDICT AND THE REPAIR — the rules Edit C implements:

- **Page-data fields used, exactly these, all from the page already read** (`parseHtml` lines 2712–2780 + `analyze()` locals lines 2995–2999): `name` = `detectName(p)` (og:site_name → schema name → title tail → host-derived → `"Your Business"` fallback); `meta` = `p.meta` (the page's own meta description); `h1` = `p.h1s[0]` (first H1, or `""`); `url` = the audited URL (the link the customer gave); `origin` = `new URL(url).origin` (the site's own address); `wc` = `words(content).length` (line 3110). **No other field.** Never a sitemap URL (the audit stores a count, not URLs — Correction 2); never an internal-link URL (stored as a count only); never a phone number, address, hours or price (not in the page object); never a guessed page, fact or URL.
- **The starter template** (JS, Edit C — built with string joins, never with invented text):
  - Line 1: `# {name}`.
  - Then, blank line, then `> {meta}` when `meta` is non-empty; else `> {h1}` when `h1` is non-empty; else no blockquote line, and the no-description note (§2) is shown.
  - Then, blank line, then `## Pages`, blank line, then the links, one per line, in this order: (a) `- [{h1 or name}]({url})` — the audited page, titled with its H1 when it has one, else the business name; (b) `- [{name}]({origin}/)` — the site root, ONLY when `origin + "/"` is not the audited URL.
  - Never more than these two links. Never an empty `## Optional` section (an empty section is a validator warning — llms-dot-txt rules). Never a `llms-full.txt` (out of scope).
  - **Pinned sample starter** (verified by dry-run against SAMPLE_HTML, lines 5226–5238: og:site_name `Sunrise Bakery`; meta `Welcome to our website. We make many products. Contact us for more information about what we do.`; H1 `Birthday Cakes for Every Celebration`; URL `https://sunrisebakery.example/birthday-cakes`; origin `https://sunrisebakery.example`; wc ≈ 132, not thin):
```
# Sunrise Bakery

> Welcome to our website. We make many products. Contact us for more information about what we do.

## Pages

- [Birthday Cakes for Every Celebration](https://sunrisebakery.example/birthday-cakes)
- [Sunrise Bakery](https://sunrisebakery.example/)
```
  - The starter passes all 6 checklist items (dry-run verified) — the file the tool hands out is itself in good shape. **Pinned sample verdict: missing** — the sample shows the missing verdict line (§2) + this starter + the two-link starter note. No checklist is shown on the sample: there is no file to check (Correction 6).
- **The verdict checklist — six items, each one plain line, pass or fail.** Ported (not pasted) from 4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz `llms-txt-validator` (MIT), checked against the AnswerDotAI/llms-txt spec (Apache-2.0) and the llms-dot-txt/llms-txt validation rules (MIT). A leading byte-order mark is stripped before checking (the spec allows one). Each item is shown with `✓` when it passes and `✗` when it fails (the `✓` mark is already used on the page — "Copied ✓").
  1. **One title** — the file starts with exactly one `# ` H1, on the first line. Pass: `One title — the file starts with a single title line.` Fail (none): `The file has no title line — it needs exactly one, on the first line.` Fail (N>1): `The file has {N} title lines — it needs exactly one, on the first line.`
  2. **A short summary** — a `> ` blockquote straight after the H1 (before any other non-blank line). Pass: `A short summary sits under the title.` Fail: `No short summary under the title — add one line starting with "> ".`
  3. **At least one section with a link** — one or more `## ` headings, and at least one of them holds at least one link (Correction 5). Pass: `At least one section lists your pages.` Fail: `No section lists any pages — add a "## Pages" section with at least one link.`
  4. **Links in the right shape** — every link is `- [Title](url)` with a title and a URL; a `- ` line that is not a link at all also fails this item. Pass: `Every link is written "- [Title](address)".` Fail (no address): `One of the links has no address in its brackets.` Fail (not a link): `One of the lines starts with "- " but is not a [Title](address) link.`
  5. **Links are full addresses** — every link URL starts with `http://` or `https://` (no relative `/page` links). Pass: `Every link is a full https:// address.` Fail: `One of the links is a short address like "/page" — use the full https:// address.`
  6. **No broken structure** — file not empty; no `###` heading before the first `##` section. Pass: `No broken structure — no second title, no "###" before the first "##", file not empty.` Fail (empty): `The file is empty.` Fail (`###` first): `A "###" heading appears before the first "##" section.`
  - **Verdict mapping:** all 6 pass → **present**. Any fail → **thin**. No file (4xx) → **missing**. Failed read (5xx / network / HTML body) → **couldn't read it** (no verdict). No score is added to the 0–100 audit score; no weights change; the verdict is words, never a number.
  - **Worked thin example (dry-run verified, for the Builder and the Checker — NOT the sample):** a file reading `# Acme Bakery` / `# Our Site` / blank / `Some intro text here.` / blank / `- [Menu](/menu)` / `- [About]()` / `- Just a line, no link` fails items 1–5 (2 title lines; no summary; no section with a link; a link with no address; a relative link) and passes item 6. Its corrected file (next bullet) passes all 6.
- **The repair — "validate, then offer the fixed file"** (aiamatrix shape; licence not confirmed, shape only, no code). `repairLlmsTxt(text, name, meta, origin)` keeps the owner's own words, summary, section names and page links and only repairs the shape, in this order: (a) keep only the first `# ` H1, drop later ones; if the file has no H1 at all, prepend `# {name}` (when `name` is the `"Your Business"` fallback the repair returns `null` — see below); (b) if the file has no `> ` summary and `meta` is non-empty, insert `> {meta}` straight after the H1; (c) demote every `### ` heading to `## `; (d) drop any `- ` line that is not a `[Title](url)` link, and drop any link with an empty title or an empty URL; (e) resolve every relative link URL against the origin (`/menu` → `{origin}/menu`); (f) if no `## ` section exists, gather all surviving links under a new `## Pages` heading; (g) drop any `## ` section that holds nothing at all (no link, no non-blank text under it — checked AFTER step (f)); (h) collapse 3+ blank lines to at most 2, trim leading/trailing blank lines. **Rule for showing it:** the card shows the corrected file ONLY when `validateLlmsTxt(fixed)` passes all 6 items — verified by the code, not assumed. When the found file has no usable links at all (the repair cannot make a section with a link), the card shows the **starter file instead**, with the no-pages line (§2). When `name` is the fallback, the repair returns `null` and the card shows the starter instead, with the no-name line (§2). **Worked corrected file** (dry-run verified — the thin example above repairs to this, and it passes all 6):
```
# Acme Bakery

> Welcome to our website. We make many products. Contact us for more information about what we do.

Some intro text here.

## Pages

- [Menu](https://sunrisebakery.example/menu)
```
  (The owner's intro text is kept; the second H1, the address-less link and the non-link line are dropped; the relative link is made absolute; the summary comes from the audited page's own meta description — in the real build, from the audited page's `p.meta`, never from the sample's.)

(4) PLACEMENT (verified v74 anchors): three edits, nothing else.

- **Edit A — the card shell (static HTML).** Immediately AFTER the "Check another website" paragraph (line 1473) and immediately BEFORE `<div class="order-card" id="orderCard">` (line 1475). The shell reuses the `.suggest` card class (CSS lines 243–244) and the existing `.suggest h3` heading style (line 199) — the same class as the drafter box (`#suggestBox`, line 1464) and the queue #2 / #3 cards. No new CSS.
  - OLD (verbatim, lines 1473–1475):
```
      <p class="check-another"><button type="button" class="linklike" data-action="reset">Check another website</button></p>

      <div class="order-card" id="orderCard">
```
  - NEW (verbatim — insert the shell between the two lines; nothing else on those lines changes):
```
      <p class="check-another"><button type="button" class="linklike" data-action="reset">Check another website</button></p>

      <div class="suggest" id="llmsBox">
        <h3>Your llms.txt — a map of your site for AI readers</h3>
        <p style="color:var(--muted);margin-bottom:14px;font-size:1rem">A small file that lists your key pages for AI assistants. Google Search doesn't use llms.txt — Google said so on 2 December 2026 — so this file will not lift your Google ranking and will not get you named by an AI. It is a tidy map, nothing more.</p>
        <div id="llmsBody"></div>
      </div>

      <div class="order-card" id="orderCard">
```
  - Rendered position: directly below "Check another website", directly above the $49 card, inside the `#audit` results section. Visible with the Detailed checks fold closed (it is outside the fold), visible on the sample audit on page load (the sample renders through `runSample` → `analyze`, lines 5239–5240), visible on a live audit with no click. Never inside the fold, never inside the $49 card (`#orderCard`), never behind the `$49` unlock, never in the dashboard, never in the 7-day plan, never in a fix card, never in either report.
  - Ordering vs queue #2 and #3: #3's card lands before the fold opens (line 1459); #2's card lands after the fold close (line 1471), before "Check another website" (line 1473). This card lands after "Check another website" (line 1473), before the $49 card (line 1475). Final order after all three builds: example-grid → **idea card (#3)** → checksFold → **JSON-LD card (#2)** → check-another → **llms.txt card (#4)** → $49 card. The three cards never touch and none anchors on another.
- **Edit B — the fetch + hook-in (JS).** New `fetchLlmsTxt(origin)` directly above `fetchSitemap` (line 4953), same two-stage pattern as `fetchRobotsTxt` (line 4879) and `fetchSitemap`: direct fetch first (8s, same `fetchWithTimeout`), then the Microlink reader (25s) only when the direct fetch gets no answer at all. URL: `origin + "/llms.txt"`. If the direct fetch answers 4xx, the state is `missing` (no file there — not retried through the reader, exactly as robots.txt does). Any 5xx, a network failure, or a 200 body that is HTML/a challenge page/not plain text means `unreadable` — never a pass, never "missing" on a failed read. Reader-path guards, same as robots.txt: the body must come back wrapped in a `<pre>` (a genuine llms.txt served as text/plain does); an empty/whitespace-only `<pre>` is `unreadable` (a genuinely empty file via the reader is indistinguishable from a blocked reader — the safe direction, same as robots.txt); `looksLikeHtmlNotRobots(text)` on the extracted text means HTML, not a file. A genuine empty file via the DIRECT fetch returns `{state:"found",text:""}` — the validator then flags "The file is empty" and the verdict is thin (it is a real file, honestly reported). Resolves, never rejects, to `{state:"found",text} | {state:"missing"} | {state:"unreadable"}`.
  - OLD (verbatim, lines 5212–5216 — the submit handler's `Promise.all` and the `analyze(...)` call):
```
  Promise.all([readPage(url),fetchRobotsTxt(origin).then(function(r){
    return fetchSitemap(origin,r).then(function(s){return {robots:r,sitemap:s}});
  })]).then(function(res){
    stopProgress();btn.disabled=false;btn.textContent="Check my website — free";
    analyze(res[0].html,url,url.replace(/^https?:\/\//,""),true,false,res[1].robots,res[1].sitemap,res[0]);
```
  - NEW (verbatim OLD block with two changes: `fetchLlmsTxt(origin)` added as a third parallel promise, and `res[2]` passed as the new 9th `analyze()` argument `llms`):
```
  Promise.all([readPage(url),fetchRobotsTxt(origin).then(function(r){
    return fetchSitemap(origin,r).then(function(s){return {robots:r,sitemap:s}});
  }),fetchLlmsTxt(origin)]).then(function(res){
    stopProgress();btn.disabled=false;btn.textContent="Check my website — free";
    analyze(res[0].html,url,url.replace(/^https?:\/\//,""),true,false,res[1].robots,res[1].sitemap,res[0],res[2]);
```
  - And the `analyze()` signature (line 2995) gains the 9th argument:
  - OLD (verbatim, line 2995):
```
function analyze(html,url,label,isLive,isSample,robots,sitemap,pageHeaders){
```
  - NEW:
```
function analyze(html,url,label,isLive,isSample,robots,sitemap,pageHeaders,llms){
```
  - The llms fetch does NOT depend on the robots.txt text, so it runs in parallel with the robots+sitemap chain — no second robots.txt fetch, no added wait beyond the slowest call. `origin` is already in scope at the `Promise.all` (it is the same variable `fetchRobotsTxt(origin)` uses). `fetchLlmsTxt` is a top-level function declaration beside `fetchSitemap`, so hoisting makes its position safe. The sample path (`runSample`, lines 5239–5240) is NOT touched — it passes no `llms` argument, so `llms` is `undefined` on the sample and Edit C renders the pinned missing state.
  - The two small helpers `validateLlmsTxt(text)` and `repairLlmsTxt(text,name,meta,origin)` go directly above `fetchLlmsTxt`, so all llms.txt code lives together. Their exact bodies are prescribed in §(3) above (validator) and in the code block below (repair — transcribed from the dry-run that verified it). The Builder writes them exactly as specified, with no extra behaviour:
```
/* llms.txt verdict — checklist ported (not pasted) from
   4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz llms-txt-validator (MIT),
   checked against the AnswerDotAI/llms-txt spec (Apache-2.0) and the
   llms-dot-txt/llms-txt validation rules (MIT). Returns one item per
   check: {id, pass, fail} — fail is the plain-words line the card shows. */
function validateLlmsTxt(text){
  var lines=String(text||"").replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n").split("\n");
  var items=[];
  var h1s=lines.filter(function(l){return /^# [^#]/.test(l)});
  items.push({id:"h1",pass:h1s.length===1&&lines[0].indexOf("# ")===0,
    fail:h1s.length===0?"The file has no title line — it needs exactly one, on the first line.":"The file has "+h1s.length+" title lines — it needs exactly one, on the first line."});
  var hasSummary=false;
  for(var i=1;i<lines.length;i++){if(lines[i].indexOf("> ")===0){hasSummary=true;break}if(lines[i].trim()!=="")break}
  items.push({id:"summary",pass:hasSummary,fail:"No short summary under the title — add one line starting with \"> \"."});
  var linkedSections=0,cur=false,curLinks=0;
  lines.forEach(function(l){
    if(/^## /.test(l)){cur=true;curLinks=0;return}
    if(/^# /.test(l)){cur=false;return}
    if(cur&&/^- \[.+?\]\(.+?\)/.test(l)){curLinks++;if(curLinks===1)linkedSections++}
  });
  items.push({id:"sections",pass:linkedSections>=1,fail:"No section lists any pages — add a \"## Pages\" section with at least one link."});
  var badShape=false,noUrl=false,badAbs=false;
  lines.forEach(function(l){
    if(/^- /.test(l)&&l.indexOf("[")<0)badShape=true;
    var m=l.match(/\[([^\]]*)\]\(([^)]*)\)/g),mm;
    if(m){for(var k=0;k<m.length;k++){mm=/\[([^\]]*)\]\(([^)]*)\)/.exec(m[k]);
      if(!mm[1]||!mm[2])noUrl=true;else if(!/^https?:\/\//i.test(mm[2]))badAbs=true;}}
  });
  items.push({id:"shape",pass:!badShape&&!noUrl,
    fail:noUrl?"One of the links has no address in its brackets.":"One of the lines starts with \"- \" but is not a [Title](address) link."});
  items.push({id:"absolute",pass:!badAbs,fail:"One of the links is a short address like \"/page\" — use the full https:// address."});
  var h3before=false;for(var j=0;j<lines.length;j++){if(/^### /.test(lines[j])){h3before=true;break}if(/^## /.test(lines[j]))break}
  var empty=String(text||"").trim()==="";
  items.push({id:"structure",pass:!empty&&!h3before,
    fail:empty?"The file is empty.":"A \"###\" heading appears before the first \"##\" section."});
  return items;
}
```
```
/* "Validate, then offer the fixed file" (aiamatrix llms-txt-validator
   shape — licence not confirmed, shape only, no code). Keeps the owner's
   own words, summary, section names and page links; only repairs the
   shape. Returns the fixed text, or null when it cannot be fixed
   honestly (no H1 and no usable business name, or no usable links). */
function repairLlmsTxt(text,name,meta,origin){
  var lines=String(text||"").replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n").split("\n");
  var hasSummary=lines.some(function(l){return l.indexOf("> ")===0});
  var hasSection=lines.some(function(l){return /^## /.test(l)});
  var out=[],seenH1=false;
  lines.forEach(function(l){
    if(/^# /.test(l)){
      if(!seenH1){seenH1=true;out.push(l);
        if(!hasSummary&&meta){out.push("","> "+meta,"");}}
      return;}
    if(/^### /.test(l)){out.push("## "+l.replace(/^### /,""));return;}
    if(l.indexOf("> ")===0){out.push(l);return;}
    if(/^- /.test(l)){
      var m=l.match(/^- \[([^\]]*)\]\(([^)]*)\)(.*)$/);
      if(!m)return;
      var t=m[1].trim(),u=m[2].trim(),rest=(m[3]||"").trim();
      if(!t||!u)return;
      if(!/^https?:\/\//i.test(u)){u=origin.replace(/\/$/,"")+"/"+u.replace(/^\//,"");}
      out.push("- ["+t+"]("+u+")"+(rest?": "+rest.replace(/^:\s*/,""):""));
      return;}
    out.push(l);
  });
  if(!seenH1){
    if(!name||name==="Your Business")return null;
    out.unshift("# "+name,"");
  }
  if(!hasSection){
    var links=out.filter(function(l){return /^- \[.+?\]\(.+?\)/.test(l)});
    var rest=out.filter(function(l){return !/^- \[.+?\]\(.+?\)/.test(l)});
    out=rest;while(out.length&&out[out.length-1].trim()==="")out.pop();
    if(links.length)out.push("","## Pages",""),links.forEach(function(l){out.push(l)});
  }
  var kept=[];
  for(var i=0;i<out.length;i++){
    var hm=out[i].match(/^## (.+)$/);
    if(hm){var j=i+1,has=false;
      while(j<out.length&&!/^## /.test(out[j])&&!/^# /.test(out[j])){if(out[j].trim()!=="")has=true;j++;}
      if(!has)continue;}
    kept.push(out[i]);
  }
  var fixed=kept.join("\n").replace(/\n{3,}/g,"\n\n").replace(/^\n+/,"").replace(/\n+$/,"\n");
  if(!validateLlmsTxt(fixed).every(function(x){return x.pass}))return null;
  return fixed;
}
```
  - Note on the prescribed repair, so the Builder does not "improve" it: the final `validateLlmsTxt(fixed).every(pass)` guard is the rule — the repair is only ever shown when it passes all 6 items. When it returns `null`, Edit C falls back to the starter box (with the no-pages line when the file had no usable links, else the no-name line). The `###` → `##` demotion keeps the owner's heading words; the empty-section drop runs AFTER the `## Pages` regrouping, so a section emptied by the regrouping is dropped too (dry-run verified).
- **Edit C — the build + render (JS, inside `analyze()`).** Immediately AFTER the `$("suggestList").innerHTML=…` assignment (v74 lines 4705–4712), in the same function scope — `name`, `meta`, `h1`, `p`, `url`, `wc`, `isSample`, `llms` are all in scope there. No change to the suggestList assignment itself. Queue #2 and queue #3 also append code after this same assignment — at apply time the Builder appends this block after the suggestList assignment AND after any #2/#3 blocks already present there; the code is order-independent (separate DOM targets: `#jsonldBody`, `#ideaBody`, `#llmsBody`), but the anchor must be re-grounded (see NOTE FOR THE APPLY BUILDER).
  - OLD (verbatim, lines 4705–4712):
```
  $("suggestList").innerHTML=drafterThin
    ?'<p class="draft-thin">'+esc(thinMsg)+'</p>'
    :'<p class="draft-limits">Google shows about the first 60 characters of a title and about the first 155 of a description — aim for 50–60 for a title and 120–160 for a description.</p>'
    +suggestions.map(function(s,i){
      return '<div class="suggest-item"><div class="k">'+esc(s[0])+'</div><div class="v" id="sug'+i+'">'+esc(s[1])+'</div>'
        +(s[2]?'<p class="draft-verdict">'+esc(s[2])+'</p>':"")
        +'<button class="btn btn-ghost copy-btn" type="button" data-copy="sug'+i+'">Copy</button></div>';
    }).join("");
```
  - NEW: the OLD block unchanged, followed immediately (same indentation, same scope) by the llms.txt build + render below. The code below is the prescribed logic, written in the file's existing style; the Builder writes it exactly as specified, with no extra behaviour:
```
  $("suggestList").innerHTML=drafterThin
    ?'<p class="draft-thin">'+esc(thinMsg)+'</p>'
    :'<p class="draft-limits">Google shows about the first 60 characters of a title and about the first 155 of a description — aim for 50–60 for a title and 120–160 for a description.</p>'
    +suggestions.map(function(s,i){
      return '<div class="suggest-item"><div class="k">'+esc(s[0])+'</div><div class="v" id="sug'+i+'">'+esc(s[1])+'</div>'
        +(s[2]?'<p class="draft-verdict">'+esc(s[2])+'</p>':"")
        +'<button class="btn btn-ghost copy-btn" type="button" data-copy="sug'+i+'">Copy</button></div>';
    }).join("");

  /* ---- queue #4 llms.txt generator + verdict (gap-map B5). The starter
     lists only the pages this audit honestly knows: the audited page and
     the site root (parseHtml stores internal links as a count, and the
     sitemap fetch returns a count — never a URL). The verdict is words,
     never a number: present / thin / missing, against the six-item
     checklist in validateLlmsTxt. Google's line sits in the card shell
     (Edit A), not here. */
  var llmsOrigin="";try{llmsOrigin=new URL(url).origin}catch(e){}
  var llmsPassLine={h1:"One title — the file starts with a single title line.",summary:"A short summary sits under the title.",sections:"At least one section lists your pages.",shape:"Every link is written \"- [Title](address)\".",absolute:"Every link is a full https:// address.",structure:"No broken structure — no second title, no \"###\" before the first \"##\", file not empty."};
  var llmsStarterLines=["# "+name],llmsStarterNote="";
  if(meta)llmsStarterLines.push("","> "+meta);
  else if(h1)llmsStarterLines.push("","> "+h1);
  else llmsStarterNote="I couldn't find a short description on this page — add one and re-run.";
  llmsStarterLines.push("","## Pages","");
  llmsStarterLines.push("- ["+(h1||name)+"]("+url+")");
  if(llmsOrigin&&llmsOrigin+"/"!==url)llmsStarterLines.push("- ["+name+"]("+llmsOrigin+"/)");
  var llmsStarterText=llmsStarterLines.join("\n");
  var llmsLinkCount=llmsOrigin&&llmsOrigin+"/"!==url?2:1;
  var llmsStarterBox='<div class="copy-box"><div class="k">Copy and paste this · '+llmsStarterText.length+' characters</div><div class="v" id="llmsStarter">'+esc(llmsStarterText)+'</div><button class="btn btn-primary copy-btn" type="button" data-copy="llmsStarter">Copy</button></div>'
    +'<p style="color:var(--muted)">'+(llmsLinkCount===2?"This starter lists the two pages this check knows about — your homepage and the page you checked. Add your other pages by hand, one link each, in the same shape.":"This starter lists the one page this check knows about — the page you checked. Add your other pages by hand, one link each, in the same shape.")+'</p>'
    +(llmsStarterNote?'<p style="color:var(--muted)">'+esc(llmsStarterNote)+'</p>':"");
  var llmsMissingHtml='<p>No llms.txt file yet — the starter below is built from this page. Save it as llms.txt at your site\'s root, then re-check and this card will read it.</p>'+llmsStarterBox;
  var llmsHtml="";
  if(wc<40){
    llmsHtml='<p class="draft-thin">'+esc("This page has only "+wc+" words on it, so there isn't enough here to build an llms.txt from yet — write what you sell first, then re-check.")+'</p>';
  }else if(!url){
    llmsHtml='<p class="draft-thin">'+esc("There is no link to build the file from — run the check from your site's link.")+'</p>';
  }else if(name==="Your Business"){
    llmsHtml='<p class="draft-thin">'+esc("I couldn't find your business name on this page — add it to your page and re-run.")+'</p>';
  }else if(!llms||!llms.state){
    llmsHtml=llmsMissingHtml;
  }else if(llms.state==="missing"){
    llmsHtml=llmsMissingHtml;
  }else if(llms.state==="unreadable"){
    llmsHtml='<p class="draft-thin">'+esc("We couldn't read your site's llms.txt file just now — that doesn't mean it's missing. Check the file yourself, or re-check in a minute.")+'</p>';
  }else{
    var llmsItems=validateLlmsTxt(llms.text);
    var llmsAllPass=llmsItems.every(function(x){return x.pass});
    var llmsList='<ul>'+llmsItems.map(function(x){
      return '<li>'+(x.pass?"✓ ":"✗ ")+esc(x.pass?llmsPassLine[x.id]:x.fail)+'</li>';
    }).join("")+'</ul>';
    if(llmsAllPass){
      llmsHtml='<p>Your llms.txt is in good shape — it names your site, sums it up in one line, and lists your pages as full links.</p>'+llmsList;
    }else{
      var llmsFixed=repairLlmsTxt(llms.text,name,meta,llmsOrigin);
      llmsHtml='<p>Your llms.txt exists, but it needs work — the lines below say what, one by one.</p>'+llmsList
        +(llmsFixed
          ?'<p>Corrected file — paste this over your old one. The fixes keep your own words and page links; they only repair the shape.</p>'
           +'<div class="copy-box"><div class="k">Copy and paste this · '+llmsFixed.length+' characters</div><div class="v" id="llmsFixed">'+esc(llmsFixed)+'</div><button class="btn btn-primary copy-btn" type="button" data-copy="llmsFixed">Copy</button></div>'
          :'<p>Your file lists no pages at all, so here is a starter built from this page instead — paste it over your old file.</p>'+llmsStarterBox);
    }
  }
  $("llmsBody").innerHTML=llmsHtml;
```
  - Notes on the prescribed code, so the Builder does not "improve" it: (a) the `$("llmsBody").innerHTML=…` assignment runs on EVERY `analyze()` call — sample, live, and re-audit — with an explicit branch for every state, so a thin audit after a rich one in the same page load replaces the card wholesale (no stale content; this is the Hour 41 `thinPageLine` edge — a missing else-hide — deliberately avoided here by assigning, not appending). (b) `llms` is `undefined` on the sample (runSample passes no 9th argument) — the `!llms||!llms.state` branch is the sample branch, and it must render the pinned missing state, never a fetch. (c) The copy buttons need no handler: the existing delegated `[data-copy]` listener (lines 5257–5261) copies `#llmsStarter` / `#llmsFixed` text and flips the button to "Copied" for 2 seconds. (d) All card text goes through `esc()` (line 2475), exactly like the drafter render above it — including the checklist lines, which carry the `> ` and `"## Pages"` fragments as text. (e) The `✓` / `✗` marks are text, not new CSS. (f) The checklist `<ul>` carries no class — the `.suggest` card's own padding/border (CSS lines 243–244) carries the look; no new CSS. The thin/unreadable lines reuse `.draft-thin` (CSS line 249), the drafter's own thin-line class. (g) `llmsOrigin` is derived from the audited URL with a try/catch — never from the page, never guessed.

(5) BEHAVIOUR: built from the link the owner already gave, plus one fetch of that site's `/llms.txt` on a live audit (Edit B). Sample and live audits both show the card; the sample shows the pinned missing state + starter (§3). A thin page (`wc<40`, the drafter's own threshold, line 3300) shows the thin line and NO file — never an invented file, never a title built from a guessed topic. A page with no usable business name shows the no-name line and NO file. A live audit whose `/llms.txt` cannot be read shows the unreadable line and NO verdict — never a pass, never "missing" on a failed read. The card re-renders on every audit (`$("llmsBody").innerHTML=…` runs inside `analyze()` on every run, sample or live, same as `$("suggestList")`) — including re-audits in the same page load, with no stale content. The copy button copies the exact file text shown (the delegated handler copies `el.textContent.trim()`). The card is NOT added to either report — the free report (`freeLines`) and the full report (`lines`, `fullReportText`) are untouched; the $49 file's contents do not change. No honesty-line count change: the card is not a check row, so "27 checks" (line 1322) stays 27 — there is no Edit D. No change to the score, the 53/14/18/15 shares, the fixes, the plan, the dashboard, or the Learn section. **Call budget, restated for the Checker:** a live audit costs at most +1 Microlink call over the pre-build audit (the llms.txt fetch, direct-first); worst case 4 Microlink calls per live audit (page + robots.txt + sitemap + llms.txt); in practice usually 4 when the site blocks direct reads (Correction 3 — Checker 3b/F evidence); the 25/day free tier covers about 6 full live audits a day at worst case; the sample audit costs 0 Microlink calls.

(6) UNTOUCHED (all verified present verbatim at v74 — export line numbers):

- Score and sample: Sunrise Bakery 60/100, Grade C (`SAMPLE_URL` line 5225, `runSample` lines 5239–5240).
- "How your score is worked out" strip (Learn line 1779: "53 + 14 + 18 + 15 = 100. Every check inside an area is worth a few points. …") and its body copy. Weights 53/14/18/15 unchanged.
- Honesty lines (lines 1322–1324) byte-identical, including the Hour 41 thin-page line (`id="thinPageLine"`, line 1325, JS line 3229) — this card's thin line is a second line in a different card, not an edit to any of them. The Hour 41 else-hide defect (a thin audit followed by a 40+ word audit leaves a stale line) is NOT fixed here — it belongs to Hour 41's Builder; this card only avoids repeating the pattern (Edit C note (a)).
- AI row, byte-identical: the "AI assistants can read this page" row (lines 3020–3050 area), `aiSearchBlocked` (line 2952), `aiFixFirstHtml` (line 2962), `#aiFixFirst` div (line 1400). The llms.txt fetch is a separate fetch for a separate file — it never reads, parses or re-uses the robots.txt text, and never changes an AI-row state.
- Robots.txt tester (free-tool Edit 6), byte-identical: tester code lines 4000–4205 (`robotsTesterHtml` line 4044, `#robotsStarter` line 4059, `#robotsFixStar` line 4187), tester CSS lines 1159–1170, `.ai-robots-code` line 1086. The tester tests robots.txt; this card reads llms.txt. Neither touches the other.
- 2 free fixes (+6/+8, 60 → about 74), all 7 fixes free and fully shown, the "Your 2 free fixes are free forever — no account, no card, and they never expire." line (line 1403).
- $49 card wording and position, byte-identical (lines 1475–1493): heading "Get the full report — $49" (1476); "Fix-It Report (test price)"; "For one website — your top fixes, written so you can do them this week."; "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not."; "You get:" + four bullets ("All 7 fixes in one file, each with copy-paste fixes"; "Your Google preview — how your site looks in search"; "Your 7-day plan, one small task a day"; "Every check, pass or fail, in the same file"); "No signup. No email. No password. No payment now — this demo just unlocks your report."; button "Get the full report — $49"; "Test price. Demo only — no payment is taken." Position: after "Check another website" + this card, before the sticky bar — the card is inserted BEFORE it, the card itself does not move.
- Re-check prompt and button (lines 1416–1420, verified verbatim): "Fixed something? Re-check your site to see your score move. …" + "Then tell the person who sent you this check your new score — it's the proof the fixes worked." + button "Re-check after fixing". Hour 42's "Share my score" button lives here — this build does not touch that area.
- Drafter, byte-identical: `pageWordSet`, `onlyPageWords`, `draftTitles`, `draftDescriptions`, `pageSentences`, `thinMsg`, and the `$("suggestList")` render (lines 4705–4712) — Edit C adds code AFTER that render, it does not touch a line of it. The drafter's own thin behaviour is unchanged.
- Sitemap row and `fetchSitemap` (lines 4953+), byte-identical; `fetchRobotsTxt` (line 4879) and `readPage` (lines 4820–4878), byte-identical — Edit B adds a new function beside them and one parallel promise, it does not touch a line of them. `parseRobotsTxt`, `parseHtml`, `detectTopic`, `detectName` untouched.
- "Good to know" accordion, including the llms.txt advice line (line 1388, verified verbatim): "And skip the llms.txt file for now (a newer file some sites add to describe themselves to AI assistants): Google says it doesn't use it, and almost no AI assistant asks for it. A brand-new site is better off with one clear page Google and AI can both read." — byte-identical, NOT edited (Correction 4).
- Learn articles, including the Google quote (line 2009) and the closing note (line 2364) — byte-identical.
- 7-day plan, dashboard (`<div class="dashboard" id="dashboard">` line 1436), history storage key and guard logic, Build 2 AI block, Build 3 keywords block, all eight strips, unlock banner, one-link rule (exactly one `id="siteUrl"`, line 1241), Learn 21, Reviews form, "Your first visitors" strip (line 1397).
- Queue #2's card area: the fold close (line 1471) and "Check another website" (line 1473) are untouched by this spec — #2 applies before this build and owns that area; this card goes after it. Queue #3's card area (before the fold, line 1459) is untouched.
- Warm human look only: no new CSS, no new class — the card reuses `.suggest`, `.copy-box`, `.btn btn-primary copy-btn`, `.draft-thin` and inline muted styles already on the page.

(7) CHECKER TARGETS (apply hour): (a) card present on the sample audit AND on a live audit, visible with the Detailed checks fold CLOSED (no click), above the $49 card, directly after "Check another website" and directly before the $49 card, below queue #2's card; (b) sample starter byte-identical to the pinned text in §(3) (H1 `Sunrise Bakery`, meta blockquote, `## Pages`, the two links in that order) and sample verdict exactly the pinned missing line + starter note; sample shows NO checklist (no file to check) — the Checker must expect that, not flag it as a missing verdict; (c) live verdict on a real site that HAS an llms.txt and one that does NOT — **UNDETERMINED in the sandbox** (external requests blocked; no live audit possible here): the Checker states the real page URLs used, or Ayoub checks it on his phone / a live-browser agent does. Suggested URLs, verified as real in this spec's research: HAS — **https://llmstxt.org** (the spec's own site; its `/llms.txt` is served — see the scaledock skill note "llmstxt.org/llms.txt: the proposal site's own llms.txt, served 2026-10-05" — and the llms-dot-txt README runs `parse https://llmstxt.org/llms.txt` against it); NOT — the Checker picks a real small-business page with ≥40 words and no `/llms.txt` (verify by fetching the URL and the URL + `/llms.txt` first) and records the URL; THIN-PAGE live check — **https://example.com** (near-empty page, `wc<40` — it must show the thin line and NO file, regardless of what the fetch found); (d) checklist items each correct against the fetched file — the Checker re-runs the six items by hand on the live file's text and compares, item by item; (e) corrected file: on the thin live file, the corrected file passes all 6 items when the Checker re-runs the validator on it, keeps the owner's own words/links (no invented page, no invented fact), and the copy button copies exactly that text; where the found file lists no usable links, the card shows the starter instead with the no-pages line; (f) Google's line present verbatim on the card ("Google Search doesn't use llms.txt — Google said so on 2 December 2026") and NO ranking gain, AI citation, or traffic promise anywhere on the card; (g) copy button works on both boxes (starter + corrected): tapping copies the exact file text shown (paste it somewhere and compare), button flips to "Copied" for 2 seconds; (h) call budget as specified in §(5): a live audit costs at most +1 Microlink call over the pre-build audit — the Checker records the real Microlink count per live run (expected worst case 4 total per live audit; sample 0); (i) 0px overflow desktop + 390px mobile — long URLs wrap inside `.copy-box .v` (`overflow-wrap:anywhere`), no clipped text, no horizontal scroll; (j) no console errors; (k) card visible with the Detailed checks fold closed; (l) sample intact (60/100, Grade C, +6/+8) and the "27 checks" honesty line unchanged; (m) weights 53/14/18/15 unchanged and the worked-out strip verbatim; (n) $49 card wording and position byte-identical (lines 1475–1493); (o) AI row and robots.txt tester byte-identical (row copy, tester code, starter/draft blocks); (p) honesty lines byte-identical including the Hour 41 thin-page line, and the "Good to know" llms.txt advice line (line 1388) byte-identical; (q) one-link rule intact (exactly one `id="siteUrl"`); (r) no new input, no email/account/signup wording anywhere on the card, no new check row, no new fix card, no score/points/weights change; (s) both reports byte-identical in content (card NOT added to either); (t) re-audit in the same page load replaces the card (thin after rich shows the thin line, no stale starter/verdict; rich after thin shows the verdict, no stale thin line); (u) Builder first re-verifies the anchors against the live artifact — if queue #2/#3 have landed or the neighbours have moved, re-ground first and report the correction, never a borrowed copy.

(8) EXPLICITLY NOT BUILT: no change to the $49 card, its wording, price or position; no new check row (the "27 checks" line is NOT touched — there is no Edit D) and no new fix card and no new points; no score of any kind for the llms.txt verdict (no 0–100 GEO score — that is queue #7's job, not this card's); no `llms-full.txt` generator (the llms-dot-txt companion — out of scope); no `--titles` behaviour (no fetching every page for real titles — the starter lists only the two pages this audit knows); no sitemap-URL listing and no internal-link listing (the audit stores counts, not URLs — Correction 2); no reuse of the page's own JSON-LD telephone/openingHours/streetAddress; no prose parsing into any structured field; no new fetch beyond Edit B's one `/llms.txt` fetch, no new input, no email capture, no Search Console connection, no account of any kind; no change to either report; no change to the score, fixes, plan or dashboard; no new CSS (`.suggest`, `.copy-box`, `.btn btn-primary copy-btn`, `.draft-thin` are all reused); no vendored library code (compromise, llms-dot-txt, or any other — the validator and repair are hand-written to the ported checklist, with attribution in the code comments); no applying the HELD Hour 29 sequencing line or the HELD Hour 30 "first check" sentence; no Hour 42 "Share my score" work (hourly team owns it); no queue #2/#3/#5 work (JSON-LD, article idea, 14-crawler check — separate specs, separate builds); no fix for the Hour 41 thinPageLine else-hide defect (Hour 41's Builder owns it); no edit to the "Good to know" llms.txt advice line (line 1388) or the Learn Google quote (line 2009).

## Conflict check (this hour)

- HELD Hour 29 sequencing line: not applied — confirmed absent from v74 (0 hits), no line added above the $49 card, no edit to `#orderCard`.
- HELD Hour 30 "first check" sentence: not applied — confirmed absent from v74 (0 hits for "first check"), no sentence added anywhere.
- Queue #2 (JSON-LD): spec exists (`hidden_files/match-2-jsonld-spec.md`), not yet applied — no conflict. This card lands AFTER "Check another website"; #2 lands BEFORE it. Final order: #2 → check-another → #4. Neither spec anchors on the other's card.
- Queue #3 ("What to write next"): spec exists (`hidden_files/match-3-article-idea-spec.md`), not yet applied — no conflict. #3 lands BEFORE the fold; this card lands after "Check another website". Final order: #3 → fold → #2 → check-another → #4.
- Hour 41 (thin-page honesty line, v74 live, Checker sign-off FAIL): no overlap — the line lives in the score block (lines 1325, 3229); this card lands below "Check another website". This spec reuses the same `wc<40` threshold by design (one definition of thin), but touches none of its code, and does NOT fix its else-hide defect. Apply only after Hour 41 is re-signed PASS (artifact-lock rule).
- Hour 42 ("Share my score" button, starts 12:41): no overlap — it lives in the re-check prompt (`#btnRecheck` area, lines 1416–1420); this card is below "Check another website". Do not build it here.
- Hour 43 (queued $49 "You get" bullets rewrite, `hidden_files/hour-41-competitors-research.md`): no overlap in this spec — it edits `#orderCard` bullets only; this card sits BEFORE `#orderCard` and does not touch a line of it. If Hour 43 lands first, re-ground Edit A's lower anchor (the `<div class="order-card" id="orderCard">` line) — the bullets sit below that line and should not move it, but verify.
- No llms.txt generator exists in v74 — 0 hits for `llmsBox` / `llmsBody` / `fetchLlmsTxt` / `validateLlmsTxt` / `repairLlmsTxt`; "llms" occurs only 3 times, all in existing copy (lines 1388, 2009, 2364). This spec is not a duplicate.
- No "free" badge, heading, link or new copy added anywhere beyond the one card's own lines (§2) and no number changed anywhere.

## Anchors that moved or could not be verified

- MOVED (line numbers only, v73 → v74, Hour 41 thin-page line): the HTML paragraph (line 1325) and the JS line (line 3229) are two added lines, so everything below them shifted +2 — the fold/suggestBox area (`#checksFold` 1458 → 1459, fold close 1470 → 1471, check-another 1472 → 1473, `#orderCard` 1474 → 1475) and the suggestList render (4703–4712 → 4705–4712). All numbers in this spec are the v74 numbers verified by direct grep/sed against the export, not carried over from any earlier spec.
- NOT VERIFIED (standing limitation, same as Hours 26/28/39): no live audit of a real site was possible in the sandbox — external requests are blocked, no Microlink quota was spent, and the live verdict (§6 targets (c), (d), (e), (h)) is UNDETERMINED until a real page is audited. The sample starter + verdict are fully verified by dry-run (Node, v74 facts); the live behaviour is verified only by code reading. A real-site check by Ayoub on his phone, or a live-browser agent, is still needed. Suggested live pages are in §6 target (c).
- NOT VERIFIED: no human-readable version label (e.g. v74) appears in the page text; the version is established from the export timestamp (2026-12-17 ~11:48) and the `thinPageLine` marker (lines 1325, 3229), which is the Hour 41 build.
- NOT VERIFIED (standing limitation): the `$49` demo unlock was not observed rendered — the inspection route cannot click it. This change does not touch the dashboard, so the limitation does not affect any target; recorded only because the spec touches `analyze()`'s shared path.
- NOT EXHAUSTIVELY RE-READ: the tail of the Learn SEO articles (lessons 17–21) was not re-read line by line in this grounding; the proposed change was checked across the audit, fixes, $49 card, 7-day plan, dashboard and both report builders.
- PRE-EXISTING DEFECT, out of scope: the desktop history-chart date label "17 Dec 2026" truncation (94px overflow) reported by earlier Checkers, and the Hour 41 thinPageLine else-hide defect — this spec touches neither.
- DRY-RUN SCRIPTS: `/tmp/llms-dryrun.js`, `/tmp/llms-dryrun2.js`, `/tmp/llms-dryrun3.js`, `/tmp/llms-dryrun4.js` (Node, replicate the v74 facts + the prescribed validator/repair verbatim) — ephemeral, not deliverables. The pinned sample starter, the pinned thin-example verdict, and the pinned corrected file are the dry-run outputs, copied into this spec.

## Files

- Spec: `hidden_files/match-4-llms-spec.md` (this file)
- Source: `hidden_files/competitor-match-gap-map.md` §1 row B5 + §3 item 4; `hidden_files/github-repos-top-solutions.md` §2, §10 item #4, §11; `hidden_files/github-repos-researcher-2.md` §4; llms-dot-txt/llms-txt README read live 2026-12-17 ~11:55 (https://github.com/llms-dot-txt/llms-txt, MIT, 1 star, created 2026-12-02)
- Grounding: live v74; export `~/workspace/your_files/seo-quick-check/seo-quick-check.html` (5,404 lines, exported 2026-12-17 ~11:48); format model `hidden_files/hour-32-sitemap-row-spec.md` + `hidden_files/match-3-article-idea-spec.md`
- Next: apply in the next free window AFTER queue #2 (JSON-LD) and queue #3 (article idea) apply and AFTER Hour 41's Checker sign-off posts — one change, Checker sign-off (desktop + 390px mobile, 0px overflow, no console errors, sample intact, one-link rule intact, $49 card untouched) before the next queue item starts. No WhatsApp message for this spec — it is a build-queue item, not a block update.

## NOTE FOR THE APPLY BUILDER

Queue #2 (JSON-LD) and queue #3 (article idea) apply before this build in free windows — re-ground ALL anchors against the live version at apply time, including the #2 and #3 cards' positions and Hour 42's share button; if ANY anchor no longer matches verbatim, STOP and re-ground — never paste a stale OLD block. The line numbers in this spec are v74 numbers; the verbatim text is the anchor, the numbers are only a map. In particular: re-read lines ~1471–1475 (fold close → check-another → orderCard) and lines ~4705–4712 (suggestList render, plus any #2/#3 blocks already appended after it) verbatim before pasting anything; confirm `btnShareScore` has not moved the re-check prompt neighbours (it sits above this card's area and should not touch it, but verify); confirm the #2 card sits AFTER the fold close and BEFORE "Check another website", and the #3 card sits BEFORE the fold opens — this card goes AFTER "Check another website", so the four must end up in the order: #3 → fold → #2 → check-another → #4 → $49 card. If Hour 43's $49-bullets rewrite has landed, re-ground Edit A's lower anchor (`<div class="order-card" id="orderCard">`) — the bullets sit below that line and should not move it, but verify. Also confirm Hour 41's Checker sign-off has posted PASS and no hourly build is in flight — check the board first. Do NOT edit the artifact while an hourly build is in flight.

**Attribution lines that must go in a code comment** (above `validateLlmsTxt`, already in the prescribed code in Edit B — keep them verbatim): the checklist is ported (not pasted) from 4mmar1mtiaz/SEO-tools-by-Ammar-Imtiaz `llms-txt-validator` (MIT), checked against the AnswerDotAI/llms-txt spec (Apache-2.0) and the llms-dot-txt/llms-txt validation rules (MIT); the "validate, then offer the fixed file" shape is from aiamatrix (licence not confirmed — shape only, no code). No other attribution is needed: the validator, repair, starter and fetch are hand-written for this page.
