# Spec — Match #14: Embed snippet (copy-paste iframe code)

**Queue item:** gap-map §3 #14 ("Embed snippet (copy-paste iframe code)"), map row E2.
**Artifact:** `seo-quick-check` (live v76 at spec time; mirror `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,433 lines, modified 2026-12-17 12:46).
**Status:** SPEC-ONLY. Do NOT edit the artifact. The artifact is locked — Hour 42 Checker sign-off not yet posted. Apply in a free window, in queue order, after Team A's #2 is dual-signed or when Team A announces nothing.
**Size:** SMALL. Static snippet + Copy button. No fetch, no lead capture, no account, no score change.
**Priority:** LOWEST (gap-map §3 #14) — a sales channel for agencies, not a tool for a brand-new owner. Build it last in the queue, after #7 and #10–#13.

---

## 1. WHAT + exact copy

A small "Put this check on your site" box with a copy-paste iframe snippet pointing at our public link. A visitor who runs the audit on their own site can paste the code where their page allows an embed, and their visitors get the same free audit on their site. No lead capture — that needs a server (gap-map E2) — no email, no account, no tracking.

**Exact copy — our own plain-English words, no copied competitor text:**

- Box heading: `Put this check on your site`
- Box intro (verbatim): `Copy this code and paste it where your page allows an embed — your visitors get the same free audit, on your site. No signup, no email, nothing to install.`
- Snippet (verbatim — the iframe code, shown as text and copied by the button):
  ```html
  <iframe src="https://muse.ai/s/seo-quick-check-kxv6xnxhxcxyxbx0ae/oOul-rjMex9Dc2Tq0WqKLzhXh2irZDUtUu9X-dPLSv4" title="SEO Quick Check — free website audit" width="100%" height="640" style="border:0" loading="lazy"></iframe>
  ```
- Copy button: `Copy embed code`
- Copied feedback (existing `copyText` pattern, ~2200 ms): `Copied ✓` (same as `Copy free report`, line 1414 — reuse the pattern, do not invent a new feedback style).
- Height note (verbatim, under the snippet): `If the audit looks cut off on your page, change the height number — 640 is a starting point, not a rule.`
- Honest line (verbatim, under the snippet): `The audit runs on our page, inside your page — we don't see your visitors, and nothing they type leaves their browser.`

**Copy rules:**
- The snippet URL is the tool's public link — the same URL the "Share my score" button shares (line 5275). It is already public and re-shared; the embed does not publish anything new.
- No lead capture, no "leads land in a dashboard" promise (SEOptimer's widget captures leads; ours cannot without a server — gap-map E2). The copy never mentions leads, signups, or tracking.
- No competitor names, no copied SEOptimer wording. The shape (an embeddable audit) is the inspiration; the words and the snippet are ours.
- The height (640) is labelled a starting point, not a measured fit — the tool's page height varies by audit state, so no exact height is promised.
- No numbers, no volumes, no invented data.

---

## 2. PLACEMENT (grounded anchors, live v76)

The box is a **new section at the very end of the page, immediately before the `<footer>`** — after everything else, so it never interrupts the audit, the fixes, the dashboard, Learn, or the $49 card.

**Exact anchors (verified by grep in the live v76 mirror):**

- `#learn` section opens at line 1729; the Learn content runs to ~line 2417.
- The footer is line 2418 (verbatim): `<footer>SEO Quick Check — a free audit in plain English. Scores are guidance from what your page itself shows, not a guarantee of ranking. SEO results typically take weeks to months; anyone promising instant #1 rankings is selling something.</footer>`
- **Insert the new section immediately before line 2418** — i.e. directly above the `<footer>` line, whatever section precedes it at apply time.
- The public link (verbatim, from the share text, line 5275): `https://muse.ai/s/seo-quick-check-kxv6xnxhxcxyxbx0ae/oOul-rjMex9Dc2Tq0WqKLzhXh2irZDUtUu9X-dPLSv4`

**Markup shape (follow the page's existing section pattern, e.g. `#how` at lines 1497–1501):**

```html
<!-- EMBED SNIPPET (match #14) -->
<section id="embed" aria-labelledby="embed-h" style="padding-top:0">
  <div class="sec-head">
    <h2 id="embed-h">Put this check on your site</h2>
    <p>Copy this code and paste it where your page allows an embed — your visitors get the same free audit, on your site. No signup, no email, nothing to install.</p>
  </div>
  <div class="card" id="embedBox">
    <pre class="embed-code" id="embedCode">&lt;iframe src="https://muse.ai/s/seo-quick-check-kxv6xnxhxcxyxbx0ae/oOul-rjMex9Dc2Tq0WqKLzhXh2irZDUtUu9X-dPLSv4" title="SEO Quick Check — free website audit" width="100%" height="640" style="border:0" loading="lazy"&gt;&lt;/iframe&gt;</pre>
    <button class="btn btn-ghost" id="btnCopyEmbed" type="button">Copy embed code</button>
    <span id="embedNote" style="color:var(--muted);font-size:.95rem"></span>
    <p class="reassure">If the audit looks cut off on your page, change the height number — 640 is a starting point, not a rule.</p>
    <p class="reassure">The audit runs on our page, inside your page — we don't see your visitors, and nothing they type leaves their browser.</p>
  </div>
</section>
```

Notes on the markup:
- The snippet is shown in a `<pre><code>`-style block (`<pre class="embed-code">`), NOT in an `<input>` or `<textarea>`. No new input element of any kind is added to the page — the box shows text and copies it; it never asks the visitor for anything.
- The Copy button reuses the existing `copyText(text, noteEl)` pattern (lines 5249–5250): `copyText(embedSnippet, $("embedNote"))` — same `Copied ✓` for ~2200 ms as `Copy free report`. The snippet string lives in one JS constant so the shown text and the copied text cannot drift.
- The snippet HTML is escaped in the page source (`&lt;iframe …&gt;`) so it displays as text, never renders as a live iframe on our own page.
- Styling: reuse existing classes only — `.sec-head`, `.card`, `.btn`, `.btn-ghost`, `.reassure`. The `<pre>` uses plain text styling; if the Builder needs one small style so long lines wrap at 390px, it must be a plain wrap style only, no new colour or font. Warm look stays.
- IDs: new and unique — `#embed`, `#embed-h`, `#embedBox`, `#embedCode`, `#btnCopyEmbed`, `#embedNote`. Grep first: none of these exists on the page today (verified: `iframe`/`embed` appear only in unrelated Learn copy, line 1972).

**Placement conflict — the Roadmap section:**
- The Roadmap spec (`hidden_files/roadmap-build-spec.md`, revision 2) also inserts a section immediately before the same `<footer>` line (2418). Whoever applies first takes the slot directly above the footer; whoever applies second inserts their section directly above the footer too — i.e. after the first section, still immediately before `<footer>`. Both specs anchor on the verbatim `<footer>` line, not on Learn's end, so they do not collide. The Builder checks the board and the live artifact before starting; if the Roadmap section is already there, this box goes after it, still before the footer.

**Why the end of the page and not near the audit:**
- The embed is for a different person than the brand-new owner doing their first audit — it is for someone who already ran the audit and wants it on their site. It must never interrupt the audit flow, the fixes, or the $49 card. The end of the page, after Learn, is the only spot that is out of the way and still findable.

---

## 3. BEHAVIOUR

- The box is static and visible on page load (same as the How/FAQ/Learn sections) — it does not need an audit to have run.
- Tapping `Copy embed code` copies the exact snippet (§1) to the clipboard via the existing `copyText` pattern and shows `Copied ✓` in `#embedNote` for ~2200 ms, then clears. If the clipboard fails, `copyText`'s existing fallback applies (same as `Copy free report`).
- The snippet never changes with the audit, the URL, or the score — it always points at the tool's public link.
- No fetch, no storage, no tracking, no analytics. The box does not know or record whether anyone copied the code.

---

## 4. UNTOUCHED (must not change in this build)

- **$49 card** — `#orderCard` lines 1476–1491, `#btnUnlock` line 1489, fineprint line 1490. Wording and position unchanged. The embed box is at the end of the page, after Learn; it does not move, hide or reword the $49 card, and it is not a second paid offer.
- **Footer** — line 2418, verbatim. The box sits above it; the footer text is unchanged.
- **Learn section** — `#learn` line 1729, 21 lessons. Untouched.
- **Score, weights, checks, fixes, dashboard, drafter, sitemap row, robots.txt tester, honesty lines** — untouched.
- **One-link rule** — no new input of any kind. The box has no `<input>` and no `<textarea>`; it shows text and copies it. No email capture, no account, no signup.
- **Share button** — `#btnShareScore` line 1421 (Hour 42, live v76). Untouched; the embed snippet reuses the same public link, it does not change the share text.
- **Sample audit** — Sunrise Bakery, 60/100, Grade C (`SAMPLE_URL` line 5228). Untouched.
- **No live iframe on our page** — the snippet is displayed as escaped text. Our page never embeds itself.

---

## 5. CHECKER TARGETS (apply hour)

1. **Box present, at the end:** "Put this check on your site" renders immediately before the footer, after Learn (or after the Roadmap section if it landed first), with heading, intro, snippet, Copy button, height note and honest line — all verbatim (§1).
2. **Snippet verbatim:** the shown snippet and the copied text are character-identical to §1, including the exact public link. The Builder proves this by pasting the copied text into a scratch file and diffing it against §1.
3. **Copy works:** tapping `Copy embed code` shows `Copied ✓` for ~2200 ms in `#embedNote`, then clears. The button label never changes.
4. **Iframe actually loads (framing check):** the Checker verifies the public link loads inside an iframe (no `X-Frame-Options: DENY` / no frame-blocking `Content-Security-Policy` on the served page). If framing is blocked, DO NOT sign off — report it on the board instead of shipping a snippet that shows a blank box on other people's sites. This is a hard gate, not a nice-to-have.
5. **390px, 0px overflow:** the snippet block wraps (or scrolls within its own box without page overflow) at 390px; the box, button and note fit the narrow width; desktop unchanged.
6. **No console errors** on load and on Copy tap.
7. **Sample intact:** Sunrise Bakery still 60/100, Grade C, 7 fixes free.
8. **$49 card unchanged:** wording, position, `#btnUnlock` behaviour identical to v76.
9. **Footer verbatim:** line 2418 byte-identical.
10. **No other diff:** the edit adds only the embed section, the one snippet constant, and the one Copy-button wiring. No new input, no CSS beyond (at most) a minimal wrap style for the `<pre>`, no other copy changed.
11. **No lead capture anywhere:** grep the new section for `email`, `signup`, `sign up`, `lead`, `dashboard`, `account` — zero hits except the intro's own "No signup, no email" line.

---

## 6. EXPLICITLY NOT BUILT

- No lead capture, no "leads land in a dashboard", no email field, no account, no tracking of embeds or copies.
- No live iframe embedded on our own page (the snippet is escaped text only).
- No `<input>` or `<textarea>` in the box.
- No change to the public link, the share text, or the share button.
- No change to the $49 card, its wording or its position.
- No change to any other queue item (#2–#13).

---

## 7. CONFLICT CLAUSE

- **Superseded if built first:** if the hourly team or another Phase 2 team adds an embed snippet before this spec is applied, this spec is superseded — compare the two, keep the honest one (same public link, no lead capture, framing verified), and record which shipped. Do not build a second embed box.
- **Framing gate:** if the Checker (target 4) finds the public link cannot load inside an iframe, this item is BLOCKED, not failed — it waits for a framing fix (a platform decision, not a spec rewrite) and must not ship as a snippet that renders blank.
- **Roadmap ordering:** if the Roadmap section lands first, this box goes after it, still immediately before the footer. If this box lands first, the Roadmap goes after it. Neither spec re-anchors the other.
- **Artifact lock:** do not apply while an hourly build is in flight or the board shows the artifact locked. Apply only in a free window, one change at a time, with TWO independent Checker sign-offs (Team C rule, Ayoub 12:48) before the next queue item starts.
- **Scope:** if Ayoub picks a scope that excludes this item (gap-map §8), it waits. Lowest priority — build last.

---

## Appendix — grounded anchors (live v76, verified by grep)

| Anchor | Location in `~/workspace/ts-spaces/seo-quick-check/index.html` |
|---|---|
| `#learn` opens | line 1729 |
| `<footer>` (verbatim) | line 2418 |
| Insert point: immediately before `<footer>` | line 2418 |
| Public link (share text) | line 5275 |
| `#btnShareScore` | line 1421; handler line 5272 |
| `copyText(text, noteEl)` | lines 5249–5250 |
| `Copy free report` button + `#copyNote` | lines 1414–1415 |
| No `iframe`/`embed` element on the page | grep: zero hits (only Learn copy, line 1972, mentions "embeds") |
| `#orderCard` / `#btnUnlock` / fineprint | lines 1476–1491 / 1489 / 1490 |
| `SAMPLE_URL` | line 5228 |
