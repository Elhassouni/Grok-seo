# Researcher 1 — What brand-new site owners actually ask (Reddit + social)

Researched 2026-12-16 by Researcher 1, blog team (goal first-1-from-seo-saas).
Audience: a small-business owner who JUST created their website and gets zero traffic.
Everything below is in our own words. No copied text, no invented quotes, no invented
numbers. Every fact names its source.

## How this was researched (and its limits)

- Web searches for the questions new owners ask, across r/SEO, r/smallbusiness and
  r/bigseo threads and the guides written from those threads, plus a social search
  across Facebook, Instagram and Threads for the same questions.
- Honest limit: Reddit's own pages could not be opened directly in this session
  (site-restricted searches returned nothing), so the Reddit evidence below comes
  from search results that quote and link named Reddit threads, and from guides
  that summarise what those threads say. Where a thread is named, it is named;
  where only the pattern is visible, I say so. The Writers should treat the
  rankings as judgement from how often the same question appears across sources,
  not as a counted survey — I did not count threads.
- One Reddit thread is named in the sources: r/SEO, "In terms of SEO, what would
  you tackle first?", u/Chris-2018, 21 Aug 2026, 27 upvotes, 102 comments. The top
  answer, as reported, was plain: title tags, broken links, sitemaps and internal
  linking first. (Via rctrl.com, read 2026-12-16.)
- Social media confirms the same questions in video form: Facebook and Instagram
  reels about a website going live and getting no visitors are popular right now
  (one Facebook reel on the topic has about 1,500 likes; another about launching
  an app to zero visitors has about 1,800 likes and around 690 comments; an
  Instagram skit about launching a site to no visitors is also circulating).
  The "I launched and nobody came" story is the format owners recognise.
  (social.search, 2026-12-16.)

## The pattern across everything

New owners do not ask about SEO in the abstract. They ask one of five things,
in this order: "Why can't I find my site?", "How long will this take?", "Google
saw my page and still won't show it", "What do I do first?", and "Is this email
offering to fix it a scam?". The indexing question dominates — nearly every
guide written for new sites in the last month opens with it. The timeline
question is second: owners want a date, and the honest answer (days to weeks
to be found, months to rank) is the hardest thing to hear. Everything else
follows from those two.

---

## Fresh topics, ranked by how often the question comes up

### 1. "Why isn't my website showing up on Google?" — is it not indexed, or just not ranking?

- **The real question behind it:** "I typed my business name into Google and
  nothing came up. Is my site broken?"
- **Why it ranks first:** it is the opening question of almost every new-site
  guide published in the last month, and the question Reddit's SEO forums
  answer most. The confusion underneath it is always the same: owners cannot
  tell an indexing problem from a ranking problem, and the fixes are different.
