# Learn — Source Notes for the Writer

Researched 2026-12-16. Purpose: raw material for the free SEO learning articles.
Everything below is written in my own words — no copied text, headings or examples
from the sources. Where a source does not state something, I say so.

Audience for the articles: a small-business owner who just launched a website
and gets zero traffic. Plain English, beginner to professional, in that order.

---

## 1. Google Search Central — SEO Starter Guide: The Basics

URL: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
(Read in full, 2026-12-16. This is Google's own documentation — the primary source;
where it disagrees with other sources, it wins.)

- SEO means helping search engines understand your content, and helping people
  decide to visit your site from a search result. It is not a trick to rank first.
- Google says plainly there are no secrets that automatically rank a site first.
  Following its Search Essentials makes a site *eligible* to appear; SEO is the
  work of improving how well it shows up after that.
- How Google works, in three stages: crawling (programs called crawlers explore
  the web constantly, mostly by following links), indexing (Google analyses the
  page and stores it), serving (for a search, Google picks the most relevant
  indexed pages). Most sites are found and added automatically — usually you
  only need to publish your site on the web.
- Timing: some changes show in hours, others take months. Wait a few weeks
  before judging whether a change helped. Not every change produces a visible
  effect.
- Check first whether Google already found you: search `site:yourwebsite.com`.
  If results appear, you are in the index. If not, check for technical blockers
  before doing anything else.
- Google mainly finds pages through links from pages it already crawled. Other
  sites linking to you happens naturally over time, and you can encourage it by
  promoting your site. A sitemap (a file listing the URLs you care about) is
  optional and secondary — focus first on people knowing about your site. Some
  site builders create a sitemap automatically.
- Google should see the page the same way a visitor does. If your site hides
  CSS or JavaScript from the crawler, Google may not understand the page, and it
  may not show up or rank well. Check this with the URL Inspection Tool in
  Search Console.
