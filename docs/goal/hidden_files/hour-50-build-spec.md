# Hour 50 — Builder: build-ready apply spec for the Researcher's Hour 50 change (SPEC ONLY, no edit made)

**Hour:** 50 (second hour of the Hours 49–52 block). **Date:** Thursday 2026-12-17.
**Topic:** sales, deeper — the done-for-you upsell after the free audit (Researcher: `hour-50-sales-research.md`).
**Status:** SPEC ONLY. No `artifact.edit` was called. This spec is ready for the apply hour.
**Change:** one new line in the FREE downloadable report file only, between the "RE-CHECK AFTER FIXING:" line and the final Note line.

## 0. Grounding correction — read this first

The Researcher grounded this change against inspection `718619df` (build 2026-12-17T19:59:33Z, SHA `0313cad4…79de7`, 5,519 lines) and instructed the Builder to "re-ground the insertion point against the post-Hour-49 build first (anchors shifted since the inspection build)". That re-grounding is done here, and it confirms the Researcher's anchors **and** records one build move since then:

- **Hour 45's dated-line rework HAS landed since the Researcher's inspection.** The current build is **4855149a-c144-4365-8066-cc959b6ea64b**, built **2026-12-17T20:49:46Z**, content SHA-256 `e03732ed1c3eeebedbf2e97410d03505253a4a7c8557d031745182a8f4a3cee8` (manifest `.space-build/manifest.json`; CVM manifest repeats the same SHA as `source_standard_sha256`, built 20:49:47Z). Canonical `index.html` is now **5,526 lines** (was 5,519). This is the build the task named as the post-Hour-50 build — verified, not assumed.
- **The Researcher's placement and tail description still hold exactly on this build** (see §1): the free file still ends with the re-check line then the Note line, still has no 7-day plan, and the target line is still absent (0 hits).
- **The Researcher's placement is kept as specified** (after the re-check push, before the Note push). The grounding inspector suggested, as an example, inserting "immediately before the RE-CHECK push, so the Note line remains the final line" — that would put the ask BEFORE the re-check line, which is not the Researcher's placement and not what this spec does. The Note line stays final either way; this spec follows the Researcher: the ask sits after the re-check line, where the owner is already reading what to do next, and before the Note sign-off.

## 1. Grounded against the live artifact (read-only)

