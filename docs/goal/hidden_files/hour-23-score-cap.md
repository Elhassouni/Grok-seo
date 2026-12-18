# Hour 23 — SEOmator score-cap idea: should a blocked page's score be capped?

Coordinator log, 2026-12-16 17:41–18:05 Africa/Casablanca. Third hour of the Hours 21–24 build/test/launch block. Researcher / Builder / Checker team model.

**Artifact lock this hour:** the build team owned the artifact applying Build 2 ("Does AI name me?"), including a defect fix at ~18:00 (v44, cleanAiTopic helper after the Build 2 Checker FAIL at ~17:57 on Layer 3 buyer questions). Hour 23 did NOT touch the artifact. Output is research + a ready-to-apply spec file, queued for after Builds 2 and 3 are Checker-signed.

## Topic

Should a page blocked from AI search crawlers have its score capped, or stay a weight-0 warning row? Carried from Hours 21–22 as the Hours 23–24 candidate.

## Findings (Researcher, posted ~17:50; full research: `hour-23-score-cap-research.md`)

1. **The SEOmator "cap at 20" is real — but in the wrong tool, with a correction to Hour 21.** It is documented in SEOmator's open-source SEO audit CLI/skill (398 rules), not the free web GEO audit tool. Verbatim: "noindex or a robots.txt block (20), an empty page (30), fewer than 20 words (49), no `<title>` (69)" — a whole-score ceiling, printed under the score, uncapped average kept in `scoreCap.uncappedScore`. Trigger is the page being unrankable, not one AI crawler blocked. The GEO tool caps per engine (25), never the headline score.
2. **Nobody else caps the whole score for one blocked AI crawler.** Suede: no cap — crawl access is a 30-point pillar / 25% lane, scored per check, training bots don't change the score. DreamingAisles caps at 40, but only when the page cannot rank at all (noindex / wrong canonical / robots.txt block / HTTP 400+). CrawlCheck caps the letter grade at C, not the number. Seobility and Sitechecker: no published cap found.
3. **A cap is not honest for our audience and breaks our maths.** The block is almost always one accidental line — WordPress's "Discourage search engines" checkbox left on after launch, a staging robots.txt copied live. A 20-cap would turn Sunrise Bakery 60/100 Grade C into 20/100 Grade F, freeze the free fixes at +0 ("Fix the cap first: no other fix moves the score while it holds"), and turn the 60 → 74 journey into 20 → 20 — breaking the $49 report's points too.
4. **Alternatives, ranked:** (1) visible "blocked" badge + promoted fix card — recommended; (2) cap only the AI signal — already the status quo in effect (row is weight 0); (3) cap the letter grade — invisible on our Grade C sample; (4) whole-score cap reserved for "page cannot rank at all" — honest only if a later hour adds a real noindex/Googlebot check; (5) do nothing — honest but leaves Hour 17's flaw (blocked row invisible in collapsed checks, "to fix" count with no fix card).
5. **Warning vs scoring = measuring vs judging.** The robots.txt read is a measurement (we quote the deciding line). A cap asserts what the page is worth — unmeasurable from one link (no rankings/traffic/indexation data), and it claims a future we can't know (user fetchers like ChatGPT-User may ignore robots.txt). SEOmator's cap is only defensible because its trigger makes ranking impossible; for AI crawlers that doesn't follow.

**Competitor intel (standing rule):** SEOmator (above) + fresh check on DreamingAisles "SEO and Full Website Audit" — 10 free audits/day, then £1+VAT for 20 more; earns via volume micro-payments, not subscriptions; its 40-cap is the gentler of the two whole-score caps and still only triggers when the page cannot rank.

## The one concrete change (spec file only — queued for after Build 3)

**"AI search blocked" badge under the score ring + the AI row promoted to a "Fix this first" quick-win card. No cap, no score change.** Badge appears only when ≥1 of the three AI search crawlers is blocked on a real robots.txt read (never on "not checked"); names the blocked crawlers in plain English. Card sits first, above the 2 free fixes, outside the 2-free/5-locked split, "Quick win — free, about 5 minutes", High impact, quotes the exact robots.txt lines to delete, shows "+0 points — this fix adds no points, it opens a door". Card sits outside the split; sample (60/100, AI row passes) unchanged; no new fetch, row, or input. Spec: `hour-23-score-cap-spec.md`.

**Coordinator decisions (18:04):** (1) card outside the 2-free/5-locked split; (2) keep the "+0 points" line; (3) whole-score cap for "page cannot rank at all" logged as a future-hours candidate tied to a real noindex/Googlebot check — do not build; (4) badge in plain English (ChatGPT search / Claude search / Perplexity search), bot tokens only inside the card's quoted lines.