- If you do not want a page in search results, you can opt out: a `noindex` tag,
  robots rules, or a password. (Blocking a whole site or a folder is covered in
  Google's separate guide on keeping content out of results.)
- Organise the site logically so people and search engines can see how pages
  relate. You do not need to rebuild an existing site for this — search engines
  will usually understand your pages as they are.
- URLs: use words people can read; parts of the URL can appear as breadcrumbs
  in results. A URL of random characters is less helpful. Grouping similar pages
  in folders (directories) helps Google learn how often each section changes,
  which matters mainly for very large sites (thousands of URLs).
- Duplicate content: the same content under several URLs is not a rule
  violation, but it wastes crawling effort and confuses visitors. Google picks
  one version (the canonical) to show. You can point Google at your preferred
  version with a redirect or a canonical link tag — but Google will usually
  work it out on its own.
- Content is the biggest lever in the guide. Good content is: easy to read and
  well organised (short paragraphs, headings to help people navigate); unique
  (written by you, not copied or rehashed); up to date (revisit old pages,
  update or delete them); helpful, reliable and written for people first
  (expert or experienced sources help readers trust it).
- Keywords: think about the words your readers would actually type — an expert
  and a beginner search differently for the same thing. But do not worry about
  covering every variation: Google's language matching is sophisticated enough
  to connect your page to many queries even without the exact words.
- Do not distract readers with ads or pop-up pages that block the content.
- Links: the vast majority of new pages Google finds each day are found through
  links, so links are how pages get discovered. Link to other pages on your own
  site and to relevant pages elsewhere when it helps the reader or backs up
  what you wrote. Anchor text (the clickable words) should describe where the
  link goes. Only link to outside pages you trust; if you cannot trust one and
  still want to link, mark it `nofollow` so search engines do not associate
  your site with it. Links posted by your own visitors (comments, forums)
  should get `nofollow` automatically.
- Titles: the title link is the headline in the search result. Google builds it
  from the page's `<title>` text and sometimes from headings on the page. A good
  title is unique to the page, clear, concise and accurate — it can include the
  business name, the location, and what the page offers.
- Descriptions: the snippet under the title usually comes from the page's own
  content, sometimes from the meta description tag. A good meta description is
  a short (one or two sentences), unique summary of the page with its most
  relevant points.
- Images: people search visually, and images can be how someone finds your site
  for the first time. Use sharp, clear images placed near text that is relevant
  to them — nearby text helps Google understand what the image shows. Add
  descriptive alt text: a short piece of text explaining the image and how it
  relates to your content. It helps search engines understand the image and is
  also read out to people who cannot see it.
- Videos: the same ideas apply — good video, on its own page, near relevant
  text, with a descriptive title and description.
- Promotion helps discovery: social media, community involvement, advertising,
  word of mouth, and putting your URL on business cards and other offline
  material. Overdoing promotion can backfire — people get tired of it and
  search engines may read some tactics as manipulation.
- Things Google says NOT to focus on: the meta keywords tag (Google has not
  used it since 2009); keyword stuffing (repeating words over and over is
  against spam rules and tiring to read); keywords in the domain name or URL
  (hardly any ranking effect beyond breadcrumbs — pick a domain that is good
  for your business); a magic word count (content length alone does not matter
  for ranking — there is no minimum or maximum, though more varied words give
  more chances to match searches); subdomains vs subdirectories (a business
  choice, not an SEO rule); PageRank (one signal among many, not the whole
  story); a "duplicate content penalty" (there is none — copying *others'*
  content is the problem, not having your own content on two URLs); the exact
  number and order of headings (good order helps screen readers, but Google
  does not depend on it and there is no ideal count); E-E-A-T as a ranking
  factor (Google says it is not one).
- Next steps Google points to: set up Search Console (free) to watch how your
  site performs in Google Search; keep maintaining the site over time; add valid
  structured data if you want to be eligible for special result features such as
  review stars or carousels (eligibility only — Google decides whether to show
  them).

## 2. Moz — Beginner's Guide to SEO

URL: not verified in this session. The guide lives on moz.com under "Learn SEO"
(visit moz.com and follow Learn SEO → The Beginner's Guide to SEO). Do not
publish a guessed URL. Notes below are from the guide's published chapter
structure and from summaries of its content checked 2026-12-16.
(Structure: SEO 101; How Search Engines Work — crawling, indexing, ranking;
Keyword Research; On-Page SEO; Technical SEO; Link Building & Establishing
Authority; Measuring & Tracking SEO Success; Glossary.)

- The guide's working order for a new site, bottom to top (its "hierarchy of
  SEO needs"): first make sure crawlers can reach and read your site; then
  write content that answers the searcher's question; then use keywords to
  attract searchers; then give a good user experience including fast loading;
  then create content worth sharing and linking to; then write titles, URLs
  and descriptions that earn clicks; then add snippet/schema markup so results
  stand out.
- How search engines work: crawling (bots, also called spiders, discover new
  and updated pages), indexing (found content is stored and organised), ranking
  (relevance and authority decide the order). Every page should be reachable by
  at least one link.
- Keywords: the bridge between what people type and your pages. Start by
  brainstorming the topics your audience cares about, then use a keyword tool
  (Moz's Keyword Explorer, Google Keyword Planner, or similar) to find
  high-traffic, low-competition words. Group keywords by shared intent and give
  each group one page — do not build a separate page for every near-identical
  phrase.
- On-page: title tags should carry the main keyword, near the start, and stay
  around 50–60 characters so they are not cut off in results. Meta descriptions
  should be short, unique and written to earn the click. Headings (H1, H2, H3)
  organise the page like chapters: one H1 as the main title, H2s for major
  sections, H3s inside those. Content must be high quality, answer the intent,
  and be original. Images need descriptive file names and alt text. Internal
  links connect related pages, guide visitors, and pass authority from strong
  pages to newer ones.
- Technical: fast pages and mobile-friendly pages are favoured. Google uses
  mobile-first indexing — it reads the mobile version of a site first — so a
  responsive design (same page, laid out to fit the screen) is the baseline.
- Off-page: backlinks from reputable sites act as votes of confidence. Earn
  them by creating content worth linking to, writing guest posts for reputable
  sites in your field, and being active where your audience is. Quality beats
  quantity: one link from a respected site in your topic matters more than many
  from unrelated or low-trust sites. Do not buy low-quality backlinks.
- Local SEO: claim and complete your Google Business Profile with accurate
  contact details, hours and services; use location-specific words in your
  content; ask happy customers for reviews; keep your name, address and phone
  number identical everywhere they appear online.
- Measuring: track what matters — rankings for your target keywords, organic
  traffic, and backlinks. Moz's own authority scores (Domain Authority and Page
  Authority, 0–100) are predictions of how likely a site or page is to rank,
  based mainly on its link profile — they are Moz's scores, not Google's.
- The guide's own warning: SEO is ongoing. The longer you do it well, the
  better your chances over time.

## 3. Ahrefs Blog — SEO Basics & SEO Tips

URLs:
- https://ahrefs.com/seo/seo-basics (SEO Basics for Beginners)
- https://ahrefs.com/blog/seo-tips/ (20 Easy SEO Tips, updated Dec 2026)

- SEO in five steps: keyword research (find what people search and what they
  ask AI assistants); content creation (helpful, trustworthy, in-depth);
  on-page SEO and structure (clear, scannable, machine-readable — good
  formatting, internal links, structured data); links and mentions (backlinks,
  brand mentions, reviews, citations); technical SEO (help search engines and
  AI assistants find, crawl and index your content; keep the site fast and
  mobile-friendly).
- Start with the basics before anything fancy: a good domain name (your company
  name, short, memorable, no hyphens), a sensible website platform, good
  hosting, a positive user experience, and a logical site structure with clear,
  descriptive URL slugs (the article title as the slug is a good default).
- Keyword research: check search volume (how many searches), difficulty (how
  hard it may be to rank), and traffic potential (how much traffic the top
  result might get). For a new site, target low-competition keywords: if pages
  from sites like yours sit in the top five with few backlinks, the keyword is
  usually winnable.
- On-page checklist per page: main keyword in the title; keyword or a close
  variation in the H1; answer the search intent in the first few lines;
  subheadings that break the topic into digestible chunks; body copy that
  answers the question better than competing pages. Images: meaningful file
  names, descriptive alt text, compressed so they load fast.
- Internal links pass authority: a page with strong links can lift the pages it
  links to. Find pages that already have authority and link from them to the
  pages that need it. When you publish something new, go back to two or three
  older relevant articles and add links to the new one.
- Content: one strong page can rank for dozens or hundreds of related queries
  if it covers the topic well. Match the search intent (what the searcher
  actually wants: to learn, to buy, to find a place). Keep content fresh —
  refresh outdated pages rather than only publishing new ones. Combine pages
  that say almost the same thing into one stronger page with a redirect.
- Titles: craft them to earn the click — clear, specific, useful. FAQ sections
  on a page can help it rank for longer, more specific questions. Short, concise
  URLs beat long ones.
- Backlinks: fix pages that have broken backlinks pointing at them (links from
  other sites to a page that no longer exists). Earn new ones by creating
  original research or statistics, definitive guides, and free tools — things
  other sites want to reference. The "skyscraper" approach: find content with
  many backlinks, make something better, then ask the sites linking to the old
  piece to link to yours instead.
- Speed: Core Web Vitals are the site-speed measurements Google uses as part of
  its page-experience signals. The three are: LCP (Largest Contentful Paint —
  how fast the main content appears; under 2.5 seconds is good), INP
  (Interaction to Next Paint — how fast the page reacts to a tap or click;
  under 200 ms is good; it replaced the old FID metric in March 2024), and CLS
  (Cumulative Layout Shift — how much the page jumps while loading; 0.1 or less
  is good). INP is the most commonly failed one.
- Tracking: watch your rankings, your traffic, and which pages earn links.
  Share of voice (how visible your brand is across your keywords) is a useful
  summary number. Ahrefs' free tools for your own verified site include a site
  audit and a backlink checker; the paid tools add keyword research, rank
  tracking and competitor research.
- AI visibility: Ahrefs now also tracks brand visibility in AI answers
  (its Brand Radar). The beginner guide frames SEO as visibility across search
  engines *and* AI assistants, not just clicks from Google.

## 4. Backlinko — SEO guides & Link Building

URLs:
- https://backlinko.com/link-building (Link Building for SEO, updated Oct 2026)
- https://backlinko.com/hub/seo/moz-pro (Moz Pro guide — general SEO reference)
  Backlinko's main SEO hub pages were summarised from its published guides
  and from third-party summaries checked 2026-12-16.

- Keyword research is about intent, not just popularity: find the words where
  you can give the best answer. Long-tail keywords (phrases of three or more
  words) are usually the realistic target for a small site — less competition,
  clearer intent.
- On-page: title tag under 60 characters with the main keyword near the start;
  headings H1/H2/H3 to break content into a logical hierarchy; internal links
  to related content; meta description under about 155 characters with the main
  keyword, written to entice the click.
- Content quality: create "linkable" content — resources other sites naturally
  want to link to. The formats that work: definitive guides that cover a topic
  exhaustively; original research, surveys or case studies with fresh data;
  step-by-step how-to tutorials; visual assets such as charts and infographics.
  Evergreen content (useful long after publishing) keeps earning links and
  visits. Aim for depth over word count alone — a focused article beats a long
  repetitive one — and use images, infographics and video to keep people
  engaged.
- Backlinks: links from other sites are still a ranking factor, and they also
  reinforce trust — they show that others in your field value your content.
  Quality over quantity: one link from a trusted, relevant source outweighs
  many weak ones. Practical ways to earn them: guest posting on reputable sites
  in your niche; broken-link building (find a broken link on another site in
  your field and offer your content as the replacement); creating original
  research with quotable statistics; publishing free tools.
- In 2026, Backlinko's advice adds brand mentions to link building: unlinked
  mentions of your brand and co-citations (your brand named alongside others)
  can also influence how often a brand appears in AI answers. The winning
  content is now described as "PR-grade" — data-driven, quotable, pitched to
  real people.
- Speed and mobile: increase loading speed, especially on phones; use schema
  markup so search results can show extra detail. Monitor performance,
  indexing and Core Web Vitals in Google Search Console.
- AI visibility: optimise for AI answers by answering questions clearly,
  structuring content well, and building a recognisable brand presence across
  the web. Measure whether your brand and content appear in AI Overviews and
  chat-based assistants, not just in classic rankings.

## 5. Semrush Blog — How to Start SEO as a Beginner

URL: https://www.semrush.com/blog/how-can-i-start-seo-as-a-beginner/

- Semrush's beginner order of work: (1) learn how search engines work — how
  they find, index and rank pages; (2) do keyword research — start with a few
  relevant keywords that match what your site is mainly about; (3) create
  helpful content — useful, easy to read, answering likely questions and solving
  real problems; (4) optimise on-page details — meta titles, meta descriptions,
  headings and image alt tags; (5) check technical health — fast loading, works
  well on mobile, well structured, easy for search engines to reach; (6) earn
  quality backlinks from reputable sites by producing content worth sharing;
  (7) monitor and adjust with free tools such as Google Search Console and
  Google Analytics.
- SEO splits into three types: on-page (work on your own pages to make them
  relevant and understandable — titles, content, structure); technical (making
  the site easy to crawl and index); off-page (everything outside the site that
  builds visibility — backlinks, reviews, mentions from credible sources).
- As you add quality content and refine your approach over time, search engines
  discover the site, recognise its value and reward it with better rankings.
  (Semrush's own framing: the work compounds; there is no instant result.)
- Semrush's research angle worth noting for the articles: visitors who arrive
  from AI search convert at a much higher rate than regular organic visitors in
  their studies, and the sources AI tools cite most often are community and
  reference platforms (forums, LinkedIn, YouTube, Wikipedia-style references).
  Treat both as Semrush's own findings, not as Google statements.

## 6. Search Engine Journal — Learn SEO: A Blueprint From Beginner To Advanced

URL: https://www.searchenginejournal.com/seo/learn-seo/

- SEJ's blueprint covers, in order: how search engines work and what influences
  rankings; keyword research; on-page optimisation; high-quality relevant
  content; link building for authority and referral traffic; analytics and
  tools such as Google Search Console.
- How search engines work: three primary functions — crawling, indexing and
  ranking — used to discover and evaluate web content. (SEJ publishes a
  separate free ebook on how search engines work for readers who want more.)
- Ranking factors fall into groups: content quality and relevance; on-page
  optimisation; links and authority; technical factors. SEJ publishes a
  separate ranking-factors ebook; the exact weighting of factors is not
  published by Google, so any list is a grouping, not a formula.
- Basic technical SEO areas SEJ names: crawlability and indexation, site
  structure, speed, mobile-friendliness, and security (HTTPS). SEJ also
  publishes a technical SEO audit workbook for readers who want a checklist.
- Keyword research process: find the words and phrases your audience uses when
  searching for products, services or information related to your site, then
  judge which are worth targeting.
- Link building: SEJ's framing is that content and link building are the two
  primary components of SEO, and Google's major algorithm systems work together
  most when both are done well and legitimately. Local SEO and paid search
  benefit from the same niche keywords and backlinks.
- SEJ's useful angle for our articles: it is the only guide in this set that
  goes beyond basics into campaigns — recovering from penalties, measuring
  conversion rates, and using newsletters and online communities. Beginners
  should skip those chapters until the basics are in place.
- SEJ also publishes dedicated guides on mobile SEO, image SEO (12 tips),
  local SEO best practices, and a complete Google Search Console guide — all
  usable as deeper reading links for the articles.

## 7. Local SEO basics (cross-source — Google Business Profile help + Semrush/Local guides)

URLs:
- Google's local ranking help: search "Tips to Improve Your Local Ranking on
  Google" on Google Business Profile Help (google.com/business). No direct URL
  verified in this session — do not publish a guessed one.
- https://www.semrush.com/blog/how-can-i-start-seo-as-a-beginner/ (Semrush
  beginner guide, covers local steps in brief)

- Google ranks local results on three factors, in its own words: relevance
  (how well the profile matches the search), distance (how far the business is
  from the searcher, or from the place named in the search), and prominence /
  popularity (how well known the business is — links, citations and reviews
  count). There is no way to pay for a better local position.
- The Google Business Profile is the starting point — it is what appears on
  the map and in local results, and no website can replace it. First verify
  ownership (video verification is now common). Then keep the information
  complete and accurate: real business name exactly as on the sign and website
  (adding keywords to the name breaks Google's rules and can get the profile
  suspended), full address if customers come to you, hours including holiday
  hours, primary category (the strongest relevance signal — pick the most
  specific one that fits your main service) plus only the secondary categories
  you genuinely serve, services and products listed, photos and videos added
  regularly.
- Reviews feed prominence: Google says more reviews and positive ratings can
  help local ranking. The only legitimate way to get them is to ask satisfied
  customers after the service. Reply to reviews — all of them, not just the
  good ones. Never buy reviews or write fake ones.
- Keep your name, address and phone number identical everywhere they appear
  (your site, directories, social profiles). These matching mentions are called
  citations, and inconsistency weakens trust.
- Service-area businesses (plumbers, cleaners, anyone working from a van):
  hide the home address and list the areas actually served.
- On the website itself, local SEO means: location pages for the places you
  serve, the town or city named naturally in titles and content, and
  LocalBusiness structured data (name and address are the two required pieces)
  so Google can read who you are, where you are and when you are open.
- Practitioner surveys (Whitespark's 2026 Local Search Ranking Factors, 47
  practitioners scoring 187 factors) rank the primary category first, distance
  second, and keywords in the business name third — but note that the third
  one breaks Google's rules, so the articles must not recommend it. Treat all
  survey weightings as informed opinion, not Google's formula.

## 8. Mobile + speed (cross-source — Google web.dev / Search Central + Ahrefs)

- Google uses the mobile version of a site, crawled with its smartphone
  crawler, for indexing and ranking (mobile-first indexing). A separate mobile
  version is not required to be included in results, but Google very strongly
  recommends one, and recommends responsive design: the same HTML on the same
  URL, laid out to fit the screen. It is the easiest pattern to build and
  maintain.
- The mobile page must have the same content as the desktop page: same text,
  same images with alt text, same headings, same structured data. Do not hide
  main content behind taps or swipes a crawler will not perform. Text must be
  readable without zooming, tap targets must not be tiny.
- Core Web Vitals are three measurements of real visits (not lab tests):
  LCP — loading, time until the biggest thing in view appears; good is 2.5
  seconds or less, poor is over 4 seconds. INP — responsiveness, how fast the
  page reacts to a tap, click or type; good is 200 ms or less, poor is over
  500 ms. CLS — stability, how much the page jumps while loading; good is 0.1
  or less, poor is over 0.25. A page passes when at least 75% of visits are
  good, judged separately for mobile and desktop. INP replaced FID in March
  2024 — any guide still talking about FID is out of date.
- Speed is a floor, not a race, and not a guarantee: Google says it always tries
  to show the most relevant content even if the page experience is not great.
  Between two similar pages, the faster, more usable one has the edge — and is
  far more likely to turn a visit into a call or a sale.
- Common fixes on small-business sites: oversized images (a 4,000-pixel phone
  photo shown in a 400-pixel slot — resize to the size shown, use WebP or
  AVIF); the main image at the top should load first (do not lazy-load it —
  lazy-load images further down instead); heavy scripts and embeds; no reserved
  space for images and banners (which causes the jumping); serving the whole
  site over HTTPS with HTTP redirected to it.
- How to test, free: PageSpeed Insights (real visitor data plus a lab test,
  mobile and desktop tabs separate); the Core Web Vitals report in Search
  Console; and a real phone on real mobile data. Google's old Mobile-Friendly
  Test and the Mobile Usability report were retired on 1 December 2023 — do not
  tell readers to use them.

## 9. Sitemaps & Search Console (cross-source — Google Search Central + Semrush + Ahrefs)

- A sitemap is a file listing the URLs you care about, so Google can find them.
  It is optional — links are the main way Google discovers pages — and some
  site builders create one automatically. Submit it in Search Console.
- Search Console is Google's free tool for site owners. What it does: shows
  whether a page is indexed and which canonical version Google picked (URL
  Inspection tool); shows the queries bringing clicks and the pages they land
  on; reports crawl errors, mobile usability and Core Web Vitals; lets you
  submit a sitemap and a robots.txt check. Set it up as a Domain property
  (verified with a DNS record) or a URL-prefix property.
- robots.txt is the file that tells crawlers which parts of the site they may
  fetch. A wrong rule left over from building the site is a classic reason a
  new site is invisible. (Our tool already checks this — Hours 17 and 21.)
- Keep a page out of search with `noindex` (meta tag or HTTP header) and protect
  private content with a password — blocking in robots.txt alone does not
  guarantee a page stays out of results.
- For ongoing SEO, the habit is: Search Console first (indexing, sitemap,
  robots.txt, canonicals), then fix the mobile version and speed, then content
  and links. Check it weekly, not daily — data lags and changes take weeks.

## 10. What AI assistants need to read a page (cross-source — Google AI guidance, Dec 2026 + vendor docs)

URLs:
- https://www.digitalvidya.com/blog/technical-geo-setup/ (technical GEO setup,
  checked against vendor docs Dec 2026)
- https://www.vandeblaak.com/blog/seo-in-het-ai-tijdperk/?lang=en (SEO in the AI
  era, sources checked against original pages 9 Dec 2026)
