# 9. Can AI assistants find you?

*Professional · about 5 minutes to read · Free forever — no account, no email, no card.*

People don't only search on Google any more. They ask a chatbot: "find me a bakery near me that does gluten-free birthday cakes." The assistant searches, reads a few pages, and answers — naming two or three businesses and linking to them.

Was yours one of them? If your site is invisible to AI assistants, a whole new kind of customer never hears your name. This article explains how AI answers are made, and what your site needs to be chosen.

## How an AI answer is made

An AI assistant doesn't know your business off the top of its head. When someone asks, it searches an index itself, reads the best pages it finds, then writes an answer and cites a few of them. This is called grounding — the answer is grounded in real pages. To be one of the pages it cites, yours has to pass three gates:

1. **Access — can the assistant's crawler fetch your page?** Each company runs its own crawlers for search: OAI-SearchBot (ChatGPT search), Claude-SearchBot, PerplexityBot. Your robots.txt file — the same file from article 5 — decides whether they are allowed in. If it blocks them, you cannot be cited, however good your page is.
2. **Index — is your page in the index the assistant searches?** The page must be indexed and eligible to show, with its important words in the plain HTML the server sends — not only appearing after a script runs. Search crawlers and assistants read the served HTML without running JavaScript, so words that only appear after a script runs may be invisible to them entirely.
3. **Selection — is your answer better than the others?** For the question the assistant asks, does your page give a better answer than the competing pages? The ordinary quality rules decide: specific facts, real numbers, and a reputation beyond your own site.

## Training crawlers are a different choice

This confuses a lot of owners, so here it is plainly: the crawlers that *train* AI models are different from the crawlers that *search* for answers. GPTBot, ClaudeBot and Google-Extended collect training data; OAI-SearchBot, Claude-SearchBot and PerplexityBot build the index that answers use. Each one obeys its own robots.txt rule, independently — so refusing to be training data and wanting to be quoted in answers are two separate decisions. Don't block everything in one stroke and accidentally hide yourself from the answers too.

## What actually gets you cited

There is no shortcut file and no special markup that gets you cited — anyone selling you one is selling you a wish. What works is the unglamorous list:

- **Let the AI search crawlers in.** Check your robots.txt and make sure OAI-SearchBot, Claude-SearchBot and PerplexityBot are allowed.
- **Keep your facts in the plain HTML.** If your prices, hours, address and services only appear after a script runs, an assistant may never see them.
- **Answer questions directly, with specific facts and numbers.** "We bake 40 loaves every morning and sell out by 10am" is citable. "We are passionate about bread" is not.
- **Build mentions of your business beyond your own site.** AI tools cite community and reference platforms heavily — forums, LinkedIn, YouTube, review sites, local listings. A business that only exists on its own website is harder to trust than one other people talk about.

One more honest note: a file called llms.txt — a list of your key pages, written for AI tools — is a community proposal, not a web standard. Google ignores it, and only some AI tools read it. It replaces neither robots.txt nor your sitemap, and it will not get you cited on its own. Get the basics right first.

## One thing to try today

**Check your robots.txt for the three AI search crawlers.** Open `yourwebsite.com/robots.txt` and look for OAI-SearchBot, Claude-SearchBot and PerplexityBot. If any of them is blocked — or if a blanket rule blocks everything — ask whoever built your site to let the search crawlers in while keeping whatever training rules you want. It is a five-minute change that decides whether assistants can even see you.

## Try it on your site

Paste your link into SEO Quick Check and get your score out of 100. It reads your robots.txt for you and tells you, in plain words, whether AI assistants can reach your page — and what to fix first. Free forever, no account, no email, no card.

*Further reading: [Semrush — How to Start SEO as a Beginner](https://www.semrush.com/blog/how-can-i-start-seo-as-a-beginner/) and [Search Engine Journal — Learn SEO](https://www.searchenginejournal.com/seo/learn-seo/).*
