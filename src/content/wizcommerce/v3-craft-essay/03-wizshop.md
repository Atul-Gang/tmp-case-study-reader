# A B2B storefront is a permission system

The homepage is the part everyone can see. The product is the set of rules that decide who may see a price, which catalog a buyer receives, and which quantity the cart will accept. I designed WizShop as that system: themes for the brand, account rules for the buyer, and a lead-approval path before wholesale pricing appears.

## The conventional wisdom

A storefront project is often treated as a website project. Pick a theme, arrange a homepage, make checkout pleasant, and the channel is open. Theme builders taught that lesson well. Shopify and Wix made a branded shop feel like a layout problem.

That lesson fails for wholesale. A manufacturer does not need another public catalog. They need a buying surface that already knows the account.

## Why the obvious pattern breaks

A public price breaks wholesale. Two buyers can sit on two price lists. If the site shows one price to everyone, the manufacturer either exposes a negotiated rate or hides the price and sends the buyer back to a rep. Neither is a self-serve channel.

A single catalog breaks territory and contract. A dealer with exclusive lines should not see another territory’s SKUs. A closeout collection should stay invisible to everyone outside it. Merchandising by taste is the consumer pattern. Assignment by account is the wholesale pattern.

Checkout is the wrong place to discover a case pack. A buyer who adds 7 units of a 12-unit pack has already lost time. The rule belongs on the product, before Add to Cart.

A login wall breaks the design trade. Antique Curiosities described this from the customer side. Designers needed to show framed art to their own clients. Wholesale prices still had to stay protected. A site that hides the product until login fails the designer. A site that shows the price to everyone fails the brand.

An open signup breaks trust. A website form is a lead. If every visitor becomes a buyer with prices visible, the manufacturer loses control of who is in the channel. The approval step is the onboarding design.

Disconnected catalogs break the daily work. Fireside Lodge described printed catalogs and a clunky portal that disagreed, down to a broken back button. Customers called the sales team for dimensions, availability, and whether an item was discontinued. A beautiful theme on top of a stale catalog does not fix that.

## The mental-model shift

The reframe is to design the storefront as an account surface that happens to be browsable.

Before the buyer is known, the site can show product and hide price. After the buyer is known, the site becomes their catalog, their price list, their quantity rules, and their terms. The theme carries the brand. The account carries the commerce.

The second reframe is operational. A signup is a lead until someone on the seller side reviews it, invites the buyer, and sets up the account. The storefront and the admin path are one system. A pretty registration form that dumps names into a spreadsheet is not onboarding.

I designed this from scratch. My research, as I wrote it, was comparative. I studied strong competitor themes and builders, pulled out common elements, mapped them to live sites in similar categories, and gathered client requirements. No participant count was recorded.

## Anatomy of the shipped system

Themes were the scalable half. My notes say five themes, different in style, able to take different colours and fonts, meant to fit a scalable system. Today’s marketing page talks about a page builder. I will follow the notes unless I say the builder shipped while I was there. The current theme strip shows Citizenry, Poly & Bark, and a third storefront. It is a picture of range. It is not the proof of the system.

The price list is the small screen that carries the model. Current UI is a picker on the customer: Wholesale, marked as linked to the customer, then Designer, Dealer, US Pricelist, FOB Price. Cancel or Apply. The price is a property of the account. One buyer can sit on a negotiated list while another sits on standard wholesale.

Quantity rules belong on the product card. Current UI shows available units, a past-order hint, a stepper, MOQ 5, and IOQ 2. The buyer sees the rule at the moment of adding. The cart can still enforce it. Showing the rule early is the courtesy. Enforcing it is the protection.

Variants are one buying gesture. The pendant-light dialog collects finish, glass shade, number of lights, bulb, canopy, and extra sockets, and shows a running total. A lighting buyer is configuring a product. A size-grid pattern from consumer retail is the wrong reduction. The options change the product, and the total has to move with them.

Wishlists and more than one cart appear on the current storefront. A buyer can keep a holiday pre-buy apart from a weekly refill. If the rep app and the storefront shared that cart model, the essay should say so. I need to confirm it. The systems point is the same either way: wholesale buying is often several intentions, not one basket.

Lead approval is the beat that separates this from a theme showcase. Current UI is a Website Leads table. Company, status, email. Rows say Open or Approved. Opening a row shows business type, name, email, and phone. The actions are Reject, or Approve & Add. My notes describe the same job. Review the lead. Send the invite. Set up the account. Until approval, prices stay hidden. After approval, the buyer should land on a storefront with the account already applied. The current marketing page also says an approved account becomes a customer record a rep can own. I will claim only the flow I designed.

Custom requests were part of the work. I wrote that down as grunt work, taken on because the business needed it. Some requests protected the system. Some were one-offs to get a brand live. The craft judgment was knowing which was which. I still need one example from memory. Prototyping was constant, for customers, internal stakeholders, and demos. A storefront has to be believable in a sales demo before buyers live in it.

[EVIDENCE: `b2b-ecommerce-platform/images/wzshp-tp1.webp`, `pricelist.webp`, `custom-quantity-rules.webp`, `wz-shop-buys2.webp`, `wz-shop-buys1.webp`, `wzshop-acords3-1536x1349.webp`. Label as current product UI until I confirm they match v1.]

## Outcomes, kept in their place

The resume says the storefront saved $1.1M in website design and integration cost. The archive has no method. If I can source it, it is a company estimate, and my role stays separate: I designed the system that made launches repeatable. If I cannot source it, the figure comes off.

Customer stories, labeled as customer outcomes: PD Home launched in about 30 days after a failed year-long rebuild. Antique Curiosities reported 20% website revenue and a 90% drop in navigation questions. Howard Elliott reported 600+ new website customers in 6 months. Toynk runs more than 16,000 SKUs. Indian Touch of Gallup reported 50+ leads a month.

## The principle that travels

Design the B2B storefront from the account outward. Hide price until the buyer is allowed to see it. Attach the price list to the customer. Show the quantity rule on the product. Treat signup as a lead, and approval as the moment the account becomes real.

The theme still matters. A manufacturer will not launch a channel that looks unfinished. The theme is how the brand arrives. The rules are how the channel survives contact with a real buyer.

That foundation carries forward. Later AI ordering can draft a cart. It still has to respect the account’s price and the case pack. This essay stays with the permission system.

## Assumptions and gap-fills to verify

- Five themes and no page builder during my tenure: confirm.
- Price-list picker, quantity card, variant dialog, and lead pane: confirm these match the screens I shipped.
- Shared cart model with the rep app: confirm.
- $1.1M needs a source, or it comes off.
- One custom-request example is still missing.
- Current marketing screens may be later than my v1.
