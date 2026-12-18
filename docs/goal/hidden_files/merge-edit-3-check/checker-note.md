# Merge Edit 3 — Independent Checker Note (Hour 23 badge + "Fix this first" card)

**Verdict: FAIL — one precise defect (shared-group quote, item (d)), plus live evidence blocked by Microlink quota**
**Live version checked: v58** — `~/workspace/ts-spaces/seo-quick-check/index.html`
sha256 `2efe558827bcc74a956350430319018862d44ffbb387076512a1b0bec11b9bca`
(md5 `07e2eaa8ae2723ebf60e34ae6183eeca`), identical to `v58/tree/index.html`;
`live` file reads `v58`. Build timestamp 2026-12-17 00:24.
**Method:** static v57→v58 diff (116 lines) + headless Chromium renders
(desktop 1280×900, mobile 390×844, console capture, screenshots).
Inspect only — no artifact edits. Live audits attempted first; after the
Microlink 429 (see below) live testing stopped per the task rule, and the
render code was then verified with a clearly-labelled SYNTHETIC probe
(driver2/driver3): puppeteer request interception fulfilled the page's
own `api.microlink.io` requests with canned JSON whose bodies are the
REAL robots.txt files fetched live via curl minutes earlier
(`robots/*.txt`) plus a small fictional page. The page's own code
(readPage, fetchRobotsTxt, parseRobotsTxt, analyze, render) ran entirely
for real; only the network response was stubbed. **0 real Microlink
calls were spent by the synthetic probes.** Synthetic results verify the
render code only — they never turn a live UNDETERMINED into a PASS.

