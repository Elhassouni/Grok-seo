# Design-Polish Brief — SEO Quick Check (Specialist 1: Visual Researcher)

Written 2026-12-16 from the 14 competitor template studies, `competitor-best-tools.md`,
`best-template-brief.md` and `top-competitors-templates-brief.md`. Inspiration only —
never copy any competitor's service, numbers, testimonials, text or design.
Audience: a brand-new site owner with zero traffic who is scared of SEO, not a marketer.
Look: warm, human, vibrant — cream dotted paper, coral/marigold/teal/plum, sticker cards,
handwritten labels, marigold score ring. Ayoub already rejected a dark futuristic 3D
redesign — never propose dark space, glass panels, neon or glowing dials.

## 1. The 5–7 best hook elements, ranked

**1. The hero IS the tool, with a friendly 3-step strip underneath.**
SEOmator, Sitechecker, SEOptimer and Semrush all put the URL box in the hero; Semrush adds
1-2-3 ("enter your link → we read it → your score and first fix"). Why it fits: a scared
new owner never wonders what will happen to them — the answer is one paste away and the
steps are visible before they start. In our look: the link box as a big sticker card with
handwritten numbered steps (1, 2, 3) in coral/marigold/teal, slightly tilted, on dotted
paper. No signup, no email, no waiting.