- https://developers.google.com/search/blog/2026/10/ai-training-control (Google Search Central Blog, 30 Oct 2026 — "Supporting a shared AI training control for websites": one shared robots.txt policy token for AI training preferences across providers, aiming for 2027; opting out via the token without naming Google-Extended is read as disallowing Google-Extended, which also removes pages from grounding in Gemini Apps)
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (Google's Guide to Optimizing for Generative AI Features on Google Search, updated 2 Dec 2026 — mythbusting section, verbatim: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them.")

- How an AI answer is made: the assistant searches an index itself, reads the
  best pages, then writes an answer and cites a few of them. This is called
  retrieval-augmented generation (Google calls it grounding). To be chosen, a
  page must pass three gates: access (the AI product's search crawler is
  allowed to fetch it), index (the page is in the index the product searches,
  with its text in the HTML), selection (for the sub-question the model asks,
  your page gives a better answer than the other candidates).
- Access: each company runs separate crawlers for search, training and
  user-triggered fetches, and each robots.txt rule works independently.
  Search crawlers that build the index AI answers use: OAI-SearchBot (ChatGPT
  search), Claude-SearchBot, PerplexityBot. Training crawlers: GPTBot,
  ClaudeBot, Google-Extended (Gemini training and grounding only — blocking it
  does not affect Google Search ranking). User fetchers that visit a page on
  demand when someone asks: ChatGPT-User, Claude-User, Perplexity-User.
  Blocking a training crawler is a separate business choice from blocking a
  search crawler — a site can refuse to be training data and still want to be
  quoted in answers.
- Index: the page must be indexed and eligible to show with a snippet to appear
  in Google AI Overviews and AI Mode. Key text must be in the HTML the server
  sends, not only after JavaScript runs — search crawlers and user fetchers
  read the served HTML without running JavaScript (Googlebot renders JavaScript
  later, and time-boxed). Content that only appears after a script runs may be
  invisible to them.
- Selection: the ordinary quality rules decide — specific facts, numbers and
  sources, and a reputation beyond your own site. AI tools cite community and
  reference platforms heavily in Semrush's studies (forums, LinkedIn, YouTube,
  Wikipedia-style references).
