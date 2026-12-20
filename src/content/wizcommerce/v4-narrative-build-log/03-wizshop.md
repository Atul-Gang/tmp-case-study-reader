# The signup that could not see a price yet

A designer wants to show framed art to their own client. If the site demands a login before anyone can browse, the designer cannot use it. If the site shows wholesale prices to everyone, the brand has given the price away. Antique Curiosities described that bind in a WizCommerce customer story. The story is theirs. I am using it as the scene a wholesale storefront has to survive. My own build record is the Notion note: manufacturers wanted a digital channel, I studied competitor themes, I designed five themes, and I designed the lead path that reviewed a signup and set up the account.

## The moment it broke

Big manufacturers wanted to be findable by wholesalers and retailers, and they wanted a way to win clients besides sales calls and trade fairs. The storefront had to make ordering quick, and it had to connect to the order-taking platform the reps already used.

The break showed up as soon as a real buyer arrived. Two accounts could have two prices. A territory could hide another territory’s SKUs. A case pack could refuse a broken quantity. A public shop that ignored those rules sent the buyer back to email.

Fireside Lodge’s story is the catalog version of the same break. Printed catalogs and a clunky portal disagreed. Customers called the sales team because the back button failed, and because they could not tell whether an item was discontinued. A theme on top of a stale catalog does not fix that. The story is customer context. The design problem was a buying surface that stayed current and stayed specific to the account.

PD Home’s story is the launch version. Their previous ecommerce provider was shutting down. A replacement took nearly a year and could not integrate with their backend. They later launched a WizCommerce site in about 30 days. That is their outcome. It shows why a repeatable storefront system mattered. It is not a metric I can claim as mine.

## Dead ends and what I actually tried

My research note is the trail I have. I studied top-performing themes on competitor platforms and theme builders such as Shopify and Wix. I pulled out the common elements and mapped them to live sites in similar categories. I gathered what clients wanted on their own sites. No participant count was recorded.

The dead end of that research was the consumer theme itself. A strong Shopify-style homepage could carry a brand and still fail wholesale. It could not attach a price list to a customer. It could not hide a territory’s SKUs. It could not refuse a broken case pack. It could not keep prices hidden until a lead was approved.

I do not have a record of a discarded storefront prototype. Prototyping was constant, for customers, internal stakeholders, and demos. The notes do not say which prototype failed. I will not invent one.

There was also grunt work. Many custom client requests had to be taken on because the business needed them. Some of that work was the cost of getting a brand live. The notes do not name the requests. I should add one I remember. Until then, the honest record is that custom exceptions were part of the build, and that judgment meant knowing which exception protected the system and which one only served one customer.

## The pivot

The system I designed was themes plus account rules plus approval.

My notes say five themes, different in style, able to take different colours and fonts, built to scale. Today’s marketing page describes a page builder. This log follows the notes unless I say the builder shipped while I was there. The current theme strip shows Citizenry, Poly & Bark, and a third storefront. It is current product UI. It shows range. It does not prove the count.

Once the buyer was known, the storefront had to stop behaving like a public catalog. A price list attaches to the customer. Current UI is a picker: Wholesale, marked as linked, then Designer, Dealer, US Pricelist, FOB Price. The price is a property of the account.

Quantity rules belong on the product. Current UI shows available units, a past-order hint, MOQ 5, and IOQ 2, before Add to Cart. The buyer sees the rule before the cart has to reject the order.

Variants had to be one gesture. The pendant-light dialog collects finish, glass shade, number of lights, bulb, canopy, and sockets, with a running total. A lighting buyer is configuring a product.

Wishlists and more than one cart appear on the current storefront. A buyer can keep a holiday pre-buy apart from a weekly refill. If the rep app and the storefront shared that cart model, I need to confirm it.

The approval path was the operational pivot. A person registered to become a wholesale buyer. Someone on the seller side reviewed the lead, sent an invite, and set up the account. Current UI is a Website Leads table with Open and Approved. Opening a row shows the company details. The actions are Reject, or Approve & Add. Until approval, prices stay hidden. That flow turns a website form into an account a rep can work.

[EVIDENCE: `b2b-ecommerce-platform/images/wzshp-tp1.webp`, `pricelist.webp`, `custom-quantity-rules.webp`, `wz-shop-buys2.webp`, `wz-shop-buys1.webp`, `wzshop-acords3-1536x1349.webp`. Label as current product UI until I confirm they match v1. My notes still ask for theme, order-flow, and admin pictures.]

