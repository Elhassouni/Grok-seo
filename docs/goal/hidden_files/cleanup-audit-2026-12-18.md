# Customer-Relevance Cleanup Audit — SEO Quick Check (live preview v116)

**Auditor:** Researcher (read-only). **Date:** 2026-12-18.
**File audited:** `~/workspace/ts-spaces/seo-quick-check/index.html` — 5,892 lines, 480,337 bytes,
SHA-256 `413483bf…` (verified by `sha256sum` before reading; matches the brief).
**Read:** end to end — all 5,892 lines (head/CSS, body HTML, all Learn lessons, all JS),
plus `match-7-geo-score-spec.md`, `match-7-checker-note-2.md` (inspection 3cd43e48),
`competitor-match-gap-map.md` (§3 queue).
**Customer:** the person who just launched a website and needs their first traffic.
Every item below is judged against that person only.

## Standing orders applied

- **Ayoub's hard boundary (his own rule, 2026-12-17 18:43):** NEVER copy a competitor's
  wording, numbers, testimonials or design. Inspiration only. Everything proposed here is in
  OUR OWN words with OUR REAL numbers only (26 checks, 7 fixes, sample 60/100 Grade C,
  weights 53/14/18/15). No SEOmator lines, no competitor testimonials — those would be fake
  reviews on our page.
- **Ayoub's change of order, 2026-12-18 ~20:22–20:23 (supersedes the original brief's
  Task 3/4):** the Sunrise Bakery sample ("bikery") and ANY silly or fake-business example go
  OUT entirely, NOT upgraded. No upgraded sample, no second sample. This audit follows the
  removal order. The original brief's hard constraint ("the sample must stay 60/100 Grade C")
  is therefore recorded as **superseded by Ayoub himself** — the sample is removed, not kept.
  The 60/100 recomputation is kept in the Appendix only as a verification record of what is
  being removed, never as live content.
- No numbers invented anywhere in this report. Every number below was recomputed from the
  page's own code or the actual sample data (see Appendix).

## Counts

| List | Items |
|---|---|
| §1 REMOVE list | 22 items (R1–R22, several with multiple anchor lines) |
| §2 BORDERLINE list | 12 items (B1–B12) — listed only, none removed |
| §3 Trivial artefacts (inspection 3cd43e48) | 2 — both located verbatim |
| §4 Credibility replacement | 5 elements (a–e) + 1 new static section + 1 gated mechanism |
| §5 Competitor-level detail | per-area live count lines + 2 missing Fix lines + structure map |
| §6 DO NOT TOUCH | confirmed — $49 card, weights, tool function |

---

## 1. REMOVE LIST

### A. The "2 free fixes" split — stale since all 7 fixes became free

The code still splits the top 7 issues into `freeIssues = issues.slice(0,2)` and
`lockedIssues = issues.slice(2)` (line 3893), and the customer-facing copy still says "2".
But every other place on the page says all 7 are free — hero "Your 7 fixes", the
three-numbers strip "7 free fixes", `handOffText` (line 1512) "It has your score and all 7
fixes", the plan "All 7 days are free", and the locked section itself renders fixes 3–7 as
full cards (not blurred, not locked). The "2 free" wording tells a new owner that fixes 3–7
cost something. They do not. The split itself is the stale artefact, not any single line.

- **R1 — Meta description (Google preview), line 9.**
  OLD: `<meta name="description" content="Free SEO audit in plain English. Paste your website link — that's all — and get a score, your 2 free fixes, and a 7-day plan.">`
  Why it goes: the page's own Google preview reads its own meta description, so this stale
  text is customer-visible in the preview card itself, and it is also what Google shows for
  our own page. NEW: `…and get a score, your 7 fixes, and a 7-day plan.`
- **R2 — Closing CTA, line 1836.**
  OLD: `<p>One link, one score, 2 free fixes, 7 days.</p>`
  NEW: `<p>One link, one score, 7 free fixes, 7 days.</p>`
- **R3 — Good-to-know fold, line 1462.**
  OLD: `<li>Do the two fixes above first. Everything else is for later, not for today.</li>`
  NEW: `<li>Do the first fix above, then work down the list. Everything else is for later, not for today.</li>`
- **R4 — Fixes heading + sub, static HTML, lines 1502–1503.**
  OLD: `<h3 id="freeFixesHeading">Your 2 free fixes</h3>` /
  `<p style="margin:-6px 0 14px">Your 2 free fixes are free forever — no account, no card, and they never expire.</p>`
  NEW: `<h3 id="freeFixesHeading">Your 7 fixes</h3>` /
  `<p style="margin:-6px 0 14px">All 7 are free forever — no account, no card, and they never expire.</p>`
- **R5 — Fixes heading + points line, JS, lines 4129 + 4133 (in `renderFree()`).**
  OLD (4129): `$("freeFixesHeading").textContent=freeIssues.length===1?"Your 1 free fix":"Your "+freeIssues.length+" free fixes";`
  OLD (4133): `?"Together, your "+freeIssues.length+" free fix"+(freeIssues.length===1?" is":"es are")+" worth about +"+freePts+" points — done fully, "+(freeIssues.length===1?"it would":"they would")+" take your score from "+score+" to about "+Math.min(100,score+freePts)+"."`
  NEW: heading becomes `"Your "+freeIssues.length+" fix(es)"` (singular only when 1); the points
  line drops "free" and is computed from **all** fixes (see R6), e.g.
  `Together, your 7 fixes are worth about +N points — done fully, they would take your score from S to about T.`
  Also `setScoreAfter` (line 2771) `once your free fixes are done` → `once your fixes are done`.
