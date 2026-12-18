# Build 2 prep — "AI assistants can read this page" row diagnosis

Date: 2026-12-16 17:33–17:40. Diagnosis only — the artifact was NOT edited.
Mirror read: `~/workspace/ts-spaces/seo-quick-check/index.html` (v41, Build 1 + Hour 21 guard fix; syntax re-checked `node --check` OK).

## Root cause (one sentence)

The row never rendered in Hour 21's browser tests because those tests ran
against the public link, which serves a build from before Hour 16 that
contains no AI row at all — not because of any defect in the current build's
wiring.

## Evidence

- Hour 21's own log (`hour-21-robots-hardening.md`) records the tell: the
  public link's fresh-load sample scored **35 with 16 checks** (5 to fix /
  6 to improve / 5 already good), while every sprint-era sample is
  **Sunrise Bakery 60/100, Grade C, 26 rows, 53/14/18/15**. A build whose
  sample predates Hour 16 cannot render a row added in Hour 16.
- Hour 21's log already concluded this: verification BLOCKED, not a build
  FAIL; the Checker's code verification of the current build (PARTIAL PASS,
  inspection dc531cfb, build d633f3d7) stands.
- In the current mirror the row is **unconditional**. `analyze()` adds
  exactly one AI row on every call (lines 2344–2366):
  - live + `robots.state === "unreadable"` → "AI assistants can read this
    page — not checked" (line 2345), `noIssue=true`;
  - live + `robots.state === "ok"` → pass or fail from
    `parseRobotsTxt()` (lines 2346–2363), `noIssue=true` on fail;
  - anything else (robots missing/404, sample, pasted code) → pass with
    the Hour 16 copy (line 2365). A 404 is a pass per RFC 9309 (no file =
    full access), which is the correct behaviour for a brand-new site.
- The live submit handler passes the robots result in (lines 3526–3529):
  `Promise.all([readPage(url), fetchRobotsTxt(origin)])` →
  `analyze(res[0], url, …, true, false, res[1])`. `fetchRobotsTxt` resolves,
  never rejects (lines 3384–3431), so the robots argument is always present
  on a live audit.
- The render loop filters nothing (lines 3229–3233): every check in every
  group is rendered; `notchecked` rows render as a `.not-measured` block
  (line 3230). No count limit, no collapse rule on rows.
- The regrouping pass (lines 2447–2453) does not move the row: none of its
  regexes match "AI assistants can read this page", so it stays in Area 1
  ("What Google reads on your page").

## Candidate causes — checked one by one

| Candidate | Verdict |
|---|---|
| `add()` sits in a sample-only branch | No. It is in shared `analyze()`; the `else` branch covers sample, paste and missing-robots. |
| Row added only on a certain fetch outcome | No. All three live states (ok / unreadable / missing) add a row. |
| Label matches a regrouping regex and gets moved/hidden | No. Regroup regexes at 2447–2453 do not match the label; it stays in Area 1. |
| Live path returns early before reaching it | No. No `return` between the noindex row (2338–2339) and the AI block; `analyze()` runs to render. |
| Row rendered but filtered by a count/collapse rule | No filter exists. Caveat only (below): the whole check list sits inside a collapsed `<details>` — see "Visibility caveat". |
| Robots fetch failure skips the row | No. Failure resolves to `{state:"unreadable"}` and renders the "not checked" row, never a skip and never a fake pass. |

## Visibility caveat (not the Hour 21 cause, but real)

The check list lives inside `<details class="fold-block" id="checksFold">`
(line 1366) with **no `open` attribute** — collapsed by default. The AI row
is inside "Detailed checks", so a visitor who never opens the fold never
sees it. Hour 21's checker did open it (they counted two rows in section 1
on the stale build), so this did not cause the Hour 21 observation. For
Build 2 this matters because the dashboard AI checker is the hook: the
dashboard block itself is outside the fold, so the AI result will be
visible even with the fold closed. No change to the fold is in scope for
Build 2 unless Ayoub asks.

## The fix (no wiring change needed)

There is **no code fix to the row's wiring** — it is correct in the mirror.
The fix is deployment + re-verification:

1. **Re-share the current build (v41) through a new user-approved public
   share.** The public link is the stale build; until Ayoub approves a
   re-share, no live test can see the row. Do not re-share without his yes.