- **Verified facts for the Writer:**
  - Google works in three stages — crawl, index, serve — and says it does not
    guarantee it will crawl, index or show any page. (Google Search Central,
    via fifteenthmeridian.com, primarydm.com, marketeer.pro; read 2026-12-16.)
  - The quick check is a `site:yourdomain.com` search. If pages appear, the
    site is in the index and the problem is ranking; if nothing appears, it is
    an indexing problem. (digitalwiz.io; clementineseo.co; primarydm.com.)
  - But the `site:` search is only a rough hint: Google says it does not
    necessarily return every indexed URL, and its counts can be far off.
    The reliable check is the URL Inspection tool in Search Console.
    (blog.kluzar.com, citing Google's own help; primarydm.com.)
  - The common causes, in checking order: the site is brand new and nothing
    links to it; a leftover block from building (noindex tag, robots.txt
    `Disallow: /`, a builder's "hide from search engines" switch, a password
    page); Google was never told (no Search Console, no sitemap); the page's
    words live inside images or behind a login so Google has little to read;
    or the site is indexed but ranks too low for the words the owner tried.
    (jwebconsultsmb.com, updated 5 days ago; stackoptic.com; digitalwiz.io;
    marketeer.pro.)
  - Builder-specific traps worth naming: WordPress Settings → Reading →
    "Discourage search engines from indexing this site"; Wix's "Let search
    engines index your site" toggle; Squarespace's "Block search engine
    crawlers" plus site passwords; Shopify's password page (private mode).
    (fifteenthmeridian.com; digitalwiz.io.)
- **Gap in our articles:** article 01 explains crawl/index/serve and the
  `site:` check, and article 05 covers Search Console — but no article
  walks the owner through the "which problem do I have?" diagnosis in one
  place, with the builder switches named. This article is the triage page
  the other two point to.

### 2. "How long until my site shows up — and until anyone visits?" — the honest timeline

- **The real question behind it:** "I launched last week / last month. Is
  something wrong, or is this normal? When do I get my first visitor?"
- **Why it ranks second:** every indexing guide gets this question next, and
  the answers owners find elsewhere disagree wildly, which is why they keep
  asking. Reddit replies quoted in the guides put first search traffic at
  3–6 months for a typical new site.
- **Verified facts for the Writer:**
  - Google's own words: "It can take a week or so for Google to start
    crawling and indexing a new page or site"; crawling "can take anywhere
    from a few days to a few weeks"; a requested single URL is "typically"
    processed in a few days; after a fix, validation "typically takes up to
    about two weeks". (Google Search Central, quoted in launchrepo.dev,
    launchscaler.com, marketeer.pro; read 2026-12-16.)
  - Google's Starter Guide says to wait a few weeks before judging whether a
    change worked, and that some changes take effect in hours and others in
    months. (Google Search Central, via velvetfoldstudio.com.)
  - One real new site's own Search Console record, published Dec 2026: live
    16 Nov with 5 articles and a sitemap, first impression 20 Nov (4 days),
    first click a day later, 918 impressions and 5 clicks by 3 Dec.
    The author notes this is the fast end of the range. (infoorbithub.com,
    published 5 Dec 2026.)
  - A second first-hand account, Aug 2026: crawled in 2–14 days, indexed in
    1–4 weeks, ranking for the business name in 2–6 weeks, ranking for
    competitive terms in 3–6 months. Presented as one site's experience, not
    a rule. (theadil.me.)
  - What to do at four weeks with nothing indexed: check the site-wide
    causes first — leftover noindex, robots.txt `Disallow: /`, a firewall
    blocking Googlebot, no links in from anywhere. (launchscaler.com.)
  - Do not promise a date. No source gives a reliable number beyond Google's
    ranges, and Google does not guarantee indexing at all.
- **Gap in our articles:** article 01 says "some changes show up in hours,
  others take months" and "wait a few weeks" — true, but it gives the owner
  no staged timeline to hold onto (days → weeks → months) and no "when to
  worry" line at four weeks. This article is the one owners will re-read
  while waiting.

### 3. "Google crawled my page but won't index it" — what "Crawled, currently not indexed" means

- **The real question behind it:** "Search Console says Google visited my
  page and decided not to keep it. Did I get penalised? What do I fix?"
- **Why it ranks third:** this is the exact status new owners meet in
  Search Console once they get past the first two questions, and it is
  frightening because it sounds like a verdict. Three separate guides on it
  were published or updated in the last four days.