- llms.txt: a Markdown file at the site root (example.com/llms.txt) that lists
  the site's key pages for AI tools. Proposed by Jeremy Howard in September
  2024; it is a community proposal, not a web standard. Google Search ignores
  it — Google's own AI guide says creating llms.txt or special markup neither
  helps nor harms Google Search. Only some AI tools and agents read it. It
  replaces neither robots.txt nor the sitemap: robots.txt controls access,
  sitemap.xml lists URLs to discover, llms.txt suggests which pages an AI tool
  should read first.
- Structured data: Google says the same structured-data rules apply — valid
  markup makes a page eligible for special results, never guaranteed. Special
  AI-only markup does nothing for Google. (Our tool already checks JSON-LD
  validity — Hour 22.)
- What to tell readers in plain words: let the AI search crawlers in
  (robots.txt), keep your facts in the plain HTML, answer questions directly
  with specific facts and numbers, and build mentions of your business beyond
  your own site. Do not buy "AI optimisation" that promises a special file or
  special markup will get you cited — there is no such shortcut.

## 11. AI answer consistency — how often assistants name the same business (for article 20)

URLs:
- https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/ (SparkToro/Gumshoe original, published January 2026)
- https://promptwatch.com/glossary/ai-answer-volatility (PromptWatch glossary, summarises SparkToro/Gumshoe, Gumshoe's follow-up estimate and First Page Digital; updated 15 Nov 2026)
- https://geoaura.world/blog/chatgpt-search-vs-perplexity-citations (GeoAura comparison, reports the ~11% overlap with its source and date)
- https://rctrl.com/blog/do-ai-engines-cite-the-same-sources (rctrl guide, tables the overlap studies including Profound)

