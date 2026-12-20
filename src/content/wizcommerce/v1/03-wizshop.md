# A storefront that already knows the buyer’s price

WizShop · WizCommerce · Product Designer · Sep 2023 to Nov 2025

**TL;DR.** A wholesale buyer cannot shop like a consumer. They need their catalog, their price, their case pack, and their terms as soon as the account is known. I designed the B2B storefront, a set of themes that could carry different brands, and the lead-approval path that turns a website signup into an account before prices appear. The resume line that the storefront saved $1.1M in website design and integration cost needs a source before it is used as a result.

[EVIDENCE: `context/wizcommerce-kb/b2b-ecommerce-platform/images/wzshp-tp1.webp`. Caption: Current theme strip. Citizenry in front, Poly & Bark beside it, a third storefront peeking. My Notion notes say five themes with shared colour and type. Confirm how many shipped, and whether a page builder shipped while I was there.]

## The manufacturer wanted a second way to sell

My Notion dump states the problem in plain language. Big manufacturers wanted a digital presence among wholesalers, and a new way to win clients besides sales calls and trade fairs. They wanted to be findable. The storefront had to make ordering quick, and it had to connect to the order-taking platform the reps already used.

A generic shop cannot do the wholesale half of that job. It cannot show two buyers two prices. It cannot hide another territory’s SKUs. It cannot refuse a broken case pack. It cannot let a designer browse product for their own client while wholesale prices stay hidden.

Antique Curiosities described that last problem from the customer side. Designers needed to show framed art without a login wall. Wholesale prices still had to stay protected. Fireside Lodge described the catalog problem. Printed catalogs and a clunky portal disagreed, and customers called the sales team because the back button failed.

## I started from themes that already worked

Research, as I wrote it then, was comparative. I studied strong themes on competitor platforms and theme builders such as Shopify and Wix. I pulled out the common elements, mapped them to live sites in similar categories, and gathered what clients wanted on their own sites. No participant count was recorded. I will not invent one.

The system I described was five themes, different in style, able to take different colours and fonts, and meant to scale. Today’s marketing page talks about a page builder. My notes talk about themes and variables. This case follows the notes unless I say the builder shipped on my watch.

[EVIDENCE: `context/wizcommerce-kb/b2b-ecommerce-platform/images/wzshp-tp3.webp` and `fds.webp`. Caption: additional current storefront frames. Use them only as the product family, and swap in my theme boards if I still have them.]

## The buyer is an account, and the account has rules

Once the buyer is known, the storefront has to stop being a public catalog.

A price list attaches to the customer. The current screen is a short picker: Wholesale, marked as linked to the customer, then Designer, Dealer, US Pricelist, FOB Price. Cancel or Apply. That small dialog is the design. The price is a property of the account.

Quantity rules belong on the product, where the buyer is about to add it. The current card shows available units, a past-order hint, a quantity stepper, MOQ 5, and IOQ 2. The buyer can see the rule before the cart rejects the order.

Variants are one buying gesture. On the pendant-light card, finish, glass shade, number of lights, bulb, canopy, and extra sockets sit together, with a running total. That is the wholesale version of a size grid. A lighting buyer is configuring a product.

Wishlists and more than one cart show up on the storefront too. A buyer can keep a holiday pre-buy separate from a weekly refill. If the rep app and the storefront shared that cart model, the case should say so. I need to confirm it.

[EVIDENCE: `pricelist.webp`, `custom-quantity-rules.webp`, `wz-shop-buys2.webp`, `wz-shop-buys1.webp`, all under `context/wizcommerce-kb/b2b-ecommerce-platform/images/`. Caption: current UI. Price list linked to the customer. MOQ and IOQ on the product card. Variant cluster with a total. Multi-cart, if that frame still matches what shipped.]

## A signup is a lead until someone approves it

This is the beat that separates the storefront from a theme showcase.

Manufacturers do not want every visitor to see wholesale prices. A person fills the form. The account waits. Someone on the seller side reviews the lead, invites them, and sets the account up. Until that happens, prices stay hidden.

The current lead screen is a Website Leads table. Company, status, email. Some rows say Approved. Some say Open. Opening a row shows the new account: business type, name, email, phone. Two actions: Reject, or Approve & Add. My notes describe the same job in operational words. Review the lead. Send the invite. Set up the account.

That flow is onboarding design. It decides who is allowed to buy, and it turns a website form into a customer a rep can work.

[EVIDENCE: `context/wizcommerce-kb/b2b-ecommerce-platform/images/wzshop-acords3-1536x1349.webp`. Caption: current lead queue and the approval pane. Also `one-click-approval.webp` if it shows the same decision. My Notion note still asks for admin-panel pictures.]

## A lot of the work was customer exceptions

I wrote this down because it was true. There were many custom requests from clients. We took them because the business needed them, and because it was my job. Some of that work protected the system. Some of it was a one-off to get a brand live. The useful judgment was knowing which was which. I should pick one example I remember, and leave the rest as a sentence.

Prototyping was constant: customers, internal stakeholders, and sales demos. The storefront had to be believable in a demo before it was lived in by buyers.

## What customers later reported

Labeled as customer outcomes, from WizCommerce’s own stories:

- Howard Elliott: 600+ new website customers in 6 months, and a 15% lift in website order volume.
- PD Home: a site launched in about 30 days after a failed year-long rebuild, and a 15% sales lift from the website.
- Antique Curiosities: 20% website revenue, and a 90% drop in navigation questions.
- Toynk: more than 16,000 SKUs on the storefront. The product page also cites 20% larger average orders.
- Indian Touch of Gallup: 50+ leads a month.

If I can source the $1.1M resume figure, it belongs here as a company estimate, with my role stated separately: I designed the storefront system that made those launches repeatable. If I cannot source it, launch speed and the theme system are the outcome, and the dollar figure comes off.

## The screens worth remembering

A hiring manager can skip the theme gallery and still get the point from two frames. The price list attached to the customer. The lead sitting in Open, prices still hidden, waiting for Approve & Add.

## Assumptions and gap-fills to verify

- Proposed problem statement used above is a sharpening of my Notion note. Confirm the wording.
- Five themes, shared variables, and no page builder during my tenure: confirm.
- Whether the rep app and the storefront shared one cart model: confirm.
- One custom-request example from memory would make the grunt-work paragraph concrete.
- $1.1M needs a source and a method, or it comes off.
- Current marketing screens, including the lead pane and the variant dialog, need a check against the v1 I shipped.
- Claude’s storefront draft in chat 39 is unused. Its checkout story and conversion numbers were placeholders.