- **R6 — The 2/5 split itself, lines 1525–1530 (static `#lockedSec`) + 3893 + 4139–4151 (`renderLocked()`).**
  OLD (3893): `var freeIssues=issues.slice(0,2),lockedIssues=issues.slice(2);`
  OLD (1525–1530): the whole `<div class="locked-sec" id="lockedSec">…Fix 3 to 7 of the top 7…<div class="fix-list" id="lockedList"></div></div>` block.
  OLD (4143): `$("lockedCount").textContent="Fix "+(freeIssues.length+1)+" to "+issues.length+" of the top "+(allIssues.length>7?7:issues.length);`
  Why it goes: the split is the stale structure. All 7 fix cards already render in full;
  nothing is locked. NEW: `freeIssues=issues, lockedIssues=[]`; delete the `#lockedSec`
  static block; delete `renderLocked()` and its call at line 4999
  (`renderFree();renderLocked();` → `renderFree();`); simplify the `watchFixCards`
  selector (line 5767) from `"#fixList .fix-card, #lockedList .fix-card"` to
  `"#fixList .fix-card"`. The free report already lists all 7 fixes (verified: `freeLines`
  iterates `freeIssues` then `lockedIssues`, lines 5235–5256), so it is unchanged by this.
- **R7 — Verdict sentence, JS lines 3596–3599.**
  OLD (three bands): `"OK, but Google is missing you. Fix the 2 things below first."` /
  `"Your site is hard for Google to read. Fix the 2 things below first."` /
  `"Google is struggling to understand your site at all. Fix the 2 things below first."`
  NEW: `…Start with fix 1 below.` (each band keeps its opening clause).
- **R8 — Honesty/verdict copy, JS lines 3544 + 3558.**
  OLD (3544, score 40–59): `Start with the 2 free fixes below.`
  OLD (3558, score <40): `start with the 2 free fixes below, work through the rest over the week,`
  NEW: `Start with the fixes below.` / `start with fix 1 below, work through the rest over the week,`
- **R9 — Score note, JS line 2761 (score 60–79 band).**
  OLD: `"A good start — <span class=\"u\">every site begins unseen,</span> and two fixes get Google to notice you."`
  NEW: `"A good start — <span class=\"u\">every site begins unseen,</span> and the fixes below are the way up."`
  (The 40–59 band already says "the fixes below are the way up" — this makes the bands agree.)
