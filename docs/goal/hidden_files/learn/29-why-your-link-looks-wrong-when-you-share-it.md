# Why your link looks wrong when you share it

You finish your website, copy the link, and send it to a friend on WhatsApp. The message arrives with no picture — a grey box, a bare link, maybe the wrong photo. Your site is fine. The card is broken. And the person you wanted to impress sees the broken version first.

When you share a link, the app builds a small card — a title, a description, and a picture — from a few lines of code in your page's head, called Open Graph tags. If those lines are missing or wrong, the card is too, even though the page itself loads perfectly.

## The picture has rules of its own

Most new owners think the card shows whatever picture is on the page. It does not: the card shows one specific picture, named in a tag called og:image. If that tag is missing, WhatsApp usually shows no picture at all rather than guessing.

And the picture has to pass WhatsApp's own limits. Meta's documentation says the image must be under 600 KB, at least 300 pixels wide, and no wider than four times its height. The picture must sit at a full address starting with https:// — a short path like /images/photo.jpg will not do. The tags must sit in the page's head, within the first 300 KB of the page, and in the page itself: WhatsApp fetches the page with a plain request and does not run JavaScript, so tags added by a script after the page loads are invisible to it.

A good target is one image, 1200 by 630 pixels, compressed to under 300–600 KB. A phone photo or an uncompressed screenshot routinely weighs 1 to 4 MB — several times over the limit.

## The Facebook trap

The same link can show a perfect large picture on Facebook and nothing on WhatsApp: Facebook accepts images up to 8 MB, more than thirteen times WhatsApp's limit. An owner can check their link on Facebook, see a fine card, share it on WhatsApp, and watch it arrive blank.

## Fixing the tags does not fix messages already sent

WhatsApp makes the card once, when the link is first shared, and the card travels with the message. Fixing your tags does not change cards already sent. If you shared the link and it looked wrong, change the picture's address — add ?v=2 to the end, or save the picture under a new name — then share again. WhatsApp has no public button to refresh a card.

## What to do, in order

**1. Pick one picture and shrink it.** Choose a clear photo of your work. Resize it to 1200 by 630 pixels and compress it under 600 KB — under 300 KB if you can. Free image tools do this in a minute.

**2. Put the picture where the tags can find it.** Upload it to your site and copy its full address — the one starting with https://. That full address is what goes in the og:image tag, not a short path.

**3. Set the three tags.** In your website editor, find the social sharing or SEO settings for the page and set the sharing title, the description, and the picture. Most editors and SEO plugins have a box for each.

**4. Send the link to yourself.** This is the real test, and it costs nothing: send the link to yourself in a message and look at the card. If it still looks wrong, check the picture's size and address first — those two cause most failures.

**5. Preview it before you share it widely.** A free tool called metatags.io shows you the card as Facebook, X and LinkedIn will draw it, from the title, description and picture you type in. It previews what you typed, not your live page — so use it to see the card, then use the self-send test to prove your page sends it.

## One thing to try today

**Send your link to yourself on WhatsApp and look at the card.** If there is no picture, your og:image tag is missing, too big, or at the wrong address — fix that one thing first.

*Further reading: Meta's WhatsApp link-preview documentation, as quoted in the December 2026 guides (roaringseo.com, "og:image not showing on WhatsApp", updated 14 December 2026; ginta.app, "Link preview not showing image", 17 December 2026; metaprime.online, "WhatsApp Link Preview Image Not Showing?", 16 December 2026); metatags.io, free card preview. Full source notes: `hidden_files/learn/sources.md`.*

## Try it on your site

Paste your link into SEO Quick Check and get your score out of 100. It checks whether your page has a sharing title, among its 26 checks, and tells you, in plain words, what to fix first. Free forever, no account, no email, no card.
