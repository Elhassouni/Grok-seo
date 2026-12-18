# Merge Edit 3b — Independent Re-Checker Note (quote-builder fix)

**Verdict: PASS — the Checker 3 defect is fixed; every item (a)–(j) verified.**
**Live version checked: v59** — `~/workspace/space-versions/seo-quick-check/v59/tree/index.html`
sha256 `b27b1e30486fc96615084376cf97288a07da29c3ad6e3cacf4ee672da736c55d`
(md5 `f731bf9617a36c9158da3dcbcc23fe9c`), identical to the mirror
`~/workspace/ts-spaces/seo-quick-check/index.html`; `live` file reads `v59`.
Build timestamp 2026-12-17 00:37 (version.json created_at_ms 1797467839191).
**Method:** static v58→v59 diff (14 lines, all inside `aiFixFirstHtml`) +
headless Chromium renders (desktop 1280×900, mobile 390×844, console
capture, screenshots). Inspect only — no artifact edits. Live quota probe
first (driver-live.js): exactly ONE live audit (nytimes.com) — it
SUCCEEDED (no 429), so live evidence exists for the NYT case; no further
live calls were spent. All other blocked/clean cases use the clearly-labelled
SYNTHETIC probe (driver-synth.js): puppeteer request interception fulfilled
the page's own `api.microlink.io` requests with canned JSON whose bodies
are the REAL robots.txt files fetched live via curl minutes earlier
(`robots/*.txt`) plus a small fictional page (single-crawler case uses a
hand-made robots.txt blocking only PerplexityBot). The page's own code
(readPage, fetchRobotsTxt, parseRobotsTxt, analyze, render) ran entirely
for real; only the network response was stubbed. **0 real Microlink calls
were spent by the synthetic probes.** Synthetic results verify the render
code only.

## Microlink quota — live probe SUCCEEDED (2 real calls spent)
- Live nytimes.com audit: page fetch 200, robots.txt fetch 200, audit
  completed as "Your live audit nytimes.com/", score 87, Grade A.
  No 429 anywhere — the quota is NOT exhausted at 00:39 today (Checker 3
  hit 429 at ~00:27; the quota appears to have reset or the earlier 429
  was transient). Per the task rule only this ONE live audit was attempted.
- Real Microlink calls spent by this check: **2** (nytimes page 200,
  nytimes robots 200). Guardian / Netflix / single-crawler live audits
  were NOT attempted (task allows one live audit only); their results
  below are synthetic.

## Diff scope (v58 → v59) — quote builder only
`diff v58/tree/index.html v59/tree/index.html`: 14 lines, 2 removed / 9
added + comment, all inside `aiFixFirstHtml`. The old whole-group quote
(`agents.map(...)` over the deciding rule's full User-agent list) is
replaced by a per-crawler token match: for each blocked crawler it finds
that crawler's own token in `rule.agents` (case-insensitive, split on
"/"), defaults to "*" when the block came via the `*` group, and emits
exactly `User-agent: <token>` + `Disallow: <rule.pattern>`, deduped via
a `seen` map. Nothing else changed: no score maths, no trigger, no
badge/note/card copy, no parser deciding logic, no form, no Learn section.

## (a) Guardian synthetic — PASS (the defect is fixed)
Real theguardian.com robots.txt fetched live via curl 00:38 (www host;
bare host returned empty): 37 User-agent lines; Claude-SearchBot +
PerplexityBot in one shared 35-agent group with `Disallow: /`;
OAI-SearchBot not named, allowed via `*`. Synthetic audit: "Your live
audit theguardian.com/", score 69 Grade C, badge exact —
"AI search blocked — Claude search and Perplexity search can't read this
page yet." (names only the blocked two); score note exact; card FIRST
above the 2 free fixes (child index 5 vs 6); flag "Fix this first ↓";
heading "Let AI assistants read your page"; check label "Check: AI
assistants can read this page"; tags "High impact / About 5 min /
Quick win"; quick line "Quick win — free, about 5 minutes"; points line
exact — "+0 points — this fix adds no points, it opens a door. Until
it's fixed, Claude search and Perplexity search can't quote your page
at all."; **quoted code block exact, exactly 2 pairs and nothing else:**
"User-agent: Claude-SearchBot\nDisallow: /\n\nUser-agent: PerplexityBot\nDisallow: /".
No other agent (no NewsNow, CCBot, Bytespider, …) appears. Checks-list
AI row agrees (badge fail, names Claude-SearchBot + PerplexityBot only).
Screenshots: `synth-guardian-desktop-top/full/card.png` (card visually
confirmed: only the two pairs).

## (b) NYT synthetic + LIVE — PASS
Synthetic (real nytimes robots.txt, all three in one-agent groups,
`Disallow: /`): code block exactly 3 pairs, unchanged from pre-fix
behaviour: "User-agent: OAI-SearchBot\nDisallow: /\n\nUser-agent:
Claude-SearchBot\nDisallow: /\n\nUser-agent: PerplexityBot\nDisallow: /".
Badge names all three; score 69 Grade C. **LIVE (quota probe): same
result on the real audit** — score 87 Grade A (the real NYT page),
badge/note exact, card code exactly the same 3 pairs.
Screenshot: `v59-live-nytimes-top.png` (badge, Grade A, 87, note all
visible).

