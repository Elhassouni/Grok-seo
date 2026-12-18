# 14. Why your pages aren't showing up — and the 5-minute check that tells you

*Intermediate · about 5 minutes to read · Free forever — no account, no email, no card.*

Your website is live. You type your business name into Google — nothing. A page you published last week — still nothing. It feels broken. Usually it isn't: Google hasn't found your site yet, a setting is hiding it, or Google has found it but ranks it too low to see. A five-minute check tells you which, and each one has a different fix.

## The check: search for site:yourdomain.com

Open Google and type `site:` followed by your website address, with no space — for example, `site:sunrisebakery.example` (use your real domain). This shows only the pages Google already has from your site.

There are three possible answers:

**Nothing at all.** Google has no record of your site — an indexing problem. Google hasn't found you, or something is blocking it.

**Some pages show up, but not the one you care about.** Google knows your site but hasn't taken that page yet — new pages take longer than the home page.

**Your pages show up here, but never in a normal search.** Google has your pages but ranks them too low for anyone to see — a different job: better titles, words and links. Article 6 covers picking words you can win.

Do this check before you change anything — fixing the wrong problem wastes weeks.

## Why a new site doesn't show up

Google says it plainly: it can take a few weeks to notice a new site, and small sites sometimes get missed altogether. That is normal, not a punishment. The usual reasons:

- **Nothing links to you yet.** Google finds most new pages by following links from pages it already knows. A site nobody has linked to is one Google may never stumble across — telling people your site exists (Article 7) is part of the fix.
- **A setting left over from building the site.** Builders hide a site while it is being built, and the switch doesn't always flip back: WordPress has a "Discourage search engines from indexing this site" checkbox, a Shopify store with its password page still on hides every page, and a robots.txt file that says `Disallow: /` blocks the whole site.
- **Google hit a wall.** If your site asks visitors to log in, or blocks Google somehow, Google can't read it. A quick test: open your site in a private or incognito browser window, logged out. If you can't see it, neither can Google.

## What to do about it

1. **Check the hide setting.** In your website builder, search the settings for "search engines", "visibility" or "password". Turn off anything that hides the site, and save.
2. **Check robots.txt.** Open yourwebsite.com/robots.txt in a browser. If it says `Disallow: /` with nothing after it, your whole site is blocked — remove that line, or ask whoever built the site to.
3. **Tell Google directly.** Add your site to Google Search Console (free), send it your sitemap, and ask it to look at your home page.
4. **Get one real link.** A link from any real page Google already knows — a supplier's site, a directory, a social profile — gives Google a road to your site.
5. **Then wait.** This is the hard part. A page you ask Google to look at is typically indexed within a day or so, up to a week or two. Google's own engineers put typical discovery at about 20 hours and indexing at about an hour and a half — but the slowest cases run to weeks, and a brand-new site can simply take a few weeks to be fully noticed. If Search Console says "Discovered – currently not indexed", Google knows the page exists and hasn't got to it yet: link to it from your other pages and wait.

## One thing to try today

**Run the `site:` search right now** and write down which of the three answers you got. That one answer tells you whether to fix a setting, tell Google about your site, or work on ranking. Don't guess. Check.

*Further reading: [Google Search Central — Get your website on Google](https://support.google.com/webmasters/answer/34397) (checked live 2026-12-16) and [Google — SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Timing figures: Gary Illyes, Google, at Search Central Live, Barcelona, 2 Oct 2026 — [ROAST Day 3 recap](https://weareroast.com/news/google-search-central-live-deep-dive-barcelona-day-3-recap/) (2 Oct 2026); [Search Engine Journal](https://www.searchenginejournal.com/google-crawling-indexing-recovery-timing-ranges/591829/) (4 Oct 2026); [Search Engine Roundtable](https://www.seroundtable.com/google-crawling-indexing-serving-data-42225.html) (5 Oct 2026), checked live 2026-12-16. "Discovered – currently not indexed" is Search Console's own wording.*

## Try it on your site

Paste your link into SEO Quick Check and get your score out of 100. It reads your page and tells you, in plain words, whether Google can find and understand it — and what to fix first. Free forever, no account, no email, no card.