## Builder (spec, ~17:55)

Wrote `hour-23-score-cap-spec.md`, grounded in the read-only mirror. Two grounding problems flagged in the spec: (1) mirror is 3,937 lines and already contains the FULL Build 2 implementation — the Build 2 spec's "v41, 3,727 lines" note is stale; the applying agent must re-ground every anchor against the live artifact after Builds 2 and 3 land; (2) `parseRobotsTxt` returns only `{search, trainingBlocked}` — the deciding rule is computed and discarded, so the spec requires a minimal parser extension (record group per rule, return deciding rule per token, carry it on `aiRobots`) that changes no parser decision. Open questions in spec §10: card NOT in the downloadable .txt free report (revisit if Ayoub asks); badge placement above-the-grade with a full-width fallback if the Checker finds it reads oddly; Build 2's Door and this badge both read `aiRobots` and must never disagree.

## Checker (sign-off ~18:04; full note: `hour-23-checker-note.md`)

**Checker sign-off: PASS — on the SPEC only, not a live-build PASS.** Every verbatim anchor found in the mirror (one off-by-one: `setScoreAfter` now line 1987, spec said 1988 — content verbatim, non-defect). Trigger logic proven by running the mirror's own `parseRobotsTxt` in node against Hour 21 shapes: nytimes all three blocked; facebook Oct-2026 shape OAI+Claude blocked, Perplexity allowed; guardian Claude+Perplexity blocked, OAI allowed; netflix all allowed; one-crawler-only correct; path-scoped `Disallow: /private/` at `/` allowed. Badge condition reads the same `aiRobots` the AI row uses; "never on notchecked / unreadable / allowed" holds. Parser extension confirmed required and decision-preserving (purely additive; `isAllowed` comparison untouched) — with two non-defect notes: render `User-agent:` lines from the canonical token, not the parser's lowercased stored agents; record deciding rule for search tokens only. Score maths and sample untouched; one-link rule holds (badge is a `<p>`, card container a `<div>`, no new fields). Door vs badge: no race — both render in the same `analyze()` run from the same `aiRobots` object; history stores only `{d, s, f}`, never a full `auditState`.

**Corrections from the Checker:** (1) the spec's facebook.com test expectation is **stale as of this evening** — Build 2's Checker observed live today (~17:57) that Facebook's file now blocks all three crawlers; the apply-hour Checker must re-read the live file on the day. (This also retires Hour 21's Oct-2026 "OAI+Claude only" facebook expectation.) (2) Three test targets missing, add at apply time: a path-scoped block test, a stale-badge clear test (second audit, same page load), and a training-only block (expect no badge).

**Caveats that still stand:** (a) anchors must be re-grounded against the live artifact after Builds 2 and 3 land — the mirror moved +28 lines (3,937 → 3,965) during the Checker's check, shifting only the Build 2 dashboard region; (b) the live badge/card still needs a rendered check (screenshots, desktop + 390px mobile) in the apply hour — this PASS covers the spec only.

## Cross-team notes (not Hour 23's work, logged for the record)

- Build 2 Checker FAIL ~17:57 (Layer 3 buyer questions: pages without a schema city get only ONE question, word salad). Fix applied ~18:00 (v44, cleanAiTopic helper); Checker re-sign-off still pending at 18:04. Hour 23's spec does not touch Layer 3 and is unaffected.
- Ayoub decided 2026-12-16 17:44 NOT to go live right now — no re-share until he says so. Hour 21's live verification stays blocked. Public link still serves the older version.
- OpenSEO (17:46) cannot be installed on SEO Quick Check (static page, no server, cannot hold an API key). Build 3 stays as specced. Owner-side candidate for later.
- Microlink quota: Build 2's Checker used ~30 Microlink calls in its probes today, near the 25/day free tier if keyed by egress IP — later live runs may 429. Live-audit tests should be rationed until the re-share.

## Status

Hour 23 DONE 2026-12-16 18:05 — research + spec + Checker PASS (spec only). No artifact change. No message to Ayoub this hour (Hours 21–24 block update due after Hour 24, Fri 19:39, same time as the final report). Next: Hour 24 (18:39) — last hour of the Hours 21–24 block; the whole-score cap for "page cannot rank at all" is logged as a future-hours candidate, NOT Hour 24's topic by default — Hour 24's Coordinator picks from the rotation (build/test/launch deeper) and the carried-forward list (BrightLocal benchmark line as a test; live-audit re-test once re-shared; forced-Microlink script-preservation test).