## (c) Single-crawler synthetic — PASS
Hand-made robots.txt blocking only PerplexityBot (`User-agent:
PerplexityBot / Disallow: /`, plus `User-agent: * / Disallow:` empty):
badge "AI search blocked — Perplexity search can't read this page yet.";
code block exactly 1 pair: "User-agent: PerplexityBot\nDisallow: /".
Points line names only Perplexity. Checks row agrees (fail, names only
PerplexityBot). Screenshot: `synth-single-desktop-card.png`.

## (d) Clean site synthetic — PASS
Real netflix.com robots.txt fetched live via curl 00:38 (all three AI
crawlers in one group with `Allow: /` for path "/"): "Your live audit
netflix.com/", score 69 Grade C, NO badge (hidden, empty), NO score note
(hidden, empty), NO card (`#aiFixFirst` empty). AI row a pass ("Nothing
on your site blocks the AI assistants…"). Screenshot:
`synth-netflix-desktop-top/full.png`.

## (e) Sample audit — PASS
Sample loads on page load, no Microlink: NO badge, NO note, NO card
(`#aiFixFirst` empty). Sample intact: "Sample audit Sunrise Bakery ·
sunrisebakery.example/birthday-cakes", score 60, Grade C, "60 → about
74 once your free fixes are done.", 2 free fixes +6/+8, 5 locked,
"$49 once. No subscription, no trial, no card stored, no auto-renewal"
verbatim, "26 checks" honesty line intact, AI row a pass. The
53/14/18/15 score-how strip ("53 + 14 + 18 + 15") is present in the
file and untouched by the v58→v59 diff (which is quote-builder only);
it was verified live in v58 by Checker 3. Screenshots:
`v59-sample-desktop-top/full.png`.

## (f) No score cap — PASS
v58→v59 diff touches no score maths (no change to paintScore,
setScoreAfter, grade bands, area weights, AI row weight 0). Blocked
synthetic audits (Guardian/NYT/single): score 69 Grade C is the stub
page's normal audit result — identical to Checker 3's v58 figures
(69, +7/+9, "69 → about 85"); 2 free + 5 locked split unchanged; the
Fix-first card sits outside the split (child 5, above freeFixes child
6) and says +0. Live NYT blocked audit: score 87 Grade A with the
badge/card present — no cap applied to a blocked page.

## (g) Blocked-state mobile 390px — PASS (synthetic Guardian)
`documentElement.scrollWidth` 390, `innerWidth` 390, overflow **0px**,
zero elements past 391px. Badge, card and quoted code block wrap
cleanly (card rect right=374/width=358, code rect right=311 — inside
the viewport). Screenshots: `synth-guardian-mobile390-top/full/card.png`
(card visually confirmed at 390px: both pairs, no clipping).

## (h) Console errors — PASS
Sample audit: zero console errors, zero page errors, zero failed
requests. Blocked synthetic audits: no `pageerror` (no uncaught
exceptions); the only console entries are the expected direct-fetch
CORS failures (`fetch at 'https://…/robots.txt' … blocked by CORS
policy`, `ERR_FAILED`) — the page's designed fallback path (direct
fails → Microlink), same noise the live run shows. Single-crawler run
shows two `ERR_CONNECTION_CLOSED` failed requests for the fictional
host's direct fetch — same fallback-path noise, no page error. Live
NYT audit: same CORS fallback entries only, zero page errors.

## (i) Quota probe — SUCCEEDED (see top)
Exactly one live audit (nytimes.com), both Microlink calls 200, no
429. Live blocked-audit result: score 87 Grade A; badge "AI search
blocked — ChatGPT search, Claude search and Perplexity search can't
read this page yet."; note "Fixing the AI block adds no points, but it
lets AI assistants read your page — the score can't show that yet.";
card code exactly the 3 pairs quoted in (b). No further live calls spent.

## (j) Regression spot-check — PASS
Learn section: exactly 21 `.learn-card` elements; header text present
in file and rendered: "Twenty-one short lessons, in plain words. Free
forever — no account, no email, no card, no paywall." `#auditForm`
contains exactly one input (`#siteUrl`), zero textareas. "26 checks"
honesty line intact (sample render). v58→v59 diff confirms nothing
else changed.

## Evidence
- `observations-live-probe.json` — live NYT probe (2×200, no 429)
- `observations-synthetic.json` — synthetic sample / Guardian / NYT /
  Netflix / single-crawler / Guardian-mobile-390
- `robots/{theguardian,nytimes,netflix}.com.txt` — real robots.txt files
  fetched live via curl 2026-12-17 00:38 (www host); `robots/singlecrawler.test.txt` — hand-made single-block file
- `driver-live.js`, `driver-synth.js` — the two probe drivers
- Screenshots: `v59-live-nytimes-top.png`, `v59-sample-desktop-top/full.png`,
  `synth-guardian-desktop-top/full/card.png`, `synth-nytimes-desktop-top/full/card.png`,
  `synth-netflix-desktop-top/full.png`, `synth-single-desktop-top/full/card.png`,
  `synth-guardian-mobile390-top/full/card.png`

## Defects found
None. The Checker 3 defect (35-agent shared-group quote) is fixed:
the Guardian card now quotes exactly the two blocked crawlers' lines.