- **R10 — Learn lesson 2, lines 1897 + 1908 (sample-tied "two free fixes").**
  OLD (1897): `<p>The tool already does this thinking for you. Each fix shows the points it wins back. The two free fixes in the sample are worth +6 and +8 points: about +14 together, taking the sample from 60 to about 74. That is the fastest way up.</p>`
  OLD (1908): `…with the four areas, the points each fix wins back, and your two free fixes shown in full.`
  Why they go: both sentences only make sense with the sample (+6/+8 and 60→74 are the
  sample's top-2 fix points). NEW (1897): `<p>The tool already does this thinking for you. Each fix shows the points it wins back. Do the first fix first — it wins back the most points — then work down the list. That is the fastest way up.</p>` NEW (1908): `…with the four areas, the points each fix wins back, and all 7 fixes shown in full.`
- **R11 — Learn lesson 17, line 2386.**
  OLD: `<p><strong>Run the free audit first, and take the two free fixes.</strong> Before you pay anyone, know what is wrong with your site: paste your link into SEO Quick Check, read your score and your two free fixes, and fix them. Then, if you still want help, you know what you need.</p>`
  NEW: same sentence with `take all 7 free fixes` / `read your score and your 7 fixes, and fix them`.

### B. The Sunrise Bakery sample — every trace (Ayoub's removal order, 2026-12-18 ~20:22)

- **R12 — Hero teaser, lines 1328–1335.**
  OLD (whole block):
  `    <div class="example-teaser">` / `<div class="teaser-score" aria-hidden="true"><b>60</b><span>/100</span></div>` /
  `<p class="example-tag">Example: a bakery's result, 60/100</p>` /
  `<p>Sunrise Bakery is a sample site, not yours. Its score, all 7 fixes and 7-day plan are shown below, so you can see exactly what one link gets you.</p>` /
  `<button type="button" class="btn btn-ghost btn-small" id="btnSample">See the example ↓</button>` / `</div>`
  Why it goes: a made-up bakery with a made-up 60/100. A brand-new owner cannot tell what is
  real on the page and what is invented. Delete the whole block. (The dead `.example-teaser` /
  `.teaser-score` CSS at lines 878–889 and 1026–1029 goes with it — optional cleanup, same edit.)
- **R13 — Sample data + auto-run, lines 5686–5705 and 5887–5888.**
  OLD: the whole `/* ---------- sample audit (no link needed) ---------- */` block —
  `SAMPLE_URL`, the 13-line `SAMPLE_HTML` string, `runSample()`, the `#btnSample` listener —
  and the load-time `/* show the sample audit straight away so the result is visible */ runSample(false);`.
  Why it goes: this is the sample itself. After removal, **nothing runs on load**; the
  results section stays hidden until the customer pastes a real link. That is the point:
  no audit on the page is ever a made-up one. Consequences the Builder must handle:
  `SAMPLE_URL` is referenced at line 4202 (see R14) and nowhere else after the other
  removals; `isSample` becomes always-false — leave the parameter in `analyze()` (harmless),
  do not invent call-site edits.
- **R14 — `isSample` branches (all die with the sample).**
  - Line 3570–3572, `auditFor` "Sample audit" badge:
    OLD: `}else if(isSample){ $("auditFor").innerHTML='<span class="audit-live-badge"><span class="dot"></span>Sample audit</span><span class="audit-live-url">'+esc(label||"")+'</span>'; }else{`
    NEW: `}else{`
  - Line 3670, suggested title: OLD: `if(isSample)return "Sunrise Bakery | Fresh Bread, Cakes & Pastries in Austin";` — delete the line.
  - Line 3681, suggested heading: OLD: `var sugH1=isSample?sugTitle:topic+(loc&&isLocal&&!hasPhrase(kw,loc)?" in "+loc:"");`
    NEW: `var sugH1=topic+(loc&&isLocal&&!hasPhrase(kw,loc)?" in "+loc:"");`
  - Line 4455, robots tester: OLD: `…so there's nothing to test here — this is the sample, or a pasted page. Run the check…`
    NEW: `…so there's nothing to test here — this is a pasted page. Run the check…`
  - Lines 5077–5080, "not measured" box: OLD is sample-only (`var notMeasuredHtml=isSample ?'…This score is a practice run…' :"";`).
    NEW: show it on **every** audit — a brand-new site has no real visitors, sample or not:
    `var notMeasuredHtml='<div class="not-measured"><b>Real-visitor speed — not measured</b><p>Your site has no real visitors yet, so there's no real speed to measure. Check your real speed free in PageSpeed Insights once visitors start arriving.</p></div>';`
  - Lines 5192 + 5227, report files: OLD: `if(isSample)lines.splice(2,0,"Sample audit — Sunrise Bakery is a made-up example site, not a real business. This file shows what a real audit looks like.");` (and the `freeLines` twin) — delete both lines.
  - Lines 5190/5193/5201/5228, re-check-line positions: simplify the `isSample?…:…` ternaries
    (`isSample?5:4` → `4`; `isSample?7:6` → `6`; `var ncLine=isSample?"":nextCheckLineFor(url);` → `var ncLine=nextCheckLineFor(url);`).
  - Line 4202, `nextCheckLineFor` sample guard: OLD: `if(historyKeyFor(url)===historyKeyFor(SAMPLE_URL))return "";` — delete the line (no sample URL exists any more).
  - Line 3890, seeded history: `recordHistoryPoint(url,score,checks)` runs for the sample too,
    storing a 60/100 point under the fake `sunrisebakery.example` key in the visitor's
    browser. It dies with `runSample()` — no separate edit needed, but the Builder must
    confirm no history point is written on load after the removal.
- **R15 — "Sunrise Bakery" named instances in Learn lessons (a specific made-up business used as a teaching example).**
  - Line 1934 (lesson 3): OLD: `…for example, &quot;Sunrise Bakery — fresh bread in Austin&quot;.`
    NEW: `…for example, &quot;Fresh bread baked daily in Austin | Your Bakery&quot;.`
  - Line 2264 (lesson 14): OLD: `<code>site:sunrisebakery.example</code> (use your real domain).`
    NEW: `<code>site:yourwebsite.com</code> (use your real domain).`
  - Line 2437 (lesson 19): OLD: `your homepage title (&quot;Sunrise Bakery — artisan bakery in Austin&quot;)`
    NEW: `your homepage title (&quot;Artisan bakery in Austin — Your Bakery&quot;)`
  - Line 2501 (lesson 21): OLD: `&quot;Gluten-free birthday cakes — Sunrise Bakery, Austin&quot; beats &quot;Home&quot;.`
    NEW: `&quot;Gluten-free birthday cakes — Your Bakery, Austin&quot; beats &quot;Home&quot;.`
  - Line 2687 (lesson 27): OLD: `<code>site:sunrisebakery.example</code>. If your pages appear…`
    NEW: `<code>site:yourwebsite.com</code>. If your pages appear…`
  - Line 1886 (lesson 2): OLD: `<p>The sample audit on the tool scores 60 out of 100, Grade C — a perfectly normal starting point for a real small-business site. The foundations are there and a handful of clear fixes are waiting. It does not mean the site is broken.</p>`
    NEW: `<p>A score of 60 out of 100, Grade C, is a perfectly normal starting point for a real small-business site. The foundations are there and a handful of clear fixes are waiting. It does not mean the site is broken.</p>`
    (Keeps the teaching point — what a mid-range score means — without the sample.)
- **R16 — How-it-works step 4 chat bubble, line 1673.**
  OLD: `<div class="bubble me">Use this instead: <b>Sunrise Bakery | Fresh Bread, Cakes &amp; Pastries in Austin</b></div>`
  NEW: `<div class="bubble me">Use this instead: <b>Fresh bread, cakes &amp; pastries in Austin | Your Bakery</b></div>`
- **R17 — Error copy, line 5682.**
  OLD (tail of the failed-read message): `…try again in a few minutes. Or tap 'See the example' below to see what a working audit looks like.`
  NEW: `…try again in a few minutes.` (The rest of the message is the queue-#8
  failed-read copy — published-yet/password guidance — and stays.)
- **R18 — Learn lesson 2 "first free fix" wording is fine; no change.** (Recorded here only so
  the Builder does not "fix" line 1906 `look at the first free fix` — it is generic and true.)

### C. Owner/friend page linked from the customer page

- **R19 — Nav "Legend" link, line 1286.**
  OLD: `<a class="link" href="https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo">Legend</a>`
  Why it goes: this is Ayoub's review page for his friend Imran — an owner-side artefact.
  A brand-new owner gains nothing from it; it sends a customer off the tool to a page about
  the tool's own roadmap. Delete the link. (The roadmap page itself is untouched; only the
  link from the customer page goes.)