- **Verified facts for the Writer:**
  - The status means Google fetched the page, read it, and chose not to add
    it to the index for now. It is not a penalty or a manual action, and
    pages move out of it when the cause changes. (citedly.co, updated
    17 hours ago; wphug.com, 14 Dec 2026; seeberger-solutions.com.)
  - Google rewrote its own help for this status around late October 2026:
    it now says the status "does not necessarily indicate an issue that
    needs attention" and tells owners to use URL Inspection on important
    pages to look for problems such as being blocked from crawlers.
    (citedly.co, citing Search Engine Roundtable, 3 Nov 2026.)
  - The two lookalike statuses need opposite fixes. "Discovered –
    currently not indexed" means Google knows the URL but has not fetched
    it yet — fix by linking to the page from indexed pages and keeping it
    in the sitemap. "Crawled – currently not indexed" means Google saw the
    content and passed — fix by changing the page. (scottwilderhq.com,
    12 Dec 2026; seeberger-solutions.com.)
  - The usual causes on small sites: thin pages, near-duplicate pages,
    tag/archive/filter pages, and pages almost no other page links to
    (orphans). The working fix: label each stuck page thin, duplicate or
    orphan, apply that one fix, request indexing once, check again in two
    weeks. (wphug.com; scottwilderhq.com.)
  - Act when the pages have sat there a month or more, when important pages
    (services, key articles, products) are stuck, or when the count grows
    with every new page. If the list is mostly tag pages, feeds and
    tracking-parameter URLs, there is nothing to fix. (wphug.com.)
  - Google's own help: "You should not expect all URLs on your site to be
    indexed, only the canonical pages." (Google Page indexing report help,
    via seeberger-solutions.com.)
- **Gap in our articles:** none of 01–09 names this status. Article 05
  tells owners to open Search Console, but not what to do when the Pages
  report shows these exact words. This is the first article an owner needs
  after article 05.

### 4. "My site is live and gets zero visitors — what do I do first?" — the first 30 days

- **The real question behind it:** "Nobody is coming. I don't need theory,
  I need the order of jobs for this month."
- **Why it ranks fourth:** the launch-silence story is everywhere on social
  media right now (see the social note above), and the guides written for
  it all agree on the same mistake: betting everything on Google and waiting.
- **Verified facts for the Writer:**
  - A new site gets no traffic because nothing points to it yet: no links,
    no audience, and little or no history with search engines. Publishing a
    page does not put it in front of anyone. (rushilo.com; brahmweb.com.)
  - Three kinds of traffic move at different speeds: borrowed (someone
    else's audience — community threads, a partner's newsletter, a launch
    site), bought (ads — fastest, stops when you stop paying), and earned
    search traffic (slowest, lasts). The common beginner mistake is betting
    only on the third kind and waiting. (rushilo.com.)
  - A realistic fast result for a new site is a first 50–300 targeted
    visitors in two weeks from the fast channels, not thousands.
    (rushilo.com — presented as a realistic range, not a promise.)
  - The day-one checks: test that analytics actually records your own visit
    (open the site on your phone, watch Realtime); search
    `site:yourdomain.com`; add Search Console, submit the sitemap, check
    robots.txt for a leftover `Disallow: /`. (brahmweb.com.)
  - Week one, free and fast: Google Business Profile if you serve customers
    in a town or area; industry directories; your link on every profile you
    already have. (brahmweb.com; velvetfoldstudio.com.)
  - For a first sale from a stranger, new stores commonly wait two weeks to
    two months; past two months with no organic sales, something specific is
    broken — traffic, trust or the offer. If the store gets fewer than 50
    visitors a day, it is likely a traffic problem, not a page problem.
    (martvis.com, citing founder interviews and community threads.)
  - Reddit's own advice to new founders, quoted in the guides: find where
    future customers complain, answer helpfully, and only link when the
    article genuinely answers the question. (postbuild.ai; brahmweb.com.)
- **Gap in our articles:** 01–09 teach the pieces; none gives the
  week-by-week order (day 1 checks → week 1 listings → weeks 2–4 content →
  share everything). This is the "do this first" article the whole Learn
  path should open with after article 01.

### 5. "My business isn't showing on Google Maps" — the Business Profile check

- **The real question behind it:** "I set up my Google Business Profile and
  searched for my business on Maps. Nothing. Am I doing something wrong?"
- **Why it ranks fifth:** this is the local version of topic 1, and it is
  the question owners ask in Google's own Business Profile help community
  as well as on Reddit. For a shop, salon or trades business it matters
  more than the website question, because Maps is where their customers are.
