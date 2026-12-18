# GitHub trends — agent systems + SEO tools (REFRESHED 2026-12-17)

Refreshed 2026-12-17 ~02:45 Africa/Casablanca, replacing the 2026-12-16 02:21
file. Inspiration only — never copy a project's code, numbers, text or service.

## What changed vs yesterday (2026-12-16 file)

Yesterday's file was agent-framework heavy (Paperclip, CrewAI, LangGraph,
Edict, Brigade) plus a list of open-source SEO tools (Lighthouse, OpenSEO,
Unlighthouse, SEOnaut, IMVASA, Shipwork). Three things are new today:

1. **The shelf of free checkers is now an open-source pattern, not just a
   vendor pattern.** loophalt/seo-agent-tools (see below) ships 19 free
   clickable checker tools — including a Sitemap Checker — plus 10 agent
   skills. Yesterday IMVASA/Shipwork were the only shelf examples, both
   vendor products. Today the same shape exists as MIT code anyone can read.
2. **SEO as installable Claude Code skills is the fastest-growing corner.**
   Yesterday's file named marketingskills and claude-seo in passing. Today's
   roundup (vinodsharma.ai, checked 13 Dec 2026) puts numbers on them:
   marketingskills 66,160 stars, claude-seo 35,728, geo-seo-claude 12,302,
   seo-skills 2,468 — all MIT, all with December 2026 commits.
3. **Real-data MCP connectors are the new thing inside the skills wave.**
   Ryze-AI-Adgent/open-seo-mcp-claude-skills (12.2K stars) and
   marketing-engineering-skills (9.5K) pair Claude skills with an MCP
   connector that pulls live Google Search Console, GA4 and Google Ads data
   instead of estimates. Yesterday's file noted OpenSEO's MCP server; today
   the pattern is "skills + your own real data", which is the honest version
   of what our tool already does (read the page itself, no invented numbers).

Unchanged: Lighthouse (~31k stars) and OpenSEO (~30.6k stars, MIT) are
still the two biggest open SEO tools; the multi-agent frameworks from
yesterday (Paperclip, CrewAI, LangGraph, Edict, Brigade) have no new
movement worth noting; our hourly team already mirrors the trending pattern
(CrewAI-style role crew, Edict-style mandatory Checker, Paperclip/Brigade
shared board, LangGraph-style human approval gates) — nothing to install.

## New repos this refresh

### loophalt/seo-agent-tools (NEW — the shelf, open source)

- GitHub: github.com/loophalt/seo-agent-tools. TypeScript, MIT, 43 stars,
  46 forks, last activity 2026-12-10. Merged home of the former
  seo-agent-kit (skills + BotView), consolidated 2026-11-30.
- What it is: 14 AI SEO agents + **19 free clickable checker tools** —
  Technical, Schema, Sitemap, On-Page, Meta Tags, Robots.txt, AI Readiness,
  Images, Local, Backlinks, Competitor, Internal Links, Content Brief and
  Keyword research — live on frinjo.me/seo ("paste a URL, get a report").