### D. Internal labels and stale copy in customer-visible text

- **R20 — "Hour 20 research" attribution, line 2420 (Learn lesson 18, GBP).**
  OLD (tail of the further-reading line): `The unclaimed-listing figure comes from 2026 US samples (InQik; LeadMerlin) reported in our Hour 20 research.`
  NEW: delete that sentence. "Hour 20" is an internal sprint label; a customer gains nothing
  from it. (The "one in seven" figure itself is B2 — borderline, not removed here.)
- **R21 — Learn lesson 2 area-name mismatch, line 1892.**
  OLD: `<li><strong>The words on your page — 18 points.</strong> Does the page actually say what people search for, in words they would use?</li>`
  Why it goes: the live area name in code (line ~3548, `AREA_BIZ`) is **"What your pages say
  about your business"**, not "The words on your page". The lesson teaches the customer a
  name the audit never shows them. NEW: `<li><strong>What your pages say about your business — 18 points.</strong> Does the page actually say what people search for, in words they would use?</li>`
  (The other three area names in the lesson already match the live names exactly — verified.)
- **R22 — Internal-only comments (invisible to customers; tidy while in there, lowest priority).**
  - Line 4125–4127: `/* Hour 23: fix-first card above the 2 free fixes, outside the 2-free / 5-locked split; … */` → reword to `/* Hour 23: fix-first card above the fixes; empty unless an AI search crawler is blocked in this page's own robots.txt. */`
  - Line 4408–4420: the robots-tester comment opens `SEOmator gives away a free robots.txt tester; ours runs on the…` → drop the competitor name: `/* ---- Free-tool Edit 6: robots.txt tester (free tool) ---- Our tester runs on the robots.txt text this audit already fetched for the AI-crawler row — no new fetch, no new input, no score change, no new fix card. … */`
  - Line 4927: stale `renderDashboard` comment — see §3(b).
  - Line 878 CSS comment `/* hero teaser: a bakery's result, clearly labelled as an example */` — delete with the teaser CSS (R12).

### What was checked and NOT put on the remove list

- The free report **does** list all 7 fixes (verified lines 5235–5256: `freeIssues` then
  `lockedIssues` are both written into `freeLines`), so the hand-off line "It has your score
  and all 7 fixes" (line 1512) is true — no change.
- The AI checker manual log is **gone** (verified: `aiBlockHtml`, line 4603, renders only the
  door list, the robots tester and the limit paragraph; grep `aiLog|AI_LOG|data-ai-` = 0 hits;
  the only inputs on the page are the one link box, the review form and dashboard tick
  boxes). Only its stale comment remains (§3b).
- The word "GEO" appears nowhere in customer copy (verified by scan; only code identifiers
  `renderGeoScore`, `geoCard`, `geoScoreNum`, `geoWord` and a JSON-LD `geo` field comment).
- No competitor testimonials, no copied competitor wording, no fake reviews anywhere on the
  page. The Reviews section is an honest empty state — kept.
- The Ahrefs 1.74% / 6.11% figures (lines 2238, 2692) were **verified by web search
  2026-12-18** against Ahrefs' own study (Patrick Stox, "How Long Does It Take to Rank in
  Google?", 15 May 2025: 1M random URLs seen Sept 2023, 1.74% in the top 10 within a year;
  6.11% in the filtered non-empty English set). Keep — see B3 for a wording nit.

---

## 2. BORDERLINE LIST (listed only — do NOT remove)