- **Verified facts for the Writer:**
  - First, work out whether the profile is missing or just not ranking:
    search your exact business name + town in Maps. If it appears, it is
    live — it just does not rank yet for broad searches like "plumber near
    me". (Google Business Profile Community, via support.google.com;
    sunndeck.com; buildrok.com, 15 Dec 2026.)
  - Only verified businesses can show their information on Maps and Search.
    Verification reviews take up to 5 business days. (Google Business
    Profile Help, via buildrok.com and untweeps.com.)
  - Rankings for new businesses can take up to a month to appear, and edits
    to details can take up to 3 days to show. (Google Business Profile Help,
    via sunndeck.com and buildrok.com.)
  - Local results rest on three factors, in Google's own words: relevance
    (how well the profile matches the search), distance, and prominence
    (how well known the business is — reviews, website, web activity).
    There is no way to pay for a better local position. (Google Business
    Profile Community; sunndeck.com.)
  - The usual causes in order: not verified yet; suspended or disabled for
    breaking Google's rules (extra keywords stuffed into the business name
    is a common trigger — the name must be the real name as on the sign);
    marked as a duplicate (Google allows one profile per business); too new;
    or searching from too far away. (buildrok.com; untweeps.com; sunndeck.com.)
  - What helps while waiting: complete every detail (hours, services,
    description), real photos, and asking happy customers for honest reviews.
    Never buy reviews or write fake ones. (Google Business Profile
    Community; learn/sources.md section 7.)
- **Gap in our articles:** no article covers the Business Profile at all.
  Sources.md section 7 holds the local-SEO facts, but there is no 01–09
  article built from them. This is the first article for the new Local
  business lane, and the one our outreach leads (Hour 20's weak-listing
  work) will need most.

### 6. "How do I get my first backlinks when nobody knows my site?" — the first ten links

- **The real question behind it:** "Every guide says I need links, and
  nobody will link to a site nobody has heard of. Where do the first ones
  come from — and do I have to pay?"
- **Why it ranks sixth:** it is the follow-on question to topic 1 in almost
  every thread: once owners learn Google finds pages through links, they
  ask where links come from. A Facebook reel this month scrolls through an
  r/seogrowth thread on exactly this — whether a new site can rank without
  backlinks. (Edward Sturm reel, 7 Nov 2026, via social.search.)
- **Verified facts for the Writer:**
  - Google's Starter Guide says it primarily finds pages through links from
    pages it has already crawled, and the vast majority of new pages found
    each day come through links. (Google Search Central, via marketeer.pro
    and gpsites.io.)
  - The order that works for a new site: first, the links you are owed —
    your own social profiles, your Google Business Profile, two or three
    real directories your customers actually use, partner/supplier pages,
    and any place your product already belongs (launch platforms, tools you
    integrate with). Then one page worth citing — a guide, a checklist, a
    free tool, original numbers. Then tell the people who would cite it.
    (scienceofapps.com, updated 20 Nov 2026; launchranked.com;
    marketeer.pro; gpsites.io.)
  - A useful first milestone quoted in the guides is 10–20 relevant links
    from different websites, and 60–90 days before consistent movement
    shows. Treat both as guide authors' rules of thumb, not Google's.
    (bloggingaura.com.)
  - What not to do: Google's spam policies name buying links to rank,
    excessive link swaps and automated link building as link spam. Any paid
    placement must be marked so search engines know it is paid.
    (marketeer.pro; scienceofapps.com; bloggingaura.com.)
  - Check progress free in Search Console's Links report: top linking sites,
    most linked pages, most common link text. (launchranked.com;
    marketeer.pro.)
- **Gap in our articles:** article 07 covers links that help and hurt, but
  it is written for a site that already has something to link to. No article
  speaks to the zero-link starting point — the "owed links" first week.
  This article should be the practical companion to 07.

### 7. "Google shows a different title than the one I wrote" — why titles get rewritten

- **The real question behind it:** "I wrote a title for my homepage. Google
  shows something else. Did I do it wrong — and can I make it stop?"
- **Why it ranks seventh:** owners check their own search result the moment
  they appear, and the first thing they notice is that the headline is not
  theirs. It is a small, concrete, fixable surprise — the kind of question
  that gets asked again and again because the answer is not obvious.