- Plus 10 agent skills an AI agent can follow (including a GEO/AEO audit
  skill: "can ChatGPT, Claude and Perplexity actually read and cite your
  site?") and BotView (tools/botview.py).
- Why it matters for us: it proves the shelf pattern (Hour 31 Finding 5) in
  open source, and its tool list reads like a checklist of what a free audit
  should cover one job at a time. Its Sitemap Checker is the exact job our
  audit does not do yet (see Hour 32 research). Inspiration only — we do not
  copy its checks, counts or text.

### Ryze-AI-Adgent/open-seo-mcp-claude-skills (NEW — skills + real data)

- 12.2K stars (github.locker SEO topics, 15 Dec 2026). A set of open-source
  SEO and GEO skills for Claude, paired with an MCP connector called Ryze
  that pulls data from your own Google Search Console, GA4 and Google Ads
  instead of relying on estimates.
- Why it matters: it is the honest version of keyword/volume data — real
  data from the owner's own accounts, not estimates. Our tool's rule (no
  invented volumes or scores) is the same principle, applied without an
  account. Not buildable on our static page (needs the owner's accounts and
  a server), logged for the free-tool report, not built.

### Ryze-AI-Adgent/marketing-engineering-skills (NEW)

- 9.5K stars. A free collection of 49 Claude skills for marketing tasks
  (Google Ads and Meta Ads audits, SEO, AI visibility), paired with the same
  Ryze MCP connector feeding live GA4 / Search Console / Ads data.

### Zen-Labs-Corp/hatamoto (NEW — small, worth one line)

- 1.6K stars (github.locker, 15 Dec 2026). A self-hosted CMS written in Go,
  shipped as one binary plus Postgres: pages, blog, visual page builder,
  content types, localization, SEO, media library, forms and an MCP server
  for AI agents. Not a tool for us — a reminder that new-site owners'
  builders are starting to ship SEO + MCP built in, so a free audit that
  works on any builder (one link, no platform) stays the right shape.

## SEO skills roundup (vinodsharma.ai, checked 13 Dec 2026)

Four repos package SEO work as skills for Claude Code and other coding
agents. A skill is a folder of instructions (sometimes scripts) the agent
follows, so you run an audit by asking for it in plain English.

| Repo | What it is | Stars | Last commit | Licence |
| --- | --- | --- | --- | --- |
| coreyhaines31/marketingskills | Marketing skills, incl. SEO | 66,160 | Dec 2026 | MIT |
| AgriciDaniel/claude-seo | SEO audit skill, 29 sub-skills, 20 sub-agents | 35,728 | Dec 2026 | MIT |
| zubair-trabzada/geo-seo-claude | GEO-first audit skill (citability scoring, AI crawler analysis, brand mention scanning, llms.txt generation) | 12,302 | Dec 2026 | MIT |
| seo-skills | 32 SEO skills (Claude Code, Cursor, Codex), connects to Search Console | 2,468 | Dec 2026 | MIT |

Curated lists, same roundup (all checked 13 Dec 2026): i365dev/awesome-seo
(2,899 stars, strict no-self-promotion policy, has an "AI Search, GEO, and
Agent Accessibility" section); serpapi/awesome-seo-tools (~125 tools by job,
incl. a GEO/AI visibility section); teles/awesome-seo (~137 links, technical
lean); awesome-generative-engine-optimization (~170 GEO resources, last
commit Apr 2026 — old for this field); Awesome-GEO (~23 research papers);
awesome-aeo-seo (~120 links, engineers, Jun 2026 snapshot).

## Web-search agent tools (AgentSidekick, calculated 2026-12-16)

793 indexed products in the Web Search category; 757 are MCP servers
(95.5%), 15 are agent skills (1.9%). Top by GitHub stars, profiled products
only: Firecrawl 221k, TrendRadar 64k, LibreChat 48k, OpenAI API 32k,
OpenSEO 31k, Jina Reader 12k, Firecrawl MCP Server 8.1k. OpenSEO is the
highest-ranked SEO product in the category — consistent with yesterday.

## Checks worth stealing as inspiration (unchanged + one new)

- Lighthouse-style single-page score + plain-language fix list (already
  ours).
- IMVASA/Shipwork-style check counts shown honestly — only claim checks the
  tool actually runs (still true; see Hour 32 open question 4 — one Learn
  line claims the audit checks the sitemap, which it does not yet).
- OpenSEO-style MCP/API thinking: a machine-readable audit other agents can
  call — a future paid tier, not now.
- **NEW — loophalt's 19-tool shelf:** one job per tool, each free, each
  answerable in seconds. Our free-tool Edit 6 (robots.txt tester) is the
  first shelf item after the drafter; a sitemap checker is the next natural
  one (Hour 32's one concrete change).
- **NEW — Ryze's real-data rule:** volumes and rankings from the owner's
  own Search Console, never estimates. Our Build 3 (first keywords) already
  follows this by taking phrases from the site's own pages with no invented
  volumes.

Sources: github.com/loophalt/seo-agent-tools (crawled 7 days ago);
vinodsharma.ai/blog/github-repos-for-seo-and-ai-search (checked 13 Dec
2026); github.locker/topics/seo (15 Dec 2026); agentsidekick.dev/categories/
web-browser/web-data/web-search/ (calculated 2026-12-16). All checked
2026-12-17.