| # | Item | Case for removing | Case for keeping | Recommendation |
|---|---|---|---|---|
| B1 | "What happens next" timeline (lines ~1429–1437): "Week 1 — Google finds your pages. Weeks 2–6 — you start appearing in searches. Months 3–6 — your first real visitors arrive." | Reads like a promise; a new site may not appear in weeks 2–6. | It is the shape of the wait, and the honesty lines on the same page qualify it ("Google typically needs 3–6 months… check back monthly", "Every new site starts unseen — that's normal"). | **Keep.** Optionally soften the middle line to "Weeks 2–6 — you often start appearing in searches." Builder's call; not required. |
| B2 | "One in seven listings unclaimed" (line 2403) + source note (line 2420) | Vendor-sample figure (InQik; LeadMerlin, 2026 US samples) that Muse has not independently verified; the standing rule retires the 56% unclaimed figure as unbacked. | It is a different figure from different sources, stated as "in recent US samples", with named sources — not the retired 56%. | **Keep the claim only if the Builder can verify InQik/LeadMerlin; otherwise replace** with the standing line from MEMORY: "about one in five listings is missing something basic". The "Hour 20 research" clause goes either way (R20). |
| B3 | Ahrefs 1.74% / 6.11% (lines 2238, 2692) | None — verified (see §1, "checked and NOT removed"). | Cited to Ahrefs' own study with the caveat in the text. | **Keep.** Optional precision tweak: line 2238 says "in a second sample of two million pages with real content, 6.11%" — the 6.11% is the filtered set of non-empty English pages (2M URLs created Oct 2023). Reword to "in a filtered sample of two million pages with real content, 6.11%" if touched. |
| B4 | Generic trade/city teaching examples ("a bakery in Austin", "plumber in Leeds", "gluten-free birthday cake Austin", "wedding cakes near me") across Learn lessons | Ayoub said "any silly example" goes out. | These name no business, show no fake results and promise nothing — they are ordinary instructional examples ("a bakery", not "Sunrise Bakery"). Removing every trade example would gut the lessons. | **Keep generic examples; remove only the named "Sunrise Bakery" instances (R15–R16).** |
| B5 | "Your Service" stand-in topic (line 3614) | It is a made-up label. | It is labelled honestly on the page itself: "We couldn't tell what this page is about, so we used 'Your Service' as a stand-in — the topic checks below are grading that guess, not your business." That is the opposite of a fake example. | **Keep.** |
| B6 | Review form placeholder "e.g. Sam" (line 1794) | A made-up name on the page. | It is a placeholder for the customer's *own* name in *their own* review form, not a fake customer or a fake review. | **Keep.** |
| B7 | Research stats (lines ~1686–1730): 91% vs 28%, 67%, "#1 challenge — 300+ small businesses", pain scores 92/88/88/79 over "152 r/SEO posts" | Numbers from other people's research; a new owner gains little from pain scores. | They are labelled with their sources (UK SME SEO Report 2025, 439 businesses; WordStream; the r/SEO analysis) and they explain *why* the tool prioritises instead of listing 200 errors — that is relevant to a new owner deciding whether to trust the tool. | **Keep.** |
| B8 | "Built from real small-business research" proof pill (hero) | "Real research" is a soft claim. | It is true (the Research section shows the sources) and it is the only trust line in the hero. | **Keep.** |
| B9 | $49 card "test price" / "Demo only — no payment is taken" (lines 1587, 1603) | "Test price" and "demo" are owner-facing words on a customer page. | §6: the $49 card is DO NOT TOUCH in this build — wording and position frozen until Ayoub approves a change. | **Keep, untouched.** Flagged here only to record it was considered. |
| B10 | "See a real audit" example button (§4) | A real site's numbers cannot be captured in this build (sandbox blocks external requests). | A live run on a named real public site is the honest replacement for the sample — but only with a real run. | **Build the mechanism, gate the content** — see §4. No hardcoded numbers, no invented site. |
| B11 | Pasted-code audits store history under the key `"sample"` (`historyKeyFor`, line 4155: `return u\|\|"sample"`) | The key name is a leftover from the sample. | It is internal storage only, never shown to the customer, and pasted-code audits are a fallback path. | **Keep.** Note for a later tidy; not customer-visible. |
| B12 | Word-count check's area quirk (see §5): "Short page" lands in READ, "Decent/Substantial content" lands in BIZ, because the area rule matches the label text `content (`. | It is inconsistent: the same check family sits in two areas depending on its result. | Moving it would change the live 53/14/18/15 area shares on short pages (READ 83→72, BIZ 29→40 on the former sample) — a score-structure change, out of scope for a cleanup. | **Keep the mapping; document it** in the new credibility section's footnote (§4) so the customer is not misled. Revisit only as a deliberate, separately-checked change. |

---

## 3. THE TWO TRIVIAL ARTEFACTS (inspection 3cd43e48)

**(a) Static HTML honesty-line fallback says "27 checks" — line 1391.**
OLD (verbatim):
`        <p class="score-honesty-line" id="honestyLine">This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to.</p>`
The JS corrects it at render (line 3612 sets the text to `checks.length + " checks"`), so the
rendered page is right — but the fallback itself must say 26. NEW: same line with
`26 checks`. (26 is the count for a local business page — the typical audit; the rendered
line always prints the live count for the page actually audited.)

**(b) Stale `renderDashboard` comment mentioning "anything typed into the AI check form" — line 4927.**
OLD (verbatim, lines 4926–4927):
```
    /* Tab switching only toggles hidden/aria in place — no re-render,
       so anything typed into the AI check form survives a tab switch. */
```
The AI check form is gone (the manual answer log was removed; `aiBlockHtml` has no inputs —
verified). NEW:
```
    /* Tab switching only toggles hidden/aria in place — no re-render,
       so the tab you were on stays put. */
```

---

## 4. EXAMPLE UPGRADE DESIGN — REVISED: REMOVE THE SAMPLE, REPLACE WITH CREDIBILITY

**Decision (Ayoub, ~20:22): remove, do not upgrade.** No upgraded Sunrise Bakery, no second
sample. The recomputation in the Appendix exists only to prove what is being removed was
real arithmetic, not to keep any of it on the page.

