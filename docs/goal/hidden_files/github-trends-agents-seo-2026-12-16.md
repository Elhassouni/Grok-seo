# GitHub trends — agent systems + SEO tools (searched 2026-12-16, data checked 2026-12-15)

Requested by Ayoub on the voice call: what is trending on GitHub for creating
agents that work on SEO tools, and how to set up our agent system. Inspiration
only — never copy a project's code, numbers, text or service.

## Trending multi-agent frameworks (AgentShortlist, checked 2026-12-15)

Ranked by stars + recent activity + open licence. Stars measure popularity,
not quality.

1. **Paperclip** — ~121,967 stars, MIT. Runs a team of AI agents with tasks,
   budgets and approvals. Closest to our team-board idea.
2. **Ruflo** — ~84,356 stars, MIT. Fleet of coding agents, swarms, shared memory.
3. **CrewAI** — ~61,886 stars, MIT. Role-playing agent crews; define agents,
   tasks and processes. Closest template for our Coordinator/Researcher/
   Builder/Checker team. Flows add deterministic orchestration.
4. **LangGraph** — ~46,332 stars, MIT. Graph of steps with checkpoints and
   human review. The pick when you need full control over state and handoffs.
5. **AgentScope** — ~37,570 stars, Apache-2.0. Production multi-agent with
   ReAct, memory, planning, A2A support.
6. **Omnigent** — ~11,804 stars, Apache-2.0. One orchestration layer over many
   agent tools (Claude Code, Codex, Cursor…), real-time collaboration.
7. **MetaGPT** — ~71,635 stars, MIT. Agents role-play a software company.
8. **OpenAI Agents SDK** — ~31,190 stars. Light handoffs, guardrails, tracing.
9. **Google ADK** — ~22,641 stars. Multi-agent composition, Google deployment.
10. **Mastra** — ~30,166 stars. TypeScript agents, workflows, memory.
11. **Edict** — ~17,166 stars, MIT. Multi-agent system with a MANDATORY
    reviewer agent — matches our Checker sign-off rule.
12. **Brigade** — ~11,388 stars, MIT. Self-hosted crew of agents with shared
    memory — matches our shared team-board idea.
13. **Swarms** — ~7,447 stars, Apache-2.0. Ready-made swarm topologies.

Curated lists: EvoMap/awesome-agent-swarm, kaushikb11/awesome-llm-agents.

## What this means for OUR agent system (already applied 2026-12-16)

Our hourly team already mirrors the trending pattern:
- CrewAI-style role crew: Coordinator, Researcher, Builder, Checker (+ Sales).
- Edict-style mandatory reviewer: Checker must sign off with screenshots
  before an hour is done; FAIL goes back to the Builder.
- Paperclip/Brigade-style shared board: team-board.md is the shared memory
  and task board; the discussion log is where agents talk.
- LangGraph-style checkpoints: human (Ayoub) approval gates — public link
  share and any spend need his yes.

Nothing new to install: Muse already provides the spawn/coordinate/board
mechanics. Do not rebuild the system on an external framework unless Ayoub
asks for it.

## Trending open-source SEO tools (checked Dec 2026)

- **Lighthouse** (Google Chrome team, ~31.4k stars, Apache-2.0) — the standard
  for single-page audits: performance, accessibility, best practices, basic
  SEO checks. Learn check design from it; never copy its output.
- **OpenSEO** (~30.6k stars, MIT) — all-in-one: keywords, rank tracking,
  backlinks, site audits, plus an MCP server for AI agents. Closest open
  alternative to Semrush/Ahrefs.
- **Unlighthouse** (~5.0k stars, MIT) — Lighthouse across every page of a site.
- **SEOnaut** (~891 stars, MIT) — site crawler + audit dashboard, problems
  grouped by severity.
- **LibreCrawl** (MIT) — Screaming Frog alternative, JS rendering.
- **SerpBear** (~2.2k stars, MIT) — self-hosted Google rank tracker.
- **sitespeed.io** (~5.1k stars) — real-browser speed tests, Core Web Vitals.
- **seo-agent** (open source, Python) — an agent that runs on-page SEO audits.
- **IMVASA SEO Audit** — free 210-check audit (technical, on-page, Core Web
  Vitals, AI readiness).