- **Verified facts for the Writer:**
  - Google builds the headline (title link) from several sources: the
    `<title>` element, the main visual title on the page, headings such as
    `<h1>`, the `og:title` tag, other large prominent text, anchor text, and
    WebSite structured data. The title element is used for the large
    majority of results — about 87% after Google's 2021 change — but it is
    not guaranteed. (Google Search Central, via launchscaler.com,
    hydrogenseo.com, makeitflow.si.)
  - Google rewrites when it decides the title does not describe the page
    well. The patterns it names: half-empty titles (a template variable
    came back blank, leaving "| Site Name"), out-of-date titles, inaccurate
    titles, the same title repeated across many pages, keyword-stuffed
    titles, and titles in a different language from the page. (Google Search
    Central, via launchscaler.com and hydrogenseo.com, Sep 2026.)
  - There is no tag that forces Google to use your title, and no way to opt
    out. The fix is to remove the reason: keep the title 50–60 characters,
    make it agree with the H1 on subject and specifics, and give every page
    its own title. (launchscaler.com; hydrogenseo.com.)
  - A cut-off title is not a rewrite: Google truncates by pixel width, not
    character count. And a rewrite is not a penalty — it does not mean the
    page ranks worse. (makeitflow.si.)
  - One widely cited study of 80,000+ titles across 2,370 sites found
    Google rewrote about 61% of titles at least partly, with 51–60
    character titles rewritten least (around 39–42%). Treat this as one
    study's finding, not Google's number. (Zyppy study, via
    aitoolsguidebook.com.)
  - New in 2026: Google confirmed in March 2026 it is testing AI-generated
    headlines in regular Search, described as a small and narrow test, with
    no publisher opt-out. (aitoolsguidebook.com, citing The Verge.)
- **Gap in our articles:** article 03 teaches owners to write a good title
  and description, but never warns them Google may show something else —
  so the first rewrite feels like a bug. A short companion article (or a
  section added to 03) closes that gap.

### 8. "Is this SEO email a scam? Should I pay someone to fix my site?"

- **The real question behind it:** "Someone emailed me saying my site has
  errors / isn't on Google / will disappear from ChatGPT unless I pay. Is
  it real? And if I do hire help, how do I not get ripped off?"
- **Why it ranks eighth:** new owners are the target. The moment a site
  goes live, cold SEO emails arrive — and the guides written for owners
  this month all lead with the same warning. It is also the question that
  decides whether an owner trusts SEO at all, including our tool.
- **Verified facts for the Writer:**
  - Google's own hiring guidance: "No one can guarantee a #1 ranking on
    Google." Be wary of firms that email you out of the blue, and of any
    provider that will not explain what it plans to do. (Google Search
    Central, "Do you need an SEO?", via y10.ai, rmcm.io, valuestreamai.com,
    sitessmith.com; read 2026-12-16.)
  - The classic pitches: guaranteed page one in 30 days; a mass email
    claiming errors on your site, naming nothing specific; a call claiming
    to be Google, warning your Maps listing will be removed unless you pay
    or read out a verification code — Google does not make unsolicited sales
    calls, and a verification code lets the caller take control of your
    profile. (y10.ai; sitessmith.com; valuestreamai.com.)
  - How the "guarantee" is faked: the seller picks the words (page one for
    a search nobody types), picks the proof (a screenshot from their own
    computer — results differ by searcher and location), or hides conditions
    in the fine print. (y10.ai; sitessmith.com.)
  - The 2026 flavour is AI panic: pay now or vanish from ChatGPT. Google's
    John Mueller is quoted as saying the stronger the urgency and the push
    of new acronyms, the more likely it is spam. Nobody controls what an AI
    assistant recommends, and OpenAI says ads do not change answers.
    (rmcm.io; valuestreamai.com.)
  - What a real provider looks like: named deliverables you can check,
    changes visible on your own website, your Google accounts in your own
    name, and reporting on calls and enquiries — not just rankings.
    (rmcm.io; valuestreamai.com.)
  - Benchmark for context, from the guides: agencies average about
    $3,209/month, freelancers about $1,350/month — a $99/month retainer
    cannot fund real work. Treat as industry-guide figures, not fact.
    (rmcm.io.)