### What is removed (summary of §1B)
Hero teaser (R12) · sample data + auto-run (R13) · all `isSample` branches (R14) · all
named "Sunrise Bakery" instances in Learn + How-it-works (R15–R16) · error-copy pointer
(R17) · the sample's seeded history point (R14, line 3890) · the sample lines in both
report files (R14, lines 5192/5227). After removal, **nothing on the page is an audit of a
made-up site, and nothing runs on load** — the results section stays hidden until the
customer pastes a real link.

### What replaces it — credibility from honest material only

**(a) The full checks, enumerated — NEW static section "What the check looks at".**
Insert as a new `<section id="checks">` between `</header>` (hero close) and
`<!-- AUDIT RESULTS -->`. Static HTML, no JS, no numbers beyond the page's own. It lists
every check family the audit runs, grouped under the four live area names with their real
shares, in plain words (the `plainLabel()` wording where it exists):

- **What Google reads on your page — 53 of 100 points:** nothing tells Google to hide this
  page (noindex) · AI assistants can read this page (robots.txt door — 0 points, never
  moves the score) · your sitemap, the map Google reads (0 points) · your page address says
  what the page is about · your title, the right length (50–60 characters) · your title
  says what the page is about · your description, the right length (120–160 characters) ·
  your description says what the page is about · your main heading says what the page is
  about · subheadings break the page into sections · enough words on the page (300 minimum,
  600 stronger — our guide, not a Google rule) · your page text covers the topic · the topic
  appears in the opening lines.
- **How quick and easy your site is to use — 14 of 100 points:** your web address is secure
  (https) · your page fits phone screens (viewport) · easy to read (short sentences) ·
  your images described in words (alt text) · no underscores gluing words together in the
  address (only checked when present) · no very long page address (only when over 75 characters).
- **What your pages say about your business — 18 of 100 points:** enough words on the page
  (see footnote) · a clear next step for visitors · your city mentioned on the page (local
  pages) · phone number or opening hours found (local pages) · your Google Business Profile
  — a reminder to claim it (local pages; this audit cannot see your profile).
- **Links and trust — 15 of 100 points:** Google knows which version of this page is the
  main one (canonical) · how your page looks when someone shares it (Open Graph) · your
  business details labelled for Google (schema) · trust signals present (reviews, experience)
  · links to your other pages.

Honest-count footnote (verbatim, in the section): *"Your audit runs the checks that apply
to your page — a local business page usually gets 26. The exact number is printed under
your score on every audit."* And the area footnote: *"The word-count check is grouped by
its result: under 300 words it sits in 'What Google reads', at 300 words or more in 'What
your pages say about your business'. The score is the same either way; only the area bars
move."* (B12 quirk, documented, not silently fixed.)

Count honesty: the audit runs **up to 28 rows** on one page (26 on a typical local page, 23
on a non-local page — the local rows drop out; the underscores/long-address rows appear
only when present; a missing title or description replaces two rows with one). The static
section must never print a fixed "26 checks" as a universal total; the live count is printed
by the honesty line on every audit (line 3612, dynamic). Full spec text is in the build spec
(edit C1).

**(b) The score formula 53/14/18/15 = 100.** Already on the page (score-how strip, dynamic
`scoreHowLine`, line ~3636; Learn lesson 2 list). The new section repeats it statically with
the same real numbers, and Learn lesson 2 keeps its list (with the R21 area-name fix).
No change to the formula or the weights anywhere.

**(c) The 7 fixes.** After R6 the fixes are one list, "Your 7 fixes", all free, in impact
order, each showing the points it wins back, the copy-paste steps and where to click. The
new section says exactly that (one line, no invented points): *"Up to 7 fixes, ranked by
impact — each one shows the points it wins back, the exact steps, and the words to
copy-paste. All 7 are free."*

**(d) The readiness formula.** Already on the page (geo card, line ~1415, formula verbatim).
The new section adds one line pointing at it: *"A second number, 'How citable is this page
to AI?', is worked out as: Words AI can quote 30 + The door is open 25 + Headings say the
topic 15 + Business details labelled 15 + Title & description 15 = 100. It never changes
your 0–100 SEO score."* No new card, no wording change to the geo card.

