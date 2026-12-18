# Artifact edit spec — "Learn SEO — free" section

STATUS UPDATE 2026-12-18 ~02:08 (blog cycle 01:59): APPLIED — articles 22–27 are now live in the preview build (build `e2c44158`, built 2026-12-18T02:03:11Z, SHA `1ed9647c…`); all 27 articles Editor-passed; Builder verification SUCCEEDED and independent inspection `03c703d8` PASS (27 cards 1–27 in order, "New — December 2026" group, Further reading above CTA, sample intact, 0px mobile overflow, no console errors). Public link still serves v89 — NOT re-shared. The pending batch is now empty; the next batch is article 28 when written and Editor-checked. Known pre-existing item carried: static "27 checks" fallback line vs rendered 26 (hourly team's queued one-line fix, not a regression from this edit).

STATUS UPDATE 2026-12-17 ~23:40 (blog cycle): articles 01–21 are already live in the preview build (merge, live v59, Checker sign-offs on the board); the public link serves v89. The pending batch is now articles 22–27 (22/23/24/25/26 Editor-passed, 27 pending second-eyes check; article 23 got a one-sentence tracker-correction update this cycle, still 800 words). Add those six cards to the existing Learn section, in the same card style, Further reading above the "Try it on your site" CTA, v2 change notes stripped (01/04/06/07/08/09), article 17 date line fixed, sources.md notes for 13/14. Do NOT re-share the public link. The original 9-article spec below is superseded for scope — the applying agent re-checks the board first, as before.

Prepared by the Writer, 2026-12-16 ~17:40. Status: BLOCKED — see "Why not applied" below.
The agent that applies this must re-check the board first: the compact redesign
edit (approved 16:57) was in flight, and Hour 23 was told not to start a
conflicting edit while this team's edit is in flight.

## Why not applied

1. The Writer subagent has no `artifact.status` / `artifact.edit` tools — only
   `artifact.restore` / `artifact.share` / `artifact.unshare` are available to
   it. The edit needs an agent with artifact edit access.
2. Per the team board, the compact redesign (Verdict 1) edit was running on the
   artifact when this job started. The instruction was: if Hour 23's edit is in
   flight, WAIT for it to finish first; do not edit over it. The board still
   lists that edit as running — no completion note was on the board at write
   time. The applying agent must check `artifact.status` for seo-quick-check
   and confirm no edit is in flight before starting.

## The edit (additive only)

- Add ONE new section, "Learn SEO — free", at the very end of the page, after
  the final CTA. Do not remove, change or reorder any existing section, the
  score, the 2 free fixes, the $49 wording, Reviews, or anything else.
- Style: warm hand-made (cream background, sunrise orange, rounded sticker
  cards, handwritten labels) to match the page. Mobile clean at 390px with
  0px horizontal overflow, no console errors.
- Section header copy: "Learn SEO — free" + subline "Nine short lessons, in
  plain words. Free forever — no account, no email, no card, no paywall."
- The 9 articles, in path order, each as a tap-to-open card (e.g. a
  `<details>`-style sticker card): the card shows the level tag, the number,
  the title and one line; tapping opens the full article text on the page.
  Full article texts are the source of truth in these files (do not retype
  from memory — copy from the files):
  1. SEO 101 — "How Google finds your website" — `learn/01-how-google-finds-your-website.md`
  2. SEO 101 — "How your score works" — `learn/02-how-your-score-works.md`
  3. Beginner — "Your title and description — the words Google shows" — `learn/03-title-and-description.md`
  4. Beginner — "Headings that tell Google what your page is about" — `learn/04-headings.md`
  5. Beginner — "Get Google to find you: Search Console and your sitemap" — `learn/05-search-console-and-sitemap.md`
  6. Intermediate — "Words people search for — pick the ones you can win" — `learn/06-words-people-search-for.md`
  7. Intermediate — "Links that help, links that hurt" — `learn/07-links-that-help-links-that-hurt.md`
  8. Professional — "Speed and phones: the checks that lose visitors" — `learn/08-speed-and-phones.md`
  9. Professional — "Can AI assistants find you?" — `learn/09-can-ai-assistants-find-you.md`
- Each article's "Try it on your site" closing points at the audit input at
  the top of the page (anchor/scroll back to the link field).
- Verification required after applying (same bar as other builds): sample
  audit intact (Sunrise Bakery 60/100, Grade C, 53/14/18/15, 2 free fixes
  +6/+8, $49 once), 390px mobile 0px overflow, no console errors, screenshots
  (mobile + full page + the Learn section open on one article).

## Files

- `hidden_files/learn/index.md` — path order + levels.
- `hidden_files/learn/sources.md` — source notes (Researcher).
- `hidden_files/learn/01-…md` … `09-…md` — the 9 articles.

STATUS UPDATE 2026-12-18 ~17:30 (blog cycle 17:19): NOT APPLIED — artifact free at 17:19 (`artifact.status`: no build running, public link shared, still v89) but Hour 71 starts 17:41 and its Builder applies Hour 66's comparison line, so an edit starting now would collide. Files written, waiting. The pending batch is now: (1) replace card 22 body with source file 22 and card 23 body with source file 23 — the artifact cards still say the December update "should finish around 23 December" and is "still rolling out" (mirror lines 2471–2520, post-Hour-70 build, 467,742 bytes, mtime 16:47); source files already say it finished 18 December; (2) add card 28 (Editor PASS 11:20) and card 29 (Editor PASS this cycle ~17:25, 794 words); (3) header 27 → 29 lessons, New ×6 → ×8; (4) extend `learn/index.md` to 29 at apply time. Full spec: `hidden_files/learn/apply-spec-28-29.md`. Do NOT re-share the public link.
