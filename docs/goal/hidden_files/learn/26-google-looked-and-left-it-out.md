# Google looked at your page — and left it out

In Search Console, under Indexing then Pages, you see "Crawled – currently not indexed". Google found your page, read it, and decided, for now, not to keep it. That is not a punishment — and it is not the same problem as Google never finding your page at all.

## What the words actually mean

Crawling is Google fetching your page and reading it. Indexing is Google deciding the page is worth storing and showing. "Crawled – currently not indexed" means you passed the first job and not the second.

Google's own help page puts it plainly: "The page was crawled by Google but not indexed. Google doesn't index all pages across the web, so this is a common message for many sites and doesn't necessarily indicate an issue that needs attention." That last sentence is new — Google rewrote this entry in late October 2026.

Its neighbour, "Discovered – currently not indexed", means Google knows the page exists but has not fetched it yet. Article 14 covers that wait.

## Why Google reads a page and leaves it out

Google never gives the reason for one page. The usual causes fall into three groups, all about the page itself.

**The page adds little.** A product page with one line of description, a location page identical to five others except for the town name, a tag page with almost nothing on it. Google read it and found nothing the index lacks — the most common cause, and no technical fix solves it. The page has to earn its place.

**The page is a near-copy of another page.** Google groups pages that say nearly the same thing and picks one to show: the same product in two categories, the same text under two addresses, a print version. Sometimes the report says so under "Duplicate" rows; sometimes the copies sit quietly under "Crawled", and you have to spot them yourself.

**The page is hard for Google to judge.** The words that matter only appear after JavaScript runs, so what Google read looked close to empty. Or the page sits alone — in the sitemap and nowhere else, linked from nothing people read — so Google has no signal it matters.

Check one thing first: in URL Inspection, look at the canonical page — the address Google treats as the real version. If Google picked a different address than yours, your page is competing with its own twin. Fix that before rewriting anything.

## What to do, in order

**1. Decide whether the page should be in Google at all.** Google's own advice is blunt: "Don't expect every URL on your site to be indexed. Some URLs might be duplicates or might not contain meaningful information. Just be sure that the key pages on your site are indexed." Tag pages, filtered views and old test pages — leave them out. Fix only the pages you want found.

**2. Make the page worth keeping.** Add something only that page has: real details, your own photos, prices, answers people actually ask. If two pages say the same thing, keep the stronger one, move anything useful into it, and redirect the weaker address to it. Then link to the page from your other pages — a page nobody links to looks like a page nobody needs.

**3. Ask Google once — then wait.** After changing the page, ask Google to look again from URL Inspection — once. Google's own guidance says asking again will not get it crawled any faster, and there is a limit on how often you can ask. If you fixed a whole group, use "Validate fix" on the row instead: Google says that usually takes up to about two weeks. Do not click it again while it is running.

Do not rebuild the site, and do not delete the page in a panic — a deleted page can never rank. Do not treat the row as a score to get to zero: a healthy site always has pages Google leaves out. The goal is every important page indexed, not every page.

## One thing to try today

**Open Search Console, go to Indexing, then Pages, and click the "Crawled – currently not indexed" row. Pick the one page there you most want found and inspect it. Then fix that one page — and leave the rest until it is done.**

*Further reading: Google Search Console Help, "Page indexing report" (checked live 17 December 2026); Google Search Central, "How Search works"; Google Search Central, "Consolidating duplicate URLs". Full source notes: `hidden_files/learn/sources.md`.*

## Try it on your site

Paste your link into SEO Quick Check and get your score out of 100. It reads your page the way Google does and tells you, in plain words, what to fix first. Free forever, no account, no email, no card.