**(e) The honest limits, kept visible.** Already on the page (three honesty lines + the
"What this score can — and can't — tell you" fold + the geo card's limit lines). The new
section adds a short "What this check can't see" block, all from existing honest copy:
rankings, traffic, backlinks, real-visitor speed, whether Google has indexed the page, and
whether an AI assistant actually names you (readiness is not a live "AI named you" claim —
a live check needs a server to ask the engines). No new claims.

### Demonstration of the output — real audit mechanism (gated, "needs real proof")

The checks, fixes and formulas above ARE the demonstration — the customer sees exactly how
the number is made before pasting a link. For a worked example, the honest option is a
**labelled "See a real audit" button that runs the live audit on a named real public site**
— numbers computed live by the page's own code, never hardcoded. Feasibility: the sandbox
blocks external requests, so **no real site's audit numbers can be captured in this build**,
and none may be invented. Mechanism (build spec edit C2):

- Add a button under the new section, labelled "See a real audit", which fills the link box
  with the chosen site's URL and runs the live audit — the same path as a customer pasting
  a link. The site URL lives in **one named constant with no value until Ayoub names the
  site**; the button is **not shown** until that constant is set and a live run has been
  captured (live browser or Ayoub's phone) and its score/counts recorded.
- Until then the section carries the line: *"No example audit on this page yet — the first
  real one will appear here once it has been run on a real site."*

### "Needs real proof" list (nothing invented, nothing faked)

1. **A real public site for the example audit** — Ayoub to name one real public site; a live
   run (live browser or his phone) captures its score and counts; only then is the button
   enabled. Never a made-up business, never hardcoded numbers.
2. **First real reviews** — the Reviews section stays honestly empty until a real customer
   writes one. No fake reviews, no fake customer logos, no invented counts ("10,000 sites
   audited" or similar) anywhere.
3. **$49 report file download** — still never captured as a download (pre-existing gap from
   the gap-map §6; needs a real tap on the $49 demo unlock).
4. **Live-audit door-checked path** — the geo card's numeric gauge, plain word ("Excellent" /
   "Good" / "Needs work") and "N of 3" engine count appear only on a live audit; only
   Ayoub's phone tap or a live-browser run can prove them (pre-existing, Checker 2 §e).
5. **Desktop 1440px scrollWidth + readiness-card screenshots at 1440px/390px** — pre-existing
   evidence gap (Checker 2 §f); mobile 390px is 0px overflow (pass).
6. **"One in seven listings unclaimed"** — verify InQik/LeadMerlin or use the standing line
   (B2).

---

## 5. COMPETITOR-LEVEL DETAIL, OUR WORDS

**Model (shape only, never wording/numbers):** the SEOmator video shape — score gauge with a
plain word, category rings with fail/warn counts + passed/total, "every failed check
explained". Our page must show the same *shape* with OUR checks and OUR numbers.

### What is missing from our audit output today

1. **Per-area counts are not shown.** The area rows (`#catScores`, rendered ~line 3640) show
   a grade letter, a status word ("Good" / "Needs work" / "Fix first"), a percentage and a
   bar — but not how many checks passed, failed or need improving in that area. A customer
   cannot see, per area, "3 of 4 passed · 0 to fix · 1 to improve". The global counts exist
   (`#counts`, line ~3619: "N to fix · N to improve · N already good") but not per area.
2. **Two failed checks have no Fix line.** Every other fail/warn row has a `fix` string and
   renders "Fix: …" in Detailed checks. Two do not (both `fix: ""`):
   - Sitemap fail (line 3448) — detail explains what to do, but no "Fix:" line renders.
   - AI-crawler fail (lines 3425–3431) — its fix lives in the Hour-23 fix-first card above
     the fixes, but the Detailed-checks row itself shows no "Fix:" line.
   The `notchecked` rows (AI unreadable, sitemap unreadable) correctly have no Fix line —
   nothing is known to fix. Leave those alone.

### The check structure (replaces the sample-based counts — the sample is gone)

Per-area check families, from the area-assignment code (lines 3546–3555) and the 26 `add()`
calls in `analyze()` (lines 3386–3555). Counts are the families per area on a **typical
local page** (the live count varies — see §4a — so the page must compute these live, never
hardcode them):

| Area (live name) | Share | Families (typical local page) | Rows |
|---|---|---|---|
| What Google reads on your page | 53 | noindex · AI door (0 pts) · sitemap (0 pts) · address says topic · title length · title says topic · description length · description says topic · main heading · subheadings · short page (word count <300) · page text covers topic · topic in opening | 13 |
| How quick and easy your site is to use | 14 | secure address (https) · mobile setup · easy to read · images described | 4 (+2 conditional: underscores, long address) |
| What your pages say about your business | 18 | clear next step · city mentioned · contact/hours found · Google Business Profile | 4 (+1: word count at 300+ words — see B12) |
| Links and trust | 15 | canonical · social sharing · schema markup · trust signals · links to other pages | 5 |
| **Total** | **100** | | **26 typical** (23 non-local, up to 28) |

### Specification (full anchored edits in the build spec, edits D1–D3)

- **D1 — Per-area count lines, live.** In `analyze()`, where `areaRaw` is built
  (lines 3622–3626), add per-area counts from the `checks` array already in scope:
  passed / to-fix (fail) / to-improve (warn), counting `notchecked` rows as neither.
  In the `#catScores` render (lines 3640–3645), append to each `.cat-row` a counts line in
  our words: `X of Y passed · A to fix · B to improve` (omit a zero part, e.g. "4 of 4
  passed" when nothing is wrong). Placement: inside the `.cat-row`, under the bar
  (`.bar` div), so the row reads: name + grade + status + % / bar / counts. No new CSS
  file; reuse `.cat-row` styling (a plain muted line under the bar). The counts are
  computed from the same `checks` array that made the score — never hardcoded, never from
  the removed sample.
- **D2 — Fix line for the sitemap fail row (line 3448).** OLD `fix` is `""`.
  NEW fix (our words): `"Ask your builder for your sitemap address (usually yourwebsite.com/sitemap.xml), then send it to Google Search Console (free)."`
- **D3 — Fix line for the AI-crawler fail row (lines 3425–3431).** OLD `fix` is `""`.
  NEW fix (our words): `"Check your robots.txt file — the fix card above shows the exact lines to copy."`
  (The fix-first card only renders when a crawler is blocked — exactly when this row fails —
  so the pointer is always true.)
- **Verification record (former sample — removed, for the record only):** on the former
  sample the per-area numbers were READ 6 of 13 passed · 3 to fix · 4 to improve, 57%,
  Grade C; EASY 3 of 4 passed · 0 to fix · 1 to improve, 85%, Grade A; BIZ 2 of 4 passed ·
  1 to fix · 1 to improve, 48%, Grade D; TRUST 1 of 5 passed · 0 to fix · 4 to improve,
  57%, Grade C (full recomputation in the Appendix). These numbers must NOT appear on the
  page — the sample they came from is removed.

---

## 6. DO NOT TOUCH

Confirmed by reading; the spec changes none of these:

- **$49 Fix-It Report card** — wording + position untouched. Recorded verbatim (lines
  1584–1603): bridge line "Everything above is free and stays free — the $49 Fix-It Report
  is the same score, 7 fixes and 7-day plan in one file to keep."; heading "Get the full
  report — $49"; sub "Fix-It Report (test price)"; "For one website — your top fixes,
  written so you can do them this week."; "$49 once. No subscription, no trial, no card
  stored, no auto-renewal — your free audit stays yours whether you buy or not.";
  "No cheaper step to buy first — $49 once is the only paid step on this page.";
  "Your free report above already has your score and all 7 fixes. This one adds your score
  over time, every check, the suggested title, description and heading, and the 7-day plan.";
  "Yours to keep — the file downloads to your device and never expires. Re-read it any
  time."; the four "You get:" bullets; "No signup. No email. No password. No payment now —
  this demo just unlocks your report."; button "Get the full report — $49"; fineprint "Test
  price. Demo only — no payment is taken." Position: after the bridge line, at the end of
  the results, before `</section>` — unchanged.
- **Score weights and formula** — 53/14/18/15 = 100 (code lines 3628–3636, `roundedShares`;
  Learn lesson 2 list). No weight, share, grade threshold or check weight changes.
- **The 26-check structure** — no check added, removed, reworded or reweighted in
  `analyze()` except the two missing `fix` strings (D2–D3), which change no score.
- **The tool's function** — one link in, audit out; no new input, no new fetch, no account,
  no email, no signup. The new credibility section is static HTML; the "See a real audit"
  button (gated) only fills the existing link box and runs the existing live audit.
- **Honesty lines, geo/readiness card, JSON-LD card, dashboard, drafter, robots tester,
  Learn lessons (except the named Sunrise edits R15/R21), FAQ, Reviews empty state,
  "What happens next" strips, 7-day plan** — untouched except where the remove list says so.

---

## Appendix — Recomputation record (former sample, removed — verification only)

Sample page data (from `SAMPLE_HTML`, lines 5688–5700): title
"Sunrise Bakery | Fresh Bread, Cakes, Pastries and More in Town" = **62 chars** (over 60 →
"Title too long (62 chars)", warn, w8); meta "Welcome to our website. We make many
products. Contact us for more information about what we do." = **96 chars** (under 120 →
"Description too short (96 chars)", warn, w7; matches the generic regex → "Description
sounds generic", fail, w9); body text = **134 words** (H1 + 3 paragraphs + link text →
"Short page (134 words)", fail, w11); H1 "Birthday Cakes for Every Celebration", 0 H2s;
topic "Birthday Cakes" (from slug `/birthday-cakes`); city "Austin" (schema
`addressLocality`); 2 images, both without alt text; 2 internal links; schema `Bakery`
with name + address → valid.

The 26 checks, by hand from `analyze()`:
- Pass (12): noindex · AI door · https · address says topic · mobile setup · schema ·
  main heading matches topic · page text covers topic · topic appears early · easy to read
  (avg ~12 words/sentence over 11 sentences) · clear next step · contact/hours found.
- Warn (10): canonical · social sharing · title too long · title only partly says topic ·
  description too short · subheadings (H2) · no trust signals · 2 of 2 images missing alt ·
  few links to other pages (2) · Google Business Profile.
- Fail (4): sitemap (not found, w0) · description sounds generic · short page ·
  city not mentioned.
Counts 12 + 10 + 4 = 26, matching the rendered "4 to fix · 10 to improve · 12 already good".

Score: total weight 157 (READ 83 + EASY 22 + BIZ 29 + TRUST 23). Earned 93.45
(READ 47.6 + EASY 18.7 + BIZ 14.05 + TRUST 13.1; pass = full weight, warn = 0.45, fail = 0).
93.45/157 × 100 = 59.52 → **60/100, Grade C** (55–69). ✓ Matches the rendered sample.
Area shares: 83/157 = 52.87 → 53; 22/157 = 14.01 → 14; 29/157 = 18.47 → 18;
23/157 = 14.65 → 15 (largest-remainder rounding, lines 3628–3636). ✓ 53/14/18/15 = 100.
Area percentages: READ 47.6/83 = 57%; EASY 18.7/22 = 85%; BIZ 14.05/29 = 48%;
TRUST 13.1/23 = 57%. ✓

Readiness (former sample, `renderGeoScore` lines 3306–3376): Words 0 of 30 (content fail);
Door not checked (sample never reads robots.txt) → total "–"; Headings 8 of 15 (H1 pass,
H2 warn); Business details 15 of 15 (schema valid); Title & description 0 of 15 (title
warn, description fail). ✓ Matches Checker 2's rendered record.

Fix points (former sample): the top-2 issues were worth +6 and +8 (Learn lesson 2) —
consistent with the theme-point formula (lines 3877–3883). This passage is removed with
the sample (R10); the new points line is computed live from all 7 fixes (R5–R6).