- **SparkToro and Gumshoe, Nov–Dec 2025 (published January 2026):** 600 volunteers ran 12 brand-recommendation prompts through ChatGPT, Claude and Google's AI Overviews/AI Mode a combined 2,961 times. The chance of ChatGPT or Google's AI returning the same list of brands twice was less than 1 in 100; the same list in the same order, less than 1 in 1,000. Gumshoe's follow-up estimated one prompt on one model needs about 100 runs to pin visibility within ±10 points, and about 400 runs for ±5. Caveats the authors state themselves: not peer-reviewed, the authors are not professional researchers, and Gumshoe sells AI tracking (disclosed).
- **First Page Digital, 9 Oct–7 Nov 2026:** tracked 2,549 Singapore questions daily; ChatGPT cited only about half of the previous day's sites for the same question, while over the month a typical question drew on 43 different sites against about 6 on any one day. Reported in the PromptWatch glossary above.
- **ChatGPT–Perplexity citation overlap, about 11%:** Profound's analysis of 100,000 prompts (2025) found about 11% of cited domains shared between ChatGPT and Perplexity; 5W's State of AI Citations 2026 (680M+ tracked citations) estimates the same ~11%; GeoAura's comparison reports ≈11% from 161,286 prompts (July 2026). Hour-15 research cited Zian for the same figure. The overlap studies come from companies that sell AI tracking — read them as evidence to weigh, not settled fact — but the direction is consistent across all of them: checking one assistant tells you about one assistant.

---

## 12. December 2026 core update (for article 22)

URLs:
- https://www.searchenginejournal.com/google-december-2026-core-update-rollout/601825/ (Search Engine Journal, Matt G. Southern, 16 December 2026 — quotes the Search Status Dashboard entry verbatim)
- https://www.seroundtable.com/google-december-2026-core-update-42666.html (Search Engine Roundtable, 16 December 2026)
- Google Search Status Dashboard, ranking release history — the release entry itself (posted 16 December 2026, 8:35 a.m. PT) and the 24 November 2026 preannouncement. No direct link kept here; find it via the dashboard, do not guess a URL.

- **Released 2 December 2026, confirmed 16 December 2026.** Google's dashboard entry, posted 16 December at 8:35 a.m. PT: "Released the December 2026 core update on December 2, 2026. This core update applies to all locations and languages where Google Search is available. Our guidance about general core updates applies. The rollout may take up to 3 weeks to complete." A rollout running the full three weeks finishes around 23 December.
- **Fourth core update of 2026** (after March, May and November), per Search Engine Journal.
- **What it focuses on** — the 24 November 2026 preannouncement: "multiple improvements to how our systems understand and rank relevant content (including for longer and more complex questions), as well as improving personalized results for people who have personalization turned on."
- **December 2026 spam update ran inside it:** released 8 December, rollout complete 9 December (Google Search Status Dashboard, separate entry).
- **Not a penalty.** Google's core-updates guidance: a drop does not necessarily mean something is wrong with a page, and there is no single technical fix. Its example is a list of restaurants: if new restaurants open, old favourites move down the list even though nothing is wrong with them.
- **How to measure it:** Google's guidance says wait at least a full week after an update completes, then compare that week with a week before the rollout started. For this update the week before runs 25 November–1 December. Search Console custom annotations can mark 2 December, and 8–9 December for the spam update.
- **Caveat used in the article:** the comparison week covers Thanksgiving, Black Friday and Cyber Monday in the US, so a shop's numbers that week will look odd — flagged in the article, not hidden.
- **Re-checked 17 December 2026, 23:20 UTC, live from the dashboard feed (status.search.google.com/incidents.json):** still no completion entry — the December core update is still rolling out. No new dashboard entry since 16 December 16:35 UTC. Article 22 needs no date change.
- **COMPLETE — re-checked 18 December 2026, ~11:20 UTC, live from the same dashboard feed:** the December entry now has `"end": "2026-12-18T10:10:00+00:00"` and the update "The rollout was complete as of December 18, 2026", posted 10:09:53 UTC, with feedback hashtag #December2026CoreUpdate. Sixteen days from release to completion, inside the three weeks Google allowed. Articles 22 and 23 updated the same day (22: rollout finished 18 December, wait a week — to 25 December — then compare; 23: December done before January, Christmas week is now the measuring problem). Search Engine Land confirms the completion the same morning ("Google December 2026 core update rollout is now complete", 18 December 2026).

## 13. Article 13–14 traceability notes