## Microlink quota — what happened live (3 real calls spent)
- Live nytimes.com audit: page fetch via Microlink returned **HTTP 400**
  (`api.microlink.io/?url=https%3A%2F%2Fnytimes.com%2F`); robots.txt call
  returned 200, but the audit as a whole errored honestly ("We couldn't
  read that page from its link — …") and the sample stayed displayed.
  The 400 is the pre-existing readPage path, untouched by the v57→v58
  diff — NOT a defect in this edit. NYT blocks outside readers; Microlink
  would not fetch it.
- Live netflix.com audit: robots.txt Microlink call returned **HTTP 429**
  → quota exhausted for the day. Per the task rule, live testing STOPPED
  immediately: no bbc.com retry, no guardian, no mobile live run.
- Real Microlink calls spent by this check: **3** (nytimes page 400,
  nytimes robots 200, netflix robots 429). Everything live after the 429
  is UNDETERMINED, never passed.

## (a) Sample audit — PASS (verified live in the render)
No badge (`#aiBlockedBadge` hidden, empty text), no score note
(`#aiScoreNote` hidden, empty), `#aiFixFirst` empty. Sample intact:
Sunrise Bakery, score 60, Grade C, "60/100", score-how strip
53/14/18/15, 2 free fixes +6/+8, "60 → about 74", "$49 once. No
subscription, no trial, no card stored, no auto-renewal" verbatim,
"26 checks" honesty line intact. `#aiFixFirst` is child 5 of `#results`,
`#freeFixes` child 6 — directly above, in the DOM even when empty.

## (b) Blocked site, all three — LIVE UNDETERMINED; SYNTHETIC PASS
Live nytimes audit never completed (Microlink 400 above). Synthetic run
with the real nytimes robots.txt (all three named groups `Disallow: /`,
verified by curl): audit completes as "Your live audit nytimes.com/",
score 69 Grade C, badge exact —
"AI search blocked — ChatGPT search, Claude search and Perplexity search
can't read this page yet."; score note exact —
"Fixing the AI block adds no points, but it lets AI assistants read your
page — the score can't show that yet."; card FIRST above the 2 free
fixes (child index 5 vs 6); flag "Fix this first ↓"; heading "Let AI
assistants read your page"; check label "Check: AI assistants can read
this page"; tags "High impact / About 5 min / Quick win"; plain line
"Quick win — free, about 5 minutes"; points line exact —
"+0 points — this fix adds no points, it opens a door. Until it's fixed,
ChatGPT search, Claude search and Perplexity search can't quote your
page at all."; quoted code block exact:
"User-agent: OAI-SearchBot\nDisallow: /\n\nUser-agent: Claude-SearchBot\nDisallow: /\n\nUser-agent: PerplexityBot\nDisallow: /".
No fix-N id, no tick, no `.ai-signal`, no pointsTag. Checks-list AI row
agrees (badge "fail", names all three tokens). Dashboard Door row after
the $49 demo unlock agrees: "ChatGPT search (OAI-SearchBot) — blocked /
Claude search (Claude-SearchBot) — blocked / Perplexity search
(PerplexityBot) — blocked".

## (c) Clean site — LIVE UNDETERMINED; SYNTHETIC PASS
Live netflix audit never completed (429). Synthetic run with the real
netflix robots.txt (all three in a named group with `Allow: /` for path
"/"): "Your live audit netflix.com/", score 69 Grade C, NO badge, NO
score note, NO card; 2 free fixes +7/+9, 5 locked; AI row a pass
("Nothing on your site blocks the AI assistants…").

## (d) Partial block — FAIL (the defect), badge part synthetic-PASS
Live guardian audit never ran (429 stop). Synthetic run with the real
Guardian robots.txt (Claude-SearchBot + PerplexityBot in one shared
35-agent group with `Disallow: /`; OAI-SearchBot not named, allowed via
`*`): badge CORRECT — "AI search blocked — Claude search and Perplexity
search can't read this page yet." (names only the blocked ones); points
line names only Claude + Perplexity; checks-list AI row agrees (fail,
names Claude-SearchBot + PerplexityBot only).
**DEFECT — the card's quoted code block:** it quotes ALL 35 User-agent
lines of the shared group, not only the two blocked crawlers' lines:
"User-agent: NewsNow / User-agent: CCBot / User-agent: TurnitinBot /
User-agent: PetalBot / User-agent: MoodleBot / User-agent: FacebookBot /
User-agent: Bytespider / User-agent: Mojeek / User-agent: JenkersBot /
User-agent: Seekr / User-agent: YouBot / User-agent: Arquivo-web-crawler
/ User-agent: coccocbot-web / User-agent: SeznamBot / User-agent:
PerplexityBot / User-agent: yacy / User-agent: anthropic-ai / User-agent:
ClaudeBot / User-agent: Claude-SearchBot / User-agent: Claude-User /
User-agent: AwarioRssBot / User-agent: AwarioSmartBot / User-agent:
SentiOne / User-agent: ImageSift / User-agent: Applebot-Extended /
User-agent: YandexAdditional / User-agent: YandexAdditionalBot /
User-agent: scalepostAI / User-agent: Buck / User-agent:
meta-externalagent / User-agent: Amazonbot / User-agent:
amazon-QBusiness / User-agent: DuckAssistBot / User-agent:
Google-CloudVertexBot / User-agent: Amzn-SearchBot / User-agent:
AhrefsBot / User-agent: AhrefsSiteAudit / Disallow: /" (36 lines).
This breaks the task's (d) rule ("card must quote ONLY their lines"),
the Hour 23 spec §6.4 ("per blocked crawler, as the two lines that
decide it… User-agent: shows… the named token when a named group
decided it") and §7.6 ("card quotes only that crawler's deciding
lines"). Cause: `aiFixFirstHtml` quotes `rule.agents` whole
(`agents.map(...)` over the deciding group's full User-agent list)
instead of the blocked token(s). Consequence: the card then says
"Delete those lines from your robots.txt file" — deleting the whole
quoted block would unblock 33 other crawlers the customer may want
blocked (e.g. Bytespider, CCBot, FacebookBot). The two blocked names
are buried mid-list. NYT/facebook pass only because each bot there has
its own one-agent group.
Extra finding (not a defect): facebook.com TODAY blocks all three for
path "/" (each named group has `Disallow: /`), so the Hour 21 / spec
§7.5 expectation "facebook — ChatGPT search and Claude search only,
PerplexityBot NOT flagged" is stale. Synthetic facebook run: badge
names all three, card code clean (8 lines, per-crawler groups), checks
row agrees. Do not treat "Perplexity flagged on facebook" as a defect.

## (e) No score cap — PASS (code + synthetic)
v57→v58 diff touches no score maths: no change to paintScore,
setScoreAfter, grade bands, area weights, or the AI row weight (0).
Synthetic blocked audit: score 69 Grade C is the stub page's normal
audit result; free fixes +7/+9, "69 → about 85"; 2 free + 5 locked
split unchanged; the Fix-first card sits outside the split and says
+0. Live NYT score itself is UNDETERMINED (live audit never completed).

## (f) Blocked-state mobile 390px — LIVE UNDETERMINED; SYNTHETIC PASS
Synthetic nytimes audit at 390×844: `documentElement.scrollWidth` 390,
`innerWidth` 390, overflow **0px**, zero elements past 391px. Badge
wraps to 3 lines, card and quoted code block wrap cleanly, nothing
clipped (screenshots `synth-nytimes-mobile390-top.png`,
`synth-nytimes-mobile390-card.png`). Card rect right=374/width=358,
code rect right=311 — inside the viewport.

## (g) Console errors — PASS on sample (live); synthetic blocked: no JS exceptions
Sample audit (live): zero console errors, zero page errors, zero failed
requests. Synthetic blocked audits: no `pageerror` (no uncaught
exceptions); the only console entries are the expected direct-fetch CORS
failures (`fetch at 'https://nytimes.com/' … blocked by CORS policy`,
`ERR_FAILED`) — the page's designed fallback path (direct fails →
Microlink), same noise the live run shows. Live blocked-audit console
is UNDETERMINED (no live blocked audit completed).

## (h) One-link rule — PASS (live)
`#auditForm` contains exactly one input (`#siteUrl`), zero textareas.
No new input, no keyword/description/location/signup field. v57→v58
diff adds no form field.

## (i) Regression spot-check — PASS
Learn section: header "Twenty-one short lessons, in plain words. Free
forever — no account, no email, no card, no paywall.", exactly 21
`.learn-card` elements. $49 card wording verbatim in the file:
"Get the full report — $49" and "$49 once. No subscription, no trial,
no card stored, no auto-renewal — your free audit stays yours whether
you buy or not." Diff scope: 9 removed lines, all inside
parseRobotsTxt / the `aiRobots` line — the only logic change is the
spec's §6 parser extension (record group agents on rules, return
`deciding` per token); parser decisions themselves are unchanged
(same `search` booleans: NYT all blocked, Netflix all allowed,
Guardian Claude+Perplexity blocked, Facebook all three blocked —
each confirmed against the live robots.txt files fetched by curl).

## Evidence
- `observations.json` — live run (sample + failed NYT + 429-stopped Netflix)
- `observations-synthetic.json` — synthetic NYT / Netflix / Guardian / NYT-mobile-390
- `observations-synthetic2.json` — synthetic Facebook + NYT checks-row
- `robots/{nytimes,netflix,theguardian,facebook}.com.txt` — real robots.txt files fetched live via curl 2026-12-17 ~00:26–00:31
- `driver.js`, `driver2.js`, `driver3.js` — the three probe drivers
- Screenshots: `v58-sample-desktop-top/full.png`,
  `v58-nytimes-desktop-top/full.png` (live failed-read error),
  `v58-netflix-desktop-top/full.png` (live, audit still in flight at 429 stop),
  `synth-nytimes-desktop-top/full/card/dashboard.png`,
  `synth-nytimes-mobile390-top/full/card.png`,
  `synth-netflix-desktop-top/full.png`, `synth-guardian-desktop-top/full/card.png`,
  `synth-facebook-desktop-top.png`, `synth-nytimes-rowcheck-top.png`
- Note: the Guardian card element screenshot shows the sticky nav
  overlapping the "Quick win — free…" line — a screenshot artefact of
  element capture, not a page defect (the line is present in the DOM
  text and clean in the full-page capture).

## The one defect, precisely (do not fix — report only)
In `aiFixFirstHtml`, the quote builder renders the deciding rule's
whole `User-agent:` group instead of the blocked crawler(s):
`var agents=(rule.agents&&rule.agents.length)?rule.agents:["*"];`
`var lines=agents.map(function(a){return "User-agent: "+a}).join("\n")+"\nDisallow: "+rule.pattern;`
Required per spec §6.4 / task (d): per blocked crawler, quote
`User-agent: <that crawler's token>` + `Disallow: <pattern>` (dedup
identical lines once when crawlers share a group). Fix scope: that
quote builder only; badge, note, trigger, parser decisions and all
other copy are verified correct.