- **Shipwork** — 83 free checks, "see your site the way Google and AI
  crawlers see it".
- **extruct** (BSD-3-Clause) — extracts JSON-LD/microdata/RDFa (schema checks).
- **GoAccess** (MIT) — server logs, including AI crawlers (GPTBot, ClaudeBot).
- Curated list: teles/awesome-seo.

## Checks worth stealing as inspiration (our tool's next hours)

- Lighthouse-style single-page score + plain-language fix list (already ours).
- IMVASA/Shipwork-style check counts shown honestly (e.g. "210 checks" style
  transparency — but only claim checks the tool actually runs).
- OpenSEO-style MCP/API thinking: a machine-readable audit other agents can
  call — a future paid tier, not now.
- seo-agent pattern: an agent that runs the audit itself — our hourly team
  already does the research side of this.

Sources: agentshortlist.dev/best/multi-agent-orchestration,
openwebpicks.com/en/ai/best-free-agent-swarm, aiagentslist.io,
github.com/teles/awesome-seo, obgulf.com/open-source-tools/seo,
nrlc.ai/en-us/insights/open-seo-tools/, rankbox-delta.vercel.app/blog/open-source-seo-tools

---

## Refresh — 2026-12-17 (Hour 47)

Refreshed by web search on 2026-12-17. The file above was last written 2026-12-16 02:21
(~39 hours old at refresh time — earlier hours wrongly called it "under a day old";
the mtime is authoritative). Inspiration only — never copy a project's code,
numbers, text or service.

### What changed since 2026-12-16

1. **The December 2026 movement is Claude SEO skills — audits as agent skills,
   not apps.** New public repos created in 2026, stars from GitHub as of 16 Dec 2026
   (ailabaustralia.com, updated 1 day ago): Marketing Skills (Corey Haines)
   66,515 stars, Claude SEO (AgriciDaniel) 35,941, GEO-SEO Claude 12,335, Ryze Open
   SEO MCP Skills 11,958, Marketing Engineering Skills 9,411 — all MIT. A
   head-to-head test published 17 Dec 2026 (kristianole.com) ran five of them
   on a real site: claude-seo best overall (15 real issues, 0 false positives,
   ready-to-paste fix kit); Jake Ward's seo-audit-skill best for beginners
   (findings as five prioritised jobs in plain English, with a slide deck and
   spreadsheet); marketingskills seo-audit 12 findings, 3 false positives.
   The winning pattern is ours already: findings as prioritised jobs in plain
   English. The caution is also ours: a skill that invents findings (3 false
   positives) is worse than one that says less.
2. **Screaming Frog v25.0 (3 Nov 2026) ships an MCP server** — the desktop
   crawler now answers an AI assistant, the same direction as OpenSEO's MCP
   server. OpenSEO 0.1.3 released 9 Dec 2026. NRLC re-checked 15 open-source
   SEO tools on GitHub on 14 Dec 2026 (OpenSEO 30.6k stars, Lighthouse 31.4k,
   Chrome DevTools MCP 63.6k) — the shelf is stable; the new thing is skills,
   not tools.
3. **Nothing else moved.** The multi-agent framework ranking (Paperclip, Ruflo,
   CrewAI, LangGraph) is unchanged; no new framework or crawler entered the
   top lists this week.

### What it means for us

Nothing to install. The skill pattern validates our fix-card shape
(prioritised jobs, plain English, ready-to-paste). The "what to do when the
fetch fails" half of the Claude skills — they report what they could and
couldn't read — supports Hour 47's error reword: an honest error that names
the likeliest cause beats a silent failure.

Sources for this refresh: ailabaustralia.com/blog/top-ai-marketing-seo-tools-2026,
kristianole.com/best-claude-seo-skills/, nrlc.ai/en-us/insights/open-seo-tools/,
obgulf.com/open-source-tools/seo, fruitpunch.ai/review/screaming-frog-seo-spider
— all read 2026-12-17.