- **Grounding inspection:** `69c09e90-12a9-474d-940d-437af4036a86` (repair_authorized: false). No repair or edit made.
- **Live build at grounding:** built **2026-12-17T20:49:46Z**, content SHA-256 `e03732ed1c3eeebedbf2e97410d03505253a4a7c8557d031745182a8f4a3cee8`, build id `4855149a-c144-4365-8066-cc959b6ea64b`, canonical `index.html` 5,526 lines. `.harness/last_build.json`: `{ok:true, built_at_ms:1797540587424}` (consistent with 20:49:47 UTC).
- **Version label gap (recorded honestly, same as Hours 45/48/49):** no v-number string exists in the build evidence, so the build's version number could NOT be confirmed from evidence. The board calls the public link v82; this spec cites timestamp + SHA and does not claim a v-number the evidence cannot show.
- **Line-number note:** the inspection read the canonical source in chunks and its read tool returned no line numbers, so **no line numbers are cited in this spec at all**. The apply-hour Builder must anchor on the unique code text below, not on line numbers. (The Researcher's mirror line numbers from the 19:59:33Z build are superseded — the file has grown by 7 lines since then.)
- **Sample state (from the Researcher's inspection `718619df`, re-confirmed in substance by this inspection's full read):** Sunrise Bakery, 60/100, Grade C, 26 checks; audit form exactly one visible input (`#siteUrl`).

## 2. The change — exact old text / new text (verbatim)

One new push in the **free** report builder only (`freeLines` / `freeReportText`, inside `analyze()`). Nothing else.

### 2a. The free-file builder — location

The free builder opens with the comment and declaration (verbatim, inside `analyze()`):

```js
/* the free downloadable report: score, how it is worked out, and all 7 fixes in full, exactly as on the page */
var freeLines=["SEO QUICK CHECK — YOUR FREE REPORT","Hand this to whoever fixes your website, or keep it for yourself. No signup, no email wall.","","Page: "+(url||"(pasted code)"),"Topic detected: "+topic,"Score: "+score+"/100 (Grade "+grade+") — "+vt,"","HOW YOUR SCORE IS WORKED OUT:","Your score starts at 100. Points are taken off for each check your page fails, and some points are taken off for a check that is only partly done. Each area can earn this share of the 100 points:"];
```

It then pushes the area shares, "WHAT THIS SCORE MEANS:", the fixes heading "YOUR N FIXES, IN IMPACT ORDER:", a `freeIssues` loop and a `lockedIssues` loop (all 7 fixes in full), then the tail.

### 2b. The tail — old text (verbatim, the last content added to `freeLines`)

```js
freeLines.push("","RE-CHECK AFTER FIXING: once your changes are published, paste your link into SEO Quick Check again to see your score move. Google itself typically needs 3–6 months to show the benefit in search — check back monthly.");
freeLines.push("","Note: this only covers the one page you checked. To see if Google lists you, search site:yourwebsite.com in Google Search Console, and check speed in PageSpeed Insights.");
freeReportText=freeLines.join("\n");
```

These two pushes are the last content added to `freeLines`, so the Note line is the final line of the free file today. Hit counts in the canonical `index.html`: "RE-CHECK AFTER FIXING:" = **2** (one per builder), "Note: this only covers the one page you checked" = **2** (one per builder).

### 2c. The change — one new push between the two tail pushes

**Insert, directly after the re-check push and directly before the Note push** (verbatim — copy exactly, including the question mark and the full stop; same two-argument `push("", …)` shape as its neighbours, so the blank line before it is preserved):

```js
freeLines.push("","Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check.");
```

**Resulting tail** (verbatim):

```js
freeLines.push("","RE-CHECK AFTER FIXING: once your changes are published, paste your link into SEO Quick Check again to see your score move. Google itself typically needs 3–6 months to show the benefit in search — check back monthly.");
freeLines.push("","Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check.");
freeLines.push("","Note: this only covers the one page you checked. To see if Google lists you, search site:yourwebsite.com in Google Search Console, and check speed in PageSpeed Insights.");
freeReportText=freeLines.join("\n");
```

**Rendered result** (end of the free `.txt`, in order): the 7 fixes, then a blank line, the "RE-CHECK AFTER FIXING:" line, a blank line, "Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check.", a blank line, and finally the Note line.

**Why this exact form:**
- The copy is the Researcher's own words, verbatim — no price, no promise, no turnaround, no guarantee, no new input/link/email/signup.
- The `push("", …)` shape matches both neighbouring pushes, so the file's blank-line rhythm is unchanged and the Note line stays the file's final line.
- "the person who sent you this check" reuses the page's own voice — the hand-off re-check prompt already says "Then tell the person who sent you this check your new score — it's the proof the fixes worked." — so the line reads as the tool's own words, not a new sales voice.

## 3. What stays untouched (with evidence for each)

| Untouched item | Evidence |
|---|---|
| The $49 full-report builder (`lines` / `fullReportText`) | Its tail is a **separate** push statement (`lines.push(...)`, not `freeLines.push(...)`) with byte-identical strings — editing `freeLines` cannot touch it. The $49 file must NOT gain this line: the $49 buyer bought the do-it-yourself file, and Hour 44's "START HERE" line already gives them their first step. The apply-hour Checker verifies the $49 tail is byte-identical (see §6, item 3). |
| The page itself | The line is a file-builder push only. No page copy changes: the $49 card still says the fixes are "written so you can do them this week", the hand-off still says "Hand it to whoever fixes it", fix steps still say "or ask whoever built your site to". The line appears on no rendered page surface. |
| The free file's 7-day plan (absence) | No "7-DAY PLAN:" push exists anywhere in the `freeLines` block; the plan variable is only consumed by the full report. The $49 builder DOES contain one (`lines.push("","7-DAY PLAN:");` followed by `plan.forEach(...)`, entries "Day N: <headline> (about X minutes)"), and the $49 card lists "Your 7-day plan, one small task a day, in the same file" as an included item. This change does not add the plan to the free file or remove it from the $49 file. |
| The re-check line and Note line | Both byte-identical before and after; neither moves. Only the new push sits between them. |
| Score, weights 53/14/18/15, all 7 fixes, fix order, "WHAT THIS SCORE MEANS:", area shares | None in the edited region; the edit is one push at the tail. |
| Download wiring | `updateHandOff()` sets `lastReport=freeReportText`, so the visible "Download free report (.txt)" button downloads the FREE file as `seo-quick-check-audit.txt`; `downloadFullReport()` (the $49 button) downloads `fullReportText` under the same filename. Both filenames stay `seo-quick-check-audit.txt`; wiring untouched. |
| One-link rule | No input, field, email, link, or signup added. Exactly one visible `#siteUrl` (Researcher's inspection). |
| No ranking promised | The line asks the owner to ask a person — it promises no service, price, date, or place in Google. |

## 4. The target line is absent today — verified

The exact sentence "Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check." has **0 hits** in all 5,526 lines of the canonical `index.html` (head, CSS, body copy, Learn lessons 1–21, and all script), per the full-chunk read in inspection `69c09e90`. The closest related text on the page is the hand-off re-check prompt ("Then tell the person who sent you this check your new score — it's the proof the fixes worked.") and the hand-off copy "Download your free report and send it to whoever looks after your website" — neither is this line. **The apply-hour Builder adds it; it cannot be referenced as already present.** (Caveat from the inspection, recorded honestly: hit counts come from a full visual read, not a mechanical grep, and audit snapshots under `audits/` and `hidden_files/` were not searched — the 0-hits finding covers the canonical page source only. The apply-hour Checker should confirm with a mechanical grep over the built `index.html`.)

## 5. Queue interaction — INDEPENDENT, queued after Hour 49

**Verdict: this change CAN apply independently of the four queued changes ahead of it.** It touches only the `freeLines` tail push — one statement in one builder function, with no shared code with any queued insertion point:

- **Hour 46 guessed-topic line** — a new paragraph directly after the thin-page line, in the score honesty lines on the page (`.score-honesty-line` block). Different surface (page DOM vs free-file builder), no shared code. Its exact text was not needed to verify this: the insertion point is the page, this change's is the file builder.
- **Hour 47 failed-read error reword** — one error string in the audit submit handler's `.catch` (`"We couldn't read that page from its link — the site may block outside readers, need a login, or be down. Check the link is right and the page is public, then try again in a minute."`). Different surface (submit handler vs file builder), no shared code.
- **Hour 48 "Yours to keep" line** — one static paragraph in `#orderCard`, directly after the "$49 once" line and before "You get:" ("Yours to keep — the file downloads to your device and never expires. Re-read it any time."). Different surface (order card vs free-file builder), no shared code.
- **Hour 49 teaser reword** — one static line in the hero sample teaser (`.example-teaser`): "2 free fixes" → "all 7 fixes". Different surface (hero copy vs free-file builder), no shared code.
- **Hour 45 dated-line rework (landed in this build, NOT queued)** — the one interaction worth naming: both report files call the shared `nextCheckLineFor`, so the dated return line in both files changed to the +1-month wording in the same build. This change does **not** touch `nextCheckLineFor` and does not touch the dated-line splice, so it cannot conflict with it — but because the free file's tail is the shared-function area, the apply-hour Checker must verify the free file's dated line together with this new line (see §6, item 4). If the dated line sits between the re-check push and the Note push in the free file, the apply-hour Builder must report that ordering rather than assume the two pushes are adjacent — see §7, item 1.
- **None of the four queued changes has landed** (all four were 0 hits on the builds their specs grounded against, and Hour 45's build — the current one — added only the dated-line rework), so there is also no ordering hazard from their text.
- **Queue discipline still applies:** per the board and the Researcher, this change queues AFTER Hour 49's teaser reword so the Checker verifies one change at a time. The apply-hour Builder re-grounds the tail anchors against the then-live build and applies this spec on the current file. If Hour 49's line never lands, this line still applies unchanged — it does not need it.

## 6. Verification checklist for the Checker (apply hour)

1. **Diff exact:** the build diff is exactly one new `freeLines.push` between the re-check push and the Note push. Nothing else in the file changed. Confirm with a mechanical grep over the built `index.html` (the grounding inspection's counts were visual, not grep — see §4).
2. **Free file content (source level; a real download is the only full proof — see §7, item 3):** the free `.txt` ends, in order: 7 fixes → blank → "RE-CHECK AFTER FIXING: …" → blank → "Want these fixes done for you instead of doing them yourself? Ask the person who sent you this check." → blank → "Note: this only covers the one page you checked. …" as the final line. The new line appears **exactly once** in the whole source; "RE-CHECK AFTER FIXING:" still 2 hits, the Note line still 2 hits.
3. **$49 file byte-identical:** its tail is unchanged (re-check push, Note push, `fullReportText=lines.join("\n")` — no done-for-you line), its 7-day plan section intact, Hour 44's "START HERE" line still present exactly once in the $49 builder, free builder still free of it.
4. **Free file dated line (Hour 45, landed):** the free file's dated return line, if present, reads the new +1-month wording ("Check again on 17 Jan 2027 — come back then and re-check to see your new score." for a 17 Dec 2026 entry), not the old 7-day wording. Verify it together with this new line, since both sit in the free file's tail area.
5. **Page unchanged:** no new line on any rendered page surface — sample, live audit, hand-off, $49 card, fixes, plan, dashboard, Learn 21, Reviews all byte-identical. No new input, link, fetch, script, CSS, price, or payment wiring.
6. **Regression clean:** sample intact (Sunrise Bakery 60/100 Grade C, 26 checks), exactly one visible `#siteUrl`, 0px overflow at 390px, no console errors.
7. **Queue state:** Hours 46/47/48/49 queued lines intact if they landed first; if not landed, still 0 hits — this build must not introduce any of them.

## 7. Open items / things that did not ground cleanly

1. **Dated-line ordering inside the free file — apply-hour Builder to confirm.** The grounding inspection confirmed the re-check and Note pushes are "the last content added to `freeLines`", but it did not state where the Hour 45 dated-line (`ncLine`) splice sits relative to those two pushes in the free file. Hour 45's spec placed the free-file splice at build-copy line 7415 of the old build; on the current build the position is unverified. If a dated-line push sits between the re-check push and the Note push, the new line still goes directly after the re-check push and directly before the Note push (i.e. after the dated line if the dated line is between them — do NOT insert between the re-check push and the dated line, which would split the dated line from the Note). The Builder must read the tail, record the actual order, and apply accordingly; if the order differs from §2c, note it in the apply log rather than improvising.
2. **THE OFFER ITSELF IS UNAPPROVED — the blocking question for the Coordinator.** Ayoub has not approved offering done-for-you fixes. This line advertises a conversation he has not agreed to have. **If he says no, this queued line must NOT be applied either.** The Researcher's recommendation stands: put it as a one-tap in the Hours 49–52 block update — "Offer done-for-you fixes at $149–$299 (2–5 days) once the report lands? Yes / No, report only" — with the evidence that $149–$299 is the published market band (Shazz SEO table: standard fixes $149–$299, 2–5 days; onetimeseo $297 for the top 3, 48 hours; RankRace $150/$350/$550). The $149–$299 band stays in the research file until he approves; no price goes on the page or in any file this hour.
3. **If a reply asks "how much?" — Ayoub needs the answer ready BEFORE this line lands.** Scope (all 7 fixes, or the top 3 for $297-style pricing), price ($149–$299), turnaround (2–5 days), and the guarantee (his call — the competitors' shape is a replacement/re-do promise, not a ranking promise). Recommend he decides these four in chat, not on the page.
4. **Same line in the $49 file?** Recommended: no this hour (Researcher). The $49 buyer bought the DIY file; revisit only if free-file replies ask for the fixes to be done.
5. **No free `.txt` download has ever been captured.** The tail is verified at code level only; a real tap on "Download free report (.txt)" in the apply hour is the only proof the downloaded file ends as §2c shows. (Same standing limitation as the $49 download, which has also never been captured.)
6. **Pre-existing tidy-up, not this hour's change:** the static HTML honesty line says "27 checks" while the rendered sample shows 26 (flagged by Hour 49's Checker 2 and the Researcher). One-word alignment fix for a later hour.
7. **Version number not groundable (see §1).** The live build is identified by timestamp 2026-12-17T20:49:46Z + SHA-256 `e03732ed…`, not by a v-number. The apply-hour Builder should re-ground against the then-live build and record whatever version the build reports then.
8. **Public link state not verified.** The bundle contains no public-link fetch, so whether the public link serves this build or the older v82 is not established here (board: still v82, verified by Ayoub's phone screenshots 18:26; the Hour 49 build is preview-only, NOT re-shared).

## 8. Sources

- Researcher: `hidden_files/hour-50-sales-research.md` (one concrete change, queued after Hour 49; grounding re-done in §0 above).
- Board: `hidden_files/team-board.md` (Hour 50 entry; queue: Hour 45 dated-line rework → Hour 46 guessed-topic line → Hour 47 failed-read error reword → Hour 48 "Yours to keep" line → Hour 49 teaser reword → this change).
- Live ground: inspection `69c09e90-12a9-474d-940d-437af4036a86` (build 2026-12-17T20:49:46Z, SHA `e03732ed…`, 5,526 lines; build id `4855149a-c144-4365-8066-cc959b6ea64b`).
- Prior art: Hour 45 spec (`hour-45-build-spec.md`) — style model, and its dated-line rework is the build that landed between the Researcher's grounding and this spec; Hour 48 spec (`hour-48-build-spec.md`) and Hour 49 spec (`hour-49-build-spec.md`) — queue neighbours, surfaces cited in §5.