**2. A human voice right under the score — "you're not alone, most new sites start here."**
SEOmator's founder-signed expert review, Moz's friendly mascot Roger, Yoast's compliments
all prove the same thing: a person explaining the result beats a bare number. Why it fits:
our owner reads 60/100 and hears "I failed"; one warm plain-English sentence ("a good
start — every site begins unseen, and two fixes get Google to notice you") turns the
score into encouragement. In our look: a small hand-drawn doodle helper (scribble arrow,
wobbly underline) next to the marigold ring, second-person voice, no fake person, no
invented name, no fake photo.

**3. A score that visibly climbs — the before → after win moment.**
Surfer's Content Score rises as you write; SpyFu's promo shows 82 → 95 after fixes;
SE Ranking's crawl comparison and Ahrefs' Health Score history do the same. Why it fits:
a zero-traffic owner needs to SEE "you were 60, now you're 74" after fixing — that first
win is the reason they come back and the reason the $49 report feels worth it. In our
look: the marigold ring fills a little further when a fix is ticked or a re-check lands,
with the old score kept beside the new one ("60 → about 74") — a small journey, not a
verdict.

**4. The No. 1 fix is the biggest, warmest card — good news first, weakest area lifted.**
Seobility flags the highest-impact fix, SEOptimer puts the weakest category grade first,
Sitechecker shows "what you keep" of 100 points, and Yoast shows "Good results" before
problems, with a compliment. Why it fits: a scared owner must never face a wall of tasks;
one clear "start here — this one matters most" card plus one named thing already working
("your title is there — a good start") makes the page feel doable. In our look: the top
free fix as a larger sticker card, slightly lifted and tilted, marigold border, with its
points-won-back ("+8") as a handwritten badge; the locked 5 stay below as "hand this to
whoever fixes your site".

**5. Show the real thing next to a doodle — proof beside personality.**
Mangools pairs every real product screenshot with a custom illustration; SEOmator shows a
real report screenshot; Ubersuggest shows a real workspace with a "Solve it" to-do list.
Why it fits: our live Google preview IS the proof — the owner sees their own site the way
Google shows it — and one small hand-drawn arrow or circle around it makes it feel made
by a person, not generated. In our look: the Google preview card with a wobbly hand-drawn
circle and a handwritten label ("this is how Google shows you"), nothing stock, nothing AI-made.

**6. The loop as a small journey strip — "Check → Fix → Re-check → Grow".**
Ubersuggest's "Audit → Solve → Write → Grow → Repeat" workspace and Surfer's 4-step loop
(Track → Compare → Find gaps → Create) both tell the owner what happens next. Why it
fits: it answers the fear "what do I do after the score?" in one glance and frames SEO as
a loop they can finish, not a report they file away — our 7-day plan and "Re-check after
fixing" prompt already say this. In our look: four small sticker steps on the dotted paper,
connected by a hand-drawn dashed path, under the score (this strip already exists in spirit
from Hour 8 — polish it, don't rebuild it).

**7. One plain sentence per fix: why it matters to YOU.**
Semrush asks "Why should I fix this?" per issue; Screaming Frog explains what each issue
is, why it matters and how to fix it; Moz teaches in plain words beside every number.
Why it fits: "fix your title tag" means nothing to a new owner; "this is why Google can't
find you yet — and the 2-minute fix" means everything. In our look: keep the existing
"Do this:" steps, and keep the one warm "why" line at the top of each fix card, in our own
words — a human reason (being found, getting clicks, first visitors), never jargon.

## 2. Animation / motion — tasteful, fast, mobile-first

Rules first: CSS-only where possible (transform + opacity only, never layout properties);
every animation under 300ms except the score count-up (max ~800ms); each animation runs
once, on first view; nothing loops, nothing auto-plays, nothing delays or hides the score
or the fixes; `prefers-reduced-motion` disables all of it; the page must be fully readable
with animations off. The customer is on their phone — test at 390px, 0px overflow.

- **Score count-up + ring fill (the one hero motion).** When the result appears, the
  marigold ring draws itself (stroke-dashoffset) and the number counts up 0 → 60 over
  ~800ms, ease-out. On a re-check, the ring fills further (60 → about 74) and the old
  score stays visible beside the new one. This is the only motion allowed to touch the
  score — never a spinning dial, never a glow.
- **Fix cards pop in once, staggered.** Each fix sticker card fades + rises 8px, 200ms,
  staggered by ~80ms as it scrolls into view (IntersectionObserver, once). The No. 1 fix
  pops first. No bounce, no wobble on the cards themselves.
- **Tick a fix, watch the ring grow.** When the owner taps a fix done (or the sample
  re-check runs), a small hand-drawn check draws itself on the card (stroke animation,
  ~250ms) and the ring fills by that fix's points. Cause and effect, visible in one glance.
- **Doodle arrows draw themselves, once.** The wobbly hand-drawn arrows/circles (SVG
  stroke-dashoffset, ~600ms, on first view) point at the Google preview and the No. 1 fix.
  One draw each, then still. Never a looping scribble.
- **Buttons press, don't flash.** Pill buttons scale to 0.97 for 100ms on tap; the $49 card
  button gets a gentle marigold underline draw on first view. No pulsing, no shaking, no
  attention-grabbing loops.
- **The journey strip fills as you scroll.** The dashed hand-drawn path under the score
  fills in (marigold) as the owner scrolls past each step — a quiet sense of progress, no
  sound, no autoplay.
- **Nothing else moves.** No parallax, no floating shapes, no carousels, no auto-playing
  video, no animated background, no confetti. The dotted paper stays still; the warmth
  comes from colour, handwriting and the one score motion, not from movement.

## 3. Never do this

- Dark space theme, glass panels, neon glows, purple-blue gradients, glowing dials,
  floating 3D shapes, perfect-centred symmetry (Ayoub rejected this look outright).
- Fake anything: no fake reviews, fake customer photos, fake testimonials, fake customer
  counts, fake review stars, fake "users joined" counters, no invented numbers anywhere.
- No signup, no email capture, no paywall, no account wall, no card-required trial, no
  scarcity counter ("0 checks left"), no countdown, no "pay to see your score".
- No red error counts, no warning lists, no grades or words that shame the owner, no
  jargon (crawl, meta, schema) without a plain-English translation.
- No long catalogue page: one path only (link in → score → 2 free fixes → 7-day plan →
  $49 card). No menu of tools, no ten-section guide wall, no feature grid.
- No motion that hides, delays or distracts from the score or the fixes; no looping or
  auto-playing animation; no motion that survives `prefers-reduced-motion`.
- No copying any competitor's service, numbers, testimonials, text or design — inspiration
  only, our own words, our own numbers, our own design.
