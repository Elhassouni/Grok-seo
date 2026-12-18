# Hour 16 — A real AI-visibility check row (2026-12-16 10:41–11:00)

Last hour of the Hours 13–16 block ("what makes a good audit"). Topic: the
check-engine work the Hour 15 strip deferred — a real AI-visibility check row
in the audit (robots.txt AI-crawler access and/or JSON-LD matching the visible
text). Full research: `hour-16-ai-visibility-research.md`.

## Findings (Researcher, all checked 2026-12-16)

1. SEOmator's rule book splits the AI-crawler check into "search" (scored)
   and "training" (reported, never penalised). Its CLI (7.0.0) has 13 AI/GEO
   rules at 2% weight, including `geo-ai-bot-access`: "Citation crawlers stay
   allowed; training crawlers such as GPTBot are reported and not penalised",
   and `geo-schema-drift`: "JSON-LD matches visible content". Its GEO audit
   tool checks 14 crawlers in 3 tiers; Tier 1 (GPTBot, OAI-SearchBot,
   ChatGPT-User, ClaudeBot, PerplexityBot) decides whether you exist in AI
   search; Tier 3 is training-only, where blocking is a legitimate choice.
2. Seobility's own guide (updated 12 days ago) says keep AI search crawlers
   allowed — "OAI-SearchBot, Claude-SearchBot and PerplexityBot decide whether
   AI assistants can link to your pages". The trap is the wildcard group:
   unnamed bots follow `User-agent: *`, so one stray `Disallow: /` shuts
   every AI assistant out. About 36% of sites blocking GPTBot did so via
   Cloudflare's managed robots.txt (Growth Memo/AirOps, Nov 2026).
3. For a brand-new site the honest result is a pass — no robots.txt means
   everything is allowed. RFC 9309: a 404 on /robots.txt means a crawler "may
   assume that it has full access to all URLs on the site". 2025 Web Almanac:
   13% of robots.txt requests return 404. "A missing file is not a problem to
   fix; it is the most permissive possible state." A missing file must never
   be shown as a missing fix.
4. JSON-LD has to agree with what visitors see, but "no JSON-LD at all" is
   normal for a brand-new site, not a fail. Google: "Don't mark up content
   that is not visible to readers of the page." A mismatch can bring a
   structured-data manual action (loss of rich-result eligibility, no ranking
   effect). FAQ rich results stopped appearing 7 May 2026. The JSON-LD diff
   partly overlaps the existing Area 4 "Schema markup" row, so it belongs as
   a later extension, not in this row.
5. Weight 0 is the right call — competitors and our own Hour 14 precedent
   agree. Suede SEO gives 5 points per crawler-access check but its training
   crawlers "never change the score"; SEOmator reports unmeasured checks at
   weight 0; our Hour 14 row did the same. For Sunrise Bakery the row passes,
   so points would inflate 60/100 for doing nothing. "Readiness is not
   visibility." OpenAI (checked 13 Dec 2026): sites opted out of
   OAI-SearchBot "will not be shown in ChatGPT search answers" — why a
   blocked state matters even at weight 0.

## Competitor check

- **SEOmator** — five GEO checks in the free audit; CLI splits search
  crawlers (must stay allowed) from training crawlers (reported, never
  penalised); GEO audit tool checks 14 crawlers in 3 tiers. Still scores
  llms.txt as a check even though Google ignores the file.
- **Seobility** — AI-bot robots.txt check and AI visibility tracking are paid
  only (Premium €59.90/month); its guide is the clearest plain-English
  explanation of the three — and it is a guide, not a line in the audit.
- **Sitechecker** — free one-page checker still has no AI visibility; AI
  Visibility Tracker is paid daily monitoring ($99/month, 14-day trial).
- Gap filled: none of the three gives a brand-new, zero-traffic owner one
  plain-English row inside the audit itself saying "AI assistants can read
  this page" with the honest default (no robots.txt = allowed, a pass, not a
  missing fix). Our row says it free, in plain words, in the check list.
  Inspiration only, nothing copied.

## The one concrete change

One real check row, not a strip, in Area 1 "What Google reads on your page"
(53 points), directly after row 1 "No 'noindex' block". Exact copy, our own
words: heading "AI assistants can read this page"; line "Nothing on your site
blocks the AI assistants that answer search questions, so ChatGPT, Claude and
Perplexity can all read this page. A brand-new site usually has no robots.txt
file at all — that means everything is allowed, and this row is here to catch
an accidental block." Status already good (green), weight 0 — no points added
or taken; 53/14/18/15 and 60/100 unchanged; row count 25 → 26; "already
good" 11 → 12. No fifth area, no strip this hour.

## Coordinator decisions (logged on board, 10:50)

1. JSON-LD-vs-visible-text row: later hour, extending Area 4's "Schema
   markup" row — one change per hour; the door check is the more valuable
   row for a brand-new site. Candidate for a Hours 17–20 build/test hour.
2. Blocked-state behaviour: the row flips to "to fix" when a real site blocks
   an AI search crawler — a block is a real, fixable problem — but stays
   weight 0, costing no points. Recorded for the check-engine build hour.
3. robots.txt-is-a-request caveat: later hour's honesty note; keep the line
   clean this hour. The Hour 15 strip already says the score checks whether
   assistants are "allowed in", not whether they actually get in.

## Build + check

- Builder: new row in place, exact copy, status already good (green), weight
  0; the `add()` helper changed from `weight||5` to
  `weight===undefined?5:weight` so 0 is honoured (no other row affected — all
  existing weights are non-zero). Build
  61e57bcf-2b6d-4033-a11d-05b29edc2ade. No fifth area, no strip, no new
  inputs, one-link rule holds.
- Checker: PASS, inspection 995215b4-07c0-46a1-adb7-0200c536770a (audit
  2026-12-16T10:57:55Z). New row verbatim in the right place (Area 1, row 2
  of 12), "already good" 11 → 12, visible rows 25 → 26, sample audit intact
  (Sunrise Bakery, 60/100, Grade C, 53/14/18/15 unchanged), all seven strips
  intact in order, one-link rule holds, 390px mobile 0px overflow, no console
  errors.
- Caveats: row confirmed via rendered DOM text, not a pixel screenshot — same
  caveat as Hours 8–15; live-browser scrolled crop remains the suggested
  follow-up. **Checker observation (important): the row is hard-coded pass —
  the code never fetches robots.txt, so on a live audit of a site that blocks
  AI assistants the row would still report pass, and its copy describes a
  detection the code does not perform.** Weight 0 means it can never move any
  score, and the sample-audit result is exactly as specified — PASS with a
  recorded caveat, not FAIL. The check-engine build hour (Coordinator
  decision 10:50) should implement the real robots.txt fetch for the AI
  search crawlers, or the copy should be softened. This is the priority
  candidate for Hour 17.

## Next

- Hours 13–16 block complete. The 4-hour block update to Ayoub is due after
  this hour (WhatsApp, short, with a screenshot when the tool changes).
- Hour 17 (first hour of the Hours 17–20 sales block) candidate: the
  check-engine build — a real robots.txt fetch for AI search crawlers so the
  new row can actually catch an accidental block, or soften the row's copy.
  Alternative per the plan rotation: sales (where small businesses are,
  copy-ready outreach). Coordinator to decide at Hour 17 start.
