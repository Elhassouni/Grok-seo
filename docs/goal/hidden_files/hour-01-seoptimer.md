# Hour 1 Log — SEOptimer (competitors, how they work)

**Sprint:** 24-hour SEO SaaS sprint, Tue 2026-12-15 19:39 → Wed 2026-12-16 19:39 Africa/Casablanca
**Run time:** Tue 2026-12-15 19:41 Africa/Casablanca
**Topic:** SEOptimer — what a visitor sees first, what is free, what is hidden behind signup
**Sources (checked 2026-12-15):**
- https://www.seoptimer.com/ (homepage, crawled 2026-10-12)
- https://www.seoptimer.com/blog/seo-auditing-quick-guide/
- https://www.seoptimer.com/blog/seoptimer-beginners-guide/
- https://crawlraven.com/blog/seoptimer-review (independent review, prices verified Aug 2026)
- https://avatarwebsitedesign.com/uncategorized/technical-seo-audit-tool/

## Findings

1. **One URL in, graded report out in ~30 seconds, no signup.** The free audit on the SEOptimer homepage needs no account at all — the free audit IS the product demo. Paid plans ($29–$59/month, 14-day trial) only unlock the full-site crawl, PDF export and white-label reports.
2. **Category letter grades (A–F) are the first thing you see.** The report groups checks into categories — On-Page SEO, Links, Performance, Usability, Social, Security — each with its own letter grade (e.g. On-Page SEO: B-, Links: C+). The weakest category jumps out instantly, before any detail.
3. **A prioritised, plain-language fix list, not a data dump.** Their homepage promises "a clear, actionable, prioritised list of recommendations". The crawler also turns issues into a to-do list you work through one task at a time.
4. **New angle: AI visibility / GEO.** SEOptimer now checks Google AI Search rankings and whether AI tools (ChatGPT, Gemini, Perplexity) can read and cite the site — "LLM accessibility, identity, and citability". This is a 2025–26 selling point our tool does not yet mention.
5. **The free audit is the lead magnet.** Their top paid tier ($59/month) sells an embeddable audit widget that captures the visitor's email and drops them into the seller's dashboard as a lead. The audit itself is how they sell — the report is the pitch.

## What NOT to copy
SEOptimer's service, numbers, testimonials, text, prices-as-claims, and its white-label/lead-gen widget model. Inspiration only.

## Concrete change suggested for SEO Quick Check
**Add a category grade row to the results.** Keep the score out of 100 and the top 3 fixes first, but above them show one small grade per area (e.g. Titles & Meta, Headings, Speed, Mobile, Security) as a simple letter or colour dot, so the user sees at a glance which area is weakest — exactly what makes SEOptimer's report readable in seconds. This fits the one-link rule: no new inputs, no signup, same single link in.

**Status:** Edit applied and verified by builder (build e69f2d77). Second inspection (7cfda512) confirmed the sample audit still shows its plain "Sample audit" label in the rendered capture and screenshot, and confirmed the live-badge code path in source (green pill + scheme-stripped, escaped URL, gated on isLive from form submit / paste-with-URL). **Not yet verified in a live render:** no captured run submitted a real URL, so no live-audit screenshot exists. A live-browser check is still needed — but the public link still serves the previous version (share not updated; re-sharing needs Ayoub's explicit ask), so the live check must wait until the new build is shared. No code change needed on current evidence. Edit result pending via builder handoff; screenshot to be captured after the edit completes.

## Inspection findings (2026-12-15, sample audit shown)
- Score card: 60/100, Grade C, "Close — a few fixes from competing"; 3 to fix / 10 to improve / 11 already good (24 checks total).
- Area bars: Can Google find and show it? 91% (7 checks); Does it say what it's about? 46% (6 checks); Is the content strong enough? 59% (8 checks); Local visibility 38% (3 checks).
- Checks use ✓ / ! / ✕ with plain-English explanations and a "Fix:" line; no per-category letter grade — percentages serve that role.
- Below: Google preview, page facts (Sunrise Bakery example), "Fix these 3 first", copy-paste title/description/heading, 7-day plan, Copy/Download report buttons, and a note on what the audit can't see (indexing, backlinks, page speed).
