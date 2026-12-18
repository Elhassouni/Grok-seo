# Your site looks live — but Google can't see it

You built your site, pressed publish, and it looks perfect when you open it. Then you search Google for it and find nothing. The site you see is not always the site Google sees. Every builder ships with switches that hide a site while you work on it — and they are easy to leave on after launch day.

## The one test to run first

Open your site in a private browser window, logged out of everything. If you see your real pages, Google can probably see them too. If you see a password box, a "coming soon" page, or a login screen, that is what Google sees — and Google cannot index a page it cannot open. Its own guide lists a login page as one of the most common reasons it fails to read a site.

If that test fails, the cause is almost always one of four switches. Work through them in order.

## 1. The site was never actually published

On Wix, pressing Publish is a step of its own, and your domain has to be connected or visitors land on a "this site isn't published" page. On Shopify, new stores start in private mode: every page is hidden until you switch the store to public. On Squarespace, trial sites start private by default. It looks finished to you because you are logged in as the owner — log out and look again.

## 2. A password or members-only wall is still up

This is the most common leftover. A Shopify password page, a Squarespace site set to Private or Password, a Wix page set to members-only — all hide the real page from Google. Your homepage looks normal to you, but Google meets the lock screen. Turn the password off, set the site to Public, set pages to Everyone — then check the private window again.

## 3. Indexing is switched off

Every builder has a switch that tells search engines to stay away — a different name on each one. On Wix it is "Let search engines index your site" — off means hidden. On Squarespace it is "Block search engine crawlers", which blocks the whole site in robots.txt. On WordPress it is "Discourage search engines from indexing this site", under Settings, then Reading. On Webflow, check staging indexing: if your site only lives at its webflow.io address and it is off, search engines are told to ignore it. One page can be hidden on its own too, so check the page itself, not just the whole site.

## 4. A leftover block in robots.txt

Your robots.txt file tells crawlers which parts of your site to visit. Read yours by adding /robots.txt to your web address. If you see a line that says `Disallow: /`, the whole site is blocked. That line is often left over from building the site, or written there by the switch in step 3. Remove it, or keep it only for folders you want private, like an admin area. Check the file again after saving.

## The one case with no switch

Sometimes everything above is correct and the site still cannot be read. Builders protect their servers, and that protection can answer a crawler with a 403 or 429 error — a refusal, not a setting you can change. There is nothing to fix on your side: wait a day, then ask Google to look again from Search Console. Do not rebuild the site because of it.

## After you fix it, ask Google to look

Fixing the switch does not put you on Google the same day. Open Google Search Console — free, and the only place Google tells you directly what it thinks of your site — paste your homepage into URL Inspection and ask Google to index it. Google says a few days after a request, and a few weeks to notice a brand-new site on its own. That waiting is normal. What is not normal is waiting while a forgotten switch is still telling Google to stay away.

## One thing to try today

**Open your site in a private window, logged out. If you do not see your real pages, find the switch — publish, password, indexing, or robots.txt — turn it off, then ask Google to look again.**

*Further reading: Squarespace Support, "Controlling who can access your site's pages" (updated 16 December 2026); Wix Support, "Preventing search engines from indexing your site"; Google Search Central, "Get your website on Google". Full source notes: `hidden_files/learn/sources.md`.*

## Try it on your site

Paste your link into SEO Quick Check and get your score out of 100. If it cannot read your page, Google is very likely meeting the same wall — fix the switch first, then check again. Free forever, no account, no email, no card.