2. **Re-run the Hour 21 live audits against the re-shared link** and
   confirm the row renders in each expected state:
   - nytimes.com → "to fix" (all three crawlers blocked by name);
   - facebook.com → "to fix" (OAI-SearchBot + Claude-SearchBot via `*`);
   - theguardian.com → "to fix" (Claude-SearchBot + PerplexityBot);
   - netflix.com → green pass (named `Allow: /` for all three);
   - bbc.com → "to fix" (OAI-SearchBot blocked);
   - non-existent domain → "not checked" (no fetch error, no audit error);
   - a small-business site with a clean robots.txt (e.g. flourbakery.com)
     → green pass.
   Checker must observe the row on a real link before signing off Build 2.
3. **Do not re-fetch robots.txt.** The live handler already fetches it once
   per audit (line 3527); a second fetch would double Microlink calls
   (free tier: 25/day — see Hour 21 log) for no new information.

## What Build 2 must add so the dashboard can reuse the row

Today the robots outcome is computed inside `analyze()` (lines 2349–2351)
and then thrown away — only the rendered row keeps it. Build 2's dashboard
block needs the same result without a second fetch, so the Build 2 edit
must persist it at analyze time, e.g. on `auditState` (defined line 2762,
already carries `name` and `topic`):

- In the live `state === "ok"` branch: store
  `auditState.aiRobots = {state:"ok", blocked:[…names…],
  trainingBlocked:bool}`.
- In the live `state === "unreadable"` branch: store
  `{state:"unreadable"}`.
- In the `else` branch (missing/404, sample, paste): store
  `{state:"allowed"}` — 404 means full access, and the sample/paste
  audits keep their existing green pass.
- `renderDashboard()` then reads `auditState.aiRobots` for the "Can AI
  assistants read this page?" line. No new fetch, no new input, no server.

## Build 2 spec (folded in from `build-1-2-3-specs.md`)

- **Placement:** new block inside the dashboard (`#dashBody`, rendered by
  `renderDashboard()`), directly AFTER the Build 1 history block. Free in
  the dashboard, included in the $49 once — not a separate charge, $49 card
  wording unchanged.
- **What it shows:** 3–5 questions a buyer would ask, built from what the
  page already auto-detects — business name, topic and city
  (`auditState.name`, `auditState.topic`; city detection already exists in
  the page). Sample: "Where can I buy fresh bread in Austin?", "Best bakery
  in Austin for birthday cakes?", "Is there a bakery near me that makes
  fresh pastries every morning?", "Sunrise Bakery Austin — what do they
  sell?", "Where can I order a birthday cake in Austin?" If name/topic/city
  cannot be detected, fall back to generic questions built from the page's
  own words and say so.
- **Honest mechanism (the hard rule):** this static page cannot ask
  ChatGPT, Claude or Perplexity anything, and no AI assistant reports back
  to it. Never show a made-up "AI named you / didn't name you" result.
  Each question row shows what can honestly be checked from this page,
  stamped with the date checked:
  - **Can AI assistants read this page?** — the reused Hour 17 robots.txt
    result (see above). Pass = "AI assistants are allowed to read this
    page." Blocked = "AI assistants are blocked from reading this page —
    fix robots.txt first."
  - **Does the page give an AI assistant the facts to answer this?** — per
    question, check the page text for the facts the question needs (name
    present, what it sells, where it is): "Your page says this clearly" /
    "Your page doesn't say this yet" / "Your page hints at it but doesn't
    say it plainly".
  - **Who is named instead?** — we cannot know. Say so: "We can't see
    what AI assistants actually answer — they don't report back to this
    page. To see the real answer, ask the question yourself in ChatGPT or
    Perplexity."
  - **Date checked:** every run stamps the run-time date ("Checked 16 Dec
    2026"); a "Check again" button re-runs the checks and updates the
    stamp. Optionally store the last-checked date in localStorage under
    `sqc-ai-check-v1`, per URL — same "saved on this device" rule as
    Build 1, no server.
  - One plain line under the block: "This checks what your page gives AI
    assistants to work with. It doesn't ask an AI assistant — no tool on
    this page can do that, and we won't pretend it did."
- **Never invent** an AI mention, a named competitor, a made-up answer,
  a search volume or a score.
- **Style:** warm only, reuse the `.history-block`-style card, coral /
  marigold / teal, no new colours. One link box only; Sunrise Bakery
  60/100 Grade C sample; 2 free fixes +6/+8; 9 Learn SEO lessons stay;
  390px mobile clean; no public re-share.
- **Checker sign-off for Build 2:** 0px overflow at 390px; no console
  errors; Build 1 history intact; 3–5 questions from the audited site's
  own name/topic/city; every row date-stamped and "Check again" updates
  the stamp; no invented AI mention anywhere; plain-words limit line
  present; **the AI row renders on a real link first** (the re-verification
  in step 2 above); $49 wording, sample score, free fixes, all sections
  unchanged.
