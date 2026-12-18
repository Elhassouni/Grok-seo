# SEO Quick Check — Apply-It Design Spec: every fix easy to apply
Date: 2026-12-15 · Tool: SEO Quick Check (artifact slug `seo-quick-check`)
Role: Apply-It Designer specialist, Solution Presentation team
Status: Design spec only — do NOT edit the artifact from this file. No share, no signup/email/payment added.

## 0. Design principle

A customer on a phone (WhatsApp traffic, 390px first) must be able to read a fix,
copy the exact text, know exactly where to paste it, and know how to check it
worked — without knowing any SEO words, without scrolling sideways, and without
guessing. Every fix is a job, not a report line.

- One-link only: the customer gives only their website link. No keywords,
  description, location, interests, business-type, or signup/email/password
  fields — ever.
- Sample audit stays: Sunrise Bakery, 60/100, Grade C, until a real link is audited.
- Free view shows a couple of issues fully (the top 2 by impact). Full detail is
  behind the order step. No invented prices anywhere in this spec — the order
  step is referred to only as "the order step / full report".
- No jargon in customer copy: no "on-page", "crawl", "indexation", "SERPs",
  "meta" unexplained. Where a technical word is unavoidable (title, description,
  main heading), it is explained in plain words on first use.

## 1. Results page order (single column, 390px first)

Order is fixed. Do not reorder sections to "make room".

| # | Section | What it is | Free view | Unlocked (full report) view |
|---|---------|------------|-----------|------------------------------|
| 0 | Hero / input (top of page, before any result) | Headline, one link field, one button | As today | As today |
| 1 | **Score card** | Big score /100, letter grade, "Your live audit" badge with audited URL on real-link audits only, one-line plain verdict | Fully shown | Fully shown |
| 1a | Area bars — inside the score card, not a separate section | 4 plain-English area bars, worst first, each with a letter + thin bar | Fully shown | Fully shown |
| 2 | **Fixes — "Fix these first"** | Fix cards in impact order, numbered, highest impact first (see §2) | Top 2 fully shown; remaining fixes as locked teaser cards (title + why it matters readable, steps/copy hidden) | All fixes fully shown, in the same order |
| 3 | **Order step** | One card: what the full report unlocks, one button | Shown directly after the free fixes, before the locked teasers | Replaced by confirmation line: "You're in — your full report is unlocked." |
| 4 | **"What Google shows" preview** | Google-style preview: blue link title, green/grey URL, grey description text, before/after where a fix changes it | Locked in free view — title + one line only, preview itself hidden | Fully shown, updated to show the fixed title/description |
| 5 | **7-day plan** | "Your next 7 days — one small job a day", one card per day, Days 1–3 = Top 3 fixes | Days 1–2 fully open; Days 3–7 title + time only, steps locked | All 7 days fully open |
| 6 | Footer | "Check another website" link (resets to hero, keeps one-link flow) | Shown | Shown |

### 1.1 Score card — exact layout (390px)

- Card: full width (358px content width inside 16px side padding), white card,
  16px corner radius, 1px light border, 16px internal padding, 16px gap below.
- Top row: "Your live audit" badge (pill, 13px text, 28px tall) + audited URL
  underneath it, 13px, `word-break: break-all`, one or two lines, never clipped,
  never overflowing. Sample audit shows "Sunrise Bakery" instead of a URL badge.
- Score row: score number 56px bold (e.g. "60"), "/100" 20px, grade pill
  "Grade C" 32px tall, 15px bold text, to the right of the score.
- Verdict line directly under the score, 16px, 2 lines max, plain English.
  Sample: "Google can find your site, but a few simple things are holding it back."
- Score bands (plain words, shown as a small line under the verdict, 14px):
  "80 or more — doing well · 50–79 — a few fixes will help a lot · Under 50 — needs work first."
