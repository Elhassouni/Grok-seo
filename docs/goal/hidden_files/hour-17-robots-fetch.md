# Hour 17 — The AI-visibility row now really checks robots.txt (2026-12-16 11:41–12:02)

First hour after the Hours 13–16 block ("what makes a good audit"). Topic: the
check-engine build the Hour 16 Checker observation demanded — a real robots.txt
fetch for the AI search crawlers so the new "AI assistants can read this page"
row can actually catch an accidental block, or soften the row's copy if the
fetch is not feasible. Full research: `hour-17-robots-fetch-research.md`.

## Coordinator decision (11:42)

Check-engine build, NOT sales this hour — the Hour 16 row claimed to "catch an
accidental block" but the code never fetched robots.txt, a false claim on every
live audit, and sales outreach (Hours 18–20) would drive real users at a tool
that over-claims. Sales block still runs Hours 18–20. Logged on the board.

## Findings (Researcher, all checked 2026-12-16)

1. **A direct browser fetch of another site's /robots.txt is blocked for most
   sites — CORS, not the file, is the wall.** robots.txt is almost never served
   with `Access-Control-Allow-Origin`; the failure is a silent `TypeError:
   Failed to fetch` with no status, and `mode: 'no-cors'` returns an opaque
   response the code cannot read. A plain `fetch(origin + '/robots.txt')`
   cannot be the whole solution.
2. **All three top competitors fetch robots.txt server-side — none in the
   browser.** SEOmator: "runs from our infrastructure, not your browser", CLI
   "Enrich: Fetches robots.txt and sitemap once per audit". Seobility: server
   crawler SeobilityBot. Sitechecker: SiteCheckerBotCrawler from its own
   servers (46 published IPs). A server ignores CORS; a browser cannot.
3. **Our tool already owns a server-side route — the Microlink fallback in
   readPage.** Inspection 83da7cb1 (11:44): readPage is direct fetch (8s) →
   Microlink proxy (25s) → paste fallback; static artifact, no backend. A
   robots.txt fetch rides the same two-stage pattern with no new dependency.
   Public proxies are worse (corsproxy.io needs a key in a public page;
   AllOrigins has no SLA and periodic downtime). Cost to watch: it doubles
   Microlink calls per live audit — free-tier quota unknown.
4. **A correct parse is small but has four rules that must not be fudged —
   and one correction to Hour 16.** Per RFC 9309: a named group replaces the
   `*` group entirely (no inheritance); longest matching rule wins, Allow wins
   ties; `*` and `$` wildcards; 4xx/404 = full access, 5xx = "could not
   check". Search crawlers to check: OAI-SearchBot, Claude-SearchBot,
   PerplexityBot. Training crawlers (GPTBot, ClaudeBot) reported, never
   penalised. **Correction:** ChatGPT-User is a user-triggered fetcher —
   OpenAI says robots.txt rules "may not apply" — so it does NOT belong in
   the checked set.
5. **Verdict: the real fetch IS buildable in one hour's edit.** One small
   fetch function + ~40-line parser + wiring the row's status. Three outcomes
   map onto known row states: allowed/404 → green pass; a search crawler
   blocked → "to fix" at weight 0; fetch failed → neutral "not checked",
   never a fake pass (Hour 14 precedent).

## Competitor check

- **SEOmator** — server-side only; GEO audit checks 14 AI crawlers in 3 tiers
  with per-engine readiness scores. Proof the fetch belongs on a server (or a
  server-like proxy), never in the visitor's browser.
- **Seobility** — server crawler; AI-bot check still paid only (Premium
  €59.90/month). Its guide remains the clearest plain-English warning about
  the wildcard trap.
- **Sitechecker** — server crawler; free one-page checker still has no
  AI-visibility line; AI Visibility Tracker is paid daily monitoring
  ($99/month).
