# Hour 37 — Checker note: Hour 35 X-Robots-Tag header extension, live build v70

**Hour:** 37 (first hour of the Hours 37–40 block, rotation: sales, deeper).
**Date:** Thursday 2026-12-17, ~07:51–08:05 Africa/Casablanca.
**Inspection:** `65659029-caf7-4fef-98d6-304d1187e6ae` (repair_authorized: false — verification only, no repair).
**Live version:** v70 (build `c6fd1dcf-0b25-40ae-a0fc-f11338002e9f`, built 2026-12-17T07:48:38Z, source sha `1bb1bb14…`; mirror `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,389 lines — exactly +13 vs v69's 5,376, consistent with the Builder's 8 replacements and nothing else; `artifact.status` confirms no build running; public link still serves v59 until a new share). No "v70" label is displayed on the page itself — version tied by build id, build timestamp and mirror line count, as in Hours 35–36.
**Verdict: PASS** — the header extension renders and behaves exactly as specified on every check that could be observed. Live real-audit rendering recorded UNDETERMINED (sandbox network blocks external requests), as in Hours 31–36 and free-tool Checkers 1–5.

## What was seen

- **Rendered sample (inspection capture, audit 2026-12-17T07:48:40Z):** Sunrise Bakery, sunrisebakery.example/birthday-cakes, **60 out of 100, Grade C**. Noindex row ("No 'noindex' block", in Already good) shows the OLD pass detail "Nothing in your code tells Google to hide this page." — no header claim, as specified for the sample.
- **Mirror anchors (verified by direct read, re-grounded against live v70):** `analyze` signature line 2993 with 8th parameter `pageHeaders`; noindex row lines 3005–3009 — header checked first (`headerNoindex`, gated on `isLive`, case-insensitive `/noindex/i` anywhere in the value), header detail/fix verbatim, tag-only wording verbatim, pass detail NEW only when `isLive && pageHeaders.headersSeen`, OLD otherwise; `readPage` lines 4805–4833 returns `{html, xRobotsTag, headersSeen}` in both branches (direct best-effort `r.headers.get("x-robots-tag")`, reader `d.headers["x-robots-tag"]`, keys lowercase); exactly ONE `readPage` caller (submit handler line 5201, passes `res[0]` as pageHeaders); sample call line 5225 unchanged, no headers argument; both stale viaReader comments corrected (robots.txt line 4875, sitemap line 5030 — both now note the reader's response carries `statusCode` and `headers` at the top level); Learn article 21 lines 2378–2379 with the header clause in both lines; honesty line 1322 "27 checks" unchanged; weights strip line 1777 "53 + 14 + 18 + 15 = 100"; one visible input `#siteUrl` line 1241.
- **Fold / counts:** fold summary "4 to fix · 10 to improve · 12 already good" (Fix first 4, Fix soon 7, Nice to have 3, Already good 12, plus one "Real-visitor speed — not measured" block = 27 checks). No new row: the noindex row is a single `add()` in three branches, as before; `add(G1/G2/G3/G4)` counts unchanged in shape.
- **390px mobile:** viewport 390, scroll_width 390, overflow_px 0, no clipped text, no console errors in the harness report (only Google Fonts fetch failures in the capture sandbox, pre-existing).
- **$49 card:** rendered after Detailed checks and before "How it works", wording verbatim ("Get the full report — $49", "Fix-It Report (test price)", "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.", "No signup. No email. No password. No payment now — this demo just unlocks your report.", button "Get the full report — $49", "Test price. Demo only — no payment is taken."). Mirror lines 1474–1486.
- **HELD lines:** 0 hits in the whole mirror for "Do the 2 free fixes first" and 0 hits for "first check" — both NOT applied.
- **Microlink calls:** still 3 per live audit in code (readPage + robots.txt + sitemap, lines 4820/4868/5022); no new fetch added.

## Per-target results

- **(a) Row fails on a live page with a meta noindex only (regression):** UNDETERMINED — no live audit possible (sandbox network). Code verified: `tagNoindex` branch unchanged, same label, same weight 14, tag wording verbatim (lines 3008, 3005). Behaviour follows from the unchanged code path.
- **(b) Row fails on a live page with a header noindex only (httpbin or equivalent):** UNDETERMINED — no live audit possible. Code verified: header detail and fix verbatim in the live-audit code path (line 3007), header checked before the tag. See Observations: the httpbin URL itself may be an unsuitable fixture (short JSON body vs `readPage`'s HTML/length guards) — a real HTML page served with the header is the right test, not a code defect.
- **(c) Row fails when BOTH are present, detail names the header:** UNDETERMINED live; code verified — `headerNoindex` is tested first, so the header branch wins (more restrictive wins, Google's rule).
- **(d) Row passes on a clean live page, pass detail verbatim:** UNDETERMINED live; code verified — NEW wording only when `headersSeen` is true, OLD wording otherwise (line 3009). Note: on a clean page where the direct fetch succeeds, the browser exposes no `X-Robots-Tag`, so the OLD wording will show — that is the specified behaviour (Hour 35 Coordinator decision 4: the row reports what was found, no visible caveat).
- **(e) Sample intact:** PASS — 60/100, Grade C, meta-only pass, OLD pass detail, no header claim.
- **(f) Direct-branch page: row does not claim a header was checked:** PASS by code — `headersSeen` is `xRobotsTag != null` on the direct branch, so a blind direct fetch keeps the OLD pass detail. Live rendering UNDETERMINED.
- **(g) No new row in the Detailed checks fold:** PASS — row count and fold summary unchanged.
- **(h) Score weights unchanged (53/14/18/15):** PASS — strip verbatim.
- **(i) 390px: row wraps, 0px overflow:** PASS on overflow (0px, no clipped text). Row-level pixel wrapping not separately observed — the harness screenshots are top-of-page only; assessed from document-text and render diagnostics, same standing limitation as Hours 35–36.
- **(j) No new input, no email/account/signup wording, no link in the row:** PASS — exactly one audit input; the row's detail/fix strings contain no link and no email/account/signup wording. (Only other URL input is the pre-existing Reviews-form field.)
- **(k) No claim the header check sees through a robots.txt block:** PASS — no such wording anywhere in the row or the page; the row only reports what the fetched page's header said.
- **(l) Microlink quota — still 3 calls per live audit:** PASS in code (3 `api.microlink.io` call sites, no new fetch). Live call count UNDETERMINED (no live audit ran).
- **(m) Learn article 21 header clause in both lines; articles 1 and 10 unchanged:** PASS — article 21 "Check it" and "Fix it" lines verbatim with the header clause, rendered in the capture. Articles 1 (line 1748) and 10 (line 2038) contain no `X-Robots-Tag`/header text; the only `X-Robots-Tag` hits in the whole mirror are the four specified ones (article 21 ×2, row line 3007, readPage comment 4809) — so "unchanged" is supported by the full-file grep, not only by absence in the capture.
- **(n) HELD lines absent; Hour 36 honest counts untouched; $49 card unchanged; one-link rule holds:** PASS — HELD lines 0 hits (full mirror); honesty line "27 checks" untouched; $49 card wording/position verbatim; exactly one visible input `#siteUrl`.

## Defects

None. No defect found in the build.

## Observations (not defects — for the Coordinator / a later hour)

1. **The httpbin test fixture may not work as a live test.** `https://httpbin.org/response-headers?X-Robots-Tag=noindex` returns a short JSON body, not HTML. `readPage`'s direct branch requires `looksLikeHtml()` (length > 200 + HTML markers) and the Microlink branch requires `inner.length >= 200`, so the audit would likely error ("We couldn't read that page…") instead of showing a header-fail row. That is pre-existing guard behaviour for non-HTML responses, not something this change introduced — the audit is one HTML page. The right live test for (b) is a real HTML page served with an `X-Robots-Tag: noindex` header, not httpbin. Do NOT treat an httpbin error as a defect in this build.
2. **Direct-branch blindness is specified behaviour, not a defect.** A successful direct fetch almost never exposes `X-Robots-Tag` (not CORS-safelisted), so on direct-branch pages the row falls back to meta-only and the OLD pass detail. The Hour 35 spec (§4) and Coordinator decision 4 already decided this: no visible caveat; the row reports what was found. The header half is authoritative on the Microlink branch, which is the branch that runs for almost every real site.
3. **Articles 1 and 10 "unchanged"** is confirmed by the full-mirror grep (only four `X-Robots-Tag` hits, all specified), since no v69 build survives to byte-diff against.

## Caveats / UNDETERMINED (not defects)

- **Live real-audit rendering (a)–(d) not driven** — no live audit ran; sandbox network blocks external requests and the inspection route has no live browser. Needs a live browser (parent agent / Ayoub's tap, or a browser-capable agent) with a real HTML page carrying a header noindex, a meta-noindex page, a clean page, and a both-present page.
- **Row-level 390px wrapping not pixel-observed** — overall 390px overflow is 0px and no text is clipped.
- **$49 demo unlock not clicked** — standing limitation; this build does not touch the dashboard.
- **Public link still serves v59** until a new share — the main agent re-shares; no re-share by this hour.

## Files

- This note: `hidden_files/hour-37-checker-note.md`
- Spec: `hidden_files/hour-35.md` + `hidden_files/hour-35-build-test-research.md`
- Inspection: `65659029-caf7-4fef-98d6-304d1187e6ae` (build `c6fd1dcf-0b25-40ae-a0fc-f11338002e9f`, built 2026-12-17T07:48:38Z)