- Area bars (inside the same card, under the verdict, 12px gap between bars):
  4 rows, worst first. Each row: plain label 15px (e.g. "What Google reads on
  your page", "How quick and easy your site is to use", "What your pages say
  about your business"), letter on the right, thin bar 8px tall, full width.
  Bar labels use plain words only.

### 1.2 Section headings

- "Fix these 3 first — they make the biggest difference. Start with No. 1. Don't skip ahead."
  — 20px bold, 2 lines max on 390px, 16px gap below.
- "What Google shows" — 20px bold, with subline 15px: "This is what people see
  before they click. Fix the title and description above and this changes too."
- "Your next 7 days — one small job a day" — 20px bold, subline 15px:
  "One small job a day. About 10–30 minutes each."

## 2. The fix card — anatomy (every fix, no exceptions)

Every fix card, free or unlocked, has exactly these blocks in this order.
Nothing is optional. If a block does not apply (e.g. a platform has no
equivalent step), write "Not needed on [platform]" — never leave it blank.

```
┌──────────────────────────────────────────────┐
│ [1]  [HIGH IMPACT]              [~10 min]    │  ← header row
│                                              │
│ Your page title is too long and unclear      │  ← plain headline, 18px bold
│ Why it matters: Google shows only the first  │  ← 15px, 2 lines max
│ part, so people can't tell what you do.      │
│                                              │
│ Do this, in order:                           │  ← 16px bold
│  1. …                                        │
│  2. …                                        │
│  3. …                                        │
│                                              │
│ ┌──────────────────────────────────────────┐ │
│ │ Copy this — paste it exactly as it is:   │ │
│ │                                          │ │
│ │ Sunrise Bakery | Fresh Bread, Cakes &    │ │
│ │ Pastries                                 │ │
│ │ (46 characters — fits on Google)         │ │
│ └──────────────────────────────────────────┘ │
│ [          Copy — full width, 48px         ] │  ← copy button
│                                              │
│ Where to click:                              │
│  WordPress / Wix / Shopify tabs or lines     │
│                                              │
│ How long: about 10 minutes                   │
│                                              │
│ ✓ How to check it worked: …                │  ← check line, see §4
└──────────────────────────────────────────────┘
```

### 2.1 Exact layout / sizes (390px viewport)

- Page: viewport 390px wide. Side padding 16px each side. Content width
  358px. `min-width: 0` on all grid/flex children; long URLs and copy text use
  `overflow-wrap: anywhere` / `word-break: break-all`. Target: **0px horizontal
  overflow, no clipped text, no element touching the screen edge**.
- Card: full content width (358px), 16px radius, 1px border, 16px padding,
  16px gap between cards, 24px gap between sections.
- Header row: number badge 32×32px circle, 17px bold white-on-red (High) or
  white-on-amber (Medium); impact tag pill 28px tall, 13px bold uppercase
  ("HIGH IMPACT" red fill, "MEDIUM IMPACT" amber fill); time pill on the
  right, 28px tall, 13px ("~10 min"). All three fit on one row at 390px —
  if the headline is long, the time pill wraps to the next line, never clipped.
- Headline: 18px bold, line-height 1.3, max 3 lines.
- "Why it matters": 15px, line-height 1.5, max 2 lines, muted colour.
- "Do this, in order:" label: 16px bold, 12px gap above, 8px below.
- Steps: numbered list, 15px, line-height 1.55, 8px gap between steps.
  Each step starts with a verb ("Open…", "Paste…", "Press Save").
  3–5 steps per fix, never more than 5. One action per step.
- Copy-paste box: light-grey background, 12px radius, 12px padding, 15px
  monospace or 15px regular text, `overflow-wrap: anywhere`, character count
  line under the text in 13px muted ("46 characters — fits on Google").
  The box is selectable text; tapping it selects all.
- Copy button: **full width (326px inside the card), 48px tall, 16px bold**,
  green fill, white text, 12px radius, 8px gap below the copy box.
  On tap: label changes to "Copied ✓" for 2 seconds, then back to "Copy".
  Minimum tap target anywhere on the page is **44px** — no button, tab, tick
  box or link is smaller than 44×44px.
- "Where to click": 15px, label bold ("Where to click:"), then one line per
  platform where relevant (WordPress / Wix / Shopify). Each line is a
  click-path with "›" separators, e.g. "WordPress › Edit page › SEO title".
  If the customer is on another platform, the first line is the generic path
  ("Your website editor › Page settings › Page title").
- "How long": one line, 15px: "How long: about 10 minutes." (10–30 min per fix.)
- "How to check it worked": green-tinted box, 12px radius, 12px padding,
  15px text starting "✓ How to check it worked: …" — one concrete check the
  customer can do themselves, with an immediate check (now) and a Google
  check (in a few days). See §4 for the exact lines for title, meta, H1.
- One-thumb scanning: each card is scannable in one thumb-scroll — headline,
  tag and time visible without opening anything; no accordions inside a fix
  card; no horizontal scrolling inside a card.

### 2.2 Impact tags

- "HIGH IMPACT" — red pill. Top 3 fixes, and any failing check that moves the
  score most. Always on Fix No. 1 and No. 2 in the free view.
- "MEDIUM IMPACT" — amber pill. Remaining fixes.
- Tag text is always uppercase, 13px bold, 28px tall, never clipped.

### 2.3 Free vs locked fix cards

- Free fix card: full card as in §2.1/§2.2.
- Locked teaser card: same header (number + tag + time) and headline and
  "Why it matters" readable; the "Do this, in order:" steps and the copy-paste
  box are blurred/greyed and unreadable; footer line: "Locked — in the full report".
  No copy button on a locked card.

## 3. Worked example — Fix No. 1: the title fix (Sunrise Bakery sample)

This is the reference card. Build every other fix card to this pattern.

### Fix No. 1 — card as the customer sees it

- **Header:** [1] · **HIGH IMPACT** · ~10 min
- **Headline:** Your page title is too long and unclear
- **Why it matters:** Google shows only the first part of your title, so people
  searching can't tell what you do — and they click someone else instead.
- **Do this, in order:**
  1. Copy the new title in the box below (press the Copy button).
  2. Open your homepage in your website editor.
  3. Find the page title box (see "Where to click" below) and delete the old title.
  4. Paste the new title in, exactly as copied.
  5. Press Save / Publish, then check it worked (see the green box at the bottom).
- **Copy-paste box:**
  > Sunrise Bakery | Fresh Bread, Cakes & Pastries
  >
  > 46 characters — fits on Google (keep titles under 60 characters).
- **Copy button:** full width, 48px tall, label "Copy" → "Copied ✓" for 2 seconds.
- **Where to click:**
  - WordPress › Edit your homepage › scroll to the Yoast SEO (or Rank Math) box › "SEO title" — paste there, then Update.
  - Wix › Pages & Menu › click your homepage › SEO Basics › "Title tag" — paste there, then Publish.
  - Shopify › Online Store › Preferences › "Title and meta description" (homepage) — paste the title there, then Save. For any other page: open that page/product › "Search engine listing" › Page title.
  - Other editor › Page settings › Page title.
- **How long:** about 10 minutes.
- **How to check it worked:** "Open your homepage — the words in your browser tab at the top should now be your new title. In a few days, search Google for your site name — your new title should be the blue link text."

### Notes for the builder (title fix)

- The suggested title is built from what the tool read from the site itself
  (business name + what it sells). Never invent a town, service or keyword the
  site does not show. If the site shows no town, leave the town out.
- Character count in the copy box must be the true count of the suggested text
  (46 in the example). Re-count if the text changes; never hard-code the count.
- Title rule shown to the customer: "Keep titles under 60 characters."

## 4. "How to check it worked" — exact lines

Use these lines word-for-word in the green check box of each fix card
(adapt only the quoted text being checked). Each line gives an immediate
check the customer can do now, plus what to expect on Google later.

### Title fix
> ✓ How to check it worked: Open your homepage — the words in your browser tab
> at the top should now be your new title. In a few days, search Google for
> your site name — your new title should be the blue link text.

### Meta description fix
> ✓ How to check it worked: Search Google for your site name in a few days —
> your new description should be the grey text under the blue link. Right now:
> open your page, look at the Google preview in this report — it should show
> your new description. If it still shows the old words, press Save / Publish
> again and re-check this page tomorrow.

Plain headline for the meta card: "Your page has no description for Google"
(or "Your page description is too short" — whichever the audit found).
Copy box for the meta fix holds the full suggested description (120–160
characters, with the true character count shown). Where to click:
WordPress › Edit page › Yoast SEO / Rank Math › "Meta description";
Wix › Pages & Menu › page › SEO Basics › "Meta description";
Shopify › Online Store › Preferences › "Title and meta description" (homepage)
or page/product › "Search engine listing" › Description.

### H1 (main heading) fix
> ✓ How to check it worked: Open your page — the big heading at the top
> should be your new main heading, and there should be only one big heading
> like it on the page. Then re-run this check — the "only one main heading"
> check should now pass.

Plain headline for the H1 card: "Your page has no clear main heading"
(or "Your page has more than one main heading" — whichever the audit found).
Copy box holds the suggested main heading text (the page's main topic in plain
words, e.g. "Fresh bread, cakes and pastries, baked every morning").
Where to click:
WordPress › Edit page › click the big heading at the top › change it to
"Heading 1" in the block toolbar (only one Heading 1 per page);
Wix › click the big heading › Text settings › set it as "Heading 1";
Shopify › Online Store › Themes › Customise › click the heading section ›
edit the heading text (theme headings are usually Heading 1 already — check
there is only one).
"How long" for the H1 fix: about 10 minutes.

## 5. Sticky bar — "Copy top 3 fixes" (results only)

- Appears only on the results screen, never on the hero/input screen.
- Position: fixed to the bottom of the viewport, full width (390px), 56px tall,
  safe-area padding at the bottom, white background with a top border/shadow.
- Button inside: full width minus 16px side margins (358px), **48px tall**,
  16px bold, green fill, label exactly: "Copy top 3 fixes".
- Tap: copies the top 3 fixes (headline + "Do this" steps + copy-paste text
  for each, numbered 1–3, plain text). Confirmation: label changes to
  "Copied ✓" for 2 seconds.
- Free view: the same bar copies the 2 free fixes and shows a one-line note
  above the button: "1 more fix is in the full report." (The bar label stays
  "Copy top 3 fixes" so the customer learns what the full report holds.)
- Page bottom padding: **96px** on the results screen so the last card and
  the footer link are never hidden behind the sticky bar.
- The sticky bar never covers the Copy button inside a fix card while that
  card is being read — 96px bottom padding plus 16px card gap guarantees this.

## 6. Mobile-first rules (390px) — checklist for the builder

- [ ] Viewport 390px: 0px horizontal overflow on hero and on results.
- [ ] No clipped text anywhere: headlines, tags, URLs, copy boxes, buttons.
- [ ] All tap targets ≥44×44px: Copy buttons 48px, hero button 56px,
      sticky-bar button 48px, platform lines / tick boxes ≥44px.
- [ ] Input: 56px tall, 16px font, `type=url`, no iOS zoom on focus.
- [ ] Hero button: full width, 56px tall, 17px bold.
- [ ] One-thumb scanning: one column only; score → fixes → Google preview →
      7-day plan; nothing side-by-side at 390px.
- [ ] Long URLs and long copy text wrap (`overflow-wrap: anywhere`), never
      push the page wider.
- [ ] Sticky bar on results only; 96px bottom padding on results.
- [ ] No signup, email, keyword, description, location or interest fields.
- [ ] No invented prices; no owner playbook; no copied competitor text.

## 7. 7-day plan — professional layout (summary, for order context)

- Heading: "Your next 7 days — one small job a day".
- Vertical timeline, one card per day, single column at 390px.
- Each day card: Day number badge (32×32px) + task title 17px bold,
  "What to do" 2–4 short numbered steps, "Time: about X min" (10–30 min),
  "How to check it worked" one concrete line (same pattern as §4).
- Fixed mapping: Day 1 → Fix No. 1, Day 2 → Fix No. 2, Day 3 → Fix No. 3,
  Days 4–7 → remaining fixes, one per day, in impact order.
- Free view: Days 1–2 open, Days 3–7 title + time only, steps locked.
  Unlocked view: all 7 days open; each day card links to its fix card
  ("See Fix No. N above").

## 8. What this spec does NOT do

- Does not edit the artifact, does not share it, does not add signup, email,
  payment, Stripe/checkout, or any new input field.
- Does not set a price — the order step is described without a price in this
  spec; pricing is a separate owner decision.
- Does not copy any competitor's service, numbers, testimonials or text.