## Shipping into the wild

I do not have a launch log in the archive. Customer stories, labeled as customer outcomes, show the storefront in use later.

Howard Elliott: 600+ new website customers in 6 months, and a 15% lift in website order volume. PD Home: a site launched in about 30 days, and a 15% sales lift from the website. Antique Curiosities: 20% website revenue, and a 90% drop in navigation questions, after designers could browse without exposing wholesale prices. Toynk: more than 16,000 SKUs. Indian Touch of Gallup: 50+ leads a month.

Those stories also show the edge cases the system had to hold. Antique Curiosities needed public browsing and protected prices. Toynk needed a catalog large enough that search and reorder mattered. Fireside Lodge needed product facts and pricing in one place, so customers stopped calling for basics.

The resume says the storefront saved $1.1M in website design and integration cost. The archive has no method. If I can source it, it is a company estimate. My role stays separate: I designed the storefront system that made launches repeatable. If I cannot source it, the figure comes off this log.

## Aftermath and open edges

What stuck is the permission model. A signup waits as a lead. A price list attaches to the customer. A quantity rule shows up on the product. A theme carries the brand without requiring a custom site for every manufacturer.

What remains open is evidence and wording. I need to confirm five themes, confirm that no page builder shipped on my watch, confirm the lead pane is my screen, and confirm whether the cart model was shared with the rep app. Current marketing screens may be later than v1. The $1.1M line needs a source or a deletion. One custom-request example would make the grunt-work paragraph concrete.

The two frames I would keep if the rest of the gallery disappeared are the price list linked to the customer, and the lead sitting in Open, prices still hidden, waiting for Approve & Add.

A later AI ordering flow can draft a cart. It still has to respect the account’s price and the case pack. This log stays with the storefront I designed by hand.

## What shipping looked like from the customer side

Antique Curiosities is the cleanest customer account of the permission problem. They sell framed art, with many sizes and configurations. Before WizCommerce they had a sales app and a separate website that did not share order history. Customers had to log in just to browse. Designers could not show product to their own clients without exposing pricing. After the storefront, they could present the line publicly and still protect wholesale prices. Allison McCall’s line was that WizCommerce understood wholesale. That quote is useful. It is not a usability test I ran.

Fireside Lodge shows the catalog edge. Dealers needed dimensions, images, options, and pricing in one place. The old portal’s back button failed. Customers called for facts the site should have answered. The storefront’s job, in that story, was to keep product details and pricing current. I designed the buying surface. The customer story describes the outcome after the company adopted the platform.

Toynk is the scale edge. The product page says they run more than 16,000 SKUs, with search by part number, description, or photo, bulk order forms, and reorder. I need to confirm which of those storefront behaviours I designed. A 16,000 SKU catalog is a reason search and reorder matter. It is not automatically my feature list.

The current lead form description on the marketing page says the seller can ask for tax ID, resale certificate, and business type. My Notion note says review the lead, invite them, and set up the account. I should confirm which fields were in the form I designed. The approval pane is the decision. The field list is a detail I do not want to invent.

Payment terms, volume breaks, and buyer roles appear on the current product page: contract pricing, quantity breaks, ACH, net terms, and separate permissions for buyers on one account. Those may be platform rules I designed, or later additions. Until I confirm, the log stays with the rules my notes and the core screens support: themes, price lists, quantity rules, variants, carts, and lead approval.

The demo was part of shipping. I prototyped for customers, internal stakeholders, and sales demos. A storefront that could not be shown in a demo could not be sold. That is a first-job constraint, and it explains some of the custom requests. A prospect wanted to see their brand, quickly. The theme system was how that demo stayed repeatable. A one-off request was how a specific brand got live. I still need one example of each.

## Assumptions and gap-fills to verify

- The opening scene uses Antique Curiosities’ published story as customer context. It is not a session I recorded in the archive.
- Five themes, shared variables, and no page builder during my tenure: confirm.
- Lead pane, price list, quantity rules, and variant dialog: confirm these match v1.
- Shared cart model with the rep app: confirm.
- $1.1M needs a source and a method, or it comes off.
- No discarded prototype is recorded. None is invented here.
- One custom-request example is still missing.
