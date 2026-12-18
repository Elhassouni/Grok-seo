# Hour 28 — What makes a good audit, deeper + eighth strip (live build)

**Date:** 2026-12-16, run 22:41–22:52. **Block:** Hours 25–28, fourth hour (new rotation cycle, competitors deeper).
**Topic:** "What makes a good audit, deeper — what the best audits measure, show and leave out, and what a brand-new site owner actually needs from one".

## Researcher findings (full research: `hour-28-audit-quality-research.md`)

1. **The best audits measure in a strict order — and the order is the product.** siseo.io (updated 16 Dec 2026): eight areas in order, then "rank what you find by what it blocks." draviks.com (19 Oct 2026): a real audit answers what's stopping traffic, which fixes matter most for the effort, what first/second/third. Our tool already measures in this order (53/14/18/15) but never says the order out loud — a new owner sees 26 rows and can't tell the indexing row outranks the alt-text row.
2. **What the best audits leave out is as deliberate as what they include — Google names the skip list.** siseo.io "What you can skip": FID (replaced by INP, Mar 2024), FAQ/HowTo rich results (FAQ stopped 7 May 2026), meta keywords, word counts, heading counts, llms.txt as a requirement — and "scores that claim to show how Google rates you. Google says no outside tool has access to its ranking or AI systems, ours included. A tool's score is its own measure." Our tool never tells the owner which warnings to leave alone, and never says its score is its own measure, not Google's.
3. **The best audits show a short prioritised plan, not the full export.** draviks.com: "a short, prioritized list of fixes tied to business impact, not a 90-page export." AllureSEO (26 days ago): every finding must answer what's wrong, why it matters, who fixes it, how hard. Our tool already has the short plan; the gap is underneath — the 26 check rows are all shown at equal weight, with no severity tier.
4. **A brand-new site owner needs the audit to admit what it cannot know.** "Over 90% of indexed web pages receive zero organic traffic" (theseoengine.com). siseo.io: pages with too few visits fall back to site-wide figures or lab-only speed — the same honesty our tool already shows with its "not measured" speed label. digitalvidya.com (24 days ago): save today's numbers as the baseline when there is no traffic to report.
5. **The honest check-count lesson: show exactly how many checks ran — never borrow a bigger number.** Templates brief (GitHub trends): IMVASA "210 checks", Shipwork "83 checks". siseo's free scan: "244 checks… shows your score and top three fixes" in ~2 minutes, no sign-up. SEOmator is the warning: confusing counts (172/251/398). Our tool runs 26 check rows on the sample and never states that number anywhere.

**Competitor check:** Semrush (the one, NEW) — Site Audit 140+ checks, Errors/Warnings/Notices feeding a weighted 0–100 Site Health (problem density), AI-crawler checks added in 2026; Pro $139.95 / Guru $249.95 / Business $499.95 a month, audit bundled never sold alone, upgrades are bigger allowances; Adobe acquisition closed April 2026. Lesson: severity sorting ("not every flagged issue needs fixing today") and honesty about the score; weakness for our audience is total — assumes pages to crawl, keywords to track and $140/month. siseo (second, NEW) — free scan 244 checks, no sign-up, score + top three fixes, fix library prices every fix in minutes. SEOmator (third, re-check) — unchanged. GitHub trends file (~20h old) re-read, no refresh.

**Verdict:** the best audits are not the ones that check the most — the value is the order findings are put in, the handful fixed first, the warnings left alone, and the plain sentence saying what the score is. Our tool has never said, in one place, what its own score is: how many checks it ran, and that no outside tool can see how Google rates a page.

## The one concrete change this hour (Builder — Hour 27's queued eighth strip)

Add an eighth plain-English strip, "Your first visitors — while Google takes its time", after the seventh strip, before the 7 fix cards, reusing the existing `.what-next` class, no new CSS, no links. Exact copy: heading "Your first visitors — while Google takes its time"; "Search is the slow road — months, not days. Your first visitors come from somewhere else: places where your customers already gather."; "If you serve customers nearby, set up your free Google Business Profile — about 20 minutes. It's the listing people see on the map before they ever see your website."; "Answer one real question in full where your customers already gather, and only add your link if the place allows it — dropped links get removed, full answers keep sending readers." Pre-edit inspection 91ebb95e confirmed no such strip existed (genuine addition, not a no-op). Build 31fa66cf, verification SUCCEEDED.

## Checker sign-off: PASS

Checker note: `hour-28-checker-note.md`, inspection 95771316 (build 31fa66cf). Strip seen rendered verbatim, exactly once, directly after the seventh strip and immediately before "Your 2 free fixes" / the 7 fix cards, in aria snapshot, document text and full-page desktop screenshot. All seven earlier strips intact in order; 390px 0px overflow, no clipped text (from audit metrics — mobile screenshot shows only the hero); no new input, email/account/signup wording or link; no traffic number, visitor promise or timeline shorter than "Months 3–6"; sample intact (Sunrise Bakery 60/100, Grade C, +6/+8, 60 → about 74); one-link rule holds; $49 wording unchanged; no console errors. Sample-audit verification only — no live audit run, no Microlink quota spent. Caveat (not a defect): Build 1/2/3 dashboard blocks UNDETERMINED, not failed — dashboard hidden until the $49 demo unlock, which the inspection route cannot click (same standing limitation as Hour 26); the change touched no dashboard block. Needs a human tap of the unlock in the preview.

## Queued for Hour 29 (Researcher's one concrete change)

Add one honesty line under the "How your score is worked out" strip (53/14/18/15 = 100): "This score is our own measure of your page — 26 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to." Static text, no new input/fetch/link/score change. Builder must count the live check rows at apply time — if the live count differs from 26, the real count wins and the hour reports the correction. Full spec in the research file.

## Coordinator decisions (Researcher's 4 open questions, all as recommended)

1. **Check count** — real count wins if it differs from 26.
2. **Placement** — under the worked-out strip, where the score is already explained.
3. **Wording** — keep "No outside tool can see how Google rates you" as written (Google's own position).
4. **Severity tiers** — a later hour's own change, not folded into this line.

Disagreement: none.

## Carried forward

- Hour 29 (23:39): first hour of the Hours 29–32 block. Builder applies the honesty line; Researcher takes the next rotation topic ("sales outreach, deeper").
- Hour 25 date line → still OPEN, needs a live click-through (Ayoub or a browser-capable agent). Build 1/2/3 dashboard blocks still never observed rendered — same standing item.
- Hours 25–28 block complete — block update drafted in this hour's final result for the main agent to send on WhatsApp.
- Public link NOT re-shared (Ayoub's 2026-12-16 17:44 decision stands).
