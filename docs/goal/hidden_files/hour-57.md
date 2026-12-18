# Hour 57 — log

**Hour:** 57 (first hour of the Hours 57–60 block). **Date:** Friday 2026-12-18.
**Rotation:** competitors, deeper.
**Status:** DONE 2026-12-18 ~04:00 — LIVE BUILD, two Checker PASSes; Researcher's change specced (Job 2).

## Coordinator check (03:41)

- WhatsApp chat checked: the Hours 53–56 block update was delivered 03:08. Ayoub's last message is still "$299" (23:22); no reply since.
- Support-contact + refund + done-for-you scope/turnaround/guarantee still open, carried to the Hours 57–60 block update (due after Hour 60).
- Public link serves v89 (re-shared 21:10). Hour 57 build preview-only, NOT re-shared.
- `artifact.status` 03:41: no build running; public link shared.
- Queue at hour start: Hour 53 progress sub-line → done-for-you line (gate lifted, price $299 picked, no price in the file) → Hour 54 bridge sentence → Hour 55 cross-tool line → Hour 56 GBP line (gbpLine, spec pending Job 2).

## Researcher — competitors, deeper (DONE ~03:49)

Research: `hour-57-competitors-research.md`. Topic: "Can read is not does mention" — what competitors' AI visibility tools actually measure, and what our "AI assistants can read this page" row must not be mistaken for. Fresh — no hour had studied AI visibility presentation as its own topic (Hours 15–17/21/23 built the row and badge; the brief's Proposal 3 named it as a future capability; none looked at the misreading inside our own audit).

5 findings, all checked 2026-12-18, grounded against live build 95c08c13:
1. Our AI row measures robots.txt access only, weight 0 — but both its pass copy ("ChatGPT, Claude and Perplexity can all read this page") and its fail copy ("can't show up in that assistant's answers") talk about *answers*, which it never measures. On the sample the row passes, so the misreading is the default.
2. The dashboard already knows the difference (Build 2: "Being allowed in is necessary, but it is not enough on its own"; "We can't see what AI assistants actually answer"), but it lives in a tab the owner may never open; the score block says nothing on a passing audit. The Hour 23 badge/note only appear when blocked.
3. The market splits the two questions into two products at two prices: access is free and one-off (Mangools' free AI Search Grader, Otterly's GEO audit of 19 crawlers); mentioning is a subscription metered by prompts — cheapest serious answer ~$29–$50/month (Otterly Lite €29, Mangools Pro $34.90–$49, SEOmator Starter $49, Ahrefs custom prompts $50). Nobody sells "does it mention me" as a one-off.
4. Every tracker answers by asking repeatedly on a schedule — Mangools weekly (each prompt twice), SEOmator daily, Otterly daily — and warns one day's answer proves almost nothing: one prompt swung 18.2 points between two Tuesdays; Otterly's study says 100 daily prompts cut swings ~73%. The honest shape is a dated log over weeks, which our dashboard already is.
5. The confusion is the market's best-selling question ("Want to know if ChatGPT names you?" is Otterly's headline), and our own Learn articles already teach the distinction — but the audit itself doesn't, and the sample is where the owner learns it wrong.

Competitor intel — Mangools (the one, NEW — never used in any hour): AI Search Watcher, 8 engines, weekly, free 5 prompts/1 monitor, Pro $49/mo ($34.90 billed annually) for 500 prompts, unlimited monitors; cheapest prompts per dollar in the set; only 3 of 8 engines ever show a citation. Otterly (second, NEW): pure-play AI monitor, Lite €29/mo for ~20 daily prompts on 3 engines, 7 engines, daily; uniquely sells both halves together (daily mention tracker + GEO audit of 19 crawlers). SEOmator (third, was "the one" earlier): AI Visibility Tracker, daily on ChatGPT/Gemini/Claude/Grok, free 10 prompts/day, Starter $49/mo for 40/day; the daily yes/no with the cited page attached.

