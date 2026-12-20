# WizOrder: finish the order before the buyer walks away

Product Designer · WizCommerce · Sep 2023 to Nov 2025

I designed the order-taking and trade-show app from scratch. The bet was one loop: find the product, apply this buyer’s price, respect the case pack, handle a missing SKU, and leave with a quote or an order. I have no personal metric for this work. Accent Decor later published that order writing fell from about 40 minutes to about 5. That is their outcome, not my KPI.

## The bet and the shipped outcome

A market conversation dies when the order has to be finished later, in another system. I designed the rep app so discovery, wishlist, cart, quote, and order stayed with the sale. Trade-show mode added two scans: a product barcode into the order, and a badge into an account, with a handheld scanner or the device camera.

My scope, as I would state it until corrected: the rep-app flows, the scan paths, and the cart, wishlist, catalog, and similar-product states. Engineering owned ERP sync. I do not have a team size or a project date in the archive.

[EVIDENCE: `context/core/notion-projects-dump.md`, Tradeshow App, Catalog and Wishlist, and cart upgrades. Resume product list: order-taking and tradeshow app.]

## The real bottleneck

The surface problem was a slow ordering app. The constraint underneath was the floor. The buyer is standing there. They want their price, a quantity that matches the case pack, a substitute if the SKU is gone, and something they can take back to the store. Wi-Fi at a market is unreliable. The ERP is still the system of record.

Customer stories show the old split. Accent Decor’s previous app was slow on iPads and never sat cleanly on NetSuite. PD Home’s orders were locked to one iPad. Coastline Art’s reps could not see stock while they sold. Orchid Lux put the old order or quote at 45 minutes. Those stories describe the market. They are the reason the product had to hold the rules in the same place as the conversation.

## Three load-bearing decisions

The archive does not record a formal options review for these three. Where I name a rejected path, it is a proposed reading of the shipped product, marked for my confirmation.

**1. One cart, or separate tools for quote and order.**
The current product puts Create quote and Create order on the same cart. I am proposing that this was the decision: a market conversation often starts as a shortlist and ends as a commitment. Splitting those exits into two tools would have matched the old workflow and slowed the sale. Confirm that I made that call. What the current screen shows is three carts, availability on the line, and those two exits.

**2. Stop at out of stock, or offer the substitute in place.**
The current product marks the SKU out of stock and opens View Similar, with availability and price on each alternative and a way to order now. The rejected path, if this was my decision, was “I’ll check and email you.” Customer stories from Port Style, Tremont, Sagebrook, and Pom Pom keep returning to finding a substitute without leaving the order.

**3. Type the visitor, or scan the badge into an account.**
My Notion note specifies badge scan and product scan. Accent Decor’s story shows the old failure: a second person typed each new customer, and duplicate accounts piled up. After the scan lived in the product, a scan linked an existing account or created a new customer. The customer outcome is theirs. The design I can claim is the scan-to-account flow, once I confirm the screens. No scanner frame is in the workspace.

Two more decisions are named in my notes and still need screens. Catalogs were heavily used by Indian clients and requested by US clients, so the India and US apps were merged. The cart later gained a container and volumetric summary, so a furniture buyer could see carton count, cube, and weight beside the total. I do not have those frames here.

## Hand-crafted execution

This was v1 work, designed by hand in Figma. The loop I had to make obvious was find, price, quantity rule, substitute, shortlist, quote or order, and keep going if the connection drops.

Current marketing describes WizOrder as offline-first, with sync on reconnect. PD Home later said an order could start on one device and continue on another. I need to confirm which offline states, empty states, and sync conflicts I designed in the first version. If v1 was thinner than today’s page, the case should say so.

Wishlists held more than one collection, on a customer or for the rep. Catalogs let a rep pick products, choose a template, control price and grouping, and send the assortment. Those are named in my notes. The screens still need to be recovered.

[EVIDENCE: current UI, confirm against my frames. `sales-rep-app/images/background-16-1536x1351.webp`, `wizorder-2-1536x1299.webp`, `background-15-1536x1351.webp`, `wzord-2.webp`, `wz-order-prd1-1536x1299.webp`.]

## What broke, and what I would do differently

I shipped this without a metric I can defend as mine. I would not borrow Accent Decor’s $975,000 Atlanta figure to fill that hole. The honest gap is evidence: scanner UI, volumetric cart, offline states, and the India and US merge.

I would also confirm image search. It appears on the rep-app page and on the storefront. I need to say which surface I designed first.

Customer outcomes can sit beside the screens, labeled. Accent Decor: about 40 minutes to about 5, and average order value from about $2,800 to $3,650. Orchid Lux: an order or quote in about 5 minutes, down from 45. Jaipur Living: 2 to 5 hours saved per rep each day, across the broader platform.

What I would do differently is recover the decision record while the Figma files still exist. The craft is in the small states: the similar-product save, the shared cart, the badge scan. A portfolio that only shows a catalog grid undersells that.

## Assumptions and gap-fills to verify

- Ownership split, team size, and dates are unknown.
- Shared quote-or-order cart is a proposed decision.
- Offline behaviour, scanner hardware, and the India/US merge need my memory of the screens.
- Current marketing screens may be later than my v1.
- Customer numbers stay labeled as customer outcomes.
