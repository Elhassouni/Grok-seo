# 16. Core Web Vitals in plain words — what they are and when to worry

*Professional · about 5 minutes to read · Free forever — no account, no email, no card.*

You ran a speed test, got a middling number, and a report full of letters: LCP, INP, CLS. It reads like a warning. But is it one? For a brand-new site with no visitors yet, probably not. Here is what those letters measure, and when they deserve your time.

## Three questions your visitors ask without knowing it

Core Web Vitals are three measurements Google takes from real visits, not a lab simulation. Each answers a question every visitor asks silently:

- **Is anything happening yet? (LCP.)** How long until the biggest thing on screen, usually the main photo, appears. Good is 2.5 seconds or less; over 4 seconds is poor.
- **Does it react when I tap? (INP.)** When someone taps a button or a form field, how long until the page visibly responds. Good is 200 milliseconds or less; over 500 is poor.
- **Does it stay still while I read it? (CLS.)** How much the page jumps as it loads: text sliding down, a button moving just as your thumb reaches it. Good is 0.1 or less; over 0.25 is poor. It is a score, not a time.

## The 75% rule: it is not an average

Google does not average your visits. It lines them up from slowest to fastest and looks at the one three-quarters of the way along, the 75th percentile. A page passes only when that visit is good on all three numbers, phones and computers judged separately. In plain words: three out of four visits have to feel good.

## Real visits versus the lab test

Real-visitor data comes from Chrome users visiting your site over the last 28 days. This is the data Google actually judges, but it needs visitors first: a brand-new site shows nothing here, and that is normal, not a fault. The lab test runs your page once on a simulated phone: a snapshot, not the verdict, but good enough to find the big problems on a new site. PageSpeed Insights shows you both, on separate phone and desktop tabs.

## So when should you worry?

**Not yet, if your site is brand new.** With no visitors, nobody is waiting on your page. Google says it always tries to show the most relevant content even if the page experience isn't great. A slow page with the best answer can still rank; speed will not save a page nobody wants. Spend your first weeks on being found at all: indexed, with a clear title and words your customers search for. Fix only the obvious faults and move on.

**Start paying attention when visitors arrive.** Between two pages with similar answers, the faster, steadier one has the edge, and it is far more likely to turn a visit into a call or a sale. Worry first about the worst number, not all three, then re-check. Chasing a perfect score is a job for later, or for someone you pay once the site earns.

## What usually fixes them

The same short list cures most small sites: resize images to the size shown (a 4,000-pixel phone photo in a 400-pixel slot is the classic LCP killer); let the main image load first and lazy-load the rest; give images and banners reserved space so nothing jumps; cut heavy scripts that block the page from reacting. One fix at a time, re-test after each.

One honest note: SEO Quick Check does not measure your real Core Web Vitals. A site with no visitors has no real speed to measure, and we say so on the page instead of inventing a number. The audit checks the groundwork, safety, phone layout, readability, so the page is ready when visitors arrive.

## One thing to try today

**Run PageSpeed Insights on your home page and read only the phone tab.** If the real-visitor section is blank, there are no visitors yet, so read the lab result. If one number is poor, fix the single most likely cause, usually one oversized image, and run the test again.

*Sources: Google web.dev, Core Web Vitals thresholds (LCP 2.5s / 4s, INP 200ms / 500ms, CLS 0.1 / 0.25, 75th percentile, mobile and desktop separately; INP replaced FID in March 2024). Further reading: [Google Search Central, SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [Ahrefs — SEO Basics for Beginners](https://ahrefs.com/seo/seo-basics).*

## Try it on your site

Paste your link into SEO Quick Check and get your score out of 100. It checks the groundwork your speed depends on, phone layout, readability, safety, and tells you what to fix first, in plain words. Free forever, no account, no email, no card.
