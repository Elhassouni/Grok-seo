# Competitor-Match #2 — Copy-paste JSON-LD generator ("Your business profile, ready to paste"): ready-to-apply spec

**Queue item:** gap-map §3 item 2 (free-tool #4). **Matches:** SEOmator Schema Markup Generator (free, no signup), Sitechecker Schema Markup Checker (free), IMVASA schema generator + validator (free), SEOintent schema generator (free).
**Date:** Thursday 2026-12-17, ~11:45–12:00 Africa/Casablanca.
**Status:** SPEC ONLY. NOT applied. Hour 41's thin-page honesty line build is in flight (started 11:41) and Hour 42 holds the "Share my score" button — the artifact is LOCKED until Hour 41's Checker signs off (v74 live). This spec applies in the next free window after that, re-grounded against the live version at apply time (see §NOTE FOR THE APPLY BUILDER).
**Grounded against:** live v73 — verified this hour by first-hand mirror reads (`~/workspace/ts-spaces/seo-quick-check/index.html`, 5,402 lines, 421,736 bytes, modified 2026-12-17 11:45, md5 `8d4fbee2db66a29299016f6377c2f70e`). Mirror and live agree on every anchor below (live still v73 at spec time, per the board).

## Source

Gap-map `hidden_files/competitor-match-gap-map.md` §3 item 2: "Your business profile, ready to paste" — a LocalBusiness/Organization JSON-LD block built only from facts the page itself states (name, city, type from URL/topic), copy button, one-line "paste this in your site's head". Any fact the page does not state is left out and named ("I couldn't find your opening hours on this page — add them and re-run"). Same honesty rule SEOmator states: risky claims stay blocked until confirmed. Size MEDIUM. Must not touch: schema check row (Hour 22), drafter, $49 card, one-link rule.

## Verdict of the re-grounding

- **CORRECTION 1 — the card does NOT go inside the fold after the drafter.** The drafter ("Copy-paste improvements", `#suggestBox`) lives INSIDE the closed-by-default `<details class="fold-block" id="checksFold">` (line 1458, no `open` attribute; "checksFold" occurs exactly once in the whole file, so no JS opens it). Placing the new card literally "after the drafter" would hide it behind a click — a click gate on a free tool, which the queue item forbids ("free with no click gate"). Placement (§3, Edit A) is therefore the first always-visible spot after the drafter: immediately after the fold's closing `</details>`, before "Check another website". It sits directly below the Detailed checks fold that contains the drafter, above the $49 card, inside the `#audit` results section — visible on the sample audit and on a live audit with no click.
- **CORRECTION 2 — the `@type` must come from `node.type`, never from `bizType`.** The task brief named `bizType` as a field to use. Verified: `bizType` (lines 3023–3025) is built with `schemaPlainType(n)`, which returns plain words — `"Bakery"` for a bakery, but `"your local business"` for a plain LocalBusiness (line 2634) and `"your business"` for an Organization (line 2636). Those are sentence words, not schema.org type names, and must never appear as `@type`. The type name lives on the schema node itself: `type:LOCAL_BUSINESS_TYPES[key]||schemaTypeName(t)` (line 2745) — e.g. `"Bakery"` for the sample. §3 pins the rule: `@type` = first LocalBusiness-subtype `node.type`, else `"LocalBusiness"` when `isLocal`, else `"Organization"`.
- **CORRECTION 3 — the page object has NO phone, address, hours or price-range field.** `parseHtml` (lines 2714–2780) extracts `title`, `meta`, `ogSiteName`, `ogTitle`, `h1s`, `h2count`, `content`, `robots`, `canonical`, `viewport`, `schemaCount`, `schemaTypes`, `schemaName`, `city`, `schemaNodes`, `schemaParsedCount`, `schemaBrokenReason`, `imgTotal`, `imgNoAlt`, `internalLinks`, `totalLinks`, `host`. There is no telephone / street-address / opening-hours / price-range field, and `analyze()` only ever tests phone/hours by regex (`hasPhone`, line 3000; the G4 "Contact / hours info found" row, line 3138) without capturing the values. The generator therefore uses exactly five facts (§2) and names phone / street address / opening hours as missing lines. It never parses prose into `openingHoursSpecification` and never reuses the page's own JSON-LD telephone/hours — that is a possible later build, explicitly NOT this one (§7).
- **REFINEMENT (not a correction) — the missing-facts lines say "labelled details", not "on this page".** The gap-map's example ("I couldn't find your opening hours on this page") would be false for the sample: the sample's visible text DOES say "We are open seven days a week, Monday to Sunday, 7am to 6pm" (SAMPLE_HTML, line 5232). Hours in plain prose are not labelled details a machine can read, so the lines use the page's own vocabulary — the schema row calls it "labelled for Google" (line 2677) — and say the fact is not in "your page's labelled details". That stays true whether the prose mentions hours or not. §2 pins the exact wording.
- **REFINEMENT — the thin-page rule reuses the drafter's own test.** `wc=words(content).length` (line 3110) and `drafterThin=wc<40||…` (line 3298) already define "too thin to build from" for this page. The JSON-LD card uses the same `wc<40` threshold and the same `wc` variable — one definition of thin, not two. The sample is not thin (wc ≈ 132: h1 + 3 paragraphs, counted this hour).
- **VERIFIED — no copy code needs writing.** The delegated `[data-copy]` click handler (lines 5255–5259) already copies any element's text and flips the button to "Copied" for 2 seconds; `copyText(text,noteEl)` (line 5244) already has the clipboard + textarea fallback. The new card reuses both by using a `data-copy` button, exactly like `copyBoxHtml` (line 3683) and the drafter's Copy buttons (line 4710). No new copy function.
- **VERIFIED — no new CSS is needed.** The card reuses `.suggest` (lines 243, 199), the code box reuses `.copy-box` + `.v` (lines 142–145, incl. `white-space:pre-wrap` so the JSON keeps its line breaks, and `overflow-wrap:anywhere` so long lines wrap), the button reuses `.btn .btn-primary .copy-btn` (line 3683 pattern). Missing-facts lines reuse the inline muted style of the suggestBox intro (line 1464). No new class, no new rule.
- **VERIFIED — the existing fix-card schema snippet is a different thing and stays.** `copyFixFor` (line ~3587) already returns a schema JSON snippet for the Schema fix card: `'{"@context":"https://schema.org","@type":"LocalBusiness","name":"'+name+'","address":{"@type":"PostalAddress","addressLocality":"'+(loc||"[your city]")+'"}}'`. That is a fix-card copy box with a `"[your city]"` placeholder. The new generator must NOT reuse it (string concatenation, placeholder inside the JSON) — §3 builds with `JSON.stringify(obj, null, 2)` instead, and the fix-card snippet stays byte-identical.
- **HELD items confirmed absent (0 hits in the mirror):** the Hour 29 sequencing line ("Do the 2 free fixes first…") and the Hour 30 "first check" sentence — 0 hits for both, correctly held, stay out. Hour 41's thin-page line is also not landed yet — 0 hits for "one-page site" / "very little written" — so this spec is grounded against v73 and must be re-grounded against v74 at apply time.
- **All other anchors verified against v73** (line numbers are v73): the suggestBox HTML (lines 1463–1467); the suggestList render (lines 4703–4712); the schema check row `add(G1,"Schema markup",schema.status,schema.detail,schema.fix,5).schemaState=schema.state;` (line 3080); `analyze(html,url,label,isLive,isSample,robots,sitemap,pageHeaders)` (line 2994); `detectTopic` (line 2784), `detectName` (line 2799), `pageWordSet` (line 2814, the field list `p.title,p.meta,p.h1s,p.content,p.schemaName,p.city,p.ogSiteName`); the honesty lines (lines 1322–1324, "27 checks"); the $49 card (lines 1474–1490); the re-check prompt (lines 1417–1420); exactly one `id="siteUrl"` (one-link rule); the score strip (`$("scoreHowLine").textContent="How your score is worked out: "+roundedShares.join(" + ")+" = 100"`, line 3247); `esc()` (line 2475); the audit section `<section id="audit" …>` (line 1270).

## ONE concrete change (QUEUED for the next free window — NOT applied now)

Add one "Your business profile, ready to paste" card to the audit results — a LocalBusiness/Organization JSON-LD block built ONLY from facts the page already read, with a Copy button and the facts the page does not state named underneath in plain words. Never an invented phone number, address, opening hours or price range. Never an invented block, never an empty `{}`.

(1) WHAT: one new card in the results, in the same visual language as the drafter (`.suggest` card, `.copy-box` code box, `.btn btn-primary` Copy button), visible on every audit (sample + live), free, with no teaser, no unlock, no click gate. It uses only the page object the drafter already uses — no new fetch, no new input, no new check row, no new fix card, no score change. It is a generator card, not a check: it never touches the 53/14/18/15 weights, never becomes one of the 7 fixes, and adds no email/account/signup wording.

(2) EXACT COPY (our own words, confirmed against live copy style — plain-English, brand-new-owner voice):

- Card heading (static HTML, Edit A): `Your business profile, ready to paste`
- Card intro (static HTML, Edit A): `Hidden code that labels your business for Google — built only from facts already on your page. Paste it in your site's head.` (This is the one-line "paste this in your site's head" instruction from the queue item.)
- Code box label (JS, Edit B, same shape as `copyBoxHtml`): `Copy and paste this · {N} characters` — {N} is the real character count of the JSON text, exactly as `copyBoxHtml` computes it (`text.length+" characters"`, line 3680).
- Copy button (JS, Edit B): `Copy` — flips to `Copied` for 2 seconds via the existing delegated handler (lines 5255–5259), exactly like every other Copy button on the page.
- Missing-facts lines (JS, Edit B — one line per missing fact, shown ONLY when that fact is absent, never when present):
  - City absent: `I couldn't find your city in your page's labelled details — add it to your page and re-run.`
  - Description absent: `I couldn't find a page description in your page's code — add one and re-run.`
  - Phone: `I couldn't find a phone number in your page's labelled details — add it to your page and re-run.`
  - Street address: `I couldn't find a street address in your page's labelled details — add it to your page and re-run.`
  - Opening hours: `I couldn't find your opening hours in your page's labelled details — add them to your page and re-run.`
  - No line for price range: price range is explicitly OUT of this build's fact set (see §7) — not included in the JSON, not named. A price range is the owner's judgement call, and naming it on every audit would nag.
- Thin-page line (JS, Edit B — shown ONLY when `wc<40`, the drafter's own threshold, line 3298): `There isn't much on this page to put in a profile yet — add a sentence about what you sell and where, then re-run.`
- No new heading anywhere else, no "free" badge, no link added inside the card, no email/account/signup wording. No claim anywhere in the card that the profile guarantees ranking, indexing, or AI mentions — it says only what the page states.

(3) THE BLOCK — the JSON-LD template (JS, Edit B):

- Facts used, exactly five, all from the page already read — no other field, no invented value:
  1. `name` = `name` — the `detectName(p)` local in `analyze()` (line 2998: og:site_name → schema name → title tail → host-derived). OMIT the field when `name` is the literal fallback `"Your Business"` (detectName's last resort, line ~2804) — a fallback is not a stated fact.
  2. `@type` = first LocalBusiness-subtype `node.type` from `p.schemaNodes` (the schema.org name, e.g. `"Bakery"` — `type:LOCAL_BUSINESS_TYPES[key]||schemaTypeName(t)`, line 2745); else `"LocalBusiness"` when `isLocal` (line 3001); else `"Organization"`. NEVER `bizType` / `schemaPlainType()` — those return plain words (`"your local business"`, line 2634), not type names (Correction 2).
  3. `description` = `p.meta` (the page's own meta description). OMIT when empty.
  4. `url` = `url` — the audited URL, the link the customer gave. OMIT when empty (pasted-code audits). The Checker verifies it equals the audited URL exactly (§6). Known limit, recorded not hidden: when the audited page is a sub-page (the sample is `/birthday-cakes`), the `url` is that page, not the homepage — the owner may swap in their homepage address. No card copy is added for this now; it is a parent decision for a later hour.
  5. `address` = `{"@type":"PostalAddress","addressLocality":loc}` — ONLY when `loc` (`p.city`, line 2998) is non-empty. No street address, no postal code, no region: none of those are in the page object (Correction 3).
- Key order, pinned (JSON.stringify preserves insertion order): `@context`, `@type`, `name`, `description`, `url`, `address`.
- Build with `JSON.stringify(obj, null, 2)` — never string concatenation (the fix-card snippet at ~3587 concatenates and embeds a `"[your city]"` placeholder; that pattern is forbidden here). Render with `esc(jsonText)` into the `.copy-box .v` element, exactly as `copyBoxHtml` does (line 3683).
- Sample block (exact — verified against SAMPLE_HTML, lines 5223–5233: title `Sunrise Bakery | Fresh Bread, Cakes, Pastries and More in Town`; meta `Welcome to our website. We make many products. Contact us for more information about what we do.`; og:site_name `Sunrise Bakery`; JSON-LD `@type Bakery`, name `Sunrise Bakery`, addressLocality `Austin`; URL `https://sunrisebakery.example/birthday-cakes`):
```json
{
  "@context": "https://schema.org",
  "@type": "Bakery",
  "name": "Sunrise Bakery",
  "description": "Welcome to our website. We make many products. Contact us for more information about what we do.",
  "url": "https://sunrisebakery.example/birthday-cakes",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Austin"
  }
}
```
  - Sample missing-facts lines, exactly three (city and description are present, so no lines for those): phone, street address, opening hours — in that order. The hours line shows even though the sample's visible text says "We are open seven days a week, Monday to Sunday, 7am to 6pm": those hours are prose, not labelled details, and the generator never parses prose into `openingHoursSpecification`. The Checker must expect the hours line on the sample, not flag it as wrong.
  - Sample is not thin (wc ≈ 132), so no thin-page line on the sample. Sample score stays 60/100, Grade C.

(4) PLACEMENT (verified v73 anchors): two edits, nothing else.

- **Edit A — the card shell (static HTML).** Immediately AFTER the checksFold closing `</details>` and immediately BEFORE the "Check another website" paragraph. The drafter it follows lives inside the fold (lines 1463–1467); the fold is closed by default (line 1458, no `open` attribute, no JS opens it), so this is the first always-visible spot after the drafter (Correction 1). The card sits inside the `#audit` results section (line 1270), above the $49 card, and re-renders per audit via Edit B.
  - OLD (verbatim, lines 1468–1472):
```
      </details>

      <p class="check-another"><button type="button" class="linklike" data-action="reset">Check another website</button></p>
```
  - NEW (verbatim — insert the shell between the two lines; nothing else on those lines changes):
```
      </details>

      <div class="suggest" id="jsonldBox">
        <h3>Your business profile, ready to paste</h3>
        <p style="color:var(--muted);margin-bottom:14px;font-size:1rem">Hidden code that labels your business for Google — built only from facts already on your page. Paste it in your site's head.</p>
        <div id="jsonldBody"></div>
      </div>

      <p class="check-another"><button type="button" class="linklike" data-action="reset">Check another website</button></p>
```
  - Never inside the fold, never inside the $49 card (`#orderCard`), never behind the `$49` unlock, never in the dashboard, never in the 7-day plan, never in a fix card.
- **Edit B — the build + render (JS, inside `analyze()`).** Immediately AFTER the `$("suggestList").innerHTML=…` assignment (lines 4703–4712), in the same function scope — `name`, `topic`, `loc`, `isLocal`, `p`, `url`, `wc`, `isSample` are all in scope there. No new function, no new fetch, no change to the suggestList assignment itself.
  - OLD (verbatim, lines 4703–4712):
```
  $("suggestList").innerHTML=drafterThin
    ?'<p class="draft-thin">'+esc(thinMsg)+'</p>'
    :'<p class="draft-limits">Google shows about the first 60 characters of a title and about the first 155 of a description — aim for 50–60 for a title and 120–160 for a description.</p>'
    +suggestions.map(function(s,i){
      return '<div class="suggest-item"><div class="k">'+esc(s[0])+'</div><div class="v" id="sug'+i+'">'+esc(s[1])+'</div>'
        +(s[2]?'<p class="draft-verdict">'+esc(s[2])+'</p>':"")
        +'<button class="btn btn-ghost copy-btn" type="button" data-copy="sug'+i+'">Copy</button></div>';
    }).join("");
```
  - NEW (verbatim OLD block, then append the JSON-LD build + render — the code below is the prescribed logic, written in the file's existing style; the Builder writes it exactly as specified, with no extra behaviour):
```
  $("suggestList").innerHTML=drafterThin
    ?'<p class="draft-thin">'+esc(thinMsg)+'</p>'
    :'<p class="draft-limits">Google shows about the first 60 characters of a title and about the first 155 of a description — aim for 50–60 for a title and 120–160 for a description.</p>'
    +suggestions.map(function(s,i){
      return '<div class="suggest-item"><div class="k">'+esc(s[0])+'</div><div class="v" id="sug'+i+'">'+esc(s[1])+'</div>'
        +(s[2]?'<p class="draft-verdict">'+esc(s[2])+'</p>':"")
        +'<button class="btn btn-ghost copy-btn" type="button" data-copy="sug'+i+'">Copy</button></div>';
    }).join("");

  /* Match #2 — JSON-LD generator: LocalBusiness/Organization block from
     facts the page already states only. No prose parsing, no invented
     phone/address/hours/price range. Built with JSON.stringify, never
     string concatenation (the fix-card schema snippet concatenates and
     embeds a "[your city]" placeholder — never reuse it here). */
  var jsonldType="Organization";
  (p.schemaNodes||[]).forEach(function(n){
    if(jsonldType==="Organization"&&LOCAL_BUSINESS_TYPES[n.key])jsonldType=n.type;
  });
  if(jsonldType==="Organization"&&isLocal)jsonldType="LocalBusiness";
  var jsonldObj={"@context":"https://schema.org","@type":jsonldType};
  if(name&&name!=="Your Business")jsonldObj.name=name;
  if(meta)jsonldObj.description=meta;
  if(url)jsonldObj.url=url;
  if(loc)jsonldObj.address={"@type":"PostalAddress","addressLocality":loc};
  var jsonldText=JSON.stringify(jsonldObj,null,2);
  var jsonldMissing=[];
  if(!loc)jsonldMissing.push("I couldn't find your city in your page's labelled details — add it to your page and re-run.");
  if(!meta)jsonldMissing.push("I couldn't find a page description in your page's code — add one and re-run.");
  jsonldMissing.push("I couldn't find a phone number in your page's labelled details — add it to your page and re-run.");
  jsonldMissing.push("I couldn't find a street address in your page's labelled details — add it to your page and re-run.");
  jsonldMissing.push("I couldn't find your opening hours in your page's labelled details — add them to your page and re-run.");
  var jsonldThin=wc<40;
  var jsonldHasFacts=!!(jsonldObj.name||jsonldObj.url||jsonldObj.description||jsonldObj.address);
  $("jsonldBody").innerHTML=(jsonldThin?'<p style="color:var(--muted)">There isn\'t much on this page to put in a profile yet — add a sentence about what you sell and where, then re-run.</p>':"")
    +(jsonldHasFacts?'<div class="copy-box"><div class="k">Copy and paste this · '+jsonldText.length+' characters</div><div class="v" id="jsonldCode">'+esc(jsonldText)+'</div><button class="btn btn-primary copy-btn" type="button" data-copy="jsonldCode">Copy</button></div>':"")
    +jsonldMissing.map(function(m){return '<p style="color:var(--muted)">'+esc(m)+'</p>'}).join("");
```
  - Notes on the prescribed code, so the Builder does not "improve" it: `jsonldType` starts at `"Organization"` and is replaced by the FIRST LocalBusiness-subtype `node.type` only (the `forEach` guard `jsonldType==="Organization"` keeps the first, matching how `bizType` takes the first at lines 3023–3025); `isLocal` is the `analyze()` local (line 3001), not a new test. `jsonldHasFacts` gates the code box: when the block would hold nothing but `@context`/`@type`, no `<pre>` and no copy button render at all — only the thin line (when `wc<40`) and the missing-facts lines. The copy button needs no handler: the existing delegated `[data-copy]` listener (lines 5255–5259) copies `#jsonldCode`'s text and flips the button to "Copied" for 2 seconds. The missing-facts lines are plain muted paragraphs (inline style, same as the card intro) — no new CSS class.

(5) BEHAVIOUR: built from the link the owner already gave, no new input from the customer, no new fetch (the page, robots.txt and sitemap fetches are unchanged — this card reads `p`, already in memory). Sample and live audits both show the card; the sample shows the block in §(3) with exactly the three missing-facts lines and no thin line. A thin page (`wc<40`) shows the card with the thin line + all five missing-facts lines, and the code box only when at least one real fact exists (name/url/description/address) — never an invented block, never an empty `{}`. The card re-renders on every audit (the `$("jsonldBody").innerHTML=…` assignment runs inside `analyze()` on every run, sample or live, same as `$("suggestList")`). The copy button copies the exact JSON text shown (the delegated handler copies `el.textContent.trim()`). The card is NOT added to either report — the free report (`freeLines`) and the full report (`lines`, `fullReportText`) are untouched; the $49 file's contents do not change. No honesty-line count change: the card is not a check row, so "27 checks" (line 1322) stays 27 — there is no Edit C.

(6) UNTOUCHED (all verified present verbatim at v73 — mirror line numbers):

- Score and sample: Sunrise Bakery 60/100, Grade C (hour-32 spec / Checker 5 report; `SAMPLE_URL` line 5223, `runSample` line 5237). Score weights unchanged: the strip JS sets `"How your score is worked out: "+roundedShares.join(" + ")+" = 100"` (line 3247; shares 53/14/18/15), and the Learn line (line 1778) reads "53 + 14 + 18 + 15 = 100. Every check inside an area is worth a few points. …".
- Honesty lines (lines 1322–1324, verified verbatim): "This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to." / "This audit doesn't check your rankings, traffic or backlinks. A brand-new site has none of those yet — those numbers live in Search Console, free, once people start visiting." / "A perfect score would still mean no visitors on day one — the score says Google can read your page, not that anyone is searching for it."
- Schema check row (Hour 22), byte-identical: `add(G1,"Schema markup",schema.status,schema.detail,schema.fix,5).schemaState=schema.state;` (line 3080); `schemaRow()` (lines 2659–2720), `LOCAL_BUSINESS_TYPES` (lines 2490–2560) and the `parseHtml` schema walk (lines 2729–2760) untouched. The fix-card schema snippet in `copyFixFor` (line ~3587, with the `"[your city]"` placeholder) stays as is — it is a different box, and this build does not reuse it.
- Drafter, byte-identical: `#suggestBox` HTML (lines 1463–1467, heading "Copy-paste improvements" + "Written from what your page is already about — you didn't have to tell us anything. Edit the words so they sound like you, then paste them into your website builder's SEO settings.") and the `$("suggestList")` render (lines 4703–4712). `detectTopic`, `detectName`, `pageWordSet`, `parseHtml` untouched.
- $49 card wording and position, byte-identical (lines 1474–1490): heading "Get the full report — $49" (1475); "Fix-It Report (test price)"; "For one website — your top fixes, written so you can do them this week."; "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not."; "You get:" + four bullets ("All 7 fixes in one file, each with copy-paste fixes"; "Your Google preview — how your site looks in search"; "Your 7-day plan, one small task a day"; "Every check, pass or fail, in the same file"); "No signup. No email. No password. No payment now — this demo just unlocks your report."; button "Get the full report — $49" (1487); "Test price. Demo only — no payment is taken." Position: after "Check another website", before the sticky bar — unchanged.
- Re-check prompt and button (lines 1417–1420, verified verbatim): "Fixed something? Re-check your site to see your score move. This check updates as soon as your changes are published — Google itself typically needs 3–6 months to show the benefit in search." + "Then tell the person who sent you this check your new score — it's the proof the fixes worked." + button "Re-check after fixing". Hour 42's "Share my score" button lives here — this build does not touch that area.
- 2 free fixes (+6/+8, 60 → about 74), all 7 fixes free and fully shown, the "Your 2 free fixes are free forever — no account, no card, and they never expire." line (line 1403).
- 7-day plan, dashboard (`<div class="dashboard" id="dashboard">`, line 1436; `renderDashboard()`), severity tiers, robots.txt tester, sitemap row, "Good to know" accordion, Learn 21, Reviews form, history storage key and guard logic, Build 2 AI block, Build 3 keywords block, both reports, one-link rule (exactly one `id="siteUrl"`, verified this hour).
- Warm human look only: no new CSS, no new class — the card reuses `.suggest`, `.copy-box`, `.btn btn-primary copy-btn` and inline muted styles already on the page.

(7) CHECKER TARGETS (apply hour): (a) sample block byte-identical to §(3) (type `Bakery`, name, description, url, address Austin — in that key order), sample shows exactly the three missing-facts lines (phone, street address, opening hours) and no city/description lines and no thin line; (b) live audit: block correct from a real page's facts — LIVE IS UNDETERMINED in the sandbox (external requests blocked; no real live site audited, no Microlink quota spent). The Checker states the real page URL used and verifies each JSON field against that page's own title/meta/schema; if no live check is possible in the sandbox, Ayoub checks it on his phone or a live-browser agent does, and the hour reports it as UNDETERMINED rather than passing it; (c) missing-facts lines appear exactly when a fact is absent and never when present — city and description exercise the conditional (a page with no meta description must show the description line; a page with no city in its labelled details must show the city line); phone/address/hours lines show on every audit today by design (§3, Correction 3) — the Checker records that, and does NOT flag it as a bug; (d) copy button works: tapping copies the exact JSON text shown (paste it somewhere and compare), button flips to "Copied" for 2 seconds; (e) 0px overflow desktop + 390px mobile — long JSON lines wrap inside `.copy-box .v` (`overflow-wrap:anywhere`), no clipped text, no horizontal scroll; (f) no console errors; (g) card visible with the Detailed checks fold CLOSED (fold starts closed — no click to see the card) on both the sample and a live audit; (h) thin page: a `wc<40` page shows the thin line + all five missing-facts lines and no invented block — and when the block would hold nothing but `@context`/`@type`, no code box and no copy button at all (live thin check UNDETERMINED in the sandbox — needs a real near-empty page; same rule as (b)); (i) sample intact (60/100, Grade C, 2 free +6/+8, $49 once) and the "27 checks" honesty line unchanged; (j) score weights unchanged (53/14/18/15) and the worked-out strip verbatim; (k) $49 card wording and position byte-identical; (l) schema check row (Hour 22) byte-identical and its fix-card snippet unchanged; (m) drafter byte-identical (suggestBox HTML + suggestList render); (n) no new input, no email/account/signup wording, no link added anywhere in the card, no claim the profile guarantees ranking/indexing/AI mentions; (o) no report change — free report and full report contents identical to before except nothing (the card is in neither); (p) Builder first re-verifies every anchor against the live artifact (see §NOTE FOR THE APPLY BUILDER) — if Hour 41's v74 moved the neighbours, re-ground first and report the correction, never a borrowed copy.

(8) EXPLICITLY NOT BUILT: no change to the $49 card, its wording, price or position; no new check row and no new fix card and no new points (the "27 checks" line is NOT touched — there is no Edit C); no reuse of the page's own JSON-LD telephone/openingHours/streetAddress (a later build may read them verbatim — this one does not, and the missing lines stay honest about that by saying "labelled details"); no prose parsing into `openingHoursSpecification` or any other structured field; no price-range field and no price-range missing line; no `schemaPlainType()`/`bizType` value used as `@type`; no string-concatenated JSON and no `"[your city]"` or any other placeholder inside the JSON; no new fetch, no new input, no email capture, no Search Console connection, no account of any kind; no change to either report; no change to the score, fixes, plan or dashboard; no new CSS; no applying the HELD Hour 29 sequencing line or the HELD Hour 30 "first check" sentence; no Hour 42 "Share my score" work (hourly team owns it); no queue #3/#4/#5 work (article idea, llms.txt, 14-crawler check — separate specs, separate builds).

## NOTE FOR THE APPLY BUILDER

Hour 41's thin-page honesty line (v74) lands BEFORE this build applies — re-ground ALL anchors against the live version at apply time. The thin-page line sits in the score block (the Hour 39 `wc<40` line) and should not touch the drafter/suggest-box area, but VERIFY, don't assume: re-read lines ~1458–1475 (fold close, check-another, orderCard) and lines ~4703–4712 (suggestList render) verbatim before pasting anything. If ANY anchor no longer matches verbatim at apply time, STOP and re-ground — never paste a stale OLD block. The line numbers in this spec are v73 numbers; the verbatim text is the anchor, the numbers are only a map. Also re-check that Hour 42's share button (re-check prompt area, lines 1417–1420) has not moved the neighbours — it sits above this card's area and should not touch it, but verify.

## Conflict check (this hour)

- Hour 41 (thin-page honesty line, in flight from 11:41): no overlap in this spec — the line lands in the score block; this card lands after the checksFold. The spec re-uses the same `wc<40` threshold the Hour 39/41 line uses, by design (one definition of thin), but touches none of its code. Apply only after Hour 41's Checker sign-off (v74 live).
- Hour 42 ("Share my score" button, starts 12:41): no overlap — it lives in the re-check prompt (`#btnRecheck` area, lines 1417–1420); this card is below the checksFold. Do not build it here.
- HELD Hour 29 sequencing line / HELD Hour 30 "first check" sentence: not applied — confirmed absent from v73 (0 hits), no line added, no edit to `#orderCard`.
- Free-tool Edits 1–6: untouched. The drafter (Edit 4) and the robots.txt tester (Edit 6) are left byte-identical.
- No JSON-LD generator exists in v73 — 0 hits for `jsonld` / `JsonLd` / "business profile, ready to paste". This spec is not a duplicate.
- No "free" badge, heading, link or new copy added anywhere beyond the card's own lines (§2) and no number changed anywhere.

## Anchors that moved or could not be verified

- MOVED (line numbers only, v64 → v73): the hour-32 spec grounded the fold/suggestBox area at v64; at v73 the same elements sit at lines 1458–1474 (`#checksFold` 1458, `#suggestBox` 1463, `</details>` 1468, check-another 1472, `#orderCard` 1474) and the suggestList render at 4703–4712. Same elements, same relative order. All numbers in this spec are the v73 numbers verified this hour.
- NOT VERIFIED (standing limitation, same as Hours 26/28/32): the unlocked dashboard state was not observed rendered — the inspection route cannot click the $49 demo unlock. This change does not touch the dashboard, so the limitation does not affect any target; recorded only because the spec touches `analyze()`'s shared path.
- NOT VERIFIED (standing limitation): no live audit was run — the sandbox blocks external requests. Live-audit and thin-page Checker targets (b) and (h) are UNDETERMINED here and must be checked by Ayoub on his phone or a live-browser agent, with the real page URL recorded. The sample block is fully verified from SAMPLE_HTML in the mirror.
- NOT VERIFIED: no human-readable version label (e.g. v73) appears in the page text; the version is established from the board (live v73, re-shared 11:34) and the mirror (5,402 lines, modified 2026-12-17 11:45).
- INHERITED, not re-computed this hour: sample score 60/100, Grade C, and the 2 free fixes +6/+8 (hour-32 spec / Checker 5 report). This spec changes no score path, but the Checker re-verifies the sample score at apply time (§6 target (i)).
- NOT EXHAUSTIVELY RE-READ: the tail of the Learn SEO articles and the dashboard render code were not re-read line by line; the proposed change was checked across the audit section, fixes, $49 card, 7-day plan, dashboard shell and both report builders.

---

## Re-ground note — live v76 (Team A, 2026-12-17 ~13:05 Africa/Casablanca)

**Source used:** `~/workspace/ts-spaces/seo-quick-check/index.html`, 5,433 lines, modified 2026-12-17 12:46, md5 `c75f4e5cc6a7355e758611a8d429ea35`. (Note: `artifact.export` / `artifact.status` are not exposed in this subagent's toolset — the namespace offers only restore/share/unshare — so grounding used the ts-spaces mirror, the same live source the Hour 42 builder and the Roadmap checker used. The mirror matches v76: Hour 42's share button is in it.)

**Verdict: spec applies as written against v76. Line numbers drifted only; no anchor text drifted. No correction to the spec's OLD blocks is needed — the Apply Builder pastes the spec's verbatim OLD blocks and uses the v76 line numbers below (or re-greps at apply time).**

- **Edit A neighbours (v76):** `</details>` line 1472 (v74: 1471), "Check another website" 1474 (v74: 1473), `#orderCard` 1476 (v74: 1475) — each +1 from Hour 42's share button (`btnShareScore` 1421, directly after `#btnRecheck`, handler 5272, `navigator.share` 2 hits). OLD block text verbatim. `#checksFold` 1460, still no `open` attribute. `#suggestBox` 1465, intro verbatim.
- **Edit B anchor (v76):** suggestList render lines 4708–4717 (v74: 4705–4712), +3; text byte-identical to the spec's OLD block. The line directly after it is the 7-day plan comment, so the insertion point (immediately after the suggestList assignment) is unambiguous.
- **Other anchors (v76):** schema check row 3082 (spec v73: 3080); `esc()` 2476 (2475); score strip 3250 (3247); `analyze()` locals `var title=p.title,meta=p.meta,…` 2998, `var name=detectName(p),loc=p.city;` 3000; `isLocal` 3003 (3001); `wc` 3111 (3110); `drafterThin` 3303 (3298); `copyText` 5249 (5244), delegated `[data-copy]` handler 5260; `copyBoxHtml` 3683 (3680), `text.length+" characters"` pattern confirmed verbatim; `node.type` 2747 (2745); `bizType` 3025–3027 (3023–3025); fix-card schema snippet with `"[your city]"` 3592, untouched.
- **v75 else-hide confirmed:** line 3232 `if(wc<40){…}else{$("thinPageLine").hidden=true;$("thinPageLine").textContent="";}` — the Hour 41 fix is live.
- **Sample facts confirmed in SAMPLE_HTML:** title, meta description, og:site_name `Sunrise Bakery`, JSON-LD `@type Bakery`, `addressLocality Austin`, `SAMPLE_URL https://sunrisebakery.example/birthday-cakes` — the §(3) sample block is still exact.
- **Absence checks:** `jsonld` 0 hits (#2 not applied, no duplicate); HELD Hour 29 / Hour 30 lines 0 hits; exactly one `id="siteUrl"`; `parseHtml` still has no telephone/openingHours fields (Correction 3 holds).
- **Untouched confirmed verbatim:** honesty lines 1322–1324; $49 card 1477–1490 (heading, sub, price line, once line, four bullets, reassure line, button, fineprint); re-check prompt paragraphs verbatim.

**Window at re-ground time (~13:05): SHUT — Hour 42 Checker PASS not yet posted on the board (latest board state ~12:50 layout + ~13:00 roadmap note both say sign-off pending; no later entry). No edit made. #2 is apply-ready the moment the window opens.**

## Files

- Spec: `hidden_files/match-2-jsonld-spec.md` (this file)
- Source: `hidden_files/competitor-match-gap-map.md` §3 item 2; board entries "COMPETITOR-MATCH — Gap map + build queue DONE" and "COMPETITOR-MATCH — Phase 2 IN PROGRESS"
- Grounding: live v73; mirror `~/workspace/ts-spaces/seo-quick-check/index.html` (5,402 lines, 421,736 bytes, modified 2026-12-17 11:45, md5 `8d4fbee2db66a29299016f6377c2f70e`); format model `hidden_files/hour-32-sitemap-row-spec.md`
- Next: apply in the next free window after Hour 41's Checker sign-off (v74 live) and outside Hour 42 — one artifact.edit, re-grounded at apply time, then its own independent Checker sign-off before queue #3 starts.

---

## GitHub amendment — validation step (2026-12-17 ~11:55–12:10 Africa/Casablanca)

**Status:** SPEC AMENDMENT ONLY. NOT applied. Same lock as the base spec — applies in the next free window after Hour 41's Checker sign-off, re-grounded against the live version at apply time. This section amends §(3)/§(4) Edit B only. It does NOT change placement (Edit A), the fact set (exactly 5 facts), the copy in §(2), or the priceRange exclusion.

**Sources read for this amendment:** `hidden_files/github-repos-top-solutions.md` §1 + §10 + §11 (read in full); `hidden_files/github-repos-researcher-2.md` (read 2026-12-17 ~12:05, see "Second researcher" below); Google's LocalBusiness structured-data docs via search (required: `name`, `address`; recommended: `telephone`, `url`, `geo`, `openingHoursSpecification`, `priceRange`, plus `department`, `image`, `menu`/`servesCuisine` for food places — three independent guides agree).

### Second researcher (github-repos-researcher-2.md)

- Its #2 item is Yoast SEO (Yoast/wordpress-seo, GPLv3/GPL-2.0-or-later, licence text untidy) — **shape only, never code**: one deduplicated JSON-LD graph per page, facts from the page only, missing facts named, never invented. That is exactly what this spec already builds (one block, one graph, 5 facts, missing lines) — **it confirms the direction and changes nothing in this spec**. No Yoast code goes in the page (GPL copyleft).
- Its #5 item (ai.robots.txt, MIT) grounds the 14-crawler list — queue #5 only, no change to #2.
- Nothing else in the second file touches #2. No new library, no new shape, no new field.

### What the amendment adds (one idea, three parts)

1. **One shared rules object** (`JSONLD_RULES`) that both the generator and the validator read — the seo-schema-markup `schema-rules.js` shape: one source of truth for required vs recommended properties, in plain English. In the repo the file is `assets/js/schema-rules.js`, powering both its generators and its validator, with required fields red and recommended amber in its UX; ours is plain words, same shape. **Licence: MIT.** Repo: https://github.com/bilalnaseer/seo-schema-markup (bilalnaseer/seo-schema-markup, 2 stars, 178 commits, verified by direct repo open 2026-12-17 11:48). Honest limit, recorded: the repo's `schema-rules.js` file itself was **not** opened line-by-line in this pass (only the README's description of it); the field list below follows Google's LocalBusiness docs, which is what that rules file encodes. The Apply Builder does not need the repo's file — the `JSONLD_RULES` object below IS the port, written in our own code.
2. **A lint step** — the denverseo `jsonld-lint` pattern, **ported, not vendored**: the generator checks its own output before showing it. denverseo.io `jsonld-lint` (MIT, 0 dependencies, runs in browsers or Node.js — https://denverseo.io/open-source/) checks JSON-LD for syntax errors and missing properties. Our port is ~10 lines of our own code (below): a `JSON.parse` round-trip of the stringified output, plus a required-props check against `JSONLD_RULES`. The module itself was not vendored because its source was not read end-to-end in this pass and the two checks are trivially small — the pattern is the reuse, with attribution.
3. **A validator status line** — one new plain-English line on the card (see below). Nothing else new on the card.

### The required-vs-recommended field list (JSONLD_RULES)

Grounded in Google's LocalBusiness structured-data docs (the same list the repo's rules file encodes):

| Property | Status | Checked by our validator? | Why / what happens |
|---|---|---|---|
| `name` | Required | Yes | Present iff the generator emitted it (omitted only when the name is the `"Your Business"` fallback). |
| `address` | Required | Yes | Present iff `loc` (city) is non-empty — a `PostalAddress` with `addressLocality` only. |
| `url` | Recommended | Yes | Present iff the audited URL is non-empty. Missing → named in the status line. |
| `telephone` | Recommended | Yes | Always missing today (Correction 3: the page object has no phone field). Named in the status line. |
| `openingHoursSpecification` | Recommended | Yes | Always missing today (never parsed from prose). Named in the status line. |
| `streetAddress` (inside `address`) | Recommended | Yes | Always missing today (city only). Named in the status line as "your street address". |
| `description` | — (schema.org property; Google does not list it for LocalBusiness) | No (fact line, not a Google field) | The existing description missing-facts line stays as-is; it is NOT counted in the status line. |
| `geo` | Recommended | **No — `checked:false`** | The page object has no coordinates, and inventing them is forbidden. Listed in the rules object with its reason, so a later build can switch it on if facts ever exist. No line emitted. |
| `priceRange` | Recommended | **No — `checked:false`** | The owner's judgement call — explicitly OUT of this build's fact set (§7). Listed with its reason. No line emitted, ever, in this build. |
| `department`, `image` | Recommended | **No — `checked:false`** | No facts on the page. Listed with reasons. No line emitted. |
| `menu`, `servesCuisine` | Recommended (food places only) | **No — `checked:false`** | No facts on the page. Listed with its reason. No line emitted. |

**The validator needs nothing the spec's facts cannot provide.** The two recommended fields the facts cannot supply (`geo`, `priceRange`) are explicitly `checked:false` with recorded reasons and never produce a line. The step is fully supported by the existing 5 facts.

### How the validator lines relate to the existing missing-facts lines

- **The five existing missing-facts lines ARE the validator's per-field lines — same lines, unchanged in wording, order, and conditions.** They are not duplicated and not reworded. The validator adds exactly ONE new line: the status line, placed directly above them.
- The status line is the validator's verdict in plain words: which required details are missing (if any) and which recommended details are still missing. It is built from two lists:
  - Required missing (plain names): `"your business name"` (name absent), `"your address"` (city absent).
  - Recommended missing (plain names, checked fields only): `"your website address"` (url absent), `"a phone number"`, `"your street address"`, `"your opening hours"` (the last three always missing today, by design).
- **Exact status-line wording (three states, pinned):**
  - Required missing: `Your profile is missing {req list} — Google needs {that/those} for a business profile.` + (when recommended are also missing) ` Still missing: {rec list}.` — {req list} joined with `" and "`, {rec list} joined with `", "`. (When only one required field is missing, "that"; when two, "those".)
  - Required present, recommended missing: `Your profile has everything Google needs. Still missing: {rec list}.`
  - Nothing missing: `Your profile has everything Google needs, and all the recommended details we can check.`
- **Pinned sample status line** (name, description, url, address/Austin all present; phone, street address, opening hours missing): `Your profile has everything Google needs. Still missing: a phone number, your street address, your opening hours.`
- The status line renders on every audit **when the lint passes**, whether or not the code box renders (a page with no facts at all still gets the verdict + the missing lines). It never renders when the lint fails (see below).

### The lint step (denverseo pattern, ported) — what it checks, what happens on failure

- **Check 1 — syntax:** `JSON.parse(jsonldText)` in a `try/catch`. The output comes from `JSON.stringify`, so this should never fail — the check is the point (the generator checks its own output before showing it, exactly the denverseo pattern).
- **Check 2 — required props:** `name` and `address` present and non-empty in the built object, per `JSONLD_RULES.required`. This check feeds the status line; it is **not** a render gate — a block missing a required field is still shown, with the status line and missing-facts lines saying so. Only a syntax failure hides the block.
- **On syntax failure: never show a broken block.** No code box, no Copy button, no status line, no missing-facts lines. The card shows only the thin line (when `wc<40`) plus this honest line: `I couldn't build your profile this time — the code didn't pass its own check. Re-run the check.`
- A syntax failure cannot be triggered from a real audit (`JSON.stringify` output always parses), so the Checker verifies the failure branch by code reading, not by live test (see updated Checker targets).

### Strip-empty-fields verification (the @ranklabs/schema rule)

- The rule (from `@ranklabs/schema`, "prepareJsonLd strips empty fields and warns on bad structure" — **licence not confirmed in this pass, so the rule is taken as inspiration only, no code used**) is satisfied by the existing Edit B code, verified by code reading: every property is added only behind a truthiness guard — `if(name&&name!=="Your Business")`, `if(meta)`, `if(url)`, `if(loc)` — and `@context`/`@type` are literal non-empty strings. No empty string, `null`, or `undefined` value can reach `JSON.stringify`. The validator's required-props check (Check 2) is the live proof of the same fact: it reads the built object, not the page. Recorded as verified; the Checker re-verifies on the sample (byte-identical block, §(3)) and on a live page with no meta description (the `description` key must be absent, not empty — live check UNDETERMINED in the sandbox, same as base target (b)).

### Prescribed code — verbatim OLD/NEW against Edit B

OLD is the base spec's Edit B code block, reproduced verbatim (re-verified against the v74 export, lines 4705–4712 — text identical to the v73 OLD block, shifted +2 lines by Hour 41's thin-page line):

```
  /* Match #2 — JSON-LD generator: LocalBusiness/Organization block from
     facts the page already states only. No prose parsing, no invented
     phone/address/hours/price range. Built with JSON.stringify, never
     string concatenation (the fix-card schema snippet concatenates and
     embeds a "[your city]" placeholder — never reuse it here). */
  var jsonldType="Organization";
  (p.schemaNodes||[]).forEach(function(n){
    if(jsonldType==="Organization"&&LOCAL_BUSINESS_TYPES[n.key])jsonldType=n.type;
  });
  if(jsonldType==="Organization"&&isLocal)jsonldType="LocalBusiness";
  var jsonldObj={"@context":"https://schema.org","@type":jsonldType};
  if(name&&name!=="Your Business")jsonldObj.name=name;
  if(meta)jsonldObj.description=meta;
  if(url)jsonldObj.url=url;
  if(loc)jsonldObj.address={"@type":"PostalAddress","addressLocality":loc};
  var jsonldText=JSON.stringify(jsonldObj,null,2);
  var jsonldMissing=[];
  if(!loc)jsonldMissing.push("I couldn't find your city in your page's labelled details — add it to your page and re-run.");
  if(!meta)jsonldMissing.push("I couldn't find a page description in your page's code — add one and re-run.");
  jsonldMissing.push("I couldn't find a phone number in your page's labelled details — add it to your page and re-run.");
  jsonldMissing.push("I couldn't find a street address in your page's labelled details — add it to your page and re-run.");
  jsonldMissing.push("I couldn't find your opening hours in your page's labelled details — add them to your page and re-run.");
  var jsonldThin=wc<40;
  var jsonldHasFacts=!!(jsonldObj.name||jsonldObj.url||jsonldObj.description||jsonldObj.address);
  $("jsonldBody").innerHTML=(jsonldThin?'<p style="color:var(--muted)">There isn\'t much on this page to put in a profile yet — add a sentence about what you sell and where, then re-run.</p>':"")
    +(jsonldHasFacts?'<div class="copy-box"><div class="k">Copy and paste this · '+jsonldText.length+' characters</div><div class="v" id="jsonldCode">'+esc(jsonldText)+'</div><button class="btn btn-primary copy-btn" type="button" data-copy="jsonldCode">Copy</button></div>':"")
    +jsonldMissing.map(function(m){return '<p style="color:var(--muted)">'+esc(m)+'</p>'}).join("");
```

NEW is the OLD block with the rules object, the lint step, and the status line added (additions marked in the comments; every other line byte-identical to OLD):

```
  /* Match #2 — JSON-LD generator: LocalBusiness/Organization block from
     facts the page already states only. No prose parsing, no invented
     phone/address/hours/price range. Built with JSON.stringify, never
     string concatenation (the fix-card schema snippet concatenates and
     embeds a "[your city]" placeholder — never reuse it here).
     GitHub amendment (2026-12-17): validation step. One rules object
     (JSONLD_RULES) powers both the generator and the validator — the
     seo-schema-markup schema-rules.js shape (MIT, see attribution below).
     The lint step is the denverseo jsonld-lint pattern, ported (~10 lines
     of our own code, not vendored): check the output before showing it. */
  /* Validation rules, in the seo-schema-markup schema-rules.js shape: one
     source of truth for required vs recommended properties, in plain
     English. Field list follows Google's LocalBusiness structured-data
     docs (required: name, address; recommended: telephone, url, geo,
     openingHoursSpecification, priceRange, department, image,
     menu/servesCuisine for food places). `checked:false` means this build
     has no facts to check that field with — listed so a later build can
     switch it on, never producing a line today.
     Attribution: rules shape inspired by bilalnaseer/seo-schema-markup
     (MIT) — https://github.com/bilalnaseer/seo-schema-markup — and the
     lint pattern by denverseo jsonld-lint (MIT, 0 deps) —
     https://denverseo.io/open-source/ */
  var JSONLD_RULES={
    required:[
      {key:"name",label:"your business name"},
      {key:"address",label:"your address"}
    ],
    recommended:[
      {key:"url",label:"your website address",checked:true},
      {key:"telephone",label:"a phone number",checked:true},
      {key:"openingHoursSpecification",label:"your opening hours",checked:true},
      {key:"streetAddress",label:"your street address",checked:true},
      {key:"geo",label:"your map location",checked:false,why:"the page object has no coordinates — inventing them is forbidden"},
      {key:"priceRange",label:"your price range",checked:false,why:"the owner's judgement call — out of scope for this build"},
      {key:"department",label:"departments",checked:false,why:"no facts on the page"},
      {key:"image",label:"a business photo",checked:false,why:"no facts on the page"},
      {key:"menu",label:"a menu link",checked:false,why:"no facts on the page"}
    ]
  };
  var jsonldType="Organization";
  (p.schemaNodes||[]).forEach(function(n){
    if(jsonldType==="Organization"&&LOCAL_BUSINESS_TYPES[n.key])jsonldType=n.type;
  });
  if(jsonldType==="Organization"&&isLocal)jsonldType="LocalBusiness";
  var jsonldObj={"@context":"https://schema.org","@type":jsonldType};
  if(name&&name!=="Your Business")jsonldObj.name=name;
  if(meta)jsonldObj.description=meta;
  if(url)jsonldObj.url=url;
  if(loc)jsonldObj.address={"@type":"PostalAddress","addressLocality":loc};
  var jsonldText=JSON.stringify(jsonldObj,null,2);
  /* Lint (denverseo jsonld-lint pattern, ported): (1) syntax — the
     stringified output must parse back; (2) required props — name and
     address present in the built object, per JSONLD_RULES. A syntax
     failure hides the block; missing required props never hide it —
     they are reported by the status line and the missing-facts lines. */
  var jsonldLintOk=true;
  try{JSON.parse(jsonldText)}catch(e){jsonldLintOk=false}
  var jsonldReqMissing=[];
  if(!jsonldObj.name)jsonldReqMissing.push("your business name");
  if(!jsonldObj.address)jsonldReqMissing.push("your address");
  var jsonldRecMissing=[];
  if(!jsonldObj.url)jsonldRecMissing.push("your website address");
  jsonldRecMissing.push("a phone number");
  jsonldRecMissing.push("your street address");
  jsonldRecMissing.push("your opening hours");
  var jsonldStatus=jsonldReqMissing.length
    ?"Your profile is missing "+jsonldReqMissing.join(" and ")+" — Google needs "+(jsonldReqMissing.length>1?"those":"that")+" for a business profile."+(jsonldRecMissing.length?" Still missing: "+jsonldRecMissing.join(", ")+".":"")
    :(jsonldRecMissing.length?"Your profile has everything Google needs. Still missing: "+jsonldRecMissing.join(", ")+".":"Your profile has everything Google needs, and all the recommended details we can check.");
  var jsonldMissing=[];
  if(!loc)jsonldMissing.push("I couldn't find your city in your page's labelled details — add it to your page and re-run.");
  if(!meta)jsonldMissing.push("I couldn't find a page description in your page's code — add one and re-run.");
  jsonldMissing.push("I couldn't find a phone number in your page's labelled details — add it to your page and re-run.");
  jsonldMissing.push("I couldn't find a street address in your page's labelled details — add it to your page and re-run.");
  jsonldMissing.push("I couldn't find your opening hours in your page's labelled details — add them to your page and re-run.");
  var jsonldThin=wc<40;
  var jsonldHasFacts=!!(jsonldObj.name||jsonldObj.url||jsonldObj.description||jsonldObj.address);
  $("jsonldBody").innerHTML=(jsonldThin?'<p style="color:var(--muted)">There isn\'t much on this page to put in a profile yet — add a sentence about what you sell and where, then re-run.</p>':"")
    +(jsonldHasFacts&&jsonldLintOk?'<div class="copy-box"><div class="k">Copy and paste this · '+jsonldText.length+' characters</div><div class="v" id="jsonldCode">'+esc(jsonldText)+'</div><button class="btn btn-primary copy-btn" type="button" data-copy="jsonldCode">Copy</button></div>':"")
    +(!jsonldLintOk?'<p style="color:var(--muted)">I couldn\'t build your profile this time — the code didn\'t pass its own check. Re-run the check.</p>':"")
    +(jsonldLintOk?'<p style="color:var(--muted)">'+esc(jsonldStatus)+'</p>':"")
    +jsonldMissing.map(function(m){return '<p style="color:var(--muted)">'+esc(m)+'</p>'}).join("");
```

Notes on the NEW code, so the Builder does not "improve" it: the `jsonldMissing` lines are byte-identical to the base spec (same five lines, same order, same conditions) — the validator's per-field output IS those lines. The status line is the only new visible line, rendered between the code box (or the lint-failure line) and the missing lines. On lint failure the render is thin line (if thin) + the honest lint line ONLY — no code box, no status line, no missing lines. `jsonldRecMissing` pushes phone/street-address/hours unconditionally because the page object has no such fields (Correction 3) — that is by design, not a bug. `description` is deliberately absent from both missing lists: it is a fact line, not a Google required/recommended field. `geo`, `priceRange`, `department`, `image`, `menu` are in the rules object with `checked:false` and never enter either list.

### Updated Checker targets (in addition to base §(7), letters continue)

- (q) Validator status line appears on every audit when the lint passes, directly above the missing-facts lines, with wording matching the required/recommended state exactly. Sample pinned line: `Your profile has everything Google needs. Still missing: a phone number, your street address, your opening hours.` — byte-identical.
- (r) A page with no city shows the required-missing wording (`Your profile is missing your address — Google needs that for a business profile. Still missing: …`) and the city missing-facts line; a page with no meta description shows the description line but the status line does NOT count description (live checks UNDETERMINED in the sandbox — same rule as base target (b)).
- (s) Lint-failure branch verified by code reading: the `try{JSON.parse(jsonldText)}catch` and the `!jsonldLintOk` render branch are present, and the honest lint line reads `I couldn't build your profile this time — the code didn't pass its own check. Re-run the check.` — a live syntax failure cannot be triggered from a real audit, so the Checker records this target as verified-by-reading, not by live test.
- (t) Strip-empty-fields: the sample block is byte-identical to base §(3) (no empty property); a live page with no meta description omits the `description` key entirely (live check UNDETERMINED in the sandbox).
- (u) The attribution comment is present in the code, naming bilalnaseer/seo-schema-markup (MIT) with its repo link and denverseo jsonld-lint (MIT) with its link. No repo code is pasted anywhere — the rules object and the lint are our own code in the page's existing style.
- (v) No `checked:false` field ever produces a line: no `geo`, `priceRange`, `department`, `image`, or `menu` line appears on any audit. Price range stays out of the JSON, out of the missing lines, and out of the status line.
- (w) All base targets (a)–(p) still apply unchanged — in particular the sample block, the three missing-facts lines, the thin-page behaviour, the $49 card, and the "27 checks" line.

### Anchors re-verified for this amendment (v74 export, `~/workspace/your_files/seo-quick-check/seo-quick-check.html`, 5,404 lines)

- Edit B anchor (suggestList render): lines 4705–4712, text identical to the base spec's OLD block — only the line numbers moved (+2 from v73, Hour 41's thin-page line). Edit A neighbours at v74: fold close `</details>` line 1471, "Check another website" line 1473, `#orderCard` line 1475. The Apply Builder still re-grounds at apply time per the base NOTE FOR THE APPLY BUILDER.
- Nothing in this amendment changes §(2) copy, §(3) the block, §(4) Edit A, §(5) behaviour (except the added status line and the lint-failure branch), §(6) untouched, or §(8) not-built (priceRange stays out).