- **Gap in our articles:** nothing in 01–09 warns owners about this. It is
  the trust article: the one that tells a new owner what not to pay for,
  which makes everything else we sell believable. Suggested for the "real
  mistakes" lane.

### 9. "My site was on Google and then it disappeared" — what changed?

- **The real question behind it:** "It used to show up. Now it doesn't.
  What did I (or my builder) break?"
- **Why it ranks ninth:** less common than the never-appeared question, but
  more alarming when it happens, and the guides for new sites all carry a
  section on it because owners confuse it with a penalty.
- **Verified facts for the Writer:**
  - In Search Console, open Performance and find the day the clicks dropped,
    then ask what changed on the site that week. (jwebconsultsmb.com.)
  - The usual causes: a redesign or move changed page addresses and old
    addresses now return "page not found" (404) — the fix is a 301 redirect
    from each old address to its new page, then resubmit the sitemap;
    a "hide from search engines" setting switched back on; a new robots.txt
    rule; or a password page put back up. (jwebconsultsmb.com;
    stackoptic.com.)
  - A manual action (a human reviewer at Google finding spam) or a security
    issue can also remove a site — check the Manual Actions and Security
    Issues reports in Search Console first, before changing anything.
    (marketeer.pro.)
  - Do not assume a penalty first: it is rare, and the technical causes
    above are far more common on a small site. (clementineseo.co.)
- **Gap in our articles:** 01 and 05 cover a site that never appeared.
  Nothing covers a site that appeared and then vanished, or the
  redirect-after-a-redesign fix. Short article, high reassurance value.

### 10. "How do I know if any of this is working?" — reading Search Console without panicking

- **The real question behind it:** "I set up Search Console. The numbers
  move, or don't move, and I don't know what any of it means. Am I winning?"
- **Why it ranks tenth:** it is the question owners ask a month in, once
  the first fixes are done — and it is where most give up, because they
  check daily and the data lags.
- **Verified facts for the Writer:**
  - Search Console's Performance report lists the real searches a site
    appears for, its average position, and which pages the clicks land on.
    (jwebconsultsmb.com; fifteenthmeridian.com.)
  - Impressions and clicks are different things: a page can be shown more
    and clicked less — for example when an AI Overview answers the question
    above the results. Rising impressions with falling clicks for the same
    queries is the sign to look for. (blog.kluzar.com.)
  - The reports lag by a few days and the counts jump in steps, not
    smoothly — checking every morning will only make you anxious. Check
    weekly: anything new indexed, any new errors, which search words
    brought visitors. (infoorbithub.com; wphug.com; article 05 already says
    this — the new article should show the three numbers to look at, not
    repeat the advice.)
  - The Page indexing report lists pages that are not indexed, with a
    reason for each. (digitalwiz.io; seeberger-solutions.com.)
