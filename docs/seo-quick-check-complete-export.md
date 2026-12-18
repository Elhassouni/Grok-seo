# SEO Quick Check — complete export

**Export date:** 2026-12-18 (Africa/Casablanca)
**Project:** SEO Quick Check — the free SEO audit tool for a person who just launched a website and gets zero traffic. One website link in, a score out of 100 and 7 fixes out. Goal: first $1 from SEO SaaS (`goal_9843887b9a09`).
**Public link:** https://muse.ai/s/seo-quick-check-kxv6xnxhxcxyxbx0ae/oOul-rjMex9Dc2Tq0WqKLzhXh2irZDUtUu9X-dPLSv4
**Live version:** the public link serves **v89** (last re-shared 2026-12-17 21:10). The preview is newer: **v96** (created 2026-12-18 02:47), which is the version embedded in section 2 below. (v95, the previous preview, is also saved next to this document.)
**Sprint:** 72 hours, Tue 2026-12-15 19:39 to Fri 2026-12-18 19:39. Hour 55 complete; Hour 56 in flight at the time of this export. Full report due at the end of the sprint, then it stops unless Ayoub says keep going.
**Honest status:** **no $1 has been made yet.** The tool is finished as a free tool; the first sale has not happened. The 20 free checks outreach pack (section 5) has never been sent.
**No Gumroad listing exists.** None was ever created for this tool. Section 4 states this plainly and gives the real pricing that does exist on the page instead. Do not treat anything in this document as a Gumroad listing.

## How to read this export

- Final versions only. No drafts, no discarded ideas, nothing invented.
- Every number in this document comes from a file that was read during this export. Where a fact could not be verified from files, it is marked **UNVERIFIED**.
- The HTML code block in section 2 is the only long part. Everything else is kept short.
- Things deliberately left out: the rejected dark futuristic 3D redesign, the rejected domain names, any fake reviews, the unverified "29% shorter" claim, the retired "56% unclaimed-listings" figure.

## The tool in one paragraph

One website-link input only (`#siteUrl`). No keywords, description, location, interests, signup, email, or account anywhere. The customer pastes only their website link; the tool fetches the page through Microlink (page + robots.txt + sitemap, about 4 calls per full audit) and runs the checks in the visitor's browser — no server of ours. Sample audit shown by default: Sunrise Bakery, **60/100, Grade C**, **26 checks** (4 to fix, 10 to improve, 12 already good), **7 fixes, all free**. Score weights **53 + 14 + 18 + 15 = 100**. (Note: one static line in the v96 source still reads "27 checks" — a stale fallback left over from an earlier edit. It is overwritten by JavaScript on render; the rendered audit shows 26 checks. Verified by inspection `03c703d8` on 2026-12-18 against the 02:03 audit's rendered text.) Learn SEO now has **27 short lessons** live on the page (v95 added lessons 22–27). The $49 Fix-It Report is one quiet option at the end of the page (demo only — it takes no payment). Look: warm, human, vibrant — dotted paper, coral/marigold/teal/plum.

## 2. Final HTML (preview v96)

The code below is the **current preview source, v96**, in full. It is byte-identical to `~/workspace/ts-spaces/seo-quick-check/index.html` as read for this export.

- **Version:** v96 (build `95c08c13-651a-4b04-b616-cb390c340ffe`, created 2026-12-18 02:47:28 UTC). v96 applies Hour 52's no-change line (a hidden `noChangeLine` honesty paragraph, shown when a re-check finds the score unchanged). It includes everything in v95 — lesson cards 22–27 in Learn SEO ("Twenty-seven short lessons"), the Hour 54 hero teaser fix ("all 7 fixes"), and the Hour 51 low-score line ("A score this low is normal for a brand-new site…", shown when the score is under 40). **Checker sign-off for v96 was not yet recorded when this export was compiled** — Hour 56 was still in flight — so v96 is the current preview build, not a signed-off version.
- **File:** `index.html`, 5,714 lines, 464,667 bytes, SHA-256 `df50dad1783c7e01a0b2687c5d17971f66641b10ede613c9483548867c42540a`.
- **Standalone copy:** saved next to this document as `seo-quick-check-v96.html` (same SHA-256). Open it in any browser as it is. The previous preview version is also saved next to this document as `seo-quick-check-v95.html` (SHA-256 `606b3adc6dcbf48394ee7a5ebff38475979af228bac8df22098a46a133a6a581`).
- **Other source files** (not embedded — the page is one self-contained file plus these): `icon.webp` (28,094 bytes, the site icon), `space.json` (261 bytes: name "SEO Quick Check", slug `seo-quick-check`, runtime `static`, entry `index.html`), `AGENTS.md` (723 bytes, build rules for the artifact directory).
- **The public link still serves v89**, not v96. v96 has not been re-shared. Anyone opening the public link sees v89.
- **Known stale wording in v96 (verified in the source):** "2 free fixes" still appears 7 times in the file (including the page's meta description, which still reads "…get a score, your 2 free fixes, and a 7-day plan"), while "all 7 fixes" appears 3 times plus the hero line "Your score and your 7 fixes, in plain English." The hero teaser itself is fixed; the remaining instances are a separate tidy-up that has not been done.
- **Done-for-you offer:** not in the page. The words "done-for-you" and "299" appear 0 times in v96 source. Ayoub approved the $299 offer on 2026-12-17 23:20, but its line has not been added to the page (see section 4).

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light">
<link rel="icon" href="data:,">
<title>SEO Quick Check — Paste your link, get your audit</title>
<meta name="description" content="Free SEO audit in plain English. Paste your website link — that's all — and get a score, your 2 free fixes, and a 7-day plan.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700;800&family=Caveat:wght@600;700&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Caveat:wght@700&family=Figtree:wght@500;600;700;800&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#f7f9f7; --panel:#ffffff; --panel2:#eef4f0; --ink:#0e1f18; --muted:#52665d;
  --line:#d8e3dc; --accent:#067a57; --accent-ink:#ffffff; --accent-soft:#dcf2e8;
  --amber:#8f5c00; --amber-bg:#fdf0d3; --red:#b3261e; --red-bg:#fde7e4;
  --green:#067a57; --green-bg:#dcf2e8; --blue:#175cd3; --shadow:0 20px 50px rgba(14,31,24,.12);
  --radius:18px;
}
@media (prefers-color-scheme:dark){
  :root{
    --bg:#0a130f; --panel:#121f19; --panel2:#182820; --ink:#ecf5f0; --muted:#a7bcb1;
    --line:#274036; --accent:#2fbf8f; --accent-ink:#05231a; --accent-soft:#173b2d;
    --amber:#f2c14e; --amber-bg:#3a2f12; --red:#ff9a92; --red-bg:#3d1a17;
    --green:#2fbf8f; --green-bg:#173b2d; --blue:#8ab4ff; --shadow:0 20px 50px rgba(0,0,0,.45);
  }
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important;animation:none!important}}
body{margin:0;font-size:16px;background:var(--bg);color:var(--ink);font-family:"IBM Plex Sans",system-ui,sans-serif;line-height:1.55;padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px))}
h1,h2,h3,h4{font-family:Sora,system-ui,sans-serif;line-height:1.1;margin:0}
p{margin:0}
a{color:var(--accent)}
.wrap{max-width:1140px;margin:0 auto;padding:0 20px}
button,input,textarea{font:inherit;color:inherit}
button{cursor:pointer;min-height:44px}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:12px;padding:12px 22px;font-weight:700;text-decoration:none;min-height:52px;font-size:1rem}
.btn-primary{background:var(--accent);color:var(--accent-ink)}
.btn-primary[disabled]{opacity:.65;cursor:wait}
.btn-ghost{background:var(--panel);color:var(--ink);border:1px solid var(--line)}
.btn-small{min-height:44px;padding:8px 14px;font-size:.92rem}
section{padding:52px 0;scroll-margin-top:76px}
.sec-head{max-width:46rem;margin-bottom:28px}
.sec-head h2{font-size:clamp(1.9rem,4vw,2.7rem);letter-spacing:-.02em}
.sec-head p{color:var(--muted);margin-top:12px;font-size:1.05rem}

/* Nav */
.nav{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;gap:8px;padding-top:10px;padding-bottom:10px;flex-wrap:wrap}
.nav a.link{color:var(--ink);text-decoration:none;font-weight:600;padding:10px 12px;border-radius:10px;min-height:44px;display:inline-flex;align-items:center}
.nav a.link:hover{background:var(--panel2)}
.nav .spacer{flex:1}
.nav .btn{min-height:44px;padding:9px 18px}

/* Hero — one link, nothing else */
.hero{padding:44px 0 36px;text-align:center}
.proof{display:inline-flex;align-items:center;gap:8px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-size:13px;font-weight:600;color:var(--muted);white-space:nowrap;max-width:100%}
.proof .dot{width:8px;height:8px;border-radius:50%;background:var(--accent);flex:none}
.proof b{color:var(--ink)}
h1{font-family:"Barlow Condensed","Arial Narrow",Sora,system-ui,sans-serif;font-weight:700;font-size:clamp(3rem,7vw,5rem);letter-spacing:0;max-width:19ch;margin:18px auto 0;text-wrap:balance}
h1 .hl{color:var(--accent)}
.lede{margin:14px auto 0;font-size:1.08rem;color:var(--muted);max-width:36rem}
.lede b{color:var(--ink)}
.quick{max-width:640px;margin:24px auto 0;background:var(--panel);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);padding:18px;text-align:left}
.quick-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
.quick label{display:block;font-weight:700;font-size:1rem;margin-bottom:8px}
.quick input{width:100%;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:0 14px;height:56px;font-size:16px}
.quick .btn-primary{width:100%;height:56px;min-height:56px;font-size:1.05rem}
.reassure{max-width:640px;margin:14px auto 0;color:var(--muted);font-size:1rem;text-align:center}
.reassure + .reassure{margin-top:6px}
.quick-note{margin-top:12px;font-size:.88rem;color:var(--muted);display:flex;flex-wrap:wrap;gap:4px 18px}
.quick-note span::before{content:"✓ ";color:var(--accent);font-weight:800}
.form-error{display:none;margin-top:14px;background:var(--red-bg);color:var(--red);border-radius:12px;padding:13px 16px;font-weight:600;font-size:.95rem}
.form-error.show{display:block}
.progress{display:none;margin-top:16px;background:var(--panel2);border-radius:12px;padding:16px}
.progress.show{display:block}
.progress .bar{height:8px;border-radius:99px;background:var(--line);overflow:hidden;margin-bottom:10px}
.progress .bar i{display:block;height:100%;width:12%;background:var(--accent);border-radius:99px;transition:width .6s ease}
.progress p{font-weight:600;font-size:.95rem}
.progress .sub{color:var(--muted);font-weight:400;font-size:.88rem}
.fallback{display:none;margin-top:16px;border-top:1px solid var(--line);padding-top:16px}
.fallback.show{display:block}
.fallback label{font-weight:700;font-size:.92rem;display:block;margin-bottom:6px}
.fallback p{color:var(--muted);font-size:.9rem;margin-bottom:10px}
.fallback textarea{width:100%;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:12px 14px;min-height:130px;resize:vertical}
.hero-alt{margin-top:6px;font-size:.95rem;color:var(--muted)}
.hero-alt button{background:none;border:0;color:var(--accent);font-weight:700;text-decoration:underline;padding:8px 4px;min-height:44px}

/* Example / cards */
.example{max-width:980px;margin:40px auto 0;text-align:left}
.example-tag{font-size:.82rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted);margin-bottom:10px;text-align:center}
.example-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:20px;box-shadow:var(--shadow);min-width:0}
.card .label{font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:14px}
.serp-url{font-size:.92rem;color:var(--muted);display:flex;align-items:center;gap:8px;overflow-wrap:anywhere;word-break:break-all}
.serp-favicon{width:26px;height:26px;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;font-weight:800;font-size:.8rem;flex:none}
.serp-title{color:var(--blue);font-size:1.22rem;font-weight:500;margin:6px 0 4px;overflow-wrap:anywhere}
.serp-desc{font-size:.94rem;color:var(--muted);overflow-wrap:anywhere}
.serp-note{margin-top:14px;background:var(--panel2);border-radius:12px;padding:12px 14px;font-size:.9rem}
.serp-note b{color:var(--accent)}
.rows{display:grid}
.row{display:flex;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--line)}
.row:first-child{border-top:0;padding-top:2px}
.row .what{flex:1;min-width:0}
.row .what b{display:block;font-size:.96rem;overflow-wrap:anywhere}
.row .what span{font-size:.85rem;color:var(--muted)}
.pill{flex:none;font-size:.78rem;font-weight:800;padding:4px 11px;border-radius:999px}
.pill.fix{background:var(--red-bg);color:var(--red)}
.pill.warn{background:var(--amber-bg);color:var(--amber)}
.pill.pass{background:var(--green-bg);color:var(--green)}
.pill.info{background:var(--accent-soft);color:var(--accent)}
.pill.locked{background:var(--panel2);color:var(--muted);border:1px solid var(--line)}

/* Results */
/* Verdict card */
.verdict-card{background:var(--panel);border:1px solid var(--line);box-shadow:var(--shadow);border-radius:22px;padding:26px}
.verdict-top{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;margin-bottom:18px}
.verdict-top h2{font-size:1.45rem;letter-spacing:-.01em}
.audit-for{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-width:0}
.score-line{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px 16px}
.score-big{font-family:Sora,sans-serif;font-weight:800;font-size:5.6rem;line-height:.95;letter-spacing:-.03em}
.score-of{font-family:Sora,sans-serif;font-weight:700;font-size:1.6rem;color:var(--muted);padding-bottom:10px}
.grade-pill{display:inline-flex;align-items:center;min-height:36px;background:var(--amber-bg);color:var(--amber);font-weight:800;font-size:1rem;padding:6px 16px;border-radius:999px;margin-bottom:12px}
.grade-pill.good{background:var(--green-bg);color:var(--green)}
.grade-pill.bad{background:var(--red-bg);color:var(--red)}
.verdict-sentence{font-size:1.15rem;margin-top:12px;max-width:42rem}
.score-bands{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:20px}
.band{border:1px solid var(--line);border-radius:12px;padding:12px 14px;color:var(--muted);font-size:1rem}
.band b{color:var(--ink)}
.band.active{background:var(--accent-soft);border-color:var(--accent);color:var(--ink)}
.score-how{margin-top:20px;background:var(--panel2);border-radius:14px;padding:16px 18px}
.score-how h3{font-size:1.05rem;margin-bottom:6px}
.score-how>p{color:var(--muted);font-size:.96rem}
.score-how ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}
.score-how li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:baseline;border-top:1px solid var(--line);padding-top:8px}
.score-how li:first-child{border-top:0;padding-top:0}
.score-how li span{min-width:0;overflow-wrap:anywhere}
.score-how li b{white-space:nowrap}
.copy-box{background:var(--panel2);border-radius:12px;padding:14px;margin-top:16px}
.copy-box .k{font-size:.78rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted)}
.copy-box .v{font-weight:600;margin:6px 0 10px;overflow-wrap:anywhere;word-break:break-word;white-space:pre-wrap}
.copy-box .btn{min-height:44px}
.copy-btn{width:100%;height:48px;min-height:48px}
.suggest-item .btn{width:100%;height:48px;min-height:48px}
.cat-meta{display:flex;align-items:center;gap:8px;flex:none}
.cat-grade{font-family:Sora,sans-serif;font-weight:800;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--panel2);flex:none}
.cat-status{font-weight:700;font-size:.95rem;white-space:nowrap}
.plan ol.timeline-plan{list-style:none;margin:0;padding:0;position:relative}
.plan ol.timeline-plan::before{content:"";position:absolute;left:7px;top:10px;bottom:10px;width:2px;background:var(--line)}
.plan ol.timeline-plan li{position:relative;display:grid;grid-template-columns:64px minmax(0,1fr);gap:12px;padding:10px 0 10px 28px;align-items:baseline}
.plan ol.timeline-plan li::before{content:"";position:absolute;left:0;top:18px;width:16px;height:16px;border-radius:50%;background:var(--panel);border:3px solid var(--accent)}
.plan .day{font-family:"IBM Plex Mono",monospace;font-weight:600;color:var(--accent);white-space:nowrap}

.results{display:none}
.results.show{display:block}
.audit-head{display:flex;flex-wrap:wrap;gap:10px;align-items:baseline;justify-content:space-between;margin-bottom:18px}
.audit-head h2{font-size:clamp(1.7rem,3.6vw,2.4rem);letter-spacing:-.02em;overflow-wrap:anywhere}
.audit-head .for{color:var(--muted);font-weight:600;overflow-wrap:anywhere}
.audit-live-badge{display:inline-flex;align-items:center;gap:7px;background:var(--accent-soft);color:var(--accent);font-size:.82rem;font-weight:800;padding:5px 12px;border-radius:999px;margin-right:10px;vertical-align:middle;white-space:nowrap}
.audit-live-badge .dot{width:8px;height:8px;border-radius:50%;background:var(--accent);flex:none}
.audit-live-url{vertical-align:middle;overflow-wrap:anywhere;word-break:break-all;font-weight:600}
.score-row{display:grid;grid-template-columns:210px 1fr;gap:26px;align-items:center;background:var(--panel);border:1px solid var(--line);box-shadow:var(--shadow);border-radius:22px;padding:24px}
.gauge{position:relative;width:190px;height:190px;margin:0 auto}
.gauge svg{transform:rotate(-90deg)}
.gauge .track{stroke:var(--line)}
.gauge .arc{stroke:var(--accent);transition:stroke-dashoffset .7s ease}
.gauge-center{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.gauge-center b{font-family:Sora,sans-serif;font-size:2.7rem;line-height:1}
.gauge-center span{color:var(--muted);font-size:.85rem}
.gauge-center .grade{font-family:Sora,sans-serif;font-weight:800;color:var(--accent);font-size:1rem;margin-top:4px}
.verdict h3{font-size:1.5rem;margin-bottom:8px}
.verdict p{color:var(--muted)}
.topic-chip{display:inline-block;margin-top:12px;background:var(--accent-soft);color:var(--accent);font-weight:700;font-size:.86rem;padding:6px 12px;border-radius:999px}
.counts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.honesty{margin-top:16px;background:var(--panel2);border:1px solid var(--line);border-radius:var(--radius);padding:20px 22px}
.honesty-main{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:28px;align-items:start}
.honesty h3{font-size:1.15rem;margin-bottom:8px}
.honesty-text{color:var(--muted)}
.timeline{list-style:none;margin:2px 0 0;padding:0;display:grid;gap:12px}
.timeline li{display:grid;grid-template-columns:118px minmax(0,1fr);gap:12px;align-items:baseline}
.timeline b{font-family:"IBM Plex Mono",monospace;font-weight:600;color:var(--accent);font-size:.9rem}
.timeline span{color:var(--muted);font-size:.93rem}
.honesty-scope{margin-top:16px;padding-top:14px;border-top:1px solid var(--line);font-size:.9rem;color:var(--muted)}
.honesty-scope b{color:var(--ink)}
.cat-scores{margin-top:20px;background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:20px}
.cat-scores h3{font-size:1.15rem;margin-bottom:6px}
.cat-scores .sub{color:var(--muted);font-size:.92rem;margin-bottom:8px}
.cat-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 14px;align-items:center;padding:14px 0;border-top:1px solid var(--line)}
.cat-row .bar{grid-column:1/-1}
.cat-row:first-of-type{border-top:0}
.cat-row b{font-size:.98rem}
.cat-row .bar{height:6px;border-radius:99px;background:var(--panel2);overflow:hidden}
.cat-row .bar i{display:block;height:100%;border-radius:99px;background:var(--accent)}
.cat-row .pct{font-family:"IBM Plex Mono",monospace;font-weight:600;text-align:right;font-size:1.05rem}
.topfixes{margin-top:26px}
.topfixes h3,.plan h3,.suggest h3{font-size:1.25rem;margin-bottom:14px}
.fix-list{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.fix-card{border:1px solid var(--line);border-radius:var(--radius);padding:20px;background:var(--panel);min-width:0}
.fix-card .num{font-family:Sora,sans-serif;font-size:2rem;font-weight:800;color:var(--accent);line-height:1}
.fix-card-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.impact{flex:none;display:inline-flex;align-items:center;font-size:.78rem;font-weight:800;padding:4px 11px;border-radius:999px;white-space:nowrap;line-height:1.4}
.impact.high{background:var(--red-bg);color:var(--red)}
.impact.medium{background:var(--panel2);color:var(--muted);border:1px solid var(--line)}
.fix-card .impact{margin-top:3px;font-size:.82rem;padding:5px 12px}
.check>div{min-width:0}
.check-head{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}
.check .impact{font-size:.72rem;padding:2px 9px}
.fix-card h4{margin:10px 0 6px;font-size:1.05rem}
.fix-card p{font-size:1rem;color:var(--muted)}
.fix-card .do-label{margin-top:14px;font-weight:700;font-size:.86rem;color:var(--ink)}
.fix-card ol.do-steps{margin:6px 0 0;padding-left:20px;display:grid;gap:7px}
.fix-card ol.do-steps li{font-size:1rem;color:var(--ink);overflow-wrap:anywhere}
.fix-card ol.do-steps li::marker{font-family:"IBM Plex Mono",monospace;font-weight:600;color:var(--accent)}
.groups{margin-top:26px;display:grid;grid-template-columns:1fr 1fr;gap:18px}
.group{border:1px solid var(--line);border-radius:var(--radius);padding:20px;background:var(--panel);min-width:0}
.group h3{font-size:1.05rem;margin-bottom:12px}
/* severity tiers (free-tool Edit 5): the Detailed checks fold is grouped
   by what to do first, not by area. Same warm panel as the old groups,
   with a coloured left edge per tier. */
.tiers{display:block}
.tier{border:1px solid var(--line);border-radius:var(--radius);padding:20px;background:var(--panel);min-width:0;margin-bottom:18px}
.tier h3{font-size:1.15rem;margin-bottom:4px}
.tier-sub{color:var(--muted);font-size:.95rem;margin:0 0 4px}
.tier-note{color:var(--muted);font-size:.92rem;margin:12px 0 0}
.tier-first{border-left:5px solid var(--red)}
.tier-soon{border-left:5px solid var(--amber)}
.tier-nice{border-left:5px solid var(--line)}
.tier-good{border-left:5px solid var(--green)}
.tier-nocheck{border-left:5px solid var(--line)}
.check{display:flex;gap:11px;padding:11px 0;border-top:1px solid var(--line)}
.check:first-of-type{border-top:0;padding-top:2px}
.badge{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:.82rem;font-weight:800;margin-top:2px}
.badge.pass{background:var(--green-bg);color:var(--green)}
.badge.warn{background:var(--amber-bg);color:var(--amber)}
.badge.fail{background:var(--red-bg);color:var(--red)}
.check b{display:block;font-size:.96rem}
.check p{font-size:1rem;color:var(--muted);overflow-wrap:anywhere}
.check p.fix{color:var(--ink);margin-top:3px}
.check p.fix::before{content:"Fix: ";font-weight:700;color:var(--accent)}
.suggest,.plan{margin-top:26px;border:1px solid var(--line);border-radius:var(--radius);padding:22px;background:var(--panel)}
.suggest-item{background:var(--panel2);border-radius:12px;padding:14px 16px;margin-bottom:12px}
.suggest-item .k{font-size:.78rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--muted)}
.suggest-item .v{font-weight:600;margin:4px 0 10px;overflow-wrap:anywhere}
.draft-limits{color:var(--muted);font-size:.95rem;margin:0 0 14px}
.draft-verdict{font-size:.92rem;color:var(--muted);margin:0 0 10px}
.draft-thin{margin:0}
.plan ol{margin:0;padding-left:22px;display:grid;gap:9px}
.plan li::marker{font-family:"IBM Plex Mono",monospace;color:var(--accent);font-weight:600}
.report-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px;align-items:center}
.cannot{margin-top:18px;font-size:.9rem;color:var(--muted);background:var(--panel2);border-radius:12px;padding:14px 16px}
.cannot span{font-family:"IBM Plex Mono",monospace}

/* How it works */
.steps{display:grid;gap:20px}
.step{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;align-items:center;background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:28px}
.step.flip .step-text{order:2}
.step .kicker{font-family:"IBM Plex Mono",monospace;font-weight:600;color:var(--accent);font-size:.9rem}
.step h3{font-size:clamp(1.4rem,2.6vw,1.9rem);letter-spacing:-.01em;margin:8px 0 10px}
.step-text p{color:var(--muted);font-size:1.02rem}
.panel{background:var(--panel2);border-radius:var(--radius);padding:20px;min-width:0}
.panel .label{font-size:.78rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:12px}
.chat{display:grid;gap:10px}
.bubble{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:.94rem;max-width:92%;overflow-wrap:anywhere}
.bubble.me{justify-self:end;background:var(--accent-soft);border-color:transparent}
.bubble b{color:var(--accent)}

/* Research */
.pain-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.pain{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:20px;min-width:0}
.pain .score{font-family:Sora,sans-serif;font-size:2.4rem;font-weight:800;color:var(--accent);line-height:1}
.pain .of{font-size:.82rem;color:var(--muted);font-weight:600}
.pain h3{font-size:1.02rem;margin:10px 0 6px}
.pain p{font-size:.9rem;color:var(--muted)}
.pain .bar{height:6px;border-radius:99px;background:var(--panel2);margin-top:14px;overflow:hidden}
.pain .bar i{display:block;height:100%;background:var(--accent);border-radius:99px}
.stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px}
.stat{background:var(--accent);color:var(--accent-ink);border-radius:var(--radius);padding:22px;min-width:0}
.stat b{font-family:Sora,sans-serif;font-size:2rem;display:block}
.stat p{font-size:.93rem;opacity:.94}
.sources{margin-top:16px;font-size:.88rem;color:var(--muted)}
.sources a{display:inline-flex;align-items:center;padding:6px 2px;min-height:44px}

/* Three numbers */
.three{background:var(--ink);color:var(--bg);border-radius:24px;padding:36px 30px}
.three h2{font-size:clamp(1.7rem,3.4vw,2.4rem);letter-spacing:-.02em;margin-bottom:26px}
.three-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px}
.three .big{font-family:Sora,sans-serif;font-size:2.6rem;font-weight:800;line-height:1;color:var(--accent)}
.three h3{font-size:1.12rem;margin:12px 0 6px}
.three p{opacity:.82;font-size:.95rem}

/* FAQ */
.faq{display:grid;gap:12px;max-width:820px}
.faq details{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:4px 20px}
.faq summary{font-weight:700;font-family:Sora,sans-serif;padding:16px 0;cursor:pointer;min-height:44px}
.faq details p{color:var(--muted);padding:0 0 18px}

.cta-final{text-align:center;padding:20px 0 10px}
.cta-final h2{font-size:clamp(1.9rem,4vw,2.8rem);letter-spacing:-.02em;max-width:20ch;margin:0 auto}
.cta-final p{color:var(--muted);margin:14px auto 24px;max-width:34rem}
footer{padding:26px 0 48px;color:var(--muted);font-size:.9rem;border-top:1px solid var(--line);margin-top:30px}

@media (max-width:900px){
  .example-grid,.step,.score-row,.honesty-main{grid-template-columns:minmax(0,1fr)}
  .step.flip .step-text{order:0}
  .fix-list,.pain-grid{grid-template-columns:1fr 1fr}
  .groups,.three-grid{grid-template-columns:1fr}
  .quick-grid{grid-template-columns:1fr}
  .quick-grid .btn{width:100%}
}
@media (max-width:620px){
  .wrap{padding:0 16px}
  .hero{padding:20px 0 28px}
  .hero{overflow:hidden}
  h1{font-size:30px;line-height:1.12;margin-top:14px;max-width:none;text-wrap:wrap;letter-spacing:-.01em;width:130%;margin-left:-15%;transform:scaleX(.77)}
  .lede{font-size:1rem;margin-top:10px}
  .quick{margin-top:18px;padding:16px}
  .verdict-card{padding:20px 16px}
  .score-big{font-size:4.4rem}
  .score-bands{grid-template-columns:minmax(0,1fr)}
  .three{padding:26px 18px}
  .pain{padding:16px}
  .card,.group,.suggest,.plan,.cat-scores,.honesty{padding:18px 16px}
  .timeline li{grid-template-columns:96px minmax(0,1fr)}
  .plan ol.timeline-plan li{grid-template-columns:56px minmax(0,1fr);gap:8px}
  section{padding:38px 0}
  .step{padding:20px 16px}
  .fix-list,.stat-grid{grid-template-columns:1fr}
  .pain-grid{grid-template-columns:1fr 1fr}
  .report-actions .btn{flex:1}
  .proof{font-size:13px;padding:7px 12px}
  .nav a.link{padding:10px 7px;font-size:.92rem}
  .nav a.link[href="#how"],.nav a.link[href="#research"],.nav a.link[href="#faq"]{display:none}
  .nav .btn{padding:9px 14px;font-size:.88rem;margin-left:auto;flex:none;white-space:nowrap}
  .nav-in{flex-wrap:nowrap}
}

/* v11 — free / locked / dashboard / 7-day plan */
.order-card{background:var(--panel);border:2px solid var(--accent);border-radius:var(--radius);padding:22px;margin-top:26px;box-shadow:var(--shadow)}
.order-card h3{font-size:1.35rem;margin-bottom:6px}
.order-card .sub{color:var(--muted);margin-bottom:14px}
.order-card ul{margin:0 0 14px;padding:0;list-style:none;display:grid;gap:8px}
.order-card ul li{padding-left:26px;position:relative}
.order-card ul li::before{content:"✓";position:absolute;left:0;color:var(--accent);font-weight:800}
.order-card .reassure-line{color:var(--muted);font-size:.95rem;margin-bottom:14px}
.order-card .btn-primary{width:100%}
.order-card .fineprint{text-align:center;color:var(--muted);font-size:.85rem;margin-top:10px}
.unlock-banner{display:none;background:var(--green-bg);color:var(--green);border-radius:12px;padding:14px 16px;font-weight:700;margin-top:26px}
.unlock-banner.show{display:block}
.locked-sec{margin-top:26px}
.locked-sec h3{font-size:1.25rem;margin-bottom:4px}
.locked-sec .locked-count{color:var(--muted);margin-bottom:14px}
.locked-card .lock-ic{font-size:1.2rem}
.locked-card h4{margin:8px 0 6px;font-size:1.05rem}
.locked-card p{font-size:1rem;color:var(--muted)}
.blur-strip{margin-top:14px;display:grid;gap:7px;filter:blur(5px);user-select:none;pointer-events:none}
.blur-strip i{display:block;height:12px;border-radius:6px;background:var(--panel2)}
.locked-foot{margin-top:14px;font-size:.86rem;font-weight:700;color:var(--muted)}
.serp-locked .serp-title,.serp-locked .serp-desc{filter:blur(6px);user-select:none;pointer-events:none}
.serp-lock-note{margin-top:14px;background:var(--panel2);border-radius:12px;padding:12px 14px;font-size:.9rem}
.dashboard{margin-top:20px;background:var(--panel);border:1px solid var(--line);border-radius:22px;padding:22px;box-shadow:var(--shadow)}
.dashboard h3{font-size:1.3rem;margin-bottom:4px}
.dashboard .dash-for{color:var(--muted);margin-bottom:16px;overflow-wrap:anywhere;word-break:break-all}
.dash-score{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 14px;margin-bottom:14px}
.dash-score b{font-family:Sora,sans-serif;font-size:2.2rem}
.dash-bar{height:12px;border-radius:99px;background:var(--panel2);overflow:hidden;margin:8px 0 6px}
.dash-bar i{display:block;height:100%;background:var(--accent);border-radius:99px;transition:width .4s ease}
.dash-progress-text{font-weight:700}
.dash-counts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.next-step{margin-top:18px;background:var(--accent-soft);border-radius:14px;padding:16px}
.next-step .k{font-size:.78rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--accent)}
.next-step h4{margin:8px 0 6px;font-size:1.05rem}
.next-step p{font-size:.98rem}
.next-step .dayline{margin-top:8px;font-weight:700;font-size:.92rem}
.dash-list{margin-top:18px;display:grid;gap:10px}
.dash-row{display:flex;gap:12px;align-items:flex-start;border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.dash-row.done{background:var(--panel2)}
.dash-row input[type=checkbox]{width:24px;height:24px;flex:none;margin-top:2px;accent-color:var(--accent)}
.dash-row .t{flex:1;min-width:0}
.dash-row .t b{display:block;font-size:.98rem}
.dash-row.done .t b{text-decoration:line-through;color:var(--muted)}
.dash-row .day-tag{flex:none;font-size:.8rem;font-weight:700;color:var(--accent);background:var(--accent-soft);padding:3px 10px;border-radius:999px;white-space:nowrap}
.dash-row details{margin-top:8px}
.dash-row summary{cursor:pointer;font-weight:700;color:var(--accent);min-height:44px;display:flex;align-items:center}
.dash-row ol.do-steps{margin:6px 0 0;padding-left:20px;display:grid;gap:7px}
.dash-row ol.do-steps li{font-size:.96rem;overflow-wrap:anywhere}
.dash-alldone{margin-top:18px;background:var(--green-bg);border-radius:14px;padding:16px;font-weight:600}
.plan-card{border:1px solid var(--line);border-radius:var(--radius);padding:20px;background:var(--panel);margin-bottom:12px}
.plan-card .day-h{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:baseline;justify-content:space-between}
.plan-card h4{font-size:1.05rem}
.plan-card .time{font-size:.9rem;font-weight:700;color:var(--accent);white-space:nowrap}
.plan-card .do-label{margin-top:12px;font-weight:700;font-size:.86rem}
.plan-card ol{margin:6px 0 0;padding-left:20px;display:grid;gap:6px}
.plan-card ol li{overflow-wrap:anywhere}
.plan-card .check-line{margin-top:12px;background:var(--panel2);border-radius:10px;padding:10px 12px;font-size:.94rem}
.plan-card .dash-link{display:inline-block;margin-top:12px;font-weight:700}
.linklike{background:none;border:0;color:var(--accent);font-weight:700;text-decoration:underline;padding:8px 4px;min-height:44px;cursor:pointer;font-size:1rem}
.check-another{margin-top:22px;text-align:center}
@media (max-width:620px){
  .dashboard,.order-card{padding:18px 16px}
  .dash-row{padding:12px}
  .plan-card{padding:18px 16px}
}

/* fix-card standard: plain headline, why, steps, copy box, where, time, check */
.results.show{padding-bottom:96px}
.fix-list{grid-template-columns:minmax(0,1fr);max-width:880px;margin-left:auto;margin-right:auto}
.topfixes,.locked-sec,.order-card,.dashboard,.plan,.hand-off{max-width:880px;margin-left:auto;margin-right:auto}
.fix-card .num{width:44px;height:44px;border-radius:50%;background:var(--accent-soft);display:grid;place-items:center;font-size:1.25rem;flex:none}
.fix-card h4{font-size:1.28rem;line-height:1.25}
.fix-card .check-label{font-size:.88rem;color:var(--muted);margin-top:2px}
.why-label{margin-top:14px;font-weight:700;font-size:.86rem;color:var(--ink)}
.fix-card .why-text{color:var(--ink)}
.where-list{margin:6px 0 0;padding-left:20px;display:grid;gap:6px}
.where-list li{overflow-wrap:anywhere}
.how-long{margin-top:14px;font-weight:700}
.check-box{margin-top:14px;background:var(--green-bg);border-radius:12px;padding:14px 16px}
.check-box b{display:block;margin-bottom:4px}
.verdict-card .cat-scores{margin-top:24px;border:0;border-top:1px solid var(--line);border-radius:0;padding:20px 0 0}
.dash-row input[type=checkbox]{width:44px;height:44px}
.sticky-bar{position:fixed;left:0;right:0;bottom:0;z-index:30;min-height:56px;background:color-mix(in srgb,var(--panel) 94%,transparent);backdrop-filter:blur(10px);border-top:1px solid var(--line);padding:6px 16px calc(6px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));display:none}
.sticky-bar.show{display:block}
.sticky-bar button{width:100%;max-width:880px;height:44px;min-height:44px;margin:0 auto;display:flex}
@media (max-width:620px){
  .score-bands{grid-template-columns:1fr 1fr}
  .fix-card{padding:18px 16px}
}
/* points won back, hand-off report, re-check, one-off price */
.fix-card-top{flex-wrap:wrap}
.fix-tags{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end;min-width:0}
.points{display:inline-flex;align-items:center;font-size:.82rem;font-weight:800;padding:5px 12px;border-radius:999px;line-height:1.4;background:var(--accent-soft);color:var(--accent)}
.points.none{background:var(--panel2);color:var(--muted);border:1px solid var(--line)}
.effort{display:inline-flex;align-items:center;font-size:.82rem;font-weight:800;padding:5px 12px;border-radius:999px;line-height:1.4;background:var(--panel2);color:var(--muted);border:1px solid var(--line);white-space:nowrap}
.quick-win{display:inline-flex;align-items:center;font-size:.82rem;font-weight:800;padding:5px 12px;border-radius:999px;line-height:1.4;background:var(--green-bg);color:var(--green);white-space:nowrap}
.dash-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.dash-tags .impact,.dash-tags .effort,.dash-tags .quick-win{font-size:.78rem;padding:4px 10px}
.free-points{color:var(--ink);font-weight:600;margin:-4px 0 14px}
.hand-off{margin-top:26px;background:var(--panel);border:2px solid var(--accent);border-radius:var(--radius);padding:22px;box-shadow:var(--shadow)}
.hand-off h3{font-size:1.3rem;margin-bottom:6px}
.hand-off>p{color:var(--muted)}
.hand-off .report-actions{margin-top:16px}
.recheck-prompt{margin-top:18px;background:var(--panel2);border-radius:14px;padding:16px;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between}
.recheck-prompt p{flex:1 1 260px;min-width:0}
.recheck-prompt .btn{flex:none}
.dash-points{display:block;color:var(--accent);font-weight:700;font-size:.9rem;margin-top:2px}
.plan-card .day-h h4{min-width:0;overflow-wrap:anywhere}
.plan-card .time{white-space:normal;min-width:0;overflow-wrap:anywhere}
.order-price-line{font-weight:700;font-size:1.02rem;margin-bottom:10px}
.order-once{background:var(--accent-soft);border-radius:12px;padding:12px 14px;font-weight:600;margin-bottom:14px}
@media (max-width:620px){
  .hand-off{padding:18px 16px}
  .recheck-prompt .btn{width:100%}
  .fix-tags{justify-content:flex-start}
}

/* ============================================================
   Human & vibrant — a helpful neighbour's notebook.
   Warm paper, coral / marigold / teal, sticker-soft cards,
   handwritten labels. Visual layer only; copy untouched.
   ============================================================ */
:root{
  --bg:#fff3df; --panel:#fffdf7; --panel2:#ffe9c9; --ink:#37251a; --muted:#6d5543;
  --line:#ecd2ae; --accent:#bc4820; --accent-ink:#ffffff; --accent-soft:#ffe1d2;
  --amber:#865600; --amber-bg:#ffe9ae; --red:#b02a1e; --red-bg:#fde0d4;
  --green:#0a6a57; --green-bg:#d3efe0; --blue:#1a56c4;
  --coral:#e4572e; --sun:#f4b942; --sun-deep:#d98a06; --teal:#0e7c6b; --plum:#7a3355;
  --shadow:0 3px 0 rgba(55,37,26,.07),0 16px 34px rgba(140,84,30,.14);
  --radius:24px;
}
@media (prefers-color-scheme:dark){
  /* The warm light look is the design, in both system modes. */
  :root{
    --bg:#fff3df; --panel:#fffdf7; --panel2:#ffe9c9; --ink:#37251a; --muted:#6d5543;
    --line:#ecd2ae; --accent:#bc4820; --accent-ink:#ffffff; --accent-soft:#ffe1d2;
    --amber:#865600; --amber-bg:#ffe9ae; --red:#b02a1e; --red-bg:#fde0d4;
    --green:#0a6a57; --green-bg:#d3efe0; --blue:#1a56c4;
    --shadow:0 3px 0 rgba(55,37,26,.07),0 16px 34px rgba(140,84,30,.14);
  }
}
html{overflow-x:clip}
body{
  font-family:"Figtree",system-ui,sans-serif;font-size:17px;line-height:1.6;
  background-color:var(--bg);
  background-image:radial-gradient(circle,rgba(188,72,32,.08) 1.6px,transparent 1.8px);
  background-size:27px 27px;
  overflow-x:clip;
}
h1,h2,h3,h4,.score-big,.score-of,.gauge-center b,.fix-card .num,.pain .score,.stat b,
.three .big,.dash-score b,.cat-grade,.faq summary,.gauge-center .grade{
  font-family:"Bricolage Grotesque","Figtree",system-ui,sans-serif;
}
a{color:var(--green)}
::selection{background:var(--sun);color:var(--ink)}
.wrap{max-width:1120px;padding:0 22px}
section{padding:64px 0}
.sec-head{margin-bottom:32px}
.sec-head h2{font-size:clamp(2rem,4.4vw,2.9rem);letter-spacing:-.015em;font-weight:800}
.sec-head p{font-size:1.08rem}
/* handwritten labels, straight from the existing copy */
.card .label,.panel .label,.example-tag,.step .kicker,.copy-box .k,.suggest-item .k,.next-step .k{
  font-family:"Caveat",cursive;font-size:1.35rem;font-weight:700;letter-spacing:.01em;
  text-transform:none;color:var(--accent);
}
.example-tag{font-size:1.5rem;transform:rotate(-1deg)}
.step .kicker{color:var(--teal)}
.timeline b,.plan .day,.cat-row .pct,.fix-card ol.do-steps li::marker,.plan li::marker,.cannot span{
  font-family:"Figtree",system-ui,sans-serif;font-weight:800;
}

/* buttons — chunky, pressable, friendly */
.btn{border-radius:999px;padding:13px 26px;font-weight:800;letter-spacing:.01em;
  transition:transform .12s ease,box-shadow .12s ease}
.btn-primary{background:var(--accent);box-shadow:0 4px 0 #8c3312}
.btn-primary:hover{transform:translateY(-1px);box-shadow:0 5px 0 #8c3312}
.btn-primary:active{transform:translateY(3px);box-shadow:0 1px 0 #8c3312}
.btn-ghost{background:var(--panel);border:2px solid var(--ink);box-shadow:0 4px 0 rgba(55,37,26,.85)}
.btn-ghost:hover{transform:translateY(-1px)}
.btn-ghost:active{transform:translateY(3px);box-shadow:0 1px 0 rgba(55,37,26,.85)}
:focus-visible{outline:3px solid var(--teal);outline-offset:3px;border-radius:6px}

/* nav */
.nav{background:rgba(255,243,223,.92);border-bottom:2px dashed var(--line)}
.nav a.link{border-radius:999px;font-weight:700}
.nav a.link:hover{background:var(--panel2)}

/* hero */
.hero{position:relative;padding:56px 0 44px}
.hero::before,.hero::after{content:"";position:absolute;border-radius:50%;pointer-events:none;z-index:-1}
.hero::before{width:150px;height:150px;background:var(--sun);opacity:.55;top:6px;left:-22px}
.hero::after{width:104px;height:104px;border:16px solid var(--teal);opacity:.28;top:118px;right:-22px}
.proof{background:var(--amber-bg);border:2px dashed var(--sun-deep);color:var(--ink);
  padding:8px 18px;font-size:14px;font-weight:700;transform:rotate(-1.2deg)}
.proof .dot{background:var(--coral)}
h1{font-size:clamp(2.7rem,6.4vw,4.4rem);font-weight:800;line-height:1.04;letter-spacing:-.02em;
  max-width:17ch;margin-top:26px}
.lede{font-size:1.22rem;margin-top:18px;color:var(--muted)}
.quick{max-width:660px;margin-top:32px;border:2px solid var(--ink);border-radius:30px;
  padding:24px;box-shadow:10px 10px 0 var(--sun)}
.quick label{font-size:1.05rem}
.quick input{background:#fff;border:2px solid var(--line);border-radius:16px;height:58px;padding:0 18px}
.quick input:focus{border-color:var(--teal);outline:none;box-shadow:0 0 0 4px var(--green-bg)}
.quick .btn-primary{height:58px;min-height:58px;font-size:1.12rem}
.reassure{font-size:1.02rem;margin-top:20px}
.hero-alt button{color:var(--accent)}
.progress,.fallback textarea{background:var(--panel2);border-radius:16px}
.progress .bar i{background:var(--coral)}
.form-error{border-radius:16px}

/* example cards — two different paper tints */
.example{margin-top:52px}
.example-grid{gap:20px}
.card{border:2px solid var(--line);border-radius:26px;padding:24px}
.example-grid .card:first-child{background:#fff8ea;box-shadow:8px 8px 0 rgba(244,185,66,.65)}
.example-grid .card:last-child{background:#f2fbf5;box-shadow:8px 8px 0 rgba(14,124,107,.35)}
.serp-favicon{background:var(--sun);color:var(--ink)}
.serp-note,.serp-lock-note{background:var(--panel2);border-radius:16px}
.row{border-top:2px dashed var(--line)}
.pill{font-size:.8rem;padding:5px 13px}
.pill.locked{border:2px dashed var(--line);background:transparent}

/* verdict + friendly score ring */
.verdict-card{border:2px solid var(--ink);border-radius:32px;padding:32px;box-shadow:10px 10px 0 rgba(14,124,107,.4)}
.verdict-top h2{font-size:1.7rem;font-weight:800}
.audit-live-badge{background:var(--green-bg);color:var(--green);font-size:.88rem;padding:6px 14px}
.audit-live-badge .dot{background:var(--teal)}
.score-line{align-items:center;gap:14px 30px}
.score-ring{position:relative;width:172px;height:172px;flex:none}
.score-ring svg{width:100%;height:100%;transform:rotate(-90deg)}
.score-ring circle{fill:none;stroke-width:15;stroke-linecap:round}
.ring-track{stroke:var(--panel2)}
.ring-arc{stroke:var(--sun-deep);transition:stroke-dashoffset .8s ease}
.score-ring-center{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
.score-big{font-size:3.6rem;font-weight:800;line-height:1;letter-spacing:-.02em}
.score-of{font-family:"Figtree",system-ui,sans-serif;font-size:.92rem;font-weight:700;
  color:var(--muted);padding:2px 0 0}
.score-side{flex:1 1 260px;min-width:0}
.grade-pill{font-size:1.05rem;padding:7px 18px;margin:0 0 12px;transform:rotate(-1.5deg);
  border:2px dashed currentColor}
.verdict-sentence{font-size:1.28rem;font-weight:600;margin-top:0;line-height:1.45}
.score-bands{gap:12px;margin-top:26px}
.band{border:2px solid var(--line);border-radius:18px;padding:14px 16px;background:var(--panel)}
.band.active{background:var(--amber-bg);border-color:var(--sun-deep);box-shadow:4px 4px 0 rgba(244,185,66,.7)}
.score-how{background:#fff6e6;border:2px dashed var(--sun-deep);border-radius:22px;padding:20px 22px}
.score-how li{border-top:2px dashed var(--line)}
.topic-chip{background:var(--accent-soft);color:var(--accent);font-size:.92rem;padding:7px 15px;transform:rotate(-.6deg)}
.cat-scores{border-radius:22px}
.verdict-card .cat-scores{border-top:2px dashed var(--line)}
.cat-row{border-top:2px dashed var(--line)}
.cat-row .bar{height:11px;background:var(--panel2)}
.cat-grade{background:var(--panel2);width:40px;height:40px;font-size:1.05rem}

/* fixes */
.topfixes h3,.locked-sec h3{font-size:1.55rem;font-weight:800}
.fix-list{gap:18px}
.fix-card{border:2px solid var(--line);border-radius:28px;padding:26px;background:var(--panel)}
.fix-card:nth-child(1){box-shadow:8px 8px 0 rgba(228,87,46,.35)}
.fix-card:nth-child(2){box-shadow:8px 8px 0 rgba(14,124,107,.32)}
.fix-card .num{width:50px;height:50px;font-size:1.45rem;font-weight:800;background:var(--coral);color:#fff}
.fix-card:nth-child(2) .num{background:var(--teal)}
.fix-card h4{font-size:1.38rem;font-weight:800}
.impact,.points,.effort,.quick-win{padding:6px 13px;font-size:.84rem}
.impact.medium,.effort,.points.none{border:2px dashed var(--line);background:transparent}
.copy-box{background:#fff6e6;border:2px dashed var(--sun-deep);border-radius:18px;padding:16px}
.check-box{background:var(--green-bg);border-radius:18px;padding:16px 18px}
.locked-card{border-style:dashed;background:#fff8ea}
.locked-card .lock-ic{display:inline-grid;place-items:center;width:50px;height:50px;border-radius:50%;
  background:var(--panel2);font-size:1.3rem}
.blur-strip i{background:var(--line)}

/* hand-off, order, dashboard, plan */
.hand-off{border:2px solid var(--teal);border-radius:28px;padding:26px;background:#f2fbf5;
  box-shadow:8px 8px 0 rgba(14,124,107,.35)}
.hand-off h3{font-size:1.5rem;font-weight:800}
.recheck-prompt{background:var(--panel);border:2px dashed var(--line);border-radius:20px;padding:18px}
.order-card{border:2px solid var(--ink);border-radius:30px;padding:28px;background:#fff8ea;
  box-shadow:10px 10px 0 var(--sun)}
.order-card h3{font-size:1.6rem;font-weight:800}
.order-once{background:var(--amber-bg);border:2px dashed var(--sun-deep);border-radius:16px}
.order-card ul li::before{color:var(--teal)}
.unlock-banner{border-radius:18px}
.dashboard{border:2px solid var(--teal);border-radius:30px;padding:26px;background:#f2fbf5;
  box-shadow:8px 8px 0 rgba(14,124,107,.3)}
.dashboard h3{font-size:1.5rem;font-weight:800}
.dash-bar{height:15px;background:var(--panel2)}
.dash-bar i{background:var(--teal)}
.next-step{background:var(--amber-bg);border-radius:20px;padding:18px}
.next-step .k{color:var(--amber)}
.dash-row{border:2px solid var(--line);border-radius:20px;background:var(--panel)}
.dash-row.done{background:var(--panel2)}
.dash-row input[type=checkbox]{accent-color:var(--teal)}
.dash-row .day-tag{background:var(--sun);color:var(--ink)}
.plan{border:2px solid var(--line);border-radius:28px;padding:26px;background:var(--panel)}
.plan h3{font-size:1.5rem;font-weight:800}
.plan-card{border:2px solid var(--line);border-radius:22px;padding:22px;background:#fffdf7}
.plan-card:nth-child(odd){background:#fff8ea}
.plan-card .time{background:var(--green-bg);color:var(--green);padding:4px 12px;border-radius:999px}
.plan-card .check-line{background:var(--panel2);border-radius:14px}
.honesty{background:#fff6e6;border:2px dashed var(--sun-deep);border-radius:26px;padding:24px}
.honesty-scope{border-top:2px dashed var(--line)}
.group,.suggest{border:2px solid var(--line);border-radius:26px;padding:24px}
.check{border-top:2px dashed var(--line)}
.badge{width:29px;height:29px}
.suggest-item{background:#fff6e6;border-radius:18px;padding:16px 18px}
.cannot{background:var(--panel2);border-radius:18px;padding:16px 18px}
.linklike{color:var(--accent)}
.sticky-bar{background:rgba(255,253,247,.95);border-top:2px dashed var(--line)}

/* how it works */
.steps{gap:24px}
.step{border:2px solid var(--line);border-radius:30px;padding:32px;background:var(--panel)}
.step:nth-child(1){box-shadow:8px 8px 0 rgba(244,185,66,.6)}
.step:nth-child(2){box-shadow:8px 8px 0 rgba(14,124,107,.32)}
.step:nth-child(3){box-shadow:8px 8px 0 rgba(228,87,46,.32)}
.step:nth-child(4){box-shadow:8px 8px 0 rgba(122,51,85,.3)}
.step h3{font-weight:800}
.panel{border-radius:22px;padding:22px}
.step:nth-child(1) .panel{background:#fff3d6}
.step:nth-child(2) .panel{background:#e2f4ea}
.step:nth-child(3) .panel{background:#ffe6d9}
.step:nth-child(4) .panel{background:#f9e4ee}
.bubble{border:2px solid var(--line);border-radius:18px 18px 18px 6px;background:#fffdf7}
.bubble.me{background:var(--green-bg);border-color:transparent;border-radius:18px 18px 6px 18px}
.bubble b{color:var(--green)}

/* research */
.pain-grid{gap:16px}
.pain{border:2px solid var(--line);border-radius:26px;padding:24px}
.pain:nth-child(1){background:#ffe6d9;transform:rotate(-.7deg)}
.pain:nth-child(2){background:#fff3d6;transform:rotate(.6deg)}
.pain:nth-child(3){background:#e2f4ea;transform:rotate(-.5deg)}
.pain:nth-child(4){background:#f9e4ee;transform:rotate(.7deg)}
.pain .score{color:var(--accent);font-weight:800}
.pain:nth-child(2) .score{color:var(--sun-deep)}
.pain:nth-child(3) .score{color:var(--teal)}
.pain:nth-child(4) .score{color:var(--plum)}
.pain .bar{height:9px;background:rgba(255,255,255,.75)}
.pain:nth-child(1) .bar i{background:var(--coral)}
.pain:nth-child(2) .bar i{background:var(--sun-deep)}
.pain:nth-child(3) .bar i{background:var(--teal)}
.pain:nth-child(4) .bar i{background:var(--plum)}
.stat-grid{gap:16px;margin-top:18px}
.stat{border-radius:26px;padding:26px;color:#fff}
.stat:nth-child(1){background:var(--accent)}
.stat:nth-child(2){background:var(--teal)}
.stat:nth-child(3){background:var(--plum)}
.stat b{font-weight:800}
.sources a{color:var(--green)}

/* three numbers — deep green chalkboard, sun-yellow figures */
.three{background:#173f34;color:#fff3df;border-radius:34px;padding:42px 36px;
  box-shadow:10px 10px 0 rgba(244,185,66,.75)}
.three h2{font-weight:800}
.three .big{color:#ffc94d;font-weight:800}
.three p{opacity:.92}

/* faq + close */
.faq{gap:14px}
.faq details{border:2px solid var(--line);border-radius:22px;padding:4px 24px;background:var(--panel)}
.faq details:nth-child(odd){background:#fff8ea}
.faq summary{font-size:1.08rem;font-weight:700}
.cta-final{padding:34px 0 18px}
.cta-final h2{font-weight:800}
footer{border-top:2px dashed var(--line)}

@media (max-width:900px){
  .hero::before{left:-22px}
  .hero::after{right:-22px}
}
@media (max-width:620px){
  .wrap{padding:0 16px}
  section{padding:44px 0}
  .hero{padding:30px 0 34px;overflow:visible}
  .hero::before{width:96px;height:96px;top:-14px;left:-16px}
  .hero::after{width:64px;height:64px;border-width:11px;top:96px;right:-16px}
  h1{font-size:2.45rem;line-height:1.08;margin-top:20px;width:auto;margin-left:auto;
    transform:none;letter-spacing:-.02em;max-width:16ch;text-wrap:balance}
  .lede{font-size:1.1rem}
  .proof{white-space:normal;text-align:center}
  .quick{padding:18px;border-radius:26px;box-shadow:7px 7px 0 var(--sun)}
  .example{margin-top:40px}
  .example-grid .card:first-child{box-shadow:6px 6px 0 rgba(244,185,66,.65)}
  .example-grid .card:last-child{box-shadow:6px 6px 0 rgba(14,124,107,.35)}
  .card,.group,.suggest,.plan,.cat-scores,.honesty{padding:20px 18px}
  .verdict-card{padding:24px 20px;border-radius:28px;box-shadow:7px 7px 0 rgba(14,124,107,.4)}
  .score-line{gap:10px 20px}
  .score-ring{width:138px;height:138px}
  .score-big{font-size:2.9rem}
  .verdict-sentence{font-size:1.16rem}
  .score-bands{grid-template-columns:1fr 1fr;gap:10px}
  .band{padding:12px;font-size:.94rem}
  .fix-card{padding:22px 18px}
  .hand-off,.order-card,.dashboard{padding:22px 18px}
  .order-card{box-shadow:7px 7px 0 var(--sun)}
  .step{padding:24px 20px;border-radius:26px}
  .pain{padding:18px}
  .pain .score{font-size:2rem}
  .three{padding:30px 22px;border-radius:28px;box-shadow:7px 7px 0 rgba(244,185,66,.75)}
  .nav .btn{box-shadow:0 3px 0 #8c3312}
}

/* What happens next — plain-English timeline strip */
.what-next{max-width:880px;margin:26px auto 0;background:#fff8ea;border:2px dashed var(--sun-deep);
  border-radius:28px;padding:26px;box-shadow:8px 8px 0 rgba(244,185,66,.55)}
.what-next h3{font-size:1.55rem;font-weight:800;margin-bottom:20px}
.what-next ol{list-style:none;margin:0;padding:0;display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;position:relative}
.what-next ol::before{content:"";position:absolute;left:9px;right:9px;top:8px;
  border-top:3px dashed rgba(228,87,46,.45)}
.what-next li{position:relative;padding-top:34px;font-size:1.02rem;line-height:1.5;overflow-wrap:anywhere}
.what-next li::before{content:"";position:absolute;left:0;top:0;width:18px;height:18px;
  border-radius:50%;background:var(--coral);border:3px solid #fff8ea;
  box-shadow:0 0 0 2px var(--coral)}
.what-next .what-next-close{margin-top:20px;font-size:1rem;color:var(--muted);font-style:italic}
.not-measured{margin-top:14px;background:#fff8ea;border:2px dashed var(--sun-deep);
  border-radius:18px;padding:14px 16px}
.not-measured b{display:block;font-size:.96rem}
.not-measured p{font-size:1rem;color:var(--muted);margin-top:3px;overflow-wrap:anywhere}
@media (max-width:620px){
  .what-next{padding:22px 18px;border-radius:26px;box-shadow:6px 6px 0 rgba(244,185,66,.55)}
  .what-next ol{grid-template-columns:minmax(0,1fr);gap:18px}
  .what-next ol::before{left:8px;right:auto;top:9px;bottom:9px;border-top:0;
    border-left:3px dashed rgba(228,87,46,.45)}
  .what-next li{padding:0 0 0 38px}
  .what-next li::before{top:3px}
}

/* Reviews — honest empty state + leave-a-review form */
.reviews-kicker{font-family:"Caveat",cursive;font-size:1.5rem;font-weight:700;
  color:var(--accent);transform:rotate(-1deg);margin-bottom:2px}
.reviews-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);
  gap:22px;align-items:start}
.reviews-empty{background:#fff8ea;border:2px dashed var(--sun-deep);border-radius:28px;
  padding:30px 26px;text-align:center;box-shadow:8px 8px 0 rgba(244,185,66,.5)}
.reviews-empty .empty-stars{font-size:2rem;letter-spacing:.18em;color:var(--line);
  line-height:1;margin-bottom:14px}
.reviews-empty h3{font-size:1.5rem;font-weight:800;margin-bottom:8px}
.reviews-empty p{color:var(--muted);max-width:30ch;margin:0 auto}
.reviews-empty p + p{margin-top:10px}
.review-form{background:var(--panel);border:2px solid var(--ink);border-radius:30px;
  padding:28px;box-shadow:10px 10px 0 var(--sun)}
.review-form h3{font-size:1.5rem;font-weight:800;margin-bottom:4px}
.review-form .form-intro{color:var(--muted);margin-bottom:20px}
.review-field{margin-bottom:18px}
.review-field label,.review-field legend{display:block;font-weight:700;
  font-size:1rem;margin-bottom:8px;padding:0}
.review-field input[type="text"],.review-field input[type="url"],
.review-field textarea{width:100%;background:#fff;border:2px solid var(--line);
  border-radius:16px;padding:13px 16px;font-size:16px}
.review-field textarea{min-height:110px;resize:vertical}
.review-field input:focus,.review-field textarea:focus{border-color:var(--teal);
  outline:none;box-shadow:0 0 0 4px var(--green-bg)}
fieldset.review-field{border:0;margin:0 0 18px;padding:0;min-width:0}
.stars{display:flex;flex-wrap:wrap;gap:6px}
.stars label{position:relative;display:grid;place-items:center;width:52px;height:52px;
  margin:0;border:2px dashed var(--line);border-radius:16px;background:#fff8ea;
  font-size:1.55rem;line-height:1;color:var(--line);cursor:pointer;
  transition:transform .12s ease,color .12s ease,background .12s ease}
.stars label:hover{transform:translateY(-2px) rotate(-2deg)}
.stars label.on{color:var(--sun-deep);background:var(--amber-bg);
  border:2px solid var(--sun-deep)}
.stars input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}
.stars label:has(input:focus-visible){outline:3px solid var(--teal);outline-offset:3px}
.stars-word{font-family:"Caveat",cursive;font-size:1.4rem;font-weight:700;
  color:var(--accent);margin-top:8px;min-height:1.4em}
.review-form .btn-primary{width:100%;height:56px;min-height:56px;font-size:1.08rem}
.review-out{display:none;margin-top:22px;background:#f2fbf5;border:2px solid var(--teal);
  border-radius:22px;padding:20px}
.review-out.show{display:block}
.review-out h4{font-size:1.2rem;font-weight:800;margin-bottom:10px}
.review-out pre{margin:0 0 16px;background:#fff;border:2px dashed var(--line);
  border-radius:16px;padding:16px;font-family:"Figtree",system-ui,sans-serif;
  font-size:1rem;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}
.review-out .btn{width:100%;height:52px;min-height:52px}
.review-out .send-line{margin-top:14px;color:var(--muted);font-size:.98rem}
.review-out .send-line b{color:var(--ink)}
.copy-note{display:block;text-align:center;font-weight:700;color:var(--green);
  min-height:1.4em;margin-top:8px}
@media (max-width:900px){
  .reviews-grid{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:620px){
  .nav a.link[href="#reviews"]{display:none}
  .reviews-empty{padding:26px 20px;box-shadow:6px 6px 0 rgba(244,185,66,.5)}
  .review-form{padding:22px 18px;border-radius:26px;box-shadow:7px 7px 0 var(--sun)}
  .stars label{width:48px;height:48px}
  .review-out{padding:18px 16px}
}

/* ============================================================
   Compact layout — one short scroll, everything else one tap away.
   Hiding, tightening and pointing back; nothing removed.
   ============================================================ */
section{padding:44px 0}
.sec-head{margin-bottom:22px}
.sec-head h2{font-size:clamp(1.8rem,3.8vw,2.5rem)}
.hero{padding:40px 0 28px}
.results.show{padding-bottom:40px}
.fix-card{scroll-margin-top:92px}
.jargon-note{font-size:.9rem;color:var(--muted);font-style:italic;margin:2px 0 6px;overflow-wrap:anywhere}
.fix-link{font-weight:800;color:var(--accent);display:inline-flex;align-items:center;min-height:44px;padding:4px 2px}

/* hero teaser: a bakery's result, clearly labelled as an example */
.example-teaser{max-width:660px;margin:30px auto 0;display:flex;align-items:center;gap:18px;
  text-align:left;background:var(--panel);border:2px dashed var(--sun-deep);border-radius:26px;
  padding:18px 22px;box-shadow:7px 7px 0 rgba(244,185,66,.55)}
.teaser-score{flex:none;width:84px;height:84px;border-radius:50%;background:var(--amber-bg);
  border:2px dashed var(--sun-deep);display:grid;place-content:center;text-align:center;line-height:1}
.teaser-score b{font-family:"Bricolage Grotesque","Figtree",system-ui,sans-serif;font-size:2rem;font-weight:800}
.teaser-score span{font-size:.8rem;font-weight:700;color:var(--muted)}
.teaser-text{flex:1;min-width:0}
.teaser-text .example-tag{margin:0 0 4px;text-align:left;font-size:1.45rem}
.teaser-text p:last-child{color:var(--muted);font-size:.98rem}
.example-teaser .btn{flex:none}

/* score card, tightened */
.verdict-card{padding:26px 28px}
.score-ring{width:150px;height:150px}
.honesty-text{margin-top:10px;color:var(--muted);max-width:42rem}
.score-side .counts{margin-top:14px}
.score-side .topic-chip{display:inline-block;margin-top:12px}
.verdict-card .cat-scores{margin-top:18px;padding-top:16px}
.cat-row{padding:10px 0}
details.score-how{margin-top:18px}
details.score-how summary{cursor:pointer;font-weight:800;min-height:44px;display:flex;
  align-items:center;justify-content:space-between;gap:14px;list-style:none}
details.score-how summary::-webkit-details-marker{display:none}
details.score-how summary::after{content:"▾";flex:none;color:var(--accent);font-size:1.2rem;transition:transform .15s ease}
details.score-how[open] summary::after{transform:rotate(180deg)}
.score-how-body{margin-top:10px}
.score-how-body h4{margin:18px 0 8px;font-size:1.02rem}
.score-how-body .score-bands{margin-top:0;grid-template-columns:1fr 1fr}
.score-how-body .timeline{margin-top:4px}
.score-honesty-line{margin-top:12px;background:#fff6e6;border:2px dashed var(--sun-deep);
  border-radius:22px;padding:16px 20px;color:var(--muted);font-size:.98rem;line-height:1.55}

/* two strips stay open */
.what-next{margin-top:20px;padding:22px 26px}
.what-next h3{font-size:1.35rem;margin-bottom:14px}
.what-next li{font-size:1rem}

/* five strips folded into Good to know — headings stay visible */
.good-to-know{max-width:880px;margin:20px auto 0;background:var(--panel);
  border:2px solid var(--line);border-radius:28px;padding:6px 26px 14px;
  box-shadow:8px 8px 0 rgba(122,51,85,.22)}
.good-to-know>h3{font-size:1.4rem;font-weight:800;padding-top:16px}
.gtk-sub{color:var(--muted);margin:4px 0 6px}
.gtk-row{border-top:2px dashed var(--line)}
.gtk-row summary{cursor:pointer;list-style:none;display:flex;align-items:center;
  justify-content:space-between;gap:14px;min-height:52px;padding:12px 0;
  font-family:"Bricolage Grotesque","Figtree",system-ui,sans-serif;
  font-size:1.08rem;font-weight:700;line-height:1.3}
.gtk-row summary::-webkit-details-marker{display:none}
.gtk-row summary::after{content:"▾";flex:none;color:var(--accent);font-size:1.2rem;transition:transform .15s ease}
.gtk-row[open] summary::after{transform:rotate(180deg)}
.gtk-row ol{margin:0 0 16px;padding-left:22px;display:grid;gap:8px}
.gtk-row li{overflow-wrap:anywhere}
.gtk-row li::marker{font-weight:800;color:var(--accent)}

/* fixes + hand-off, tightened */
.topfixes{margin-top:28px}
.fix-card{padding:22px 24px}
.hand-off{margin-top:20px;padding:22px 24px}

/* locked fixes as one-line teasers above the $49 card */
.locked-sec{margin-top:26px}
.locked-sec h3{font-size:1.35rem}
.locked-teasers{display:grid;gap:8px}
.locked-teaser{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;
  background:#fff8ea;border:2px dashed var(--line);border-radius:18px;padding:11px 16px}
.teaser-num{flex:none;width:36px;height:36px;border-radius:50%;background:var(--panel2);
  display:grid;place-items:center;font-family:"Bricolage Grotesque","Figtree",system-ui,sans-serif;
  font-weight:800;font-size:1.05rem}
.teaser-title{flex:1 1 220px;min-width:0;font-weight:700;overflow-wrap:anywhere}
.order-card{margin-top:16px;padding:24px 26px}
.you-get{font-weight:800;margin-bottom:8px}

/* 7-day plan + dashboard: tick rows pointing back at the fix cards */
.plan{margin-top:26px;padding:22px 24px}
.plan-row{display:flex;gap:12px;align-items:flex-start;padding:13px 0;border-top:2px dashed var(--line)}
.plan-row:first-child{border-top:0;padding-top:2px}
.plan-row input[type=checkbox]{width:28px;height:28px;flex:none;margin-top:3px;accent-color:var(--teal)}
.plan-main{flex:1;min-width:0}
.plan-main h4{font-size:1.02rem;line-height:1.35;overflow-wrap:anywhere}
.plan-main .day-tag{display:inline-block;background:var(--sun);color:var(--ink);
  font-size:.8rem;font-weight:800;padding:3px 10px;border-radius:999px;margin-right:6px;vertical-align:2px}
.plan-row.done h4{text-decoration:line-through;color:var(--muted)}
.plan-sub{display:flex;flex-wrap:wrap;align-items:center;gap:2px 16px;margin-top:2px}
.plan-meta{color:var(--muted);font-size:.92rem;font-weight:600}
.plan-steps{flex:1 1 100%}
.plan-steps summary{cursor:pointer;font-weight:800;color:var(--accent);min-height:44px;
  display:flex;align-items:center}
.plan-steps ol{margin:2px 0 0;padding-left:22px;display:grid;gap:6px}
.plan-paywall-note{margin:16px 2px 0}
.dashboard{padding:22px 24px}
.dash-row{padding:12px 14px}
.dash-row input[type=checkbox]{width:32px;height:32px}
.results .example-grid{max-width:880px;margin-left:auto;margin-right:auto}

/* one-tap folds: detailed checks, common questions, leave a review */
.fold-block{margin-top:26px;background:var(--panel);border:2px solid var(--line);
  border-radius:26px;padding:4px 24px 18px}
.fold-block>summary{cursor:pointer;list-style:none;display:flex;align-items:center;
  flex-wrap:wrap;gap:6px 14px;min-height:56px;padding:14px 0;
  font-family:"Bricolage Grotesque","Figtree",system-ui,sans-serif;
  font-size:1.4rem;font-weight:800;line-height:1.25}
.fold-block>summary::-webkit-details-marker{display:none}
.fold-block>summary::after{content:"▾";margin-left:auto;flex:none;color:var(--accent);
  font-size:1.25rem;transition:transform .15s ease}
.fold-block[open]>summary::after{transform:rotate(180deg)}
.fold-count{font-family:"Figtree",system-ui,sans-serif;font-size:.92rem;font-weight:700;color:var(--muted)}
.fold-body{padding-bottom:6px}
.fold-body .groups{margin-top:6px}
.fold-body .group{padding:18px 20px}
.fold-body .suggest{margin-top:18px;padding:18px 20px}
.faq-fold{max-width:820px;margin-top:0}
.faq-fold .faq{max-width:none}
.faq details{padding:2px 18px}
.faq summary{padding:13px 0}

/* how it works + research, tightened */
.steps{grid-template-columns:1fr 1fr;gap:18px}
.step{grid-template-columns:minmax(0,1fr);gap:14px;padding:22px;align-content:start}
.step h3{font-size:1.35rem}
.step .panel{padding:16px 18px}
.pain{padding:18px}
.pain .score{font-size:2rem}
.stat{padding:18px 20px}
.stat b{font-size:1.7rem}
.three{padding:30px 32px}
.three h2{margin-bottom:18px}

/* reviews: one honest line, form behind a tap */
.reviews-h{font-size:clamp(2rem,4.4vw,2.7rem);font-weight:800;margin-bottom:16px}
.reviews-bar{display:flex;gap:16px;align-items:flex-start;max-width:880px;
  background:#fff8ea;border:2px dashed var(--sun-deep);border-radius:24px;
  padding:18px 22px;box-shadow:7px 7px 0 rgba(244,185,66,.5)}
.reviews-bar .empty-stars{flex:none;font-size:1.55rem;letter-spacing:.1em;color:var(--line);line-height:1.3}
.reviews-bar p{color:var(--muted);min-width:0}
.reviews-bar b{color:var(--ink)}
.review-fold{max-width:880px;margin-top:16px}
.review-fold .review-form{box-shadow:7px 7px 0 var(--sun);margin-top:8px}
.cta-final{padding:26px 0 12px}

@media (max-width:900px){
  .steps{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:620px){
  section{padding:36px 0}
  .hero{padding:28px 0 24px}
  .example-teaser{flex-wrap:wrap;padding:16px 18px;gap:14px}
  .teaser-score{width:72px;height:72px}
  .teaser-score b{font-size:1.7rem}
  .example-teaser .btn{width:100%}
  .verdict-card{padding:22px 18px}
  .score-ring{width:128px;height:128px}
  .score-how-body .score-bands{grid-template-columns:minmax(0,1fr)}
  .what-next{padding:20px 18px}
  .good-to-know{padding:4px 18px 10px}
  .fix-card,.hand-off,.order-card,.plan,.dashboard{padding:20px 18px}
  .fold-block{padding:2px 18px 14px}
  .fold-block>summary{font-size:1.25rem}
  .reviews-bar{flex-direction:column;gap:8px;padding:16px 18px}
  .three{padding:24px 20px}
}

.score-how-body .timeline li{grid-template-columns:minmax(0,118px) minmax(0,1fr)}
.score-how-body .timeline b{overflow-wrap:anywhere}
@media (max-width:620px){
  .score-how-body .timeline li{grid-template-columns:minmax(0,1fr);gap:1px}
}

/* Learn SEO — free lessons */
.learn{padding:44px 0 10px}
.learn-kicker{font-family:"Caveat",cursive;font-size:1.5rem;font-weight:700;color:var(--accent);transform:rotate(-1deg);margin:0 0 2px}
.learn-list{display:grid;gap:16px;max-width:880px;margin:0 auto}
.learn-group{font-family:"Bricolage Grotesque","Figtree",system-ui,sans-serif;font-size:1.35rem;font-weight:800;line-height:1.25;margin:18px 4px 0;overflow-wrap:anywhere}
.learn-card{background:var(--panel);border:2px solid var(--line);border-radius:26px;box-shadow:7px 7px 0 rgba(244,185,66,.5);min-width:0;overflow:hidden}
.learn-card:nth-child(3n+2){box-shadow:7px 7px 0 rgba(14,124,107,.35)}
.learn-card:nth-child(3n){box-shadow:7px 7px 0 rgba(122,51,85,.28)}
.learn-card>summary{cursor:pointer;list-style:none;display:flex;align-items:flex-start;gap:16px;padding:20px 22px;min-height:44px}
.learn-card>summary::-webkit-details-marker{display:none}
.learn-num{flex:none;width:50px;height:50px;border-radius:50%;background:var(--coral);color:#fff;display:grid;place-items:center;font-family:"Bricolage Grotesque","Figtree",system-ui,sans-serif;font-size:1.45rem;font-weight:800;line-height:1}
.learn-card[data-level="beginner"] .learn-num{background:var(--teal)}
.learn-card[data-level="intermediate"] .learn-num{background:var(--sun-deep)}
.learn-card[data-level="professional"] .learn-num{background:var(--plum)}
.learn-card[data-level="local"] .learn-num{background:var(--blue)}
.learn-sum{flex:1;min-width:0;display:grid;gap:3px}
.learn-tag{justify-self:start;font-size:.8rem;font-weight:800;letter-spacing:.05em;text-transform:uppercase;background:var(--amber-bg);color:var(--amber);padding:3px 11px;border-radius:999px;transform:rotate(-.6deg)}
.learn-card[data-level="beginner"] .learn-tag{background:var(--green-bg);color:var(--green)}
.learn-card[data-level="intermediate"] .learn-tag{background:var(--accent-soft);color:var(--accent)}
.learn-card[data-level="professional"] .learn-tag{background:#f6e3ec;color:var(--plum)}
.learn-card[data-level="local"] .learn-tag{background:var(--accent-soft);color:var(--blue)}
.learn-title{font-family:"Bricolage Grotesque","Figtree",system-ui,sans-serif;font-size:1.3rem;font-weight:800;line-height:1.25;overflow-wrap:anywhere}
.learn-line{color:var(--muted);font-size:1rem;overflow-wrap:anywhere}
.learn-chev{flex:none;color:var(--accent);font-size:1.3rem;line-height:1.4;transition:transform .15s ease}
.learn-card[open] .learn-chev{transform:rotate(180deg)}
.learn-body{padding:2px 26px 26px;border-top:2px dashed var(--line);max-width:46rem}
.learn-body>p{margin:14px 0 0;overflow-wrap:anywhere}
.learn-body>p:first-child:has(>em:only-child){color:var(--muted);font-size:.94rem;font-weight:600}
.learn-body h4{font-size:1.18rem;font-weight:800;margin:26px 0 0}
.learn-body ul,.learn-body ol{margin:12px 0 0;padding-left:24px;display:grid;gap:9px}
.learn-body li{overflow-wrap:anywhere}
.learn-body li::marker{font-weight:800;color:var(--accent)}
.learn-body code{background:var(--panel2);border-radius:7px;padding:1px 7px;font-size:.92em;overflow-wrap:anywhere;word-break:break-word}
.learn-body .learn-try{margin-top:22px}
.learn-body .learn-try .btn{display:inline-flex;align-items:center;min-height:52px}
.learn-body .learn-further{color:var(--muted);font-size:.95rem}
@media (max-width:620px){
  .learn{padding:36px 0 6px}
  .learn-card{border-radius:24px;box-shadow:5px 5px 0 rgba(244,185,66,.5)}
  .learn-card:nth-child(3n+2){box-shadow:5px 5px 0 rgba(14,124,107,.35)}
  .learn-card:nth-child(3n){box-shadow:5px 5px 0 rgba(122,51,85,.28)}
  .learn-card>summary{padding:18px;gap:13px}
  .learn-num{width:44px;height:44px;font-size:1.25rem}
  .learn-title{font-size:1.16rem}
  .learn-body{padding:2px 18px 22px}
  .learn-body .learn-try .btn{width:100%;justify-content:center}
}
@media (prefers-reduced-motion:reduce){.learn-chev{transition:none}}
/* ---- Design polish (brief 2026-12-16): warm hook elements, one-time motion only ---- */
.hand{font-family:"Caveat",cursive;font-weight:700;color:var(--accent)}
/* 1 — hero 3-step strip */
.hero-steps{list-style:none;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:20px 0 0;padding:0}
.hero-steps li{background:var(--panel);border:2px solid var(--line);border-radius:999px;padding:8px 16px 8px 10px;font-weight:700;font-size:.98rem;box-shadow:3px 3px 0 rgba(55,37,26,.08)}
.hero-steps li:nth-child(1){transform:rotate(-1.2deg)}
.hero-steps li:nth-child(2){transform:rotate(.8deg)}
.hero-steps li:nth-child(3){transform:rotate(-.6deg)}
.hero-steps .step-n{font-family:"Caveat",cursive;font-size:1.5rem;font-weight:700;line-height:1;display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;color:#fff;margin-right:8px;vertical-align:-7px}
.hero-steps li:nth-child(1) .step-n{background:var(--coral)}
.hero-steps li:nth-child(2) .step-n{background:var(--sun-deep)}
.hero-steps li:nth-child(3) .step-n{background:var(--teal)}
/* 2 — human voice under the score + before → after line */
.score-note{font-size:1.45rem;line-height:1.3;margin:10px 0 0}
.score-note .u{text-decoration:underline wavy var(--sun-deep) 2px;text-underline-offset:4px}
.score-after{font-weight:700;margin:8px 0 0;color:var(--ink)}
.score-after b{color:var(--accent)}
/* Hour 23 — "AI search blocked" badge + fix-first card (badge/card only, no score change) */
.ai-blocked-badge{display:block;width:fit-content;background:var(--red-bg);color:var(--red);border:2px dashed var(--red);border-radius:16px;padding:8px 14px;font-weight:800;font-size:.98rem;line-height:1.4;margin:0 0 12px;transform:rotate(-.6deg);max-width:100%;overflow-wrap:anywhere}
.ai-blocked-badge[hidden],.ai-score-note[hidden]{display:none}
.ai-score-note{font-weight:600;color:var(--muted);margin:8px 0 0;max-width:100%}
#aiFixFirst{max-width:880px;margin-left:auto;margin-right:auto}
#aiFixFirst .fix-card{margin-top:28px;border:3px solid var(--red);box-shadow:8px 8px 0 var(--red-bg)}
#aiFixFirst .fix-tags{justify-content:flex-start;margin:10px 0 0}
.ai-quick-line{font-weight:700;color:var(--green);margin:10px 0 0}
.ai-robots-code{background:var(--panel2);border:2px dashed var(--line);border-radius:14px;padding:14px 16px;margin:12px 0;font-family:"IBM Plex Mono",monospace;font-size:.95rem;line-height:1.55;color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word}
.ai-points-line{margin:14px 0 0;background:var(--accent-soft);border-radius:12px;padding:12px 14px;font-weight:700;color:var(--ink)}
/* 3/4 — fix cards pop in once; No.1 fix lifted */
/* fail-safe: cards are visible by default; the pop is an animation added on
   first view, so content can never stay hidden if the observer never fires */
@keyframes fixPop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.fix-card.reveal.in{animation:fixPop 200ms ease both}
#fixList .fix-card:first-child{border:3px solid var(--sun-deep);rotate:-.4deg;box-shadow:10px 10px 0 rgba(244,185,66,.55)}
.top-flag{font-size:1.5rem;margin:0 0 8px;color:var(--coral)}
.done-tick{display:none;flex:none;width:34px;height:34px}
.fix-card.done .done-tick{display:block}
.done-tick path{stroke:var(--green);stroke-width:3.5;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:26;stroke-dashoffset:26}
.fix-card.done .done-tick path{stroke-dashoffset:0;transition:stroke-dashoffset 250ms ease}
.fix-card.done .num{background:var(--green)}
/* 5 — doodle arrow on the Google preview card */
.serp-doodle-label{font-size:1.5rem;margin:0 0 10px;color:var(--coral)}
.serp-doodle-label svg{vertical-align:-6px;margin-left:2px}
.doodle-arrow path{stroke:var(--coral);stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:60;stroke-dashoffset:60}
.doodle-arrow.drawn path{stroke-dashoffset:0;transition:stroke-dashoffset 600ms ease}
/* 6 — journey strip dots fill as you scroll */
.what-next li::before{transition:background 200ms ease,box-shadow 200ms ease}
.what-next li.step-on::before{background:var(--sun-deep);box-shadow:0 0 0 2px var(--sun-deep)}
/* $49 button: gentle marigold underline draw on first view */
#btnUnlock{border-bottom:4px solid transparent}
#btnUnlock.underlined{border-bottom-color:var(--sun);transition:border-bottom-color 300ms ease}
@media (max-width:620px){
  .hero-steps{gap:8px}
  .hero-steps li{font-size:.92rem;padding:7px 12px 7px 8px}
  .score-note{font-size:1.35rem}
}
@media (prefers-reduced-motion:reduce){
  .fix-card.reveal{opacity:1;transform:none}
  .done-tick path,.doodle-arrow path{stroke-dashoffset:0}
}
/* ---- Build 1 "Did it work?": score history + guard (2026-12-16) ---- */
.history-block{margin-top:18px;background:var(--panel);border:2px solid var(--line);border-radius:20px;padding:18px}
.history-block h4{font-size:1.15rem;margin:0 0 4px}
.history-block .history-sub{color:var(--muted);font-size:.95rem;margin:0 0 12px}
.history-chart{width:100%;height:auto;display:block}
.history-chart .h-line{fill:none;stroke:var(--sun-deep);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.history-chart .h-dot{fill:var(--sun-deep);stroke:var(--panel);stroke-width:2}
.history-chart .h-grid{stroke:var(--line);stroke-width:1}
.history-chart .h-lab{font-size:11px;fill:var(--muted)}
/* history date labels (free-tool Edit 6): the labels used to live
   inside the SVG as <text>. For SVG text Chromium reports clientWidth
   as the unscaled length and scrollWidth as the scaled rendered width,
   so the desktop probe read a 94px "overflow" that was not real
   clipping. The labels now render as plain HTML under the chart,
   where the same measurement is meaningful and genuinely 0px. */
.history-dates{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-top:4px}
.history-dates.single{justify-content:center}
.history-list{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}
.history-list li{font-weight:600}
.history-list li span{color:var(--muted);font-weight:400}
.history-guard{margin-top:12px;background:#fff7e0;border:2px solid var(--sun-deep);border-radius:14px;padding:14px}
.history-guard.good{background:#eef7ee;border-color:var(--green)}
.history-guard p{margin:0}
.history-guard p+p{margin-top:8px}
.history-saved{margin:12px 0 0;font-size:.92rem;color:var(--muted)}
.history-empty{color:var(--muted);margin:0}
@media (max-width:620px){
  .history-block{padding:14px}
}
/* ---- Build 2 "Does AI name me?": AI checker in the dashboard (2026-12-16) ---- */
.ai-block{margin-top:18px;background:var(--panel);border:2px solid var(--line);border-radius:20px;padding:18px}
.ai-block h4{font-size:1.15rem;margin:0 0 4px}
.ai-block .ai-sub{color:var(--muted);font-size:.95rem;margin:0 0 12px}
.ai-door{margin:0 0 12px;padding:0;list-style:none;display:grid;gap:6px}
.ai-door li{font-weight:600}
.ai-door li span{color:var(--muted);font-weight:400}
.ai-door li .ok{color:var(--green)}
.ai-door li .no{color:var(--red)}
.ai-note{margin:0 0 12px;font-size:.95rem}
/* robots.txt tester (free-tool Edit 6): same warm card as the
   drafter's suggest items, inside the dashboard AI block. */
.robots-tester{margin-top:14px}
.robots-tester .robots-rules{margin:8px 0 12px;padding-left:18px}
.robots-tester .robots-rules li{margin-bottom:6px}
.robots-tester .robots-rules code{font-size:.88rem;background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:1px 5px;overflow-wrap:anywhere}
.robots-test{margin:0 0 12px;padding:0;list-style:none;display:grid;gap:6px}
.robots-test li{font-weight:600}
.robots-test li span{color:var(--muted);font-weight:400}
.robots-test li .ok{color:var(--green)}
.robots-test li .no{color:var(--red)}
.robots-tester .ai-robots-code{margin:8px 0}
.ai-note b{color:var(--ink)}
.ai-qs{margin:0 0 12px;padding:0;list-style:none;display:grid;gap:12px}
.ai-q{border:2px dashed var(--line);border-radius:14px;padding:14px}
.ai-q .q-text{font-weight:700;font-size:1.02rem;margin:0 0 4px}
.ai-q .q-facts{color:var(--muted);font-size:.95rem;margin:0 0 10px}
.ai-q label{display:block;font-weight:700;font-size:.9rem;margin:8px 0 4px}
.ai-q select,.ai-q input[type="text"]{width:100%;background:#fff;border:2px solid var(--line);border-radius:12px;padding:10px 12px;font-size:16px}
.ai-q .btn-small{margin-top:10px}
.ai-log{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}
.ai-log li{font-weight:600}
.ai-log li span{color:var(--muted);font-weight:400}
.ai-win{margin-top:12px;background:var(--green-bg);border:2px solid var(--green);border-radius:14px;padding:14px}
.ai-win p{margin:0}
.ai-limit{margin:12px 0 0;font-size:.95rem;color:var(--muted)}
.ai-saved{margin:12px 0 0;font-size:.92rem;color:var(--muted)}
.ai-empty{color:var(--muted);margin:0}
.ai-signal{margin-top:10px;background:var(--accent-soft);border-radius:12px;padding:12px 14px;font-size:.95rem}
.ai-signal b{color:var(--accent)}
@media (max-width:620px){
  .ai-block{padding:14px}
}
/* ---- Build 3 "First keywords": five winnable phrases in the dashboard (2026-12-16) ---- */
.keywords-block{margin-top:18px;background:var(--panel);border:2px solid var(--line);border-radius:20px;padding:18px}
.keywords-kicker{font-family:"Caveat",cursive;font-size:1.35rem;font-weight:700;color:var(--accent);margin:0;transform:rotate(-1deg)}
.keywords-block h4{font-size:1.15rem;margin:0 0 4px}
.keywords-sub{color:var(--muted);font-size:.95rem;margin:0 0 12px}
.keywords-unknown{margin:0 0 12px;background:var(--amber-bg);border:2px dashed var(--sun-deep);border-radius:14px;padding:12px 14px;font-size:.95rem}
.keywords-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.keywords-item{display:flex;gap:12px;align-items:flex-start;border:2px dashed var(--line);border-radius:14px;padding:14px;min-width:0}
.kw-num{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:800;color:#fff;background:var(--coral);font-family:"Bricolage Grotesque","Figtree",system-ui,sans-serif}
.keywords-item:nth-child(2) .kw-num{background:var(--sun);color:var(--ink)}
.keywords-item:nth-child(3) .kw-num{background:var(--teal)}
.keywords-item:nth-child(4) .kw-num{background:var(--plum)}
.keywords-item:nth-child(5) .kw-num{background:var(--accent)}
.kw-body{flex:1;min-width:0}
.kw-phrase{font-weight:800;font-size:1.05rem;margin:0;overflow-wrap:anywhere}
.kw-line{color:var(--muted);font-size:.95rem;margin:2px 0 0;overflow-wrap:anywhere}
.keywords-note{margin:12px 0 0;font-size:.95rem;color:var(--muted)}
.keywords-empty{margin:0;color:var(--muted)}
@media (max-width:620px){
  .keywords-block{padding:14px}
}

/* ---- Top-structure restructure (2026-12-17): report-shape strip,
   dashboard tabs, fix tier tags, folded Learn. Layout rhythm inspired
   by the best competitor reports; palette and voice stay ours. ---- */
/* S5: what your audit shows, under the hero steps */
.audit-shows{list-style:none;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0 0;padding:0}
.audit-shows li{background:var(--amber-bg);border:2px dashed var(--sun-deep);border-radius:999px;padding:6px 14px;font-weight:700;font-size:.92rem;color:var(--ink)}
.audit-shows li:nth-child(2){background:var(--green-bg);border-color:var(--teal)}
.audit-shows li:nth-child(3){background:#f6e3ec;border-color:var(--plum)}
.audit-shows li:nth-child(4){background:#ffe6d9;border-color:var(--coral)}
/* S3: verdict line + tabs over the three dashboard tools */
.dash-summary{margin-top:22px;font-weight:800;font-size:1.02rem;color:var(--ink);overflow-wrap:anywhere}
.dash-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.dash-tab{background:var(--panel);border:2px solid var(--line);border-radius:999px;padding:9px 18px;font-weight:800;color:var(--muted);min-height:44px}
.dash-tab:hover{border-color:var(--teal);color:var(--ink)}
.dash-tab[aria-selected="true"]{background:var(--teal);border-color:var(--teal);color:#fff;box-shadow:3px 3px 0 rgba(14,124,107,.35)}
.dash-panel[hidden]{display:none}
/* S6: tier tag on each fix card, coloured like the detailed checks */
.fix-tags .tier-tag{display:inline-flex;align-items:center;font-size:.84rem;font-weight:800;padding:6px 13px;border-radius:999px;line-height:1.4;white-space:nowrap;border-left:0}
.fix-tags .tier-tag.tier-first{background:var(--red-bg);color:var(--red)}
.fix-tags .tier-tag.tier-soon{background:var(--amber-bg);color:var(--amber)}
.fix-tags .tier-tag.tier-nice{background:var(--panel2);color:var(--muted);border:2px dashed var(--line)}
.fix-tags .tier-tag.tier-good{background:var(--green-bg);color:var(--green)}
/* S4: Learn folds to one row until opened */
.learn-fold{max-width:880px;margin:0 auto;box-shadow:8px 8px 0 rgba(244,185,66,.5)}
.learn-fold .sec-head{margin-top:20px}
.learn-fold .learn-list{max-width:none}
</style>
</head>
<body>

<nav class="nav" aria-label="Page">
  <div class="wrap nav-in">
    <a class="link" href="#audit">Audit</a>
    <a class="link" href="#how">How it works</a>
    <a class="link" href="#research">Research</a>
    <a class="link" href="#faq">Questions</a>
    <a class="link" href="#reviews">Reviews</a>
    <a class="link" href="https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo">Legend</a>
    <span class="spacer"></span>
    <a class="btn btn-primary" href="#top">Check my site — free</a>
  </div>
</nav>

<main class="wrap" id="top">

  <!-- HERO: give us the link, we give you the audit -->
  <header class="hero">
    <span class="proof"><span class="dot"></span>Built from real small-business research</span>
    <h1>Paste your link. Find out why Google isn't showing you.</h1>
    <p class="lede">Your score and your 7 fixes, in plain English.</p>

    <form class="quick" id="auditForm" novalidate>
      <div class="quick-grid">
        <div>
          <label for="siteUrl">Your website link</label>
          <input id="siteUrl" type="url" autocomplete="url" spellcheck="false" inputmode="url" placeholder="yoursite.com">
        </div>
        <button class="btn btn-primary" id="btnAudit" type="submit">Check my website — free</button>
      </div>
      <p class="form-error" id="formError" role="alert"></p>
      <div class="progress" id="progress" aria-live="polite">
        <div class="bar"><i id="progressBar"></i></div>
        <p id="progressText">Reading your page…</p>
        <p class="sub">We read the public page's code and check what it shows. This usually takes a few seconds.</p>
      </div>
    </form>
    <p class="reassure">Just one box. Paste your link, press the button, and get your check in about a minute. No account. No email.</p>
    <p class="reassure">Works on any website — yours or a competitor's. No account, no email, no verification.</p>
    <ol class="hero-steps" aria-label="How it works in three steps">
      <li><span class="step-n" aria-hidden="true">1</span>Paste your link</li>
      <li><span class="step-n" aria-hidden="true">2</span>We read your page</li>
      <li><span class="step-n" aria-hidden="true">3</span>Your score + first fix</li>
    </ol>
    <ul class="audit-shows" aria-label="What your audit shows">
      <li>Your score /100</li>
      <li>Your 7 fixes</li>
      <li>Your 7-day plan</li>
      <li>Your free report</li>
    </ul>
    <div class="example-teaser">
      <div class="teaser-score" aria-hidden="true"><b>60</b><span>/100</span></div>
      <div class="teaser-text">
        <p class="example-tag">Example: a bakery's result, 60/100</p>
        <p>Sunrise Bakery is a sample site, not yours. Its score, all 7 fixes and 7-day plan are shown below, so you can see exactly what one link gets you.</p>
      </div>
      <button type="button" class="btn btn-ghost btn-small" id="btnSample">See the example ↓</button>
    </div>
  </header>

  <!-- AUDIT RESULTS -->
  <section id="audit" aria-labelledby="audit-h" style="padding-top:10px">
    <div class="results" id="results" aria-live="polite">
      <div class="verdict-card">
        <div class="verdict-top">
          <h2 id="audit-h">Your audit</h2>
          <span class="audit-for" id="auditFor"></span>
        </div>
        <div class="score-line">
          <div class="score-ring">
            <svg viewBox="0 0 140 140" aria-hidden="true" focusable="false">
              <circle class="ring-track" cx="70" cy="70" r="58"></circle>
              <circle class="ring-arc" id="scoreArc" cx="70" cy="70" r="58"></circle>
            </svg>
            <div class="score-ring-center"><span class="score-big" id="scoreNum">–</span><span class="score-of">out of 100</span></div>
          </div>
          <div class="score-side">
            <p class="ai-blocked-badge" id="aiBlockedBadge" hidden></p>
            <span class="grade-pill" id="gradeText"></span>
            <p class="verdict-sentence" id="verdictSentence"></p>
            <p class="score-note hand" id="scoreNote"></p>
            <p class="score-after" id="scoreAfter"></p>
            <p class="ai-score-note" id="aiScoreNote" hidden></p>
            <p class="honesty-text" id="honestyText"></p>
            <div class="counts" id="counts"></div>
            <span class="topic-chip" id="topicChip"></span>
          </div>
        </div>
        <div class="cat-scores">
          <h3>Your score, area by area</h3>
          <p class="sub">Worst first. The top bar is where your next customer is being lost — start there.</p>
          <div id="catScores"></div>
        </div>
        <details class="score-how" open>
          <summary><span id="scoreHowLine">How your score is worked out</span></summary>
          <div class="score-how-body">
            <p>Your score starts at 100. Points are taken off for each check your page fails, and some points are taken off for a check that is only partly done. Each area below can earn this share of the 100 points:</p>
            <ul id="scoreHowList"></ul>
            <h4>What the numbers mean</h4>
            <div class="score-bands" aria-label="What the score means">
            <p class="band" data-band="high"><b>80 or more</b> — in good shape; Google can find and understand it.</p>
            <p class="band" data-band="mid"><b>60 to 79</b> — OK, but Google is missing you.</p>
            <p class="band" data-band="low"><b>40 to 59</b> — hard for Google to read.</p>
            <p class="band" data-band="vlow"><b>Under 40</b> — Google is struggling to understand your site at all.</p>
            </div>
            <h4>How long it takes</h4>
            <ol class="timeline" aria-label="Realistic timeline">
              <li><b id="honestyFixTime">About a day</b><span id="honestyFixText">to fix the items below</span></li>
              <li><b>Next few weeks</b><span>Google re-reads your page</span></li>
              <li><b>3–6 months</b><span>when the benefit typically shows — check back monthly, not daily</span></li>
            </ol>
          </div>
        </details>
        <p class="score-honesty-line" id="honestyLine">This score is our own measure of your page — 27 checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to.</p>
        <p class="score-honesty-line">This audit doesn't check your rankings, traffic or backlinks. A brand-new site has none of those yet — those numbers live in Search Console, free, once people start visiting.</p>
        <p class="score-honesty-line">A perfect score would still mean no visitors on day one — the score says Google can read your page, not that anyone is searching for it.</p>
        <p class="score-honesty-line" id="thinPageLine" hidden></p>
        <p class="score-honesty-line">Do this first: start with fix 1 below — it wins back the most points. Then re-check your site and watch the score move.</p>
        <p class="score-honesty-line" id="guessedTopicLine" hidden></p>
        <p class="score-honesty-line" id="lowScoreLine" hidden></p>
        <p class="score-honesty-line" id="noChangeLine" hidden></p>
      </div>

      <div class="what-next" aria-labelledby="what-next-h">
        <h3 id="what-next-h">What happens next</h3>
        <ol>
        <li>Week 1 — Google finds your pages.</li>
        <li>Weeks 2–6 — you start appearing in searches.</li>
        <li>Months 3–6 — your first real visitors arrive.</li>
        </ol>
        <p class="what-next-close">Every new site starts unseen — that's normal.</p>
      </div>
      <div class="what-next" aria-labelledby="not-showing-h">
        <h3 id="not-showing-h">If Google doesn't show your pages yet — check these three first</h3>
        <ol>
        <li>First, check what Google actually has: search site:yourwebsite.com — no results at all means Google hasn't found you yet, not that you've done something wrong.</li>
        <li>The usual culprit is a setting left over from building the site — a 'hide from search engines' switch, a password page, or a robots.txt file that blocks everything (robots.txt is the file that tells Google which pages it may read).</li>
        <li>A brand-new site normally takes days to a few weeks to appear. Add your site to Search Console, send your sitemap, ask Google to look at your home page — then wait.</li>
        </ol>
      </div>

      <div class="good-to-know">
        <h3>Good to know</h3>
        <p class="gtk-sub">Five common worries, one tap each. Open the one that sounds like you.</p>
          <details class="gtk-row">
            <summary><span>Your first links — no buying, no begging</span></summary>
          <ol>
                <li>Start with people who already know you: suppliers, partners, your local directory.</li>
                <li>You need 0 links to be found. A handful of real ones is enough to start.</li>
                <li>Ignore the $25 link emails — Google ignores those links too.</li>
          </ol>
          </details>
          <details class="gtk-row">
            <summary><span>What you can skip for now — honestly</span></summary>
          <ol>
                <li>The keywords tag, a magic word count, perfect heading order — Google says none of these move the needle.</li>
                <li>Buying tools or links before Google can find you — that money can wait.</li>
                <li>Do the two fixes above first. Everything else is for later, not for today.</li>
          </ol>
          </details>
          <details class="gtk-row">
            <summary><span>If your visitors dropped — check these three first</span></summary>
          <ol>
                <li>First, make sure it's real: a small wobble week to week is normal. A big fall over two weeks is not.</li>
                <li>A sudden cliff on one day usually means something broke on your site — a page that vanished, or a setting that changed.</li>
                <li>Don't blame Google first: line the date up against a Google update, and wait a week after it finishes before changing anything.</li>
          </ol>
          </details>
          <details class="gtk-row">
            <summary><span>What this score can — and can't — tell you</span></summary>
          <ol>
                <li>This score checks one page, the way Google first sees it — your title, your headings, how easy your site is to use, your phone view, and whether anything is blocking Google.</li>
                <li>It can't tell you where you rank, how many visitors you get, or whether ChatGPT quotes you — those need real visitors and real time, and no one-link check can see them.</li>
                <li>So read the score as a starting point, not a promise — fix what's listed, then check again in a few weeks and watch the number move.</li>
                <li>We can only see this one page. This audit can't see your Google rankings, backlinks from other sites, whether Google has indexed this page, or your page speed — so treat the score as a check of this page's basics, not a ranking prediction.</li>
                <li>Check those free yourself: search Google for site:yourwebsite.com (no results = Google can't find you at all), then open Google Search Console and PageSpeed Insights. Fix anything red in your report first — indexing problems are often caused by the hidden settings this audit does check.</li>
          </ol>
          </details>
          <details class="gtk-row">
            <summary><span>Can AI assistants find you yet? — check the door, not the answer</span></summary>
          <ol>
                <li>This score can check whether AI assistants are allowed in: your robots.txt file (the file that tells Google and AI assistants which pages they may read), your page's headings and structure, and whether the hidden description of your page matches what visitors actually see.</li>
                <li>It can't tell you whether ChatGPT quotes you — the same question gets a different answer almost every time, so one check would be a coin toss. That's a job for asking again and again over weeks, not a one-off score.</li>
                <li>And skip the llms.txt file for now (a newer file some sites add to describe themselves to AI assistants): Google says it doesn't use it, and almost no AI assistant asks for it. A brand-new site is better off with one clear page Google and AI can both read.</li>
          </ol>
          </details>
      </div>
      <div class="what-next" aria-labelledby="first-visitors-h">
        <h3 id="first-visitors-h">Your first visitors — while Google takes its time</h3>
        <ol>
        <li>Search is the slow road — months, not days. Your first visitors come from somewhere else: places where your customers already gather.</li>
        <li>If you serve customers nearby, set up your free Google Business Profile — about 20 minutes. It's the listing people see on the map before they ever see your website.</li>
        <li>Answer one real question in full where your customers already gather, and only add your link if the place allows it — dropped links get removed, full answers keep sending readers.</li>
        </ol>
      </div>
      <div id="aiFixFirst"></div>
      <div class="topfixes" id="freeFixes">
        <h3 id="freeFixesHeading">Your 2 free fixes</h3>
        <p style="margin:-6px 0 14px">Your 2 free fixes are free forever — no account, no card, and they never expire.</p>
        <p style="color:var(--muted);margin:-6px 0 8px">Fixes are in impact order — the ones that make the biggest difference first. Start with No. 1. Each one shows about how many points it wins back if you do it fully, worked out from the same weights above.</p>
        <p class="free-points" id="freePointsSummary"></p>
        <div class="fix-list" id="fixList"></div>
      </div>

      <div class="hand-off" id="reportActions">
        <h3>Hand it to whoever fixes it</h3>
        <p id="handOffText">Download your free report and send it to whoever looks after your website — or keep it for yourself. It has your score and all 7 fixes with the exact steps. No signup, no email wall: the download is yours straight away.</p>
        <div class="report-actions">
          <button class="btn btn-primary" id="btnDownload" type="button">Download free report (.txt)</button>
          <button class="btn btn-ghost" id="btnCopyReport" type="button">Copy free report</button>
          <span id="copyNote" style="color:var(--muted);font-size:.95rem"></span>
        </div>
        <div class="recheck-prompt">
          <p><b>Fixed something?</b> Re-check your site to see your score move. This check updates as soon as your changes are published — Google itself typically needs 3–6 months to show the benefit in search.</p>
          <p>Then tell the person who sent you this check your new score — it's the proof the fixes worked.</p>
          <button class="btn btn-ghost" id="btnRecheck" type="button" data-action="recheck">Re-check after fixing</button>
          <button class="btn btn-ghost" id="btnShareScore" type="button">Share my score</button>
        </div>
      </div>

      <div class="locked-sec" id="lockedSec">
        <h3 id="lockedHeading">Your 7 fixes</h3>
        <p class="locked-count" id="lockedCount">Fix 3 to 7 of the top 7</p>
        <div class="fix-list" id="lockedList"></div>
      </div>

      <div class="plan">
        <h3 id="planHeading">Your 7-day plan — one small job a day</h3>
        <p style="color:var(--muted);margin:-6px 0 14px">All 7 days are free. Each row points back to its fix card above — the steps live there, told once. Tick a day off when it's done.</p>
        <div id="planList"></div>
      </div>

      <div class="dashboard" id="dashboard">
        <h3>Your dashboard</h3>
        <p class="dash-for" id="dashFor"></p>
        <div id="dashBody"></div>
      </div>

      <div class="example-grid" style="margin-top:20px">
        <div class="card" id="serpCard">
          <div class="label">What Google shows</div>
          <p class="hand serp-doodle-label">this is how Google shows you <svg class="doodle-arrow" id="serpDoodle" viewBox="0 0 40 34" width="34" height="30" aria-hidden="true"><path d="M6 4 C 14 16, 22 20, 30 26 M 24 22 L 30 28 L 34 20"/></svg></p>
          <p style="color:var(--muted);font-size:.92rem;margin:-6px 0 12px">This is what your page asks Google to show — Google sometimes rewrites titles and descriptions.</p>
          <div class="serp-url"><span class="serp-favicon" id="serpFav">S</span><span id="serpUrl"></span></div>
          <div class="serp-title" id="serpTitle"></div>
          <div class="serp-desc" id="serpDesc"></div>
          <div class="serp-note" id="serpNote"></div>
        </div>
        <div class="card">
          <div class="label">What we read from your link</div>
          <div class="rows" id="readRows"></div>
        </div>
      </div>


      <details class="fold-block" id="checksFold">
        <summary><span>Detailed checks</span><span class="fold-count" id="checksCounts"></span></summary>
        <div class="fold-body">
      <div class="groups tiers" id="groups"></div>

      <div class="suggest" id="suggestBox">
        <h3>Copy-paste improvements</h3>
        <p style="color:var(--muted);margin-bottom:14px;font-size:1rem">Written from what your page is already about — you didn't have to tell us anything. Edit the words so they sound like you, then paste them into your website builder's SEO settings.</p>
        <div id="suggestList"></div>
      </div>

        </div>
      </details>

      <p class="check-another"><button type="button" class="linklike" data-action="reset">Check another website</button></p>

      <div class="order-card" id="orderCard">
        <h3>Get the full report — $49</h3>
        <p class="sub">Fix-It Report (test price)</p>
        <p class="order-price-line">For one website — your top fixes, written so you can do them this week.</p>
        <p class="order-once">$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not.</p>
        <p class="order-once">Yours to keep — the file downloads to your device and never expires. Re-read it any time.</p>
        <p class="you-get">You get:</p>
        <ul>
          <li id="orderIssuesBullet">Your score over time — every check you've run, dated, in one file. It's the proof the fixes worked.</li>
          <li>All 7 fixes with the copy-paste steps, in the same file</li>
          <li>Every check, pass or fail, plus the suggested title, description and heading</li>
          <li>Your 7-day plan, one small task a day, in the same file</li>
        </ul>
        <p class="reassure-line">No signup. No email. No password. No payment now — this demo just unlocks your report.</p>
        <button class="btn btn-primary" id="btnUnlock" type="button">Get the full report — $49</button>
        <p class="fineprint" id="orderNote" hidden>Your report is downloading — it's a .txt file called seo-quick-check-audit.txt. If nothing appears, tap the button again.</p>
        <p class="fineprint">Test price. Demo only — no payment is taken.</p>
      </div>
    </div>
    <div class="sticky-bar" id="stickyBar"><button class="btn btn-primary" id="btnCopyTop3" type="button">Copy 7 fixes</button></div>
  </section>

  <!-- HOW IT WORKS -->
  <section id="how" aria-labelledby="how-h">
    <div class="sec-head">
      <h2 id="how-h">How it works</h2>
      <p>Four steps, and only the first one is yours. Everything else is read from your page itself.</p>
    </div>
    <div class="steps">

      <article class="step">
        <div class="step-text">
          <span class="kicker">STEP 1 — YOU</span>
          <h3>Paste your link. Done.</h3>
          <p>No keywords to pick, no description to write, no city, no business type, no account. If you can copy your website address, you can use this.</p>
        </div>
        <div class="panel">
          <div class="label">The whole form</div>
          <div class="rows">
            <div class="row"><div class="what"><b>yourwebsite.com</b><span>One link — that's everything we ask for</span></div><span class="pill info">You</span></div>
          </div>
        </div>
      </article>

      <article class="step flip">
        <div class="step-text">
          <span class="kicker">STEP 2 — US</span>
          <h3>We read your page's code for you</h3>
          <p>We read the public page's code and check what it shows: your title, description, headings, text, images, links and the hidden tags that can block Google completely. We work out what your page is about from the page itself — you never have to explain it.</p>
        </div>
        <div class="panel">
          <div class="label">Read from the page, not asked of you</div>
          <div class="rows">
            <div class="row"><div class="what"><b>What the page is about</b><span>From your title and main heading</span></div><span class="pill info">Topic</span></div>
            <div class="row"><div class="what"><b>How Google shows it</b><span>Your title and description, as customers see them</span></div><span class="pill info">Preview</span></div>
            <div class="row"><div class="what"><b>Hidden blockers</b><span>Settings that can hide you from Google, phone setup, labelled business details</span></div><span class="pill info">Technical</span></div>
          </div>
        </div>
      </article>

      <article class="step">
        <div class="step-text">
          <span class="kicker">STEP 3 — YOUR SCORE</span>
          <h3>One score, broken into areas</h3>
          <p>Not a wall of 200 errors. One number out of 100 with a grade, then a simple bar for each area — so you can see at a glance where customers are being lost.</p>
        </div>
        <div class="panel">
          <div class="label">Score by area — how to read it</div>
          <div class="rows">
            <div class="row"><div class="what"><b>Can Google find and show it?</b><span>Hidden blocks, secure address, URL</span></div><span class="pill warn">Check</span></div>
            <div class="row"><div class="what"><b>Does it say what it's about?</b><span>Title, description, heading</span></div><span class="pill fix">Weakest</span></div>
            <div class="row"><div class="what"><b>Is the content strong enough?</b><span>Depth, trust, clear next step</span></div><span class="pill warn">Check</span></div>
          </div>
        </div>
      </article>

      <article class="step flip">
        <div class="step-text">
          <span class="kicker">STEP 4 — YOUR FIXES</span>
          <h3>Fix 7 things free, not 200</h3>
          <p>Every problem is ranked by impact. You get all 7, each with the exact steps and copy-paste fixes. Then a 7-day plan, one job a day.</p>
        </div>
        <div class="panel">
          <div class="label">Copy-paste fix</div>
          <div class="chat">
            <div class="bubble">Your title never says where you are — local customers search by city.</div>
            <div class="bubble me">Use this instead: <b>Sunrise Bakery | Fresh Bread, Cakes &amp; Pastries in Austin</b></div>
            <div class="bubble">Paste it into your builder's SEO settings. Two minutes, done.</div>
          </div>
        </div>
      </article>

    </div>
  </section>

  <!-- RESEARCH -->
  <section id="research" aria-labelledby="research-h">
    <div class="sec-head">
      <h2 id="research-h">What people are actually asking</h2>
      <p>We looked at what owners and marketers post on Reddit and social media, plus small-business surveys. Pain scores are from that r/SEO analysis, out of 100. The pattern is clear: the pain isn't effort, it's not knowing what matters first.</p>
    </div>

    <div class="pain-grid">
      <article class="pain">
        <div class="score">92</div><span class="of">pain score / 100</span>
        <h3>"My traffic dropped — why?"</h3>
        <p>The #1 cluster across 152 r/SEO posts. People can't tell if it was them, Google, or the market.</p>
        <div class="bar"><i style="width:92%"></i></div>
      </article>
      <article class="pain">
        <div class="score">88</div><span class="of">pain score / 100</span>
        <h3>"Why won't my pages index?"</h3>
        <p>Owners doing everything right while Google silently ignores their pages — often a hidden technical tag.</p>
        <div class="bar"><i style="width:88%"></i></div>
      </article>
      <article class="pain">
        <div class="score">88</div><span class="of">pain score / 100</span>
        <h3>"Do backlinks still work?"</h3>
        <p>The most argued tactic online. Meanwhile the free basics sit undone.</p>
        <div class="bar"><i style="width:88%"></i></div>
      </article>
      <article class="pain">
        <div class="score">79</div><span class="of">pain score / 100</span>
        <h3>"Where do I even start?"</h3>
        <p>Not knowing what matters first. That's the question this audit answers from one link.</p>
        <div class="bar"><i style="width:79%"></i></div>
      </article>
    </div>

    <div class="stat-grid">
      <div class="stat"><b>91% vs 28%</b><p>Of 439 UK small businesses, 91% call SEO essential — only 28% feel confident in their knowledge.</p></div>
      <div class="stat"><b>67%</b><p>cite budget as their #1 barrier. A free audit that prioritises fixes fits exactly that constraint.</p></div>
      <div class="stat"><b>#1 challenge</b><p>300+ small businesses say getting visitors and turning them into customers beats every other website problem.</p></div>
    </div>

    <p class="sources">Sources:
      <a href="https://www.ideafast.pro/blog/seo-problems-reddit" target="_blank" rel="noopener">152 r/SEO posts analysed</a> ·
      <a href="http://eurekadigitalmarketing.com/what-people-on-reddit-say" target="_blank" rel="noopener">Reddit SEO discussions review</a> ·
      <a href="https://seocaddy.com/research/uk-sme-seo-report-2025" target="_blank" rel="noopener">UK SME SEO Report 2025 (439 businesses)</a> ·
      <a href="https://www.wordstream.com/blog/smb-website-trends-report-2026" target="_blank" rel="noopener">WordStream SMB Website Trends</a>
    </p>
  </section>

  <!-- THREE NUMBERS -->
  <section aria-labelledby="three-h" style="padding-top:0">
    <div class="three">
      <h2 id="three-h">Three numbers that run this tool</h2>
      <div class="three-grid">
        <div><div class="big">1 link</div><h3>That's the whole form</h3><p>No keywords, no description, no location, no signup. Paste your website link and the audit reads the rest from your page.</p></div>
        <div><div class="big">7 free fixes</div><h3>Free, all of it</h3><p>Every problem is ranked by impact. You get all 7, free — the ones that matter most first.</p></div>
        <div><div class="big">7 days</div><h3>One job a day</h3><p>A plain-English plan you can actually finish, ending with a re-audit so you can see the score move.</p></div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq" aria-labelledby="faq-h" style="padding-top:0">
    <details class="fold-block faq-fold">
      <summary><span id="faq-h">Common questions</span><span class="fold-count">6 questions</span></summary>
      <div class="fold-body">
    <div class="faq">
      <details>
        <summary>What do I have to enter?</summary>
        <p>Just your website link. That's it — no keywords, no description of your business, no location, no account. The audit reads your public page and works out what it's about, how Google shows it, and what's holding it back.</p>
      </details>
      <details>
        <summary>Is it really free? What's the catch?</summary>
        <p>Yes, free, with no signup and no card. The catch, if any: it audits the page at your link, not your whole website, backlinks or speed. To read your page, the link is sent to a page-reading service that fetches the public page; that service may log the request.</p>
      </details>
      <details>
        <summary>It said my page couldn't be read. Why?</summary>
        <p>Some sites block outside readers, sit behind a login, or are temporarily down. If that happens, check the link is right and the page is public, then try again in a minute. The audit reads your page from its link — nothing else to fill in.</p>
      </details>
      <details>
        <summary>Will fixing these make me #1 on Google?</summary>
        <p>No. No tool can promise that, and anyone who does is selling something. These fixes remove the reasons Google currently has to ignore or bury your page. Rankings then depend on competition, reviews, links from real sites, and time — typically weeks to months.</p>
      </details>
      <details>
        <summary>What can't this audit see?</summary>
        <p>That's covered in one place, under your score: tap “What this score can — and can't — tell you” in Good to know. It also tells you the free checks for the things this audit can't see.</p>
      </details>
      <details>
        <summary>Which link should I audit first?</summary>
        <p>The page that makes you money — your main service or product page, not just the homepage. When its score is healthy, paste the next page's link and audit that one too.</p>
      </details>
    </div>
      </div>
    </details>
  </section>

  <!-- REVIEWS: none yet, and we won't invent any -->
  <section id="reviews" aria-labelledby="reviews-h" style="padding-top:0">
    <p class="reviews-kicker">brand new, honestly</p>
    <h2 id="reviews-h" class="reviews-h">Reviews</h2>
    <div class="reviews-bar">
      <span class="empty-stars" aria-hidden="true">☆☆☆☆☆</span>
      <p><b>No reviews yet — be the first.</b> This tool is new, and we're not going to make any up: no made-up names, no borrowed quotes, just an empty space waiting for the first real review. If the check helped you, yours can be the first one here.</p>
    </div>
    <details class="fold-block review-fold" id="reviewFold">
      <summary><span>Leave a review</span></summary>
      <div class="fold-body">
      <form class="review-form" id="reviewForm" novalidate>
        <h3>Leave the first review</h3>
        <p class="form-intro">Four things, in your own words. No account, no email.</p>

        <div class="review-field">
          <label for="reviewName">Your name</label>
          <input id="reviewName" type="text" autocomplete="name" placeholder="e.g. Sam">
        </div>

        <div class="review-field">
          <label for="reviewSite">Your website link</label>
          <input id="reviewSite" type="url" autocomplete="url" spellcheck="false" inputmode="url" placeholder="yoursite.com">
        </div>

        <fieldset class="review-field">
          <legend>How would you rate the check?</legend>
          <div class="stars" id="reviewStars">
            <label><input type="radio" name="reviewRating" value="1" aria-label="1 out of 5 stars">★</label>
            <label><input type="radio" name="reviewRating" value="2" aria-label="2 out of 5 stars">★</label>
            <label><input type="radio" name="reviewRating" value="3" aria-label="3 out of 5 stars">★</label>
            <label><input type="radio" name="reviewRating" value="4" aria-label="4 out of 5 stars">★</label>
            <label><input type="radio" name="reviewRating" value="5" aria-label="5 out of 5 stars">★</label>
          </div>
          <p class="stars-word" id="starsWord" aria-live="polite"></p>
        </fieldset>

        <div class="review-field">
          <label for="reviewWords">What did the check do for you?</label>
          <textarea id="reviewWords" placeholder="In your own words — what did you find, fix, or learn?"></textarea>
        </div>

        <p class="form-error" id="reviewError" role="alert"></p>
        <button class="btn btn-primary" type="submit">Write my review</button>

        <div class="review-out" id="reviewOut" aria-live="polite">
          <h4>Here's your review, ready to send</h4>
          <pre id="reviewText"></pre>
          <button class="btn btn-ghost" type="button" id="btnCopyReview">Copy my review</button>
          <span class="copy-note" id="reviewCopyNote"></span>
          <p class="send-line"><b>Copy it and paste it to us on WhatsApp</b> — that's how your review reaches us. This page can't save anything, so nothing is sent until you paste it there.</p>
        </div>
      </form>
      </div>
    </details>
  </section>

  <div class="cta-final">
    <h2>Your customers are searching. Be the result they click.</h2>
    <p>One link, one score, 2 free fixes, 7 days.</p>
    <a class="btn btn-primary" href="#top">Check my website — free</a>
  </div>


  <!-- LEARN: free SEO lessons, SEO 101 to Professional -->
  <section class="learn" id="learn" aria-labelledby="learn-h">
    <details class="fold-block learn-fold">
      <summary><span>Learn SEO — free · 27 short lessons · </span><span class="fold-count">SEO 101 ×4 · Beginner ×6 · Intermediate ×4 · Professional ×5 · Local ×2 · New ×6</span></summary>
    <div class="sec-head">
      <p class="learn-kicker">a free course, right here</p>
      <h2 id="learn-h">Learn SEO — free</h2>
      <p>Twenty-seven short lessons, in plain words. Free forever — no account, no email, no card, no paywall.</p>
    </div>
    <div class="learn-list">
<details class="learn-card" data-level="seo-101">
<summary><span class="learn-num" aria-hidden="true">1</span><span class="learn-sum"><span class="learn-tag">SEO 101</span><span class="learn-title">How Google finds your website</span><span class="learn-line">How Google discovers, reads and shows a page — and why a new site can be invisible at first.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>SEO 101 · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You built a website. You typed its name into Google. Nothing came up. Not on page one — nowhere at all.</p>
<p>That is the most normal thing in the world for a brand-new site, and it does not mean you did anything wrong. It usually means Google simply hasn't found your site yet. This article explains, in plain words, how Google finds a website, reads it, and decides to show it — so you know what is actually happening behind that empty search page.</p>
<h4>Three jobs, in order</h4>
<p>Google does three things with every page on the web.</p>
<p><strong>1. Finding — crawling.</strong> Google runs programs called crawlers that wander the web all day, every day. They mostly find new pages by following links: a link on a page Google already knows about points to your page, and the crawler follows it over. That is how the vast majority of new pages are discovered. Most sites are found and added automatically — usually, you only need to publish your site on the web and tell a few people about it.</p>
<p><strong>2. Reading — indexing.</strong> When a crawler reaches your page, Google reads it and stores what it understood in a huge library called the index — Google's copy of the web. If your page is not in the index, it cannot appear in any search, no matter how good it is.</p>
<p><strong>3. Showing — serving.</strong> When someone searches, Google looks through the index and picks the pages it thinks answer that search best. Your page competes, every time, against every other indexed page on the same topic.</p>
<p>Finding, reading, showing. If any one of the three hasn't happened yet, your site is invisible — and for a new site, the usual reason is simply step one.</p>
<h4>"Am I in Google at all?"</h4>
<p>There is a free, ten-second check. Search Google for this, with your own address:</p>
<p><code>site:yourwebsite.com</code></p>
<p>If results appear, you are in the index — Google has found you, and the work now is about showing up higher. If nothing appears, you are not in yet. Treat this as a rough hint, not a final answer — the <code>site:</code> search does not always show every indexed page, so confirm in Google Search Console before concluding anything. Check for a technical blocker first: a page can accidentally tell Google "don't show me" (a setting called <code>noindex</code>, a wrong rule in the file called robots.txt, or a password on the page). If none of those is in the way, the answer is usually patience plus a few links pointing at you.</p>
<h4>Links are how Google finds you</h4>
<p>Because crawlers travel by following links, a brand-new site with no links pointing to it is like a house with no road to it. Help in ordinary ways: put your website address on your social media profiles, on your business cards, in your email signature, in a local business listing. Every real link is a road Google can follow. A sitemap — a file that lists the pages you care about — can help too, and many website builders make one for you automatically, but it is second to links. Google says so itself.</p>
<h4>How long does it take?</h4>
<p>Honest answer: some changes show up in hours, others take months. Google itself says to wait a few weeks before judging whether a change helped, and that not every change produces a visible effect. A new site does not appear overnight, and nobody can promise you the top spot — Google says plainly there are no secrets that automatically rank a site first.</p>
<h4>One thing to try today</h4>
<p><strong>Check whether Google has found you yet.</strong> Search <code>site:yourwebsite.com</code> on Google. If you see your pages, you are in — celebrate, then move on to making them better. If you see nothing, put your website link on one place people already look — your Facebook page, your Instagram bio, or your Google Business Profile — and check again in a few days.</p>
<p class="learn-further"><em>Further reading: Google's own starter guide — <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">Google Search Central, SEO Starter Guide</a>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your page the way Google does and tells you, in plain words, what Google can already see — and what it can't. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="seo-101">
<summary><span class="learn-num" aria-hidden="true">2</span><span class="learn-sum"><span class="learn-tag">SEO 101</span><span class="learn-title">How your score works</span><span class="learn-line">What your 0–100 score means, the four areas behind it, and what to fix first.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>SEO 101 · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You pasted your link, and the tool gave you a number: 60 out of 100, Grade C. What does that number actually mean? Is 60 bad? What would 74 look like? And what should you fix first?</p>
<h4>A score is a starting line, not a verdict</h4>
<p>Your score is a simple summary of what the tool could read on your page, on the day you ran it. It is not Google&#x27;s opinion of you, and it is not a grade Google gives — Google does not publish a score for your site. It turns a long list of checks into one number: how much of the basics is already in place, and how much is still missing.</p>
<p>The sample audit on the tool scores 60 out of 100, Grade C — a perfectly normal starting point for a real small-business site. The foundations are there and a handful of clear fixes are waiting. It does not mean the site is broken.</p>
<h4>Four areas that add up to 100</h4>
<p>The score is built from four areas. Each one is worth a different number of points, because some things matter more than others:</p>
<ul>
<li><strong>What Google reads on your page — 53 points.</strong> The biggest area, by far. Can Google find the page, read its words, understand what it is about? Titles, headings, descriptions and the words themselves live here.</li>
<li><strong>How quick and easy your site is to use — 14 points.</strong> Is the page safe to visit, readable on a phone, and easy for a real person to get around?</li>
<li><strong>The words on your page — 18 points.</strong> Does the page actually say what people search for, in words they would use?</li>
<li><strong>Links and trust — 15 points.</strong> Do other pages point to yours, and does your page give Google the labelled details — who you are, where you are, when you&#x27;re open — that help it trust what it reads?</li>
</ul>
<p>53 + 14 + 18 + 15 = 100. Every check inside an area is worth a few points. Fix something, and the points come back — the tool shows you the points each fix wins back, so you can see the number move before you lift a finger.</p>
<h4>What to fix first</h4>
<p>The tool already does this thinking for you. Each fix shows the points it wins back. The two free fixes in the sample are worth +6 and +8 points: about +14 together, taking the sample from 60 to about 74. That is the fastest way up.</p>
<p>Two rules of thumb if you are choosing yourself: start with the weakest area — if &quot;What Google reads on your page&quot; is your lowest area, that is where the most points are waiting — and start with what you can do today. A missing title beats a perfect link strategy you will get to next month. Quick wins first, big projects second.</p>
<p>And one honest note: the tool cannot measure everything. Real-visitor speed, for example, is not measured — your site has no real visitors yet, so there is no real speed to measure. A check the tool cannot run carries no points and takes none away.</p>
<h4>What the score is not</h4>
<ul>
<li><strong>It is not a promise.</strong> A higher score does not guarantee a higher place in Google. Google weighs many things, and it never publishes the exact recipe. The score tells you the basics are in place — that is what it is for.</li>
<li><strong>It is not a race.</strong> Chasing 100 for its own sake is a waste of a good afternoon. A site at 74 with clear, honest pages will do better than a site at 95 that reads like it was written for a machine. And it is not permanent: change something, run the audit again, and the score moves — fix, re-check, see it move.</li>
</ul>
<h4>One thing to try today</h4>
<p><strong>Fix your weakest area&#x27;s top fix — just one.</strong> Open your audit, look at the first free fix, and do it (or hand it to whoever built your site — the tool&#x27;s download tells them exactly what to change). Then run the audit again and watch the points come back.</p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100 — with the four areas, the points each fix wins back, and your two free fixes shown in full. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="beginner">
<summary><span class="learn-num" aria-hidden="true">3</span><span class="learn-sum"><span class="learn-tag">Beginner</span><span class="learn-title">Your title and description — the words Google shows</span><span class="learn-line">Choose the blue headline and the line underneath that earn the click in Google.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Beginner · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You search for something on Google and you see a list of blue headlines, each with a line or two underneath. You click one. You never think about where those words came from.</p>
<p>They came from the website itself — and for your site, you get to choose them. Most brand-new sites never do, so Google has to guess. This article is about the two most visible words on your whole site: your title and your description.</p>
<h4>The title is the headline in the search result</h4>
<p>Every page has a title, even if you never see it on the page itself. It lives in the page&#x27;s code, and Google usually uses it as the blue headline — the &quot;title link&quot; — in the search result. It is the first thing a searcher reads about you, and it decides, more than anything else, whether they click.</p>
<p>A good title is:</p>
<ul>
<li><strong>Unique to the page.</strong> Every page gets its own title. Two pages with the same title look like the same page to Google — and to people.</li>
<li><strong>Clear and accurate.</strong> It says what the page actually offers. If the page is about wedding cakes in Austin, the title should say so, not &quot;Welcome&quot; and not &quot;Home&quot;.</li>
<li><strong>Short enough to be read.</strong> Around 50–60 characters is the sweet spot, because longer titles get cut off in the results. Put the most important words near the start, so they survive even if the end is trimmed.</li>
<li><strong>Honest about who you are.</strong> It can include your business name and your town — those are exactly the words a local customer types.</li>
</ul>
<p>Bad titles are easy to spot: &quot;Home&quot;, &quot;Untitled&quot;, or the name of your website builder. If your title says nothing, Google will write one for you from the words on your page — and it will rarely be as good as one you wrote yourself.</p>
<h4>The description is the invitation underneath</h4>
<p>Under the blue headline, Google shows a short snippet — usually a line or two. That snippet often comes from your page&#x27;s own words, and sometimes from a short summary you write called the meta description. One or two sentences, unique to the page, saying the most relevant thing about it. Its job is not to rank you higher — its job is to earn the click. A person reading it should think: <em>this is the page I was looking for.</em></p>
<p>Write it for a person, not a machine. &quot;Fresh sourdough baked every morning in our Austin bakery. Order online or pick up before 10am.&quot; That is a description. A string of repeated keywords is not — and Google treats repeating words over and over as spam, so it hurts you twice: people don&#x27;t click, and Google doesn&#x27;t trust it.</p>
<h4>Why this matters more than it looks</h4>
<p>Your title and description are the only part of your site most searchers will ever see. A page can be wonderful and still get no visitors if its headline in Google says nothing. And the fix is free and takes minutes: open the page in your website builder, find the title and description fields (most builders call them &quot;SEO title&quot; and &quot;SEO description&quot;), and write them in plain words.</p>
<h4>One thing to try today</h4>
<p><strong>Rewrite the title and description of your homepage.</strong> Make the title say what you do and where, in under 60 characters — for example, &quot;Sunrise Bakery — fresh bread in Austin&quot;. Make the description one or two honest sentences about what a visitor gets. Then search for your business name in a few days and see what Google shows.</p>
<p class="learn-further"><em>Further reading: Google&#x27;s own starter guide — <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">Google Search Central, SEO Starter Guide</a>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It checks your title and description for you and shows you exactly what your page looks like in a Google result — before a real customer ever sees it. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="beginner">
<summary><span class="learn-num" aria-hidden="true">4</span><span class="learn-sum"><span class="learn-tag">Beginner</span><span class="learn-title">Headings that tell Google what your page is about</span><span class="learn-line">Turn a wall of text into an outline Google and your visitors can follow.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Beginner · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>Open any good book and you can tell what it is about from the chapter titles alone. A web page works the same way. Its headings are the chapter titles — for your visitors, and for Google.</p>
<p>Most new sites have one of two problems: no headings at all (one long wall of text), or headings used as decoration (big bold text that means nothing). Both waste the easiest win in SEO. This article shows you how headings actually work.</p>
<h4>Headings are an outline, not decoration</h4>
<p>Headings come in levels. Think of them like this:</p>
<ul>
<li><strong>One main heading (H1)</strong> — the title of the page. One per page, and it should say what the page is about. If your page is about wedding cakes, the H1 should say so.</li>
<li><strong>Section headings (H2)</strong> — the chapters. "Our flavours", "How to order", "Prices".</li>
<li><strong>Smaller headings (H3)</strong> — sections inside the chapters, only when you need them.</li>
</ul>
<p>That is the whole system. One H1, then H2s for the big sections, H3s inside them when a section needs breaking up. You do not need a magic number of headings, and Google does not count them looking for a perfect total — a clear order helps people (including people using screen readers) find their way around, and it helps Google understand the shape of your page.</p>
<h4>What headings do for Google</h4>
<p>Google reads your headings to learn what the page covers and how the ideas fit together. A page with a clear H1 and a few honest H2s is easy to understand: this page is about wedding cakes, and it covers flavours, ordering and prices. A page with no headings is a wall of words Google has to guess at. A page where every line is a heading is noise.</p>
<p>Headings also do something for your visitors that matters just as much: most people do not read a page top to bottom. They scan it. They read the headings, decide the page is for them, and then read the part they need. Good headings keep people on your page — and when visitors can find what they need quickly, they are more likely to call, order or book. That is the real payoff. The headings themselves simply make the page easy to understand, for people and for Google.</p>
<h4>How to write them</h4>
<ul>
<li><strong>Say what the section is about.</strong> "How to order" beats "Click here". "Our flavours" beats "Section 2".</li>
<li><strong>Use the words your customers use.</strong> If people search for "gluten-free birthday cake", a heading that says exactly that helps — but only if the section underneath really is about gluten-free birthday cakes.</li>
<li><strong>Don't stuff them.</strong> Repeating the same phrase in every heading is not clever; it reads badly, and Google treats keyword stuffing as spam. Write for a person first.</li>
<li><strong>Don't use headings just to make text big.</strong> In your website builder, big text and headings are different buttons. If text is big but means nothing, use the size control, not a heading — otherwise you are handing Google a chapter title that says nothing.</li>
</ul>
<p>One thing you don't need to worry about: the exact order and count of your headings. Google has said plainly it does not depend on an ideal number. Get the outline right and stop there.</p>
<h4>One thing to try today</h4>
<p><strong>Read your homepage's headings out loud, in order.</strong> Just the headings, nothing else. If a stranger could tell what your page is about and what each part covers, your headings are doing their job. If they can't — if the headings say "Welcome", "About" and "Click here" — rewrite them so each one names the section underneath it.</p>
<p class="learn-further"><em>Further reading: Google's own starter guide — <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">Google Search Central, SEO Starter Guide</a>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It checks your headings for you and tells you, in plain words, whether Google can tell what your page is about. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="beginner">
<summary><span class="learn-num" aria-hidden="true">5</span><span class="learn-sum"><span class="learn-tag">Beginner</span><span class="learn-title">Get Google to find you: Search Console and your sitemap</span><span class="learn-line">Set up Google&#x27;s free dashboard and check whether anything is hiding your site.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Beginner · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>&quot;I don&#x27;t know where to start&quot; is the most common thing new site owners say — and the honest answer is: start with Google&#x27;s own free tool, because it tells you what Google actually sees, instead of what you hope it sees.</p>
<p>That tool is called Google Search Console. It costs nothing, it asks for no card, and setting it up is the single most useful hour you will spend on your site this month.</p>
<h4>What Search Console does for you</h4>
<p>Search Console is Google&#x27;s free dashboard for site owners. It answers the questions that keep new owners awake:</p>
<ul>
<li><strong>Is my site in Google?</strong> The URL Inspection tool tells you whether a page is indexed, and which version Google picked to show.</li>
<li><strong>What are people searching to find me?</strong> It shows the actual search words bringing clicks, and which pages they land on.</li>
<li><strong>Is anything broken?</strong> It reports crawl errors, pages Google couldn&#x27;t read, and problems with how your site works on phones.</li>
<li><strong>How fast is my site for real visitors?</strong> Its Core Web Vitals report shows real-visitor speed, measured on real phones — not a lab guess.</li>
</ul>
<p>It is the difference between guessing and knowing. Without it, you are working blind. With it, every fix you make has a before and an after.</p>
<h4>Setting it up</h4>
<p>You verify that you own the site — usually by adding a small record to your domain settings (a &quot;Domain property&quot;) or by confirming a single address (a &quot;URL-prefix property&quot;). Your website builder or domain company will have a step-by-step guide, and it is a one-time job: once it is done, the data starts arriving within a few days. Start with two things: is my homepage indexed, and are there any errors?</p>
<h4>Your sitemap: a map, not a magic spell</h4>
<p>A sitemap is a simple file that lists the pages you care about, so Google can find them. It is optional — links are still the main way Google discovers pages — and many website builders create one for you automatically, usually at <code>yourwebsite.com/sitemap.xml</code>.</p>
<p>If you have one, submit it in Search Console: it takes a minute, and it tells Google &quot;these are the pages that matter&quot;. If you don&#x27;t have one, don&#x27;t panic — publish your pages, link to them, and Google will find them anyway. A sitemap helps Google be thorough; it does not make a bad page rank, and it never replaces having links pointing at your site.</p>
<h4>The file that can accidentally hide you: robots.txt</h4>
<p>There is one more file worth knowing about, because it is the classic reason a new site is invisible. Robots.txt is a small file that tells crawlers which parts of your site they are allowed to fetch. A wrong rule left over from building the site — &quot;don&#x27;t fetch anything&quot; — can hide your whole site from Google. If your site isn&#x27;t showing up at all, check this file first. (Our audit already checks it for you — it reads your robots.txt and tells you, in plain words, whether anything is blocked.)</p>
<h4>The habit that makes it work</h4>
<p>Check Search Console weekly, not daily. The data lags by a few days, and changes take weeks to show — checking every morning will only make you anxious. Once a week, look at three things: is anything new indexed, are there any new errors, and which search words brought visitors? Then fix one thing and wait.</p>
<h4>One thing to try today</h4>
<p><strong>Set up Search Console and submit your sitemap.</strong> If your builder made a sitemap for you, it takes minutes: verify your site, paste the sitemap address, done. If you get stuck on verification, your domain company&#x27;s help pages walk through it step by step — and once it is set up, it keeps working for you, free, forever.</p>
<p class="learn-further"><em>Further reading: Google&#x27;s own starter guide — <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">Google Search Central, SEO Starter Guide</a>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your page and your robots.txt the way Google does, and tells you in plain words whether anything is blocking you — before you even open Search Console. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="intermediate">
<summary><span class="learn-num" aria-hidden="true">6</span><span class="learn-sum"><span class="learn-tag">Intermediate</span><span class="learn-title">Words people search for — pick the ones you can win</span><span class="learn-line">Find the phrases customers actually type — and pick ones a new site can win.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Intermediate · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>No visitors. You know your site is good — but nobody is finding it. The usual reason is simple: your page is written in your words, and your customers are searching in theirs.</p>
<p>This article is about closing that gap: finding the words people actually type, and picking the ones a brand-new site can realistically win.</p>
<h4>Start with your customers' words, not yours</h4>
<p>An expert and a beginner search differently for the same thing. You might call it "artisanal sourdough"; your customer types "fresh bread near me" or "best bakery Austin". Both are looking for you. Only one of them will find you.</p>
<p>So start by thinking like a customer, not like an owner. What would someone type if they needed what you sell, but didn't know your name? Write down ten phrases. Ask a friend what they would type. Look at the questions people actually ask you in person or in messages — those are search phrases in disguise. The good news: you don't need to cover every variation. Google's language matching connects your page to many related searches even without the exact words — you need the <em>main</em> words right, not every word.</p>
<h4>Pick fights you can win</h4>
<p>Some words are unwinnable for a new site. "Bakery" on its own is fought over by huge chains with thousands of links. But a longer, more specific phrase — three words or more, like "gluten-free birthday cake Austin" — has less competition and a clearer intent: the person typing it knows exactly what they want, and there are fewer pages fighting for it. These longer phrases are called long-tail keywords, and they are the realistic target for a small site.</p>
<p>A practical test before you commit to a phrase: search it yourself and look at who is on page one. If the top results are pages from businesses like yours — small sites, not giants — with few links pointing at them, the phrase is usually winnable. If the whole first page is national brands, pick something more specific.</p>
<p>Free tools can help you judge: Google's own Keyword Planner shows how often a phrase is searched, and several free checkers show how hard it may be to rank. Keyword Planner lives inside a Google Ads account — the account is free to set up — rather than as a standalone tool, so look for it there. You don't need a paid tool to start. Volume, difficulty, and a quick look at who already ranks — that is enough.</p>
<h4>One page, one job</h4>
<p>Group your phrases by what the searcher wants — their intent — and give each group one page. Someone looking to learn, someone looking to buy, and someone looking for a place are three different people, even if they type similar words. Don't build a separate page for every near-identical phrase — one strong page can rank for dozens of related searches if it covers the topic well. Use the phrase in the title, in the main heading, and in the first few lines where you answer the question directly. After that, write naturally.</p>
<h4>What not to do</h4>
<ul>
<li><strong>Don't repeat the phrase over and over.</strong> Keyword stuffing — cramming the same words into every sentence — is against Google's spam rules, and it reads terribly. One natural use in the title, one in the heading, a few in the text: enough.</li>
<li><strong>Don't chase a magic word count.</strong> Content length alone does not matter for ranking. A focused page that answers the question beats a long repetitive one.</li>
</ul>
<h4>One thing to try today</h4>
<p><strong>Pick one phrase you can win.</strong> Take your best page, search three candidate phrases yourself, and look at page one. Choose the phrase where the top results look like businesses your size. Then rewrite that page's title and first paragraph around it — in your own words, answering the question a real customer would ask.</p>
<p class="learn-further"><em>Further reading: <a href="https://ahrefs.com/seo/seo-basics" target="_blank" rel="noopener">Ahrefs — SEO Basics for Beginners</a> and <a href="https://www.semrush.com/blog/how-can-i-start-seo-as-a-beginner/" target="_blank" rel="noopener">Semrush — How to Start SEO as a Beginner</a>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads the words on your page and tells you, in plain words, whether Google can tell what your page is about — and what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="intermediate">
<summary><span class="learn-num" aria-hidden="true">7</span><span class="learn-sum"><span class="learn-tag">Intermediate</span><span class="learn-title">Links that help, links that hurt</span><span class="learn-line">Earn links that build trust, and spot the ones that can hurt you.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Intermediate · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You've fixed your titles. Your headings are clear. Your site still gets no visitors. What's missing?</p>
<p>Often, it's links. Not because links are magic, but because they are how Google finds pages, decides which pages to trust, and how real people discover you. Here is which links help, which ones hurt, and how a brand-new site earns its first good ones.</p>
<h4>Two kinds of links, both matter</h4>
<p><strong>Links inside your own site.</strong> When one of your pages links to another, you guide visitors to the next thing they need, show Google how your pages fit together, and share trust from a stronger page to a newer one. When you publish something new, go back to two or three older, related pages and link to it. Use clickable words that describe where the link goes — "see our wedding cake flavours" says more than "click here".</p>
<p><strong>Links from other sites to yours — backlinks.</strong> When another site links to you, Google reads it as a vote of confidence: somebody else thought your page was worth pointing at. One link from a respected site in your topic matters more than many from unrelated or low-trust sites. Quality beats quantity, every time.</p>
<h4>How a new site earns its first links</h4>
<p>You don't buy them — buying low-quality links is one of the fastest ways to lose Google's trust. You earn them by making something worth linking to:</p>
<ul>
<li><strong>A genuinely useful guide.</strong> The page that answers a question better than anyone else in your town or trade gets linked to and shared.</li>
<li><strong>Something original.</strong> Fresh numbers, a small survey of your customers, a before-and-after — original facts are quotable, and quotable pages get links.</li>
<li><strong>A free tool or resource.</strong> A simple calculator, a checklist, a template — things other sites want to point their readers at.</li>
</ul>
<p>And the simplest one of all: tell people your site exists. Social media, community groups, your local chamber, a mention on a supplier's page — every real mention is a road Google can follow to you, and some become links.</p>
<p>One more thing worth knowing: even mentions of your business name with no link at all now help. Unlinked brand mentions can influence how often a brand appears in AI answers, so being talked about matters even when nobody links to you.</p>
<h4>Links that hurt</h4>
<ul>
<li><strong>Bought links.</strong> Paying for links from low-quality sites is a shortcut Google has spent years learning to spot. It can cost you more than it ever gains you.</li>
<li><strong>Links from sites you wouldn't trust.</strong> If you link out to a page you can't trust — and you still want to link — mark it <code>rel="nofollow"</code>, which asks search engines not to pass your trust to it. Google treats that mark as a hint, not an order, since 2019: it usually follows it, but it can choose not to. Links your own visitors post, in comments or forums, need a different mark: <code>rel="ugc"</code>, for user-generated content. And don't worry about Google's disavow tool — it is for sites with a pile of spammy links pointing at them, which a brand-new site almost never has.</li>
<li><strong>Broken links.</strong> A link from another site to a page that no longer exists helps nobody — if a good site links to a page you deleted, fixing that page (or pointing the old address at the new one) recovers a vote you already earned.</li>
</ul>
<h4>The slow truth about links</h4>
<p>Links are the slowest part of SEO and the most compounding. The longer you do it well, the better your chances get over time. There is no instant result here, and anyone selling you one is selling you a problem.</p>
<h4>One thing to try today</h4>
<p><strong>Add three internal links.</strong> Open your three most-visited (or most important) pages, and from each one link to one other page a visitor would genuinely want next — with clickable words that say where it goes. Then tell one real place about your site: a local group, a supplier, a community page. One link out in the world beats ten links you wish you had.</p>
<p class="learn-further"><em>Further reading: <a href="https://backlinko.com/link-building" target="_blank" rel="noopener">Backlinko — Link Building for SEO</a>, <a href="https://ahrefs.com/seo/seo-basics" target="_blank" rel="noopener">Ahrefs — SEO Basics for Beginners</a> and <a href="https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links" target="_blank" rel="noopener">Google — Qualify Outbound Links</a> (checked live 2026-12-16).</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. Its "Links and trust" area shows you, in plain words, what Google can already see about your links — and what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="professional">
<summary><span class="learn-num" aria-hidden="true">8</span><span class="learn-sum"><span class="learn-tag">Professional</span><span class="learn-title">Speed and phones: the checks that lose visitors</span><span class="learn-line">Why phones and speed decide whether a visit becomes a customer.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Professional · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>A customer finds you on Google, taps your site on their phone — and waits. Then they go back and tap your competitor instead.</p>
<p>Google reads your site on a phone first, and most of your visitors arrive on one. If your page is slow or awkward on a small screen, you lose the visit before your words get a chance.</p>
<h4>Google reads the phone version first</h4>
<p>Google uses the mobile version of your site for indexing and ranking — mobile-first indexing. The easiest way to get this right is responsive design: the same page, on the same address, laid out to fit any screen. No separate mobile site to maintain.</p>
<p>One rule matters above all: the mobile page must have the same content as the desktop page — same words, images and headings. Don't hide main content behind taps a crawler won't perform. Text must be readable without zooming, and buttons big enough to tap with a thumb.</p>
<h4>Speed, measured the way visitors feel it</h4>
<p>Google measures real visits with three numbers called Core Web Vitals — real people on real phones, not lab guesses:</p>
<ul>
<li><strong>How fast the main content appears (LCP).</strong> Good is 2.5 seconds or less; over 4 seconds is poor. This is the "is anything happening?" number.</li>
<li><strong>How fast the page reacts (INP).</strong> When someone taps, clicks or types, how quickly does it respond? Good is 200 milliseconds or less; over 500 is poor.</li>
<li><strong>How much the page jumps while loading (CLS).</strong> Text that shifts under your thumb just as you tap it. Good is 0.1 or less; over 0.25 is poor.</li>
</ul>
<p>A page passes when at least 75% of visits are good — phones and computers judged separately. Check your numbers free in PageSpeed Insights (real-visitor data plus a lab test, phone and desktop tabs kept separate); Search Console has a Core Web Vitals report too.</p>
<p>One catch for a brand-new site: the real-visitor part needs visitors first. It covers the last 28 days of Chrome visits, and a site with no traffic yet shows nothing there. That is normal, not a fault. Until visitors arrive, use the lab test — the same checks on a simulated phone.</p>
<h4>The usual culprits on a small-business site</h4>
<p>Most slow sites are slow for a handful of reasons: oversized images (a 4,000-pixel phone photo shown in a 400-pixel slot — resize to the size shown, use WebP where your builder allows it); the top image loading last (your main image should load first — lazy-load the ones further down instead); heavy scripts and embeds (every widget and chat box adds weight — keep what earns its place); and no reserved space for images and banners, which makes the page jump.</p>
<h4>Speed is a floor, not a race — and honesty about what we measure</h4>
<p>Two honest notes. First, Google says it always tries to show the most relevant content even if the page experience isn't great. Speed won't save a page nobody wants, and a slow page with the best answer can still rank. But between two similar pages, the faster, more usable one has the edge — and is far more likely to turn a visit into a call or a sale.</p>
<p>Second, our own audit does not measure your real speed. Your site has no real visitors yet, so there is no real speed to measure — and we say so plainly, rather than inventing a number. The score's "quick and easy to use" area measures what can honestly be seen — safety, phone layout, readability — and carries no fake speed points. When visitors start arriving, check your real speed free in PageSpeed Insights.</p>
<h4>One thing to try today</h4>
<p><strong>Open your site on your phone, on mobile data — not Wi-Fi — and count.</strong> Count the seconds until you can read the main words, and notice whether anything jumps while it loads. Then open PageSpeed Insights, paste your link, and read the phone tab. If the real-visitor section is blank, you have no visitors yet — read the lab result instead. If one image is doing most of the damage, resize it: that single fix is the most common speed win on a small site.</p>
<p class="learn-further"><em>Further reading: <a href="https://ahrefs.com/seo/seo-basics" target="_blank" rel="noopener">Ahrefs — SEO Basics for Beginners</a> and Google's own starter guide — <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">Google Search Central, SEO Starter Guide</a>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It checks how quick and easy your site is to use on a phone and tells you, in plain words, what to fix first — and it never pretends to measure what it can't. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="professional">
<summary><span class="learn-num" aria-hidden="true">9</span><span class="learn-sum"><span class="learn-tag">Professional</span><span class="learn-title">Can AI assistants find you?</span><span class="learn-line">How AI answers pick businesses to name — and how to be one of them.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Professional · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>People don't only search on Google any more. They ask a chatbot: "find me a bakery near me that does gluten-free birthday cakes." The assistant searches, reads a few pages, and answers, naming two or three businesses.</p>
<p>Was yours one of them? If AI assistants can't see your site, new customers never hear your name.</p>
<h4>How an AI answer is made</h4>
<p>An AI assistant doesn't know your business. When someone asks, it searches an index, reads the best pages it finds, then writes an answer citing a few of them, called grounding. To be cited, yours has to pass three gates:</p>
<ol>
<li><strong>Access — can the assistant's crawler fetch your page?</strong> Each company runs its own crawlers for search: OAI-SearchBot (ChatGPT search), Claude-SearchBot, PerplexityBot. Your robots.txt file, the same file from article 5, decides whether they are allowed in. If it blocks them, you cannot be cited.</li>
<li><strong>Index — is your page in the index the assistant searches?</strong> The page must be indexed and eligible to show, with its important words in the plain HTML the server sends. Googlebot renders JavaScript, so script-loaded content can still reach Google Search, but AI search crawlers generally read the served HTML only, so words that appear only after a script runs may be invisible to them.</li>
<li><strong>Selection — is your answer better than the others?</strong> Does your page give a better answer than the competing pages? The ordinary quality rules decide: specific facts, real numbers, a reputation beyond your own site.</li>
</ol>
<h4>Training crawlers are a different choice</h4>
<p>The crawlers that <em>train</em> AI models are different from the crawlers that <em>search</em> for answers. GPTBot, ClaudeBot and Google-Extended collect training data; OAI-SearchBot, Claude-SearchBot and PerplexityBot build the index that answers use. Each obeys its own robots.txt rule: refusing to be training data and wanting to be quoted in answers are two separate decisions. Don't block everything in one stroke and hide yourself from the answers too.</p>
<p>One split worth knowing: blocking Google-Extended stops Google using your pages to train its Gemini models, but it does not affect your Google Search ranking, Google says so itself.</p>
<h4>A shared training opt-out is coming in 2027 — with a trap inside it</h4>
<p>In October 2026 Google announced one shared AI training control in robots.txt, aiming for 2027: a single setting telling every AI company at once not to use your pages for training. The trap is Google-Extended. Switch on the shared opt-out without naming Google-Extended separately, and Google reads it as if you had blocked Google-Extended too, which can also remove your pages from grounding in Gemini Apps. Don't copy a block list from the internet: name Google-Extended on its own line if you want training blocked but answers kept.</p>
<h4>What actually gets you cited</h4>
<p>There is no shortcut file or special markup that gets you cited: anyone selling you one is selling you a wish. What works:</p>
<ul>
<li><strong>Let the AI search crawlers in.</strong> Check your robots.txt and make sure OAI-SearchBot, Claude-SearchBot and PerplexityBot are allowed.</li>
<li><strong>Keep your facts in the plain HTML.</strong> Prices, hours, address and services that only appear after a script runs may never be seen.</li>
<li><strong>Answer questions directly, with specific facts and numbers.</strong> "We bake 40 loaves every morning and sell out by 10am" is citable. "We are passionate about bread" is not.</li>
<li><strong>Build mentions beyond your own site.</strong> AI tools cite forums, LinkedIn, YouTube, review sites and local listings heavily.</li>
</ul>
<p>A file called llms.txt, a list of your key pages written for AI tools, is a community proposal, not a web standard. Google put it bluntly in its guide update of 2 December 2026: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them." Only some AI tools read it, and it replaces neither robots.txt nor your sitemap. It will not get you cited on its own.</p>
<h4>One thing to try today</h4>
<p><strong>Check your robots.txt for the three AI search crawlers.</strong> Open <code>yourwebsite.com/robots.txt</code> and look for OAI-SearchBot, Claude-SearchBot and PerplexityBot. If any of them is blocked, ask whoever built your site to let the search crawlers in while keeping your training rules.</p>
<p class="learn-further"><em>Further reading: <a href="https://www.semrush.com/blog/how-can-i-start-seo-as-a-beginner/" target="_blank" rel="noopener">Semrush — How to Start SEO as a Beginner</a> and <a href="https://www.searchenginejournal.com/seo/learn-seo/" target="_blank" rel="noopener">Search Engine Journal — Learn SEO</a>, <a href="https://developers.google.com/search/blog/2026/10/ai-training-control" target="_blank" rel="noopener">Google-AI-training-control</a> and <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">Google-AI-features-guide</a>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check for your score out of 100. It reads your robots.txt and tells you, in plain words, whether AI assistants can reach your page and what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="beginner">
<summary><span class="learn-num" aria-hidden="true">10</span><span class="learn-sum"><span class="learn-tag">Beginner</span><span class="learn-title">Your first 5 pages: which ones Google needs to see</span><span class="learn-line">Which pages Google actually needs to see — five pages do almost all the work for a new site.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Beginner · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You launched your website. Maybe it has three pages, maybe thirty. Which pages does Google actually need to see — and which ones are just getting in the way?</p>
<p>The honest answer is smaller than you think. Google finds most new pages by following links, and it only keeps the ones that answer a real search. Five pages do almost all the work for a brand-new small business.</p>
<h4>1. Your homepage — what you do, and where</h4>
<p>This is the page most people land on first, and the one Google meets first. In one screen it should answer three questions: what do you do, who is it for, and where are you? A bakery homepage that says "Fresh bread baked every morning in Austin" does the job. One that says "Welcome to our website" does not.</p>
<p>Give the homepage its own title and description (see article 3), one clear main heading, and links to the four pages below.</p>
<h4>2. Your services page — the page that answers the search</h4>
<p>People do not search for your business name. They search for what they need: "wedding cakes near me", "plumber in Austin", "hair salon open Sunday". Your services page is built to answer that search. One clear page that lists what you offer, with a short section for each service, is enough to start. Give each service group its own page later, when you have real words to put on it — never build a separate page for every near-identical phrase.</p>
<p>Say what the service is, who it is for, what it costs, and how to book.</p>
<h4>3. Your about page — why a stranger should trust you</h4>
<p>Nobody buys from a website they do not trust, and a brand-new site starts with zero trust. Your about page is where you earn the first bit of it. Who you are, how long you have done this, what you care about doing well, and a photo of the real person or the real shop. Not a life story — a few honest paragraphs.</p>
<p>This page rarely brings visitors from Google directly. Its job is different: when someone does arrive, it is the page that turns a click into a call.</p>
<h4>4. Your contact page — how to reach you, in one place</h4>
<p>Your name, address, phone number and hours, written exactly the same way they appear everywhere else online — your Google Business Profile, your social pages, any directory. Those matching mentions are called citations, and when they disagree, Google trusts you less. One page with the correct details, kept up to date, beats the same details scattered and half-wrong across five places.</p>
<p>Add a simple way to reach you: a phone number people can tap, a WhatsApp button, or a short form.</p>
<h4>5. Your area page — the places you serve</h4>
<p>If your customers come from one town, say so on your site — in plain words, on a real page. A page that names the town or area you serve, the services you offer there, and how to reach you is one of the most useful pages a local business can publish. It matches the searches people actually type.</p>
<p>If you serve several towns, start with one page for your home town. Add more only when each one has something real to say — a copied page with the town name swapped is not a new page, it is the same page twice.</p>
<h4>The pages Google does not need</h4>
<p>Keep the rest out of Google's way. Thank-you pages after a form, login and admin pages, test pages and old drafts have no business in search results. Keep them out with a <code>noindex</code> tag or a password — blocking a page in robots.txt alone does not guarantee it stays out of results.</p>
<p>Link your five pages together: your homepage links to the other four, and each of those links back home. Those internal links are how Google discovers your pages.</p>
<h4>One thing to try today</h4>
<p><strong>Write down your five pages, then check each one exists and is linked from your homepage.</strong> Five good pages, all connected, beat twenty pages Google never found.</p>
<p class="learn-further"><em>Sources: Google Search Central, SEO Starter Guide; Moz, Beginner's Guide to SEO; Semrush Blog, How to Start SEO as a Beginner. Full notes in <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It checks your title, headings and links for you and tells you, in plain words, whether Google can tell what each page is about. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="beginner">
<summary><span class="learn-num" aria-hidden="true">11</span><span class="learn-sum"><span class="learn-tag">Beginner</span><span class="learn-title">Your first week with a new website: what to do, day by day</span><span class="learn-line">One small thing a day, in the right order — what to do in your first week live.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Beginner · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>Your website is live. Nobody is visiting. That is normal — every site starts at zero. The first week is when the habits that bring traffic get set: one small thing a day, in the right order.</p>
<p>Here is the week. Each day takes under an hour.</p>
<h4>Day 1 — Can Google see you at all?</h4>
<p>Before anything else, check the basics. Search Google for <code>site:yourwebsite.com</code> — if your pages appear, Google has found you. If nothing appears, do not panic and do not rebuild the site: check for a technical blocker first. The classic one is a robots.txt file left over from building the site that tells crawlers "do not fetch anything". Check it on your phone too — Google reads the mobile version first.</p>
<h4>Day 2 — Your homepage title and description</h4>
<p>Write the two most visible words on your whole site: the title Google shows as the blue headline, and the one or two sentences underneath it. Say what you do and where, in plain words, in under 60 characters. Do the same for your main services page. (How to write them: article 3.)</p>
<h4>Day 3 — Headings that make sense out loud</h4>
<p>Read your homepage's headings out loud, in order, and nothing else. If a stranger could tell what the page is about from those headings alone, they are doing their job. One main heading that says what the page is about, then section headings that name each part. Fix any heading that says "Welcome", "About" or "Click here". (The full guide: article 4.)</p>
<h4>Day 4 — Set up Search Console and your sitemap</h4>
<p>Search Console is Google's free tool for site owners. It tells you whether your pages are in Google, which search words bring visitors, and what is broken. Verify that you own the site — your builder or domain company has a step-by-step guide — then submit your sitemap if your builder made one (usually at <code>yourwebsite.com/sitemap.xml</code>). The data takes a few days to arrive. (The full guide: article 5.)</p>
<h4>Day 5 — Your Google Business Profile</h4>
<p>If customers find you on a map, this matters as much as your website — and it is free. Claim and verify your Google Business Profile, then fill it in completely: your real business name exactly as on your site, your address, your hours, the category that fits your main service best, and a few real photos. Check that your name, address and phone number match your website exactly. Google ranks local results on relevance, distance and prominence. Never add keywords to your business name: that breaks Google's rules and can get the profile suspended.</p>
<h4>Day 6 — Tell people the site exists</h4>
<p>Google mostly finds new pages through links — and the first links come from you telling people. Put your address on your social profiles, your WhatsApp business profile, your email signature and your business cards. Post once, in plain words, saying what you do and where. Ask two or three people you know to link to you or share the post. Google's own guide lists promotion and word of mouth as normal ways a new site gets discovered.</p>
<h4>Day 7 — Check, write it down, then wait</h4>
<p>Run the audit and write down your score. Check Search Console once: is your homepage in Google yet, and are there any errors? Fix one thing — the top fix, not all of them — then stop checking daily. Data lags by a few days, and Google says some changes show in hours and others take months. Judge a change after a few weeks, not a weekend.</p>
<p>That is the whole week. Nothing in it costs money or needs an expert. And nothing in it will bring a flood of visitors tomorrow — anyone who promises that is selling you something. What it does is put your site where Google can find it, understand it and show it, and where a visitor who arrives can trust it enough to call.</p>
<h4>One thing to try today</h4>
<p><strong>Do today's step only — whichever day you are on.</strong> If you have just launched, that is Day 1: search <code>site:yourwebsite.com</code> and check your site on your phone. One step a day, in order, beats a weekend of everything at once.</p>
<p class="learn-further"><em>Sources: Google Search Central, SEO Starter Guide; Google Business Profile Help. Full notes in <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your page the way Google does and tells you, in plain words, what to fix first — and it is free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="seo-101">
<summary><span class="learn-num" aria-hidden="true">12</span><span class="learn-sum"><span class="learn-tag">SEO 101</span><span class="learn-title">What is SEO, really? — in plain words</span><span class="learn-line">What those three letters mean, in plain words — before you spend a cent.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>SEO 101 · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You built a website. Nobody visits it. Someone told you that you need "SEO" — then quoted a monthly price, or sold you a course, or told you to stuff your pages with keywords.</p>
<p>Before you spend a cent, know what those three letters mean. SEO is not a magic trick, and it is not a product you buy. It is ordinary work that makes your site easier for Google to understand — and easier for a real person to choose.</p>
<h4>The one-sentence answer</h4>
<p>SEO stands for search engine optimisation. In plain words: it is the work of helping search engines understand your content, and helping people decide to visit your site from a search result.</p>
<p>That is Google's own definition, from its SEO Starter Guide. Notice what it does not say: not "tricking Google", not "buying a place at the top". Just understanding, and deciding.</p>
<h4>Think of it like a street of shops</h4>
<p>Imagine your website is a shop, and Google is a local who recommends shops to visitors. Asked "where can I get my bike fixed near here?", the local thinks about which shops they know, which ones clearly do bike repairs, and which ones other people recommend.</p>
<p>SEO is everything you do so the local knows your shop exists, understands what it does, and trusts it enough to recommend it. Three jobs:</p>
<p><strong>1. Make your pages clear — on-page SEO.</strong> Say what you do in words your customers actually use: a clear title, honest headings, a short description, words that answer the question the visitor typed. This is the biggest part of the work, and the part you control most.</p>
<p><strong>2. Make your site easy to reach — technical SEO.</strong> Google has to find your pages, read them, and open them on a phone without trouble. If a page is blocked, broken, or unreadable on a phone, no amount of good writing saves it.</p>
<p><strong>3. Earn a good reputation — off-page SEO.</strong> Other sites linking to yours, customers leaving reviews, your name appearing next to trusted businesses. You cannot buy this honestly — you earn it by being worth mentioning.</p>
<p>That three-part split is how the big guides describe it — Semrush's beginner guide uses exactly those three words. Every SEO job fits into one of the three.</p>
<h4>What SEO is not</h4>
<p>This matters more than the definition, because most wasted SEO money goes to things it is not.</p>
<p><strong>It is not paying Google.</strong> You cannot pay Google for a better place in the free results. Ads are a different thing — labelled, and gone the moment you stop paying.</p>
<p><strong>It is not a secret trick.</strong> Google's guide says plainly there are no secrets that automatically rank a site first. Anyone selling a secret method is selling a story. Following Google's Search Essentials makes your site eligible to appear; SEO is the work of improving how well it shows up after that.</p>
<p><strong>It is not stuffing keywords.</strong> Repeating the same words over and over is against Google's spam rules and tiring to read. Google's language matching connects your page to many searches even without the exact words.</p>
<p><strong>It is not a one-time job.</strong> You do not "do SEO" once and finish. Google, Moz, Semrush — all say the same thing: it is ongoing work, and the longer you do it well, the better your chances.</p>
<h4>Why this matters before you spend anything</h4>
<p>Most new site owners meet SEO as a sales pitch first and an explanation second. Knowing the three jobs changes the conversation. When someone offers you SEO, ask which of the three they are doing, what exactly will change on your site, and how you will know it worked. If they cannot answer in plain words, they are selling confidence, not SEO.</p>
<h4>One thing to try today</h4>
<p><strong>Describe your business in one sentence, the way a customer would say it</strong> — not your slogan, the words a customer would type. "A bakery in Austin that makes birthday cakes." Write it down. That sentence is the seed of your SEO: it belongs in your page title, in your first heading, and in the first lines of your page.</p>
<p class="learn-further"><em>Sources: Google Search Central, <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">SEO Starter Guide</a>; Semrush, <a href="https://www.semrush.com/blog/how-can-i-start-seo-as-a-beginner/" target="_blank" rel="noopener">How to Start SEO as a Beginner</a>; Moz, Beginner's Guide to SEO (moz.com → Learn SEO); Ahrefs, <a href="https://ahrefs.com/seo/seo-basics" target="_blank" rel="noopener">SEO Basics for Beginners</a>. Checked 2026-12-16.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your page the way Google does and tells you, in plain words, what Google can already see — and what it can't. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="seo-101">
<summary><span class="learn-num" aria-hidden="true">13</span><span class="learn-sum"><span class="learn-tag">SEO 101</span><span class="learn-title">How long does SEO take — honestly</span><span class="learn-line">Nobody can give you a date — but here is the shape of the wait.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>SEO 101 · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>"How long until I get customers from Google?"</p>
<p>It is the first question every new site owner asks, and the honest answer is one nobody selling SEO wants to give: nobody can give you a date. What we can give you is the shape of the wait: "how long does SEO take" is three different questions.</p>
<h4>Clock one: being found — days to weeks</h4>
<p>Before anything else, Google has to find your site and read it. This is the fastest clock: Google says crawling a page you ask it to look at again can take a few days to a few weeks, and a brand-new site should expect the same wait.</p>
<p>Watch it yourself: search Google for <code>site:yourwebsite.com</code>. The day your pages show up, clock one is done. If nothing shows after a few weeks, something is blocking Google — a wrong setting, a broken page — and that is worth fixing first.</p>
<h4>Clock two: showing up for a search — weeks to months</h4>
<p>Being in Google is not the same as being seen. Your page must also earn a place in the results — where the wait gets long, and most new pages never arrive.</p>
<p>The clearest public numbers come from Ahrefs, which runs its own web crawler. In a May 2025 study it tracked one million new pages for a year: only 1.74% reached Google's top 10 for any keyword; in a second sample of two million pages with real content, 6.11%.</p>
<p>The same study found nearly three quarters of top-10 pages were over three years old, and the average page in first place was about five years old. New pages can rank — but they compete against pages that earned trust over years.</p>
<p>So aim at the searches you can win: specific, low-competition questions — "emergency plumber in your town" — not the broad words the big sites own. That is where a new site's first wins live, usually within a few months.</p>
<h4>Clock three: steady traffic and customers — months</h4>
<p>Turning appearances into regular visitors is slower still. Google says that for a whole site, it can take several months for its systems to learn and confirm the site is producing helpful content — sometimes not until the next big update of its systems.</p>
<p>Google once said four months to a year, in its guide for owners hiring an SEO. It removed that range in June 2026 and now gives no single number — but the shape still holds: months, not days.</p>
<h4>What sets the speed</h4>
<p>Three things matter most: how specific your target is — a question few sites answer well can rank in weeks, a broad word with big brands on page one can take a year or more, if ever; whether Google has recrawled the page yet — nothing counts until it has; and how trusted your site already is — a new domain has no links and no history, so it sits at the slow end of every estimate.</p>
<p>Google's advice: wait a few weeks before judging a change — not every change produces a visible effect.</p>
<h4>Watch the milestones, not the calendar</h4>
<p>Instead of asking "is it working yet?", watch the steps in order: are your pages in Google at all (the <code>site:</code> check)? In Google Search Console — Google's free tool for site owners — are they starting to appear in searches, even far down the list? Then: are people clicking? Then: are they calling, booking, buying? Indexed, then seen, then clicked, then customers. If the first step is happening, the work is working.</p>
<p>One warning: anyone who promises the top of Google in a week is promising something Google says no one can promise. A promise of speed is the clearest sign to walk away.</p>
<h4>One thing to try today</h4>
<p><strong>Set up Google Search Console and check it once a week.</strong> It is free, and it shows you where you are on the three clocks: which pages Google has found, which searches your pages appear in, and how many clicks they get. Write down this week's numbers, compare in a month. That comparison — not a promise from anyone — is how you will know your SEO is working.</p>
<p class="learn-further"><em>Sources: Google Search Central, <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">SEO Starter Guide</a>; Google Search Central, recrawling and core-update guidance, checked Dec 2026; Ahrefs, "How Long Does It Take to Rank in Google?" by Patrick Stox, May 2025; Google Search Console Help, "About Search Console data".</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your page the way Google does and tells you, in plain words, what Google can already see — and what it can't. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="intermediate">
<summary><span class="learn-num" aria-hidden="true">14</span><span class="learn-sum"><span class="learn-tag">Intermediate</span><span class="learn-title">Why your pages aren&#x27;t showing up — and the 5-minute check that tells you</span><span class="learn-line">A five-minute check that tells you which of the three problems you have.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Intermediate · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>Your website is live. You type your business name into Google — nothing. A page you published last week — still nothing. It feels broken. Usually it isn't: Google hasn't found your site yet, a setting is hiding it, or Google has found it but ranks it too low to see. A five-minute check tells you which, and each one has a different fix.</p>
<h4>The check: search for site:yourdomain.com</h4>
<p>Open Google and type <code>site:</code> followed by your website address, with no space — for example, <code>site:sunrisebakery.example</code> (use your real domain). This shows only the pages Google already has from your site.</p>
<p>There are three possible answers:</p>
<p><strong>Nothing at all.</strong> Google has no record of your site — an indexing problem. Google hasn't found you, or something is blocking it.</p>
<p><strong>Some pages show up, but not the one you care about.</strong> Google knows your site but hasn't taken that page yet — new pages take longer than the home page.</p>
<p><strong>Your pages show up here, but never in a normal search.</strong> Google has your pages but ranks them too low for anyone to see — a different job: better titles, words and links. Article 6 covers picking words you can win.</p>
<p>Do this check before you change anything — fixing the wrong problem wastes weeks.</p>
<h4>Why a new site doesn't show up</h4>
<p>Google says it plainly: it can take a few weeks to notice a new site, and small sites sometimes get missed altogether. That is normal, not a punishment. The usual reasons:</p>
<ul>
<li><strong>Nothing links to you yet.</strong> Google finds most new pages by following links from pages it already knows. A site nobody has linked to is one Google may never stumble across — telling people your site exists (Article 7) is part of the fix.</li>
<li><strong>A setting left over from building the site.</strong> Builders hide a site while it is being built, and the switch doesn't always flip back: WordPress has a "Discourage search engines from indexing this site" checkbox, a Shopify store with its password page still on hides every page, and a robots.txt file that says <code>Disallow: /</code> blocks the whole site.</li>
<li><strong>Google hit a wall.</strong> If your site asks visitors to log in, or blocks Google somehow, Google can't read it. A quick test: open your site in a private or incognito browser window, logged out. If you can't see it, neither can Google.</li>
</ul>
<h4>What to do about it</h4>
<ol>
<li><strong>Check the hide setting.</strong> In your website builder, search the settings for "search engines", "visibility" or "password". Turn off anything that hides the site, and save.</li>
<li><strong>Check robots.txt.</strong> Open yourwebsite.com/robots.txt in a browser. If it says <code>Disallow: /</code> with nothing after it, your whole site is blocked — remove that line, or ask whoever built the site to.</li>
<li><strong>Tell Google directly.</strong> Add your site to Google Search Console (free), send it your sitemap, and ask it to look at your home page.</li>
<li><strong>Get one real link.</strong> A link from any real page Google already knows — a supplier's site, a directory, a social profile — gives Google a road to your site.</li>
<li><strong>Then wait.</strong> This is the hard part. A page you ask Google to look at is typically indexed within a day or so, up to a week or two. Google's own engineers put typical discovery at about 20 hours and indexing at about an hour and a half — but the slowest cases run to weeks, and a brand-new site can simply take a few weeks to be fully noticed. If Search Console says "Discovered – currently not indexed", Google knows the page exists and hasn't got to it yet: link to it from your other pages and wait.</li>
</ol>
<h4>One thing to try today</h4>
<p><strong>Run the <code>site:</code> search right now</strong> and write down which of the three answers you got. That one answer tells you whether to fix a setting, tell Google about your site, or work on ranking. Don't guess. Check.</p>
<p class="learn-further"><em>Further reading: <a href="https://support.google.com/webmasters/answer/34397" target="_blank" rel="noopener">Google Search Central — Get your website on Google</a> (checked live 2026-12-16) and <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">Google — SEO Starter Guide</a>. Timing figures: Gary Illyes, Google, at Search Central Live, Barcelona, 2 Oct 2026 — <a href="https://weareroast.com/news/google-search-central-live-deep-dive-barcelona-day-3-recap/" target="_blank" rel="noopener">ROAST Day 3 recap</a> (2 Oct 2026); <a href="https://www.searchenginejournal.com/google-crawling-indexing-recovery-timing-ranges/591829/" target="_blank" rel="noopener">Search Engine Journal</a> (4 Oct 2026); <a href="https://www.seroundtable.com/google-crawling-indexing-serving-data-42225.html" target="_blank" rel="noopener">Search Engine Roundtable</a> (5 Oct 2026), checked live 2026-12-16. "Discovered – currently not indexed" is Search Console's own wording.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your page and tells you, in plain words, whether Google can find and understand it — and what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="intermediate">
<summary><span class="learn-num" aria-hidden="true">15</span><span class="learn-sum"><span class="learn-tag">Intermediate</span><span class="learn-title">Internal links: the free fix most new sites miss</span><span class="learn-line">The free fix most new sites miss — links from your pages to your pages.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Intermediate · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You published ten pages. Google knows two. Your home page gets a few visitors; your best page — the one that actually explains what you sell — gets none. The pages are good. Nothing connects them.</p>
<p>That connection is internal links: links from one page on your site to another page on your site. They cost nothing, take minutes to add, and most new sites barely use them. Here is what they do, and three habits that make them work.</p>
<h4>Why links inside your site matter</h4>
<p><strong>They are how Google finds your pages.</strong> Google discovers new pages mostly by following links — Google says the vast majority of new pages it finds each day are found through links. A page that no other page links to is called an orphan page, and Google may never find it at all. Every page on your site should be reachable by at least one link.</p>
<p><strong>They share trust from strong pages to new ones.</strong> A page Google already knows and trusts can lift the pages it links to. Your home page is usually your strongest page, and a link from it to a new page tells Google the new page matters.</p>
<p><strong>They guide real visitors.</strong> A visitor reading about wedding cakes who finds a link to your flavours and prices stays and moves towards buying. A visitor who hits a dead end leaves. Internal links are the paths through your site — without them, every page is a dead end.</p>
<h4>The three habits</h4>
<p><strong>1. Link every new page from two or three older ones.</strong> When you publish something new, go back to two or three older, related pages and add a link to it — your services page to each service, your birthday-cake post to your cake menu. This one habit alone stops pages being orphans.</p>
<p><strong>2. Use words that say where the link goes.</strong> The clickable words — the anchor text — should describe the destination: "see our wedding cake flavours" tells Google and your visitor what is on the other side. "Click here" tells them nothing. Google uses those words to understand what the linked page is about, so write them for a human who is deciding whether to click.</p>
<p><strong>3. Link from your strongest pages to the pages that need visitors.</strong> Look at the pages people already visit — usually your home page and your most popular pages — and link from them to the important pages that get no traffic. Don't link everything to your home page; it already has the attention. Spend it on the pages that need it.</p>
<h4>A five-minute audit of your own links</h4>
<p>Open your home page and start clicking. Can you reach every page on your site by following links? List your pages — your builder or sitemap shows them — and check each one has at least one link pointing at it. The ones with none are your orphans: link to them today, from the most related page you have.</p>
<p>Then check the words. Read your links out loud: if most of them say "click here", "read more" or "this page", rewrite them so they say what the visitor will find.</p>
<h4>What not to do</h4>
<ul>
<li><strong>Don't link every word.</strong> A page covered in links is hard to read and helps nobody. Link where a real visitor would genuinely want to go next.</li>
<li><strong>Don't build a page for every near-identical phrase.</strong> One strong page that covers a topic well can rank for dozens of related searches. Link to that one page instead of splitting the topic across five thin ones.</li>
<li><strong>Don't forget the menu.</strong> Your navigation is internal linking too. If a page matters, it should be reachable from the menu or from a page the menu reaches — not buried where only you know it is.</li>
</ul>
<h4>One thing to try today</h4>
<p><strong>Rescue one orphan page.</strong> Pick the most important page on your site that gets no visitors. Add a link to it from your home page and from two older, related pages, using clickable words that say what the page is. Three links, five minutes — and Google now has three roads to a page it may never have found.</p>
<p class="learn-further"><em>Further reading: <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">Google — SEO Starter Guide</a>, <a href="https://ahrefs.com/seo/seo-basics" target="_blank" rel="noopener">Ahrefs — SEO Basics for Beginners</a>, and Moz — The Beginner's Guide to SEO (find it at moz.com under Learn SEO).</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. Its "Links and trust" area shows you, in plain words, what Google can already see about your links — and what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="professional">
<summary><span class="learn-num" aria-hidden="true">16</span><span class="learn-sum"><span class="learn-tag">Professional</span><span class="learn-title">Core Web Vitals in plain words — what they are and when to worry</span><span class="learn-line">What LCP, INP and CLS measure — and when a new site should worry.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Professional · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You ran a speed test, got a middling number, and a report full of letters: LCP, INP, CLS. It reads like a warning. But is it one? For a brand-new site with no visitors yet, probably not. Here is what those letters measure, and when they deserve your time.</p>
<h4>Three questions your visitors ask without knowing it</h4>
<p>Core Web Vitals are three measurements Google takes from real visits, not a lab simulation. Each answers a question every visitor asks silently:</p>
<ul>
<li><strong>Is anything happening yet? (LCP.)</strong> How long until the biggest thing on screen, usually the main photo, appears. Good is 2.5 seconds or less; over 4 seconds is poor.</li>
<li><strong>Does it react when I tap? (INP.)</strong> When someone taps a button or a form field, how long until the page visibly responds. Good is 200 milliseconds or less; over 500 is poor.</li>
<li><strong>Does it stay still while I read it? (CLS.)</strong> How much the page jumps as it loads: text sliding down, a button moving just as your thumb reaches it. Good is 0.1 or less; over 0.25 is poor. It is a score, not a time.</li>
</ul>
<h4>The 75% rule: it is not an average</h4>
<p>Google does not average your visits. It lines them up from slowest to fastest and looks at the one three-quarters of the way along, the 75th percentile. A page passes only when that visit is good on all three numbers, phones and computers judged separately. In plain words: three out of four visits have to feel good.</p>
<h4>Real visits versus the lab test</h4>
<p>Real-visitor data comes from Chrome users visiting your site over the last 28 days. This is the data Google actually judges, but it needs visitors first: a brand-new site shows nothing here, and that is normal, not a fault. The lab test runs your page once on a simulated phone: a snapshot, not the verdict, but good enough to find the big problems on a new site. PageSpeed Insights shows you both, on separate phone and desktop tabs.</p>
<h4>So when should you worry?</h4>
<p><strong>Not yet, if your site is brand new.</strong> With no visitors, nobody is waiting on your page. Google says it always tries to show the most relevant content even if the page experience isn't great. A slow page with the best answer can still rank; speed will not save a page nobody wants. Spend your first weeks on being found at all: indexed, with a clear title and words your customers search for. Fix only the obvious faults and move on.</p>
<p><strong>Start paying attention when visitors arrive.</strong> Between two pages with similar answers, the faster, steadier one has the edge, and it is far more likely to turn a visit into a call or a sale. Worry first about the worst number, not all three, then re-check. Chasing a perfect score is a job for later, or for someone you pay once the site earns.</p>
<h4>What usually fixes them</h4>
<p>The same short list cures most small sites: resize images to the size shown (a 4,000-pixel phone photo in a 400-pixel slot is the classic LCP killer); let the main image load first and lazy-load the rest; give images and banners reserved space so nothing jumps; cut heavy scripts that block the page from reacting. One fix at a time, re-test after each.</p>
<p>One honest note: SEO Quick Check does not measure your real Core Web Vitals. A site with no visitors has no real speed to measure, and we say so on the page instead of inventing a number. The audit checks the groundwork, safety, phone layout, readability, so the page is ready when visitors arrive.</p>
<h4>One thing to try today</h4>
<p><strong>Run PageSpeed Insights on your home page and read only the phone tab.</strong> If the real-visitor section is blank, there are no visitors yet, so read the lab result. If one number is poor, fix the single most likely cause, usually one oversized image, and run the test again.</p>
<p class="learn-further"><em>Sources: Google web.dev, Core Web Vitals thresholds (LCP 2.5s / 4s, INP 200ms / 500ms, CLS 0.1 / 0.25, 75th percentile, mobile and desktop separately; INP replaced FID in March 2024). Further reading: <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">Google Search Central, SEO Starter Guide</a> and <a href="https://ahrefs.com/seo/seo-basics" target="_blank" rel="noopener">Ahrefs — SEO Basics for Beginners</a>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It checks the groundwork your speed depends on, phone layout, readability, safety, and tells you what to fix first, in plain words. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="professional">
<summary><span class="learn-num" aria-hidden="true">17</span><span class="learn-sum"><span class="learn-tag">Professional</span><span class="learn-title">When to hire help with SEO — and what to ask before you pay anyone</span><span class="learn-line">When paying for SEO is worth it, and how to tell good help from a costly mistake.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Professional · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>Sooner or later the emails arrive: "We found problems with your website. We can get you to #1 on Google." Some are honest. Some are not. The question is when it is worth paying for, and how to tell good help from an expensive mistake.</p>
<h4>Start with Google's own answer: you can probably do it yourself</h4>
<p>Google's own hiring guide says it plainly: if you run a small local business, you can probably do much of the work yourself. The basics are in articles 1 to 9. More time than money? Spend time.</p>
<p>Hiring makes sense when one of these is true: <strong>you are redesigning or launching</strong>, because fixing it later costs far more; <strong>you have no time, but the business can pay</strong>, because SEO is weekly work; <strong>you are stuck on something technical</strong>, a site Google cannot read or a sudden drop in traffic; or <strong>your market is crowded</strong>, ten dentists in one city cannot.</p>
<h4>The interview: six questions before you pay anyone</h4>
<p>Google publishes its own list of questions to ask. Ask them all in one call, and judge the answers, not the pitch:</p>
<ol>
<li><strong>"Can you show me examples of your previous work, for a business like mine?"</strong> Real businesses and clients you can call.</li>
<li><strong>"Do you follow Google Search Essentials?"</strong> That is Google's own rulebook. A good answer cites the documentation.</li>
<li><strong>"What results do you expect, in what timeframe, and how do you measure success?"</strong> Expect months, not days. Measure success in calls, visits and enquiries, not rankings.</li>
<li><strong>"What is your experience in my trade and my town?"</strong> Local SEO is local.</li>
<li><strong>"Will you tell me about every change you make, and why?"</strong> Get a plain list of each change. If the method is a secret, walk away.</li>
<li><strong>"What exactly is included, and what does it cost?"</strong> Get the scope in writing: what work, how often you hear from them, how you can leave. Check references first.</li>
</ol>
<p>One rule from Google: for a first audit, grant read-only Search Console access, never write access.</p>
<h4>Five red flags: any one of them means find someone else</h4>
<ul>
<li><strong>A guaranteed #1 ranking.</strong> Google's own words: "No one can guarantee a #1 ranking on Google." If they promise first place, find someone else.</li>
<li><strong>Cold emails out of the blue.</strong> Google: "Be wary of SEO firms and web consultants or agencies that email you out of the blue."</li>
<li><strong>A secret method.</strong> "Be careful if a company is secretive or won't clearly explain what they intend to do." You are responsible for what they do to your site.</li>
<li><strong>Paying Google for a ranking.</strong> Google never accepts money to include or rank sites in search results, and advertising with Google has no effect on organic results.</li>
<li><strong>Thousands of links, overnight.</strong> Links bought in bulk break Google's spam rules and can push your site down, not up.</li>
</ul>
<h4>What does it actually cost?</h4>
<p>Prices vary widely, so treat every figure as a benchmark, not a quote. The largest published survey, Ahrefs' poll of 439 providers, found the most common monthly retainer was $501 to $1,000 a month, with local SEO for one location averaging about $1,550. The survey was first published Dec 2023 and updated Aug 2024, so treat it as a benchmark, and expect lower prices outside the US and UK. Get a written quote listing exactly what is included, for how long, and what happens if you stop.</p>
<h4>How to judge whether it is working</h4>
<p>Give it time. Judge after a few weeks at the earliest, and expect real movement over months. Watch the numbers that pay, enquiries, calls, bookings, visits from search, in Search Console. If the only report you ever get is a ranking screenshot, you are paying for a picture, not for customers. Keep your own access.</p>
<h4>One thing to try today</h4>
<p><strong>Run the free audit first, and take the two free fixes.</strong> Before you pay anyone, know what is wrong with your site: paste your link into SEO Quick Check, read your score and your two free fixes, and fix them. Then, if you still want help, you know what you need.</p>
<p class="learn-further"><em>Sources: Google Search Central, "Do you need an SEO?" Ahrefs' survey of 439 SEO providers on typical monthly retainers. Further reading: <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener">Google, Do you need an SEO?</a> and <a href="https://grovant.co/resources/seo-prices" target="_blank" rel="noopener">SEO prices in 2026, survey summary</a>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It tells you what is wrong and what to fix. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="local">
<summary><span class="learn-num" aria-hidden="true">18</span><span class="learn-sum"><span class="learn-tag">Local business</span><span class="learn-title">Google Business Profile: the free listing that brings local customers</span><span class="learn-line">The free listing Google shows on Search and Maps — claim it first.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Local business · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>Someone in your town types "bakery near me" into Google. Before any website, a box appears: a map, three businesses, their hours, their star ratings. Those three did not pay to be there. They have a Google Business Profile — a free listing Google shows on Search and Maps. If your business is not in that box, those customers never see you. They call one of the three names they can see.</p>
<h4>What it actually is</h4>
<p>It is Google's listing for your business — your name, what you do, where you are, when you are open, your phone number, your photos, your reviews. It is what appears on Google Maps and in local searches. Your website is separate: the profile links to it, but it is not your website, and no website can replace it. It costs nothing. Google's help page says: "You can add or claim your business at no charge."</p>
<h4>First: claim it, then prove you own it</h4>
<p>Your business may already have a listing — Google creates them from public information. Search for your business name and your town on Google Maps. If a listing exists and nobody has claimed it, you will see "Claim this business". Tap it, then "Manage now", and follow the steps. If no listing exists, add your business at business.google.com/add.</p>
<p>Claiming starts the process; verifying is what makes you the owner. Until you are verified, you cannot edit most of the profile or reply to reviews. Google decides which verification method to offer you: usually a code by phone, text or email, a video of your premises, a live video call, or a postcard with a code. After you finish, Google reviews your information, usually within five business days, and a new profile can take up to 30 days to show up consistently.</p>
<p>One warning: in recent US samples, around one in seven listings on Maps was still unclaimed, and an unclaimed listing cannot be corrected. Wrong hours, a wrong number: they sit there until you claim it.</p>
<h4>Then: fill it in completely, and tell the truth</h4>
<p>Google says complete, accurate information makes a business more likely to show up. Work through the profile in this order:</p>
<ul>
<li><strong>Your real name.</strong> The name on your sign and your website — exactly that, nothing added. Extra words can get the profile suspended.</li>
<li><strong>Your category.</strong> Pick the most specific one that fits what you mainly do. "Bakery" beats "Food shop".</li>
<li><strong>Address or service area.</strong> Full address if customers come to you; the towns you serve if you go to them.</li>
<li><strong>Hours, including holidays.</strong> Wrong hours lose customers: they drive over, find you closed, and leave a one-star review.</li>
<li><strong>Phone, website, services, photos.</strong> What you offer, in your customers' words, with real photos.</li>
</ul>
<p>Keep your name, address and phone number identical everywhere — your website, social profiles, any directory. Mismatches weaken Google's trust.</p>
<h4>Reviews: ask for them, reply to them, never fake them</h4>
<p>More reviews and positive ratings can help your local ranking, Google says, and reviews are what customers read before they choose. The only honest way to get them is to ask satisfied customers after the job is done, while they are still happy: "would you mind leaving us a Google review?" Reply to every review, good and bad. Never buy reviews and never write fake ones: Google removes fake reviews and can put a warning on your profile.</p>
<h4>What the profile cannot do</h4>
<p>Google is blunt: "There's no way to request or pay for a better local ranking on Google." A complete, verified, well-reviewed profile makes you eligible to be shown; it does not buy you the top spot. The profile alone is not enough — it needs your website behind it, saying the same things (article 19).</p>
<h4>One thing to try today</h4>
<p><strong>Search for your business on Google Maps right now.</strong> If a listing shows "Claim this business", claim it — free, and the most valuable five minutes in local SEO. If no listing appears, add your business at business.google.com/add.</p>
<p class="learn-further"><em>Further reading: <a href="https://support.google.com/business/answer/2911778" target="_blank" rel="noopener">Google Business Profile Help — Add or claim your Business Profile</a>, <a href="https://support.google.com/business/answer/7107242" target="_blank" rel="noopener">Verify your business on Google</a> and <a href="https://support.google.com/business/answer/7091" target="_blank" rel="noopener">Tips to improve your local ranking on Google</a>. The unclaimed-listing figure comes from 2026 US samples (InQik; LeadMerlin) reported in our Hour 20 research.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your page and tells you, in plain words, whether Google can see who you are, where you are and when you are open — and what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="local">
<summary><span class="learn-num" aria-hidden="true">19</span><span class="learn-sum"><span class="learn-tag">Local business</span><span class="learn-title">Getting found in your town: local SEO for a brand-new business</span><span class="learn-line">Getting found in your town — the free things first.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Local business · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You just launched your website. You search for what you do — "plumber in Austin" — and you are nowhere. A new business has no history for Google — no reviews, no links, no mentions. Local SEO is giving Google that evidence, free things first.</p>
<h4>How Google chooses who shows up locally</h4>
<p>A local search shows two things: a map box, and the usual web results underneath. The map box is decided by your Google Business Profile (article 18). The web results are decided by your website.</p>
<p>Google says local results rest on three factors: relevance, distance and prominence. Relevance is how well you match the search. Distance is how far you are from the searcher. Prominence is how well known you are — links and reviews count. Distance you cannot change; the rest works on the other two. And Google is clear: "There's no way to request or pay for a better local ranking on Google."</p>
<h4>Step 1: claim your Google Business Profile</h4>
<p>Do this first: it is free, it appears on the map, and no website can replace it. Find your business on Google Maps, claim or add it, and verify you own it. Fill in your name, category, address or service area, hours, phone and website, and add real photos. How-to: article 18.</p>
<h4>Step 2: make your website say where you are</h4>
<p>If your website never mentions your town, Google cannot show you for searches there. Most new business sites make this mistake: beautiful pages that could belong anywhere on earth. Put your town and trade where Google reads first: your homepage title ("Sunrise Bakery — artisan bakery in Austin"), your headings, and your first paragraph. Put your address and phone number on every page, usually in the footer. If you serve several towns, give each important service its own page, in your customers' words: "emergency plumber in Austin" is a page; one line under "our services" is not.</p>
<h4>Step 3: keep your details identical everywhere</h4>
<p>Your name, address and phone should match exactly on your website, your Business Profile, your social profiles and every directory. These matching mentions are called citations; Google compares them: if your website says one phone number and a directory says another, Google trusts both a little less. Check once, fix every mismatch, and use the same format everywhere. If you go to customers, hide your home address and list your service area instead.</p>
<h4>Step 4: label your business details for Google</h4>
<p>Add a small block of code telling Google, in its own language, who you are, where you are and when you are open. It is called LocalBusiness structured data, and Google asks for only two pieces: name and address. Add your phone, hours and towns served if you can. It brings no traffic and guarantees no special result; it makes you eligible, and helps Google trust that your site and profile describe the same real business. Our audit checks whether this code is present and readable — if it is broken, Google cannot read it.</p>
<h4>Step 5: earn reviews and mentions, one at a time</h4>
<p>Prominence is the slowest factor to build — it cannot be bought honestly. Ask every happy customer for a Google review — the same short ask every time. Reply to each review you get. Get listed in the one or two directories that matter in your trade, with the same details. Skip the shortcuts: no fake address or second profile, no extra words in your business name, no bought reviews. The first two break Google's guidelines and get profiles suspended; bought reviews get removed, and a caught profile carries a warning every future customer can see. Expect weeks, not days: a new profile can take up to 30 days to show up, Google says.</p>
<h4>One thing to try today</h4>
<p><strong>Search "[your trade] in [your town]" and write down what you see.</strong> Who is in the map box? Does your website appear at all? If your profile is missing or unclaimed, that is your first job (article 18). If your profile exists but your site never mentions your town, fix the homepage title first.</p>
<p class="learn-further"><em>Further reading: <a href="https://support.google.com/business/answer/7091" target="_blank" rel="noopener">Google Business Profile Help — Tips to improve your local ranking on Google</a>, <a href="https://support.google.com/business/answer/2911778" target="_blank" rel="noopener">Add or claim your Business Profile</a> and <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener">Google Search Central — SEO Starter Guide</a>. The "up to 30 days" figure is Google's own wording.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It tells you, in plain words, whether Google can read who you are, where you are, when you are open. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="professional">
<summary><span class="learn-num" aria-hidden="true">20</span><span class="learn-sum"><span class="learn-tag">Professional</span><span class="learn-title">Will ChatGPT recommend my business? How to check — and what actually helps</span><span class="learn-line">How to check properly — and what actually helps you get cited.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Professional · about 5 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You heard it from another owner: "A customer told me ChatGPT picked my shop." Now you want to know whether it would pick yours. Ask ChatGPT the same question twice, though, and you can get two different answers.</p>
<p>So one check tells you almost nothing.</p>
<h4>Why one question is a coin toss</h4>
<p>ChatGPT does not look up a fixed list of the best businesses. It searches, reads a few pages, and writes an answer — and the pages it picks change from one run to the next.</p>
<p>SparkToro and Gumshoe tested this: 600 volunteers ran 12 prompts through ChatGPT, Claude and Google's AI answers 2,961 times in late 2025. The same list twice came up less than 1 time in 100; the same list in the same order, less than 1 in 1,000. They estimated one prompt needs about 100 runs to pin your visibility within 10 points.</p>
<p>Daily tracking agrees. First Page Digital followed 2,549 questions daily for a month in late 2026: ChatGPT cited only about half of the previous day's sites for the same question. Over the month, a typical question drew on 43 different sites — about 6 on any one day.</p>
<p>One check is a coin toss. The job is asking again and again over weeks.</p>
<h4>How to check properly</h4>
<p>You do not need a paid tool. You need a notebook and ten minutes a week.</p>
<ol>
<li><strong>Write three questions a real customer would ask</strong> — the way a person types it: "where can I get a gluten-free birthday cake in Austin this weekend?"</li>
<li><strong>Ask each one in ChatGPT, Perplexity and Gemini.</strong> They do not cite the same pages: only about 11% of the sites ChatGPT cites also show up in Perplexity's.</li>
<li><strong>Ask the same questions again next week — and the week after.</strong> Keep a tally: out of ten asks, how many times was your business named? That is your visibility — a rate, not a yes or no.</li>
<li><strong>Note what it said about you.</strong> Did it get your hours, address and prices right? A wrong fact is worse than no mention.</li>
</ol>
<p>Do this for a month before you judge anything. A brand-new site with no traffic almost certainly is not cited yet. That is normal — it is the starting line.</p>
<h4>What actually helps</h4>
<p>There is no trick that makes ChatGPT quote your site. What helps is the same work that helps on Google.</p>
<ul>
<li><strong>Let the AI search crawlers in.</strong> ChatGPT search uses OAI-SearchBot, Claude uses Claude-SearchBot, Perplexity uses PerplexityBot. Your robots.txt file decides whether they may fetch your pages — if it blocks them, you cannot be cited. (The training crawlers, GPTBot and ClaudeBot, are a separate decision.)</li>
<li><strong>Put your facts in the plain page.</strong> Prices, hours, address and services need to be in the HTML the server sends — not only appearing after a script runs. Assistants read the served page without running scripts.</li>
<li><strong>Answer directly, with specific facts and numbers.</strong> "We bake 40 loaves every morning and sell out by 10am" is citable. "We are passionate about bread" is not.</li>
<li><strong>Be mentioned beyond your own website.</strong> AI tools cite forums, LinkedIn, YouTube, review sites and local listings heavily. A business other people talk about is easier to trust than one that exists only on its own site.</li>
</ul>
<p>One more honest note: a file called llms.txt — a list of your key pages, written for AI tools — is a community proposal, not a web standard. Google says it does not use it, and only some AI tools read it. It will not get you cited on its own — get the basics right first.</p>
<h4>One thing to try today</h4>
<p><strong>Ask ChatGPT the question your best customer would ask — then write the answer down.</strong> That starts your tally. Ask again next week, and the week after. After a month you will know whether assistants are starting to name you.</p>
<p class="learn-further"><em>Sources: SparkToro and Gumshoe prompt study, Nov–Dec 2025; PromptWatch glossary on AI answer volatility (First Page Digital daily tracking, Oct–Nov 2026); Profound / Zian on ChatGPT–Perplexity citation overlap (about 11%); Google Search Central guide to generative AI features. Full source notes: <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your robots.txt and tells you, in plain words, whether AI assistants can reach your page — and what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="beginner">
<summary><span class="learn-num" aria-hidden="true">21</span><span class="learn-sum"><span class="learn-tag">Beginner</span><span class="learn-title">7 mistakes every new website makes (and how to fix each one in minutes)</span><span class="learn-line">Check these seven mistakes first — every fix takes minutes.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>Beginner · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You published your website and… nothing. Before you pay for ads or an expert, check these seven mistakes — every new site makes at least one, and every fix takes minutes.</p>
<h4>1. You are still telling Google "don't show me"</h4>
<p>A "do not index" switch is on while the builder works — and nobody turns it off. Until then, Google never shows you.</p>
<p><strong>Check it:</strong> search Google for <code>site:yourwebsite.com</code> — nothing? Start here, view a page's source for <code>noindex</code>, or ask your host whether the server sends an <code>X-Robots-Tag: noindex</code> header.</p>
<p><strong>Fix it (5 minutes):</strong> turn off "discourage search engines" in your builder's settings and remove the <code>noindex</code> tag — one setting, not a rebuild. If the block is a server header your page does not contain, ask your host to remove the <code>X-Robots-Tag: noindex</code> header — it is set on the server, not in your page.</p>
<h4>2. Every page is called "Home" — or has no title at all</h4>
<p>The title is the headline Google shows. If every page is "Home", or has no title, Google has nothing to show — and nobody clicks.</p>
<p><strong>Check it:</strong> the browser tab is each page's title — "Home", "Untitled" or your builder's name means fix it.</p>
<p><strong>Fix it (2 minutes per page):</strong> give each page its own title: what it offers, then business name and town. "Gluten-free birthday cakes — Sunrise Bakery, Austin" beats "Home".</p>
<h4>3. No description under the title</h4>
<p>Under the title in search results sits a short description. Never wrote one? Google picks a random piece of your page — your menu, or a cookie notice.</p>
<p><strong>Check it:</strong> search your business name on Google — what sits under your link? Nonsense means no description.</p>
<p><strong>Fix it (2 minutes per page):</strong> write a sentence or two on what the page offers and why to click: "Fresh sourdough baked every morning in Austin. Order online or pick up before 10am."</p>
<h4>4. Your images have no description</h4>
<p>Google cannot see a photo — it reads its alt text. Without it, a photo called <code>IMG_4829.jpg</code> tells Google nothing, and a person who cannot see the image hears nothing.</p>
<p><strong>Check it:</strong> click an image in your builder and find its alt text — empty, or still the file name, means missing.</p>
<p><strong>Fix it (1 minute per image):</strong> describe the image plainly — "Chocolate birthday cake with candles on a wooden table" — start with homepage and service pages.</p>
<h4>5. No sitemap — and Search Console never opened</h4>
<p>A sitemap lists the pages you care about for Google; Search Console is Google's free tool that says if it found them. Most new owners set up neither.</p>
<p><strong>Check it:</strong> open <code>yourwebsite.com/sitemap.xml</code> — a list of your pages means you have one. Ever opened Google Search Console? If not, you have never checked.</p>
<p><strong>Fix it (10 minutes):</strong> most builders create a sitemap automatically — check your builder's help pages — then add your site to Search Console and submit it. Free — and it tells you what Google found.</p>
<h4>6. Google cannot tell where you are</h4>
<p>If customers come to you — a bakery, a salon, a plumber — Google needs your town, address and hours. Without them, no "near me" search finds you.</p>
<p><strong>Check it:</strong> read your homepage as a stranger: town, address, hours? Then check Google Maps — do you appear?</p>
<p><strong>Fix it (10 minutes):</strong> put town, address and hours on your homepage and contact page in plain text, not only inside a photo. Then claim your free Google Business Profile with the same details, keeping name, address and phone identical.</p>
<h4>7. Your pages link to nowhere — and some links are broken</h4>
<p>Google finds new pages by following links — if yours never link to each other, Google may never find the ones past your homepage.</p>
<p><strong>Check it:</strong> click every link in your menu and pages — do they all work, and does each page link to at least one other? A page nothing links to is an orphan Google may never find.</p>
<p><strong>Fix it (5 minutes):</strong> fix or remove every broken link, then add one link per page to another of your pages — two or three is plenty.</p>
<h4>One thing to try today</h4>
<p><strong>Search Google for <code>site:yourwebsite.com</code>.</strong> If your pages appear, you are in the index — the rest is how well you show up. If nothing appears, start with mistake 1, the "don't show me" switch: nothing else matters until Google can see you.</p>
<p class="learn-further"><em>Sources: Google SEO Starter Guide (developers.google.com/search/docs/fundamentals/seo-starter-guide); Google Search Central on sitemaps, Search Console and keeping content out of results; Moz Beginner's Guide to SEO; Ahrefs SEO Basics and 20 Easy SEO Tips; Semrush beginner guide. Full source notes: <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check for your score out of 100. It checks titles, descriptions, images and sitemap in plain words — and tells you what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<h3 class="learn-group">New — December 2026</h3>
<details class="learn-card" data-level="new">
<summary><span class="learn-num" aria-hidden="true">22</span><span class="learn-sum"><span class="learn-tag">New</span><span class="learn-title">Google just changed its rankings — what to do (and what not to do)</span><span class="learn-line">If your traffic moved in December, Google may have moved the ground — what to do, and what not to do.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>New · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>If your traffic moved in December, it might not be anything you did. Google has been changing how it ranks pages since 2 December — and only said so today, 16 December. If you spent two weeks wondering what broke, the answer may be: nothing. Google moved the ground under you.</p>
<h4>What happened</h4>
<p>Google released its December 2026 core update on 2 December 2026, worldwide and in every language. It only confirmed the release on 16 December, on its Search Status Dashboard — two weeks after the update started. The rollout may take up to three weeks, so it should finish around 23 December.</p>
<p>It is the fourth core update of 2026, after March, May and November. Google announced it on 24 November: it focuses on ranking relevant content — including longer, more complex questions — and better results for people with personalisation on.</p>
<p>A smaller update ran inside it: the December spam update, 8–9 December. If your traffic moved on those two days, that may be the spam update, not the core one.</p>
<h4>What a core update actually is</h4>
<p>A core update is a broad change to how Google ranks pages — not a penalty, and not aimed at one type of site. Google says a drop after a core update does not necessarily mean something is wrong with a page.</p>
<p>Google's example is a list of the best restaurants. If new restaurants open, some old favourites move down the list — not because they got worse, but because the list changed. Your page can drop for the same reason: Google now rates other pages as more useful. Nothing about your site broke.</p>
<h4>What not to do</h4>
<p>Do not rebuild your site, rewrite pages in a panic, or pay someone to "fix" a drop while it is still rolling out. Rankings are still moving, and a page that looks down today may be back up when the rollout finishes. Changes you make now are changes you make blind.</p>
<p>Google's advice is to wait. Wait at least a full week after it finishes, then compare that week with the week before it started — 25 November to 1 December. Only then do you know what actually changed. Fixing a page that was never broken is how a small dip becomes a real problem.</p>
<h4>How to check whether it hit you</h4>
<p>When the rollout is over, open Google Search Console and go to the Performance report. Compare the week after the update finished with the week before it started. Look at Pages first, then Queries, to see which pages and searches moved.</p>
<p>First, mark the dates. Search Console lets you add notes to your charts: mark 2 December for the core update, and 8 and 9 December for the spam update. A drop that started before 2 December has another cause — check your own changes in the same weeks first. One warning: the week before covers Thanksgiving and Black Friday in the US, so if your site sells anything, that week will look odd.</p>
<h4>What to improve, once the dust settles</h4>
<p>If pages did drop, improve the ones that lost the most clicks. People now type full questions with several conditions into Google, not just two or three words. A page that answers the whole question clearly — what it is, what it costs, how long it takes, who it is for — is better placed than a page that answers only part of it. Thin pages and copied text tend to do badly in core updates. Nothing here rewards a trick — it rewards the page that answers the question properly.</p>
<h4>If your site is brand new, this probably is not your problem</h4>
<p>A brand-new site with no visitors has nothing for an update to move — there are no rankings to lose. Your job is the same as last week: get Google to find your pages, give each page a clear job, and give it time.</p>
<h4>One thing to try today</h4>
<p><strong>Open Search Console and mark the three dates — 2 December, 8 December and 9 December — then close it.</strong> That is the whole job for now. When the rollout finishes, come back, wait a week, and compare.</p>
<p class="learn-further"><em>Further reading: Google Search Status Dashboard, December 2026 core update (released 2 December, confirmed 16 December 2026); Search Engine Journal, "Google's December Core Update Rolling Out. It Started On Dec. 2", 16 December 2026. Full source notes: <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It checks the basics a core update judges — your title, headings, words and links — and shows you, in plain words, what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="new">
<summary><span class="learn-num" aria-hidden="true">23</span><span class="learn-sum"><span class="learn-tag">New</span><span class="learn-title">Google has already announced its next update — what to do before January</span><span class="learn-line">January's update is already announced — the one useful job to do before it starts.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>New · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>Google's December update is still rolling out — and Google has already announced the next one. On 16 December, while the December 2026 core update was still moving rankings, Google posted a new entry on its Search Status Dashboard: a January 2027 core update, coming next month. That sounds like two storms in a row. It is not.</p>
<h4>What happened</h4>
<p>On 16 December, Google preannounced the January 2027 core update on its Search Status Dashboard. The entry says it "focuses on improving how our systems evaluate content, including freshness, especially when people ask longer, more complex questions." It applies everywhere Google Search runs.</p>
<p>There is no start date yet, no rollout length, and the update is not live — Google has only said it will be released in January 2027. Checked 17 December: still only preannounced. One update tracker is showing it as rolling out, because it reads the dashboard entry's date as a start date; the entry itself says only that it is scheduled for January 2027. December's was preannounced the same way, about a week before it started, so January could start with a few days' warning.</p>
<p>December's update is still rolling out. It started on 2 December, and the dashboard says it may take up to three weeks — about 23 December. Search Central put the finish a little later, between 23 and 30 December. Either way, December may not finish before January begins.</p>
<h4>Two updates, one measuring problem</h4>
<p>Google's advice: wait at least a full week after an update finishes, then compare that week with the week before it started. If December finishes on 23 December, the week after is Christmas week; if it finishes on the 30th, it runs into January — when the next update may be starting.</p>
<p>So do not expect a clean reading of what December did. If your traffic moves in January, you will not know at first which of the three caused it. Mark the dates in Search Console — 2 December, 8 and 9 December for the spam update, and the January start date when Google posts it — and leave the measuring until both updates are done.</p>
<h4>What "freshness" actually means</h4>
<p>Freshness is the one new word in January's announcement. Google already favours newer results when the question calls for it — its guide calls this "query deserves freshness". A review of a film that just opened should be new; a page about how to fix a tap need not be.</p>
<p>That does not mean rewriting every page, or stamping a new date on old pages. A page whose answer never changes does not get better by looking newer. A page whose answer does change — prices, opening times, what is new this year — gets worse when it goes stale. Changing a date without changing the facts is exactly what a freshness update is built to see through.</p>
<h4>What to do before January</h4>
<p>First, do nothing because of the announcement. The update is not live, and there is nothing to fix yet. December's is still moving rankings, so any change you make now is a change you make blind.</p>
<p>Second, do the one job freshness rewards. Pick your five most important pages and read each one for a fact that has gone stale: a price, a date, a "new for 2025" line, a dead link. Fix the facts and say when you updated the page.</p>
<p>Third, answer the whole question. People type full questions into Google now, not just two or three words. A page that answers the whole question — what it is, what it costs, how long it takes, who it is for — is better placed than one that answers only part of it.</p>
<h4>If your site is brand new, this is not your problem</h4>
<p>A brand-new site with no visitors has no rankings for an update to move. Your job is the same: get Google to find your pages and give each page a clear job.</p>
<h4>One thing to try today</h4>
<p><strong>Open your five most important pages and find one out-of-date fact on each — then fix the fact, not the date.</strong> That is the job for now. When January's update starts, come back and compare a week after it finishes.</p>
<p class="learn-further"><em>Further reading: Google Search Status Dashboard, January 2027 core update (preannounced 16 December 2026); Search Engine Journal, "Google Announces January Core Update With December's Still Rolling Out", 16 December 2026. Full source notes: <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It checks the basics both updates judge — your title, headings, words and links — and shows you, in plain words, what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="new">
<summary><span class="learn-num" aria-hidden="true">24</span><span class="learn-sum"><span class="learn-tag">New</span><span class="learn-title">How to get into Google's AI answers — Google's own advice</span><span class="learn-line">Google's own advice on AI answers: no secret rulebook, and the five tips that matter.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>New · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>If you have ever asked Google a question and read the AI answer at the top, you have probably wondered how a page gets in there. On 1 December 2026, Google answered that itself. Danny Sullivan, who speaks for Google's search team, wrote a post on the Google Search Central blog called "How to be heard within the AI search conversation", and the next day Google updated its official guide to optimising for generative AI features. This is what it says — in plain words.</p>
<h4>The one sentence that matters</h4>
<p>AI Overviews and AI Mode — the AI answers inside Google Search — are built on the same core ranking and quality systems as regular Search. That is Google's own sentence, and the most useful one in the post. It means there is no separate rulebook for AI search: the SEO guidance of past years still applies. A page that is good for regular search can be picked for an AI answer. A page that is not — hard to find, thin, copied — will not be picked either.</p>
<p>So if someone offers to sell you "AI optimisation" as a separate service with secret rules, check it against that sentence. Google says the rules are the same ones.</p>
<h4>The five tips</h4>
<p>Google gives five things to do. None needs a tool, a plugin or a payment.</p>
<p>First, publish content that shows your own expertise or experience — something only you could write because you did the work. Unique, in Google's word, not commodity.</p>
<p>Second, add high-quality images and video alongside your text — your own photos, not stock. A picture of your actual work, your actual shop, your actual product.</p>
<p>Third, be present where your topic is discussed — on social and video platforms. Not to drop links, but to join the conversation where your customers already are.</p>
<p>Fourth, take part in discussions about your field authentically — answer questions properly, in full.</p>
<p>Fifth, give your audience a way to follow your site. Google has merged its old Preferred Sources and Follows into Favorites, so people can choose the sites they want to hear from.</p>
<p>None of that is a trick. It is the same advice as the rest of this course: be findable, be specific, be real.</p>
<h4>Two numbers worth knowing</h4>
<p>Google gives two numbers. The average AI Mode search is about three times longer than a traditional search, and one in five uses voice, images or documents — someone speaking a question, or showing a photo, instead of typing words.</p>
<p>People ask full questions, sometimes out loud, sometimes with a picture. A page that answers a full question in plain words — what it is, what it costs, how long it takes, who it is for — is the kind an AI answer can quote. A page built around two or three keywords is not.</p>
<h4>What does not work</h4>
<p>Google's guide says this plainly, and it is worth quoting exactly: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them."</p>
<p>So there is no special file that gets you cited — no llms.txt, no AI-only markup, no magic format. Anyone selling you one is selling you a file Google ignores. The guide says the same about every special format: creating it neither helps nor harms your place in Google Search.</p>
<h4>One more thing Google added</h4>
<p>Since 1 December, Search Console shows how your YouTube, Instagram, TikTok and X content performs in Google's generative AI features. If you post there, it is worth a look.</p>
<h4>If your site is brand new, start with being found</h4>
<p>AI answers quote pages that are already indexed and trusted. A brand-new site's first job is still to be found at all — get Google to read your pages, give each page a clear job, and give it time.</p>
<h4>One thing to try today</h4>
<p><strong>Pick one page and add one thing only you could add: a photo of your own work, or one sentence from your own experience.</strong> That is the whole job for now. Then leave it alone and let Google find it.</p>
<p class="learn-further"><em>Further reading: Google Search Central Blog, "How to be heard within the AI search conversation", 1 December 2026; Google Search Central, "Optimizing your website for generative AI features on Google Search" (updated 2 December 2026). Full source notes: <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It checks the basics AI answers are built on — your title, headings, words and links — and shows you, in plain words, what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="new">
<summary><span class="learn-num" aria-hidden="true">25</span><span class="learn-sum"><span class="learn-tag">New</span><span class="learn-title">Your site looks live — but Google can't see it</span><span class="learn-line">Publish switches, passwords and indexing settings that can hide a site that looks live.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>New · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You built your site, pressed publish, and it looks perfect when you open it. Then you search Google for it and find nothing. The site you see is not always the site Google sees. Every builder ships with switches that hide a site while you work on it — and they are easy to leave on after launch day.</p>
<h4>The one test to run first</h4>
<p>Open your site in a private browser window, logged out of everything. If you see your real pages, Google can probably see them too. If you see a password box, a "coming soon" page, or a login screen, that is what Google sees — and Google cannot index a page it cannot open. Its own guide lists a login page as one of the most common reasons it fails to read a site.</p>
<p>If that test fails, the cause is almost always one of four switches. Work through them in order.</p>
<h4>1. The site was never actually published</h4>
<p>On Wix, pressing Publish is a step of its own, and your domain has to be connected or visitors land on a "this site isn't published" page. On Shopify, new stores start in private mode: every page is hidden until you switch the store to public. On Squarespace, trial sites start private by default. It looks finished to you because you are logged in as the owner — log out and look again.</p>
<h4>2. A password or members-only wall is still up</h4>
<p>This is the most common leftover. A Shopify password page, a Squarespace site set to Private or Password, a Wix page set to members-only — all hide the real page from Google. Your homepage looks normal to you, but Google meets the lock screen. Turn the password off, set the site to Public, set pages to Everyone — then check the private window again.</p>
<h4>3. Indexing is switched off</h4>
<p>Every builder has a switch that tells search engines to stay away — a different name on each one. On Wix it is "Let search engines index your site" — off means hidden. On Squarespace it is "Block search engine crawlers", which blocks the whole site in robots.txt. On WordPress it is "Discourage search engines from indexing this site", under Settings, then Reading. On Webflow, check staging indexing: if your site only lives at its webflow.io address and it is off, search engines are told to ignore it. One page can be hidden on its own too, so check the page itself, not just the whole site.</p>
<h4>4. A leftover block in robots.txt</h4>
<p>Your robots.txt file tells crawlers which parts of your site to visit. Read yours by adding /robots.txt to your web address. If you see a line that says <code>Disallow: /</code>, the whole site is blocked. That line is often left over from building the site, or written there by the switch in step 3. Remove it, or keep it only for folders you want private, like an admin area. Check the file again after saving.</p>
<h4>The one case with no switch</h4>
<p>Sometimes everything above is correct and the site still cannot be read. Builders protect their servers, and that protection can answer a crawler with a 403 or 429 error — a refusal, not a setting you can change. There is nothing to fix on your side: wait a day, then ask Google to look again from Search Console. Do not rebuild the site because of it.</p>
<h4>After you fix it, ask Google to look</h4>
<p>Fixing the switch does not put you on Google the same day. Open Google Search Console — free, and the only place Google tells you directly what it thinks of your site — paste your homepage into URL Inspection and ask Google to index it. Google says a few days after a request, and a few weeks to notice a brand-new site on its own. That waiting is normal. What is not normal is waiting while a forgotten switch is still telling Google to stay away.</p>
<h4>One thing to try today</h4>
<p><strong>Open your site in a private window, logged out. If you do not see your real pages, find the switch — publish, password, indexing, or robots.txt — turn it off, then ask Google to look again.</strong></p>
<p class="learn-further"><em>Further reading: Squarespace Support, "Controlling who can access your site's pages" (updated 16 December 2026); Wix Support, "Preventing search engines from indexing your site"; Google Search Central, "Get your website on Google". Full source notes: <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. If it cannot read your page, Google is very likely meeting the same wall — fix the switch first, then check again. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="new">
<summary><span class="learn-num" aria-hidden="true">26</span><span class="learn-sum"><span class="learn-tag">New</span><span class="learn-title">Google looked at your page — and left it out</span><span class="learn-line">"Crawled – currently not indexed" explained — why Google leaves pages out, and what to fix first.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>New · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>In Search Console, under Indexing then Pages, you see "Crawled – currently not indexed". Google found your page, read it, and decided, for now, not to keep it. That is not a punishment — and it is not the same problem as Google never finding your page at all.</p>
<h4>What the words actually mean</h4>
<p>Crawling is Google fetching your page and reading it. Indexing is Google deciding the page is worth storing and showing. "Crawled – currently not indexed" means you passed the first job and not the second.</p>
<p>Google's own help page puts it plainly: "The page was crawled by Google but not indexed. Google doesn't index all pages across the web, so this is a common message for many sites and doesn't necessarily indicate an issue that needs attention." That last sentence is new — Google rewrote this entry in late October 2026.</p>
<p>Its neighbour, "Discovered – currently not indexed", means Google knows the page exists but has not fetched it yet. Article 14 covers that wait.</p>
<h4>Why Google reads a page and leaves it out</h4>
<p>Google never gives the reason for one page. The usual causes fall into three groups, all about the page itself.</p>
<p><strong>The page adds little.</strong> A product page with one line of description, a location page identical to five others except for the town name, a tag page with almost nothing on it. Google read it and found nothing the index lacks — the most common cause, and no technical fix solves it. The page has to earn its place.</p>
<p><strong>The page is a near-copy of another page.</strong> Google groups pages that say nearly the same thing and picks one to show: the same product in two categories, the same text under two addresses, a print version. Sometimes the report says so under "Duplicate" rows; sometimes the copies sit quietly under "Crawled", and you have to spot them yourself.</p>
<p><strong>The page is hard for Google to judge.</strong> The words that matter only appear after JavaScript runs, so what Google read looked close to empty. Or the page sits alone — in the sitemap and nowhere else, linked from nothing people read — so Google has no signal it matters.</p>
<p>Check one thing first: in URL Inspection, look at the canonical page — the address Google treats as the real version. If Google picked a different address than yours, your page is competing with its own twin. Fix that before rewriting anything.</p>
<h4>What to do, in order</h4>
<p><strong>1. Decide whether the page should be in Google at all.</strong> Google's own advice is blunt: "Don't expect every URL on your site to be indexed. Some URLs might be duplicates or might not contain meaningful information. Just be sure that the key pages on your site are indexed." Tag pages, filtered views and old test pages — leave them out. Fix only the pages you want found.</p>
<p><strong>2. Make the page worth keeping.</strong> Add something only that page has: real details, your own photos, prices, answers people actually ask. If two pages say the same thing, keep the stronger one, move anything useful into it, and redirect the weaker address to it. Then link to the page from your other pages — a page nobody links to looks like a page nobody needs.</p>
<p><strong>3. Ask Google once — then wait.</strong> After changing the page, ask Google to look again from URL Inspection — once. Google's own guidance says asking again will not get it crawled any faster, and there is a limit on how often you can ask. If you fixed a whole group, use "Validate fix" on the row instead: Google says that usually takes up to about two weeks. Do not click it again while it is running.</p>
<p>Do not rebuild the site, and do not delete the page in a panic — a deleted page can never rank. Do not treat the row as a score to get to zero: a healthy site always has pages Google leaves out. The goal is every important page indexed, not every page.</p>
<h4>One thing to try today</h4>
<p><strong>Open Search Console, go to Indexing, then Pages, and click the "Crawled – currently not indexed" row. Pick the one page there you most want found and inspect it. Then fix that one page — and leave the rest until it is done.</strong></p>
<p class="learn-further"><em>Further reading: Google Search Console Help, "Page indexing report" (checked live 17 December 2026); Google Search Central, "How Search works"; Google Search Central, "Consolidating duplicate URLs". Full source notes: <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your page the way Google does and tells you, in plain words, what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
<details class="learn-card" data-level="new">
<summary><span class="learn-num" aria-hidden="true">27</span><span class="learn-sum"><span class="learn-tag">New</span><span class="learn-title">Google has your pages — so why does nobody find them?</span><span class="learn-line">Indexed is not ranking — the three searches that tell you which problem you have.</span></span><span class="learn-chev" aria-hidden="true">▾</span></summary>
<div class="learn-body">
<p><em>New · about 4 minutes to read · Free forever — no account, no email, no card.</em></p>
<p>You type <code>site:</code> and your website address into Google, and your pages show up. Google has them. Then you type what you actually sell — "plumber in Leeds", "sourdough bakery near me" — and your site is nowhere. Nothing is broken. You have solved the first problem and met the second: your pages are indexed, but they are not ranking.</p>
<p>Indexed and ranking are two different jobs. Indexing means Google has stored your page. Ranking means Google picks your page, out of every page on the subject, to show for one search. The first takes days or weeks. The second is a competition.</p>
<h4>The two-minute test</h4>
<p>Three searches, in order. First, <code>site:</code> followed by your website address, no space — <code>site:sunrisebakery.example</code>. If your pages appear, Google has indexed them. If nothing appears, stop here: your problem is indexing, and articles 14, 25 and 26 cover it.</p>
<p>Second, search your business name exactly as customers would type it. A new site usually shows up for its own name, because almost nothing else uses those exact words.</p>
<p>Third, search the words a customer would type if they had never heard of you — the service plus the place. This is the search that matters, and it is the one where a new site almost always comes up empty.</p>
<h4>Why ranking is a different job</h4>
<p>For any search, Google shows about ten pages on the first page, picked from millions. Your page is not competing against a checklist; it is competing against every page that already answers that question.</p>
<p>Ahrefs, which runs its own web crawler, tracked one million new pages for a year in a May 2025 study: only 1.74% reached Google's top 10 for any keyword; in a second sample of two million pages with real content, 6.11%. Nearly three quarters of top-10 pages were over three years old, and the average page in first place was about five years old.</p>
<h4>The three reasons a new page does not rank</h4>
<p><strong>The words are wrong.</strong> You wrote about "artisan sourdough loaves" and customers search "bakery near me". Or you aimed at words every big site already owns — "best wedding photographer" — instead of words you can win, like your town plus your service. Article 06 shows how to pick words you can win.</p>
<p><strong>Nothing tells Google to trust the page yet.</strong> Trust, for Google, is mostly other pages linking to yours and time passing without the page disappearing. A brand-new page with no links has no track record. That is not a penalty — Google's own guidance says a drop in rankings does not necessarily mean something is wrong with a page.</p>
<p><strong>The page does not answer the question as well as the pages already there.</strong> Open the ten pages Google does show and read them honestly. Do they answer faster, with more detail, with prices or photos? If your page is thinner than the page in tenth place, the fix is not technical. Make your page better than tenth place.</p>
<h4>What to do, in order</h4>
<p><strong>1. Pick one search to win first.</strong> Not ten. One question a customer asks.</p>
<p><strong>2. Make one page the best answer to that question.</strong> A title and description that say what the page is (article 03), headings that match the question (article 04), and detail only your page has: prices, photos, answers people actually ask.</p>
<p><strong>3. Earn one real link.</strong> A local directory that lists real businesses, a supplier who mentions you, a customer who writes about you.</p>
<p><strong>4. Wait — and measure, don't guess.</strong> Set up Search Console (article 05) and check once a week which searches your pages appear in and how far down the list they sit.</p>
<p>Do not resubmit your sitemap to fix this: it already worked. Do not rebuild the site, buy links, or stuff the words into every sentence. If <code>site:</code> shows your pages, indexing is done, and no amount of resubmitting will move you up the list.</p>
<h4>One thing to try today</h4>
<p><strong>Run the three searches and write down the answers: indexed, found by name, found by what you sell. Then pick the one search you most want to win, and make that one page better than the page in tenth place for it.</strong></p>
<p class="learn-further"><em>Further reading: Google Search Central, "Get your website on Google" (checked live 2026-12-16); Ahrefs, "How Long Does It Take to Rank in Google?" by Patrick Stox, May 2025; Google Search Central, core updates guidance. Full source notes: <code>hidden_files/learn/sources.md</code>.</em></p>
<h4>Try it on your site</h4>
<p>Paste your link into SEO Quick Check and get your score out of 100. It reads your page the way Google does and tells you, in plain words, what to fix first. Free forever, no account, no email, no card.</p>
<p class="learn-try"><a class="btn btn-primary" href="#siteUrl">Try it on your site — free</a></p>
</div>
</details>
    </div>
    </details>
  </section>


  <footer>SEO Quick Check — a free audit in plain English. Scores are guidance from what your page itself shows, not a guarantee of ranking. SEO results typically take weeks to months; anyone promising instant #1 rankings is selling something.</footer>
</main>

<script>
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
/* ---- design polish: score count-up + ring, human note, before→after line ---- */
var reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var freePtsTotal=0; /* set by renderFree: points of the free fixes */
function paintScore(n,animate){
  var el=$("scoreNum"),arcEl=$("scoreArc");
  n=Math.max(0,Math.min(100,Math.round(n)));
  var from=0;
  if(el&&el.textContent!=="–"&&el.textContent!==""){from=parseInt(el.textContent,10)||0;}
  if(arcEl){
    var ringC=2*Math.PI*58;
    arcEl.style.strokeDasharray=ringC;
    arcEl.style.stroke=n>=70?"var(--green)":n>=40?"var(--sun-deep)":"var(--red)";
    if(animate&&!reducedMotion){
      /* start the ring at the old score, then let the .ring-arc 0.8s
         transition draw it to the new one alongside the count-up */
      arcEl.style.transition="none";
      arcEl.style.strokeDashoffset=ringC*(1-from/100);
      void arcEl.getBoundingClientRect();
      arcEl.style.transition="";
    }
    arcEl.style.strokeDashoffset=ringC*(1-n/100);
  }
  if(!el)return;
  if(!animate||reducedMotion){el.textContent=n;return;}
  var start=null,to=n;
  function frame(ts){
    if(start===null)start=ts;
    var p=Math.min(1,(ts-start)/800),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(from+(to-from)*e);
    if(p<1)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function setScoreNote(score){
  var el=$("scoreNote");if(!el)return;
  el.innerHTML=score>=80
    ?"Looking good — <span class=\"u\">keep it that way.</span>"
    :score>=60
    ?"A good start — <span class=\"u\">every site begins unseen,</span> and two fixes get Google to notice you."
    :score>=40
    ?"A good start — <span class=\"u\">most new sites begin here,</span> and the fixes below are the way up."
    :"Every site starts somewhere — <span class=\"u\">these fixes are the first steps.</span>";
}
function setScoreAfter(base,freePts,doneCount,earned){
  var el=$("scoreAfter");if(!el)return;
  if(doneCount>0){
    el.innerHTML="You were <b>"+base+"</b> — now about <b>"+Math.min(100,base+earned)+"</b> with "+doneCount+" fix"+(doneCount===1?"":"es")+" ticked.";
  }else if(freePts>0){
    el.innerHTML="<b>"+base+" → about "+Math.min(100,base+freePts)+"</b> once your free fixes are done.";
  }else{el.textContent="";}
}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function words(t){return (String(t||"").toLowerCase().match(/[a-z0-9']+/g)||[])}
function norm(t){return " "+String(t||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()+" "}
function hasPhrase(text,phrase){return norm(text).indexOf(norm(phrase))>-1}
function phraseWordsHit(text,phrase){
  var pw=words(phrase).filter(function(w){return w.length>2});
  if(!pw.length)return 0;
  var n=norm(text);
  return pw.filter(function(w){return n.indexOf(" "+w)>-1}).length/pw.length;
}
function titleCase(s){return String(s||"").replace(/\w\S*/g,function(w){return w.charAt(0).toUpperCase()+w.slice(1)})}
var STOP={the:1,and:1,for:1,with:1,your:1,our:1,you:1,are:1,all:1,more:1,home:1,welcome:1,page:1,website:1,site:1,best:1,top:1,near:1,from:1,this:1,that:1,have:1,will:1,can:1,get:1,new:1};
function significant(text){return words(text).filter(function(w){return w.length>2&&!STOP[w]})}

/* ---------- schema markup (JSON-LD business-details code) ---------- */
/* LocalBusiness and its subtypes, keyed by lower-cased type name */
var LOCAL_BUSINESS_TYPES={
  localbusiness:"LocalBusiness",animalshelter:"AnimalShelter",
  automotivebusiness:"AutomotiveBusiness",autobodyshop:"AutoBodyShop",
  autodealer:"AutoDealer",autorental:"AutoRental",autorepair:"AutoRepair",
  autowash:"AutoWash",gasstation:"GasStation",motorcycledealer:"MotorcycleDealer",
  motorcyclerepair:"MotorcycleRepair",childcare:"ChildCare",dentist:"Dentist",
  drycleaningorlaundry:"DryCleaningOrLaundry",emergencyservice:"EmergencyService",
  firestation:"FireStation",hospital:"Hospital",policestation:"PoliceStation",
  employmentagency:"EmploymentAgency",entertainmentbusiness:"EntertainmentBusiness",
  adultentertainment:"AdultEntertainment",amusementpark:"AmusementPark",
  artgallery:"ArtGallery",casino:"Casino",comedyclub:"ComedyClub",
  movietheater:"MovieTheater",nightclub:"NightClub",financialservice:"FinancialService",
  accountingservice:"AccountingService",automatedteller:"AutomatedTeller",
  bankorcreditunion:"BankOrCreditUnion",insuranceagency:"InsuranceAgency",
  foodestablishment:"FoodEstablishment",bakery:"Bakery",barorpub:"BarOrPub",
  brewery:"Brewery",cafeorcoffeeshop:"CafeOrCoffeeShop",distillery:"Distillery",
  fastfoodrestaurant:"FastFoodRestaurant",icecreamshop:"IceCreamShop",
  restaurant:"Restaurant",winery:"Winery",governmentoffice:"GovernmentOffice",
  postoffice:"PostOffice",healthandbeautybusiness:"HealthAndBeautyBusiness",
  beautysalon:"BeautySalon",dayspa:"DaySpa",hairsalon:"HairSalon",
  healthclub:"HealthClub",nailsalon:"NailSalon",tattooparlor:"TattooParlor",
  homeandconstructionbusiness:"HomeAndConstructionBusiness",electrician:"Electrician",
  generalcontractor:"GeneralContractor",hvacbusiness:"HVACBusiness",
  housepainter:"HousePainter",locksmith:"Locksmith",movingcompany:"MovingCompany",
  plumber:"Plumber",roofingcontractor:"RoofingContractor",internetcafe:"InternetCafe",
  legalservice:"LegalService",attorney:"Attorney",notary:"Notary",library:"Library",
  lodgingbusiness:"LodgingBusiness",bedandbreakfast:"BedAndBreakfast",
  campground:"Campground",hostel:"Hostel",hotel:"Hotel",motel:"Motel",resort:"Resort",
  vacationrental:"VacationRental",medicalbusiness:"MedicalBusiness",
  dermatology:"Dermatology",dietnutrition:"DietNutrition",emergency:"Emergency",
  geriatric:"Geriatric",gynecologic:"Gynecologic",medicalclinic:"MedicalClinic",
  midwifery:"Midwifery",nursing:"Nursing",obstetric:"Obstetric",oncologic:"Oncologic",
  optician:"Optician",optometric:"Optometric",otolaryngologic:"Otolaryngologic",
  pediatric:"Pediatric",pharmacy:"Pharmacy",physician:"Physician",
  physiotherapy:"Physiotherapy",plasticsurgery:"PlasticSurgery",podiatric:"Podiatric",
  primarycare:"PrimaryCare",psychiatric:"Psychiatric",publichealth:"PublicHealth",
  veterinarycare:"VeterinaryCare",professionalservice:"ProfessionalService",
  radiostation:"RadioStation",realestateagent:"RealEstateAgent",
  recyclingcenter:"RecyclingCenter",selfstorage:"SelfStorage",
  shoppingcenter:"ShoppingCenter",sportsactivitylocation:"SportsActivityLocation",
  bowlingalley:"BowlingAlley",exercisegym:"ExerciseGym",golfcourse:"GolfCourse",
  publicswimmingpool:"PublicSwimmingPool",skiresort:"SkiResort",sportsclub:"SportsClub",
  stadiumorarena:"StadiumOrArena",tenniscomplex:"TennisComplex",store:"Store",
  autopartsstore:"AutoPartsStore",bikestore:"BikeStore",bookstore:"BookStore",
  clothingstore:"ClothingStore",computerstore:"ComputerStore",
  conveniencestore:"ConvenienceStore",departmentstore:"DepartmentStore",
  electronicsstore:"ElectronicsStore",florist:"Florist",furniturestore:"FurnitureStore",
  gardenstore:"GardenStore",grocerystore:"GroceryStore",hardwarestore:"HardwareStore",
  hobbyshop:"HobbyShop",homegoodsstore:"HomeGoodsStore",jewelrystore:"JewelryStore",
  liquorstore:"LiquorStore",mensclothingstore:"MensClothingStore",
  mobilephonestore:"MobilePhoneStore",movierentalstore:"MovieRentalStore",
  musicstore:"MusicStore",officeequipmentstore:"OfficeEquipmentStore",
  outletstore:"OutletStore",pawnshop:"PawnShop",petstore:"PetStore",
  shoestore:"ShoeStore",sportinggoodsstore:"SportingGoodsStore",tirestore:"TireShop",toystore:"ToyStore",wholesalestore:"WholesaleStore",
  televisionstation:"TelevisionStation",touristinformationcenter:"TouristInformationCenter",
  travelagency:"TravelAgency"
};
/* supporting types that sit inside a bigger block (an address inside a
   Bakery, a question inside an FAQ) — they never name the row on their own
   when a main type is present */
var SCHEMA_AUX_TYPES={
  postaladdress:1,geocoordinates:1,geoshape:1,openinghoursspecification:1,
  contactpoint:1,imageobject:1,rating:1,aggregaterating:1,offer:1,brand:1,
  question:1,answer:1,listitem:1,monetaryamount:1,quantitativevalue:1,
  propertyvalue:1,interactioncounter:1,speakablespecification:1,definedterm:1
};
function schemaTypeName(raw){
  var name=String(raw||"").trim();
  if(name.indexOf("/")>-1)name=name.split("/").filter(Boolean).pop()||"";
  if(name.indexOf(":")>-1)name=name.split(":").pop()||"";
  return name.trim();
}
function schemaTypeKey(raw){
  return schemaTypeName(raw).toLowerCase().replace(/[^a-z0-9]/g,"");
}
function schemaHasValue(v){
  if(v==null)return false;
  if(typeof v==="string")return !!v.trim();
  if(typeof v==="boolean")return v;
  if(Array.isArray(v))return v.some(schemaHasValue);
  if(typeof v==="object"){
    return Object.keys(v).some(function(k){
      return k!=="@type"&&k!=="@id"&&k!=="@context"&&schemaHasValue(v[k]);
    });
  }
  return true;
}
/* Name a syntax problem in plain words only when it can be proved:
   removing trailing commas makes the block parse, or the block plainly
   runs out (unclosed brackets or an unfinished string). Anything else
   stays unnamed — the row just says the code is broken. */
function schemaSyntaxReason(text){
  var t=String(text||"");
  if(!t.trim())return "the code isn't finished";
  var cleaned="",inString=false,escaped=false,i,c;
  for(i=0;i<t.length;i++){
    c=t.charAt(i);
    if(inString){
      cleaned+=c;
      if(escaped)escaped=false;
      else if(c==="\\")escaped=true;
      else if(c==='"')inString=false;
      continue;
    }
    if(c==='"'){inString=true;cleaned+=c;continue}
    if(c===","){
      var j=i+1;
      while(j<t.length&&/\s/.test(t.charAt(j)))j++;
      if(t.charAt(j)==="}"||t.charAt(j)==="]")continue;
    }
    cleaned+=c;
  }
  if(cleaned!==t){
    try{JSON.parse(cleaned);return "the code has a comma in the wrong place"}catch(e){}
  }
  var stack=[],mismatch=false;
  inString=false;escaped=false;
  for(i=0;i<t.length;i++){
    c=t.charAt(i);
    if(inString){
      if(escaped)escaped=false;
      else if(c==="\\")escaped=true;
      else if(c==='"')inString=false;
      continue;
    }
    if(c==='"')inString=true;
    else if(c==="{"||c==="[")stack.push(c);
    else if(c==="}"||c==="]"){
      var open=stack.pop();
      if((c==="}"&&open!=="{")||(c==="]"&&open!=="["))mismatch=true;
    }
  }
  if(!mismatch&&(inString||stack.length))return "the code isn't finished";
  return "";
}
function schemaSpacedType(name){
  var spaced=String(name||"").replace(/[-_]+/g," ")
    .replace(/([a-z0-9])([A-Z])/g,"$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g,"$1 $2")
    .replace(/\s+/g," ").trim();
  return spaced?spaced.charAt(0).toUpperCase()+spaced.slice(1):spaced;
}
function schemaPlainType(node){
  var key=node.key;
  if(key==="localbusiness")return "your local business";
  if(LOCAL_BUSINESS_TYPES[key])return schemaSpacedType(LOCAL_BUSINESS_TYPES[key]);
  if(key==="organization")return "your business";
  if(key==="product")return "your product";
  if(key==="article"||key==="blogposting"||key==="newsarticle")return "your article";
  if(key==="breadcrumblist")return "your page trail";
  if(key==="event")return "your event";
  if(key==="website")return "your website";
  if(key==="faqpage")return "your questions and answers";
  return schemaSpacedType(node.type);
}
/* the most specific type names the row; a business type comes first */
function schemaTypeRank(node){
  var key=node.key;
  if(LOCAL_BUSINESS_TYPES[key])return key==="localbusiness"?95:100;
  if(key==="organization")return 90;
  if(key==="product")return 85;
  if(key==="event")return 80;
  if(key==="article"||key==="blogposting"||key==="newsarticle")return 75;
  if(key==="faqpage")return 70;
  if(key==="breadcrumblist")return 65;
  if(key==="website")return 60;
  if(SCHEMA_AUX_TYPES[key]||/action$/.test(key))return 10;
  return 50;
}
/* the Schema markup row: valid, broken, or missing — never a fail */
function schemaRow(p){
  if(!p.schemaCount)return{state:"missing",status:"warn",
    detail:"Schema is hidden code that labels your business details for Google. Local businesses especially benefit: it can add hours, ratings and prices to your listing.",
    fix:"Add LocalBusiness schema via your SEO plugin or a schema generator."};
  if(!p.schemaNodes.length){
    var reason=p.schemaBrokenReason
      ||(p.schemaParsedCount?"the code has no business type in it":"");
    return{state:"invalid",status:"warn",
      detail:"Your page has business-details code, but Google can't read it — it's broken"
        +(reason?": "+reason:"")+".",
      fix:"Ask whoever built your site to fix the broken block — or remove it and add fresh LocalBusiness code with a schema generator — then check it free in Google's Rich Results Test."};
  }
  var primary=p.schemaNodes[0];
  p.schemaNodes.forEach(function(n){
    if(schemaTypeRank(n)>schemaTypeRank(primary))primary=n;
  });
  var meaningful=p.schemaNodes.filter(function(n){return schemaTypeRank(n)>10});
  var detail="Found your business details, labelled for Google ("+schemaPlainType(primary)
    +"). Google can read who you are, where you are and when you're open. "
    +"Google decides whether to show the extra detail — this only makes you eligible.";
  function onlyType(key){
    return meaningful.length>0&&meaningful.every(function(n){return n.key===key});
  }
  if(onlyType("website")){
    detail+=" It says what your site is, not what your business is — add your business details too.";
  }else if(onlyType("faqpage")){
    detail+=" Google stopped showing FAQ extras in May 2026, so this block no longer earns a special result — add your business details instead.";
  }else if(LOCAL_BUSINESS_TYPES[primary.key]){
    var local=p.schemaNodes.filter(function(n){return !!LOCAL_BUSINESS_TYPES[n.key]});
    var missing=[];
    if(!local.some(function(n){return n.hasName}))missing.push("your business name");
    if(!local.some(function(n){return n.hasAddress}))missing.push("your address");
    if(missing.length){
      detail+=" It's missing "+missing.join(" and ")
        +" — add "+(missing.length>1?"them":"it")
        +" so Google can show your business properly.";
    }
  }else if(primary.key==="product"){
    var products=p.schemaNodes.filter(function(n){return n.key==="product"});
    var hasName=products.some(function(n){return n.hasName});
    var hasExtra=products.some(function(n){
      return n.hasOffers||n.hasReview||n.hasAggregateRating;
    });
    if(hasName&&!hasExtra){
      detail+=" It's missing a price, review or rating — add one so Google can show your product properly.";
    }
  }
  return{state:"valid",status:"pass",detail:detail,fix:""};
}

/* ---------- read a page's HTML into facts ---------- */
function parseHtml(html,url){
  var doc=new DOMParser().parseFromString(html,"text/html");
  function metaContent(sel){var el=doc.querySelector(sel);return el?(el.getAttribute("content")||"").trim():""}
  var imgs=Array.prototype.slice.call(doc.querySelectorAll("img"));
  var links=Array.prototype.slice.call(doc.querySelectorAll("a[href]"));
  var host="";
  try{host=new URL(url).hostname}catch(e){}
  var internal=links.filter(function(a){
    var h=a.getAttribute("href")||"";
    return h.charAt(0)==="/"||h.charAt(0)==="#"||(host&&h.indexOf(host)>-1)||!/^https?:\/\//i.test(h);
  }).length;
  var bodyClone=doc.body?doc.body.cloneNode(true):null;
  if(bodyClone){Array.prototype.forEach.call(bodyClone.querySelectorAll("script,style,noscript,svg"),function(n){n.remove()})}
  /* schema: business type, name, city — plus, for the Schema markup row,
     every usable @type in the blocks already fetched (including @graph
     arrays, arrays of objects and nested types), whether a LocalBusiness
     or Product block carries its key details, and a plain-English reason
     when a block is broken. Nothing extra is fetched for this. */
  var schemaTypes=[],schemaName="",city="";
  var schemaNodes=[],schemaParsedCount=0,schemaBrokenReason="";
  Array.prototype.forEach.call(doc.querySelectorAll('script[type="application/ld+json"]'),function(s){
    try{
      var data=JSON.parse(s.textContent);
      schemaParsedCount++;
      (function walk(o){
        if(!o||typeof o!=="object")return;
        if(Array.isArray(o)){o.forEach(walk);return}
        if(o["@type"]){
          schemaTypes=schemaTypes.concat([].concat(o["@type"]));
          [].concat(o["@type"]).forEach(function(t){
            if(typeof t!=="string")return;
            var key=schemaTypeKey(t);
            if(!key||key==="thing")return;
            schemaNodes.push({
              type:LOCAL_BUSINESS_TYPES[key]||schemaTypeName(t),key:key,
              hasName:schemaHasValue(o.name),
              hasAddress:schemaHasValue(o.address),
              hasOffers:schemaHasValue(o.offers),
              hasReview:schemaHasValue(o.review),
              hasAggregateRating:schemaHasValue(o.aggregateRating)
            });
          });
        }
        if(!schemaName&&o.name&&typeof o.name==="string")schemaName=o.name;
        if(!city&&o.addressLocality)city=String(o.addressLocality);
        Object.keys(o).forEach(function(k){walk(o[k])});
      })(data);
    }catch(e){
      if(!schemaBrokenReason)schemaBrokenReason=schemaSyntaxReason(s.textContent);
    }
  });
  return {
    title:(doc.title||"").trim(),
    meta:metaContent('meta[name="description"]'),
    ogSiteName:metaContent('meta[property="og:site_name"]'),
    ogTitle:metaContent('meta[property="og:title"]'),
    h1s:Array.prototype.map.call(doc.querySelectorAll("h1"),function(h){return h.textContent.replace(/\s+/g," ").trim()}),
    h2count:doc.querySelectorAll("h2").length,
    content:bodyClone?bodyClone.textContent.replace(/\s+/g," ").trim():"",
    robots:metaContent('meta[name="robots"]').toLowerCase(),
    canonical:(function(){var c=doc.querySelector('link[rel="canonical"]');return c?(c.getAttribute("href")||""):""})(),
    viewport:!!doc.querySelector('meta[name="viewport"]'),
    schemaCount:doc.querySelectorAll('script[type="application/ld+json"]').length,
    schemaTypes:schemaTypes,schemaName:schemaName,city:city,
    schemaNodes:schemaNodes,schemaParsedCount:schemaParsedCount,
    schemaBrokenReason:schemaBrokenReason,
    imgTotal:imgs.length,
    imgNoAlt:imgs.filter(function(i){return !(i.getAttribute("alt")||"").trim()}).length,
    internalLinks:internal,totalLinks:links.length,host:host
  };
}

/* work out what the page is about — the customer never has to tell us */
function detectTopic(p,url){
  var slug="";
  try{slug=new URL(url).pathname}catch(e){}
  var slugWords=significant(slug.replace(/[-_/]/g," ").replace(/\.(html?|php|aspx?)$/i,""));
  if(slugWords.length>=2)return {topic:titleCase(slugWords.slice(0,4).join(" ")),guessed:false};
  var h1Words=significant(p.h1s[0]||"");
  if(h1Words.length>=2)return {topic:titleCase(h1Words.slice(0,4).join(" ")),guessed:false};
  var seg=(p.title||"").split(/[|\-–—:]/)[0];
  var segWords=significant(seg);
  if(segWords.length>=1)return {topic:titleCase(segWords.slice(0,4).join(" ")),guessed:segWords.length===1};
  if(slugWords.length===1)return {topic:titleCase(slugWords[0]),guessed:true};
  return {topic:"Your Service",guessed:true};
}
function detectName(p){
  if(p.ogSiteName)return p.ogSiteName;
  if(p.schemaName)return p.schemaName;
  var parts=(p.title||"").split(/[|\-–—]/).map(function(s){return s.trim()}).filter(Boolean);
  if(parts.length>1&&parts[parts.length-1].length<=40)return parts[parts.length-1];
  if(p.host)return titleCase(p.host.replace(/^www\./,"").split(".")[0].replace(/[-_]/g," "));
  return "Your Business";
}

/* ---------- title/description drafter (free-tool Edit 4) ----------
   Drafts use ONLY words that appear on the page we already read — its
   title, description, headings, body text, business name and city.
   Every candidate is checked word by word against that set before it
   is shown; a candidate with a word the page does not contain is
   dropped, never shown. No new fetch, no new data, no score change. */
function pageWordSet(p){
  var set={};
  words([p.title,p.meta,p.h1s.join(" "),p.content,p.schemaName,p.city,p.ogSiteName].join(" ")).forEach(function(w){set[w]=1});
  return set;
}
function onlyPageWords(text,set){return words(text).every(function(w){return !!set[w]})}
function trimWords(text,max){
  if(text.length<=max)return text;
  var cut=text.slice(0,max),sp=cut.lastIndexOf(" ");
  if(sp>Math.floor(max*0.6))cut=cut.slice(0,sp);
  return cut.replace(/[,;:\-–—]$/,"").trim();
}
/* plain-word verdicts against the tool's own length rules: titles
   50–60 characters, descriptions 120–160 */
function lengthVerdict(len,kind){
  var lim=kind==="title"?60:160,short=kind==="title"?50:120;
  if(len>lim)return "Too long for Google — it will cut off here.";
  if(len<short)return "A bit short — you have room to say more.";
  return "Good length — Google shows the whole thing.";
}
function pageSentences(content,h1s){
  /* body text is flattened, so the H1 runs straight into the first
     paragraph with no full stop between them ("...in Leeds Pedal
     Works has repaired..."). Cut each H1 out first, leaving a
     sentence boundary, so no draft is built from that run-on. */
  var text=String(content||"");
  (h1s||[]).forEach(function(h){
    h=String(h||"").trim();
    if(!h)return;
    var i=text.indexOf(h);
    if(i>-1)text=text.slice(0,i)+". "+text.slice(i+h.length);
  });
  var sents=text.match(/[^.!?]+[.!?]+/g)||[];
  return sents.map(function(s){return s.replace(/\s+/g," ").trim()}).filter(function(s){return words(s).length>=6});
}
function draftTitles(p,topic,name,loc,isLocal,sugTitle,wordSet){
  var out=[],seen={};
  function add(t){
    if(!t)return;
    t=trimWords(t.replace(/\s+/g," ").trim(),60);
    if(t.length<20||t.length>60)return;
    if(name==="Your Business"&&t.indexOf(name)>-1)return;
    if(topic==="Your Service"&&t.indexOf(topic)>-1)return;
    if(!onlyPageWords(t,wordSet))return;
    var key=t.toLowerCase();
    if(seen[key])return;
    seen[key]=1;out.push(t);
  }
  var locSuffix=(loc&&isLocal&&!hasPhrase(topic,loc))?" in "+loc:"";
  add(sugTitle);
  add((p.h1s[0]||"")+" | "+name);
  add(topic+" | "+name);
  add(name+" | "+topic);
  add(topic+locSuffix);
  add((p.title||"").split(/[|\-–—:]/)[0].trim());
  return out.slice(0,2);
}
function draftDescriptions(p,name,wordSet){
  var sents=pageSentences(p.content,p.h1s);
  var openers=[];
  if(name&&name!=="Your Business")openers.push(name+" — ");
  var h1=(p.h1s[0]||"").trim();
  if(h1)openers.push(h1+". ");
  var cands=[];
  function add(text,start,used){
    if(!text)return;
    text=text.replace(/\s+/g," ").trim();
    if(text.length<90||text.length>160)return;
    if(!onlyPageWords(text,wordSet))return;
    if(cands.some(function(c){return c.text.toLowerCase()===text.toLowerCase()}))return;
    cands.push({text:text,len:text.length,start:start,used:used});
  }
  var i,j;
  function openerOk(o,i){
    /* no doubled opening: if the sentence already starts with the
       business name (or the H1), the bare sentence is the candidate */
    var head=o.trim().replace(/[—.]$/,"").trim();
    return !(head&&sents[i].toLowerCase().indexOf(head.toLowerCase())===0);
  }
  for(i=0;i<sents.length;i++){
    add(sents[i],i,[i]);
    openers.forEach(function(o){if(openerOk(o,i))add(o+sents[i],i,[i])});
    if(i+1<sents.length){
      add(sents[i]+" "+sents[i+1],i,[i,i+1]);
      openers.forEach(function(o){if(openerOk(o,i))add(o+sents[i]+" "+sents[i+1],i,[i,i+1])});
    }
  }
  /* best first: 120–160 characters, then 100–119, then 90–99;
     closest to 145 inside each band; the two picks must not share
     a sentence, so the options are genuinely different */
  cands.sort(function(a,b){
    var sa=a.len>=120?0:a.len>=100?1:2,sb=b.len>=120?0:b.len>=100?1:2;
    if(sa!==sb)return sa-sb;
    return Math.abs(a.len-145)-Math.abs(b.len-145);
  });
  var out=[],used={};
  cands.forEach(function(c){
    if(out.length>=2)return;
    if(c.used.some(function(u){return used[u]}))return;
    c.used.forEach(function(u){used[u]=1});
    out.push(c.text);
  });
  return out;
}
function classifyIntent(kw,isLocal){
  var k=" "+kw.toLowerCase()+" ";
  if(isLocal)return{label:"Local intent — customers want someone nearby, ready to contact",advice:"Your city, phone number, opening hours and reviews must be obvious. Your Google Business Profile matters as much as this page."};
  if(/ buy | price | cost | cheap | order | book | hire | shop /.test(k))return{label:"Buying intent — visitors are close to spending money",advice:"Show prices or a clear next step (call, book, order) near the top. Don't make them hunt."};
  if(/ best | top | vs | review | compare/.test(k))return{label:"Comparing intent — visitors are choosing between options",advice:"Comparisons, reviews and proof win here. Show why you, with specifics, not slogans."};
  if(/ how | what | why | guide | tips | tutorial/.test(k))return{label:"Learning intent — visitors want an answer first",advice:"Answer the question in the first paragraph, then go deeper. This builds trust that sells later."};
  return{label:"General intent — make the page's purpose unmistakable",advice:"One page, one topic, one clear next step. If a visitor can't tell in 5 seconds, neither can Google."};
}

/* ---------- the audit ---------- */
var lastReport="",lastTop3="",lastLiveUrl="",lastShareUrl="",lastShareScore=0;
/* impact follows the same weight that ranks the fixes: 8+ is high, the rest medium */
function impactTag(c,forceHigh){
  var high=forceHigh||c.weight>=8;
  return '<span class="impact '+(high?"high":"medium")+'">'+(high?"High impact":"Medium impact")+"</span>";
}
function pointsText(c){
  return c.points==null
    ?"No points on this score — this wins map visibility instead"
    :"Wins back about +"+c.points+" point"+(c.points===1?"":"s")+" if done fully";
}
function pointsTag(c){
  if(c.points==null)return '<span class="points none">No score points — wins map clicks</span>';
  return '<span class="points">Wins back about +'+c.points+" point"+(c.points===1?"":"s")+"</span>";
}
/* effort uses the same minutes as that fix's day in the 7-day plan;
   15 minutes or less also earns a plain-English "Quick win" label */
function effortTag(mins){
  return '<span class="effort">About '+mins+' min</span>'
    +(mins<=15?'<span class="quick-win">Quick win</span>':"");
}
/* Hour 23 — AI search blocked badge + fix-first card. Plain names only,
   never bot tokens, in everything the customer reads as prose. The one
   exception is the quoted robots.txt lines on the card, which are the
   exact lines from their own file. Badge/card only: no score change. */
function aiSearchBlocked(aiRobots){
  return !!(aiRobots&&aiRobots.state==="ok"&&aiRobots.blocked&&aiRobots.blocked.length>=1);
}
function aiPlainNameList(blocked){
  var plain={"OAI-SearchBot":"ChatGPT search","Claude-SearchBot":"Claude search","PerplexityBot":"Perplexity search"};
  var list=(blocked||[]).map(function(t){return plain[t]}).filter(Boolean);
  if(!list.length)return "";
  if(list.length===1)return list[0];
  return list.slice(0,-1).join(", ")+" and "+list[list.length-1];
}
function aiFixFirstHtml(aiRobots){
  var names=aiPlainNameList(aiRobots.blocked);
  var deciding=aiRobots.deciding||{};
  var seen={},quoted=[];
  aiRobots.blocked.forEach(function(t){
    var rule=deciding[t];
    if(!rule)return;
    /* Quote only this crawler's own User-agent line, never the whole
       shared group: deleting that one line unblocks only this crawler,
       leaving any other bots in the group blocked as the owner chose.
       A block via the * group quotes the * line itself, and identical
       pairs (that case, for several crawlers) are shown once. */
    var agents=rule.agents||[],token="*";
    for(var i=0;i<agents.length;i++){
      if(String(agents[i]).toLowerCase().split("/")[0].trim()===t.toLowerCase()){token=agents[i];break}
    }
    var lines="User-agent: "+token+"\nDisallow: "+rule.pattern;
    if(!seen[lines]){seen[lines]=1;quoted.push(lines)}
  });
  return '<article class="fix-card ai-fix-card">'
    +'<p class="hand top-flag">Fix this first ↓</p>'
    +'<h4>Let AI assistants read your page</h4>'
    +'<p class="check-label">Check: AI assistants can read this page</p>'
    +'<p class="fix-tags">'+impactTag({},true)+effortTag(5)+'</p>'
    +'<p class="ai-quick-line">Quick win — free, about 5 minutes</p>'
    +'<p class="why-text">Right now '+esc(names)+' can\'t read this page, because your robots.txt file tells '
    +(aiRobots.blocked.length===1?"it":"them")+' to stay out. These are the exact lines doing it:</p>'
    +(quoted.length?'<pre class="ai-robots-code"><code>'+esc(quoted.join("\n\n"))+'</code></pre>':"")
    +'<p class="why-text">Delete those lines from your robots.txt file — or ask whoever built your site to — then re-check. It takes about five minutes.</p>'
    +'<p class="ai-points-line">+0 points — this fix adds no points, it opens a door. Until it\'s fixed, '+esc(names)+' can\'t quote your page at all.</p>'
    +'</article>';
}
var HISTORY_KEY="sqc-history-v1",HISTORY_MAX=24;
function analyze(html,url,label,isLive,isSample,robots,sitemap,pageHeaders){
  var p=parseHtml(html,url);
  var title=p.title,meta=p.meta,h1=p.h1s[0]||"",content=p.content;
  var topicInfo=detectTopic(p,url),topic=topicInfo.topic,topicGuessed=topicInfo.guessed,kw=topic.toLowerCase();
  var name=detectName(p),loc=p.city;
  var localTypes=/localbusiness|restaurant|store|bakery|dentist|plumber|electrician|salon|clinic|hotel|cafe|shop|service/i;
  var hasPhone=/(\+?\d[\d\s().-]{7,}\d)/.test(content);
  var isLocal=!!loc||p.schemaTypes.some(function(t){return localTypes.test(t)})||(hasPhone&&/\b(open|hours|monday|street|road|avenue|address)\b/i.test(content));
  var checks=[];
  function add(group,label,status,detail,fix,weight){var c={group:group,label:label,status:status,detail:detail,fix:fix||"",weight:weight===undefined?5:weight};checks.push(c);return c}

  var G1="1 · Can Google find and show it?";
  var tagNoindex=/noindex/.test(p.robots);
  var headerNoindex=!!(isLive&&pageHeaders&&pageHeaders.xRobotsTag!=null&&/noindex/i.test(String(pageHeaders.xRobotsTag)));
  if(headerNoindex)add(G1,"Hidden 'noindex' tag found","fail","A hidden instruction in the page's response header tells Google: do not list this page. You cannot see it in View Source — it is set on the server. This alone can make you invisible.","Ask your host or builder to remove the X-Robots-Tag: noindex header. It is set on the server, not in your page — no setting inside your page can remove it.",14);
  else if(tagNoindex)add(G1,"Hidden 'noindex' tag found","fail","A noindex tag is a hidden instruction that tells Google: do not list this page. This alone can make you invisible.","Remove the noindex tag (in WordPress: Settings → Reading, untick 'Discourage search engines').",14);
  else add(G1,"No 'noindex' block","pass",(isLive&&pageHeaders&&pageHeaders.headersSeen)?"Nothing in your page or its response header tells Google to hide this page.":"Nothing in your code tells Google to hide this page.","",10);
  /* AI search crawlers vs robots.txt — live audits only; the sample and
     pasted-code audits keep the pass below exactly as before. Weight 0 in
     every state, so this row never moves the score or the area shares. */
  var aiPassCopy="Nothing on your site blocks the AI assistants that answer search questions, so ChatGPT, Claude and Perplexity can all read this page. A brand-new site usually has no robots.txt file at all — that means everything is allowed, and this row is here to catch an accidental block.";
  /* Build 2: keep the robots outcome for the dashboard (Layer 1). The
     default is "notchecked" (sample / pasted-code audits never fetch
     robots.txt); only a live audit that found no file (404, full
     access per RFC 9309) earns "allowed" in the else branch below. */
  var aiRobots={state:"notchecked"};
  /* Build 2: the business-type word from the page's own schema (e.g.
     Bakery), so a buyer question can say "a bakery" instead of using a
     plural topic. Empty when the schema names no local business type. */
  var bizType="";
  (p.schemaNodes||[]).forEach(function(n){
    if(!bizType&&n.key!=="localbusiness"&&LOCAL_BUSINESS_TYPES[n.key])bizType=schemaPlainType(n);
  });
  if(isLive&&robots&&robots.state==="unreadable"){
    add(G1,"AI assistants can read this page — not checked","notchecked","We couldn't read this site's robots.txt file just now, so this row isn't checked — nothing is scored either way. Check the file yourself, or run the audit again in a minute.","",0).noIssue=true;
    aiRobots={state:"unreadable"};
  }else if(isLive&&robots&&robots.state==="ok"){
    var pagePath="/";
    try{pagePath=new URL(url).pathname||"/"}catch(e){}
    var aiAccess=parseRobotsTxt(robots.text,pagePath);
    var aiNames={"OAI-SearchBot":"OAI-SearchBot for ChatGPT search","Claude-SearchBot":"Claude-SearchBot for Claude search","PerplexityBot":"PerplexityBot for Perplexity search"};
    var aiBlocked=["OAI-SearchBot","Claude-SearchBot","PerplexityBot"].filter(function(t){return !aiAccess.search[t]});
    /* Free-tool Edit 6: keep the fetched robots.txt text on the audit
       so the dashboard tester can read it — no new fetch. */
    aiRobots={state:"ok",blocked:aiBlocked.slice(),trainingBlocked:!!aiAccess.trainingBlocked,deciding:aiAccess.deciding,text:robots.text};
    if(aiBlocked.length){
      var aiWho=aiBlocked.length===1?aiNames[aiBlocked[0]]
        :aiBlocked.slice(0,-1).map(function(t){return aiNames[t]}).join(", ")+" and "+aiNames[aiBlocked[aiBlocked.length-1]];
      add(G1,"AI assistants can read this page","fail",
        "Something in your robots.txt file blocks an AI assistant that answers search questions — "+aiWho+" can't read this page, so "
        +(aiBlocked.length===1?"it can't show up in that assistant's answers":"they can't show up in those assistants' answers")
        +". Check the file for a stray block — often it's one line under 'User-agent: *' that was meant for something else.","",0).noIssue=true;
    }else{
      add(G1,"AI assistants can read this page","pass",
        aiPassCopy+(aiAccess.trainingBlocked?" Blocking training crawlers is your choice — it doesn't hide you from search answers.":""),"",0);
    }
  }else{
    /* no robots.txt file (404), the sample audit, or pasted code */
    if(isLive&&robots&&robots.state==="missing")aiRobots={state:"allowed"};
    add(G1,"AI assistants can read this page","pass",aiPassCopy,"",0);
  }
  /* Sitemap: the map Google reads — live audits only; the sample and
     pasted-code audits keep the not-found row below. Weight 0 in every
     state, so this row never moves the score or the area shares, and
     .noIssue keeps it out of the 7 fixes. */
  if(isLive&&sitemap&&sitemap.state==="found"){
    add(G1,"Your sitemap — the map Google reads","pass",
      sitemap.count!=null?"Your sitemap lists "+sitemap.count+" pages for Google to find.":"Your sitemap lists pages for Google to find.","",0);
  }else if(isLive&&sitemap&&sitemap.state==="unreadable"){
    add(G1,"Your sitemap — the map Google reads","notchecked","We couldn't read your sitemap this time. Try the re-check — a missing sitemap does not mean your site is broken.","",0).noIssue=true;
  }else{
    add(G1,"Your sitemap — the map Google reads","fail","No sitemap found. Most website builders make one automatically — check your builder's help pages, then send it to Search Console (free).","",0).noIssue=true;
  }
  if(url){
    if(/^https:\/\//i.test(url))add(G1,"Secure address (https)","pass","Google trusts secure pages and browsers don't warn visitors away.","",4);
    else add(G1,"Not using https","fail","Browsers may warn visitors your site is 'Not secure'. Google prefers secure pages.","Ask your host to enable the free SSL certificate, then redirect http to https.",8);
    var slug=url.replace(/^https?:\/\/[^/]+/i,"");
    if(slug&&slug!=="/"&&phraseWordsHit(slug.replace(/[-_]/g," "),kw)>=0.5)add(G1,"Address says what the page is about","pass","Your URL itself tells Google and customers the topic.","",4);
    else if(slug&&slug!=="/")add(G1,"Address doesn't mention the topic","warn","A URL like /"+kw.replace(/[^a-z0-9]+/g,"-")+" is clearer than a generic one.","Rename the page address to include '"+kw+"', and redirect the old address to the new one.",5);
    if(/_/.test(slug))add(G1,"Underscores in the address","warn","Google reads hyphens as word separators; underscores glue words together.","Use hyphens between words in page addresses.",3);
    if(slug.length>75)add(G1,"Very long page address","warn","Long addresses look messy when shared and can get cut off.","Shorten it to the topic plus a word or two.",3);
  }
  add(G1,"Mobile setup (viewport)",p.viewport?"pass":"fail",p.viewport?"Your page is set up to display properly on phones, where most searches happen.":"A viewport tag is the setting that makes a page fit a phone screen. Without it, your page may look tiny on phones — and Google checks the mobile version first.",p.viewport?"":"Add the viewport meta tag, or switch to a mobile-responsive theme.",8);
  add(G1,"Canonical tag",p.canonical?"pass":"warn",p.canonical?"You've told Google which version of this page is the main one.":"A canonical tag names the main version of a page. Without one, duplicate versions can split your ranking power.",p.canonical?"":"Most SEO plugins add this automatically — check yours is switched on.",3);
  add(G1,"Social sharing tags (Open Graph)",p.ogTitle?"pass":"warn",p.ogTitle?"When someone shares your page, it shows a proper title and image.":"Open Graph tags control the title and image shown when a link is shared. Without them, shared links may show a random title or no image, which kills clicks.",p.ogTitle?"":"Add Open Graph tags — SEO plugins do this in one click.",3);
  var schema=schemaRow(p);
  add(G1,"Schema markup",schema.status,schema.detail,schema.fix,5).schemaState=schema.state;

  var G2="2 · Does it say what it's about?";
  if(!title)add(G2,"No page title","fail","The page title is the blue headline on Google and one of the most important on-page signals you control.","Write a 50–60 character title starting with '"+topic+"'. Use the copy-paste fix below.",12);
  else{
    if(title.length>=50&&title.length<=60)add(G2,"Title length is right ("+title.length+" chars)","pass","50–60 characters is long enough to be descriptive, short enough not to be cut off on Google.","",6);
    else if(title.length>60)add(G2,"Title too long ("+title.length+" chars)","warn","At "+title.length+" characters your title is over the 50–60 character guide, so Google may cut it off and hide your best words.","Trim it to 50–60 characters. Put '"+kw+"' first; drop filler words.",8);
    else if(title.length>=30)add(G2,"Title a bit short ("+title.length+" chars)","warn","At "+title.length+" characters your title is a bit short — the guide is 50–60 characters, so you have free advertising space on Google going unused.","Expand it to 50–60 characters with the topic and a benefit.",6);
    else add(G2,"Title too short ("+title.length+" chars)","warn","At "+title.length+" characters your title is well under the 50–60 character guide. You're wasting free advertising space on Google.","Expand it to 50–60 characters with the topic and a benefit.",8);
    if(hasPhrase(title,kw)||phraseWordsHit(title,kw)>=0.75)add(G2,"Title says what the page is about","pass","Exactly what Google and customers scan for first.","",10);
    else if(phraseWordsHit(title,kw)>=0.4)add(G2,"Title only partly says the topic","warn","Some topic words are there, but the full phrase people search isn't.","Work '"+kw+"' into the title naturally, near the start.",8);
    else add(G2,"Title never says '"+kw+"'","fail","If people search '"+kw+"' and your title never says it, Google has little reason to show you.","Rewrite the title to start with '"+topic+"'. Copy-paste version below.",12);
  }
  if(!meta)add(G2,"No page description","fail","The meta description is the grey text under your blue link on Google. Without one, Google invents it from random page text — your free ad, wasted.","Write 120–160 characters: what you offer, where, and a reason to click. Use the suggestion below.",10);
  else{
    if(meta.length>=120&&meta.length<=160)add(G2,"Description length is right ("+meta.length+" chars)","pass","Fits Google's display without being cut off.","",5);
    else if(meta.length>160)add(G2,"Description too long ("+meta.length+" chars)","warn","The end — often your call to action — gets cut off.","Trim to 120–160 characters, keeping the offer and action early.",7);
    else add(G2,"Description too short ("+meta.length+" chars)","warn","Short, vague descriptions get fewer clicks. This is free ad space.","Expand to 120–160 characters with the topic and a reason to choose you.",7);
    if(/welcome to|we make many|contact us for more information/i.test(meta))add(G2,"Description sounds generic","fail","'Welcome to our website' tells a customer nothing and earns no clicks.","Replace it with the specific offer: what, where, for whom, and what to do next.",9);
    else if(phraseWordsHit(meta,kw)>=0.4)add(G2,"Description mentions the topic","pass","Google bolds matching words, which draws the eye to your result.","",5);
    else add(G2,"Description doesn't mention the topic","warn","Matching words get bolded on Google and lift clicks.","Include '"+kw+"' naturally in the description.",6);
  }
  if(p.h1s.length===0)add(G2,"No main heading (H1)","fail","The H1 is the one big main heading at the top of the page. It tells visitors and Google the page's topic at a glance.","Add one clear H1 containing '"+kw+"'.",10);
  else if(p.h1s.length>1)add(G2,p.h1s.length+" main headings (H1)","warn","An H1 is the one big main heading at the top of a page. Several of them blur what the page is mainly about.","Keep one H1 with the topic; demote the rest to H2.",6);
  else if(phraseWordsHit(h1,kw)>=0.4)add(G2,"Main heading matches the topic","pass","Visitors and Google instantly see they're in the right place.","",8);
  else add(G2,"Main heading doesn't match the topic","warn","'"+h1+"' doesn't mention '"+kw+"'. Visitors who searched that may bounce straight back.","Change the H1 to include '"+kw+"', e.g. '"+topic+(loc&&!hasPhrase(kw,loc)?" in "+loc:"")+"'.",9);
  add(G2,"Subheadings (H2)",p.h2count>=2?"pass":"warn",p.h2count>=2?"You have "+p.h2count+" subheadings breaking the page into scannable sections.":"H2s are the smaller subheadings that break a page into sections. With few or none, walls of text get skipped by readers and Google alike.",p.h2count>=2?"":"Add H2 subheadings for each section, using words customers search.",5);

  var G3="3 · Is the content strong enough?";
  var wc=words(content).length;
  if(wc>=600)add(G3,"Substantial content ("+wc+" words)","pass","Enough depth to answer the search properly and cover related questions. (600 words is our guide, not a Google rule.)","",8);
  else if(wc>=300)add(G3,"Decent content ("+wc+" words)","warn","Short pages usually answer fewer customer questions. Our guide is 300 words as a minimum and 600 as a stronger target — that's our guide, not a Google rule.","Add sections answering the top 3 questions customers ask about this.",6);
  else add(G3,"Short page ("+wc+" words)","fail","Short pages usually answer fewer customer questions. Our guide is 300 words as a minimum and 600 as a stronger target — that's our guide, not a Google rule.","Expand toward 600 words: what it is, who it's for, prices/process, FAQs, proof.",11);
  if(phraseWordsHit(content,kw)>=0.6)add(G3,"Page text covers the topic","pass","The words people search actually appear in your text.","",8);
  else add(G3,"Page text barely mentions '"+kw+"'","fail","Google can't rank you for a topic your page hardly talks about.","Use '"+kw+"' naturally in the first paragraph and a subheading.",11);
  var first100=words(content).slice(0,100).join(" ");
  if(phraseWordsHit(first100,kw)>=0.4)add(G3,"Topic appears early","pass","The opening lines confirm the page matches the search — for Google and impatient humans.","",5);
  else add(G3,"Topic missing from the opening","warn","As a rule of thumb, saying what the page is about in the first couple of sentences helps visitors and Google. Yours don't mention the topic.","Mention '"+kw+"' in the first two sentences.",7);
  var sentences=content.split(/[.!?]+/).filter(function(s){return s.trim().length>2});
  var avg=sentences.length?wc/sentences.length:0;
  if(avg&&avg<=22)add(G3,"Easy to read (avg "+Math.round(avg)+" words/sentence)","pass","Short sentences keep phone readers scrolling instead of bouncing.","",4);
  else if(avg)add(G3,"Hard to read (avg "+Math.round(avg)+" words/sentence)","warn","Long sentences lose mobile readers, and short visits send Google a bad signal.","Break sentences over ~20 words into two.",5);
  if(/\b(call|book|order|buy|contact|get a quote|visit us|phone|whatsapp)\b/i.test(content))add(G3,"Clear next step for visitors","pass","Ranking is pointless if visitors don't know what to do next. Yours tells them.","",5);
  else add(G3,"No clear next step","warn","No call, book, order or contact prompt found. Traffic without action is just a vanity number.","Add one obvious action near the top and bottom: call, book, or order.",7);
  if(/\b(review|reviews|testimonial|rated|stars|customers say|trusted|since \d{4}|years of experience)\b/i.test(content))add(G3,"Trust signals present","pass","Reviews and track record help both rankings and conversions.","",4);
  else add(G3,"No trust signals","warn","Nothing about reviews, experience or happy customers. Strangers need a reason to pick you.","Add 2–3 short customer quotes and how long you've been doing this.",6);
  if(p.imgTotal===0)add(G3,"No images on the page","warn","Images break up text and can rank in image search, bringing extra traffic.","Add real photos of your work, named with the topic.",4);
  else if(p.imgNoAlt===0)add(G3,"All "+p.imgTotal+" images described (alt text)","pass","Alt text is a short written description of a photo. With it, Google can 'see' your images, and screen readers can describe them.","",5);
  else add(G3,p.imgNoAlt+" of "+p.imgTotal+" images missing alt text","warn","Alt text is a short written description of a photo. Without it, Google can't see those images — missed ranking and accessibility.","Describe each image in its alt text, including the topic where honest.",6);
  if(p.internalLinks>=3)add(G3,"Links to your other pages ("+p.internalLinks+")","pass","Internal links spread ranking power and keep visitors exploring.","",5);
  else add(G3,"Few links to your other pages ("+p.internalLinks+")","warn","Orphan pages rank worse and visitors hit a dead end.","Link to 3+ related pages using descriptive words, not 'click here'.",6);

  if(isLocal){
    var G4="4 · Local visibility";
    var everywhere=title+" "+meta+" "+h1+" "+content;
    if(loc&&hasPhrase(everywhere,loc))add(G4,"City mentioned on the page","pass","'"+loc+"' appears, helping you match 'near me' and city searches.","",7);
    else add(G4,"City not mentioned on the page","fail","Local customers search with a place name. If your visible page never says "+(loc||"your city")+", Google matches competitors who do.","Put "+(loc||"your city")+" in the title, heading and first paragraph.",10);
    if(hasPhone||/\b(open|hours|monday|tuesday|am|pm)\b/i.test(content))add(G4,"Contact / hours info found","pass","Local searchers want to call or visit now. That info is on the page.","",5);
    else add(G4,"No phone number or hours found","warn","Local visitors who can't call or check hours go to the next result.","Add phone, address and opening hours — identical to your Google Business Profile.",8);
    add(G4,"Google Business Profile","warn","This audit can't see your profile, but for local searches the map listing often matters more than the website.","Claim your free Google Business Profile, complete every field, add photos, and ask happy customers for reviews.",9);
  }

  /* four plain-English areas only */
  var AREA_READ="What Google reads on your page",
      AREA_EASY="How quick and easy your site is to use",
      AREA_BIZ="What your pages say about your business",
      AREA_TRUST="Links and trust";
  checks.forEach(function(c){
    var l=c.label;
    if(/Mobile setup|https|to read \(avg|images|No images|Underscores|Very long page address/i.test(l))c.group=AREA_EASY;
    else if(/Links to your other pages|Few links|Trust signals|No trust signals|Schema markup|Social sharing|Canonical/i.test(l))c.group=AREA_TRUST;
    else if(/content \(|clear next step|No clear next step|City|Contact \/ hours|No phone number|Google Business Profile/i.test(l))c.group=AREA_BIZ;
    else c.group=AREA_READ;
  });
  var totalW=0,earned=0;
  checks.forEach(function(c){totalW+=c.weight;earned+=c.weight*(c.status==="pass"?1:c.status==="warn"?0.45:0)});
  var score=totalW?Math.round(earned/totalW*100):0;
  var grade=score>=85?"A":score>=70?"B":score>=55?"C":score>=40?"D":"F";
  var vt,vx;
  if(score>=85){vt="Strong page — now it's about authority";vx="The page basics are handled. Your next gains come from reviews, backlinks from real sites, and publishing answers to customer questions. Don't buy cheap link packages — that's the fastest way to undo this."}
  else if(score>=60){vt="Close — a few fixes from competing";vx="The foundation is there, but the gaps below are exactly what competitors exploit. Fix the 7 fixes below first. Re-audit to confirm the score moved, then check back monthly — Google typically needs 3–6 months to show the full benefit."}
  else if(score>=40){vt="Google can see you, but has little reason to rank you";vx="A real business can be hidden behind a generic page. The good news: these are copy-and-settings fixes, not a rebuild. Start with the 2 free fixes below."}
  else{vt="Effectively invisible — but fixable";vx="Right now Google has almost nothing to rank: the page doesn't clearly say what you offer, where, or for whom. Work through the 7 fixes below first; each one is a same-day job."}
  /* honesty strip: what the score means, per band, with a realistic timeline */
  var honestyText,honestyFixTime,honestyFixText;
  if(score>=85){
    honestyText="Your page's basics are in good shape. This score only covers this page itself, so the remaining fixes are polish, not rescue work — rankings from here depend on reviews, backlinks and time, which this audit can't see.";
    honestyFixTime="An afternoon";honestyFixText="to polish the items below";
  }else if(score>=60){
    honestyText="Your page's basics are mostly in place. Fixing the items below usually takes a day; Google typically needs 3–6 months to show the benefit — check back monthly.";
    honestyFixTime="About a day";honestyFixText="to fix the items below";
  }else if(score>=40){
    honestyText="Some basics are in place, but key signals Google and customers look for are missing or unclear. Fixing the items below usually takes a day or two of copy and settings changes — then Google typically needs 3–6 months to show the benefit, so check back monthly rather than judging it in the first weeks.";
    honestyFixTime="A day or two";honestyFixText="to fix the items below";
  }else{
    honestyText="Most of the basics Google needs are missing, so this page is hard for Google to understand and show. The first fixes are also the biggest wins: start with the 2 free fixes below, work through the rest over the week, and expect Google to need 3–6 months after that to show the benefit — check back monthly.";
    honestyFixTime="A day to start";honestyFixText="on the items below over the week";
  }
  var intent=classifyIntent(kw,isLocal);

  /* render */
  lastLiveUrl=isLive?(url||""):"";
  lastShareUrl=url||"";
  lastShareScore=score;
  $("results").classList.add("show");
  if(isLive){
    $("auditFor").innerHTML='<span class="audit-live-badge"><span class="dot"></span>Your live audit</span><span class="audit-live-url">'+esc(label||url||"")+'</span>';
  }else if(isSample){
    $("auditFor").innerHTML='<span class="audit-live-badge"><span class="dot"></span>Sample audit</span><span class="audit-live-url">'+esc(label||"")+'</span>';
  }else{
    $("auditFor").innerHTML='<span class="audit-live-badge"><span class="dot"></span>Your audit</span><span class="audit-live-url">'+esc(label||url||"")+'</span>';
  }
  paintScore(score,true);
  var gradeEl=$("gradeText");
  gradeEl.textContent="Grade "+grade;
  gradeEl.className="grade-pill"+(score>=85?" good":score<40?" bad":"");
  /* Hour 23: badge + score note only when a live audit found an AI
     search crawler blocked; hidden and cleared in every other state
     (sample, not checked, unreadable, allowed). Never in setScoreAfter. */
  var aiBadge=$("aiBlockedBadge"),aiNote=$("aiScoreNote");
  if(aiSearchBlocked(aiRobots)){
    aiBadge.textContent="AI search blocked — "+aiPlainNameList(aiRobots.blocked)+" can't read this page yet.";
    aiBadge.hidden=false;
    aiNote.textContent="Fixing the AI block adds no points, but it lets AI assistants read your page — the score can't show that yet.";
    aiNote.hidden=false;
  }else{
    aiBadge.hidden=true;aiBadge.textContent="";
    aiNote.hidden=true;aiNote.textContent="";
  }
  setScoreNote(score);
  $("verdictSentence").textContent=score>=80
    ?"Your site is in good shape, Google can find and understand it."
    :score>=60
    ?"OK, but Google is missing you. Fix the 2 things below first."
    :score>=40
    ?"Your site is hard for Google to read. Fix the 2 things below first."
    :"Google is struggling to understand your site at all. Fix the 2 things below first.";
  var bandKey=score>=80?"high":score>=60?"mid":score>=40?"low":"vlow";
  Array.prototype.forEach.call(document.querySelectorAll(".band"),function(b){
    b.classList.toggle("active",b.getAttribute("data-band")===bandKey);
  });
  $("honestyText").textContent=honestyText;
  $("honestyFixTime").textContent=honestyFixTime;
  $("honestyFixText").textContent=honestyFixText;
  $("topicChip").textContent="We read your page as being about: "+topic;
  var nPass=checks.filter(function(c){return c.status==="pass"}).length;
  var nWarn=checks.filter(function(c){return c.status==="warn"}).length;
  var nFail=checks.filter(function(c){return c.status==="fail"}).length;
  var nNot=checks.filter(function(c){return c.status==="notchecked"}).length;
  $("honestyLine").textContent="This score is our own measure of your page — "+checks.length+" checks, all run on this one page. No outside tool can see how Google rates you, so we never claim to.";
  if(wc<40){$("thinPageLine").hidden=false;$("thinPageLine").textContent="This page has only "+wc+" words Google can read — write what you sell first, then re-check. The content checks below are all measuring that one missing thing.";}else{$("thinPageLine").hidden=true;$("thinPageLine").textContent="";}
  if(topicGuessed&&wc>=40){$("guessedTopicLine").hidden=false;$("guessedTopicLine").textContent=topic==="Your Service"?"We couldn't tell what this page is about, so we used 'Your Service' as a stand-in — the topic checks below are grading that guess, not your business. Write one clear sentence about what you sell, then re-check.":"We guessed your page is about '"+topic+"' from one word in your page address or title — if that's wrong, the topic checks below are grading the wrong thing. Write one clear sentence about what you sell, then re-check.";}else{$("guessedTopicLine").hidden=true;$("guessedTopicLine").textContent="";}
  if (score < 40) { $("lowScoreLine").hidden = false; $("lowScoreLine").textContent = "A score this low is normal for a brand-new site — it is a list of missing basics, not a penalty, and not a broken site. The fixes below are small jobs, not a rebuild."; } else { $("lowScoreLine").hidden = true; $("lowScoreLine").textContent = ""; }
  $("counts").innerHTML='<span class="pill fix">'+nFail+' to fix</span><span class="pill warn">'+nWarn+' to improve</span><span class="pill pass">'+nPass+' already good</span>'+(nNot>0?'<span class="pill info">'+nNot+' not checked</span>':"");
  $("checksCounts").textContent=nFail+" to fix · "+nWarn+" to improve · "+nPass+" already good"+(nNot>0?" · "+nNot+" not checked":"");

  var groupNames=[AREA_READ,AREA_EASY,AREA_BIZ,AREA_TRUST];
  var areaRaw=groupNames.map(function(g){
    var items=checks.filter(function(c){return c.group===g}),tw=0,ew=0;
    items.forEach(function(c){tw+=c.weight;ew+=c.weight*(c.status==="pass"?1:c.status==="warn"?0.45:0)});
    return {name:g,pct:tw?Math.round(ew/tw*100):0,tw:tw};
  });
  /* each area's share of the 100 points, from the same check weights that make the score;
     rounded shares are adjusted so they add up to exactly 100 */
  var exactShares=areaRaw.map(function(a){return totalW?a.tw/totalW*100:0});
  var roundedShares=exactShares.map(function(v){return Math.floor(v)});
  var shareLeft=100-roundedShares.reduce(function(a,b){return a+b},0);
  exactShares.map(function(v,i){return {i:i,frac:v-Math.floor(v)}})
    .sort(function(a,b){return b.frac-a.frac})
    .forEach(function(o){if(shareLeft>0){roundedShares[o.i]++;shareLeft--}});
  $("scoreHowLine").textContent="How your score is worked out: "+roundedShares.join(" + ")+" = 100";
  $("scoreHowList").innerHTML=areaRaw.map(function(a,i){
    return '<li><span>'+esc(a.name)+' —</span><b>'+roundedShares[i]+' of 100 points</b></li>';
  }).join("");
  var areaScores=areaRaw.slice().sort(function(a,b){return a.pct-b.pct});
  $("catScores").innerHTML=areaScores.map(function(a){
    var col=a.pct>=70?"var(--green)":a.pct>=45?"var(--amber)":"var(--red)";
    var letter=a.pct>=85?"A":a.pct>=70?"B":a.pct>=55?"C":a.pct>=40?"D":"F";
    var status=a.pct>=70?"Good":a.pct>=45?"Needs work":"Fix first";
    return '<div class="cat-row"><b>'+esc(a.name)+'</b><span class="cat-meta"><span class="cat-grade" aria-label="Grade '+letter+'">'+letter+'</span><span class="cat-status" style="color:'+col+'">'+status+'</span><span class="pct">'+a.pct+'%</span></span><div class="bar"><i style="width:'+a.pct+'%;background:'+col+'"></i></div></div>';
  }).join("");

  /* Google preview + what we read */
  $("serpFav").textContent=(name||"S").trim().charAt(0).toUpperCase()||"S";
  $("serpUrl").textContent=(url||"yourwebsite.com").replace(/^https?:\/\//,"").replace(/\/$/,"").replace(/\//g," › ");
  $("serpTitle").textContent=title||"(No title — Google will invent one)";
  $("serpDesc").textContent=meta||"(No description — Google will grab random text from the page)";
  $("serpNote").innerHTML=!meta?"<b>No description:</b> Google invents this from random page text. Write your own — suggestion below.":
    /welcome to/i.test(meta)?"<b>Generic description:</b> this is your free Google ad. Make it say what you offer and where.":
    meta.length<120?"<b>Short description:</b> you're leaving free ad space unused. Expand it below.":
    "<b>Readable and specific.</b> This is what earns the click over the result above you.";
  var readRows=[
    ["Topic detected",topic],["Business name",name],
    loc?["City detected",loc]:null,
    ["Words on the page",String(wc)],
    ["Images",p.imgTotal+" ("+p.imgNoAlt+" without alt text)"],
    ["Links to your pages",String(p.internalLinks)]
  ].filter(Boolean);
  $("readRows").innerHTML=readRows.map(function(r){
    return '<div class="row"><div class="what"><b>'+esc(r[1])+'</b><span>'+esc(r[0])+'</span></div></div>';
  }).join("");

  var sugTitle=(function(){
    if(isSample)return "Sunrise Bakery | Fresh Bread, Cakes & Pastries in Austin";
    var withLoc=loc&&isLocal&&!hasPhrase(kw,loc)?" in "+loc:"";
    var cands=[topic+withLoc+" | "+name,name+" | "+topic+withLoc,topic+" | "+name,name+" | "+topic,topic+withLoc,name];
    var inBand=cands.filter(function(c){return c.length>=50&&c.length<=60});
    if(inBand.length)return inBand[0];
    var fits=cands.filter(function(c){return c.length<=60}).sort(function(a,b){return b.length-a.length});
    return fits.length?fits[0]:cands[cands.length-1].slice(0,60).trim();
  })();
  var sugMeta=name+" offers "+kw+(loc&&isLocal?" in "+loc:"")+". "+(isLocal?"Local, trusted and easy to book — call today for a fast, friendly quote.":"Clear pricing, honest advice and an easy next step — get started today.");
  if(sugMeta.length<120)sugMeta=sugMeta.replace(/\.$/,"")+" — get in touch today to get started.";
  if(sugMeta.length>160)sugMeta=sugMeta.slice(0,157).trim()+"…";
  var sugH1=isSample?sugTitle:topic+(loc&&isLocal&&!hasPhrase(kw,loc)?" in "+loc:"");
  /* drafter (free-tool Edit 4): 2 title options + 2 description options,
     built only from the page's own words. When the page's own text is
     too thin to draft from, the box says so honestly instead of
     inventing copy. The report keeps using option 1 as the suggested
     title/description, as before. */
  var wordSet=pageWordSet(p);
  var dTitles=draftTitles(p,topic,name,loc,isLocal,sugTitle,wordSet);
  var dDescs=draftDescriptions(p,name,wordSet);
  var drafterThin=wc<40||dTitles.length<2||dDescs.length<2;
  var thinMsg=wc<40
    ?"Your page only gives me "+wc+" words to work with — add one sentence about what you sell and I'll draft a better one."
    :"I couldn't draft a title and description from the words on this page yet — add one clear sentence saying what you sell, with your business name, and I'll draft them for you.";
  if(!drafterThin){sugTitle=dTitles[0];sugMeta=dDescs[0];}
  var suggestions=drafterThin?[]:[
    ["Title option 1 · "+dTitles[0].length+" characters",dTitles[0],lengthVerdict(dTitles[0].length,"title")],
    ["Title option 2 · "+dTitles[1].length+" characters",dTitles[1],lengthVerdict(dTitles[1].length,"title")],
    ["Description option 1 · "+dDescs[0].length+" characters",dDescs[0],lengthVerdict(dDescs[0].length,"description")],
    ["Description option 2 · "+dDescs[1].length+" characters",dDescs[1],lengthVerdict(dDescs[1].length,"description")],
    ["Suggested main heading",sugH1],
    ["Search intent advice",intent.advice]
  ];

  /* plain-English steps for each top fix, written for a non-technical owner */
  function stepsFor(c){
    var label=c.label,city=loc||"your city",slug=kw.replace(/[^a-z0-9]+/g,"-");
    if(/noindex/i.test(label))return[
      "Open your website editor and look for the SEO or visibility settings for this page (in WordPress: Settings → Reading).",
      "Untick or switch off anything like “Discourage search engines” or “Hide from search engines”, then save.",
      "Wait a few days, then search Google for site:"+(p.host||"yourwebsite.com")+" to check the page now appears."];
    if(/https/i.test(label))return[
      "Log in to your hosting account (where you pay for your website) and look for “SSL” or “Security”.",
      "Switch on the free SSL certificate — most hosts do this in one click — and turn on “force https” if it is offered.",
      "Open your site and check the address starts with https:// and shows a padlock, with no warning."];
    if(/Address doesn't mention|Underscores in the address|Very long page address/i.test(label))return[
      "Open this page in your website editor and find its address setting (often called URL, slug or permalink, under page or SEO settings).",
      "Change the last part of the address to: "+slug,
      "Save, and if your editor asks, say yes to redirecting the old address to the new one so old links still work."];
    if(/Mobile setup/i.test(label))return[
      "Open this page on your phone. If the text looks tiny and you have to pinch to read it, this is why.",
      "Switch to a mobile-friendly (responsive) theme in your website editor or template — or ask whoever built the site to add the mobile viewport setting.",
      "Check the page on your phone again: the text should be readable straight away, with no zooming."];
    if(/Canonical/i.test(label))return[
      "Open the SEO settings or SEO plugin for this page in your website editor.",
      "Check the canonical / “main version of this page” setting is switched on — most SEO plugins do this automatically with one toggle.",
      "Save. You don't need to type anything; just make sure it is on."];
    if(/Social sharing/i.test(label))return[
      "Open the SEO or social sharing settings for this page in your website editor.",
      "Copy the sharing title from the box below, paste it in, and upload a clear photo of your work.",
      "Save, then send the link to yourself in a message to check it looks right."];
    if(/Schema/i.test(label)&&c.schemaState==="invalid")return[
      "Ask whoever built your site to fix the broken block — or remove it and add fresh LocalBusiness code with a schema generator. The code in the box below is a starting point to hand them.",
      "Check the fixed code free in Google's Rich Results Test before it goes live.",
      "Publish, then paste your link above again to check this item now passes."];
    if(/Schema/i.test(label))return[
      "Open your SEO plugin or settings and look for “Schema” or “Local business” information.",
      "Fill in your business name, city, phone number and opening hours — the plugin writes the hidden code for you. If there is no plugin option, copy the code from the box below and ask whoever built your site to add it.",
      "Save and publish. No coding needed."];
    if(/page title|Title too|Title a bit short|Title only partly|Title never says/i.test(label))return[
      "Open this page in your website editor.",
      "Find the SEO settings for this page (often labelled “SEO title” or “Meta title” — the exact clicks are under “Where to click” below).",
      "Delete the current title, copy the new title from the box below, and paste it in. Aim for 50–60 characters.",
      "Save and publish."];
    if(/page description|Description too|Description sounds generic|Description doesn't mention/i.test(label))return[
      "Open this page in your website editor.",
      "Find the SEO settings for this page (look for “Meta description” or “Page description” — the exact clicks are under “Where to click” below).",
      "Delete the current text, copy the new description from the box below, and paste it in. Aim for 120–160 characters, and edit the words so they sound like you.",
      "Save and publish."];
    if(/No main heading/i.test(label))return[
      "Open this page in your editor and click at the very top of the page text.",
      "Add a new heading block and set its style to “Heading 1” (H1 means the one big main heading).",
      "Copy the heading from the box below and paste it in. Keep only one heading like this on the page.",
      "Save and publish."];
    if(/main headings \(H1\)/i.test(label))return[
      "Open this page in your editor and find the big headings.",
      "Keep only one as “Heading 1” — the one that says “"+sugH1+"” — and change the others to “Heading 2”.",
      "Save and publish, then skim the page: one main headline, smaller subheadings below it."];
    if(/Main heading doesn't match/i.test(label))return[
      "Open this page in your editor and click on the big heading at the top.",
      "Change the words to: “"+sugH1+"” (keep it set as Heading 1).",
      "Save and publish, then read the top of the page — a visitor should instantly know they're in the right place."];
    if(/Subheadings/i.test(label))return[
      "Open this page in your editor and read through the text.",
      "Add a smaller heading every few paragraphs (Heading 2) saying what that part is about — for example prices, how it works, or common questions.",
      "Save and publish, then skim: you should understand the page from the headings alone."];
    if(/Short page|Decent content/i.test(label))return[
      "Open this page in your editor and add a new section under the main text.",
      "Answer the 3 questions customers ask you most about "+kw+" — what it includes, what it costs, and how to book or order. A short paragraph each is enough.",
      "Save and publish, then paste your link above again to see the word count climb."];
    if(/Page text barely mentions/i.test(label))return[
      "Open this page in your editor.",
      "Say plainly in the first paragraph what you offer using the words “"+kw+"” — the same words customers type into Google.",
      "Use those words once more in a subheading, then save and publish. Don't force them into every sentence."];
    if(/Topic missing from the opening/i.test(label))return[
      "Open this page in your editor and click into the first paragraph.",
      "Rewrite the first two sentences so they mention “"+kw+"” straight away — start with what you offer and who it's for.",
      "Save and publish, then read the opening out loud: it should sound like how you'd explain it to a customer."];
    if(/Hard to read/i.test(label))return[
      "Open this page in your editor and read it out loud.",
      "Split every sentence where you run out of breath into two shorter ones.",
      "Save and publish. Short sentences are easier on phones, where most customers read."];
    if(/No clear next step/i.test(label))return[
      "Decide the one thing you want visitors to do: call you, book, or order.",
      "Add a clear button or line near the top of the page that says exactly that — for example “Call us today” with your phone number — and repeat it at the bottom.",
      "Save and publish, then open the page on your phone and check you can tap it easily."];
    if(/No trust signals/i.test(label))return[
      "Ask 2–3 happy customers if you can quote a sentence from them — a review or message they already sent you works.",
      "Add those quotes to this page with their first name, plus how long you've been doing this.",
      "Save and publish. Real names and real words beat “best in town” claims."];
    if(/No images/i.test(label))return[
      "Take 2–3 clear photos of your actual work, shop or team on your phone.",
      "Add them to this page in your editor. When it asks for a description (alt text), write what the photo shows, for example “"+kw+" at "+name+"”.",
      "Save and publish, then check the photos look sharp on your phone."];
    if(/missing alt text/i.test(label))return[
      "Open this page in your editor and click on each photo.",
      "Find the “alt text” or “image description” box and write a short, honest description of that photo.",
      "Save and publish. This helps Google “see” your photos, and helps blind visitors too."];
    if(/Few links/i.test(label))return[
      "Think of 3 other pages on your site a visitor here would want next — prices, contact, or a related service.",
      "Highlight a few descriptive words in this page's text and link them to those pages. Link words like “see our prices”, not “click here”.",
      "Save and publish, then click each new link to check it lands on the right page."];
    if(/City not mentioned/i.test(label))return[
      "Open this page in your editor.",
      "Add "+city+" to the main heading or first paragraph — for example “"+sugH1+"” — so local customers know you're near them.",
      "Save and publish, and check "+city+" also appears in the page title in the SEO settings."];
    if(/No phone number or hours/i.test(label))return[
      "Open this page in your editor and add your phone number and opening hours where visitors will see them — near the top, or in the footer.",
      "Copy them exactly as they appear on your Google listing, so the details match everywhere.",
      "Save and publish, then open the page on your phone and tap the number to check it dials."];
    if(/Google Business Profile/i.test(label))return[
      "Search Google for your business name. If a map listing appears, click “Own this business?” — if not, go to google.com/business and add it. It's free.",
      "Fill in every field: opening hours, phone number, services, and a few real photos.",
      "Ask 3 happy customers to leave a Google review this week — reviews are what win the map results."];
    return[
      "Open this page in your website editor.",
      c.fix||c.detail,
      "Save and publish, then paste your link above again to check the score moved."];
  }

  /* Issues: one card per problem theme (title length + title topic are one
     fix, not two), ranked by impact, capped at the top 7 issues — and the
     copy says "top 7", never claiming more. Free = top 2 in full, the rest
     are locked teasers until the order step. */
  function themeFor(c){
    var l=c.label;
    if(/page title|Title too|Title a bit short|Title only partly|Title never says/i.test(l))return "title";
    if(/page description|Description too|Description sounds generic|Description doesn't mention/i.test(l))return "meta";
    if(/main heading|Main heading/i.test(l))return "h1";
    if(/Address doesn't mention|Underscores in the address|Very long page address/i.test(l))return "address";
    return l;
  }
  function priorityFor(c){
    var l=c.label;
    if(/noindex/i.test(l))return 100;
    if(themeFor(c)==="title")return 95;
    if(themeFor(c)==="meta")return 90;
    if(themeFor(c)==="h1")return 88;
    if(/https/i.test(l))return 86;
    if(/Mobile setup/i.test(l))return 84;
    if(/City not mentioned/i.test(l))return 82;
    if(/Short page|Decent content/i.test(l))return 80;
    if(/Page text barely/i.test(l))return 78;
    if(/Google Business Profile/i.test(l))return 76;
    if(/No phone number/i.test(l))return 74;
    if(/No clear next step/i.test(l))return 72;
    if(/No trust signals/i.test(l))return 70;
    if(/Subheadings/i.test(l))return 68;
    if(/missing alt text|No images/i.test(l))return 66;
    if(/Few links/i.test(l))return 64;
    if(/Topic missing/i.test(l))return 62;
    if(/Hard to read/i.test(l))return 60;
    if(/Schema/i.test(l)&&c.schemaState==="invalid")return 78; /* broken business-details block must surface as a fix card, not hide in the detailed checks */
    if(/Schema/i.test(l))return 58;
    if(themeFor(c)==="address")return 56;
    if(/Social sharing/i.test(l))return 54;
    if(/Canonical/i.test(l))return 52;
    return 50;
  }
  /* noIssue rows (the weight-0 AI-assistants row) show in the checks but
     never become fix cards, so they can't claim points or displace a fix */
  var nonPass=checks.filter(function(c){return (c.status==="warn"||c.status==="fail")&&!c.noIssue});
  var byTheme={};
  nonPass.forEach(function(c){
    var th=themeFor(c);
    if(!byTheme[th]){byTheme[th]={primary:c,details:[c.detail],checks:[c]}}
    else{
      byTheme[th].details.push(c.detail);
      byTheme[th].checks.push(c);
      if(c.weight>byTheme[th].primary.weight)byTheme[th].primary=c;
    }
  });
  var allIssues=Object.keys(byTheme).map(function(th){
    var g=byTheme[th],c=g.primary;
    /* points this issue wins back if every check in it passes, using the
       same weights and warn/fail credit that produced the score. The
       Google Business Profile check always warns (we can't see the
       profile), so it honestly wins no points on this score. */
    var rawPoints=totalW?g.checks.reduce(function(sum,ch){
      return sum+ch.weight*(ch.status==="fail"?1:0.55);
    },0)/totalW*100:0;
    var points=/Google Business Profile/i.test(c.label)?null:Math.max(1,Math.round(rawPoints));
    return {group:c.group,label:c.label,status:c.status,fix:c.fix,weight:c.weight,points:points,
      schemaState:c.schemaState,
      detail:g.details.filter(function(d,i){return g.details.indexOf(d)===i}).join(" ")};
  }).sort(function(a,b){return priorityFor(b)-priorityFor(a)||b.weight-a.weight});
  var issues=allIssues.slice(0,7);
  var freeIssues=issues.slice(0,2),lockedIssues=issues.slice(2);
  var fixes=issues;
  var auditState={issues:issues,freeIssues:freeIssues,lockedIssues:lockedIssues,score:score,grade:grade,url:url,label:label||url||"",fixed:issues.map(function(){return false}),name:name,topic:topic,city:loc,aiRobots:aiRobots,bizType:bizType,pageText:(p.h1s.join(" ")+" "+content)};
  var histRec=recordHistoryPoint(url,score,checks);
  if(isLive&&histRec&&histRec.skipped){$("noChangeLine").hidden=false;$("noChangeLine").textContent="This check found nothing new since your last check today — same score, same fixes still to do — so no new dot was added to your history. Fix something above, then re-check and the line will move.";}else{$("noChangeLine").hidden=true;$("noChangeLine").textContent="";}
  $("orderIssuesBullet").textContent="Your score over time — every check you've run, dated, in one file. It's the proof the fixes worked.";

  /* plain words where the eye lands; the jargon term gets a plain line under it */
  function plainLabel(c){
    var l=c.label;
    if(/Hidden 'noindex'/.test(l))return "A hidden setting tells Google to hide this page";
    if(/No 'noindex' block/.test(l))return "Nothing tells Google to hide this page";
    if(/Canonical/.test(l))return c.status==="pass"?"Google knows which version of this page is the main one":"Google hasn't been told which version of this page is the main one";
    if(/Schema markup/.test(l))return c.schemaState==="invalid"?"Your labelled business details are broken":c.status==="pass"?"Your business details are labelled for Google":"Your business details aren't labelled for Google yet";
    if(/Social sharing/.test(l))return "How your page looks when someone shares it";
    if(/Mobile setup/.test(l))return c.status==="pass"?"Your page fits phone screens":"Your page isn't set up to fit phone screens";
    if(/Secure address/.test(l))return "Your web address is secure";
    if(/Not using https/.test(l))return "Your web address isn't secure yet";
    if(/No main heading/.test(l))return "No main heading";
    if(/main headings \(H1\)/.test(l))return l.replace(" (H1)","");
    if(/Subheadings/.test(l))return "Subheadings";
    if(/images described/.test(l))return l.replace("described (alt text)","described in words");
    if(/missing alt text/.test(l))return l.replace("missing alt text","with no written description");
    return l;
  }
  function jargonNote(c){
    var l=c.label;
    if(/noindex/i.test(l))return "“Noindex” is a hidden instruction in the page code that tells Google not to list the page.";
    if(/Canonical/i.test(l))return "The “canonical” setting names the main version of a page, so duplicate versions don't split your ranking power.";
    if(/Schema markup/i.test(l))return "Also called schema markup (JSON-LD) — hidden code that labels your business details for Google.";
    if(/Social sharing/i.test(l))return "Also called Open Graph tags — they control the title and image shown when someone shares your link.";
    if(/Mobile setup/i.test(l))return "The “viewport” setting is what makes a page fit a phone screen.";
    if(/https/i.test(l))return "Https is the secure version of your web address — the one with the padlock.";
    if(/AI assistants can read/i.test(l))return "Robots.txt is the file that tells Google and AI assistants which pages they may read.";
    if(/sitemap/i.test(l))return "A sitemap is a simple file that lists the pages you care about, so Google can find them.";
    if(/main heading|Subheadings/i.test(l))return "The main heading (H1) is the one big heading at the top; subheadings (H2) break the page into sections.";
    if(/alt text|images described/i.test(l))return "Alt text is a short written description of a photo, so Google and screen readers can “see” it.";
    return "";
  }
  function headlineFor(c){
    var l=c.label;
    if(themeFor(c)==="title"){
      if(!title)return "Your page has no title for Google to show.";
      if(title.length>60)return "Your page title is too long and unclear";
      if(title.length<30)return "Your page title is too short to explain your page.";
      if(title.length<50)return "Your page title is a bit short, so Google space is going to waste.";
      return "Your page title doesn't say what this page is about.";
    }
    if(themeFor(c)==="meta"){
      if(meta&&meta.length>160)return "Your Google description is too long and gets cut off.";
      return "People see your site in Google, but nothing makes them click.";
    }
    if(themeFor(c)==="h1"){
      if(p.h1s.length===0)return "Your page has no clear headline, so visitors (and Google) don't know what it's for.";
      if(p.h1s.length>1)return "Your page has several main headlines, so Google can't tell which one matters most.";
      return "Your main headline doesn't say what this page is for.";
    }
    if(/noindex/i.test(l))return "A hidden setting is telling Google to leave your page out.";
    if(/https/i.test(l))return "Your site address isn't secure, so browsers may warn visitors away.";
    if(themeFor(c)==="address")return "Your page address doesn't say what the page is about.";
    if(/Mobile setup/i.test(l))return "Your page isn't set up to fit phone screens properly.";
    if(/Canonical/i.test(l))return "Google hasn't been told which version of this page is the main one.";
    if(/Social sharing/i.test(l))return "When someone shares your page, it may look broken or blank.";
    if(/Schema/i.test(l)&&c.schemaState==="invalid")return "Your business-details code is broken, so Google can't read it.";
    if(/Schema/i.test(l))return "Google is missing the labelled details that can improve your listing.";
    if(/Subheadings/i.test(l))return "Your page is one long block, with no signposts for readers.";
    if(/Short page|Decent content/i.test(l))return "Your page doesn't answer enough customer questions yet.";
    if(/Page text barely/i.test(l))return "Your page barely mentions the thing customers are searching for.";
    if(/Topic missing/i.test(l))return "Your opening lines don't say what you offer.";
    if(/Hard to read/i.test(l))return "Your sentences are long, so phone readers give up.";
    if(/No clear next step/i.test(l))return "Visitors don't know what to do next, so they leave.";
    if(/No trust signals/i.test(l))return "Strangers have no proof that you're good at this.";
    if(/No images/i.test(l))return "Your page has no photos to show your work.";
    if(/missing alt text/i.test(l))return "Google can't see what your photos show.";
    if(/Few links/i.test(l))return "Your page is a dead end — it barely links to your other pages.";
    if(/City not mentioned/i.test(l))return "Local customers can't tell you're near them.";
    if(/No phone number/i.test(l))return "Local visitors can't call you or check your hours.";
    if(/Google Business Profile/i.test(l))return "Your free Google map listing may be missing or incomplete.";
    return l;
  }
  function copyFixFor(c){
    var l=c.label,slug=kw.replace(/[^a-z0-9]+/g,"-");
    if(themeFor(c)==="title")return sugTitle;
    if(themeFor(c)==="meta")return sugMeta;
    if(themeFor(c)==="h1")return sugH1;
    if(/noindex/i.test(l))return "Discourage search engines from indexing this site: OFF (unticked)";
    if(/https/i.test(l))return "Force HTTPS: ON";
    if(themeFor(c)==="address")return slug;
    if(/Mobile setup/i.test(l))return '<meta name="viewport" content="width=device-width, initial-scale=1">';
    if(/Canonical/i.test(l))return url||"https://yourwebsite.com/this-page";
    if(/Social sharing/i.test(l))return sugTitle;
    if(/Schema/i.test(l))return '{"@context":"https://schema.org","@type":"LocalBusiness","name":"'+name+'","address":{"@type":"PostalAddress","addressLocality":"'+(loc||"[your city]")+'"}}';
    if(/Subheadings/i.test(l))return "Prices\nHow it works\nCommon questions";
    if(/Short page|Decent content/i.test(l))return "About "+kw+" at "+name+": what it includes, what it costs, and how to book or order. [Write one short paragraph answering each of those three.]";
    if(/Page text barely|Topic missing/i.test(l))return name+" offers "+kw+(loc&&isLocal?" in "+loc:"")+". [Add one sentence saying who it is for and what to do next.]";
    if(/Hard to read/i.test(l))return "We offer "+kw+". Here is what it costs. Call us to get started.";
    if(/No clear next step/i.test(l))return "Call "+name+" today: [your phone number]";
    if(/No trust signals/i.test(l))return "Hi [name], thanks for choosing "+name+". Would you leave us a short Google review? It really helps other customers find us.";
    if(/No images|missing alt text/i.test(l))return topic+" at "+name;
    if(/Few links/i.test(l))return "See our prices · Contact us · More about "+kw;
    if(/City not mentioned/i.test(l))return sugH1;
    if(/No phone number/i.test(l))return "Call us: [your phone number] · Open: [your opening hours]";
    if(/Google Business Profile/i.test(l))return name+" · "+(loc||"[your city]")+" · [your phone number] · [your opening hours]";
    return c.fix||c.detail;
  }
  function whereFor(c){
    var l=c.label;
    if(themeFor(c)==="title"||themeFor(c)==="meta"){
      var field=themeFor(c)==="title"?"SEO title":"meta description (the grey text under your Google link)";
      return [["WordPress","Pages → open this page → scroll to the SEO box (Yoast or Rank Math) → "+field+" field."],
        ["Wix","Pages → this page → Page settings (···) → Advanced SEO → "+field+" field."],
        ["Shopify","Online Store → Pages (or Products) → open this item → Search engine listing → Edit website SEO → "+field+" field."]];
    }
    if(/noindex/i.test(l))return [["WordPress","Settings → Reading → “Discourage search engines from indexing this site” — untick it."],
      ["Wix","Pages → this page → Page settings (···) → Advanced SEO → make sure “Show this page in search results” is on."],
      ["Shopify","Online Store → Preferences → check the password page is off, so the store is public."]];
    if(/https/i.test(l))return [["Your host","Log in where you pay for hosting → SSL or Security → switch on the free certificate and “force https”."],
      ["WordPress","Settings → General → check both addresses start with https:// once the certificate is on."],
      ["Wix / Shopify","HTTPS is automatic — if the padlock is missing, contact their support from your dashboard."]];
    if(themeFor(c)==="address")return [["WordPress","Pages → open this page → Permalink / URL slug field in the right-hand panel."],
      ["Wix","Pages → this page → Page settings (···) → Page URL."],
      ["Shopify","Online Store → Pages → open this page → Search engine listing → Edit website SEO → URL handle."]];
    if(/Google Business Profile/i.test(l))return [["Google","Search Google for your business name → “Own this business?” — or go to google.com/business and add it free."]];
    if(/Schema|Canonical|Social sharing|Mobile setup/i.test(l))return [["WordPress","Open the SEO plugin settings (Yoast or Rank Math) for this page — these options are toggles or fields there."],
      ["Wix","Pages → this page → Page settings (···) → Advanced SEO."],
      ["Shopify","Online Store → Pages → open this page → Search engine listing → Edit website SEO. If the option isn't there, your theme handles it — ask Shopify support."]];
    /* page-content fixes: heading, text, photos, links, city, phone, trust */
    return [["WordPress","Pages → open this page → click the text, heading or photo you want to change."],
      ["Wix","Open the page in the editor → click the text, heading or photo you want to change."],
      ["Shopify","Online Store → Pages → open this page → click into the content box (use the heading menu for headings)."]];
  }
  function timeFor(c){
    var l=c.label;
    if(/noindex/i.test(l))return 10;
    if(/https/i.test(l))return 15;
    if(themeFor(c)==="address")return 10;
    if(/Mobile setup/i.test(l))return 15;
    if(/Canonical|Social sharing/i.test(l))return 10;
    if(/Schema/i.test(l))return 20;
    if(themeFor(c)==="title")return 10;
    if(themeFor(c)==="meta")return 15;
    if(themeFor(c)==="h1")return 10;
    if(/Subheadings/i.test(l))return 15;
    if(/Short page|Decent content/i.test(l))return 30;
    if(/Page text barely/i.test(l))return 20;
    if(/Topic missing/i.test(l))return 15;
    if(/Hard to read/i.test(l))return 15;
    if(/No clear next step/i.test(l))return 15;
    if(/No trust signals/i.test(l))return 20;
    if(/No images/i.test(l))return 20;
    if(/missing alt text/i.test(l))return 15;
    if(/Few links/i.test(l))return 15;
    if(/City not mentioned/i.test(l))return 15;
    if(/No phone number/i.test(l))return 15;
    if(/Google Business Profile/i.test(l))return 20;
    return 15;
  }
  function checkFor(c){
    var l=c.label,host=p.host||"yourwebsite.com";
    if(themeFor(c)==="title")return "Open your homepage — the words in your browser tab at the top should now be your new title. In a few days, search Google for your site name — your new title should be the blue link text.";
    if(themeFor(c)==="meta")return "Search Google for your site name in a few days — your new description should be the grey text under the blue link.";
    if(themeFor(c)==="h1")return "Open your page — the big heading at the top should be your new main heading, and there should be only one big heading like it on the page. Then re-run this check.";
    if(/Short page|Decent content/i.test(l))return "Re-run this check — the word count should be higher and this item should pass.";
    if(/Topic missing|Page text barely/i.test(l))return "Read the first paragraph out loud — it should mention what you offer straight away.";
    if(/Hard to read/i.test(l))return "Read the page out loud — the sentences should feel short and easy to follow.";
    if(/No clear next step/i.test(l))return "Open the page on your phone — the button or phone number should be easy to see and tap.";
    if(/No trust signals/i.test(l))return "Open the page — the customer quotes should be easy to see.";
    if(/No images/i.test(l))return "Open the page — the photos should be there and look sharp on a phone.";
    if(/missing alt text/i.test(l))return "Re-run this check — this item should now pass.";
    if(/Few links/i.test(l))return "Click each new link — it should land on the right page.";
    if(/City not mentioned/i.test(l))return "Open the page — your city should now be named in the heading or first paragraph. Then re-run this check.";
    if(/No phone number/i.test(l))return "Open the page on your phone and tap the number — it should dial.";
    if(/Google Business Profile/i.test(l))return "Search Google for your business name — your map listing should show your hours, photos and services.";
    if(/noindex/i.test(l))return "Search Google for site:"+host+" — the page should now appear.";
    if(/https/i.test(l))return "Open your site — the address should start with https:// and show a padlock.";
    if(themeFor(c)==="address")return "Open the new address — the page should load, and the old address should send visitors to the new one.";
    if(/Mobile setup/i.test(l))return "Open the page on your phone — the text should be readable with no pinching or zooming.";
    if(/Subheadings/i.test(l))return "Skim the page — you should understand it from the subheadings alone.";
    if(/Schema/i.test(l)&&c.schemaState==="invalid")return "Check the fixed code free in Google's Rich Results Test — it should read your business details with no errors. Then re-run this check; this item should now pass.";
    return "Re-run this check — this item should now show as fixed.";
  }
  function stepsHtml(c){return stepsFor(c).map(function(s){return "<li>"+esc(s)+"</li>"}).join("")}
  function copyBoxHtml(c,idSuffix){
    var text=copyFixFor(c);
    var note=text.length+" characters";
    if(themeFor(c)==="title")note+=text.length>=50&&text.length<=60?" — in the 50–60 character guide":" — fits on Google";
    if(themeFor(c)==="meta")note+=" — aim 120–160";
    return '<div class="copy-box"><div class="k">Copy and paste this · '+note+'</div><div class="v" id="fixCopy'+idSuffix+'">'+esc(text)+'</div><button class="btn btn-primary copy-btn" type="button" data-copy="fixCopy'+idSuffix+'">Copy</button></div>';
  }
  function fixDetailHtml(c,idSuffix){
    return '<p class="why-label">Why it matters</p><p class="why-text">'+esc(c.detail)+'</p>'
      +'<p class="do-label">Do this, in order:</p><ol class="do-steps">'+stepsHtml(c)+'</ol>'
      +copyBoxHtml(c,idSuffix)
      +'<p class="why-label">Where to click</p><ul class="where-list">'
      +whereFor(c).map(function(w){return "<li><b>"+esc(w[0])+":</b> "+esc(w[1])+"</li>"}).join("")+'</ul>'
      +'<p class="how-long">How long: about '+timeFor(c)+' minutes</p>'
      +'<div class="check-box"><b>How to check it worked</b><p>'+esc(checkFor(c))+'</p></div>';
  }
  /* Build 2, Layer 2 — one plain line per fix, saying what the fix
     does for AI. Matched by the same theme/label tests the page
     already uses (themeFor, label regexes). The 7 fixes ARE the
     mechanism: fixing them is what gives an AI assistant the facts
     it needs to recommend this site. */
  function aiSignalFor(c){
    var l=c.label||"";
    if(themeFor(c)==="title")return "What this does for AI: this is the first line an AI assistant reads about your page — it decides what your business is called in an answer.";
    if(themeFor(c)==="meta")return "What this does for AI: this is the sentence an AI assistant reads when it describes your business.";
    if(/Schema markup/i.test(l))return "What this does for AI: this is how an AI assistant knows what you sell, where you are, and how to reach you — your business details, labelled so a machine can read them.";
    if(/Subheadings/i.test(l))return "What this does for AI: these are the signposts an AI assistant follows to find each answer on your page.";
    if(themeFor(c)==="h1")return "What this does for AI: this is how an AI assistant knows what this page is about — the headline it quotes from.";
    if(/City not mentioned/i.test(l))return "What this does for AI: this is how an AI assistant knows where you are, so it can name you when someone asks for someone nearby.";
    if(/No phone number|Contact \/ hours|Google Business Profile/i.test(l))return "What this does for AI: this is the fact an AI assistant needs before it can send a customer your way.";
    return "What this does for AI: fixing this gives an AI assistant one more clear fact about your business, so it has more reason to name you.";
  }
  /* Severity tiers: one rule and one set of titles, shared by the fix
     cards' tier tags and the detailed-checks groups further down.
     Defined here, before the first fix render, so both can use it. */
  function tierOf(c){
    if(c.status==="fail")return 0;                  /* Fix first */
    if(c.status==="warn")return c.weight>=6?1:2;    /* Fix soon / Nice to have */
    return 3;                                       /* Already good */
  }
  var tierDefs=[
    {cls:"tier-first",title:"Fix first",sub:"these are holding your score back"},
    {cls:"tier-soon",title:"Fix soon",sub:"worth doing this week"},
    {cls:"tier-nice",title:"Nice to have",sub:"small wins for later"},
    {cls:"tier-good",title:"Already good",sub:"nothing to do here"}
  ];
  function fixCardHtml(c,i){
    var note=jargonNote(c);
    return '<article class="fix-card" id="fix-'+(i+1)+'"><div class="fix-card-top"><div class="num" aria-label="Fix '+(i+1)+'">'+(i+1)+'</div><span class="fix-tags"><span class="tier-tag '+tierDefs[tierOf(c)].cls+'">'+tierDefs[tierOf(c)].title+'</span>'+impactTag(c,priorityFor(c)>=78)+effortTag(timeFor(c))+pointsTag(c)+'</span><span class="done-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 13 L10 18 L19 6"/></svg></span></div>'
      +(i===0?'<p class="hand top-flag">Start here — this one matters most ↓</p>':"")
      +'<h4>'+esc(headlineFor(c))+'</h4><p class="check-label">Check: '+esc(plainLabel(c))+'</p>'
      +'<p class="ai-signal"><b>For AI assistants:</b> '+esc(aiSignalFor(c).replace(/^What this does for AI: /,""))+'</p>'
      +(note?'<p class="jargon-note">'+esc(note)+'</p>':"")
      +fixDetailHtml(c,"f"+i)+'</article>';
  }
  function renderFree(){
    /* Hour 23: fix-first card above the 2 free fixes, outside the
       2-free / 5-locked split; empty unless an AI search crawler is
       blocked in this page's own robots.txt. */
    $("aiFixFirst").innerHTML=aiSearchBlocked(aiRobots)?aiFixFirstHtml(aiRobots):"";
    $("freeFixesHeading").textContent=freeIssues.length===1?"Your 1 free fix":"Your "+freeIssues.length+" free fixes";
    var freePts=freeIssues.reduce(function(sum,c){return sum+(c.points||0)},0);
    freePtsTotal=freePts;
    $("freePointsSummary").textContent=freeIssues.length&&freePts
      ?"Together, your "+freeIssues.length+" free fix"+(freeIssues.length===1?" is":"es are")+" worth about +"+freePts+" points — done fully, "+(freeIssues.length===1?"it would":"they would")+" take your score from "+score+" to about "+Math.min(100,score+freePts)+"."
      :"";
    $("fixList").innerHTML=freeIssues.length?freeIssues.map(function(c,i){return fixCardHtml(c,i)}).join(""):'<article class="fix-card"><div class="num">✓</div><h4>No major fixes</h4><p>Focus on reviews, fresh content and earning mentions from real local sites.</p></article>';
    setScoreAfter(score,freePts,0,0);
    watchFixCards();
  }
  function renderLocked(){
    if(!lockedIssues.length){$("lockedSec").style.display="none";return}
    $("lockedSec").style.display="";
    $("lockedHeading").textContent="Your 7 fixes";
    $("lockedCount").textContent="Fix "+(freeIssues.length+1)+" to "+issues.length+" of the top "+(allIssues.length>7?7:issues.length);
    $("lockedList").className="fix-list";
    $("lockedList").innerHTML=lockedIssues.map(function(c,i){return fixCardHtml(c,i+2)}).join("");
    watchFixCards();
  }
  /* ---- Build 1 "Did it work?": score history in this browser only ---- */
  function historyKeyFor(url){
    var u=String(url||"").toLowerCase().replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/\/+$/,"");
    return u||"sample";
  }
  function loadHistory(){
    try{var raw=localStorage.getItem(HISTORY_KEY);return raw?JSON.parse(raw):{}}catch(e){return null}
  }
  function saveHistory(all){
    try{localStorage.setItem(HISTORY_KEY,JSON.stringify(all));return true}catch(e){return false}
  }
  function failingKeys(checks){
    return checks.filter(function(c){return c.status!=="pass"}).map(function(c){return c.group+"|"+c.label});
  }
  function recordHistoryPoint(url,score,checks){
    var all=loadHistory();if(all===null)return{stored:false};
    var key=historyKeyFor(url),list=all[key]||[];
    var fails=failingKeys(checks);
    var today=new Date();var dstr=today.getFullYear()+"-"+("0"+(today.getMonth()+1)).slice(-2)+"-"+("0"+today.getDate()).slice(-2);
    var prev=list.length?list[list.length-1]:null;
    var sameDay=prev&&prev.d===dstr;
    var sameScore=prev&&prev.s===score;
    var sameFails=prev&&prev.f&&prev.f.length===fails.length&&prev.f.every(function(k,i){return k===fails[i]});
    if(sameDay&&sameScore&&sameFails)return{stored:true,skipped:true};
    var point={d:dstr,s:score,f:fails};
    list.push(point);
    if(list.length>HISTORY_MAX)list=list.slice(list.length-HISTORY_MAX);
    all[key]=list;
    var ok=saveHistory(all);
    return{stored:ok,point:point,prev:prev};
  }
  function fmtHistDate(dstr){
    var parts=dstr.split("-");var months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return (+parts[2])+" "+months[(+parts[1])-1]+" "+parts[0];
  }
  function fmtNextCheckDate(dstr){
    var parts=dstr.split("-");
    var dt=new Date(Date.UTC(+parts[0],+parts[1]-1,+parts[2]+7));
    var wd=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    var mo=["January","February","March","April","May","June","July","August","September","October","November","December"];
    return wd[dt.getUTCDay()]+" "+dt.getUTCDate()+" "+mo[dt.getUTCMonth()];
  }
  function addOneMonth(dstr){
    var p=dstr.split("-"),y=+p[0],m=+p[1],d=+p[2];
    var ty=m===12?y+1:y,tm=m===12?1:m+1;
    var lastDay=new Date(Date.UTC(ty,tm,0)).getUTCDate();
    var dd=Math.min(d,lastDay);
    return ty+"-"+("0"+tm).slice(-2)+"-"+("0"+dd).slice(-2);
  }
  function nextCheckLineFor(url){
    if(historyKeyFor(url)===historyKeyFor(SAMPLE_URL))return "";
    var all=loadHistory();
    if(all===null)return "";
    var list=all[historyKeyFor(url)]||[];
    if(!list.length)return "";
    var last=list[list.length-1];
    if(!last||typeof last.d!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(last.d))return "";
    var p=last.d.split("-"),y=+p[0],m=+p[1],d=+p[2];
    var base=new Date(Date.UTC(y,m-1,d));
    if(base.getUTCFullYear()!==y||base.getUTCMonth()!==m-1||base.getUTCDate()!==d)return "";
    return "Check again on "+fmtHistDate(addOneMonth(last.d))+" — come back then and re-check to see your new score.";
  }
  function plainFailLabel(key){
    var label=key.split("|").slice(1).join("|");
    if(/noindex/i.test(label))return "a hidden setting telling Google to hide the page";
    if(/Canonical/i.test(label))return "Google not being told which version of the page is the main one";
    if(/https/i.test(label))return "the site address not being secure";
    if(/Mobile setup/i.test(label))return "the page not fitting phone screens";
    if(/Schema markup/i.test(label))return "business details not being labelled for Google";
    if(/Social sharing/i.test(label))return "the page looking broken when shared";
    if(/main heading|Subheadings/i.test(label))return "the main headline";
    if(/alt text|images described/i.test(label))return "photos with no written description";
    if(/title/i.test(label))return "the page title";
    if(/description/i.test(label))return "the Google description";
    return label;
  }
  function historyBlockHtml(url){
    var all=loadHistory();
    var head='<div class="history-block"><h4>Your score over time</h4>'
      +'<p class="history-sub">Each dot is a real check of this site — re-check after fixing and watch the line move.</p>';
    if(all===null){
      return head+'<p class="history-empty">Your history could not be saved on this device (for example, private browsing blocks it). The score above is still yours to use.</p></div>';
    }
    var list=(all[historyKeyFor(url)]||[]);
    if(!list.length){
      return head+'<p class="history-empty">No checks saved yet for this site. Re-check after fixing and your first dot appears here.</p>'
        +'<p class="history-saved">Saved on this device only — we don\'t keep your scores anywhere else. Clearing this browser\'s data clears the history.</p></div>';
    }
    var W=300,H=96,PL=8,PR=8,PT=14,PB=22;
    var xs=function(i){return list.length===1?W/2:PL+(W-PL-PR)*i/(list.length-1)};
    var ys=function(s){return PT+(H-PT-PB)*(1-Math.max(0,Math.min(100,s))/100)};
    var pts=list.map(function(p,i){return xs(i).toFixed(1)+","+ys(p.s).toFixed(1)}).join(" ");
    var dots=list.map(function(p,i){return '<circle class="h-dot" cx="'+xs(i).toFixed(1)+'" cy="'+ys(p.s).toFixed(1)+'" r="5"><title>'+fmtHistDate(p.d)+" — "+p.s+" out of 100</title></circle>"}).join("");
    /* Free-tool Edit 6 (defect fix): the date labels used to be SVG
       <text> inside the chart. Chromium reports an SVG text element's
       clientWidth as its unscaled length (≈71) and scrollWidth as its
       scaled rendered width (≈165 on desktop) — a 94px "overflow"
       that is a measurement artefact, not real clipping: the label
       spans viewBox x 8–71 of 300. The same dates now render as plain
       HTML under the chart, where clientWidth/scrollWidth are
       meaningful and genuinely 0px. Same dates, same words, same
       order; the chart keeps its dots, line and aria-label. */
    var datesHtml='<div class="history-dates'+(list.length===1?' single':'')+'"><span>'+fmtHistDate(list[0].d)+'</span>'
      +(list.length>1?'<span>'+fmtHistDate(list[list.length-1].d)+'</span>':"")+'</div>';
    var svg='<svg class="history-chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Score over time: '+list.map(function(p){return fmtHistDate(p.d)+" "+p.s}).join(", ")+'">'
      +'<line class="h-grid" x1="'+PL+'" y1="'+ys(100)+'" x2="'+(W-PR)+'" y2="'+ys(100)+'"/>'
      +'<line class="h-grid" x1="'+PL+'" y1="'+ys(50)+'" x2="'+(W-PR)+'" y2="'+ys(50)+'"/>'
      +'<line class="h-grid" x1="'+PL+'" y1="'+ys(0)+'" x2="'+(W-PR)+'" y2="'+ys(0)+'"/>'
      +(list.length>1?'<polyline class="h-line" points="'+pts+'"/>':"")
      +dots+'</svg>';
    var items=list.map(function(p){return '<li>'+fmtHistDate(p.d)+' — <b>'+p.s+' out of 100</b></li>'}).join("");
    var guard="";
    var last=list[list.length-1],prev=list.length>1?list[list.length-2]:null;
    if(prev){
      var newly=(last.f||[]).filter(function(k){return (prev.f||[]).indexOf(k)===-1});
      var fixed=(prev.f||[]).filter(function(k){return (last.f||[]).indexOf(k)===-1});
      if(newly.length){
        var named=newly.slice(0,2).map(plainFailLabel);
        var extra=newly.length>2?" and "+(newly.length-2)+" more":"";
        var guardHead=last.s<prev.s?'<b>Your score went down — from '+prev.s+' on '+fmtHistDate(prev.d)+' to '+last.s+' on '+fmtHistDate(last.d)+'.</b>'
          :last.s>prev.s?'<b>Your score went up from '+prev.s+' to '+last.s+' — but something new is failing.</b>'
          :'<b>Your score stayed the same — but something changed.</b>';
        guard='<div class="history-guard"><p>'+guardHead+'</p>'
          +'<p>What changed: '+named.join(", ")+extra+(newly.length===1?" is":" are")+' now failing. Look at the fixes marked ‘to fix’ below — start with the first one.</p>'
          +(fixed.length?'<p>Good news: '+fixed.length+' thing'+(fixed.length===1?"":"s")+' that failed before now pass'+(fixed.length===1?"es":"")+'.</p>':"")
          +'</div>';
      }else if(last.s<prev.s){
        guard='<div class="history-guard"><p><b>Your score went down — from '+prev.s+' on '+fmtHistDate(prev.d)+' to '+last.s+' on '+fmtHistDate(last.d)+'.</b></p>'
          +'<p>Nothing new is failing — the score moved for another reason. Look at the checks marked ‘to fix’ below.</p>'
          +(fixed.length?'<p>Good news: '+fixed.length+' thing'+(fixed.length===1?"":"s")+' that failed before now pass'+(fixed.length===1?"es":"")+'.</p>':"")
          +'</div>';
      }else if(last.s>prev.s){
        guard='<div class="history-guard good"><p><b>It worked — your score went up from '+prev.s+' to '+last.s+' since '+fmtHistDate(prev.d)+'.</b></p>'
          +(fixed.length?'<p>'+fixed.length+' thing'+(fixed.length===1?"":"s")+' that failed before now pass'+(fixed.length===1?"es":"")+' — keep going with the fixes still marked ‘to fix’.</p>':"")
          +'</div>';
      }else if(fixed.length){
        guard='<div class="history-guard good"><p><b>Your score stayed the same — and '+fixed.length+' thing'+(fixed.length===1?"":"s")+' that failed before now pass'+(fixed.length===1?"es":"")+'.</b></p></div>';
      }
    }
    var ncLine=nextCheckLineFor(url);
    return head+svg+datesHtml+'<ul class="history-list">'+items+'</ul>'+guard
      +'<p class="history-saved">Saved on this device only — we don\'t keep your scores anywhere else. Clearing this browser\'s data clears the history.</p>'
      +(ncLine?'<p class="history-saved">'+ncLine+'</p>':"")+'</div>';
  }
  /* ---- Build 2 "Does AI name me?": AI checker in the dashboard ---- */
  var AI_LOG_KEY="sqc-ai-log-v1",AI_LOG_MAX=50;
  var AI_CRAWLERS=[
    {token:"OAI-SearchBot",who:"ChatGPT search"},
    {token:"Claude-SearchBot",who:"Claude search"},
    {token:"PerplexityBot",who:"Perplexity search"}
  ];
  function fmtAiDate(d){
    var months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return d.getDate()+" "+months[d.getMonth()]+" "+d.getFullYear();
  }
  function loadAiLog(){
    try{var raw=localStorage.getItem(AI_LOG_KEY);return raw?JSON.parse(raw):{}}catch(e){return null}
  }
  function saveAiLog(all){
    try{localStorage.setItem(AI_LOG_KEY,JSON.stringify(all));return true}catch(e){return false}
  }
  /* Buyer questions, built only from the audited page's own facts:
     business name, topic, city, and the business-type word from its
     schema (e.g. Bakery). Never invented, never a search volume. */
  /* Topic for AI questions only: prefer the URL slug's words, then a
     cleaned H1/title topic. Never H1/title words raw — on a homepage
     they repeat the business name + city. Strip business-name words,
     city words and generic filler words. A cleaned H1/title topic is
     only trusted with 2+ words left; a slug topic is trusted as-is. */
  var AI_STOP_WORDS={services:1,service:1,classes:1,class:1,home:1,index:1,page:1,menu:1,welcome:1,about:1,contact:1,shop:1,store:1,call:1,today:1,now:1,every:1,body:1,get:1,us:1,our:1,your:1,free:1,best:1,top:1,new:1,more:1,you:1,can:1,could:1,will:1,would:1,should:1,may:1,might:1,we:1,are:1,is:1,was:1,were:1,be:1,been:1,being:1,the:1,a:1,an:1,and:1,or:1,for:1,with:1,to:1,of:1,in:1,on:1,at:1,by:1,from:1,do:1,does:1,did:1,have:1,has:1,had:1,as:1,if:1,but:1,so:1,than:1,then:1,when:1,where:1,who:1,what:1,how:1,why:1,which:1,it:1,this:1,that:1,there:1,here:1,all:1,any:1,no:1,not:1,my:1,he:1,she:1,they:1,them:1,his:1,her:1,their:1,its:1,am:1,please:1,click:1,learn:1,read:1,see:1,visit:1,find:1,search:1,looking:1,need:1,needs:1,want:1,wants:1,let:1,lets:1,make:1,made:1,take:1,help:1,helps:1,hello:1,hi:1,beginner:1,beginners:1,town:1,city:1,area:1,local:1,open:1,closed:1,hours:1,hour:1};
  function slugWords(url){
    var path=String(url||"").replace(/^https?:\/\/[^\/]+/i,"");
    var parts=path.split("/").filter(function(s){return s});
    var seg=parts.length?parts[parts.length-1]:"";
    seg=seg.replace(/\.[a-z0-9]+$/i,"").replace(/[-_]+/g," ").trim().toLowerCase();
    return seg?seg.split(/[^a-z0-9]+/).filter(function(w){return w}):[];
  }
  function cleanAiTopic(st){
    var dropName={},dropCity={};
    function addWords(s,into){String(s||"").toLowerCase().split(/[^a-z0-9]+/).forEach(function(w){if(w.length>2)into[w]=1})}
    addWords(st.name,dropName);addWords(st.city,dropCity);
    function clean(words){
      return words.filter(function(w){return w&&!dropName[w]&&!dropCity[w]&&!AI_STOP_WORDS[w]});
    }
    /* The slug is the site's own page name, so it is trusted as-is: do
       not strip business-name or filler words from it — that destroyed
       the topic whenever the business name contained its service word
       ("plumbing" in "Example Plumbing"). Only city words are stripped
       from a slug, so a city slug can never duplicate the city in the
       question. A slug that is nothing but the business name (2+ words,
       all name words) falls through to the title fallback instead. */
    var slug=slugWords(st.url||"");
    var slugKept=slug.filter(function(w){return !dropCity[w]});
    var allName=slugKept.length>=2&&slugKept.every(function(w){return dropName[w]});
    if(slugKept.length&&!allName)return slugKept.join(" ");
    /* H1/title fallback: strip name, city and filler words, and keep at
       most the first 3 words — a topic is a short phrase, and a city
       word usually trails the headline when no schema city is known. */
    var fromTitle=clean(String(st.topic||"").toLowerCase().split(/[^a-z0-9]+/));
    if(fromTitle.length>=2)return fromTitle.slice(0,3).join(" ");
    return "";
  }
  function buildAiQuestions(st){
    var name=(st.name||"").trim(),topic=cleanAiTopic(st),city=(st.city||"").trim();
    var genericName=!name||/your business/i.test(name);
    var genericTopic=!topic;
    /* the schema business-type word rides on auditState as st.bizType */
    var typeWord=(st.bizType||"").trim();
    var qs=[];
    function push(q){if(q&&qs.indexOf(q)===-1)qs.push(q)}
    if(!genericTopic&&city)push("Where can I find "+topic+" in "+city+"?");
    if(!genericTopic&&city)push("Best "+topic+" in "+city+"?");
    if(!genericName&&city)push(name+" "+city+" — what do they sell?");
    if(!genericTopic)push("Where can I get "+topic+" near me?");
    if(!genericTopic&&city&&typeWord)push("Is there "+(/^[aeiou]/i.test(typeWord)?"an ":"a ")+typeWord.toLowerCase()+" in "+city+" open now?");
    if(genericTopic&&!genericName){
      push("Where can I find "+name+"?");
      push("What does "+name+" offer?");
    }
    /* top up to 3 honest questions, never past it */
    ["Where can I find a business like this near me?",
     "What does this business sell?",
     "Is this business open now?"].forEach(function(q){
      if(qs.length<3)push(q);
    });
    return {qs:qs.slice(0,5),generic:!topic&&!city};
  }
  /* What the page itself gives an AI assistant for one question: check
     the audited page's text for the facts the question needs (name,
     what it sells, where it is). This is a page-text check only — it
     is NOT what any AI assistant actually answered. */
  function aiFactsLine(q,st,pageText){
    var t=(pageText||"").toLowerCase();
    var hasName=st.name&&!/your business/i.test(st.name)&&t.indexOf(st.name.toLowerCase())>-1;
    var ct=cleanAiTopic(st);
    var ctWords=ct?ct.split(/[^a-z0-9]+/).filter(function(w){return w}):[];
    var ctHits=ctWords.filter(function(w){return t.indexOf(w)>-1}).length;
    var hasTopic=ctWords.length>0&&(ctHits===ctWords.length||ctHits>=2);
    var hasCity=st.city&&t.indexOf(st.city.toLowerCase())>-1;
    var n=(hasName?1:0)+(hasTopic?1:0)+(hasCity?1:0);
    if(n>=3)return "Your page says this clearly — your name, what you sell and where you are are all on the page.";
    if(n===2)return "Your page hints at it but doesn't say it plainly — one of the facts an AI assistant needs is missing.";
    return "Your page doesn't say this yet — an AI assistant has too little to work with to answer this about you.";
  }
  function aiDoorHtml(st){
    var r=st.aiRobots||{state:"allowed"};
    if(r.state==="unreadable"){
      return '<ul class="ai-door"><li>Can AI assistants read this page? <span>We couldn\u2019t read your robots.txt file just now, so we can\u2019t say yet — check the file yourself, or run the audit again in a minute.</span></li></ul>';
    }
    if(r.state==="ok"){
      var rows=AI_CRAWLERS.map(function(c){
        var allowed=!(r.blocked||[]).some(function(t){return t===c.token});
        return '<li>'+esc(c.who)+' ('+esc(c.token)+') — '+(allowed?'<span class="ok">allowed in</span>':'<span class="no">blocked</span>')+'</li>';
      }).join("");
      var train=r.trainingBlocked?'<p class="ai-note">Training crawlers are blocked on your site — that is your choice, and it does not hide you from search answers.</p>':"";
      return '<ul class="ai-door">'+rows+'</ul>'+train;
    }
    if(r.state==="allowed"){
      return '<ul class="ai-door"><li>Can AI assistants read this page? <span>No robots.txt file was found, so everything is allowed in — nothing is blocking the AI assistants.</span></li></ul>';
    }
    return '<ul class="ai-door"><li>Can AI assistants read this page? <span>Not checked here — this audit did not read a live robots.txt file. Run the check on your live website link and this line will say, crawler by crawler, who is allowed in.</span></li></ul>';
  }
  /* ---- Free-tool Edit 6: robots.txt tester (free tool) ----
     SEOmator gives away a free robots.txt tester; ours runs on the
     robots.txt text this audit already fetched for the AI-crawler
     row — no new fetch, no new input, no score change, no new fix
     card. It lists each rule in plain words, tests the four
     crawlers that matter to a new owner against the homepage, and
     — where one is blocked — drafts the corrected lines to
     copy-paste. Nothing is invented: every line shown comes from
     the fetched file, and a missing file says so plainly with a
     starter file to copy (User-agent: * / Allow: / only — a
     Sitemap line is added only when the file itself names one). */
  var ROBOTS_TESTER=[
    {token:"Googlebot",who:"Google search"},
    {token:"GPTBot",who:"ChatGPT's training crawler"},
    {token:"ClaudeBot",who:"Claude's training crawler"},
    {token:"PerplexityBot",who:"Perplexity search"}
  ];
  function robotsPlainAgent(agent){
    if(String(agent).trim()==="*")return "every crawler";
    var map={"Googlebot":"Google search","GPTBot":"ChatGPT's training crawler","ClaudeBot":"Claude's training crawler","OAI-SearchBot":"ChatGPT search","Claude-SearchBot":"Claude search","PerplexityBot":"Perplexity search","Google-Extended":"Google's AI training crawler"};
    return map[agent]||agent;
  }
  function robotsPlainWho(agents){
    var names=(agents||[]).map(robotsPlainAgent);
    if(!names.length)return "every crawler";
    if(names.length===1)return names[0];
    return names.slice(0,-1).join(", ")+" and "+names[names.length-1];
  }
  function robotsPlainScope(pattern){
    if(pattern==="/")return "your whole site";
    if(pattern.charAt(pattern.length-1)==="$"||pattern.indexOf("*")>-1)return "pages matching "+pattern;
    return "pages starting with "+pattern;
  }
  function robotsRuleSentence(rule){
    var who=robotsPlainWho(rule.agents);
    return rule.allow
      ?"This line lets "+who+" read "+robotsPlainScope(rule.pattern)+"."
      :"This line blocks "+who+" from "+robotsPlainScope(rule.pattern)+".";
  }
  function robotsTesterWho(token){
    var found=null;
    ROBOTS_TESTER.forEach(function(c){if(c.token===token)found=c.who});
    return found||token;
  }
  function robotsTesterHtml(st){
    var r=st.aiRobots||{state:"notchecked"};
    var head='<div class="suggest-item robots-tester"><div class="k">Robots.txt tester</div>';
    if(r.state==="notchecked"){
      return head+'<p>This audit didn\'t read a live robots.txt file, so there\'s nothing to test here — this is the sample, or a pasted page. Run the check on your live website link and this tester will read your real file, line by line.</p></div>';
    }
    if(r.state==="unreadable"){
      return head+'<p>We couldn\'t read your robots.txt file just now, so this tester can\'t run — check the file yourself, or run the audit again in a minute.</p></div>';
    }
    if(r.state==="allowed"){
      var rows=ROBOTS_TESTER.map(function(c){
        return '<li>'+esc(c.who)+' ('+esc(c.token)+') — <span class="ok">allowed in</span></li>';
      }).join("");
      return head+'<p>No robots.txt file was found, so every crawler is allowed in — including Google search and ChatGPT search. If that\'s what you want, you don\'t need a file at all. If you\'d rather have one, here\'s a starter to copy:</p>'
        +'<ul class="robots-test">'+rows+'</ul>'
        +'<pre class="ai-robots-code"><code id="robotsStarter">User-agent: *\nAllow: /</code></pre>'
        +'<button class="btn btn-ghost copy-btn" type="button" data-copy="robotsStarter">Copy</button></div>';
    }
    /* state "ok": parse the text this audit already fetched. */
    var parsed=parseRobotsTxt(r.text||"","/");
    var groups=parsed.groups||[],sitemaps=parsed.sitemaps||[];
    var flat=[];
    groups.forEach(function(g){(g.rules||[]).forEach(function(rule){flat.push(rule)})});
    var shown=flat.slice(0,20);
    var rulesHtml=shown.length
      ?'<ul class="robots-rules">'+shown.map(function(rule){
          return '<li>'+esc(robotsRuleSentence(rule))+' <code>'+esc((rule.allow?"Allow: ":"Disallow: ")+rule.pattern)+'</code></li>';
        }).join("")+'</ul>'
        +(flat.length>20?'<p class="ai-note">…and '+(flat.length-20)+' more lines — the test below covers the four crawlers that matter.</p>':"")
      :'<p>Your robots.txt file has no allow or block rules in it — nothing is blocked.</p>';
    var smHtml=sitemaps.length
      ?'<p class="ai-note">Your file also points to a sitemap: '+sitemaps.map(function(u){return esc(u)}).join(", ")+'.</p>'
      :"";
    var blocked=[];
    var testRows=ROBOTS_TESTER.map(function(c){
      var t=parsed.tester[c.token];
      var allowed=!t||t.allowed;
      if(!allowed)blocked.push(c.token);
      return '<li>'+esc(c.who)+' ('+esc(c.token)+') — '+(allowed?'<span class="ok">allowed in</span>':'<span class="no">blocked</span>')+'</li>';
    }).join("");
    /* If none of the four is blocked on the homepage but the AI
       row found a search crawler blocked on the page you asked
       about, say so plainly instead of "nothing to fix here" —
       the badge and the "Fix this first" card above already say
       the same thing, and the fix lives there, not in a tester
       draft. Plain names only. */
    var aiSearchNames=(r.blocked||[]).map(robotsPlainAgent);
    var aiSearchText=aiSearchNames.length===1?aiSearchNames[0]
      :aiSearchNames.slice(0,-1).join(", ")+" and "+aiSearchNames[aiSearchNames.length-1];
    var verdict=blocked.length
      ?'<p>'+blocked.length+' of the four can\'t read your homepage yet — the fix for each one is below.</p>'
      :aiSearchNames.length
        ?'<p>All four can read your homepage — but '+esc(aiSearchText)+' can\'t read this page yet. See the AI check above; the fix is there.</p>'
        :'<p>All four can read your homepage — nothing to fix here.</p>';
    var draftsHtml="";
    if(blocked.length){
      /* One draft per way in. A crawler blocked by a group that
         names only blocked crawlers gets that group back with the
         deciding line flipped to Allow (the rest of the group stays
         as it is). If the group also names a crawler that is not
         blocked, flipping the whole group would let that bystander
         in too — so those crawlers get their own new named group
         with just an Allow line for the deciding pattern, and the
         shared group stays untouched: named groups for one crawler
         merge, so the shared group's other lines still apply to
         them. Crawlers blocked by the * group share one new named
         group to add before the * group — a named group replaces *
         for that crawler, so the * group's other lines are copied
         in here and still apply to them, and the * rules stay as
         they are for everyone else. */
      var starBlocked=[],namedByGroup={},splitByPattern={},splitIdx=0;
      function robotsIsBlockedAgent(a){
        var name=String(a).toLowerCase().split("/")[0].trim();
        return blocked.some(function(t){return t.toLowerCase()===name});
      }
      blocked.forEach(function(token){
        var d=parsed.tester[token].deciding;
        if(!d)return;
        var isNamed=(d.agents||[]).some(function(a){return String(a).toLowerCase().split("/")[0].trim()===token.toLowerCase()});
        if(!isNamed){starBlocked.push(token);return}
        var agents=d.agents||[];
        var onlyBlocked=agents.length>0&&agents.every(robotsIsBlockedAgent);
        if(onlyBlocked){
          var g=namedByGroup[d.gi]=namedByGroup[d.gi]||{gi:d.gi,tokens:[],deciding:d};
          if(g.tokens.indexOf(token)===-1)g.tokens.push(token);
        }else{
          var s=splitByPattern[d.pattern]=splitByPattern[d.pattern]||{pattern:d.pattern,tokens:[]};
          if(s.tokens.indexOf(token)===-1)s.tokens.push(token);
        }
      });
      var parts=[];
      Object.keys(namedByGroup).forEach(function(gi){
        var g=namedByGroup[gi];
        var grp=groups[g.gi]||{agents:g.tokens,rules:[g.deciding]};
        var agents=(grp.agents&&grp.agents.length)?grp.agents:g.tokens;
        var who=g.tokens.map(robotsTesterWho).join(" and ");
        var lines=agents.map(function(a){return "User-agent: "+a}).join("\n")
          +"\n"+(grp.rules||[]).map(function(ru){
            return ((ru===g.deciding||ru.allow)?"Allow: ":"Disallow: ")+ru.pattern;
          }).join("\n");
        var id="robotsFixG"+g.gi;
        parts.push('<p class="ai-note"><b>'+esc(who)+(g.tokens.length>1?" are blocked.":" is blocked.")+'</b> Replace that group in your file with these lines — the blocking line becomes an allow line, and the rest of the group stays as it is:</p>'
          +'<pre class="ai-robots-code"><code id="'+id+'">'+esc(lines)+'</code></pre>'
          +'<button class="btn btn-ghost copy-btn" type="button" data-copy="'+id+'">Copy</button>');
      });
      Object.keys(splitByPattern).forEach(function(pattern){
        var s=splitByPattern[pattern];
        var whoSplit=s.tokens.map(robotsTesterWho);
        var whoSplitText=whoSplit.length===1?whoSplit[0]:whoSplit.slice(0,-1).join(", ")+" and "+whoSplit[whoSplit.length-1];
        var splitLines=s.tokens.map(function(t){return "User-agent: "+t}).join("\n")+"\nAllow: "+pattern;
        var splitId="robotsFixSplit"+splitIdx;
        splitIdx++;
        parts.push('<p class="ai-note"><b>'+esc(whoSplitText)+(s.tokens.length>1?" are blocked":" is blocked")+' by a group they share with other crawlers.</b> Add these lines at the top of your robots.txt — they let just these crawlers in, and the shared group stays as it is for everyone else in it:</p>'
          +'<pre class="ai-robots-code"><code id="'+splitId+'">'+esc(splitLines)+'</code></pre>'
          +'<button class="btn btn-ghost copy-btn" type="button" data-copy="'+splitId+'">Copy</button>');
      });
      if(starBlocked.length){
        var whoStar=starBlocked.map(robotsTesterWho);
        var whoStarText=whoStar.length===1?whoStar[0]:whoStar.slice(0,-1).join(", ")+" and "+whoStar[whoStar.length-1];
        /* The deciding rule is the same for every star-blocked
           crawler (same * rules, same homepage), so flip that one
           line to Allow using its own pattern. A named group
           replaces the * group for these crawlers, so the *
           group's other lines are copied in here — without them,
           a path the owner deliberately blocked (for example
           /admin/) would open for these crawlers. When the *
           group holds only the deciding line, this is exactly the
           old draft (named agents + Allow). */
        var starDeciding=parsed.tester[starBlocked[0]].deciding;
        var starRules=[];
        groups.forEach(function(g){
          if((g.agents||[]).some(function(a){return String(a).trim()==="*"})){
            (g.rules||[]).forEach(function(ru){starRules.push(ru)});
          }
        });
        var starLines=starBlocked.map(function(t){return "User-agent: "+t}).join("\n")
          +"\n"+starRules.map(function(ru){
            return ((ru===starDeciding||ru.allow)?"Allow: ":"Disallow: ")+ru.pattern;
          }).join("\n");
        var starProse=starRules.length===1
          ?'Add these lines at the top of your robots.txt, before the User-agent: * group — a named group replaces the * group for that crawler, and the * rules stay as they are for everyone else:'
          :'Add these lines at the top of your robots.txt, before the User-agent: * group — a named group replaces the * group for that crawler, so the * group\'s other lines are copied in here and still apply to them; the * rules stay as they are for everyone else:';
        parts.push('<p class="ai-note"><b>'+esc(whoStarText)+(starBlocked.length>1?" are blocked":" is blocked")+' by your User-agent: * group.</b> '+starProse+'</p>'
          +'<pre class="ai-robots-code"><code id="robotsFixStar">'+esc(starLines)+'</code></pre>'
          +'<button class="btn btn-ghost copy-btn" type="button" data-copy="robotsFixStar">Copy</button>');
      }
      draftsHtml=parts.join("");
    }
    return head+'<p>Your robots.txt file, in plain words:</p>'+rulesHtml+smHtml
      +'<p>Tested against your homepage:</p><ul class="robots-test">'+testRows+'</ul>'
      +verdict+draftsHtml+'</div>';
  }
  function aiBlockHtml(st){
    var built=buildAiQuestions(st);
    /* the audited page's own headline and body words — never this
       audit's interface, which repeats the detected facts back */
    var pageText=st.pageText||"";
    var head='<div class="ai-block"><h4>Does AI name you?</h4>'
      +'<p class="ai-sub">Checked '+esc(fmtAiDate(new Date()))+' — this is what your page gives AI assistants to work with.</p>'
      +'<p class="ai-note"><b>Being allowed in is necessary, but it is not enough on its own.</b> An assistant that can read your page still needs the facts on it — that is what the fixes above give it.</p>'
      +aiDoorHtml(st)
      +robotsTesterHtml(st)
      +(built.generic?'<p class="ai-note">We couldn\u2019t tell from your page what you sell or where — the questions below are general ones. Fix the title and main headline first, then re-check.</p>':"")
      +'<p class="ai-note">Ask each question yourself in ChatGPT, Claude or Perplexity, then record what happened below. We can\u2019t see what AI assistants actually answer — they don\u2019t report back to this page.</p>';
    var qs=built.qs.map(function(q,i){
      return '<li class="ai-q"><p class="q-text">'+esc(q)+'</p>'
        +'<p class="q-facts">'+esc(aiFactsLine(q,st,pageText))+'</p>'
        +'<label for="aiAsst'+i+'">Which assistant did you ask?</label><select id="aiAsst'+i+'" data-ai-asst="'+i+'"><option>ChatGPT</option><option>Claude</option><option>Perplexity</option></select>'
        +'<label for="aiRes'+i+'">What happened?</label><select id="aiRes'+i+'" data-ai-res="'+i+'"><option value="named">It named me</option><option value="not-named">It did not name me</option><option value="someone-else">It named someone else instead</option></select>'
        +'<label for="aiWho'+i+'">Who was named instead? (only if it named someone else)</label><input type="text" id="aiWho'+i+'" data-ai-who="'+i+'" placeholder="The business it named, if any">'
        +'<label for="aiCite'+i+'">Which page was cited? (paste the address if one was shown, or leave blank)</label><input type="text" id="aiCite'+i+'" data-ai-cite="'+i+'" placeholder="e.g. yourwebsite.com/birthday-cakes">'
        +'<button type="button" class="btn btn-ghost btn-small" data-ai-save="'+i+'">Save this answer</button></li>';
    }).join("");
    var logHtml=aiLogHtml(st.url);
    var foot='<p class="ai-limit">This tool cannot ask ChatGPT, Claude or Perplexity for you — it has no server and no way to ask them in the background every day. That daily checking is what the big tools\u2019 $29\u2013$99 a month subscriptions pay for. Here, you ask the questions yourself, and this page gives you the exact questions, keeps the dated record, and shows the trend. Every result here is a real answer you saw yourself, with a date — never a made-up number.</p>'
      +'<p style="margin-top:12px"><button type="button" class="linklike" data-action="recheck">Check again</button> <span style="color:var(--muted);font-size:.92rem">Re-running the audit updates the date above.</span></p></div>';
    return head+'<ul class="ai-qs">'+qs+'</ul>'+logHtml+foot;
  }
  function aiLogHtml(url){
    var all=loadAiLog();
    var open='<h4 style="margin-top:16px">Your answer log</h4>';
    if(all===null){
      return open+'<p class="ai-empty">Your answers could not be saved on this device (for example, private browsing blocks it). You can still ask the questions above and note the answers yourself.</p>';
    }
    var list=(all[historyKeyFor(url)]||[]);
    if(!list.length){
      return open+'<p class="ai-empty">No answers recorded yet. Ask the first question above, save what happened, and your first dated line appears here.</p>'
        +'<p class="ai-saved">Saved on this device only — we don\'t keep your answers anywhere else. Clearing this browser\'s data clears the log.</p>';
    }
    var win=list.filter(function(e){return e.result==="named"})[0];
    var winHtml=win?'<div class="ai-win"><p><b>First time named — '+esc(fmtHistDate(win.d))+'.</b> '+esc(win.assistant)+' named you for \u201c'+esc(win.q)+'\u201d'+(win.cited?'. Cited: '+esc(win.cited):'.')+'</p></div>':"";
    var items=list.slice().reverse().map(function(e){
      var res=e.result==="named"?"It named me":e.result==="someone-else"?"It named someone else instead":"It did not name me";
      var extra=e.result==="someone-else"&&e.instead?(' Named instead: '+e.instead):"";
      var cited=e.cited?(' Cited: '+e.cited):"";
      return '<li>'+esc(fmtHistDate(e.d))+' — '+esc(e.assistant)+' — \u201c'+esc(e.q)+'\u201d — <b>'+esc(res)+'</b><span>'+esc(extra+cited)+'</span></li>';
    }).join("");
    return open+winHtml+'<ul class="ai-log">'+items+'</ul>'
      +'<p class="ai-saved">Saved on this device only — we don\'t keep your answers anywhere else. Clearing this browser\'s data clears the log.</p>';
  }
  /* ---- Build 3 "First keywords": five winnable phrases, easiest first ---- */
  /* Phrases are built only from the audited page's own pieces: the cleaned
     topic (cleanAiTopic, as Build 2 uses it), the schema business-type word
     (st.bizType), the business name, the city, and two-word phrases from the
     page's own headline/body words (st.pageText — the H1 and body text).
     No word is invented, and no search volume, difficulty score or ranking
     promise is ever shown: this page cannot count searches. */
  /* Boilerplate words that make a two-word phrase meaningless as something
     a customer would search for ("many years", "fresh products", "our team"
     is already stopped by AI_STOP_WORDS). Product words stay. */
  var KW_GENERIC={welcome:1,many:1,much:1,years:1,year:1,morning:1,afternoon:1,evening:1,team:1,quality:1,friendly:1,shop:1,shops:1,store:1,stores:1,wide:1,range:1,items:1,item:1,occasion:1,occasions:1,special:1,something:1,anything:1,everything:1,everyone:1,everybody:1,sourced:1,whenever:1,possible:1,visit:1,visits:1,visiting:1,seven:1,days:1,day:1,week:1,weeks:1,monday:1,tuesday:1,wednesday:1,thursday:1,friday:1,saturday:1,sunday:1,staff:1,happy:1,choose:1,also:1,discuss:1,products:1,product:1,serving:1,served:1,serve:1,serves:1,community:1,works:1,working:1,hard:1,give:1,gives:1,giving:1,time:1,times:1,offer:1,offers:1,offering:1,use:1,using:1,used:1,ingredients:1,ingredient:1,recipes:1,recipe:1,traditional:1,suppliers:1,supplier:1,events:1,event:1,gatherings:1,gathering:1,orders:1,order:1,really:1,very:1,just:1,like:1,well:1,great:1,good:1,first:1,second:1,third:1,one:1,two:1,three:1,four:1,five:1,six:1,eight:1,nine:1,ten:1,people:1,customers:1,customer:1,clients:1,client:1,business:1,businesses:1,company:1,website:1,websites:1,site:1,sites:1,online:1,near:1,around:1,across:1,within:1,since:1,over:1,under:1,each:1,most:1,other:1,others:1,another:1,same:1,own:1,full:1,complete:1,including:1,include:1,includes:1,available:1,based:1,known:1,leading:1,trusted:1,experienced:1,professional:1,professionals:1,experts:1,expert:1,solutions:1,solution:1,provider:1,providers:1,delivering:1,deliver:1,delivers:1,provides:1,provide:1,providing:1,ensure:1,ensures:1,committed:1,dedicated:1,passionate:1,pride:1,proud:1,believe:1,love:1,loved:1,enjoy:1,discover:1,explore:1,thank:1,thanks:1,phone:1,email:1,address:1,am:1,pm:1,right:1,way:1,ways:1,thing:1,things:1,lot:1,lots:1,bit:1,part:1,parts:1,place:1,places:1,various:1,several:1,numerous:1,countless:1,endless:1,selection:1,variety:1,assortment:1,collection:1,whether:1,either:1,neither:1,both:1,rather:1,quite:1,almost:1,nearly:1,often:1,always:1,never:1,ever:1,still:1,already:1,yet:1,even:1,however:1,therefore:1,thus:1,hence:1,meanwhile:1,finally:1,overall:1,together:1,along:1,among:1,between:1,through:1,throughout:1,towards:1,toward:1,upon:1,onto:1,into:1,above:1,below:1,behind:1,beyond:1,plus:1,except:1,without:1,shall:1,must:1,ought:1,done:1,doing:1,goes:1,going:1,gone:1,come:1,comes:1,coming:1,keep:1,keeps:1,keeping:1,put:1,puts:1,set:1,sets:1,setting:1,settings:1,amazing:1,wonderful:1,excellent:1,outstanding:1,exceptional:1,perfect:1,beautiful:1,lovely:1,fantastic:1,incredible:1,awesome:1,superb:1};
  /* Common adverbs: a pair ending in one of these is a verb phrase, not
     the thing itself ("baked daily" — nobody searches that), so it is
     dropped like an -ed/-ing ending. Only the second word is guarded:
     "daily bread" and "licensed plumbers" are real searches. */
  var KW_ADVERBS={daily:1,weekly:1,monthly:1,yearly:1,today:1,tomorrow:1,now:1,here:1,there:1,always:1,never:1,often:1,sometimes:1,quickly:1,easily:1};
  /* Common base-form verbs: a pair starting with one is a verb phrase,
     not the thing itself ("bake fresh" from "We bake fresh bread" —
     nobody searches that), so it is dropped. This is an explicit list,
     not a blanket first-word -ed/-ing drop: "licensed plumbers",
     "smoked salmon" and "fixed prices" are real searches and survive. */
  var KW_FIRST_VERBS={bake:1,make:1,fix:1,offer:1,serve:1,provide:1,do:1,get:1,call:1,visit:1,order:1,buy:1,find:1,choose:1,take:1,give:1,help:1,keep:1,let:1,put:1,set:1,try:1,use:1,work:1,come:1,go:1,see:1,know:1,need:1,want:1,start:1,book:1,contact:1,ask:1,show:1,send:1,bring:1,create:1,build:1,check:1,browse:1,shop:1,stay:1,play:1,read:1,write:1,watch:1,listen:1,eat:1,drink:1,enjoy:1,learn:1,discover:1,explore:1,tell:1,deliver:1,design:1,repair:1,install:1,replace:1,test:1,compare:1};
  /* Type words a business name itself can end with ("Maple Street
     Bakery"), used only to partner a single page word when no schema
     type and no city are known ("cakes bakery"). */
  var KW_NAME_TYPES={bakery:1,cafe:1,coffee:1,restaurant:1,bar:1,pub:1,brewery:1,distillery:1,winery:1,florist:1,salon:1,studio:1,shop:1,store:1,plumbing:1,dentist:1,clinic:1,garage:1,gym:1,hotel:1,market:1,deli:1,butcher:1,pharmacy:1,theatre:1,theater:1,gallery:1};
  /* Honest two-word phrases from the page's own headline/body words, in
     page order: the first two take the main page-phrase slots below, and
     up to four more are kept to fill the list to five when another slot
     (topic, name or type) is empty. A phrase never repeats the business
     name or the city (those get their own slots below), never equals the
     topic, and the second phrase shares no word with the first when the
     page offers one that doesn't — variety beats near-duplicates. */
  /* Words that never make a phrase of their own: the business name and
     the city get their own slots in the list below. */
  function kwDropWords(st){
    var drop={};
    function addWords(s){String(s||"").toLowerCase().split(/[^a-z0-9]+/).forEach(function(w){if(w)drop[w]=1})}
    addWords(st.name);addWords(st.city);
    return drop;
  }
  function kwWordOk(w,drop){
    return w.length>=3&&!AI_STOP_WORDS[w]&&!KW_GENERIC[w]&&!drop[w];
  }
  /* The page's own headline/body words, clause by clause. */
  function kwClauses(st){
    var text=String(st.pageText||"");
    /* pageText is the H1 followed by the body text, and the body already
       contains the H1 — so the headline sits at the front twice, and a
       pair scan across that seam invents a phrase that is nowhere on the
       page ("…Celebration | Birthday Cakes…" -> "celebration birthday").
       Strip the leading copy: the longest opening stretch that repeats
       immediately after the joining space is that duplicated headline.
       The copy left in the body keeps a clause boundary after it, so its
       last word cannot pair with the first word of what follows either. */
    var seam=0;
    for(var s=Math.min(600,Math.floor((text.length-1)/2));s>=3;s--){
      if(text.charAt(s)!==" ")continue;
      var head=text.slice(0,s);
      if(head!==head.trim()||!/[a-z]/i.test(head))continue;
      if(text.slice(s+1,s+1+s)===head){seam=s;break}
    }
    if(seam)text=text.slice(seam+1,seam+1+seam)+", "+text.slice(seam+1+seam);
    return text.toLowerCase().split(/[,;:.\u2014\u2013!?|]+/).map(function(clause){
      return clause.split(/[^a-z']+/)
        .map(function(w){return w.replace(/^'+|'+$/g,"")})
        .filter(function(w){return w});
    });
  }
  function kwPagePhrases(st,topic){
    var drop=kwDropWords(st);
    /* Pair words only inside one clause: a comma list is not a phrase
       ("Leaks, clogs, installs" must never yield "leaks clogs"), and a
       sentence end is a boundary too. A pair whose second word ends in
       -ed or -ing, or is a common adverb, is dropped — that is a verb
       form or a when-word, not the thing itself ("pastries baked" and
       "baked daily" both read backwards; the head noun comes last).
       A pair whose first word is a common base-form verb is dropped
       too ("bake fresh" reads as an instruction, not a search). The
       first word is not guarded against -ed/-ing endings, though:
       "licensed plumbers", "fixed prices" and "smoked salmon" are
       real searches. */
    var seen={},out=[];
    kwClauses(st).forEach(function(words){
      for(var i=0;i+1<words.length;i++){
        var a=words[i],b=words[i+1];
        if(!kwWordOk(a,drop)||!kwWordOk(b,drop))continue;
        if(KW_FIRST_VERBS[a]||/(ed|ing)$/.test(b)||KW_ADVERBS[b])continue;
        var phrase=a+" "+b;
        if(phrase===topic||seen[phrase])continue;
        seen[phrase]=1;out.push(phrase);
      }
    });
    if(!out.length)return[];
    var picks=[out[0]];
    var firstWords=out[0].split(" ");
    var second=out.slice(1).filter(function(p){
      var w=p.split(" ");
      return firstWords.indexOf(w[0])===-1&&firstWords.indexOf(w[1])===-1;
    })[0]||out[1];
    if(second)picks.push(second);
    /* Fillers for an empty slot, in page order, preferring phrases that
       share no word with one already picked; only when the page offers
       nothing disjoint do near-duplicates fill the gap. */
    function disjoint(p){
      var w=p.split(" ");
      return picks.every(function(q){
        var qw=q.split(" ");
        return qw.indexOf(w[0])===-1&&qw.indexOf(w[1])===-1;
      });
    }
    for(var pass=0;pass<2&&picks.length<6;pass++){
      for(var j=0;j<out.length&&picks.length<6;j++){
        if(picks.indexOf(out[j])!==-1)continue;
        if(pass===0&&!disjoint(out[j]))continue;
        picks.push(out[j]);
      }
    }
    return picks;
  }
  /* Single content words from the page, for filling the list to five
     when pairs run out: a comma list like "Leaks, clogs, installs"
     yields no pair, but each word is honest page material. Words from
     a one-word clause come first — a list of services — then head
     nouns (the second word of a guard-passing pair), then any other
     content word, in page order within each rank. The same guards
     apply: no name/city words, no filler, no -ed/-ing verb forms, no
     adverbs and no base-form verbs, so "baked", "daily" and "bake"
     never fill a slot either ("bake bakery" would be the same salad
     as "bake fresh", one step removed). The pair scan here carries
     the same first-word verb guard as kwPagePhrases, so a verb phrase
     cannot promote its second word to head-noun rank either. */
  function kwPageWords(st){
    var drop=kwDropWords(st);
    var rank={},order=[];
    function note(w,r){
      if(!kwWordOk(w,drop)||KW_FIRST_VERBS[w]||/(ed|ing)$/.test(w)||KW_ADVERBS[w])return;
      if(!(w in rank)){rank[w]=r;order.push(w)}
      else if(r<rank[w])rank[w]=r;
    }
    kwClauses(st).forEach(function(words){
      if(words.length===1)note(words[0],0);
      for(var i=0;i+1<words.length;i++){
        var a=words[i],b=words[i+1];
        if(kwWordOk(a,drop)&&kwWordOk(b,drop)&&!KW_FIRST_VERBS[a]&&!/(ed|ing)$/.test(b)&&!KW_ADVERBS[b])note(b,1);
      }
      words.forEach(function(w){note(w,2)});
    });
    return order.map(function(w,i){return{w:w,r:rank[w],i:i}})
      .sort(function(x,y){return x.r-y.r||x.i-y.i})
      .map(function(x){return x.w});
  }
  /* The only page ever named is the audited page itself, labelled from its
     own address slug ("birthday-cakes" -> "your birthday-cakes page"); the
     homepage (empty/root slug) is "your homepage". */
  function kwPageLabel(st){
    if(!st.url)return "this page";
    var path=String(st.url).replace(/^https?:\/\/[^\/]+/i,"").split(/[?#]/)[0];
    var parts=path.split("/").filter(function(s){return s});
    if(!parts.length)return "your homepage";
    var seg=parts[parts.length-1].replace(/\.[a-z0-9]+$/i,"").replace(/_+/g,"-");
    try{seg=decodeURIComponent(seg)}catch(e){}
    if(!seg||/^index$/i.test(seg)||/^home$/i.test(seg))return "your homepage";
    return "your "+seg+" page";
  }
  function keywordsBlockHtml(st){
    var topic=cleanAiTopic(st);
    var city=(st.city||"").trim();
    var name=(st.name||"").trim();
    if(/your business/i.test(name))name="";
    var type=(st.bizType||"").trim().toLowerCase();
    var head='<div class="keywords-block"><p class="keywords-kicker">start with the specific ones</p>'
      +'<h4>Your first keywords</h4>'
      +'<p class="keywords-sub">Built only from words already on your page — no invented phrases.</p>'
      +'<p class="keywords-unknown">We don\u2019t know how many people search these phrases — no tool on this page can count searches, and any number here would be made up. These are phrases a new site can aim at first because they say exactly what you do and where you are.</p>';
    if(!topic&&!city){
      return head+'<p class="keywords-empty">We couldn\u2019t tell from your page what you sell or where, so we can\u2019t suggest phrases yet — fix the title and main headline first, then re-check.</p></div>';
    }
    var pagePhrases=kwPagePhrases(st,topic);
    var suffix=city?" "+city:"";
    var inCity=city?" in "+city:"";
    var label=kwPageLabel(st);
    var ending=label==="this page"?"this page should say it.":label+" should say this.";
    var article=/^[aeiou]/i.test(type)?"an ":"a ";
    var cands=[],seen={};
    function push(phrase,meaning){
      var key=phrase.toLowerCase();
      if(!phrase||seen[key])return;
      seen[key]=1;
      cands.push({phrase:phrase,line:"People "+meaning+inCity+" — "+ending});
    }
    /* most specific first: page phrase, topic, second page phrase, name,
       then the shortest and hardest — the type word on its own */
    if(pagePhrases[0])push(pagePhrases[0]+suffix,"looking for "+pagePhrases[0]);
    if(topic)push(topic+suffix,"searching for "+topic);
    /* "ordering" only where the business type sells things to order;
       a plumber's customers are looking, not ordering */
    var orderVerb=/(bakery|restaurant|cafe|coffee|bar|pub|brewery|distillery|ice cream|winery|store|shop|florist|grocery|food)/.test(type)?"ordering ":"looking for ";
    if(pagePhrases[1])push(pagePhrases[1]+suffix,orderVerb+pagePhrases[1]);
    var fillAt=cands.length;
    if(name)push(name+suffix,"looking for "+name);
    if(type)push(type+suffix,"searching for "+article+type);
    /* An empty slot (no topic, no name or no type) must not shorten the
       list: fill to five from the extra page phrases, slotted in before
       the name and type so the list still runs specific to general. */
    for(var fi=2;fi<pagePhrases.length&&cands.length<5;fi++){
      var fp=pagePhrases[fi],fkey=(fp+suffix).toLowerCase();
      if(seen[fkey])continue;
      seen[fkey]=1;
      cands.splice(fillAt,0,{phrase:fp+suffix,line:"People "+orderVerb+fp+inCity+" — "+ending});
      fillAt++;
    }
    /* only if the slots above could not make five */
    if(cands.length<5&&type&&topic)push(type+" "+topic+suffix,"looking for "+topic+" from "+article+type);
    /* Still short — a page whose words form no pairs, or no topic to
       fall back on: fill from single content words already on the
       page, never an invented word. Word + city where a city is known
       ("leaks Denver"); where it isn't, word + the type word (the
       schema type, or a type word the business name itself ends with,
       "cakes bakery"), or a short business name, where that reads
       naturally — a bare content word only when none of those fits.
       Slotted in before the name and type, like the page-phrase
       fillers above, so the list still runs specific to general.
       Words already in a listed phrase fill only when nothing
       fresher is left on the page. */
    if(cands.length<5){
      var singles=kwPageWords(st);
      var usedWords={};
      cands.forEach(function(c){
        c.phrase.toLowerCase().split(/[^a-z']+/).forEach(function(w){if(w)usedWords[w]=1});
      });
      var partner=type;
      if(!city&&!partner&&name){
        var nameWords=name.toLowerCase().split(/[^a-z']+/).filter(function(w){return w});
        var lastName=nameWords[nameWords.length-1];
        if(KW_NAME_TYPES[lastName])partner=lastName;
        else if(nameWords.length<=2)partner=name;
      }
      for(var pass=0;pass<2&&cands.length<5;pass++){
        for(var si=0;si<singles.length&&cands.length<5;si++){
          var w=singles[si];
          if(pass===0&&usedWords[w])continue;
          var phrase=city?w+suffix:(partner&&w!==partner.toLowerCase()?w+" "+partner:w);
          var pkey=phrase.toLowerCase();
          if(seen[pkey])continue;
          seen[pkey]=1;usedWords[w]=1;
          cands.splice(fillAt,0,{phrase:phrase,line:"People "+orderVerb+w+inCity+" — "+ending});
          fillAt++;
        }
      }
    }
    cands=cands.slice(0,5);
    var items=cands.map(function(c,i){
      return '<li class="keywords-item"><span class="kw-num" aria-hidden="true">'+(i+1)+'</span>'
        +'<div class="kw-body"><p class="kw-phrase">'+esc(c.phrase)+'</p>'
        +'<p class="kw-line">'+esc(c.line)+'</p></div></li>';
    }).join("");
    var noCity=city?"":'<p class="keywords-note">We don\u2019t know where you are from this page — add your town to your homepage and re-check, and these phrases get stronger.</p>';
    return head+'<ol class="keywords-list">'+items+'</ol>'+noCity+'</div>';
  }
  /* Top-structure S3: which dashboard tab is showing. Kept outside
     renderDashboard so ticking a fix (which re-renders) stays on the
     tab the visitor chose; a fresh audit starts on AI check. */
  var dashTab="ai";
  function selectDashTab(key,focus){
    dashTab=key;
    Array.prototype.forEach.call($("dashBody").querySelectorAll("[data-dash-tab]"),function(tab){
      var on=tab.getAttribute("data-dash-tab")===key;
      tab.setAttribute("aria-selected",on?"true":"false");
      tab.tabIndex=on?0:-1;
      if(on&&focus)tab.focus();
    });
    ["ai","keywords","history"].forEach(function(k){
      var panel=document.getElementById("dashPanel-"+k);
      if(panel)panel.hidden=k!==key;
    });
  }
  function renderDashboard(){
    var st=auditState,iss=st.issues;
    $("dashFor").textContent="Your dashboard — "+(st.label||st.url||"");
    var done=st.fixed.filter(Boolean).length;
    var pct=iss.length?Math.round(done/iss.length*100):100;
    var nextIdx=st.fixed.indexOf(false);
    var html='<div class="dash-score"><b>'+st.score+'<span style="font-size:1.1rem;color:var(--muted)">/100</span></b><span class="grade-pill'+(st.score>=85?" good":st.score<40?" bad":"")+'">Grade '+st.grade+'</span></div>'
      +'<div class="dash-bar" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct+'%"></i></div>'
      +'<p class="dash-progress-text">'+done+' of '+iss.length+' fixed · '+pct+'%</p>'
      +'<div class="dash-counts"><span class="pill pass">✓ Fixed: '+done+'</span><span class="pill fix">Still to fix: '+(iss.length-done)+'</span></div>';
    if(nextIdx===-1){
      html+='<div class="dash-alldone">All done — nice work. Re-check your site to see your new score.</div><p style="margin-top:12px"><button type="button" class="linklike" data-action="recheck">Re-check after fixing</button> <button type="button" class="linklike" data-action="reset">Check another website</button></p>';
    }else{
      var nc=iss[nextIdx];
      html+='<div class="next-step"><div class="k">Next step for today</div><h4>Day '+(nextIdx+1)+' — '+esc(headlineFor(nc))+'</h4><p><a class="fix-link" href="#fix-'+(nextIdx+1)+'">See Fix '+(nextIdx+1)+' above ↑</a></p><p class="dayline">How long: about '+timeFor(nc)+' minutes · Day '+(nextIdx+1)+' of your 7-day plan</p></div>';
    }
    html+='<div class="dash-list">'+iss.map(function(c,i){
      var isDone=st.fixed[i];
      return '<div class="dash-row'+(isDone?" done":"")+'"><input type="checkbox" data-idx="'+i+'"'+(isDone?" checked":"")+' aria-label="Mark fix '+(i+1)+' as fixed"><div class="t"><b>'+esc(headlineFor(c))+'</b><span class="dash-points">'+esc(pointsText(c))+'</span><span class="dash-tags">'+impactTag(c,priorityFor(c)>=78)+effortTag(timeFor(c))+'</span><a class="fix-link" href="#fix-'+(i+1)+'">See Fix '+(i+1)+' above ↑</a></div><span class="day-tag">Day '+(i+1)+'</span></div>';
    }).join("")+'</div>';
    /* The three dashboard tools as tabs, verdict line above the tab
       bar so the score stays in view inside every tab. The Google
       preview, the title drafter and the robots tester stay stacked
       where they already live — only these three blocks are tabbed.
       Counts and grade are this audit's own rendered values. */
    var dashTabs=[["ai","AI check"],["keywords","Keywords"],["history","History"]];
    html+='<p class="dash-summary">'+st.score+'/100 · Grade '+st.grade+' · '+nFail+' to fix · '+nWarn+' to improve · '+nPass+' already good'+(nNot>0?' · '+nNot+' not checked':'')+'</p>'
      +'<div class="dash-tabs" role="tablist" aria-label="Dashboard tools">'
      +dashTabs.map(function(t){
        return '<button type="button" class="dash-tab" role="tab" id="dashTab-'+t[0]+'" data-dash-tab="'+t[0]+'" aria-controls="dashPanel-'+t[0]+'" aria-selected="'+(dashTab===t[0])+'" tabindex="'+(dashTab===t[0]?"0":"-1")+'">'+t[1]+'</button>';
      }).join("")
      +'</div>'
      +'<div class="dash-panel" role="tabpanel" id="dashPanel-ai" aria-labelledby="dashTab-ai"'+(dashTab==="ai"?"":" hidden")+'>'+aiBlockHtml(st)+'</div>'
      +'<div class="dash-panel" role="tabpanel" id="dashPanel-keywords" aria-labelledby="dashTab-keywords"'+(dashTab==="keywords"?"":" hidden")+'>'+keywordsBlockHtml(st)+'</div>'
      +'<div class="dash-panel" role="tabpanel" id="dashPanel-history" aria-labelledby="dashTab-history"'+(dashTab==="history"?"":" hidden")+'>'+historyBlockHtml(st.url)+'</div>';
    $("dashBody").innerHTML=html;
    /* Tab switching only toggles hidden/aria in place — no re-render,
       so anything typed into the AI check form survives a tab switch. */
    Array.prototype.forEach.call($("dashBody").querySelectorAll("[data-dash-tab]"),function(tab){
      tab.addEventListener("click",function(){selectDashTab(tab.getAttribute("data-dash-tab"),false)});
      tab.addEventListener("keydown",function(e){
        if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;
        e.preventDefault();
        var tabs=Array.prototype.slice.call($("dashBody").querySelectorAll("[data-dash-tab]"));
        var i=tabs.indexOf(tab),n=(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;
        selectDashTab(tabs[n].getAttribute("data-dash-tab"),true);
      });
    });
    Array.prototype.forEach.call($("dashBody").querySelectorAll('input[type="checkbox"]'),function(cb){
      cb.addEventListener("change",function(){
        var idx=+cb.getAttribute("data-idx");
        auditState.fixed[idx]=cb.checked;
        var card=document.getElementById("fix-"+(idx+1));
        if(card)card.classList.toggle("done",cb.checked);
        var earned=0,doneN=0;
        auditState.issues.forEach(function(c,i){if(auditState.fixed[i]){earned+=c.points||0;doneN++;}});
        paintScore(Math.min(100,auditState.score+earned),false);
        setScoreAfter(auditState.score,freePtsTotal,doneN,earned);
        renderDashboard();renderPlan();
      });
    });
    Array.prototype.forEach.call($("dashBody").querySelectorAll('[data-ai-save]'),function(btn){
      btn.addEventListener("click",function(){
        var i=btn.getAttribute("data-ai-save");
        var qEl=$("dashBody").querySelector('[data-ai-asst="'+i+'"]');
        var rEl=$("dashBody").querySelector('[data-ai-res="'+i+'"]');
        var wEl=$("dashBody").querySelector('[data-ai-who="'+i+'"]');
        var cEl=$("dashBody").querySelector('[data-ai-cite="'+i+'"]');
        var built=buildAiQuestions(auditState);
        var q=built.qs[+i]||"";
        if(!q)return;
        var all=loadAiLog();
        if(all===null){btn.textContent="Could not save on this device";return}
        var key=historyKeyFor(auditState.url);
        var list=all[key]||[];
        var today=new Date();
        var dstr=today.getFullYear()+"-"+("0"+(today.getMonth()+1)).slice(-2)+"-"+("0"+today.getDate()).slice(-2);
        list.push({d:dstr,q:q,assistant:qEl?qEl.value:"ChatGPT",result:rEl?rEl.value:"not-named",instead:wEl?wEl.value.trim():"",cited:cEl?cEl.value.trim():""});
        if(list.length>AI_LOG_MAX)list=list.slice(list.length-AI_LOG_MAX);
        all[key]=list;
        if(saveAiLog(all)){btn.textContent="Saved ✓";renderDashboard()}
        else{btn.textContent="Could not save on this device"}
      });
    });
  }
  function renderPlan(){
    $("planHeading").textContent=planDays.length===7?"Your 7-day plan — one small job a day":"Your plan — one small job a day";
    $("planList").innerHTML=planDays.map(function(d){
      var title=d.issue?headlineFor(d.issue):d.title;
      var idx=d.day-1;
      var done=d.issue?!!auditState.fixed[idx]:!!d.done;
      var meta="About "+d.time+" min"+(d.issue&&d.issue.points!=null?" · wins back about +"+d.issue.points+" pts":"");
      var tick='<input type="checkbox" data-day="'+d.day+'"'+(done?" checked":"")+' aria-label="Mark Day '+d.day+' as done">';
      var body;
      if(d.issue){
        body='<span class="plan-meta">'+esc(meta)+'</span><a class="fix-link" href="#fix-'+d.day+'">See Fix '+d.day+' above ↑</a>';
      }else{
        body='<span class="plan-meta">'+esc(meta)+'</span><details class="plan-steps"><summary>Show the steps</summary><ol>'
          +d.steps.map(function(st){return "<li>"+esc(st)+"</li>"}).join("")
          +'</ol><div class="check-box"><b>How to check it worked</b><p>'+esc(d.check)+'</p></div></details>';
      }
      return '<article class="plan-row'+(done?" done":"")+'">'+tick
        +'<div class="plan-main"><h4><span class="day-tag">Day '+d.day+'</span> '+esc(title)+'</h4>'
        +'<div class="plan-sub">'+body+'</div></div></article>';
    }).join("");
    Array.prototype.forEach.call($("planList").querySelectorAll('input[type="checkbox"][data-day]'),function(cb){
      cb.addEventListener("change",function(){
        var day=+cb.getAttribute("data-day"),d=planDays[day-1];
        if(d&&d.issue){auditState.fixed[day-1]=cb.checked;renderDashboard()}
        else if(d){d.done=cb.checked}
        var row=cb.closest?cb.closest(".plan-row"):null;
        if(row)row.classList.toggle("done",cb.checked);
      });
    });
  }
  var fullReportText="",freeReportText="";
  function updateHandOff(){
    $("handOffText").textContent="Download your free report and send it to whoever looks after your website — or keep it for yourself. It has your score and all "+issues.length+" fixes with the exact steps. No signup, no email wall: the download is yours straight away.";
    $("btnDownload").textContent="Download free report (.txt)";
    $("btnCopyReport").textContent="Copy free report";
    lastReport=freeReportText;
  }
  /* Demo button: the report is free on the page now, so the button
     just downloads the full report — it hides nothing and shows no banner. */
  function downloadFullReport(){
    if(!fullReportText)return;
    var blob=new Blob([fullReportText],{type:"text/plain"});
    var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="seo-quick-check-audit.txt";
    document.body.appendChild(a);a.click();a.remove();
    var orderNote=$("orderNote");if(orderNote)orderNote.removeAttribute("hidden");
    setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
  }
  renderFree();renderLocked();
  $("btnUnlock").onclick=downloadFullReport;

  /* sticky "Copy 7 fixes": plain text of all 7 fixes */
  lastTop3=issues.map(function(c,i){
    return "FIX "+(i+1)+" — "+headlineFor(c)+"\n"+pointsText(c)+".\nWhy it matters: "+c.detail
      +"\nDo this, in order:\n"+stepsFor(c).map(function(s,j){return (j+1)+". "+s}).join("\n")
      +"\nCopy and paste this ("+copyFixFor(c).length+" characters): "+copyFixFor(c)
      +"\nWhere to click: "+whereFor(c).map(function(w){return w[0]+": "+w[1]}).join(" | ")
      +"\nHow long: about "+timeFor(c)+" minutes"
      +"\nHow to check it worked: "+checkFor(c);
  }).join("\n\n");

  /* ---------- severity tiers (free-tool Edit 5) ----------
     The check rows are grouped by what to do first, not by area.
     A row's tier comes from its real status and real weight — the
     same weight, and the same warn/fail credit, that make the score
     (a warn row earns 45% of its weight, a fail row earns nothing,
     so score = earned/totalW*100). The points a row can win back
     are weight*(fail?1:warn?0.55)/totalW*100 — the exact formula
     the fix cards already use. A tier's total adds its rows' real
     points and rounds once, the same way. Rows that carry no points
     never enter a tier total: the Google Business Profile row wins
     map visibility instead (the tool's own rule), and a weight-0 row
     (the AI-crawler row) adds no points. Rows the tool could not
     check at all (status "notchecked") sit outside the tiers in
     their own block, with no points either way. */
  function rowPoints(c){
    if(c.status==="pass"||c.status==="notchecked")return 0;
    if(/Google Business Profile/i.test(c.label))return null;
    if(!c.weight)return null;
    return c.weight*(c.status==="fail"?1:0.55)/totalW*100;
  }
  function checkRowHtml(c){
    var icon=c.status==="pass"?"✓":c.status==="warn"?"!":"✕";
    var impact=(c.status==="pass"||!c.weight)?"":impactTag(c);
    return '<div class="check"><span class="badge '+c.status+'">'+icon+'</span><div><div class="check-head"><b>'+esc(plainLabel(c))+'</b>'+impact+'</div>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p>'+(c.fix?'<p class="fix">'+esc(c.fix)+'</p>':"")+'</div></div>';
  }
  var tierRows=[[],[],[],[]],notCheckedRows=[];
  checks.forEach(function(c){
    if(c.status==="notchecked"){notCheckedRows.push(c);return;}
    tierRows[tierOf(c)].push(c);
  });
  /* worst first inside each fix tier: most points back first.
     Already-good rows keep the order the audit computed them in. */
  [0,1,2].forEach(function(t){
    tierRows[t].sort(function(a,b){
      var pa=rowPoints(a),pb=rowPoints(b);
      pa=pa==null?0:pa;pb=pb==null?0:pb;
      return pb-pa||b.weight-a.weight;
    });
  });
  var tiersHtml=tierDefs.map(function(t,i){
    var rows=tierRows[i];
    if(!rows.length)return "";
    var raw=0,nNoPoints=0;
    rows.forEach(function(c){
      var p=rowPoints(c);
      if(p==null)nNoPoints++; else raw+=p;
    });
    var pts=Math.round(raw);
    var countLine=rows.length+" check"+(rows.length===1?"":"s");
    var sub=i===3
      ?countLine+" · "+t.sub
      :pts>0
        ?countLine+" · worth about "+pts+" point"+(pts===1?"":"s")+" · "+t.sub
        :countLine+" · "+t.sub;
    var note=nNoPoints
      ?'<p class="tier-note">'+(nNoPoints===1?"One row here is worth no score points, so it isn't counted in the points above.":nNoPoints+" rows here are worth no score points, so they aren't counted in the points above.")+'</p>'
      :"";
    return '<div class="tier '+t.cls+'"><h3>'+t.title+'</h3><p class="tier-sub">'+sub+'</p>'+rows.map(checkRowHtml).join("")+note+'</div>';
  }).join("");
  var notCheckedHtml=notCheckedRows.length
    ?'<div class="tier tier-nocheck"><h3>Not checked this time</h3><p class="tier-sub">'+notCheckedRows.length+' check'+(notCheckedRows.length===1?"":"s")+' · no points either way — the tool couldn\'t read the file it needed</p>'
      +notCheckedRows.map(function(c){
        return '<div class="not-measured"><b>'+esc(plainLabel(c))+'</b>'+(jargonNote(c)?'<p class="jargon-note">'+esc(jargonNote(c))+'</p>':"")+'<p>'+esc(c.detail)+'</p></div>';
      }).join("")+'</div>'
    :"";
  var notMeasuredHtml=isSample
    ?'<div class="not-measured"><b>Real-visitor speed — not measured</b><p>Your site has no real visitors yet, so there\'s no real speed to measure. This score is a practice run — check your real speed free in PageSpeed Insights once visitors start arriving.</p></div>'
    :"";
  $("groups").innerHTML=tiersHtml+notCheckedHtml+notMeasuredHtml;

  $("suggestList").innerHTML=drafterThin
    ?'<p class="draft-thin">'+esc(thinMsg)+'</p>'
    :'<p class="draft-limits">Google shows about the first 60 characters of a title and about the first 155 of a description — aim for 50–60 for a title and 120–160 for a description.</p>'
    +suggestions.map(function(s,i){
      return '<div class="suggest-item"><div class="k">'+esc(s[0])+'</div><div class="v" id="sug'+i+'">'+esc(s[1])+'</div>'
        +(s[2]?'<p class="draft-verdict">'+esc(s[2])+'</p>':"")
        +'<button class="btn btn-ghost copy-btn" type="button" data-copy="sug'+i+'">Copy</button></div>';
    }).join("");

  /* 7-day plan: Day 1 = issue 1, Day 2 = issue 2 (Days 1–7 are the 7 fixes, all free); Days 3–7 are the next fixes in impact order. If an audit has fewer than 7 issues, the
     remaining days use the same generic jobs the old plan used. */
  var planDays=issues.map(function(c,i){return {day:i+1,issue:c,title:c.label,steps:stepsFor(c),time:timeFor(c),check:checkFor(c)}});
  (function(){
    var hasIssue=function(re){return issues.some(function(c){return re.test(c.label)})};
    var fillers=[];
    if(!hasIssue(/page title|Title too|Title only|Title never|page description|Description too|Description sounds|Description doesn't/i))fillers.push({title:"Use the suggested title and description",steps:["Open the SEO settings for this page in your website editor.","Paste the suggested title and description from the copy-paste section of your full report.","Save and publish."],time:15,check:"Search Google for your business name in a few days — your new title should show as the blue headline."});
    if(!hasIssue(/No trust signals|No images|missing alt text/i))fillers.push({title:"Add customer reviews and real photos",steps:["Ask 2–3 happy customers if you can quote a sentence from them.","Add 2–3 real photos of your work, and write a short description for each photo.","Save and publish."],time:20,check:"Open the page — the reviews and photos should be easy to see."});
    if(isLocal&&!hasIssue(/Google Business Profile/i))fillers.push({title:"Complete your Google Business Profile",steps:["Search Google for your business name and claim your free map listing.","Fill in every field: opening hours, phone number, services, and a few real photos.","Ask 3 happy customers to leave a Google review this week."],time:20,check:"Search Google for your business name — your map listing should show complete details."});
    if(!isLocal&&!hasIssue(/Few links/i))fillers.push({title:"Link this page from your homepage",steps:["Open your homepage in your website editor.","Add a link to this page using words that describe what it offers.","Do the same from 2 other related pages on your site."],time:15,check:"Click each new link — it should land on this page."});
    fillers.push({title:"Check your page on a phone",steps:["Open the page on your phone.","Check the text is readable without zooming and the buttons are easy to tap.","Fix anything that looks broken or hard to read."],time:10,check:"The page should be easy to read and tap on a phone."});
    fillers.push({title:"Re-run this audit and note your new score",steps:["Paste your link into the box at the top again.","Note your new score and compare it with today's.","Check back monthly — Google needs weeks to show the benefit."],time:10,check:"Your new score should be higher than today's."});
    fillers.forEach(function(f){if(planDays.length<7){f.day=planDays.length+1;planDays.push(f)}});
  })();
  var plan=planDays.map(function(d){return "Day "+d.day+": "+(d.issue?headlineFor(d.issue):d.title)+" (about "+d.time+" minutes)"});
  renderPlan();
  renderDashboard();

  var ncLine=isSample?"":nextCheckLineFor(url);
  var lines=["SEO QUICK CHECK AUDIT","Page: "+(url||"(pasted code)"),"Topic detected: "+topic,"Score: "+score+"/100 (Grade "+grade+") — "+vt,"Intent: "+intent.label,"","WHAT THIS SCORE MEANS:",honestyText,"Timeline: "+honestyFixTime.toLowerCase()+" "+honestyFixText+"; Google re-reads your page over the next few weeks; the benefit typically shows in 3–6 months — check back monthly.","We can only see this one page: this audit can't see your Google rankings, backlinks from other sites, or whether Google has indexed this page.","",allIssues.length>7?"THE TOP 7 ISSUES, IN IMPACT ORDER:":"ISSUES TO FIX, IN IMPACT ORDER:"];
  if(ncLine)lines.splice(4,0,ncLine);
  var histAll=loadHistory();
  if(histAll!==null){
    var histList=histAll[historyKeyFor(url)]||[];
    if(histList.length){
      var histLines=["","YOUR SCORE OVER TIME:"];
      histList.forEach(function(p){histLines.push(fmtHistDate(p.d)+" — "+p.s+" out of 100")});
      histLines.push("Re-check after fixing and this list grows — it is the proof your fixes worked.");
      Array.prototype.splice.apply(lines,[4,0].concat(histLines));
    }
  }
  if(fixes.length)lines.push("","START HERE: Do fix 1 first — it wins back the most points. Then re-check your site and watch the score move.");
  fixes.forEach(function(c,i){
    lines.push((i+1)+". "+headlineFor(c)+" ["+(priorityFor(c)>=78?"High impact":"Medium impact")+"]");
    lines.push("   "+pointsText(c)+".");
    lines.push("   Check: "+c.label);
    lines.push("   Why it matters: "+c.detail);
    lines.push("   Do this, in order:");
    stepsFor(c).forEach(function(s,j){lines.push("   "+(j+1)+". "+s)});
    lines.push("   Copy and paste this ("+copyFixFor(c).length+" characters): "+copyFixFor(c));
    lines.push("   Where to click: "+whereFor(c).map(function(w){return w[0]+": "+w[1]}).join(" | "));
    lines.push("   How long: about "+timeFor(c)+" minutes");
    lines.push("   How to check it worked: "+checkFor(c));
  });
  lines.push("","FULL CHECKS:");
  checks.forEach(function(c){lines.push("["+(c.status==="pass"?"PASS":c.status==="warn"?"IMPROVE":c.status==="notchecked"?"NOT CHECKED":"FIX")+"] "+c.label+" — "+c.detail+(c.fix?" Fix: "+c.fix:""))});
  lines.push("","SUGGESTED TITLE: "+sugTitle,"SUGGESTED DESCRIPTION: "+sugMeta,"SUGGESTED HEADING: "+sugH1,"","7-DAY PLAN:");
  plan.forEach(function(p2){lines.push("- "+p2)});
  lines.push("","RE-CHECK AFTER FIXING: once your changes are published, paste your link into SEO Quick Check again to see your score move. Google itself typically needs 3–6 months to show the benefit in search — check back monthly.");
  lines.push("","Note: this only covers the one page you checked. To see if Google lists you, search site:yourwebsite.com in Google Search Console, and check speed in PageSpeed Insights.");
  fullReportText=lines.join("\n");
  /* the free downloadable report: score, how it is worked out, and all
     7 fixes in full, exactly as on the page */
  var freeLines=["SEO QUICK CHECK — YOUR FREE REPORT","Hand this to whoever fixes your website, or keep it for yourself. No signup, no email wall.","","Page: "+(url||"(pasted code)"),"Topic detected: "+topic,"Score: "+score+"/100 (Grade "+grade+") — "+vt,"","HOW YOUR SCORE IS WORKED OUT:","Your score starts at 100. Points are taken off for each check your page fails, and some points are taken off for a check that is only partly done. Each area can earn this share of the 100 points:"];
  if(ncLine)freeLines.splice(6,0,ncLine);
  areaRaw.forEach(function(a,i){freeLines.push("- "+a.name+": "+roundedShares[i]+" of 100 points")});
  freeLines.push("","WHAT THIS SCORE MEANS:",honestyText,"Timeline: "+honestyFixTime.toLowerCase()+" "+honestyFixText+"; Google re-reads your page over the next few weeks; the benefit typically shows in 3–6 months — check back monthly.","We can only see this one page: this audit can't see your Google rankings, backlinks from other sites, or whether Google has indexed this page.","","YOUR "+issues.length+" FIX"+(issues.length===1?"":"ES")+", IN IMPACT ORDER:");
  freeIssues.forEach(function(c,i){
    freeLines.push((i+1)+". "+headlineFor(c)+" ["+(priorityFor(c)>=78?"High impact":"Medium impact")+"]");
    freeLines.push("   "+pointsText(c)+".");
    freeLines.push("   Check: "+c.label);
    freeLines.push("   Why it matters: "+c.detail);
    freeLines.push("   Do this, in order:");
    stepsFor(c).forEach(function(step,j){freeLines.push("   "+(j+1)+". "+step)});
    freeLines.push("   Copy and paste this ("+copyFixFor(c).length+" characters): "+copyFixFor(c));
    freeLines.push("   Where to click: "+whereFor(c).map(function(w){return w[0]+": "+w[1]}).join(" | "));
    freeLines.push("   How long: about "+timeFor(c)+" minutes");
    freeLines.push("   How to check it worked: "+checkFor(c));
  });
  lockedIssues.forEach(function(c,i){
    freeLines.push((i+freeIssues.length+1)+". "+headlineFor(c)+" ["+(priorityFor(c)>=78?"High impact":"Medium impact")+"]");
    freeLines.push("   "+pointsText(c)+".");
    freeLines.push("   Check: "+c.label);
    freeLines.push("   Why it matters: "+c.detail);
    freeLines.push("   Do this, in order:");
    stepsFor(c).forEach(function(step,j){freeLines.push("   "+(j+1)+". "+step)});
    freeLines.push("   Copy and paste this ("+copyFixFor(c).length+" characters): "+copyFixFor(c));
    freeLines.push("   Where to click: "+whereFor(c).map(function(w){return w[0]+": "+w[1]}).join(" | "));
    freeLines.push("   How long: about "+timeFor(c)+" minutes");
    freeLines.push("   How to check it worked: "+checkFor(c));
  });
  freeLines.push("","RE-CHECK AFTER FIXING: once your changes are published, paste your link into SEO Quick Check again to see your score move. Google itself typically needs 3–6 months to show the benefit in search — check back monthly.");
  freeLines.push("","Note: this only covers the one page you checked. To see if Google lists you, search site:yourwebsite.com in Google Search Console, and check speed in PageSpeed Insights.");
  freeReportText=freeLines.join("\n");
  updateHandOff();
  return score;
}

/* ---------- fetching the page from just its link ---------- */
function normalizeUrl(input){
  var u=String(input||"").trim();
  if(!u)return null;
  if(!/^https?:\/\//i.test(u))u="https://"+u;
  try{
    var parsed=new URL(u);
    if(!/\./.test(parsed.hostname))return null;
    return parsed.href;
  }catch(e){return null}
}
function fetchWithTimeout(url,ms){
  var ctrl=("AbortController" in window)?new AbortController():null;
  var timer=ctrl?setTimeout(function(){ctrl.abort()},ms):null;
  return fetch(url,ctrl?{signal:ctrl.signal}:{}).then(function(r){
    if(timer)clearTimeout(timer);return r;
  },function(e){if(timer)clearTimeout(timer);throw e});
}
function looksLikeHtml(t){return t&&t.length>200&&/<html|<!doctype|<head/i.test(t)}
function readPage(url){
  /* 1) direct — works when the site allows browser reads */
  return fetchWithTimeout(url,8000).then(function(r){
    if(!r.ok)throw new Error("http "+r.status);
    /* X-Robots-Tag is not a CORS-safelisted header, so the browser
       usually exposes nothing here; capture it best-effort and only
       claim the header was seen when a value actually came back. */
    var xRobotsTag=null;
    try{xRobotsTag=r.headers.get("x-robots-tag")}catch(e){xRobotsTag=null}
    return r.text().then(function(t){
      if(!looksLikeHtml(t))throw new Error("not html");
      return {html:t,xRobotsTag:xRobotsTag,headersSeen:xRobotsTag!=null};
    });
  }).catch(function(){
    /* 2) page-reader service — fetches the public page for us */
    var api="https://api.microlink.io?url="+encodeURIComponent(url)+"&meta=false&data.html.selector=html&data.html.type=html";
    return fetchWithTimeout(api,25000).then(function(r){
      if(!r.ok)throw new Error("reader "+r.status);
      return r.json();
    }).then(function(d){
      var inner=d&&d.data&&d.data.html;
      if(!inner||inner.length<200)throw new Error("empty");
      /* The reader carries the site's response headers at the top
         level (lowercase keys). If they are absent, fall back to
         the meta tag only — never invent a header. */
      var headersSeen=!!(d&&d.headers&&typeof d.headers==="object"&&!Array.isArray(d.headers));
      var xRobotsTag=(headersSeen&&d.headers["x-robots-tag"]!=null)?String(d.headers["x-robots-tag"]):null;
      return {html:"<!doctype html><html>"+inner+"</html>",xRobotsTag:xRobotsTag,headersSeen:headersSeen};
    });
  });
}

/* ---------- robots.txt: can AI search assistants read this page? ---------- */
/* One HTML guard for both fetch branches below: a 200 response can
   still carry an HTML error/challenge page (e.g. Cloudflare's "Just
   a moment..."), whose lack of robots rules would parse as
   "everything allowed" — a false green pass. Only the first 500
   characters of the trimmed body are judged, so a marker mentioned
   later in a genuine file's comments does not condemn it. */
function looksLikeHtmlNotRobots(text){
  var head=String(text||"").trim().slice(0,500).toLowerCase();
  if(!head)return false;
  var markers=["<!doctype html","<html","<head","<body","<title","<div","<script","<style",
    "just a moment","attention required","cf-challenge","enable javascript and cookies"];
  for(var i=0;i<markers.length;i++){
    if(head.indexOf(markers[i])>-1)return true;
  }
  return false;
}
/* Same two stages as readPage: direct first (8s), then the page-reader
   service (25s) when the direct fetch gets no answer at all (network,
   CORS, timeout) — or when its 200 body turns out to be an HTML page
   rather than a robots.txt file. A status code from the site itself
   is otherwise a definitive answer, so it is not retried through the
   reader: any 4xx means there is no file and everything is allowed
   (RFC 9309), and a 5xx means the file could not be read. Resolves,
   never rejects, to one of:
   {state:"ok",text} | {state:"missing"} | {state:"unreadable"} —
   a failed read is "unreadable", never a pass. */
function fetchRobotsTxt(origin){
  if(!origin)return Promise.resolve({state:"unreadable"});
  var robotsUrl=origin+"/robots.txt";
  function viaReader(){
    var api="https://api.microlink.io?url="+encodeURIComponent(robotsUrl)+"&meta=false&data.html.selector=html&data.html.type=html";
    return fetchWithTimeout(api,25000).then(function(r){
      if(!r.ok)throw new Error("reader "+r.status);
      return r.json();
    }).then(function(d){
      var inner=d&&d.data&&d.data.html;
      if(!d||d.status!=="success"||typeof inner!=="string")throw new Error("empty");
      /* This check does not read the site's own HTTP status (the reader's response does carry statusCode and headers at the top level): it
         answers "success" with an HTML page even when the site
         returned 503 (or 404), so the two are indistinguishable
         through it. A genuine robots.txt served as text/plain comes
         back wrapped in a <pre>; an HTML error or 404 page has no
         such plain-text wrapper. So: no <pre> means the file could
         not be read — never fall back to the page body text, whose
         lack of robots rules would render as a false green pass.
         The honest cost is that a site with no robots.txt whose
         direct fetch was CORS-blocked shows "not checked" instead
         of a pass; that beats passing a site that is actually down. */
      var doc=new DOMParser().parseFromString("<!doctype html><html>"+inner+"</html>","text/html");
      var pre=doc.querySelector("pre");
      if(!pre)throw new Error("not plain text");
      var text=pre.textContent||"";
      /* An empty <pre> is not proof of an empty file: some sites
         (e.g. theguardian.com) block the reader's fetcher and it
         answers 200 with nothing in the wrapper, which would parse
         as "no rules" and render a false all-allowed pass. Treat
         empty/whitespace-only text as unreadable — a genuinely
         empty robots.txt then reads "not checked" too, the safe
         direction. */
      if(!text.trim())throw new Error("empty robots.txt via reader");
      /* Only plain text may be parsed as robots.txt: HTML/challenge
         markers in the extracted text mean this was an HTML page,
         not a file. Same shared guard as the direct branch. */
      if(looksLikeHtmlNotRobots(text))throw new Error("html, not robots.txt");
      return {state:"ok",text:text};
    }).catch(function(){return {state:"unreadable"}});
  }
  return fetchWithTimeout(robotsUrl,8000).then(function(r){
    if(r.status>=400&&r.status<500)return {state:"missing"};
    if(!r.ok)return {state:"unreadable"};
    return r.text().then(function(t){
      /* A 200 can still be an HTML error/challenge page served in
         place of the file: never parse that as robots.txt. Throwing
         falls through to the reader exactly as a failed direct
         fetch does; if the reader also fails, the row is "not
         checked", never a pass. */
      var type=(r.headers&&r.headers.get?r.headers.get("content-type"):"")||"";
      if(/text\/html/i.test(type)||looksLikeHtmlNotRobots(t))throw new Error("html, not robots.txt");
      return {state:"ok",text:t};
    });
  }).catch(function(){return viaReader()});
}
/* ---------- sitemap: the map Google reads ---------- */
/* Same two stages as fetchRobotsTxt: direct first (8s), then the
   page-reader service (25s) only when the direct fetch gets no
   answer at all (network, CORS, timeout) — and at most once per
   audit, so this check adds at most one reader call, typically
   none. Candidate order: the first same-origin Sitemap: line from
   the robots.txt already fetched for the AI row (no second
   robots.txt fetch), else /sitemap.xml; a named URL that answers
   404 falls back to /sitemap.xml once. Any 4xx on the final URL
   means no file there; a 5xx, a failed read, or a 200 body that
   is HTML/a challenge page/not a sitemap is "unreadable" — never
   a pass, never "not found" on a failed read. The count is the
   real number of <loc> entries inside <url> elements; whenever
   it cannot be read honestly the state is found with count null
   and the row omits the number rather than guessing. Resolves,
   never rejects, to one of:
   {state:"found",count:N} | {state:"found",count:null} |
   {state:"missing"} | {state:"unreadable"}. */
function fetchSitemap(origin,robots){
  if(!origin)return Promise.resolve({state:"unreadable"});
  var fallback=origin+"/sitemap.xml";
  var readerUsed=false;
  var named=null;
  if(robots&&robots.state==="ok"&&robots.text){
    var listed=[];
    try{listed=parseRobotsTxt(robots.text,"/").sitemaps||[]}catch(e){}
    for(var i=0;i<listed.length;i++){
      try{
        var u=new URL(listed[i]);
        if((u.protocol==="http:"||u.protocol==="https:")&&u.origin===origin){named=u.href;break}
      }catch(e){}
    }
  }
  function countUrls(doc){
    var urls=doc.getElementsByTagNameNS("*","url"),n=0;
    for(var i=0;i<urls.length;i++)n+=urls[i].getElementsByTagNameNS("*","loc").length;
    return n;
  }
  function parseSitemap(text){
    var t=String(text||"").replace(/^\uFEFF/,"");
    if(t.length>512*1024){
      var head=t.trim().slice(0,32).toLowerCase();
      var startsXml=head.indexOf("<?xml")===0||head.indexOf("<urlset")===0||head.indexOf("<sitemapindex")===0;
      return startsXml?{kind:"big"}:{kind:"bad"};
    }
    if(looksLikeHtmlNotRobots(t))return {kind:"bad"};
    var doc=null;
    try{doc=new DOMParser().parseFromString(t,"text/xml")}catch(e){}
    if(!doc||!doc.documentElement||doc.getElementsByTagName("parsererror").length)return {kind:"bad"};
    var root=(doc.documentElement.localName||"").toLowerCase();
    if(root==="urlset")return {kind:"urlset",count:countUrls(doc)};
    if(root==="sitemapindex"){
      var kids=[],nodes=doc.getElementsByTagNameNS("*","sitemap");
      for(var i=0;i<nodes.length;i++){
        var loc=nodes[i].getElementsByTagNameNS("*","loc")[0];
        kids.push(loc?(loc.textContent||"").trim():"");
      }
      return {kind:"index",children:kids};
    }
    return {kind:"bad"};
  }
  function fetchChild(url){
    /* direct only, no reader: a child that cannot be read
       honestly makes the total unknowable, not guessed */
    return fetchWithTimeout(url,8000).then(function(r){
      if(!r.ok)return null;
      var type=(r.headers&&r.headers.get?r.headers.get("content-type"):"")||"";
      if(/text\/html/i.test(type))return null;
      return r.text().then(function(t){
        var parsed=parseSitemap(t);
        return parsed.kind==="urlset"?parsed.count:null;
      },function(){return null});
    },function(){return null});
  }
  function countSitemap(text){
    var parsed=parseSitemap(text);
    if(parsed.kind==="big")return {state:"found",count:null};
    if(parsed.kind==="urlset")return {state:"found",count:parsed.count>0?parsed.count:null};
    if(parsed.kind!=="index")return {state:"unreadable"};
    /* an index: sum the child sitemaps' pages (first 5, direct
       fetches only). More than 5 children, a child off this
       origin, or any child that cannot be read honestly means
       the total is unknowable — found, with no number. */
    var kids=parsed.children;
    if(!kids.length||kids.length>5)return {state:"found",count:null};
    for(var i=0;i<kids.length;i++){
      try{
        var u=new URL(kids[i]);
        if(!((u.protocol==="http:"||u.protocol==="https:")&&u.origin===origin))return {state:"found",count:null};
        kids[i]=u.href;
      }catch(e){return {state:"found",count:null}}
    }
    return Promise.all(kids.map(fetchChild)).then(function(counts){
      var sum=0;
      for(var i=0;i<counts.length;i++){
        if(counts[i]==null)return {state:"found",count:null};
        sum+=counts[i];
      }
      return {state:"found",count:sum>0?sum:null};
    }).catch(function(){return {state:"found",count:null}});
  }
  function viaReader(url){
    var api="https://api.microlink.io?url="+encodeURIComponent(url)+"&meta=false&data.html.selector=html&data.html.type=html";
    return fetchWithTimeout(api,25000).then(function(r){
      if(!r.ok)throw new Error("reader "+r.status);
      return r.json();
    }).then(function(d){
      var inner=d&&d.data&&d.data.html;
      if(!d||d.status!=="success"||typeof inner!=="string"||!inner)throw new Error("empty");
      /* As with robots.txt, this check does not read the site's
         own HTTP status (the reader's response does carry statusCode and headers at the top level), so a missing file and a down site look
         the same through it: only a body that really is a sitemap
         counts, and anything else is "unreadable", never
         "missing". A genuine file may come back wrapped in a
         <pre>, as plain text, or as raw XML markup. */
      var doc=new DOMParser().parseFromString("<!doctype html><html>"+inner+"</html>","text/html");
      var pre=doc.querySelector("pre");
      var text=pre?(pre.textContent||""):"";
      if(!text.trim()){
        var bodyText=doc.body?(doc.body.textContent||""):"";
        if(/^\s*(<\?xml|<urlset|<sitemapindex)/.test(bodyText))text=bodyText;
        else{
          var m=inner.match(/<(urlset|sitemapindex)[\s>]/);
          if(m){
            var start=inner.indexOf(m[0]);
            var close="</"+m[1]+">";
            var end=inner.lastIndexOf(close);
            if(end>start)text=inner.slice(start,end+close.length);
          }
        }
      }
      if(!text.trim())throw new Error("not a sitemap via reader");
      return countSitemap(text);
    }).catch(function(){return {state:"unreadable"}});
  }
  function attempt(url,allowFallback){
    return fetchWithTimeout(url,8000).then(function(r){
      if(r.status===404&&allowFallback&&url!==fallback)return attempt(fallback,false);
      if(r.status>=400&&r.status<500)return {state:"missing"};
      if(!r.ok)return {state:"unreadable"};
      var type=(r.headers&&r.headers.get?r.headers.get("content-type"):"")||"";
      return r.text().then(function(t){
        if(/text\/html/i.test(type))return {state:"unreadable"};
        return countSitemap(t);
      },function(){return {state:"unreadable"}});
    },function(){
      /* no answer at all: the reader, at most once per audit */
      if(readerUsed)return {state:"unreadable"};
      readerUsed=true;
      return viaReader(url);
    });
  }
  return attempt(named||fallback,!!named).then(function(outcome){
    return outcome&&outcome.state?outcome:{state:"unreadable"};
  },function(){return {state:"unreadable"}});
}
/* RFC 9309 for the three AI search crawlers only — OAI-SearchBot,
   Claude-SearchBot, PerplexityBot. GPTBot and ClaudeBot are training
   crawlers, not search, so they are only reported via trainingBlocked.
   A named group replaces the * group entirely; groups for the same
   token merge; the longest matching rule wins and Allow wins ties;
   * matches any run of characters and a trailing $ anchors the end. */
function parseRobotsTxt(text,pagePath){
  var searchTokens=["OAI-SearchBot","Claude-SearchBot","PerplexityBot"];
  var trainingTokens=["GPTBot","ClaudeBot"];
  var groups=[],group=null,inRules=false,sitemaps=[];
  String(text||"").replace(/^\uFEFF/,"").slice(0,512*1024).split(/\r\n|\r|\n/).forEach(function(rawLine){
    var line=rawLine.replace(/#.*$/,"").trim();
    if(!line)return;
    var colon=line.indexOf(":");
    if(colon<0)return;
    var field=line.slice(0,colon).trim().toLowerCase();
    var value=line.slice(colon+1).trim();
    /* A Sitemap: line names the site's real sitemap, if it has one.
       It can sit anywhere in the file (even before any User-agent
       group), so it is collected before the group check below. */
    if(field==="sitemap"&&value){
      var sm=value.split(/\s+/)[0];
      if(sm&&sitemaps.indexOf(sm)===-1)sitemaps.push(sm);
      return;
    }
    if(field==="user-agent"){
      if(!group||inRules){group={agents:[],rules:[]};groups.push(group);inRules=false}
      /* agents kept as written, so the fix-first card can quote the
         exact User-agent line; matching lowercases at lookup time */
      if(value)group.agents.push(value);
      return;
    }
    if(!group)return;
    inRules=true;
    if((field==="allow"||field==="disallow")&&value&&(value.charAt(0)==="/"||value.charAt(0)==="*")){
      /* gi records which group this rule belongs to, so the tester
         can hand back the corrected group with only the deciding
         line flipped to Allow. */
      group.rules.push({allow:field==="allow",pattern:value,agents:group.agents.slice(),gi:groups.length-1});
    }
  });
  function agentMatches(agent,token){
    return agent.toLowerCase().split("/")[0].trim()===token.toLowerCase();
  }
  function rulesFor(token){
    var named=[],star=[],hasNamed=false;
    groups.forEach(function(g){
      if(g.agents.some(function(a){return agentMatches(a,token)})){hasNamed=true;named=named.concat(g.rules)}
      else if(g.agents.some(function(a){return a.trim()==="*"})){star=star.concat(g.rules)}
    });
    return hasNamed?named:star;
  }
  function patternMatches(pattern,path){
    var anchored=pattern.charAt(pattern.length-1)==="$";
    var body=anchored?pattern.slice(0,-1):pattern;
    var re=body.split("*").map(function(part){
      return part.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    }).join(".*");
    return new RegExp("^"+re+(anchored?"$":"")).test(path);
  }
  function decidingRule(token){
    var best=null;
    rulesFor(token).forEach(function(rule){
      if(!patternMatches(rule.pattern,pagePath||"/"))return;
      if(!best||rule.pattern.length>best.pattern.length
        ||(rule.pattern.length===best.pattern.length&&rule.allow&&!best.allow))best=rule;
    });
    return best;
  }
  function isAllowed(token){
    var best=decidingRule(token);
    return !best||best.allow;
  }
  var search={},deciding={};
  searchTokens.forEach(function(t){deciding[t]=decidingRule(t);search[t]=!deciding[t]||deciding[t].allow});
  /* Free-tool Edit 6 (robots.txt tester): the same deciding-rule
     answer for the four crawlers the tester checks against the
     homepage, plus the parsed groups (plain-word rule list and
     copy-paste corrected groups) and any Sitemap: lines the file
     itself states. Nothing new is fetched. */
  var testerTokens=["Googlebot","GPTBot","ClaudeBot","PerplexityBot"],tester={};
  testerTokens.forEach(function(t){var d=decidingRule(t);tester[t]={allowed:!d||d.allow,deciding:d||null}});
  return {search:search,trainingBlocked:trainingTokens.some(function(t){return !isAllowed(t)}),deciding:deciding,tester:tester,groups:groups,sitemaps:sitemaps};
}

var progressTimer=null;
function setProgress(pct,text){
  $("progressBar").style.width=pct+"%";
  if(text)$("progressText").textContent=text;
}
function startProgress(){
  $("progress").classList.add("show");
  setProgress(15,"Reading your page…");
  var steps=[[40,"Checking your title and description…"],[65,"Reading your headings and text…"],[85,"Scoring every area…"]];
  var i=0;
  progressTimer=setInterval(function(){
    if(i<steps.length){setProgress(steps[i][0],steps[i][1]);i++}
  },2200);
}
function stopProgress(){
  if(progressTimer)clearInterval(progressTimer);
  progressTimer=null;
  $("progress").classList.remove("show");
}
function showError(msg){
  var e=$("formError");e.textContent=msg;e.classList.add("show");
}
function hideError(){$("formError").classList.remove("show")}

$("auditForm").addEventListener("submit",function(e){
  e.preventDefault();
  hideError();
  var url=normalizeUrl($("siteUrl").value);
  if(!url){showError("That doesn't look like a website link. Try something like yourwebsite.com");$("siteUrl").focus();return}
  $("siteUrl").value=url.replace(/^https:\/\//,"");
  var btn=$("btnAudit");btn.disabled=true;btn.textContent="Auditing…";
  startProgress();
  var origin="";
  try{origin=new URL(url).origin}catch(e){}
  /* page and robots.txt at the same time, so the check adds no wait;
     the sitemap fetch chains after robots.txt, reusing its Sitemap: lines */
  Promise.all([readPage(url),fetchRobotsTxt(origin).then(function(r){
    return fetchSitemap(origin,r).then(function(s){return {robots:r,sitemap:s}});
  })]).then(function(res){
    stopProgress();btn.disabled=false;btn.textContent="Check my website — free";
    analyze(res[0].html,url,url.replace(/^https?:\/\//,""),true,false,res[1].robots,res[1].sitemap,res[0]);
    $("audit").scrollIntoView({behavior:"smooth",block:"start"});
  }).catch(function(){
    stopProgress();btn.disabled=false;btn.textContent="Check my website — free";
    showError("We couldn't read that page from its link. If your site is brand new, it usually isn't published yet, or it is still behind a password — Wix, Shopify and Squarespace all hide new sites that way until you publish them. Check it is published and public, then tap 'Check my website — free' again (your link is still in the box). If the site has been live a while, it may be down or blocking outside readers — try again in a few minutes. Or tap 'See the example' below to see what a working audit looks like.");
  });
});

/* ---------- sample audit (no link needed) ---------- */
var SAMPLE_URL="https://sunrisebakery.example/birthday-cakes";
var SAMPLE_HTML="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">"+
"<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"+
"<title>Sunrise Bakery | Fresh Bread, Cakes, Pastries and More in Town</title>"+
"<meta name=\"description\" content=\"Welcome to our website. We make many products. Contact us for more information about what we do.\">"+
"<meta property=\"og:site_name\" content=\"Sunrise Bakery\">"+
"<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Bakery\",\"name\":\"Sunrise Bakery\",\"address\":{\"@type\":\"PostalAddress\",\"addressLocality\":\"Austin\"}}<\/script>"+
"</head><body><h1>Birthday Cakes for Every Celebration</h1>"+
"<p>Welcome to Sunrise Bakery. We have been serving our community for many years with fresh products made every morning. Our team works hard to give you quality and friendly service every time you visit our shop.</p>"+
"<p>We offer a wide range of items for every occasion. From daily bread to special celebration cakes, there is something for everyone. Our bakers use traditional recipes and fresh ingredients sourced from local suppliers whenever possible.</p>"+
"<p>Visit us today to see what is fresh. We are open seven days a week, Monday to Sunday, 7am to 6pm, and our staff will be happy to help you choose. We also take orders for events, weddings and office gatherings. Call us to discuss your needs and we will do our best to help.</p>"+
"<img src=\"cake.jpg\"><img src=\"shop.jpg\">"+
"<a href=\"/menu\">Menu</a> <a href=\"/about\">About</a>"+
"</body></html>";
function runSample(scroll){
  analyze(SAMPLE_HTML,SAMPLE_URL,"Sunrise Bakery · sunrisebakery.example/birthday-cakes",false,true);
  if(scroll)$("audit").scrollIntoView({behavior:"smooth",block:"start"});
}
$("btnSample").addEventListener("click",function(){runSample(true)});

/* ---------- copy / download ---------- */
function copyText(text,noteEl){
  function done(){if(noteEl){noteEl.textContent="Copied ✓";setTimeout(function(){noteEl.textContent=""},2200)}}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback()})}
  else fallback();
  function fallback(){
    var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy")}catch(e){}
    ta.remove();done();
  }
}
document.addEventListener("click",function(e){
  var btn=e.target.closest?e.target.closest("[data-copy]"):null;
  if(!btn)return;
  var el=$(btn.getAttribute("data-copy"));
  if(el){copyText(el.textContent.trim(),null);btn.textContent="Copied";setTimeout(function(){btn.textContent="Copy"},2000)}
});
$("btnCopyTop3").addEventListener("click",function(){
  if(!lastTop3)return;
  var btn=$("btnCopyTop3");
  copyText(lastTop3,null);
  btn.textContent="Copied";
  setTimeout(function(){btn.textContent="Copy 7 fixes"},2000);
});
$("btnShareScore").addEventListener("click",function(){
  if(!lastShareUrl)return;
  var btn=$("btnShareScore");
  var shareText="I checked "+lastShareUrl.replace(/^https?:\/\//,"")+" with SEO Quick Check — it scored "+lastShareScore+"/100. Free audit, no signup, no email: https://muse.ai/s/seo-quick-check-kxv6xnxhxcxyxbx0ae/oOul-rjMex9Dc2Tq0WqKLzhXh2irZDUtUu9X-dPLSv4";
  function fallback(){
    copyText(shareText,null);
    btn.textContent="Copied — paste it anywhere";
    setTimeout(function(){btn.textContent="Share my score"},2000);
  }
  if(navigator.share){
    try{
      var sharePromise=navigator.share({title:"My SEO Quick Check score",text:shareText});
      if(sharePromise&&sharePromise.catch){
        sharePromise.catch(function(err){
          if(err&&err.name==="AbortError")return;
          fallback();
        });
      }
    }catch(err){
      if(err&&err.name==="AbortError")return;
      fallback();
    }
  }else{
    fallback();
  }
});
/* sticky bar only while the free fixes or hand-off are on screen —
   never over the plan, dashboard or anything below them */
/* ---- design polish: one-time-only reveals (never loop, never hide content) ---- */
function watchFixCards(){
  if(!("IntersectionObserver" in window)||reducedMotion)return;
  if(!window.__revealObs){
    window.__revealObs=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");window.__revealObs.unobserve(en.target);}});
    },{threshold:.01,rootMargin:"0px 0px 80px 0px"});
  }
  var cards=document.querySelectorAll("#fixList .fix-card, #lockedList .fix-card");
  Array.prototype.forEach.call(cards,function(card,i){
    if(card.classList.contains("in"))return;
    card.classList.add("reveal");
    card.style.animationDelay=(i*80)+"ms";
    window.__revealObs.observe(card);
  });
}
if("IntersectionObserver" in window&&!reducedMotion){
  var onceObs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      en.target.classList.add("step-on");
      onceObs.unobserve(en.target);
    });
  },{threshold:.4});
  Array.prototype.forEach.call(document.querySelectorAll(".what-next li"),function(li){onceObs.observe(li);});
  var drawObs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      if(en.target.id==="serpCard"){var d=$("serpDoodle");if(d)d.classList.add("drawn");}
      if(en.target.id==="orderCard"){var b=$("btnUnlock");if(b)b.classList.add("underlined");}
      drawObs.unobserve(en.target);
    });
  },{threshold:.3});
  var serpCard=$("serpCard");if(serpCard)drawObs.observe(serpCard);
  var orderCard=$("orderCard");if(orderCard)drawObs.observe(orderCard);
}
if("IntersectionObserver" in window){
  var stickySeen={};
  var stickyObs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){stickySeen[en.target.id]=en.isIntersecting});
    var any=Object.keys(stickySeen).some(function(k){return stickySeen[k]});
    $("stickyBar").classList.toggle("show",any&&$("results").classList.contains("show"));
  },{threshold:0.02});
  stickyObs.observe($("freeFixes"));
  stickyObs.observe($("reportActions"));
}
$("btnCopyReport").addEventListener("click",function(){if(lastReport)copyText(lastReport,$("copyNote"))});
$("btnDownload").addEventListener("click",function(){
  if(!lastReport)return;
  var blob=new Blob([lastReport],{type:"text/plain"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="seo-quick-check-audit.txt";
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
});

/* ---------- reviews: build plain text to copy to WhatsApp ---------- */
var reviewText="";
var starWords=["","Not for me","A bit helpful","Helpful","Really helpful","Brilliant"];
function paintStars(){
  var picked=document.querySelector('input[name="reviewRating"]:checked');
  var n=picked?parseInt(picked.value,10):0;
  var labels=document.querySelectorAll("#reviewStars label");
  for(var i=0;i<labels.length;i++)labels[i].classList.toggle("on",i<n);
  $("starsWord").textContent=n?starWords[n]+" — "+n+" out of 5":"";
  return n;
}
$("reviewStars").addEventListener("change",paintStars);
$("reviewForm").addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("reviewName").value.trim();
  var site=$("reviewSite").value.trim();
  var words=$("reviewWords").value.trim();
  var rating=paintStars();
  var missing=[];
  if(!name)missing.push("your name");
  if(!site)missing.push("your website link");
  if(!rating)missing.push("a star rating");
  if(!words)missing.push("what the check did for you");
  var err=$("reviewError");
  if(missing.length){
    err.textContent="Nearly there — please add "+missing.join(", ").replace(/, ([^,]*)$/," and $1")+".";
    err.classList.add("show");
    $("reviewOut").classList.remove("show");
    return;
  }
  err.classList.remove("show");
  var stars="";
  for(var i=1;i<=5;i++)stars+=i<=rating?"★":"☆";
  reviewText="SEO Quick Check review\n"+
    "Name: "+name+"\n"+
    "Website: "+site+"\n"+
    "Rating: "+stars+" ("+rating+" out of 5)\n"+
    "What the check did for me: "+words;
  $("reviewText").textContent=reviewText;
  $("reviewOut").classList.add("show");
  $("reviewOut").scrollIntoView({behavior:"smooth",block:"nearest"});
});
$("btnCopyReview").addEventListener("click",function(){
  if(reviewText)copyText(reviewText,$("reviewCopyNote"));
});

/* ---------- check another website (reset to hero) ---------- */
function resetToHero(){
  $("results").classList.remove("show");
  $("stickyBar").classList.remove("show");
  window.scrollTo({top:0,behavior:"smooth"});
  $("siteUrl").value="";
  $("siteUrl").focus();
}
document.addEventListener("click",function(e){
  var r=e.target.closest?e.target.closest('[data-action="reset"]'):null;
  if(r)resetToHero();
});
/* re-check after fixing: re-run the same live link, or go back to the
   one box so the customer can paste their link again */
document.addEventListener("click",function(e){
  var r=e.target.closest?e.target.closest('[data-action="recheck"]'):null;
  if(!r)return;
  window.scrollTo({top:0,behavior:"smooth"});
  if(lastLiveUrl){
    $("siteUrl").value=lastLiveUrl.replace(/^https?:\/\//,"");
    $("btnAudit").click();
  }else{
    $("siteUrl").value="";
    $("siteUrl").focus();
  }
});

/* show the sample audit straight away so the result is visible */
runSample(false);
})();
</script>
</body>
</html>
```

## 3. Audit ledger

This ledger covers **Hours 1–55** of the sprint (Tue 2026-12-15 19:39 → Fri 2026-12-18 19:39 Africa/Casablanca, goal `first-1-from-seo-saas`), **107 timestamped automated audits** in `~/workspace/ts-spaces/seo-quick-check/audits/`, the five formal inspections below, the live-browser checks, and the other formal verifications (merge, free-tool edits). Hour 56 was in flight when this export was compiled and is not in the ledger.

Full records live at: hour logs in `~/workspace/goals/first-1-from-seo-saas/hidden_files/hour-*.md`; the shared board at `hidden_files/team-board.md`; automated audit reports at `~/workspace/ts-spaces/seo-quick-check/audits/<timestamp>/report.json`; inspection records at `~/workspace/space-inspections/<inspection-id>/inspection.json`.

### Sprint hours

Hours 1–7 predate the four-role team model (Coordinator → Researcher → Builder → Checker), which began at Hour 8. No Checker sign-off is recorded in the Hour 1–7 logs.

| Hour | When | Change | Checker verdict |
|---|---|---|---|
| 1 | 2026-12-15 | Competitor research: SEOptimer. Change suggested (see `hour-01-seoptimer.md`). | — (no Checker in the log) |
| 2 | 2026-12-15 | Competitor research: Seobility. Change suggested (see `hour-02-seobility.md`). | — (no Checker in the log) |
| 3 | 2026-12-15 | Competitor research: Sitechecker, SEOmator, Ubersuggest, Semrush, Ahrefs + Reddit pains + audit anatomy; sales: how to get the first $1 from the free audit. | — (no Checker in the log) |
| 4 | 2026-12-15 | Free-first journey set: 2 free issues, locked full report, personal dashboard; SEOmator research. The 3 approved inspired changes (points won back per fix, prominent download panel with re-check prompt, "$49 once" wording) decided 2026-12-15 23:33. | — (no Checker in the log) |
| 5 | 2026-12-15 | Competitor research: Ubersuggest / Neil Patel. Change applied. Price-anchor line noted for a later sales hour, not built now. | — (no Checker in the log) |
| 6 | 2026-12-16 | Competitor research: Semrush. Change suggested (see `hour-06-semrush.md`). | — (no Checker in the log) |
| 7 | 2026-12-16 | Competitor research: Ahrefs. Change suggested (see `hour-07-ahrefs.md`). | — (no Checker in the log) |
| 8 | 2026-12-16 | Reddit/social pains: zero traffic — first "what to do" strip under the score. | PASS (inspection `d6475dca`, audit 2026-12-16T02:46:44Z) |
| 9 | 2026-12-16 | Reddit/social pains: "Do I need backlinks?" — second strip. | PASS (inspection `8aa1bd84`, audit 2026-12-16T03:46:36Z) |
| 10 | 2026-12-16 | Reddit/social pains: "I don't know where to start" — third strip. | PASS (inspection `e8b20acc`) |
| 11 | 2026-12-16 | Reddit/social pains: "My traffic dropped" — fourth strip. | PASS (inspection `7d647649`) |
| 12 | 2026-12-16 | Reddit/social pains: "My pages aren't showing up on Google" — fifth strip. | PASS (inspection `f5205ea1`, audit 2026-12-16T06:46:15Z) |
| 13 | 2026-12-16 | What makes a good audit: "What this score can — and can't — tell you" — sixth strip. | PASS (inspection `46e6bbb4`, audit 2026-12-16T07:46:08Z) |
| 14 | 2026-12-16 | "Not measured" labelling: new check row for what a one-link audit can honestly measure. | PASS (inspection `32953fd6`, audit 2026-12-16T08:49:54Z) |
| 15 | 2026-12-16 09:41–10:10 | AI visibility checks. | PASS (inspection `76c3e696`) |
| 16 | 2026-12-16 10:41–11:00 | A real AI-visibility check row. | PASS (inspection `995215b4`) |
| 17 | 2026-12-16 11:41–12:02 | The AI-visibility row now really checks robots.txt. | PASS (inspection `f76ffdfc`) |
| 18 | 2026-12-16 12:41–12:50 | Copy-ready outreach pack (see section 5). No artifact change. | PASS (quote-by-quote comparison) |
| 19 | 2026-12-16 13:41–13:51 | Reply-handling pack: what to send when an owner answers. No artifact change. | PASS (quote-by-quote comparison) |
| 20 | 2026-12-16 14:42–14:52 | Local businesses with weak Google listings as a findable list. | PASS (quote-by-quote comparison) |
| 21 | 2026-12-16 15:41–16:14 | Harden the live robots.txt fetch: HTML guard on the direct branch. | PARTIAL PASS — code-verified; the "AI assistants can read this page" row never rendered on real sites, so live verification stayed open |
| 22 | 2026-12-16 16:41–17:20 | JSON-LD structured-data check: extend Area 4's "Schema markup" row. | PARTIAL PASS — code done; live paste test outstanding, blocked pending re-share |
| 23 | 2026-12-16 | Score-cap verdict: should a blocked page's score be capped? (Spec only — artifact locked for Build 2.) | PASS (spec only) |
| 24 | 2026-12-16 | First keywords for a brand-new site. (Spec only — artifact locked.) | PASS (spec only) |
| 25 | 2026-12-16 | What competitors do after the free audit: the follow-up funnel. (Spec only.) | PASS (spec only) |
| 26 | 2026-12-16 | Paywall placement + "Your next check" date line (live build); shipped logic passed 22/22 node execution; inspection `3348034f`. | WITHHELD — FAIL on evidence only, not a code defect (dashboard never observed rendered at the time) |
| 27 | 2026-12-16 | Hour 26's paywall pointer line applied. | PASS |
| 28 | 2026-12-16 | Hour 27's eighth strip applied. | PASS (inspection `95771316`) |
| 29 | 2026-12-16 23:54 | Live build: line under the worked-out strip. Researcher's sequencing line queued for Hour 30. | PASS (inspection `d11a7938`, audit 2026-12-16T23:48:59Z) |
| 30 | 2026-12-17 00:52 | Spec only (merge owns the artifact): sequencing-line spec + failed-read error spec. | PASS — both specs |
| 31 | 2026-12-17 ~02:00 | Spec only — superseded: the change was already built live by the free-tool team (Edit 1, v60) before the Checker ran. | FAIL — spec stale/superseded, not a tool defect |
| 32 | 2026-12-17 ~03:10 | Spec only: sitemap check row ("Can Google find your pages?"), queued for a later hour. | PASS (spec only) |
| 33 | 2026-12-17 ~03:56 | Spec only: "doesn't check" honesty line, queued. (Free-tool Edit 6 Checker FAIL recorded this hour.) | PASS (spec only) |
| 34 | 2026-12-17 ~05:00 | Live build v67: oldest approved queued change applied. First live-build hour since the free-tool work completed. | PASS (live v67) |
| 35 | 2026-12-17 ~06:00 | Live build v68: Hour 33 "doesn't check" line. | PASS (live v68) |
| 36 | 2026-12-17 ~07:00 | Live build v69: Hour 34 reply-ask line. Research: honest counts. | PASS (live v69) |
| 37 | 2026-12-17 ~08:05 | Live build v70: Hour 35 X-Robots-Tag header extension. | PASS (live v70) |
| 38 | 2026-12-17 ~08:52 | Live build v71: Hour 36 honest counts. | PASS (live v71) |
| 39 | 2026-12-17 ~10:00 | Live build: Hour 37 $49-file "YOUR SCORE OVER TIME" section. | FAIL — on evidence only, not a code defect. Sign-off withheld pending a live click/download check of the $49 file |
| 40 | 2026-12-17 ~11:05 | Live build: Hour 38 third honesty line. | PASS (probable confidence; live audit of a real site still undetermined) |
| 41 | 2026-12-17 ~12:10 | Live build: Hour 39 conditional thin-page honesty line. | PASS after FAIL → fix → re-PASS (probable confidence) |
| 42 | 2026-12-17 ~12:58 | Live build: Hour 40 "Share my score" button. | PASS (inspection `8b762019`) |
| 43 | 2026-12-17 ~14:34 | Roadmap build (Ayoub's direct order, 12:40 + 12:41 add-on). 114 cards, counts 70/11/31/2. | PASS ×2 after FAIL → fix → re-PASS (Checkers 1 and 2) |
| 44 | 2026-12-17 ~15:00 | Spec only: no artifact edit — Ayoub had not answered the $49-bullets question. | PASS (spec verification) |
| 45 | 2026-12-17 ~16:05 | Spec only: dated-return rework of `nextCheckLineFor(url)`. | PASS |
| 46 | 2026-12-17 16:41–17:02 | Checker PASS (note `hour-46-checker-note.md`). Guessed-topic honesty line queued. | PASS |
| 47 | 2026-12-17 17:41–18:11 | Live build: Hour 42's confirmation line. Ayoub approved the $49-bullets rewrite (17:34); it landed as live v82. | PASS ×2 (Checkers 1 and 2) |
| 48 | 2026-12-17 18:41–19:03 | Live build: Hour 43's "Do this first" line. Hours 45–48 block complete. | PASS ×2 |
| 49 | 2026-12-17 19:41–20:17 | Live build: Hour 44's "START HERE" file line. | PASS ×2 |
| 50 | 2026-12-17 20:41–21:03 | Live build: Hour 45's dated-line rework. | PASS ×2 |
| 51 | 2026-12-17 21:41–22:04 | Live build: Hour 46's guessed-topic line. | PASS ×2 |
| 52 | 2026-12-17 22:41–23:10 | Researcher topic: the re-check button — what it actually does; its one concrete change (no-change honesty line) queued, not applied. Builder applied Hour 47's failed-read error reword (build `c4caab01`); build landed in preview. | FAIL ×2 — on missing interaction evidence only (the inspection harness captures load-only renders and performs no browser interaction). Hour blocked, not done; runtime sign-off pending |
| 53 | 2026-12-17 23:41–2026-12-18 00:22 | Live build: Hour 48's "Yours to keep" line. | PASS ×2 (inspections `16308e25`, `138bb26f`) |
| 54 | 2026-12-18 00:41–00:58 | Live build `c3b06b46`: Hour 49's hero teaser fix ("2 free fixes" → "all 7 fixes"). Public link not re-shared — still v89. | PASS ×2 (inspections `d5fc3ea5`, `35f94811`) |
| 55 | 2026-12-18 01:41–~02:00 | Live build `f4d8e185`: Hour 51's low-score line (shown only when score < 40). Public link not re-shared — still v89. | PASS ×2 (inspections `9d63126e`, `6dc02d09`) |

### Formal inspections (from `~/workspace/space-inspections/`)

| Inspection | When | What | Result |
|---|---|---|---|
| `09a9b77f` (Checker 1) | 2026-12-17, audit 19:13:56Z | Top Competitor Structure restructure, v87 preview (14 items: overflow, scroll height, formula strip, sample, one-link, $49 card, Legend link, Learn fold, 3 dashboard tabs, summary line, tier tags, footer) | 12 of 14 verify in full. Gaps: exact document scroll heights (desktop and 390px) and a direct desktop overflow number were never recorded, so the page-shortening claim is unmeasured; the robots.txt tester sits inside the AI check tab rather than stacked outside the tabs |
| `3b5d534f` (Checker 2) | 2026-12-17, audit 19:13:56Z | Same restructure, v87 preview (13 items, independent check) | 11 of 13 verified as written. Item 9 partly verified (all three dashboard tabs render when tapped, but the Google preview card, drafter and robots tester were not observed rendered — they sit inside collapsed folds / inside the AI tab). Items 1–2 incomplete: scroll height and desktop overflow not recorded, so the ~29% scroll reduction could not be verified |
| `d77c24f0` | 2026-12-17 ~21:50 | Confidence page v1 (build `e1f528f5`): hero, one-link input, sample 60/100 Grade C on mobile 390px | Mobile hero, input and sample render correctly, 0px overflow, no console errors. **Numbers gap found:** the page headlines 26 checks and 7 fixes but enumerates only 16 checks (4 per tab) and shows only 2 fix cards; the claimed open score breakdown is not displayed |
| `d6a5c0c8` | 2026-12-17 ~22:14 | Confidence page v2 (build `489910c8`): verify the numbers fix | Fix verified as far as the fresh evidence allows: exactly 26 checks defined across the four tabs (12+4+5+5, numbered 1–26), all 7 fixes shown, breakdown 53+14+18+15=100 visible, sample intact, 0px mobile overflow. Gap: tabs 2–4 were not clicked in the fresh capture, so checks 13–26 are source-verified, not render-verified |
| `893e0b47` | 2026-12-17 ~22:15 | Confidence page v2: source check of tabs 2–4 (checks 13–26) | Source check passes: tabs 2–4 contain exactly checks 13–16, 17–21 and 22–26 with the correct names and point splits (14/18/15), totalling 26 checks and 100 points. Live click-through is NOT in the evidence — the capture only rendered tab 1 |
| `03c703d8` | 2026-12-18 ~02:04 | v95 Learn SEO edit (lesson cards 22–27) | 27 cards 1–27 in order, header counts 4+6+4+5+2+6=27, "New — December 2026" grouping, Further reading above each "Try it on your site" closing, sample intact (60/100 Grade C, 26 checks, 53+14+18+15=100), 0px mobile overflow, no console errors. One inconsistency: a static fallback line in the source reads "27 checks" while the rendered audit correctly says 26 checks. Rendered-text capture truncates mid-lesson 16, so cards 17–27 were verified in source, not rendered text. Quality-probes telemetry lists `blocking_defect_count: 20` without itemising the defects — unverifiable, not treated as a defect |

### Live-browser checks

| When | What | Result |
|---|---|---|
| 2026-12-17 ~00:39 | Live audit quota probe (merge Checker 3b, live v59) | One live nytimes.com audit: both Microlink calls 200, no 429; score 87, Grade A. Quota available again at 00:39. (Recorded on the team board.) |
| 2026-12-17 17:48 | Live-browser check of the public link after the 17:38 v82 re-share claim | Could not load the public link at all. The claim was corrected to Ayoub at 17:49; two choices offered (open it on his phone / re-share v82 now), no pick yet at the time. Do not claim any version for the public link from this check. (Recorded on the team board.) |
| 2026-12-17 18:26–18:27 | Ayoub opened the public link on his phone and checked it with photos | Public link serves v82: Legend in the top bar, Imran review header "describes live v82 · public link v82", board renders with roadmap lanes 70/11/31/2 and 114 tiles, sample Sunrise Bakery 60/100 Grade C, one link input only. Link proven live. (Recorded in `~/MEMORY.md`.) |
| 2026-12-17 21:27 | Live-browser check of the public link after the v89 re-share | Loaded v89's restructured layout (nav: Audit, How it works, Research, Questions, Reviews, Legend), Google preview, drafter and robots tester all rendered. Ayoub himself had not yet opened it to confirm. (Recorded on the team board, Hour 51 coordinator check.) |
| 2026-12-17 21:27–21:28 | Live-browser measurement of the restructured page height (attempted on two browsers) | Failed on both browsers — no viewport control, no console. The "29% shorter" claim stays unmeasured and must not be quoted. Browser task `b6e0f24d` closed 21:28 (failed, no other browser to try). (Recorded in `~/MEMORY.md`.) |

### Other formal verifications

- **Merge final verification (Checker F), 2026-12-17 ~00:48, live v59** (record: `hidden_files/merge-final-check/`; summary on the team board): **FAIL on one point only** — Learn card 2 ("How your score works") has no Further reading / Sources line. Everything else PASS, and nothing left undetermined: the dashboard was seen rendered for the first time (clicked `#btnUnlock` on the sample; Build 1 history line, Build 2 five questions + answer log, Build 3 five sample phrases); live Guardian audit 87/A then 80/B with badge/card exact; Netflix 84/B clean; zero 429s over 6 Microlink calls; sample intact; one-link intact; 390px 0px overflow; no console errors. The card-2 line was pre-existing (v54 identical; the approved source file has none) and was left to Ayoub's call.
- **Free-tool rebuild, 2026-12-17 ~01:49–03:59** (records: `hidden_files/free-tool-edit-N-checker/`): Edit 1 (dashboard freed, v60) Checker PASS; Edit 2 (all 7 fixes + full plan free, v61) Checker PASS; Edit 3 (preview unblurred, $49 card to end of page, v62) Checker PASS; Edit 4 (title/description drafter, v63) Checker PASS; Edit 5 (severity tiers, v64) Checker PASS; Edit 6 (robots.txt tester, v65) Checker **FAIL** on three tester defects (2026-12-17 ~03:29) → fixed as 6b → Checker 6b **PASS** on live v66 (03:59). Live audit UNDETERMINED in every edit check (sandbox network blocks external requests).
- **Hour 21 and Hour 26** remain as recorded in the hours table above: Hour 21 partial PASS (live verification blocked), Hour 26 sign-off withheld on evidence only.

### Automated audits (harness) — all 107

Every directory under `~/workspace/ts-spaces/seo-quick-check/audits/` holds a `report.json` plus screenshots. Summary of all 107, oldest first:

- **ok:** true in all 107. **nav_status:** 200 in all 107. **Console errors:** 0 in all 107. **Images verdict:** pass in all 107.
- **Mobile overflow:** pass (0px) in 104 of 107. The 3 failures: 2026-12-15T19:05:27Z (27px), 2026-12-15T23:35:16Z (36px), 2026-12-16T02:29:09Z (24px) — all early builds, all fixed in the following audit.
- **External fetch failures:** 2 in 92 audits, 4 in 15 audits. In every case the failures are the Google Fonts stylesheets (`fonts.googleapis.com`) blocked by the sandbox egress lockdown (`policy_denied`, `ERR_SOCKS_CONNECTION_FAILED`) — not page JavaScript errors. In a normal browser the fonts load.
- Full directory names are the timestamps below plus a run suffix; the reports live at `~/workspace/ts-spaces/seo-quick-check/audits/<directory>/report.json`.

| Audit (UTC) | ok | nav | Mobile overflow | Console errors | Images | Ext. fetch failures |
|---|---|---|---|---|---|---|
| 2026-12-15T18-47-22Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T18-47-45Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T18-50-51Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T19-05-27Z | True | 200 | 27 (fail) | 0 | pass | 2 |
| 2026-12-15T19-05-50Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T19-06-19Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T19-06-45Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T19-07-09Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T19-16-34Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T19-27-42Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T19-45-54Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T20-43-53Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T21-45-35Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T21-48-48Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T21-50-42Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T21-51-11Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T21-51-34Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T21-51-52Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T22-03-46Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T22-04-24Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T22-13-52Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T22-46-49Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T23-35-16Z | True | 200 | 36 (fail) | 0 | pass | 2 |
| 2026-12-15T23-35-41Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-15T23-44-12Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T00-49-41Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T01-44-04Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T02-25-06Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T02-29-09Z | True | 200 | 24 (fail) | 0 | pass | 2 |
| 2026-12-16T02-29-48Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T02-45-34Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T02-46-44Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T03-46-36Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T04-44-09Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T05-44-57Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T06-46-15Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T07-46-08Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T08-49-54Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T09-45-17Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T10-53-38Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T11-53-40Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T11-58-06Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T13-02-29Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T15-54-25Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T16-54-19Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T16-59-02Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T16-59-27Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T17-11-58Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T17-19-02Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T17-26-25Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T17-27-01Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T17-30-08Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T17-31-17Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T17-38-08Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T17-41-30Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T17-41-57Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T18-00-24Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T19-28-30Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T19-41-05Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T19-48-08Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T19-55-50Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T20-02-28Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T20-10-04Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T20-52-09Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T21-47-43Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T22-45-50Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-16T23-48-59Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T00-02-20Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T00-14-35Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T00-18-23Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T00-23-44Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T00-36-28Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T01-49-05Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T02-00-20Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T02-21-21Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T02-37-33Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T02-50-15Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T03-16-40Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T03-52-19Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T04-50-25Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T05-44-06Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T06-44-51Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T07-48-40Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T08-43-57Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T09-45-04Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T10-46-54Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T11-45-13Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T11-53-37Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T12-46-40Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T13-59-06Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T14-21-48Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T15-54-31Z | True | 200 | 0 (pass) | 0 | pass | 2 |
| 2026-12-17T16-14-59Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T17-35-05Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T17-37-22Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T17-37-53Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T17-51-45Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T18-50-53Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T19-13-56Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T19-59-34Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T20-49-47Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T21-51-53Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-17T22-53-04Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-18T00-11-44Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-18T00-51-51Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-18T01-48-52Z | True | 200 | 0 (pass) | 0 | pass | 4 |
| 2026-12-18T02-03-13Z | True | 200 | 0 (pass) | 0 | pass | 4 |
### Latest automated audit — full detail

Audit directory: `~/workspace/ts-spaces/seo-quick-check/audits/2026-12-18T02-03-13Z-477556909/` (audit session `74bdb19f-ff7c-4368-b4e8-0705299bf73d`).

| Field | Value |
|---|---|
| When (UTC) | 2026-12-18 02:03:13Z |
| URL audited | `https://artifact-capture.invalid/spaces/v2/hatch-audit-a536f34d-80d0-4ac1-8d01-87d9c86320d2/` (the preview capture URL, not the public link) |
| ok | true |
| nav_status | 200 |
| Duration | 14,454 ms (desktop 9,514 ms; mobile 4,189 ms; cold launch 3,888 ms) |
| Browser launches | 1 |
| Audit path | shared-concurrent (concurrent run, no retries, no nav/settle retries) |
| Viewports | Desktop 1440×900; mobile 390×844 |
| Mobile layout | viewport 390, scroll width 390, overflow **0px**, widest selector null, verdict **pass** |
| Tablet / landscape overflow | 0px / 0px |
| Horizontal scrollers | none (desktop and mobile) |
| Clipped elements | none (desktop and mobile) |
| Unreachable controls | none (desktop and mobile) |
| Console errors | [] (none) |
| Console warnings | [] (none) |
| Text issues | [] (none) |
| Images | total 0, broken [], duplicate [], unstable [], failed requests [], external blocked 0 — verdict **pass** |
| Interactive nodes | 11 |
| ARIA snapshot | Nav: Audit, How it works, Research, Questions, Reviews, Legend; H1 "Paste your link. Find out why Google isn't showing you."; one textbox "Your website link"; button "Check my website — free"; sample audit "Sunrise Bakery · 60 out of 100, Grade C", "4 to fix, 10 to improve, 12 already good", "53 + 14 + 18 + 15 = 100"; "Your 2 free fixes" worth about +14 points (60 → about 74); all 7 fixes present; "Download free report (.txt)" and "Copy free report" buttons. |
| External fetch failures | **4** — both Google Fonts stylesheets, `net::ERR_SOCKS_CONNECTION_FAILED`; transport ledger marks `fonts.googleapis.com` as `policy_denied` (sandbox egress lockdown). Not page errors; fallback fonts render. |
| External requests | 2 (the two Google Fonts stylesheets, both failed as above). External requests dropped: 0. Data-bearing dropped: 0. |
| Blocked affordances / blocked requests | [] / [] |
| Broken assets | [] |
| Egress lockdown | true |
| Readiness | Desktop settled (100 ms, network idle, not retried); mobile settled (105 ms, network idle, not retried) |
| Color scheme | declared light; no dark frame |
| Quality probes | measured: true; desktop and mobile complete: true; timed out: false; surfaced: false; probes 488 ms. Contrast light 6 / dark 6. Mobile small text 0; mobile small targets 8; unnamed controls 0; unlabeled inputs 0; hidden focus outlines 0; broken local images 0; narrow column false; width utilisation 78%; wide inputs 6; raw emoji/tofu 0; clickable non-semantic 0; UI alignment leads 0; **blocking_defect_count 20 — listed without itemising the defects, so it cannot be attributed to anything on the page and is not treated as a verified defect** |
| Document text | 119,832 chars captured (truncated), 5,122 visible words. Rendered text shows: Sunrise Bakery 60/100 Grade C, "4 to fix · 10 to improve · 12 already good" (= 26 checks), "How your score is worked out: 53 + 14 + 18 + 15 = 100", "This score is our own measure of your page — 26 checks". Navigation: Audit, How it works, Research, Questions, Reviews, Legend (linking to the Imran roadmap page). |
| Screenshots | `screenshot.png` (desktop), `screenshot-full.png` (desktop full page), `screenshot-mobile.png` (390px), `observe-001.png` … `observe-007.png`, `act-001.png` |
| Transport | `artifact-capture.invalid:443` (2 connects, 4,008 bytes up, 4,663 down); `fonts.googleapis.com:443` (4 connects, 0 bytes up/down, policy_denied). Transport overflow 0; UDP attempts 0; unexplained hosts [] |

## 4. Pricing and the $49 report

### No Gumroad listing exists

There is **no Gumroad listing** for SEO Quick Check. None was ever created — no listing text, no Gumroad price, no Gumroad product page. Do not present this tool as listed on Gumroad. The only money path on the page is the $49 Fix-It Report below, and it currently takes no payment.

Payments were **parked by Ayoub's decision on 2026-12-17 03:16**: he will not link payments or a bank account now — keep improving the tool instead. Do not re-ask about linking a bank until he brings it up again. Stripe is not connected.

### The $49 Fix-It Report — exact text from the page (v96)

The card sits at the end of the page, after the audit, as one quiet option. Verbatim from the source:

- Heading: "Get the full report — $49"
- Sub: "Fix-It Report (test price)"
- "For one website — your top fixes, written so you can do them this week."
- "$49 once. No subscription, no trial, no card stored, no auto-renewal — your free audit stays yours whether you buy or not."
- "Yours to keep — the file downloads to your device and never expires. Re-read it any time."
- You get:
  - "Your score over time — every check you've run, dated, in one file. It's the proof the fixes worked."
  - "All 7 fixes with the copy-paste steps, in the same file"
  - "Every check, pass or fail, plus the suggested title, description and heading"
  - "Your 7-day plan, one small task a day, in the same file"
- "No signup. No email. No password. No payment now — this demo just unlocks your report."
- Button: "Get the full report — $49"
- Fine print: "Test price. Demo only — no payment is taken." After tapping: "Your report is downloading — it's a .txt file called seo-quick-check-audit.txt. If nothing appears, tap the button again."

### What the button actually does (from the code, not from an observed download)

The $49 button (`#btnUnlock`) is a demo unlock: it calls `downloadFullReport()`, which downloads a plain-text file called `seo-quick-check-audit.txt`. No payment is taken, no card is asked for, nothing is hidden. The file's contents, as built by the code:

- Header: "SEO QUICK CHECK AUDIT", page URL, topic detected, score out of 100 and grade, what the score means, timeline ("Google re-reads your page over the next few weeks; the benefit typically shows in 3–6 months — check back monthly"), and the honesty note that the audit can only see the one page (no rankings, backlinks, or indexing status).
- "YOUR SCORE OVER TIME:" — every check run on that site, dated, with the score (only when history exists on that device; history is stored in the visitor's own browser).
- "START HERE: Do fix 1 first — it wins back the most points."
- All 7 fixes in impact order, each with: headline and impact (High/Medium), points won back, the check, why it matters, steps in order, the copy-paste text (with character count), where to click, how long (minutes), and how to check it worked.
- "FULL CHECKS:" — every check with PASS / IMPROVE / FIX / NOT CHECKED, its detail, and its fix.
- Suggested title, suggested description, suggested heading.
- "7-DAY PLAN:" — one task a day.
- Closing: re-check after fixing; a note pointing to Google Search Console (`site:yourwebsite.com`) and PageSpeed Insights for indexing and speed.

**Honest limit:** the downloaded $49 file has **never been seen downloaded by a real tap**. Its contents above are described from the code that builds it. The score-over-time section in particular has never been observed in a downloaded file — only in the code. Only Ayoub tapping the $49 demo unlock on his phone (or a live-browser run) can prove it.

### Done-for-you fixes — approved, not on the page

- Ayoub approved a done-for-you offer on **2026-12-17 23:20** and picked **$299** at 23:22 (previously discussed as a $149–$299 band).
- **Turnaround and guarantee are still unanswered** — no delivery time and no guarantee have been set.
- The offer is **not on the page**: "done-for-you" and "299" appear 0 times in the v95 source. Its line is queued to be added.
- Support contact and refund rule for the $49 card are also still unanswered.

### Price history (from the decision record)

- 2026-12-15 21:51: free-first model set — 2 fixes free, 5 locked behind the $49 Fix-It Report (one-time, not a subscription).
- 2026-12-17 01:49: Ayoub picks "Keep the $49 as one quiet option" at the end of the page.
- 2026-12-17 ~02:00–02:25 (free-tool rebuild): all 7 fixes and the full 7-day plan made free; the $49 card moved to the end of the page. The $49 report is now the only paid step.
- The $49 price itself has never changed. It is labelled a test price on the page.

## 5. Launch plan

### The 24-hour plan to the first $1

# 24-Hour Plan to the First $1 — SEO SaaS

**Sprint:** Tue 2026-12-15 19:39 to Fri 2026-12-18 19:39, Africa/Casablanca — extended by Ayoub on Tue 2026-12-15 21:44 from the original 24 hours (to Wed 2026-12-16 19:39) to today till Friday.
**Goal:** Build SEO Quick Check into the best simple SEO SaaS tool, and make the first $1 from it.
**Tool now:** SEO Quick Check — one website link in, score out of 100, top 3 fixes first. No keywords, no description, no location. Public link: https://muse.ai/s/seo-quick-check-kxv6xnxhxcxyxbx0ae/oOul-rjMex9Dc2Tq0WqKLzhXh2irZDUtUu9X-dPLSv4
**Rule:** Inspiration only, never copy a competitor's service, numbers, testimonials or text. Always a screenshot with a website preview.

## The first $1 — how it happens

1. Free audit is the hook — anyone can paste a link and get a score in seconds.
2. The audit shows the problem clearly, in plain English, with the top 3 fixes first.
3. The paid step is the fix, not the check: a Fix-It Report, then done-for-you fixes.
4. First sale target: one paid report. Price to test first: $49, as in Ayoub's private owner playbook. If no sale after 20 free checks and 5 replies, change the audience, not the tool.

## Hourly research — 24 cycles

Each hour, research one thing, write down the one concrete change it suggests, and apply the best change to the tool. Log every hour in the goal's hidden_files, so nothing is lost.

- **Hours 1–4 — Competitors, how they work:** SEOptimer, Seobility, Sitechecker, SEOmator. One URL in, graded report out, prioritised fixes. What do they show first? What do they hide behind signup?
- **Hours 5–8 — Competitors, how they sell:** Ubersuggest / Neil Patel, Semrush, Ahrefs. Free vs paid, lead-gen widgets, PDF reports, email capture. What makes a visitor pay?
- **Hours 9–12 — What people actually search:** Reddit r/SEO, r/smallbusiness, r/marketing, social media. Pains: traffic drops, pages not indexing, backlinks, not knowing where to start. Timelines: fixes live in 1–3 weeks, traffic in 3–6 months.
- **Hours 13–16 — What makes a good audit:** Title, meta, headings, speed, mobile, HTTPS, sitemap, indexing, AI visibility (ChatGPT / Gemini / Perplexity). What can a one-link tool honestly check, and what must it not pretend to check?
- **Hours 17–20 — Sales:** Where small businesses are — Reddit, Facebook groups, local businesses with weak Google listings, WhatsApp. Copy-ready posts and outreach, in plain English.
- **Hours 21–24 — Build, test, launch:** Apply the best changes, test on phone, screenshot, share the clean link, and push for the first 20 free checks.

## What I will send you

- I will **not** message you every hour overnight — that would be spam.
- I will send a short update after each 4-hour block, with what changed and a screenshot when the tool changes.
- **Tomorrow, Wed 2026-12-16 at 19:39**, I will send the full 24-hour report: what I found, what changed in the tool, and the exact next step to get the first $1.
- The hourly research stops at 19:39 tomorrow. It does not keep running after that unless you say so.

## Extended: Tue to Friday, 2026-12-18 19:39

Ayoub extended the sprint on Tue 2026-12-15 21:44: search from today till Friday. The same hourly rotation repeats deeper on Wed, Thu and Fri — competitors, sales, Reddit/social pains, audit quality, sales outreach, then build/test/launch — with no topic repeated. Short updates after each 4-hour block, and the full Tue-to-Friday report on **Fri 2026-12-18 at 19:39**, then the hourly research stops unless Ayoub says keep going.

## What I need from you

Nothing during the 24 hours, except one thing when you are free: try the tool with a real website link and tell me your score, and if anything felt hard. That is the test that matters most.

### The 20 free checks outreach pack

# Hour 18 — Outreach Pack: Copy-Ready Messages Ayoub Can Send Today

**Hour:** 18, 2026-12-16 — first hour of the Hours 17–20 sales block.
**The change this hour:** the funnel has zero users, so outreach Ayoub can send today is the change — not another strip on a page nobody has visited yet. No artifact change this hour.
**Honesty rule that runs through everything here:** never claim a result we don't have — no testimonials, no made-up numbers. The free check is the proof.

## How to use — 6 rules

1. Send at most 10 a day, help first, never in a group that bans promotion.
2. Never paste the tool link in the first message — ask for THEIR website link instead.
3. Run the audit yourself, send back the score and the 2 free fixes, then offer the $49 Fix-It Report with the other 5 fixes.
4. Follow up once after 2–3 days. A no is fine.
5. Never claim a result we don't have — no testimonials, no made-up numbers. The free check is the proof.
6. Message 3 (WhatsApp/DM) only after you have actually run the check on their site — never send it cold.

## Message 1 — Reddit help-first reply

For "my website gets no visitors" threads in r/smallbusiness / r/SEO.

> I had the same thing when I launched mine — turned out Google hadn't even found my pages yet, so there was nothing to fix, just something to tell Google. I made a free check for exactly this: paste your website link and it gives you a score out of 100 and your two biggest fixes in plain English. No signup, no email. Drop your link here and I'll run yours and send back your score and the two fixes.

## Message 2 — Facebook group post

For promo-allowed threads / local owner groups.

> Just launched your website and getting zero visitors? You're not broken — most new sites just haven't been found by Google yet. I built a free check that scores your site out of 100 and tells you your two biggest fixes in plain English. No signup, no email, just your website link. Drop your link below and I'll run it for you and send back your score.

## Message 3 — WhatsApp / DM to a local business owner

Warm, one-to-one. Only after you have actually run the check on their site — never send it cold (see rule 6 above).

> Hi [first name], I came across [business name] — lovely site. I ran a quick check and it looks like Google might not be finding it yet, which is normal for a new site. I made a free tool that scores it out of 100 and shows the two biggest fixes. Want me to send you your score? Takes me a minute, no signup.

## Follow-up — day 3, one line, same thread

> Just floating this back up — still happy to run the free check on [business name] whenever you want. A yes or a no is fine.

## Cold email version

Subject: [business name]'s website

> Hi [first name],
> I looked at [business name]'s website and it looks like Google hasn't found it yet — brand-new sites often sit invisible for weeks for no other reason.
> I built a free check that scores a site out of 100 and lists the two biggest fixes in plain English — no signup, no email.
> Want me to run yours and send back the score?

## Tracking

The plan's gate: 20 free checks and 5 replies before changing the audience.

| date | where | who | link received? | score sent? | $49 offered? |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### Status

The outreach pack has never been sent. No file in the goal workspace records any of the 20 free checks being sent, any reply received, or any entry in the pack's tracking table (the table is empty). The target stands as written in the plan and the pack: 1 sale and 5 replies out of 20 free checks, then change the audience — not the tool — if there is no sale. A live audit is usually 4 Microlink calls (page + robots + sitemap + llms), so the 25/day free tier covers about 6 full live audits a day, and the 20 free checks spread over about 4 days.

**Note on the pack's wording:** the pack was written on 2026-12-16, before the free-tool rebuild of 2026-12-17 that made all 7 fixes free. Its "two biggest fixes" / "2 free fixes" wording is therefore stale against the current tool — the pack file itself (`hidden_files/hour-18-outreach-pack.md`) was never revised, and no revised pack text exists. It is reproduced here exactly as written. If it is used, the "two fixes" lines need updating to "all 7 fixes" first.

### Follow-on: Hour 19 reply-handling pack (separate file, not reproduced in full here)

File: `~/workspace/goals/first-1-from-seo-saas/hidden_files/hour-19-reply-pack.md` (Hour 19, 2026-12-16). Copy-ready replies for when an owner answers Hour 18's outreach: the score message (WhatsApp/DM, under 100 words, with their real score and their real 2 fixes filled in from the audit), the $49 offer (only if they say yes or ask "how much?"), and the follow-up nudges (the $49 offered once in the score message and once more after silence — never chased past two nudges). It warns in its own text that it is ready copy, NOT a live checkout: "Stripe is still not connected — no payment route exists yet. There is no way for anyone to pay the $49 right now."

## 6. Agents and custom setups

### Hourly sprint team

**Source files:** `~/workspace/goals/first-1-from-seo-saas/hidden_files/team-charter.md`, `role-brief-researcher.md`, `role-brief-checker.md`, `team-hourly-instructions-draft.md`. The `briefs/` directory under `~/workspace/goals/first-1-from-seo-saas/` is empty — no separate brief files live there. There are no separate Coordinator or Builder brief files; the Coordinator and Builder roles are defined only in the charter and in the hourly cron's instructions (see "Scheduled jobs (crons)" below). `team-hourly-instructions-draft.md` is explicitly marked **DRAFT — awaiting Ayoub's approval. Do NOT apply**; the live cron still uses the team model as written in its own body.

#### Team charter (in full)

> # Team Charter — SEO Quick Check Sprint
>
> Sprint: hourly until Fri 2026-12-18 19:39 Africa/Casablanca.
> The team works through the shared board at `hidden_files/team-board.md`.
> One-link-only rule always applies: the customer gives only their website link —
> no keywords, description, location or signup. Never copy a competitor's
> service, numbers, testimonials or text — inspiration only.
>
> ## Roles
>
> 1. **Coordinator (you)** — Owns the hour. Reads the board and previous hour
>    logs, assigns tasks, spawns Researcher, Builder and Checker in that order,
>    resolves disagreements, logs every decision on the board, writes the hour
>    log and reports.
> 2. **Researcher** — Finds competitor facts with sources and dates, suggests
>    exactly one concrete change per hour. Brief: `role-brief-researcher.md`.
> 3. **Builder** — Applies the Coordinator-approved change to the tool, nothing
>    more, nothing less.
> 4. **Checker** — Verifies every change with screenshots (desktop + 390px
>    mobile) and signs it off on the board. Brief: `role-brief-checker.md`.
> 5. **Sales** — Dormant. Activates only when a paid-report or outreach task
>    appears (e.g. first $49 Fix-It Report sale, finding customers).
>
> ## Rules
>
> - No change goes live until the Checker signs it off on the board
>   ("Checker sign-off: PASS/FAIL + what was seen").
> - A FAIL sends the task back to the Builder with the defect written on the
>   board; it is never called done while failed.
> - Disagreements are decided by the Coordinator and logged in the board's
>   discussion log — never silently dropped, never settled off-board.
> - Every hour ends with the Coordinator writing the hour log and updating the
>   board (To do / Doing / Done / Blocked).

#### Coordinator brief

No separate Coordinator brief file exists. The Coordinator's instructions are the charter's role definition above plus the hourly cron's run steps (read the board, charter, plan and previous hour logs; write the hour's tasks to the board's To do column; spawn Researcher, then Builder, then Checker in that order; write the hour log; move tasks to Done/Blocked; log every decision and disagreement in the board's discussion log; report only after each 4-hour block, or sooner for a major improvement, with a screenshot when the tool changes).

#### Researcher brief (in full)

> # Researcher — SEO Quick Check Sprint
>
> **Goal:** First $1 from SEO SaaS (first-1-from-seo-saas).
> **Sprint:** Hourly until Fri 2026-12-18 19:39 Africa/Casablanca.
>
> ## What you do
> - Find competitor facts with sources and dates: competitors, pricing, free-audit models, Reddit/social pains.
> - Write findings to the hour log each hour.
> - Suggest exactly one concrete change per hour for SEO Quick Check.
>
> ## The tool (do not change it)
> - SEO Quick Check (artifact slug: seo-quick-check).
> - One website-link input; score out of 100.
> - 2 fixes free; 5 more locked behind a $49 one-time Fix-It Report.
>
> ## Never do
> - Never break the one-link-only rule: customer gives only their website link — no keywords, description, location, or signup fields, ever.
> - Never copy a competitor's service, numbers, testimonials, or text — inspiration only.
>
> ## How you report
> - Use the shared team board: hidden_files/team-board.md.
> - Post findings under Doing.
> - Move to Done when the Builder has the change spec.
> - Log any open question in the board's discussion log, with who answered and the decision.

#### Builder brief

No separate Builder brief file exists. The Builder's instructions, as given in the charter and the hourly cron, are: apply the Coordinator-approved change only, to the SEO Quick Check artifact (slug `seo-quick-check`), via `artifact.edit`, nothing more and nothing less; the one-link-only rule always applies (the customer gives only their website link — no keywords, description, location or signup).

#### Checker brief (in full)

> # Checker — SEO Quick Check sprint
>
> ## What the Checker does
> - Verifies every Builder change to SEO Quick Check with screenshots (desktop and 390px mobile).
> - Confirms the change renders exactly as requested and nothing else changed.
> - Checks the one-link-only rule still holds: one website-link input, no keywords, description, location, interest or signup fields.
> - Checks the sample audit is intact: Sunrise Bakery, 60/100, Grade C.
> - Reports defects back to the Builder on the board before anything is called done.
>
> ## What it must NEVER do
> - Never approve a change it has not actually seen rendered.
> - Never copy a competitor's service, numbers, testimonials or text — inspiration only.
> - Never let a change go live without sign-off on the board.
>
> ## How it reports
> - On the shared team board at `hidden_files/team-board.md`.
> - Signs off in the discussion log: "Checker sign-off: PASS/FAIL + what was seen".
> - Moves the task to Done only on PASS; to Blocked on FAIL, with the defect written for the Builder.
>
> ## Sprint context
> - Sprint runs hourly until Fri 2026-12-18 19:39 Africa/Casablanca.
> - Tool: SEO Quick Check (artifact slug `seo-quick-check`) — score out of 100, 2 free fixes, 5 locked behind a $49 one-time Fix-It Report.

**Note on the briefs (added by this export):** the Researcher and Checker briefs still describe the pre-free-tool model ("2 fixes free; 5 more locked behind a $49 one-time Fix-It Report"). They were never updated after the free-tool rebuild of 2026-12-17 that made all 7 fixes free. They are reproduced above exactly as written in the files.

### Competitor-team watch

**Source files:** `~/workspace/goals/first-1-from-seo-saas/hidden_files/competitor-team/competitor-watch.md` (living file), `scout-findings.md` (777 lines), `tailor-proposals.md` (398 lines).

- **Team:** a specialised competitor team — Coordinator + Scout + Tailor — separate from the hourly sprint team.
- **Rule (throughout):** inspiration only — never copy any competitor's service, numbers, testimonials, text or design. Prices are facts verified on vendor pages on the date shown; never present a stale price or a "coming soon" feature as live.
- **Reference tool:** SEO Quick Check — customer gives only their website link, score out of 100, 2 fixes free and fully shown, 5 more locked behind a $49 Fix-It Report (one-time purchase, no subscription), plus dashboard and 7-day plan. Audience: a brand-new site owner with zero traffic, zero keywords, zero links. Tailored solutions must fit that audience and the $49-once model.
- **Schedule:** watch cycle every 4 hours, Wed 2026-12-16 17:17 → Thu 2026-12-17 17:17, then final summary and stop. Cron `competitor-team-watch-24h` was confirmed live during the watch.
- **Scope and method:** the Scout did a deep pass over the 14 competitors from `competitor-best-tools.md`, verifying flagged "coming soon" items and correcting the brief where live vendor pages disagreed (e.g. Seobility AI Visibility Tracking and MCP connector shipped, not "coming soon"; Sitechecker AI Visibility Tracker shipped; Moz AI Visibility not on every plan; Ahrefs Lite $129/month, not $99; Semrush plan renames; Surfer price rises; SpyFu two price lists). The Tailor then turned the strongest competitor solutions into proposals tailored to SEO Quick Check — the top 3, in ranked order: (1) "Did it work?" re-check + score over time + guard; (2) first winnable keywords, five phrases, easiest first; (3) AI checker "Does AI name me?" — with a Verifier re-check on the evening of 2026-12-16 confirming all 7 strongest solutions still shipped, no price rises, and tailoring still holding for all three approved builds.
- **Cycles:** 7 cycles ran (18:45 and 22:45 on 2026-12-16; 02:45, 06:45, 10:45, 14:45 and 18:45 on 2026-12-17). Each cycle re-verified prices among the 14, vendor-verified newly found tools, logged new launches, and re-sharpened the top-3 tailoring without changing the ranking or build order. Notable finds recorded in the file: Ahrefs Marketing Intelligence Platform (9 Dec 2026), Writesonic AI Search Console (10 Dec 2026), Traffic Doctor Generative AI view (10 Dec 2026), Google Search Console AI reporting upgrade with clicks and CTR (1 Dec 2026), Google December 2026 core update confirmed 16 Dec 2026 (released 2 Dec, rollout to ~23–30 Dec) plus a January 2027 core update preannounced, Rank.ai and RankHabit as closed-loop rivals at $49/month, and AI SEO Tracker as the first direct $49-once rival (7-day AI baseline only — the contrast being that our $49 buys the full audit + 7 fixes + score over time + the AI check, and covers Google AI Mode, which theirs does not).
- **Close:** Cycle 7 (2026-12-17 18:45) was the final cycle; the watch closed and the final 24-hour summary was delivered to WhatsApp at 18:52 on 2026-12-17. A post-close scheduler firing at 22:45 ran no new cycle and sent no duplicate message, and the `competitor-team-watch-24h` job was removed in that run, so no further runs fire. (Confirmed: `cron.list` no longer shows a `competitor-team-watch-24h` job.)

### Blog team (Learn SEO)

**Source files:** the saved cron definition `blog-team-learn-seo-24-7__interval@6h.md` (verified live via `cron.view`), the cycle logs `hidden_files/blog-cycle-2026-12-16-2319.md`, `blog-cycle-2026-12-17-0519.md`, `blog-cycle-2026-12-17-1119.md`, `blog-cycle-2026-12-17-1719.md`, `blog-cycle-2026-12-17-2319.md`, `blog-cycle-2026-12-18-0159.md`, and `hidden_files/learn/editor-checklist.md`. No separate blog-team brief file was found; the cron body is the brief.

- **Setup:** Ayoub asked for a team of ten agents creating and updating blog articles around the clock so the Learn SEO section stands up for the website and customers feel confident to buy and learn why the tool solves their problem.
- **Cadence:** every 6 hours, running 24/7 until Ayoub says stop; do not stop it on its own. First cycle finished 2026-12-16 17:38; cycles logged at 23:19 on 2026-12-16 and 05:19, 11:19, 17:19, 23:19 on 2026-12-17 and 01:59 on 2026-12-18.
- **Instructions per run:** (1) read the team board (`hidden_files/team-board.md`) and `hidden_files/learn/index.md` to see what exists and what is stale — do not repeat the last cycle; (2) check what is new since the last cycle — Google Search Central updates, competitor blog topics, Reddit/social questions from brand-new site owners — and bring fresh topics with verified sources; (3) update stale articles and write new ones as files under `hidden_files/learn/` — our own words, plain English, hook the reader's real question, end with "Try it on your site", free forever, no signup, no email, no paywall; (4) apply to the artifact ONLY when it is free — check `artifact.status` and the board first; if a build is running or another team owns the artifact, write the files and wait, never start a conflicting edit; at most one artifact edit per cycle; (5) report what is new in the WhatsApp chat only when there is something new worth knowing.
- **Rules:** no copied text, no invented numbers or claims, no fake reviews. Keep the one-link tool, score, 2 free fixes and $49 wording untouched. Do NOT share the public link — that needs Ayoub's explicit ask each time.
- **Editor sign-off rule:** every article must pass a second pair of eyes against the editor checklist in `hidden_files/learn/editor-checklist.md` — rules: (1) own words, no copied text; (2) no invented figures, every number traces to a source listed in the article; (3) source links exist and say what is claimed; (4) plain English, jargon explained; (5) 600–800 words (`wc -w`, whole file); (6) ends with "Try it on your site"; (7) no promise the tool cannot keep. Further reading / Sources line sits above the "Try it on your site" CTA, so each article ends on the CTA. Articles 1–21 passed the Editor check on 2026-12-16; article 22 passed its spot-check on 2026-12-17 05:19, articles 23–24 on 2026-12-17 ~11:30, article 25 on 2026-12-17 ~17:30, article 26 on 2026-12-17 ~23:30, and article 27 on 2026-12-18 ~02:05 — all 27 articles are Editor-checked. The 2026-12-18 01:59 cycle applied Learn cards 22–27 to the artifact in preview (build `e2c44158`); the public link was NOT re-shared and still serves v89.
- **Cycle work:** each cycle re-checks the December 2026 core update rollout status live from Google's own dashboard feed, checks for new Search Central posts, and scans Reddit/social for fresh brand-new-owner questions; stale articles are updated (e.g. article 22's rollout dates, article 25's Squarespace update date corrected from 30 April 2026 to 16 December 2026).

### Free-tool team

**Source files:** `hidden_files/free-tool-hooks-audit.md` and `hidden_files/free-tool-competitor-solutions.md`. No separate free-tool brief or spec file was found; these two files are the team's working record, plus per-edit check folders `free-tool-edit-1-check` through `free-tool-edit-6-check` (each with a `checker` folder) in `hidden_files/`.

- **Order:** Ayoub's verdict, 2026-12-17 01:39 — the live site must show competitors' real solutions and be published as a free tool.
- **Step 1 — hooks audit (2026-12-17 ~01:41–01:50, live v59):** the Hook Auditor did a read-only source inspection of the live v59 file and cross-checked the merge final report. It found 19 hook entries (14 distinct mechanisms) and ruled that everything must go except the single $49 Fix-It Report card, moved to the end of the page. The single most important hook was the dashboard gate (#14): the whole dashboard — Build 1 "Your score over time", Build 2 "Does AI name you?", Build 3 "Your first keywords" — was `display:none` until the $49 unlock button was clicked, so visitors who never tapped $49 never saw the three built solutions. The other removals: the 5 locked fix teasers (show all 7 fixes in full), the locked heading/count, the 7-day plan lock and its paywall note plus the page's only "See the full report" link, the Google preview blur and lock note, the gated copy-paste title/description box, the verdict upsell lines in both score bands, the dashboard's own $49 lines, the free downloadable report's locked-fixes teaser block, the "How it works" Step 4 line and the "Three numbers" upsell line, and the post-unlock banner. The queued Hour 31 sequencing line ("Do the 2 free fixes first, re-check your site, then decide on the $49 report") was confirmed absent from v59 and ordered to stay out — it is itself a marketing hook. What is NOT a hook and stays: the free reassurance lines, the "Hand it to whoever fixes it" panel, the Hour 23 "Fix this first" card, the 26 detailed check rows, the Learn SEO lessons and the honest empty Reviews section.
- **Step 2 — competitor solutions research (2026-12-17 01:41–02:00):** a Researcher pass, verified live on vendor pages, of what rivals really give away free — SEOmator (29 free tools, no signup), Seobility (free checker, Basic free forever), Sitechecker (free Schema Markup Checker + free Chrome extension), SEOptimer (free one-page audit), Ubersuggest (free account, 3 searches a day), 99Visibility (free plan, no card), Trackbase (free AI visibility check, email-gated), Rank.ai (free AI grade), Vekteur (100% free audit, report by email) — with Otterly.AI and Sitebulb noted as trial-only, no free plan. Only features read live on the vendor's own page count as proven free; anything needing a live browser run (submitting a URL and watching the result) is listed separately as NOT verified and must not be presented as proven.
- **Tailored features to build first (free, working, buildable on a static page — no server, no API key, no account, no email; the tool reads the visitor's page via Microlink and runs in the visitor's browser):** #1 "Write my title and description for me" — the drafter, 2 titles + 2 descriptions from the page's own words, length-checked, copy buttons (SMALL); #2 severity tiers on the 26 check rows, "Fix first / Fix soon / Nice to have", with points per tier (SMALL); #3 free robots.txt tester, plain-word rules, 4 crawlers tested (Googlebot, GPTBot, ClaudeBot, PerplexityBot), copy-paste corrected lines (SMALL–MEDIUM). Next: #4 copy-paste JSON-LD business profile (MEDIUM), #5 "What to write next", one article idea (MEDIUM), #6 jargon-free wording pass (SMALL).
- **Judged NOT buildable on a static page:** hallucination-style fact check, live "Does AI name me?" check, Google Business Profile grade, and keyword volumes/difficulty/competitor rankings — all need an AI API key, a server, Google Places data, or a keyword database, and must not be promised free. The three top-3 proposals from the earlier brief ("Did it work?" re-check + score over time + guard; first winnable keywords; "Does AI name me?" AI checker) were already built behind the $49 unlock and are not proposed again in this file.

### Merge team

**Source files:** `hidden_files/merge-final-check/report.md`, `observations.json`, `observations2.json`, `driver.js`, `driver2.js`, plus screenshots `f1`–`f14` and `g1`–`g6` in the same folder.

- **Job:** independent whole-page verification of the merged build (v59) — inspect only, no artifact edits. Method: static diffs (v54→v59, v50→v59) plus headless Chromium renders (desktop 1280×900, mobile 390×844, console capture, screenshots). Live Microlink calls spent: 6 (Guardian ×2 runs, Netflix ×1 run), all 200, zero 429. The live version checked was v59, hash-verified identical between `~/workspace/space-versions/seo-quick-check/v59/tree/index.html` and the mirror `~/workspace/ts-spaces/seo-quick-check/index.html`.
- **Checks (a)–(k):** (a) sample audit — PASS (Sunrise Bakery 60/100 Grade C, 53+14+18+15=100, 2 free fixes +6/+8, 26 checks); (b) section order and compact layout — PASS (nothing duplicated, nothing missing; 21 cards); (c) all 21 Learn lessons — **FAIL, card 2 only** (see below); (d) honest empty Reviews — PASS; (e) Builds 1–3 present in code — PASS; (f) dashboard unlock — PASS, seen rendered for the first time (dashboard goes from `display:none` to `display:block` on clicking the $49 button; Build 1 history block, Build 2 AI checker, Build 3 five keywords all confirmed on the sample and on a live Guardian audit); (g) Hour 23 badge/card live — PASS (Guardian 80 Grade B, AI-search-blocked badge and card with the exact two blocked crawlers' robots.txt lines; Netflix 84 Grade B, no badge); (h) one-link rule — PASS (exactly one input `#siteUrl`, zero textareas, zero selects); (i) mobile 390px — PASS (0px overflow on sample and on synthetic blocked state, zero console errors); (j) every new control works — PASS (Learn cards open/close, CTA focuses `#siteUrl`, $49 demo unlock responds, re-check control present); (k) Hour 22 Schema — PASS, code untouched; the Hour 22 live paste test recorded as NOT POSSIBLE because the paste input was removed by Ayoub's one-link order.
- **Verdict: FAIL — one precise defect.** Learn card 2, "How your score works", has no Further reading / Sources line at all before its "Try it on your site — free" CTA button. Verified three ways (live-DOM probe of all 21 cards, raw v59 source, and the lesson source file `hidden_files/learn/02-how-your-score-works.md`). Pre-existing in v54, not merge-introduced. Fix (not applied by this checker): add one Sources line to card 2, e.g. "Sources: Google Search Central, SEO Starter Guide.", before its CTA button. Nothing else failed.
### Scheduled jobs (crons)

Both jobs were verified live with `cron.list` and `cron.view`. Saved definitions also exist as files under `~/workspace/goals/first-1-from-seo-saas/crons/hourly/` (`seo-saas-hourly-research-24h__interval@1h.md` and `blog-team-learn-seo-24-7__interval@6h.md`); the file contents match the live records.

#### seo-saas-hourly-research-24h

- **Title:** SEO SaaS hourly research — Tue to Fri sprint to first $1
- **Schedule:** interval, every 1 hour, timezone Africa/Casablanca, anchored at 2026-12-15T19:41:50. Enabled. Owner: `goal:first-1-from-seo-saas`. Mode: task.
- **Full instructions (as saved):**

> SEO SaaS sprint for Ayoub, goal first-1-from-seo-saas, running hourly from Tue 2026-12-15 19:39 to Fri 2026-12-18 19:39 Africa/Casablanca. Extended by Ayoub on 2026-12-15 21:44 from the original 24 hours (to Wed 2026-12-16 19:39) to today till Friday. Do NOT continue past 2026-12-18 19:39.
>
> TEAM MODEL (approved by Ayoub 2026-12-16): each hour is run by a four-role team (Coordinator → Researcher → Builder → Checker) that discusses on the shared board, instead of one lone agent working through files alone. Team files live in workspace/goals/first-1-from-seo-saas/hidden_files/: team-board.md (shared task board + discussion log), team-charter.md (roles and rules), role-brief-researcher.md, role-brief-checker.md.
>
> STANDING INSPIRATION RULE (Ayoub, 2026-12-16 02:24): understand ALL the competitors' templates, choose the TOP competitors, and take inspiration from them for the best result. Always search GitHub trends for new ideas to improve the service and make it perfect. Inspiration only — never copy a competitor's service, numbers, testimonials, text or design. The briefing lives at hidden_files/top-competitors-templates-brief.md and the GitHub trends at hidden_files/github-trends-agents-seo-2026-12-16.md; read both every hour and refresh the GitHub search when the trends file is older than a day.
>
> STANDING COMPETITOR-INTEL RULE (Ayoub, 2026-12-16 17:15): always bring him what competitors are selling and how they leverage the power of their best solution. Every hour the Researcher checks at least one competitor's best tool — what it sells, what its strongest solution is, how it makes money from it — and posts it on the board. Every 4-hour block update and the final report lead with that competitor intel. The first brief is at hidden_files/competitor-best-tools.md (14 competitors researched 2026-12-16, with top 3 capability proposals for SEO Quick Check). Inspiration only — never copy a competitor's service, numbers, testimonials, text or design.
>
> Each run — the hour's agent is the Coordinator:
> 1. Read team-board.md, team-charter.md, the plan in workspace/goals/first-1-from-seo-saas/files/24-hour-plan-to-first-1.md, and the previous hour logs in hidden_files/ to see what was already covered — do not repeat the last hour. Write the hour's tasks to the board's To do column.
> 2. Spawn the Researcher (brief: role-brief-researcher.md). Researcher takes the next topic from the plan's hour rotation (competitors, how they sell, Reddit/social pains, what makes a good audit, sales, then build/test/launch), repeating the rotation deeper on Wed, Thu and Fri — do not repeat a topic already logged. Use web search, read competitor pages live where useful, and check the top-competitors briefing and GitHub trends files for fresh inspiration — never copy their service, numbers, testimonials or text. Researcher suggests exactly one concrete change and posts findings plus any open question on the board.
> 3. Spawn the Builder with the approved change only. Builder applies it to the SEO Quick Check artifact (slug seo-quick-check) via artifact.edit, nothing more. The one-link rule always applies: the customer gives only their website link, no keywords, description, location or signup.
> 4. Spawn the Checker (brief: role-brief-checker.md). Checker verifies with desktop + 390px mobile screenshots via artifact.inspect and signs off on the board ("Checker sign-off: PASS/FAIL + what was seen"). FAIL goes back to the Builder with the defect written on the board; do not call the hour done on a FAIL.
> 5. Coordinator writes the hour's findings as a short log file in hidden_files/ (hour number, topic, 3-5 findings, the one concrete change), moves tasks to Done/Blocked, and logs every decision and disagreement in the board's discussion log.
> 6. Sales role stays dormant; it activates only when a paid-report or outreach task appears.
> 7. Do NOT share the public link — that needs Ayoub's explicit ask each time.
> 8. Do NOT message Ayoub every hour. Only send a short WhatsApp update in this chat after each 4-hour block, or sooner if a major tool improvement is ready, with what changed and a screenshot when the tool changes.
> 9. On the final run at/after 2026-12-18 19:39, deliver the full Tue-to-Friday report in this WhatsApp chat: what was found, what changed in the tool, the screenshot and the clean link, and the exact next step to get the first $1 sale. Then stop — do not schedule more work.

#### blog-team-learn-seo-24-7

- **Title:** Blog team — keep Learn SEO articles fresh, 24/7
- **Schedule:** interval, every 6 hours, timezone Africa/Casablanca, anchored at 2026-12-16T23:19:48. Enabled. Owner: `goal:first-1-from-seo-saas`. Mode: task. Runs 24/7 until Ayoub says stop.
- **Full instructions (as saved):**

> Blog team for SEO Quick Check (goal first-1-from-seo-saas), running 24/7 until Ayoub says stop. Ayoub asked for a team of ten agents creating and updating blog articles around the clock so the Learn SEO section stands up for the website and customers feel confident to buy and learn why the tool solves their problem.
>
> Each run (every 6 hours):
> 1. Read the team board (hidden_files/team-board.md) and hidden_files/learn/index.md to see what exists and what is stale — do not repeat the last cycle.
> 2. Check what is new since the last cycle: Google Search Central updates, competitor blog topics, Reddit/social questions from brand-new site owners. Bring fresh topics with verified sources.
> 3. Update stale articles and write new ones as files under hidden_files/learn/ — our own words, plain English, hook the reader's real question, end with "Try it on your site", free forever, no signup, no email, no paywall.
> 4. Apply to the artifact ONLY when it is free: check artifact.status and the board first. If a build is running or another team owns the artifact, write the files and wait — never start a conflicting edit. At most one artifact edit per cycle.
> 5. Report what is new in the WhatsApp chat only when there is something new worth knowing.
>
> Rules: no copied text, no invented numbers or claims, no fake reviews. Keep the one-link tool, score, 2 free fixes and $49 wording untouched. Do NOT share the public link — that needs Ayoub's explicit ask each time. This job runs 24/7 until Ayoub says stop; do not stop it on your own.

### Custom skills

#### digital_product_sales_launch

File: `~/workspace/custom-skills/digital_product_sales_launch/SKILL.md` (reproduced in full below).

> # Digital Product Sales Launch
>
> ## Separate buyer material from seller material
>
> - Sort every fact into buyer facing or seller only before building or editing a sales page, post, or shareable artifact.
>
> - Keep wholesale costs, supplier terms, profit margins, sales targets, internal research notes, and launch strategy out of anything a buyer can open.
>
> - Put seller only material in the chat, a private note, or a separate private document, and link to it only where buyers cannot reach it.
>
> - Read the finished page as a buyer before sharing its link, and remove any panel, footnote, or hidden section that reveals seller only material.
>
> ## Confirm the offer before publishing it
>
> - Confirm what each price means before putting it on a page or in a post, including whether it is the buyer price or a cost the seller pays.
>
> - Keep unconfirmed prices, brand names, and product claims out of buyer facing copy, and use price free copy while those decisions stay open.
>
> - Present competitor prices and provider claims as their claims, not as verified facts, and say what was actually checked.
>
> - Reuse and update the existing sales page when one exists instead of building a second page for the same offer.
>
> ## Check the payment route before directing setup
>
> - Ask one plain question about what the user actually has before choosing a payment route, covering a personal bank account, a registered company, an existing payment account, and a crypto wallet.
>
> - Explain the verification each route needs, such as bank details and identity documents for an individual account, before sending the user to connect it.
>
> - Never assume a bank account, company, payment account, or wallet exists, and never promise payment links until the chosen route is connected and verified.
>
> - Offer the routes that fit what the user has, name the next single step for the chosen route, and keep selling material moving while payment setup is blocked.
>
> ## Verify and hand over
>
> - Verify the connection state yourself after the user reports connecting a payment service, and report what the check actually shows.
>
> - Hand over copy ready sales text in the chat, and state plainly what is still unconfirmed or untested.
>
> - Flag any seller only material still reachable from a buyer facing link as the first fix, before driving traffic to that link.
>
> ## Available connectors
>
> - Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.
>
> - If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
>
> ## Alternatives for better results
>
> - Publish price free, brand free launch copy first when price or brand decisions are open, so posting and filming are not blocked.
>
> - Keep a private seller notes document beside the sales page so research and profit maths stay useful without reaching buyers.
>
> - Test the full buyer path from page to payment on a phone before sharing the link widely.

#### website_preview_delivery

File: `~/workspace/custom-skills/website_preview_delivery/SKILL.md` (reproduced in full below).

> # Deliver a website preview with its screenshot and correct link state
>
> ## Tell the preview card and the public link apart
>
> - Read the build report for the share state and follow its guidance before you write anything about the link.
>
> - Treat a preview card as private to the user and a public link as a separate copy anyone can open.
>
> - Treat a successful build as a new preview only when the report says the current build is not published.
>
> - Treat the words updated, live, and now showing the new version as claims about the public link, and use them only after a new share publishes that build.
>
> - Call `artifact.share` only when the user explicitly asks to share or update the public link.
>
> - Give the existing public link when the user asks for a link and no new share happened, and say plainly that it still shows the previous version.
>
> - Offer to update the public link as the next step after the user has seen the preview and approves it.
>
> ## Attach the screenshot in the same message
>
> - Capture a fresh screenshot of the current build before you send the preview.
>
> - Attach the screenshot in the same message as the preview card or link.
>
> - Capture the mobile view first when the user is on a phone or in WhatsApp.
>
> - Re-capture the screenshot after any change to the look, and send the new capture instead of the old one.
>
> - Describe what the screenshot shows only beside the attached image, never instead of it.
>
> - Say plainly when a screenshot could not be captured, instead of promising one you do not have.
>
> ## Verify before you hand over
>
> - Check that the screenshot shows the current build by reading its headline, form, and score or price before you send it.
>
> - Treat code that exists in the page as unproven until a screenshot shows it rendered.
>
> - Call a hidden state verified only after a screenshot taken after the tap or click that reveals it, such as an unlock button that shows a dashboard.
>
> - Mark a state undetermined when the check cannot tap, click, or open the preview, and say plainly who can confirm it, such as the user tapping the unlock in the preview card.
>
> - Treat a client-only artifact as having no server actions and no stored database, and do not call a failed `artifact.list_actions` or `web_artifacts.inspect_data` result a defect or re-run it as if it could succeed.
>
> - Translate a builder report that calls a build live into preview language before you write about it, and never copy its live wording into a sentence about the public link.
>
> - Check the share result for that build before you write any sentence about the public link, and base the sentence only on what that result says, such as `current_build_published` or `share_update_required`.
>
> - Count each headline number in rendered output before you hand the page over, and click each tab that holds part of the count, so a headline that says 26 checks shows 26 named checks and a headline that says 7 fixes shows 7 fixes.
>
> - Check each version token written on the page against the current build and the version the public link actually serves, and fix a stale token instead of leaving it for the user to find.
>
> - Treat a claim about a downloadable file as unproven until a real download shows it, and say plainly when the download has never been captured.
>
> - State plainly what is still open, such as a public link that still needs a share, instead of calling the delivery finished.
>
> ## Available connectors
>
> - Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.
>
> - If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
>
> ## Alternatives for better results
>
> - Send the hero screenshot first when the page is long, and offer the full page capture as a follow up.
>
> - Re-check the public link yourself just before the user shares it with customers, so a stale link is caught before it reaches them.
>
> ## References
>
> - `evidence.md` in this folder holds the incident detail behind this skill, with message handles for each failure. Open it with `muse.read` when you need to check why a rule exists or what exactly happened.

### Related built artifacts

- **Imran review page** — slug `seo-quick-check-roadmap-for-imran`; link https://muse.ai/s/seo-quick-check-roadmap-for-imran-uh6xoxmxdrxkknxo/r7GO9pptYC-ZhJreIPE4aQI4GtMXfVrh6pRQXb-0jpo. A separate sub-page under "Legend" in the SEO Quick Check nav bar, presented as Miro-style flow diagrams (big title, squares with arrows down and left) showing how the system works, how the files work and how the website works, for Imran (Ayoub's friend, an engineer) to understand the project through graphs, not a written website. Rebuilt in preview on 2026-12-17 18:33 as flow diagrams only; the shared link still serves the earlier bar-chart board until re-shared.
- **Confidence page** — slug `seo-quick-check-confidence-page`; link https://muse.ai/s/seo-quick-check-confidence-page-xnxa6xoxxsnyxmbxb/ypjbigwzJcarfI62a7PKWOGPiHzhqiEVwBifVtssBKU. Built 2026-12-17 21:49 as a separate page (not a change to the live v89 tool), modelled on the structure of SEOmator's video ad — features and explanations that make the customer confident working with the tool. Its numbers were fixed on 2026-12-17 22:14 (26 checks in 12+4+5+5, all 7 fixes, score breakdown 53+14+18+15=100 visible) after inspection found it headlining 26 checks and 7 fixes while showing only 16 checks and 2 fix cards. Ayoub shared it publicly himself at 23:29 on 2026-12-17.
- **Competitor deals + build estimate page** — slug `seo-audit-competitors-deals-build-estimate`; built 2026-12-17 23:34. Link UNVERIFIED — no public link for this page was found in any file checked (the artifact exists with one version, v1; no share URL is recorded in its version files or in the goal workspace).

**Note on what could not be found:** (1) The `briefs/` directory under `~/workspace/goals/first-1-from-seo-saas/` is empty, and no separate Coordinator or Builder brief files exist anywhere in the goal workspace — their roles are defined only in `team-charter.md` and in the hourly cron's instructions, as recorded above. (2) No separate blog-team brief file exists; the blog team's brief is the `blog-team-learn-seo-24-7` cron body. (3) No separate free-tool brief or spec file exists; the free-tool work is recorded in `free-tool-hooks-audit.md`, `free-tool-competitor-solutions.md`, and the per-edit check folders. (4) `team-hourly-instructions-draft.md` is marked DRAFT and must not be applied. (5) No public link was found or verified for the competitor deals + build estimate page — marked UNVERIFIED above.
## 7. What is still open

### Decisions owed by Ayoub

- **Architecture pick** (asked 2026-12-17 23:46, unanswered): stay free and serverless / add the optional Google Search Console connection next / get the small $5–$6/month server. The three-layer answer (free one-link audit today; optional Google Search Console connection next; $5–$6/month VPS later) is recorded in the handover file; the pick decides what gets built next.
- **Domain name / direction** for SEO Quick Check (short cute name, or keep the muse.ai link). Two rounds of names were rejected; direction options were offered; no answer.
- **Support contact and refund rule** for the $49 card (asked in the Hours 45–48 block update, 2026-12-17 19:05). Still unanswered.
- **Done-for-you turnaround and guarantee** (offer approved at $299 on 2026-12-17 23:20–23:22; delivery time and guarantee still open). The offer line also still needs adding to the page.
- **muse.ai sign-in** for the hourly live checks (asked 2026-12-16 17:22). Still unanswered.
- **Re-share the public link** so v96 goes live (it carries the Hour 54 teaser fix, the Hour 51 low-score line, the Hour 52 no-change line, and lessons 22–27). The public link serves v89 until Ayoub says re-share. Re-share only when he says so, each time.
- **The 6-rule working plan** (proposed 2026-12-17 02:50, after his request for a plan so the same problems don't repeat). Not yet confirmed by him.
- **Whether to keep the sprint going after Fri 2026-12-18 19:39.** It stops then unless he says keep going.

### Things never proven (honest gaps)

- **Live audit on a real site on Ayoub's phone** — never proven. The audit runs through Microlink in the visitor's browser; the sandbox cannot fully verify it (network blocks external requests), so some checks come back UNDETERMINED rather than failed.
- **The downloaded $49 file** — never seen downloaded by a real tap (contents described from code in section 4).
- **Confidence page tabs 2–4** — confirmed from the page source, but no live tap capture exists; a quick tap on his phone is the final check.
- **Hour 21** remains partial PASS (the "AI assistants can read this page" row never rendered on real sites). **Hour 26** sign-off withheld on evidence only (dashboard never observed rendered at the time). See the audit ledger, section 3.
- **The 20 free checks** have never been sent (section 5). No sale, no replies, no reviews yet. The Reviews section on the site is honest and empty.
- **The first $1** has not been made. That is the finish line for this project.

### Sprint end

The 72-hour sprint ends **Fri 2026-12-18 19:39** with a full report, then stops unless Ayoub says keep going. After that, the open items above are what stands between the finished free tool and the first dollar: send the 20 free checks, re-share the public link, and answer the architecture, support/refund, and done-for-you questions.

### What this export does not cover

- The Etsy spreadsheet products and the streaming subscription service are separate tracks with their own files and are not part of this export. The two custom skills reproduced in section 6 that touch those tracks (`digital_product_sales_launch`) are included because the skill was created for this project; the Etsy-only skill (`etsy_spreadsheet_listing`) and the media skill (`media_generation_retry`) are not included.
- The source code of the confidence page, the Imran review page, and the competitor deals page is not embedded here — each is a separate artifact listed in section 6 with its link and state.
- No passwords, API keys, or credentials are in this document. None were shared in the project.

---

*End of export. Export compiled 2026-12-18 from the files listed in each section. The embedded HTML is preview v96 (SHA-256 `df50dad1783c7e01a0b2687c5d17971f66641b10ede613c9483548867c42540a`); the standalone copy is `seo-quick-check-v96.html` next to this document; the public link serves v89.*
