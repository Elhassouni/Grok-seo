# Match #9 — Download feedback on phones — READY-TO-APPLY SPEC

**Queue item:** gap-map §3 #9 — "Download feedback on phones ('Saved' note)".
**Artifact:** SEO Quick Check, slug `seo-quick-check`, goal `first-1-from-seo-saas`.
**Live mirror grounded against:** `~/workspace/ts-spaces/seo-quick-check/index.html` (live v74 at spec time).
**Status:** SPEC-ONLY. Do NOT edit the artifact while the Hour 41 build is in flight / the artifact is locked. Apply only in a free window, one change at a time, with its own Checker sign-off.
**Size:** SMALL. Copy/feedback only. No change to the download itself, the report files, or any price.

---

## 1. WHAT + EXACT COPY

### Problem (Hour 40 finding 4, gap-map §3 #9)
On a phone the owner taps Download and nothing visibly happens. The file download is a fire-and-forget Blob anchor click, and in in-app WebViews (opening the link inside WhatsApp, Facebook, etc.) a download does not start at all. There is currently no feedback after either Download tap.

### What this build does
After a Download tap, a short plain-English note appears next to the button, in the existing `copyNote` pattern. That is all.

### Exact copy — CHOSEN WORDING (Builder's choice, and why)

**Note text, verbatim, for BOTH buttons:**

> `Download started — check your Downloads folder. If nothing appears, open this page in your browser and tap Download again.`

**Why this wording, and the deliberate deviation from the gap map:**
The gap map suggests `Saved — check your downloads`. This spec does **NOT** use "Saved". The page cannot verify that the file was saved: the handler only fires `a.click()` on a Blob URL and never learns whether the browser/WebView saved anything. Claiming "Saved" would be an unverified claim, and it would be false in exactly the case that matters — in-app WebViews, where the download never starts. The chosen wording is honest on both counts:

- "Download started" — true: the click was fired.
- "check your Downloads folder" — tells the owner where to look.
- "If nothing appears, open this page in your browser and tap Download again." — names the in-app-WebView failure and gives the one recovery step that works, without adding a new button, detection code, or fallback.

No other copy is added. No toast, no modal, no banner, no new heading.

### Copy rules
- Our own plain-English words (above). No competitor text copied.
- No claim the file was saved, downloaded successfully, or is on the device.
- No change to any other visible copy on the page.

---

## 2. PLACEMENT / ANCHORS (grounded in the live mirror — verify by grep, not by line number)

All anchors below were verified by grep against the live v74 mirror at spec time. Line numbers are given only as a finding aid; the Builder must re-grep the ids/function names before editing, because the file moves every hour.

### Anchor A — free report Download (already has a note span)

HTML — inside `#reportActions` (the "Hand it to whoever fixes it" block):

```html
<button class="btn btn-primary" id="btnDownload" type="button">Download free report (.txt)</button>
<button class="btn btn-ghost" id="btnCopyReport" type="button">Copy free report</button>
<span id="copyNote" style="color:var(--muted);font-size:.95rem"></span>
```

- `#btnDownload` — the free Download button.
- `#copyNote` — the existing, currently empty `<span>` beside it. **Reuse it. Do not add a second span here.**
- `#btnCopyReport` already writes `Copied ✓` into the same `#copyNote` via `copyText(lastReport, $("copyNote"))`. Sharing is intended: the note always shows the *last* action (Copy or Download). Last action wins; no queueing.

Handler — the free Download handler (section `/* ---------- copy / download ---------- */`):

```js
$("btnDownload").addEventListener("click",function(){
  if(!lastReport)return;
  var blob=new Blob([lastReport],{type:"text/plain"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="seo-quick-check-audit.txt";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
});
```

**Edit:** after `a.click();a.remove();` (i.e. only once the download has actually been fired), set the note. Do not show the note before the click, and do not show it when the guard returns early (`if(!lastReport)return;` — no report, no note).

### Anchor B — $49 report Download (has NO note span — one must be added)

HTML — inside `#orderCard` (the one quiet $49 card at the end of the page):

```html
<button class="btn btn-primary" id="btnUnlock" type="button">Get the full report — $49</button>
<p class="fineprint">Test price. Demo only — no payment is taken.</p>
```

- `#btnUnlock` — the $49 Download button (label: `Get the full report — $49`).
- **There is no note element next to it.** Add exactly one, immediately after the button and before the `.fineprint` line, copying `#copyNote`'s inline style verbatim (no new CSS class, no new stylesheet rule):