- **Gap in our articles:** article 05 introduces Search Console and says to
  check weekly, but never shows the owner what to actually look at in the
  Performance report — impressions vs clicks vs average position — or what
  "good" looks like in month one (a handful of impressions for the business
  name is normal; see topic 2's first-hand numbers).

## Shortlist (real questions, lower frequency — for later cycles)

- **"Do I need a blog, and what should I write first?"** Owners ask whether
  a five-page site is enough. The guides agree: a five-page brochure site
  gives Google very little to show for very few searches, and the first
  pages to write are the exact questions buyers ask before they buy —
  comparisons, pricing explained, and narrow questions big sites ignore.
  (brahmweb.com; rushilo.com; rctrl.com.) Partly covered by article 06
  (words people search for); a "first five pages" article would be the
  practical version.
- **"Why does nobody click even when Google shows me?"** Indexed but
  invisible: AI Overviews answering above the results, and pages whose
  titles say nothing. Covered in part by topics 7 and 10; keep as a
  follow-up, not a first-cycle article.

## What this means for the Writers

- Write topics 1–5 first: they are the questions a brand-new owner asks in
  their first month, in order, and they form a path (diagnose → wait
  honestly → fix the stuck pages → do the first month's jobs → get on Maps).
- Topics 6–8 next: first links, title rewrites, and the scam email — the
  three questions that arrive once the owner is visible.
- Topics 9–10 last: the disappearance check and the "is it working" read —
  for owners a month or two in.
- Every article should end the way 01–09 do: one concrete thing to try, and
  "Try it on your site" with the SEO Quick Check audit.

---

## Review notes: articles 01–05 (accuracy and freshness, checked 2026-12-16)

Read in full against Google Search Central's SEO Starter Guide and the
fresh sources above. Overall verdict: **accurate and fresh. No errors that
change what an owner should do.** Four small gaps and one wording nit below.
Nothing here needs a rewrite — the fixes are one-sentence additions.

### 01 — How Google finds your website — PASS, with one missing caveat

- Correct throughout: crawl → index → serve; links as the main discovery
  path; sitemap secondary; noindex / robots.txt / password as blockers;
  "wait a few weeks" and "no secrets that automatically rank a site first"
  both match Google's own wording.
- **Missing caveat:** the `site:` check is presented as decisive ("If
  results appear, you are in the index"). It is a good quick check, but
  Google says it does not necessarily return every indexed URL, and its
  counts can be far off. Add one sentence: the `site:` search is a rough
  hint; Search Console's URL Inspection is the definite answer.
  (Source: blog.kluzar.com citing Google's help; primarydm.com.)

### 02 — How your score works — PASS

- The numbers check out against the tool: 53/14/18/15 adds to 100, the
  sample is 60/100 Grade C, the two free fixes are +6 and +8 (about +14,
  60 to about 74). "Google does not publish a score for your site" is
  correct, and "a check the tool cannot run carries no points and takes
  none away" matches the tool's honest "not measured" handling of
  real-visitor speed.
- No factual fix needed. One style note: "A site at 74 with clear, honest
  pages will do better than a site at 95 that reads like it was written for
  a machine" is advice, not a measured fact — it reads fine as advice, but
  the Writers should not quote it elsewhere as a finding.

### 03 — Your title and description — PASS, with one missing warning

- Correct: title as the blue headline, unique per page, around 50–60
  characters, most important words first; description as the invitation
  that earns the click, not a ranking lever; keyword repetition treated as
  spam. All match Google's guidance.
- **Missing warning:** the article never says Google may show a different
  title than the one the owner wrote. That is the first surprise owners
  meet (see topic 7 above), and without the warning it reads like a bug.
  Add one sentence pointing to the new title-rewrite article.

### 04 — Headings — PASS

- Correct: one H1, H2s for sections, H3s inside them; "Google does not
  count them looking for a perfect total" and "no ideal number" both match
  Google's own statements. The screen-reader point is correct and worth
  keeping. No fix needed.

### 05 — Search Console and your sitemap — PASS, with two small nits

- Correct: Search Console is free; URL Inspection shows whether a page is
  indexed and which version Google picked; sitemap optional and secondary
  to links; robots.txt as the classic accidental block; weekly checks, not
  daily, because data lags.
- **Nit 1:** "It reports crawl errors, pages Google couldn't read, and
  problems with how your site works on phones." Google retired its
  Mobile-Friendly Test and the Mobile Usability report on 1 December 2023
  (learn/sources.md section 8). The sentence is vague enough not to be
  wrong, but it should name the Core Web Vitals report instead of implying
  a phone-usability report still exists.
- **Nit 2 (gap, not error):** the article tells owners to open Search
  Console but never names the two statuses they will actually see —
  "Crawled – currently not indexed" and "Discovered – currently not
  indexed" — or what each one means. That is topic 3 above; article 05
  should link to it once written.
- **Verification note:** the Domain property vs URL-prefix property
  explanation is correct as written.

## Sources used (all read 2026-12-16)

- Google Search Central — SEO Starter Guide; Page indexing report help;
  "Do you need an SEO?" — via the guides below and learn/sources.md.
- jwebconsultsmb.com — Why Is My Website Not Showing Up on Google? 9 Fixes
  (updated 5 days ago)
- stackoptic.com — Website Not Showing Up on Google? 12 Fixes
- digitalwiz.io — Why Is My New Website Not Showing Up on Google?
- marketeer.pro — Why is my site not showing up on Google?
- fifteenthmeridian.com — Why Is My Website Not Showing Up on Google?
  9 Causes, Fixed
- primarydm.com — Why Is My Website Not Showing on Google? How to Fix It
- clementineseo.co — Why Isn't My Website Showing Up on Google?
  (last reviewed July 2026)
- blog.kluzar.com — Why Is My Website Not Showing Up on Google?
  (30 Nov 2026)
- launchrepo.dev — How long does it take Google to index a new website?
- launchscaler.com — How long does Google take to index a new website?
  (28 Sep 2026) and Why Google rewrites your title tags
- shoulu.co — How Long Does Google Take to Index a New Site? (2026)
- infoorbithub.com — How Long Does Google Take to Index a New Website?
  Our First Month (5 Dec 2026)
- theadil.me — New Website Indexing Time (Aug 2026)
- citedly.co — Crawled, Currently Not Indexed (updated 17 hours ago)
- wphug.com — Crawled - Currently Not Indexed: How to Fix It (14 Dec 2026)
- seeberger-solutions.com — Crawled, Currently Not Indexed: Causes and Fixes
- scottwilderhq.com — Crawled Currently Not Indexed on a New Site
  (12 Dec 2026)
- brahmweb.com — New Website Getting No Traffic? 30-Day Fix Plan
- rushilo.com — How to Get Traffic to a New Website Fast
- velvetfoldstudio.com — SEO basics for a new website: the first 30 days
- postbuild.ai — What to Do After Launching Your Startup (2026 Guide)
- martvis.com — Launched but No Sales? 9 Answers for New Founders
- rctrl.com — Startup SEO in the AI Search Era: A Beginner's Guide
  (quotes the r/SEO thread "In terms of SEO, what would you tackle
  first?", u/Chris-2018, 21 Aug 2026)
- support.google.com/business — Google Business Profile Community thread,
  "Google business profile not showing"
- sunndeck.com — Business Not Showing Up on Google? Profile Fixes
  (4 Dec 2026, updated 9 Dec 2026)
- buildrok.com — Why is my business not showing on Google Maps?
  (15 Dec 2026)
- untweeps.com — Google Business Profile not showing up: how to find the
  real cause
- scienceofapps.com — How to Get Backlinks for a New Website (2027)
  (updated 20 Nov 2026)
- launchranked.com — How to get backlinks for a new startup, step by step
- marketeer.pro — How to get backlinks for a new website
- gpsites.io — How to Get Backlinks for a New Website: 90-Day Plan
  (last reviewed 13 Dec 2026)
- bloggingaura.com — How to Get Backlinks for a New Website: A Beginner's
  Guide
- hydrogenseo.com — Google Rewrites My Title Tag (30 Sep 2026)
- aitoolsguidebook.com — Google Rewrote My Title in Search
- makeitflow.si — Google Rewriting Title Tags: Causes and Fixes
- y10.ai — SEO scams: red flags and how to avoid predatory agencies
- rmcm.io — SEO Scams and Red Flags: How to Vet an SEO Provider
- sitessmith.com — SEO scams: offers small business owners should ignore
- valuestreamai.com — Is SEO a Scam? How to Spot the Junk (2026)
- Social search (Facebook, Instagram, Threads), 2026-12-16 — reels on
  launching a site to zero visitors; r/seogrowth thread on ranking without
  backlinks via an Edward Sturm reel (7 Nov 2026).
