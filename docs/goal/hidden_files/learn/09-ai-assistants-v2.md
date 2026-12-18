# 9. Can AI assistants find you?

*Professional · about 5 minutes to read · Free forever — no account, no email, no card.*

People don't only search on Google any more. They ask a chatbot: "find me a bakery near me that does gluten-free birthday cakes." The assistant searches, reads a few pages, and answers, naming two or three businesses.

Was yours one of them? If AI assistants can't see your site, new customers never hear your name.

## How an AI answer is made

An AI assistant doesn't know your business. When someone asks, it searches an index, reads the best pages it finds, then writes an answer citing a few of them, called grounding. To be cited, yours has to pass three gates:

1. **Access — can the assistant's crawler fetch your page?** Each company runs its own crawlers for search: OAI-SearchBot (ChatGPT search), Claude-SearchBot, PerplexityBot. Your robots.txt file, the same file from article 5, decides whether they are allowed in. If it blocks them, you cannot be cited.
2. **Index — is your page in the index the assistant searches?** The page must be indexed and eligible to show, with its important words in the plain HTML the server sends. Googlebot renders JavaScript, so script-loaded content can still reach Google Search, but AI search crawlers generally read the served HTML only, so words that appear only after a script runs may be invisible to them.
3. **Selection — is your answer better than the others?** Does your page give a better answer than the competing pages? The ordinary quality rules decide: specific facts, real numbers, a reputation beyond your own site.

## Training crawlers are a different choice

The crawlers that *train* AI models are different from the crawlers that *search* for answers. GPTBot, ClaudeBot and Google-Extended collect training data; OAI-SearchBot, Claude-SearchBot and PerplexityBot build the index that answers use. Each obeys its own robots.txt rule: refusing to be training data and wanting to be quoted in answers are two separate decisions. Don't block everything in one stroke and hide yourself from the answers too.

One split worth knowing: blocking Google-Extended stops Google using your pages to train its Gemini models, but it does not affect your Google Search ranking, Google says so itself.

## A shared training opt-out is coming in 2027 — with a trap inside it

In October 2026 Google announced one shared AI training control in robots.txt, aiming for 2027: a single setting telling every AI company at once not to use your pages for training. The trap is Google-Extended. Switch on the shared opt-out without naming Google-Extended separately, and Google reads it as if you had blocked Google-Extended too, which can also remove your pages from grounding in Gemini Apps. Don't copy a block list from the internet: name Google-Extended on its own line if you want training blocked but answers kept.

## What actually gets you cited

There is no shortcut file or special markup that gets you cited: anyone selling you one is selling you a wish. What works:

- **Let the AI search crawlers in.** Check your robots.txt and make sure OAI-SearchBot, Claude-SearchBot and PerplexityBot are allowed.
- **Keep your facts in the plain HTML.** Prices, hours, address and services that only appear after a script runs may never be seen.
- **Answer questions directly, with specific facts and numbers.** "We bake 40 loaves every morning and sell out by 10am" is citable. "We are passionate about bread" is not.
- **Build mentions beyond your own site.** AI tools cite forums, LinkedIn, YouTube, review sites and local listings heavily.

A file called llms.txt, a list of your key pages written for AI tools, is a community proposal, not a web standard. Google put it bluntly in its guide update of 2 December 2026: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them." Only some AI tools read it, and it replaces neither robots.txt nor your sitemap. It will not get you cited on its own.

## One thing to try today

**Check your robots.txt for the three AI search crawlers.** Open `yourwebsite.com/robots.txt` and look for OAI-SearchBot, Claude-SearchBot and PerplexityBot. If any of them is blocked, ask whoever built your site to let the search crawlers in while keeping your training rules.

*Further reading: [Semrush — How to Start SEO as a Beginner](https://www.semrush.com/blog/how-can-i-start-seo-as-a-beginner/) and [Search Engine Journal — Learn SEO](https://www.searchenginejournal.com/seo/learn-seo/), [Google-AI-training-control](https://developers.google.com/search/blog/2026/10/ai-training-control) and [Google-AI-features-guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).*

## Try it on your site

Paste your link into SEO Quick Check for your score out of 100. It reads your robots.txt and tells you, in plain words, whether AI assistants can reach your page and what to fix first. Free forever, no account, no email, no card.
