# Apply spec — Learn cards 28 + 29, and card 22/23 date updates

Prepared by the blog team, 2026-12-18 ~17:30. Status: PENDING — apply in the next free window (no build running, no other team owning the artifact). Do NOT re-share the public link.

## Scope (additive + two card-body replacements, nothing else)

1. **Replace card 22 body** with source file `learn/22-google-december-core-update.md` in full. The artifact card is stale: mirror line 2473 says "The rollout may take up to three weeks, so it should finish around 23 December", line 2480 "while it is still rolling out", line 2483 "When the rollout is over". The source file says the rollout finished on 18 December, sixteen days after it started. Replace the whole card body — do not patch single sentences; the source file is the truth.
2. **Replace card 23 body** with source file `learn/23-google-january-core-update.md` in full. The artifact card is stale: mirror lines 2501–2507 say "December's update is still rolling out", "Checked 17 December", "December may not finish before January begins", "If December finishes on 23 December". The source file says December finished 18 December and "Checked 18 December: still only preannounced" for January. Replace the whole card body.
3. **Add card 28** — "Your page ranks — so why does nobody click?" (`learn/28-your-page-ranks-nobody-clicks.md`, 800 words, Editor PASS 2026-12-18 ~11:20). Level tag: New. One-line summary for the card: "You rank — but the clicks go to the answer above you." (Writer's line; if the applying agent prefers the source file's own framing, use "Ranking is not clicking — the three reasons the click goes elsewhere." Either is fine; record which was used.)
4. **Add card 29** — "Why your link looks wrong when you share it" (`learn/29-why-your-link-looks-wrong-when-you-share-it.md`, 794 words, Editor PASS this cycle ~17:25). Level tag: New. One-line summary: "No picture on WhatsApp? The card is broken, not your site."
5. **Header counts:** "27 short lessons" → "29 short lessons" (mirror line 1784 subline "Twenty-seven short lessons" → "Twenty-nine short lessons"); fold-count "New ×6" → "New ×8" (mirror line 1780).
6. **Extend `learn/index.md`** to 29: add cards 28 and 29 to the "New — December 2026" section, change "All 27 articles are free forever" to "All 29 articles are free forever".

## Card pattern (copy exactly — mirror lines 1780–1830, card 1 shown)

- `<details class="learn-card" data-level="new">` with `<summary>` containing `<span class="learn-num">28</span>`, `<span class="learn-tag">New</span>`, `<span class="learn-title">…</span>`, `<span class="learn-line">…</span>`, chevron `▾`.
- `<div class="learn-body">` with the article's paragraphs as `<p>`, subheads as `<h3>`/`<strong>` matching the existing cards' style, Further reading as `<p class="learn-further"><em>Further reading: …</em></p>` ABOVE the CTA, and the CTA as `<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>`.
- No v2/change notes to strip (28/29 have none). No new CSS, JS, input, link, email or signup. Do not touch the score, the 2 free fixes, the $49 wording or position, Reviews, or anything else on the page.

## Grounding (apply-hour agent must re-ground first)

- Mirror as read this cycle: `~/workspace/ts-spaces/seo-quick-check/index.html`, 467,742 bytes, mtime 2026-12-18 16:47 UTC (post-Hour-70 build `e2816154`). Line numbers will have shifted if any hour landed since — re-ground the Learn section anchors (header ~1780, card 22 ~2471, card 23 ~2501, card 27 ~2617) before editing.
- Card 22 stale lines (this mirror): 2471, 2473, 2480, 2483, 2491. Card 23 stale lines: 2501, 2503–2507, 2520. Card 27 summary at 2617.
- Queue note: this apply is independent of the hourly team's queued line changes (Hours 66–70) — it touches only the Learn section and header counts. If an hourly build is running or its Builder owns the artifact, WAIT; do not edit over it.

## Verification (same bar as the 02:03 apply, inspection `03c703d8`)

- 29 cards 1–29 in order, correct numbers, titles and level tags; "New — December 2026" group holds 22–29 (8 cards).
- Cards 22/23 bodies match the source files word-for-word (spot-check the finished-18-December sentences); old "around 23 December" / "still rolling out" / "Checked 17 December" strings 0 hits in the Learn section.
- Cards 28/29 bodies match the source files word-for-word; Further reading above the CTA in both; each ends on the #siteUrl CTA.
- Header "29 short lessons", fold-count "New ×8", subline "Twenty-nine short lessons".
- Sample intact (Sunrise Bakery 60/100, Grade C, 26 checks 4/10/12, all 7 fixes, 7-day plan, 53+14+18+15=100, $49 once); one visible #siteUrl; 390px 0px overflow; no console errors.
- `learn/index.md` lists 29 articles with 28/29 in the December section.

## Files

- `hidden_files/learn/22-google-december-core-update.md` (source of truth for card 22)
- `hidden_files/learn/23-google-january-core-update.md` (source of truth for card 23)
- `hidden_files/learn/28-your-page-ranks-nobody-clicks.md` (source of truth for card 28)
- `hidden_files/learn/29-why-your-link-looks-wrong-when-you-share-it.md` (source of truth for card 29)
- `hidden_files/learn/index.md` (extend at apply time)
- `hidden_files/learn/editor-checklist.md` (28 PASS 11:20; 29 PASS ~17:25)
- `hidden_files/blog-cycle-2026-12-18-1719.md` (this cycle's log)