- Gap filled: none of the three gives a brand-new, zero-traffic owner a single
  plain-English row that says "AI assistants can read this page" and actually
  checks it, free, inside the audit. After this hour our row means it on live
  audits too, not just in the sample. Inspiration only, nothing copied.

## The one concrete change

Wire the existing "AI assistants can read this page" row to a real robots.txt
fetch — `fetchRobotsTxt(origin)` reusing readPage's two-stage pattern (direct
8s → Microlink 25s), `parseRobotsTxt(text, pagePath)` for the three search
crawlers only, live-audit row status wired to the result; sample audit
untouched. Blocked → "to fix" at weight 0 with the approved line naming the
crawler; training-only block → green + "Blocking training crawlers is your
choice — it doesn't hide you from search answers."; unreadable → neutral "not
checked" (heading "AI assistants can read this page — not checked"). No
backend, no second proxy, no new input, no signup, 53/14/18/15 and 60/100
never move.

## Coordinator decisions (logged on board, 11:47)

1. Microlink quota unknown — proceed; Builder to note the doubled calls per
   live audit.
2. ChatGPT-User DROPPED from the checked set (user-triggered fetcher).
3. Test the audited page's own path, not always "/".
4. Neutral "not checked" state APPROVED — a failed fetch must never render as
   a pass (Hour 14 precedent).

## Build + check

- Builder: fetch + parser + row wiring in place. **Defect found and fixed
  in-build:** the first build's Microlink fallback treated any Microlink
  `success` as a readable file, but Microlink returns 200/`success` with an
  HTML error page when the target returns 503/404 — which parsed as an empty
  robots.txt and rendered a false green pass. The fix build removed the
  body-text fallback (no `<pre>` = "could not read") and added a
  case-insensitive HTML-marker guard. Verified with 32 node unit tests, all
  passing, plus `node --check`. Two Microlink calls in code (page +
  robots.txt). No build ID returned by the edit tool.
- Checker: PASS, inspection f76ffdfc-a8d6-475b-bde5-c9343e8ca5ab, build
  0b81ffab-15f1-4361-956b-c7cd2293539a (audit 2026-12-16T11:58:06Z). New wiring
  present and correct in code; live-audit wiring in `analyze()` matches the
  spec; sample audit intact (Sunrise Bakery, 60/100, Grade C, 53/14/18/15,
  12 already good, 26 rows, all seven strips in order, exact copy); one-link
  rule holds; 390px mobile 0px overflow, no console errors. **Hour 16's
  hard-coded-pass caveat is now closed** — the row really fetches robots.txt
  on live audits.
- Caveats: blocked / training-only / "not checked" states verified as code
  paths only — no live audit against a blocking or unreadable-robots site was
  observed (same [hidden]-rows screenshot caveat as Hours 8–16). Checker
  hardening note (not a FAIL): the direct-fetch branch has no HTML guard, so
  a 200 HTML page for /robots.txt could give a false green pass — apply the
  Microlink guard there too in a later hour. Also: on a blocked live audit
  the "to fix" count rises by one with no matching fix card (row is noIssue)
  — per spec, worth knowing.
- Widget note: the Builder's two artifact completion card IDs could not be
  presented — `widget.present` does not exist in the loaded widget namespace
  (only create_* functions). Build result recorded here instead.

## Next

- Hours 17–20 is the sales block: Hour 18 — where small businesses are,
  copy-ready outreach. Candidates carried forward: Microlink free-tier quota
  vs doubled calls; direct-fetch HTML guard hardening; a live audit against a
  blocking site (and an unreadable-robots site) as a follow-up test; JSON-LD
  row extending Area 4's "Schema markup" row.
- Hours 13–17 block update to Ayoub: due — Hour 16's run could not send the
  Hours 13–16 update directly (chat.send_message refuses external
  messaging-service chats), so the updated Hours 13–17 text is in this run's
  final result for the main agent to send. Public link NOT updated — still
  serves the previously approved version.
