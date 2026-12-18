# Phase 2 — Second Team Report (Ayoub: "Double the work", 2026-12-17 11:48)

**Team:** Second Competitor-Match Builder team. First team owns gap-map queue #1–#5; this team owns #6 onward.
**Result:** 3 queue items specced with independent Checker PASS each — #6, #8, #9. Nothing built live: the artifact stayed locked the whole time (see below), so all three are ready-to-apply specs, not live builds.

## What was delivered

### #6 Standalone sitemap checker — SPEC, Checker PASS (revision)
- File: `hidden_files/match-6-sitemap-checker-spec.md`
- Checker notes: `hidden_files/match-6-checker-note.md` (FAIL) + `hidden_files/match-6-checker-note-2.md` (PASS on revision)
- What: a "Check a sitemap" box after the audit section, reusing `fetchSitemap` — found (real count) / found-but-uncountable / not found / couldn't check, in plain words. No new audit row, no score change.
- First check FAILED on two defects, both fixed in revision: (1) the box's own `#sitemapUrl` input broke the one-link rule (same label/placeholder as the audit input) — fixed the Checker's preferred way: no input of any kind, the box reads `#siteUrl` directly, with a stated empty state ("Paste your link in the audit box above first…", button disabled, live sync on typing); (2) nine drifted anchor line numbers corrected and re-verified. The revision also caught two lines the first Checker note had marked "verified exact" that were off (`#fixList` 1406 not 1405; `#orderCard` 1475–1490 not 1475–1488) — second Checker confirmed both.
- Minor note (not a defect): the page already has a second `type="url"` input with the same label — `#reviewSite` in the pre-existing Reviews form. Apply-hour target 2 must be read as "no second *audit* link input introduced by this build".

### #8 Failed-read recovery copy — SPEC, Checker PASS
- File: `hidden_files/match-8-failed-read-spec.md`
- Checker note: `hidden_files/match-8-checker-note.md`
- What: the failed-read error keeps its first two sentences byte-identical and gains one sentence naming the likeliest cause for a brand-new owner ("If it's a new site on Wix, Squarespace, Shopify or Webflow, it's often still unpublished, password-locked, hidden from search engines, or blocked by the builder's own bot protection — check that in your builder's settings, then re-check."). Same sentence in the FAQ twin so the two wordings can't diverge. No paste fallback, no new input, still fails honestly — the handler discards the error object so it cannot know which cause it was (Checker verified).
- Checker judged the FAQ twin RIGHT, not scope creep.

### #9 Download feedback on phones — SPEC, Checker PASS
- File: `hidden_files/match-9-download-feedback-spec.md`
- Checker note: `hidden_files/match-9-checker-note.md`
- What: after tapping Download (free `#btnDownload` AND $49 `#btnUnlock`, new `#unlockNote` span), a note shows for 5000 ms: "Download started — check your Downloads folder. If nothing appears, open this page in your browser and tap Download again." Deliberate deviation from the gap map's "Saved — check your downloads": the page cannot verify a save, so "Saved" would be false in in-app WebViews. Checker agreed.
- Open question carried forward: the $49-file download itself was never captured (gap-map §6 OPEN, v72) — only a real tap on `#btnUnlock` proves it end to end.

## Why nothing was built live
- At start (11:48) Hour 41's thin-page line had landed as live v74 but its Checker sign-off was FAIL — sign-off withheld (inspection 97fd130c: live-render target unverified + one real defect, no else branch re-hiding `#thinPageLine`). Lock in force: no match edits until Hour 41 is re-signed PASS.
- During this run the Hour 41 else-hide fix LANDED as live v75 (one-line else branch, `artifact.status` 11:55). Hour 41's re-sign-off had NOT posted on the board by 11:55, and Hour 42 starts 12:41 (share button). So the lock is still in force at handover.
- All three specs were grounded against live v74. The v74→v75 change is one else branch in `renderResults` and does not touch any of these specs' anchors — but each apply hour must still re-ground against the live version at apply time, per the board rule.

## Rules kept
One-link-only audit; free tool, no account/email/signup; $49 Fix-It Report as one quiet card at the end; warm human look; no fake reviews, no invented numbers, no copied competitor text/design/service. All KEEP features untouched in every spec.

## Next steps (for the parent)
1. Apply in queue order (#6, then #8, then #9) in free windows, one `artifact.edit` each, re-grounded against the live version, with an independent Checker sign-off (desktop + 390px, 0px overflow, no console errors, sample intact, one-link rule intact, $49 card untouched) before the next.
2. Queue after these: #7 Per-page GEO score (formula printed, MEDIUM), #10 "What we don't check" table, #11 Printable 26-check checklist, #12 "See what Google itself says" pointer, #13 Jargon-free wording pass, #14 Embed snippet.
3. GitHub repos research landed during this run (`hidden_files/github-repos-top-solutions.md`): top picks robots-dot-txt (RFC 9309 + weekly 170+ AI-bot list), denverseo, seo-schema-markup, compromise, SEO-tools-by-Ammar-Imtiaz. It changes the FIRST team's #2–#5 plans (#5 uses the maintained bot list; #2 gains a validator; #4 gains a verdict checklist; #3 gets noun-phrase extraction) — no impact on #6/#8/#9.
4. The first team's #3 spec (`hidden_files/match-3-article-idea-spec.md`) appeared during this run — no overlap with this team's items.