- **Article 13 — Ahrefs ranking study, 15 May 2025:** the figures used (1.74%, 6.11%, about three in four top pages over 3 years old, average #1 page about 5 years old) come from Ahrefs' ranking study, verified live in the editor check of 16 December 2026. **Google's "Do you need an SEO?" page, updated 5 June 2026:** the old "four months to a year" range was removed from the page — verified live in the same check; the article does not quote the removed range as current advice.
- **Article 14 — indexing timings:** Gary Illyes, Barcelona, 2 October 2026 — discovery about 20 hours, indexing end to end about 1.5 hours, slowest cases weeks, months or never. Reported by three primary sources, all opened live and confirmed in the fix-up of 16 December 2026: ROAST Day 3 recap (2 Oct 2026), Search Engine Journal (4 Oct 2026), Search Engine Roundtable (5 Oct 2026). The article's "a few weeks" wording for a new site is Google's own wording from its "Get your website on Google" page, confirmed verbatim live.

---

## 14. January 2027 core update (for article 23)

URLs:
- https://www.searchenginejournal.com/google-january-2027-core-update/601905/ (Search Engine Journal, Matt G. Southern, 16 December 2026 — quotes the Search Status Dashboard entry verbatim; updated 17 December 2026)
- https://www.seroundtable.com/google-preannounces-january-2027-core-update-42786.html (Search Engine Roundtable, 16 December 2026)
- Google Search Status Dashboard, ranking release history — the preannouncement entry itself (posted 16 December 2026, 2:51 p.m. PT). No direct link kept here; find it via the dashboard, do not guess a URL.

- **Preannounced 16 December 2026, not live yet.** Google's dashboard entry: "Preannounced the January 2027 core update, which focuses on improving how our systems evaluate content, including freshness, especially when people ask longer, more complex questions. This core update applies to all locations and languages where Google Search is available, and our guidance about general core updates applies. This update is scheduled to be released in January 2027." No start date and no rollout length given; Google has not said whether the December rollout will be complete before this one starts.
- **December's rollout is still open.** Released 2 December 2026; dashboard says it may take up to 3 weeks (about 23 December). Google's Search Central account said on X on 16 December that it expects the work to finish in one to two weeks — between 23 and 30 December (reported by Search Engine Journal). Either estimate leaves December possibly unfinished when January begins.
- **Freshness is the new word.** Both the December and January entries mention longer, more complex questions; only January's mentions freshness. Google's ranking guide already describes "query deserves freshness" — newer results where appropriate, such as reviews of a newly released film. What is new is freshness named as a core-update focus.
- **Measuring problem:** Google's guidance says wait at least a full week after an update completes, then compare that week with a week before the rollout started. If December finishes 23 December, the first full week after is Christmas week; if 30 December, it runs into early January — when the January update may be starting. A clean reading of December's effect is unlikely.
- **Context (not used as a claim in the article):** Search Engine Journal notes the last core update to start in January was released 13 January 2020, and January's would be the third core update since November.
- **Re-checked 17 December 2026, 23:20 UTC, live from the dashboard feed (status.search.google.com/incidents.json):** the January 2027 entry is still a preannouncement only — "scheduled to be released in January 2027", no start, no rollout length, no `end` field. One third-party tracker (Lincoln Digital's Search Change Tracker, checked 17 December 2026) is showing the update as "started rolling out" from 16 December — that reads the incident's `begin` timestamp as a rollout start; the entry itself is a preannouncement, so the tracker is wrong. Article 23 was updated this cycle with one sentence saying so, with compensating trims to stay at 800 words.
- **Re-checked 18 December 2026, ~11:20 UTC, live from the same dashboard feed:** January entry unchanged — still only preannounced, no start date, no rollout length. December's entry now complete as of 18 December 2026 (see §12). Article 23 updated the same day: December finished 18 December, sixteen days after it started, so it is done before January begins — but the week after it is Christmas week, and if January's update starts early in the month the two windows still overlap.

## 15. How to be heard in AI search — Google, December 2026 (for article 24)

URLs:
- https://developers.google.com/search/blog/2026/12/the-ai-search-conversation (Google Search Central Blog, Danny Sullivan, 1 December 2026 — "How to be heard within the AI search conversation")
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (Google's Guide to Optimizing for Generative AI Features on Google Search, updated 2 December 2026)

- **The one sentence:** AI Overviews and AI Mode are built on the same core ranking and quality systems as regular Search, so the long-standing SEO guidance still applies. There is no separate rulebook for AI search.
- **The five tips (Google's wording, summarised):** publish unique content that shows expertise or experience; add high-quality images and video; be present on social and video platforms; take part in discussions about your field authentically; give your audience a way to follow your site through Favorites (Google merged Preferred Sources and Follows in Discover into Favorites).
- **The two numbers:** the average AI Mode search is about three times longer than a traditional search; one in five AI Mode searches globally uses voice, images or documents as the input.
- **What does not work:** the guide's verbatim mythbusting line — "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them." Creating a special format neither helps nor harms a site's place in Google Search.
- **Search Console addition:** since 1 December 2026, Search Console shows how a site's YouTube, Instagram, TikTok and X content performs in Google's generative AI features — clicks, impressions and click-through rate.
- **Timing note:** the blog post is 1 December 2026; the guide was updated 2 December 2026. Both are Google's own pages — the primary source for this article.

## 16. Builder-site visibility — the four switches (for article 25)

URLs:
- https://support.squarespace.com/hc/en-us/articles/360022365512-Controlling-who-can-access-your-site-s-pages (Squarespace Support, "Controlling who can access your site's pages", updated 16 December 2026 — re-checked live 2026-12-17; page content unchanged, Private/Password/Public table and per-page switches as cited)
- https://support.wix.com/en/article/preventing-search-engines-from-indexing-your-site (Wix Support, "Preventing search engines from indexing your site")
- Google Search Central, "Get your website on Google" — lists a login page as one of the most common reasons Google fails to read a site; a new site can take a few weeks to be noticed.
- Corroboration (opened in search, December 2026): https://figment.so/blog/website-builder-site-not-on-google (per-platform settings; Shopify new stores start private; Webflow staging indexing); https://seoaudit.software/help/fix-shopify-wix-squarespace-crawl/ (password pages, visibility, robots.txt, 403/429 from Wix protection with no setting for it); https://digitalwiz.io/blog/why-is-my-new-website-not-showing-up-on-google (leftover noindex/robots.txt/password, site: check, URL Inspection).

- **Not published:** Wix needs Publish in the editor plus a connected, primary domain; Shopify new stores start in private mode (all pages hidden from visitors and search engines); Squarespace trial sites start private by default.
- **Password / members-only:** Shopify password page; Squarespace Site Availability Private or Password (password pages hide the page from search engines); Wix pages set to members-only or password holders.
- **Indexing switched off:** Wix "Let search engines index your site"; Squarespace "Block search engine crawlers" (adds `Disallow: /` to robots.txt); WordPress "Discourage search engines from indexing this site" (Settings → Reading); Webflow staging indexing off hides the .webflow.io address. Per-page switches exist on Wix and Squarespace.
- **robots.txt block:** a `Disallow: /` line blocks the whole site; check at yoursite.com/robots.txt.
- **No switch:** platform bot protection can answer a crawler with 403/429; Wix's help notes there is no setting for it — wait and ask Google to look again.
- **After fixing:** Search Console URL Inspection + request indexing; Google says a few days after a request, a few weeks to notice a brand-new site on its own.

## 17. "Crawled – currently not indexed" — Google read the page and left it out (for article 26)

URLs:
- https://support.google.com/webmasters/answer/7440203 (Google Search Console Help, "Page indexing report" — checked live 2026-12-17)
- Google Search Central, "How Search works" — "not every page that Google processes will be indexed"; three common reasons: low-quality content, robots meta rules, site design making indexing difficult.
- Google Search Central, "Consolidating duplicate URLs" — Google groups similar pages and picks the most representative as canonical.
- Corroboration (opened in search, December 2026): https://marketeer.pro/blog/fix-crawled-currently-not-indexed (published 2026-12-11); https://findxpand.com/guides/crawled-currently-not-indexed; https://seeberger-solutions.com/crawled-currently-not-indexed/ (14 December 2026); https://citedly.co/blog/crawled-currently-not-indexed.

- **The status, Google's own words (verified verbatim live 2026-12-17):** "The page was crawled by Google but not indexed. Google doesn't index all pages across the web, so this is a common message for many sites and doesn't necessarily indicate an issue that needs attention." And: "If you see this message for important pages, use the URL Inspection tool and other tools to diagnose if there are any issues on your site that are preventing the pages from appearing."
- **Different from "Discovered":** "The page was found by Google, but not crawled yet." (same help page, verified live 2026-12-17).
- **Docs rewrite:** Google rewrote the "Crawled – currently not indexed" entry in late October 2026, adding the "doesn't necessarily indicate an issue" severity note (Search Engine Roundtable spotted the change 3 November 2026, via citedly.co).
- **Not every URL:** "Don't expect every URL on your site to be indexed. Some URLs might be duplicates or might not contain meaningful information. Just be sure that the key pages on your site are indexed." "Your goal is to get the canonical version of every important page indexed." (same help page, verified live 2026-12-17).
- **Validation:** "Validation typically takes up to about two weeks, but in some cases can take much longer" — and "Do not click Validate fix again until validation has succeeded or failed." (same help page, verified live 2026-12-17).
- **Asking again:** Google's recrawl guidance says requesting a recrawl multiple times for the same URL won't get it crawled any faster, and there is a quota on requests (via auroxatech.com, quoting Google's "Ask Google to recrawl" page).
- **Common causes (corroborated across the four guides above):** thin content (one-line product pages, location pages that differ only by city name, near-empty tag/category pages); near-duplicates (Google consolidates similar pages and picks one canonical — URL parameters, sorted/filtered views, http/https and www/non-www variants); content only visible after JavaScript runs; pages with no internal links (sitemap only).
- **Helpful-content self-check (Google's questions, via marketeer.pro):** "Does the content provide original information, reporting, research, or analysis?" / "Does the content provide substantial value when compared to other pages in search results?" / "Is this the sort of page you'd want to bookmark, share with a friend, or recommend?"

## 18. Indexed but not ranking — the two different jobs (for article 27)

URLs:
- https://support.google.com/webmasters/answer/34397 (Google Search Central, "Get your website on Google" — checked live 2026-12-16; recommends the `site:` search and says a new site can take a few weeks to be noticed)
- Ahrefs, "How Long Does It Take to Rank in Google?" by Patrick Stox, May 2025 — figures verified live in the editor check of 16 December 2026 (see §13)
- Google Search Central, core updates guidance — "a drop does not necessarily mean something is wrong with a page" (see §12)

- **The gap this article fills:** articles 14, 25 and 26 cover indexing (not found at all, builder switches, crawled-not-indexed). None covers the next question new owners ask — "Google has my pages, so why does nobody find them?" — which is ranking, not indexing. Three fresh guides published in December 2026 (azurepress.io, dev.to, devimus.com) all make the same distinction: a page that appears for its own name but not for its services is indexed and not ranking.
- **The three-test diagnosis** (`site:` search, business-name search, service-plus-place search) follows the same checks those guides and Google's own page describe. The `site:` operator caveat (it does not necessarily return every indexed URL) is Google's own, via its "Get your website on Google" page.
- **Ranking figures reused from §13, already verified live:** Ahrefs May 2025 study — 1.74% of one million new pages reached the top 10 within a year; 6.11% in a two-million-page sample with real content; nearly three quarters of top-10 pages over three years old; average #1 page about five years old. No new figures introduced.

## 19. Ranking but not clicking — AI answers take the click (for article 28)

URLs:
- https://www.advancedwebranking.com/seo/organic-ctr (Advanced Web Ranking, "Google Organic CTR by Position: 2026 Study + AI Overviews" — July 2026 figures, returned verbatim in search results this cycle)
- Pew Research Center, "Google users are less likely to click on links when an AI summary appears" (July 2025) — https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ (URL found live 2026-12-18 during article 28's Editor check; March 2025 browsing panel, 900 US adults, 8% vs 15% confirmed verbatim)
- Agarwal and Sen, randomised field experiment on AI Overviews and clicks (2026 working paper, SSRN) — URL not returned by search this cycle; find via the authors' names, do not guess
- SparkToro zero-click figure via Statute SEO's December 2026 roundup of the 2026 click studies (June 2026, 68.01% of US Google searches January–April 2026 ended without a click, up from 60.45% in 2024) — URL not returned by search this cycle; find via the title, do not guess

- **The gap this article fills:** articles 14, 25, 26 and 27 cover not being found and not ranking. None covers the next question — "I rank, so why does nobody click?" — which is the third column in the December 2026 guides (drewgarrett.org names it; helpbyexperts.com, updated 17 December, has a whole "Ranking but not clicked" section). Logged as the next-cycle candidate in blog-cycle-2026-12-18-0159.md.
- **Figures verified live this cycle (2026-12-18 ~05:25, from the AWR study page and the 2026 click-study roundups):** AWR July 2026, Google US desktop — position 1 CTR 20.02% overall, 9.69% with an AI Overview; position 2, 10.36% to 3.69%; position 3, 3.89% to 1.70%; AI Overviews on 43% of sampled desktop SERPs; 74.3% zero-click with an AI Overview vs 53.6% without. Pew Research Center, March 2025 real browsing: 8% of visits with an AI summary led to a click vs 15% without. Agarwal and Sen, randomised field experiment, ~1,065 US desktop Chrome users, January–February 2026: about 40% fewer organic clicks when an AI Overview showed (38% in the first draft, 39.8% in the July 2026 revision; working paper, not yet peer-reviewed — the article says "about 40%" and names it a randomised experiment, not a settled fact). Seer Interactive April 2026 (53 brands, February 2026: 2.36% organic CTR with an AI Overview vs 3.82% without) and Ahrefs February 2026 (position-1 CTR about 58% lower) were checked in the same roundups and deliberately NOT used in the article — the AWR/Pew/experiment trio already makes the point, and piling on a fourth and fifth number would push the article over its word limit.
- **SparkToro June 2026:** about 68% of US Google searches in January–April 2026 ended without a click, up from about 60% in 2024 — used in the article as "about 68%" / "about 60%".
- **Google's own position:** the 1 December 2026 Search Central post and the Search Console Generative AI report (clicks and CTR from AI answers, added 1 December) are already covered in §15 / article 24 — the article cross-refers to 24 rather than restating them.
- **No new Search Central blog post since 1 December 2026** (checked this cycle via search; all December coverage is the 1 Dec posts and the core-update preannouncement). **December core update still rolling** (dashboard feed checked live this cycle, 2026-12-18 ~05:20 UTC: no `end`, last update 16 Dec 16:35 UTC) — articles 22 and 23 need no change. **January 2027 still only preannounced** (same feed check). Spam update finished 9 December (noted last cycle, no article).

## 20. Why your link looks wrong when you share it — Open Graph and the WhatsApp card (for article 29)

URLs:
- https://www.advancedwebranking.com/seo/organic-ctr — not used here; the share-preview figures come from Meta's WhatsApp documentation as quoted in the December 2026 guides below, all read live by Hour 63 on 2026-12-18 (see `hidden_files/hour-63-reddit-pains-research.md` for the full source list and quotes)
- metatags.io — free card preview, no signup (Hour 63: live side-by-side previews for Google, Facebook, X, LinkedIn, Pinterest, Slack, Discord; generates copy-paste HTML)

- **The gap this article fills:** no article covers what happens when the owner shares their own link. Articles 03 (title/description) and 24 (AI answers) touch the words Google shows; none covers the share card, the og:image tag, or the WhatsApp/Facebook difference. Hour 63's research found the tool's own social row passes on `og:title` alone while `og:image` appears 0 times in the whole file — the article teaches the owner what the audit does not yet measure.
- **Figures verified live 2026-12-18 by Hour 63, from Meta's WhatsApp documentation as quoted across five independent December 2026 guides:** image under 600 KB, at least 300 px wide, width-to-height ratio 4:1 or less; `og:image` must be an absolute `https://` URL; the `<head>` holding the tags must sit within the first 300 KB of the HTML; WhatsApp fetches with a plain HTTP GET and does not run JavaScript, so tags added by a script are invisible. Facebook accepts images up to 8 MB — more than thirteen times WhatsApp's 600 KB. Practical target every guide agrees on: one image, 1200 × 630 px, compressed under 300–600 KB. A phone photo or uncompressed PNG routinely weighs 1–4 MB.
- **The cache trap:** WhatsApp makes the preview once, when the link is first shared, and the card travels with the sent message; fixing the tags does not change cards already sent. Workaround in the guides: change the image address (`?v=2` or a new filename) and share again. WhatsApp has no public refresh tool.
- **The self-send test:** the tool's own social fix card already tells the owner to "send the link to yourself in a message to check it looks right" — the article makes that the central test, and metatags.io the preview step before it. metatags.io previews what you type, not your live page; the self-send test proves the page actually sends it.
- **Honesty note for the CTA:** the article says the tool "checks whether your page has a sharing title, among its 26 checks" — that is exactly what the social row measures (it reads `og:title` only). It does not claim the tool checks the share image, because it does not.

## Topic coverage map (for the Writer — which source covers what)

| Topic | Best source(s) |
|---|---|
| How Google finds and ranks pages | Google (1), Moz (2), Ahrefs (3), SEJ (6) |
| Titles and descriptions | Google (1), Moz (2), Ahrefs (3), Backlinko (4) |
| Headings | Google (1), Moz (2), Ahrefs (3), Backlinko (4) |
| Internal links | Google (1), Moz (2), Ahrefs (3), Backlinko (4) |
| Images and alt text | Google (1), Moz (2), Ahrefs (3) |
| Mobile + speed / Core Web Vitals | Section 8 (cross-source), Ahrefs (3), SEJ (6) |
| Sitemaps / Search Console | Section 9 (cross-source), Google (1) |
| Keywords without stuffing | Google (1), Moz (2), Ahrefs (3), Backlinko (4) |
| Backlinks | Moz (2), Ahrefs (3), Backlinko (4), SEJ (6) |
| Content quality | Google (1), Ahrefs (3), Backlinko (4), Semrush (5) |
| Local SEO basics | Section 7 (cross-source), Moz (2) |
| What AI assistants need | Section 10 (cross-source), Ahrefs (3), Backlinko (4) |
| AI answer consistency (same question, different answers) | Section 11 (SparkToro/Gumshoe, First Page Digital, Profound/Zian) |
| Google core updates — what they are, what to do | Section 12 (Google Search Status Dashboard, Search Engine Journal) |
| January 2027 core update — freshness, measuring problem | Section 14 (Google Search Status Dashboard, Search Engine Journal) |
| How to be heard in AI search — Google's own advice | Section 15 (Google Search Central Blog, 1 Dec 2026; AI optimisation guide, 2 Dec 2026) |
| How long SEO takes / indexing timings | Section 13 (Ahrefs May 2025 study; ROAST / SEJ / Search Engine Roundtable, Oct 2026) |
| Builder-site visibility — publish, password, indexing, robots.txt | Section 16 (Squarespace + Wix Support, Google "Get your website on Google") |
| "Crawled – currently not indexed" — Google read the page and left it out | Section 17 (Google Search Console Help, "Page indexing report", checked live 2026-12-17) |
| Indexed but not ranking — two different jobs | Section 18 (Google "Get your website on Google"; Ahrefs May 2025 study, §13) |
| Ranking but not clicking — AI answers take the click | Section 19 (Advanced Web Ranking July 2026 CTR study; Pew Research Center July 2025; Agarwal and Sen 2026 experiment; SparkToro June 2026) |
| Why your link looks wrong when you share it — Open Graph, WhatsApp card | Section 20 (Meta's WhatsApp documentation via December 2026 guides; metatags.io) |

## Gaps and honesty notes

- Moz's guide URL was not returned by search in this session — the Writer
  should find it via moz.com → Learn SEO, not guess a link.
- Google's local-ranking help page URL was not verified — same rule: find it
  via Google Business Profile Help, do not guess.
- Search Engine Journal's guide is a blueprint, not a step-by-step tutorial;
  its deeper chapters (campaigns, penalties) are beyond beginner level and
  should not be presented as first-week work.
- Practitioner surveys (e.g. Whitespark local factors) are informed opinion,
  not Google's formula — the articles must say so where they use them.
- No source in this set gives a reliable "how long until results" number
  beyond Google's own "hours to months, judge after a few weeks".
