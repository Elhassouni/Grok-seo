# Hour 47 — Builder spec: failed-read error reword (SPEC ONLY — do not apply this hour)

**Hour:** 47 (third hour of the Hours 45–48 block; rotation: build/test/launch, deeper).
**Date:** Thursday 2026-12-17.
**Status:** SPEC ONLY. This change is QUEUED after Hour 46's guessed-topic line. It was NOT applied this hour — Hour 47's Builder applied Hour 42's confirmation line under `#btnUnlock` instead (live build 2026-12-17T17:51:44Z, SHA `8406bf6dc3d7fc956e763b562a15080c765e95af81cf8a0fb0f0f40c8a6182b6`).
**Source:** `hidden_files/hour-47-build-test-launch-research.md` (Researcher, Hour 47).

## Grounding — re-grounded against the POST-Hour-47 build (live, after Job 1)

Inspection `d8eabd39-852d-4ac3-86b2-82905bab5b11` (2026-12-17 ~17:55), build 2026-12-17T17:51:44Z, SHA `8406bf6dc3d7fc956e763b562a15080c765e95af81cf8a0fb0f0f40c8a6182b6` — **no v-number exists in the build evidence**, so this spec cites timestamp + SHA (the board calls it v83; the public link still serves v82).

All anchors confirmed in the post-edit build (inspection direct observations):

- **The old error string is present verbatim** in the submit handler's `.catch`: "We couldn't read that page from its link — the site may block outside readers, need a login, or be down. Check the link is right and the page is public, then try again in a minute." (Researcher cited mirror line 5762 in v82; anchor on this exact text, not a line number — Job 1's edit shifted lines after it.)
- **`showError(msg)` sets plain `textContent`** into `#formError` (not innerHTML) and adds class `show` — so the new text renders as one paragraph, exactly like the old one. No button or link can live inside the error.
- **Recovery already built:** in that `.catch`, `#btnAudit` is re-enabled (`btn.disabled=false`, text restored to "Check my website — free") and `#siteUrl` is never cleared, so the URL stays in the box. The new text's claim "your link is still in the box" is true by construction.
- **`#btnSample` reads "See the example ↓"**, sits below the form in the hero, and calls `runSample(true)`.
- **Hour 42's confirmation line HAS now landed** (this hour's Job 1): `#orderNote` inside `#orderCard` directly after `#btnUnlock`. It is a different string at a different place (`#btnUnlock` / `$49` card) from this change — no shared code. The inspection confirmed the `$49` card is otherwise verbatim and nothing else in the tool regressed.

## The change — one string, one place

Replace the single error string in the audit submit handler's `.catch` with the exact text below. One string, one place. `showError`, `#formError`, the submit handler and everything else stay byte-identical.

OLD (verbatim):
> "We couldn't read that page from its link — the site may block outside readers, need a login, or be down. Check the link is right and the page is public, then try again in a minute."

NEW (verbatim — this is the exact text to put in the string):
> "We couldn't read that page from its link. If your site is brand new, it usually isn't published yet, or it is still behind a password — Wix, Shopify and Squarespace all hide new sites that way until you publish them. Check it is published and public, then tap 'Check my website — free' again (your link is still in the box). If the site has been live a while, it may be down or blocking outside readers — try again in a few minutes. Or tap 'See the example' below to see what a working audit looks like."

**Behaviour:** identical to today, except the words. On a failed read the error shows under the form, the URL stays in the box, the button re-enables. No new input, no new link, no email, no account, no signup, no new fetch, no new check row, no score or points change, no new heading, no price change.

**Placement:** the one string in the submit `.catch` only. Never in a fix card, never in the `$49` card, never in the 7-day plan, never in the dashboard, never in a report file, never in the Learn section, never in the sticky bar.

## Verdict: INDEPENDENT

- **No shared code with Job 1's insertion point:** Hour 42's confirmation line lives in `#orderCard` / `downloadFullReport()`; this change lives in the audit submit handler's `.catch` / `showError`. Different strings, different surfaces.
- **0 hits for the queued lines:** the Researcher verified 0 hits on the v82 mirror for Hour 42's line (now landed this hour, separately), and the post-edit inspection confirms the error string is still the OLD text verbatim and the thin-page line logic is unchanged (else-hide branch present, sample wc=133 so it stays hidden) — so Hour 46's guessed-topic line has not landed either. Hours 43 ("Do this first"), 44 ("START HERE") and 45 (dated-line rework) touch the `$49` file builder / `nextCheckLineFor` / the score area respectively; the inspection confirms the `$49` card is otherwise verbatim and no other content changed in Job 1's build, so none of them landed in this build. Job 1's edit was scope-confined (builder verification SUCCEEDED; inspection PASS) — it added only `#orderNote` and the two-line handler change.
- **Apply-hour Builder re-grounds line numbers** (anchor on the "We couldn't read that page from its link" text verbatim, not a line number — Job 1 already shifted lines).