```html
<span id="unlockNote" style="color:var(--muted);font-size:.95rem"></span>
```

Handler — the $49 Download handler (inside `updateHandOff`'s scope):

```js
function downloadFullReport(){
  if(!fullReportText)return;
  var blob=new Blob([fullReportText],{type:"text/plain"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="seo-quick-check-audit.txt";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
}
...
$("btnUnlock").onclick=downloadFullReport;
```

**Edit:** after `a.click();a.remove();` in `downloadFullReport`, set `$("unlockNote")` to the §1 note text. Same guard rule: no note when `if(!fullReportText)return;` fires.

### Which buttons this covers — STATED
**Both.** Free report (`#btnDownload` → `#copyNote`) **and** $49 report (`#btnUnlock` → new `#unlockNote`). The $49 tap is the one a paying customer makes; leaving it silent would leave the exact confusion this item fixes on the paid step. Both use the identical verbatim note text.

### Implementation shape (Builder's choice within these bounds)
- Follow the existing `copyText` pattern: `noteEl.textContent = <note>; setTimeout(function(){ noteEl.textContent = "" }, <duration>)`. A tiny shared helper (e.g. `showDownloadNote(noteEl)`) used by both handlers is acceptable; duplicating the two lines in each handler is also acceptable. Either way, the note text must be the §1 string verbatim in both places (one shared constant is preferred so the two cannot drift).
- Clear any previous hide-timer for that note before starting a new one, so a rapid re-tap restarts the visible period instead of the note vanishing early.
- **Button labels do not change.** Unlike the copy buttons (which flip to "Copied" for 2 s), `#btnDownload` keeps `Download free report (.txt)` and `#btnUnlock` keeps `Get the full report — $49` at all times. The note is the feedback; the button stays tappable for a retry. (Note: `updateHandOff()` already resets `#btnDownload`'s textContent — do not touch that function.)
- No new CSS. No new fetch. No new input, field, or button. No change to Blob construction, MIME type (`text/plain`), filename (`seo-quick-check-audit.txt` for both files), anchor-click sequence, or the 2000 ms `revokeObjectURL` timeout.

---

## 3. BEHAVIOUR

| Step | Behaviour |
|---|---|
| Tap Download (free or $49) with a report ready | Blob download fires exactly as today, then the §1 note appears next to that button immediately. |
| Tap Download with no report ready | Nothing happens, exactly as today (existing `if(!lastReport)return;` / `if(!fullReportText)return;` guards). No note. |
| Note visible | Note stays visible for **5000 ms** (longer than `copyText`'s 2200 ms for `Copied ✓`, because this note is a full sentence the owner must read on a phone), then clears to empty — the span returns to exactly its previous empty state. |
| Re-tap while the note is showing | The download fires again and the 5000 ms period restarts from that tap. |
| Tap Copy free report | Unchanged: `#copyNote` shows `Copied ✓` for 2200 ms (existing `copyText` behaviour). If Download is then tapped, the download note replaces it, and vice versa. |
| In-app WebView (WhatsApp / Facebook / etc.) | The note still appears (the tap did fire the click), and its second sentence is the honest instruction: open the page in the browser and tap Download again. The note never claims the file arrived. |
| Desktop | Same behaviour, same text. No desktop-only variant. |
| No JavaScript / download blocked | No note is promised; the note is set only in the handler after `a.click()`. |

**What does NOT change:** the download itself. Same files, same content, same filename, same trigger. This is feedback only.

---

## 4. UNTOUCHED

- **Report downloads as they are** — same files, same content, same filename (`seo-quick-check-audit.txt`), same Blob/anchor mechanism. The free and $49 report texts are byte-identical apart from this feedback (see Checker targets).
- **$49 card** (`#orderCard`) — price, wording, `Get the full report — $49` label, `Test price. Demo only — no payment is taken.` fineprint, and its position as ONE quiet card at the end. Only the one new empty `<span id="unlockNote">` is added after its button.
- **Score** — sample stays 60/100, Grade C (Sunrise Bakery); weights 53/14/18/15 unchanged; no score change of any kind.
- **All 7 fixes, free** — fix cards, points-won-back (+6/+8, 60 → about 74), severity tiers, 7-day plan.
- **Dashboard** — free dashboard with its three solutions (re-check + score over time + guard; AI checker; first keywords).
- **Honesty lines / honest counts** — the three honesty lines verbatim, the "doesn't check" line, sitemap row, robots.txt tester, "not measured" speed label.
- **One-link rule** — customer gives only their website link. No new input, no email capture, no signup, no paste fallback.
- **Learn lessons (21), drafter, warm human look** — dotted paper, coral/marigold/teal/plum. No new CSS, no look change.
- **`updateHandOff()`, `copyText()`, `downloadFullReport()`'s download logic, `btnCopyReport`, `btnCopyTop3`, sticky bar, re-check prompt, "Share my score" (Hour 42, queue #1 — owned by the hourly team, do not build here).**

---

## 5. CHECKER TARGETS (apply hour)

The Checker signs off only if **all** of these pass. Desktop + 390 px mobile.

1. **Note verbatim after a Download tap** — tap `#btnDownload`: the §1 note text appears in `#copyNote` word for word (`Download started — check your Downloads folder. If nothing appears, open this page in your browser and tap Download again.`). Tap `#btnUnlock`: the identical text appears in `#unlockNote`. No "Saved", no "downloaded successfully", no other wording.
2. **Timing / revert** — note visible, then clears to empty after ~5000 ms; button labels unchanged throughout (`Download free report (.txt)` / `Get the full report — $49`); re-tap restarts the period. Copy still shows `Copied ✓` for ~2200 ms and is not broken by the shared `#copyNote`.
3. **Sample intact** — Sunrise Bakery sample audit still scores **60/100, Grade C**; sample URL, fixes and 7-day plan unchanged.
4. **390 px, 0 px overflow** — at 390 px wide the note (a long sentence) wraps inside the page; horizontal overflow is 0 px. The new `#unlockNote` span adds no overflow and no layout shift to the $49 card.
5. **No console errors** — no new errors on load, on sample audit, or on either Download tap.
6. **One visible audit input** — still exactly one link input; one-link rule intact; no new field.
7. **$49 card unchanged** — apart from the one new empty note span after `#btnUnlock`, the card's copy, price, position and fineprint are unchanged.
8. **Reports byte-identical apart from the feedback** — the downloaded free report and $49 report files are unchanged in content and filename (`seo-quick-check-audit.txt`); the only difference in the artifact is the feedback note. (Download-content check is by code inspection / a real tap where possible; the v72 $49-file download was never captured — see §7 open question — so the Checker must at minimum confirm by inspection that neither `lastReport` nor `fullReportText` is touched.)
9. **No other diff** — `git`/file diff shows only: the two handler additions, the one new `<span id="unlockNote">`, and (if used) one shared note constant/helper. No CSS, no other copy, no other handler touched.

---

## 6. EXPLICITLY NOT BUILT

- **No download fix.** No attempt to make downloads work in in-app WebViews (no WebView detection, no `navigator.userAgent` sniffing, no "open in browser" button, no fallback viewer, no share-sheet fallback). The note's second sentence is the whole recovery path.
- **No claim the file was saved.** "Saved" wording is refused for this item (see §1).
- **No toast, modal, banner, or new button.** No new CSS class or stylesheet rule.
- **No change to what is downloaded** — not the filename, not the format (.txt stays .txt; no PDF), not the content of either report.
- **No change to the $49 price, payment, or demo-unlock behaviour** (payments are parked; the $49 button still takes no money).
- **No "Share my score" button** (queue #1, Hour 42, hourly team), no checklist, no JSON-LD, no other queue item.
- **No analytics, tracking, or logging of taps.**

---

## 7. CONFLICT CLAUSE + OPEN QUESTION

**Conflict clause:** This spec is superseded if the hourly team builds download feedback first (Hour 41 or later). If the hourly build lands before this spec is applied, do not apply this spec on top of it — compare the two wordings, keep the honest one (no "Saved" claim), and record which one shipped. If this spec is applied first, the hourly team must not re-build it. Either way, only one note implementation ships.

**Open question (for the parent / Checker, not a blocker to writing the spec):** the $49-file download itself was never captured (gap-map §6 OPEN: v72 $49-file "YOUR SCORE OVER TIME" section, Checker sign-off withheld because no $49/free report download was ever captured). This spec changes only the feedback around the tap, not the file — but the Checker still cannot prove the $49 file's content from the sandbox alone. A real tap on `#btnUnlock` (Ayoub on his phone, or a browser-capable agent) remains the only proof the $49 download works end to end.