One concrete change (QUEUED at the end of the queue — after Hour 56's GBP line): one conditional honesty line (`id="aiMentionLine"`, `.score-honesty-line`, directly after the Hour 56 GBP line, shown only when the AI row passes — so it shows on the sample): "This row only says AI assistants can read your page — not whether they mention your business when someone asks. That takes asking them yourself, over days; the 'Does AI name you?' section below gives you the exact questions." No score/points change (row already weight 0), no new input/link/promise/date, hidden when blocked or not checked. GitHub trends re-read, NOT refreshed (Hour 47 refresh ~17:49 Dec 17, ~10 hours old).

## Builder (Job 1) — Hour 53's progress sub-line (DONE ~03:47)

Grounding payload (inspection `80e8ec1c-b865-412b-b5ab-1899830a620e`, read-only + mirror grep): live build 95c08c13 (2026-12-18T02:47:06Z, SHA `a5bbdaa3…`); old text exactly 1 hit at mirror line 1279 (line numbers shifted +1 since the spec's build — blog cards 22–27 and Hours 51/52 lines landed above the block; file grew 5,528 → 5,714 lines); new text 0 hits; `.sub` used in three places — anchor on verbatim old text. Queue state confirmed: lowScoreLine/noChangeLine landed, gbpLine/Hour 54 bridge/Hour 55 cross-tool/done-for-you all absent.

Edit ran in the parent session: build `e24f16c2-4bb2-4aa5-8f21-48a3d926fb22`, verification SUCCEEDED — new paragraph verbatim at line 1279, old sentence 0 hits anywhere, single exact-string replacement only. New build: 2026-12-18T03:47:21Z, SHA `a14d48287cdf7547525a6140342098af49a162559a4858e4536eda1fa8ba05ff`. Public link still serves v89 — preview-only, NOT re-shared.

Coordinator decision (spec §7 item 1): KEEP "up to a minute" as written — plain-words range, agrees with the reassure line's "about a minute", and the ~66s worst case ends in the Hour 47 error text.

## Checker 1 — PASS (03:54, inspection `9bfe38b3-b8ea-4934-925c-7036ffc02dc0`, note `hour-57-checker-note-1.md`)

Independent, own inspection; did NOT read the Builder's inspection id/verdict. Build verified exactly (03:47:21Z, SHA `a14d4828…`). Diff exact: new sub-line verbatim 1 hit (mirror line 1279), old sentence 0 hits (whole-file grep). Sample intact (60/100 Grade C, 26 checks 4/10/12). No other text changed (step texts, reassure line, Hour 47 error, Hour 48 "Yours to keep", hero teaser "all 7 fixes", honesty lines verbatim; the 7 remaining "2 free fixes" hits are the pre-existing meta/CTA/`#freeFixesHeading` places). 390px 0px overflow; exactly one visible `#siteUrl`; $49 card verbatim; weights 53/14/18/15 unchanged. Queue state: lowScoreLine/noChangeLine present verbatim (1 hit each); Hour 54 bridge, Hour 55 cross-tool, gbpLine, done-for-you ($149/$299) all 0 hits. Item 8 verdict: "up to a minute" is borderline — not literally true as a hard cap against the ~66s worst case, understating by ~6s — but acceptable as a plain-words range; does NOT fail it; recommends "a minute or so" as a one-word fix for a later hour, Coordinator's call. Evidence gaps (honest, not defects): no live-audit render of the progress block possible (sandbox blocks the live fetch) — source-level only; 390px wrap of the sub-line not directly rendered (block hidden on load); static `#honestyLine` still says "27 checks" (pre-existing; JS overwrites to 26). Note: one exec call inside the checker's session exited non-zero; the check completed and the note file is on disk — no evidence lost.

## Checker 2 — PASS (03:52, inspection `26668401-b1c4-4667-88bf-008adf02c452`, note `hour-57-checker-note-2.md`)

Independent, own inspection; did NOT read Checker 1's note or the Builder's inspection id/verdict. Build verified exactly (03:47:21Z, SHA `a14d4828…`). Same passes as Checker 1 on all targets (a)–(h): new line verbatim once, old text 0 hits, sample intact, step texts/reassure/Hour 47 error/Hour 48 line/$49 card verbatim, exactly one visible `#siteUrl`, 390px 0px overflow, queue state correct. Item 8 verdict: "up to a minute" acceptable as approximate, not literally exact. Two mismatches vs the spec's expectations — both pre-existing, not this edit's defects: hero teaser already reads "all 7 fixes" (Hour 49's teaser reword landed in Hour 54, so the spec's expectation was stale); static honesty line says "27 checks" (JS overwrites to 26). Evidence gaps: no live render of the progress block (no browser tool; harness never submitted a URL); 390px wrap unconfirmed beyond 0px overflow; the ~66s worst case not re-measured — code reading suggests the error path may cap at ~33s (`Promise.all` rejects on first branch failure), so the ~66s figure should be re-measured live; occurrence counts from paged reads, not byte-level grep; $49 download text not captured.

## Builder (Job 2) — spec for the Researcher's Hour 57 change (DONE ~03:59)

Spec: `hour-57-build-spec.md`. Grounded against the post-Hour-57 build (inspection `c8a1f83c-b43e-4328-b59f-8da795e3dfce`, 03:47:21Z, SHA `a14d4828…`, build id `e24f16c2-4bb2-4aa5-8f21-48a3d926fb22`; mirror 464,697 bytes, 5,714 lines, modified 03:47:03). Insert point confirmed: new `<p class="score-honesty-line" id="aiMentionLine" hidden></p>` directly after `gbpLine`, render set next to the low-score render set testing label AND `status === "pass"` (load-bearing — the not-checked label shares the same prefix). `gbpLine` absent (0 hits by byte-level grep). Ordering rule: if GBP lands first, insert after `gbpLine`; if this lands first, insert directly after `noChangeLine` (line 1365) and GBP then lands directly before it — final order no-change → GBP → aiMention either way. Anchors re-verified (not trusted from the Researcher): aiPassCopy line 3243, fail copy 3271–3275, weight 0 in every state, Hour 23 badge/note, dashboard "Does AI name you?" heading line 4453 with exact heading, five buyer questions, section below the score block — the line's pointer is accurate. Sample confirmed 60/100 Grade C, 26 checks, AI row passing. Queue states verified by grep: Hour 53 LANDED (1 hit); done-for-you NOT landed, GATED (0); Hour 54 bridge (0); Hour 55 cross-tool (0); Hour 56 GBP (0); Hour 49 teaser LANDED ("all 7 fixes", 3 hits). Open items (§7): (1) sample-proves-it question — the line shows on the sample but the sample's AI pass is assumed, not measured (no robots.txt fetched for the sample; dashboard door line says "Not checked here"); spec recommends keeping the line on the sample, Coordinator decides at the apply hour. (2) Fail copy overstatement parked for a later hour's own reword. (3) Ten honesty lines once the queue lands — later-hour review. (4) Static "27 checks" placeholder — pre-existing, NOT adopted. (5) Version number not groundable; public link still v89, not re-verified.

## Coordinator decisions

- "Up to a minute" stays as written (see above). Checker 1's "a minute or so" suggestion is PARKED as a one-word fix for a later hour, not applied now — the line just landed as approved; a same-hour reword would break the one-change-per-build discipline.
- Checker 2's ~33s-vs-~66s worst-case question is PARKED for Hour 58's Researcher to re-measure live if possible; the line's honesty does not depend on it (both figures round to "about a minute" in plain words).
- Job 2 spec's sample-proves-it question (open item 1) goes to the apply hour's Coordinator — not decided now.
- Evidence gap carried forward (8th Checker attempt at a runtime step): no live-audit render of the progress block exists — only Ayoub tapping "Check my website — free" on a real site in the preview can prove the on-screen wait. Worth one line in the Hours 57–60 block update.
- "27 checks" placeholder stays a known pre-existing item.
- Queue after this hour: done-for-you line (gate lifted, price $299 picked, no price in the file) → Hour 54 bridge sentence → Hour 55 cross-tool line → Hour 56 GBP line → Hour 57 aiMention line. Blog team takes the next free window if a new article is ready (article 28 candidate: "Your page ranks — so why does nobody click?"). Phase 2 window: Team A #2 JSON-LD re-grounds against the post-Hour-57 build (03:47:21Z, SHA `a14d4828…`).
- Single-writer lock RELEASED ~04:00. Next: Hour 58 at 04:41 — second hour of the Hours 57–60 block (rotation: how they sell, deeper); Builder applies the done-for-you line, unless a build is running (then spec-only).

## Public link

Still serves v89 (re-shared 21:10). The Hour 57 build is preview-only — NOT re-shared. Do NOT claim any version for the public link beyond v89.