## Untouched

`showError`/`hideError`, `#formError` and its `role="alert"`, the submit handler, `#siteUrl` and `normalizeUrl`, the "That doesn't look like a website link" error, `#btnAudit` and its behaviour, `#btnSample` and `runSample`, the "Good to know" fold (keeps its old wording — see OQ3), the sample audit (Sunrise Bakery 60/100 Grade C, 26 checks), exactly one visible `#siteUrl`, score, 53/14/18/15 and the "How your score is worked out" strip, all honesty lines, all 7 fixes and their copy, the `$49` card and ALL its wording (v82 bullets + this hour's `#orderNote`) and its position at the end of the page, the 7-day plan, the dashboard and its three builds, history storage, the drafter, all strips, one-link rule. The HELD Hour 29 sequencing line and the HELD Hour 30 "first check" sentence stay HELD. Both report files byte-identical.

## Checker targets (apply hour)

(a) The new string is present verbatim at the failed-read catch, and the old string is gone (0 hits for "try again in a minute" in the error path — note the "Good to know" fold still carries it, see OQ3).
(b) The error renders as one paragraph under the form on a failed audit — **verifiable in the sandbox, because the sandbox network blocks external requests, so submitting any URL fires this exact catch** (Researcher-verified).
(c) After the error, the URL is still in `#siteUrl` and `#btnAudit` reads "Check my website — free" and re-tapping retries.
(d) `#btnSample` still reads "See the example ↓" and still runs the sample.
(e) Sample intact (Sunrise Bakery 60/100, Grade C, 26 checks), exactly one visible `#siteUrl`.
(f) No new input, no email/account/signup wording, no visible link added anywhere on the page.
(g) 390px: the longer error paragraph wraps, 0px overflow, no clipped text.
(h) Both report files byte-identical.
(i) `$49` card wording byte-identical to the post-Hour-47 build (v82 bullets + `#orderNote`).
(j) Apply-hour Builder first re-verifies the anchors against the live artifact (anchor on the error text verbatim, not line numbers).

## Explicitly NOT built

No distinguishing of failure causes (down vs password page vs 403) — the catch discards the error object; a later hour's own change. No new "Try again" button — the main button already retries, and `showError` takes plain text only. No paste fallback — removed by merge Edit 2, one-link rule forbids it. No Learn article on builder visibility settings (Hour 40's second option) — a later hour's own change, and Learn articles need the blog team's Editor sign-off. No December core-update banner — it would go stale around 23 December (Hour 30). No change to the "Good to know" fold (see OQ3). No support-contact or refund line — both still Ayoub's unanswered decisions; nothing invented.

## Open questions for the Coordinator (from the Researcher, logged here)

1. **Queue position** — this change queues after Hour 46's guessed-topic line (Hour 42 → 43 → 44 → 45 → 46 → 47). The apply-hour Builder must re-ground against the live artifact first (anchor on the error text verbatim, not line numbers).
2. **Length** — the new error is ~90 words against the old ~40. Recommended: keep it. The old brevity is the defect: it says what happened and then gives a remedy that fixes nothing. NN/g's "concise" means no wasted words, not no words — every sentence here does one of the three jobs (what happened / likeliest cause / what to do).
3. **The "Good to know" fold still says "try again in a minute"** and repeats the old causes. Recommended: leave it this hour — it is collapsed, and the error is what the owner sees. A later hour can align it in one line, or fold the builder-publish check into the Learn section. Do not bundle it into this build.
4. **Distinguishing failure causes (down vs password page vs 403/429)** — the catch discards the error object today, so the error cannot name the reason the way KeySearch does. Recommended: a later build/test hour's own change, once the read path passes the failure through. Until then, this reword is the honest maximum.
5. **The December core update is still rolling out** (no completion posted as of 17 Dec; ~23 Dec). An owner who fixes something and re-checks tomorrow is measuring during an earthquake. Recommended: no banner (goes stale ~23 Dec, per Hour 30) — flag it in the Hours 45–48 block update instead, so Ayoub knows re-check scores may move for reasons that have nothing to do with the fixes.
