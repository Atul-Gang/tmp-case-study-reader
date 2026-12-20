# A wholesale order app is a conversation, with rules

The catalog is the easy picture. The hard product is the minute when a buyer is standing in front of a rep, and the order has to carry their price, their quantity rules, the stock that is actually there, and a record the back office can trust. I designed WizOrder and the trade-show scans around that minute.

## The conventional wisdom

Order-taking software is often designed as a mobile catalog. Search, a product grid, a cart, a submit button. The pattern comes from consumer shopping, with a wholesale label on top. If the rep can browse, the thinking goes, the order will follow.

That pattern fails on a trade-show floor and in a showroom. The buyer already knows the line. Browsing is not the job. The job is to finish a correct order while the conversation is still happening.

## Why the obvious pattern breaks

A consumer cart assumes one public price. A wholesale cart cannot. The price belongs to the customer. If the rep has to leave the order to look up a price list, the conversation breaks.

A consumer cart assumes a quantity of one is always legal. Wholesale quantity is a rule. Case packs, minimums, and increments decide whether the order can be fulfilled. A cart that accepts a broken quantity creates work for the back office and a surprise for the buyer.

Stock is part of the sale. Coastline Art’s published story is the simple version: reps could not see stock while they sold. A catalog that hides availability forces a promise the warehouse may not keep.

Out of stock is a floor event. “I’ll check and email you” ends the moment. The buyer is still there. The substitute has to be visible, with its own availability, or the sale leaves with the buyer.

The old tools split the job across paper, email, a slow iPad app, and a back office that re-keyed the order. Accent Decor’s story puts the old end-to-end order at about 40 minutes, on an app that ran slowly and never sat cleanly on NetSuite. Orchid Lux puts an old order or quote at 45 minutes. PD Home’s orders were locked to one iPad. Those are customer accounts of the market. They name the failure modes the product had to survive.

Trade shows add two more breaks. New visitors arrive faster than anyone can type. Accent Decor used a separate badge tool, and a second person typed each name. Duplicates piled up. And the network fails. A market booth is a bad place to discover that the cart lived only in the cloud.

## The mental-model shift

The reframe is to treat the order as the conversation, and the catalog as one instrument inside it.

The rep is not shopping. The rep is holding a customer’s rules, a live assortment, and a commitment that may leave as a quote or as an order. The interface has to keep those rules visible, and it has to offer a next step when the first SKU fails.

Trade-show mode is the same reframe under worse conditions. Identify the person quickly. Add the product quickly. Do not create a second data-entry job beside the sale.

I designed this from scratch, as v1 work, by hand in Figma. The archive does not contain a rejected wireframe set. The argument below follows the shipped loop and my Notion notes. Where I infer a rejected path, the assumption list says so.

## Anatomy of the shipped system

The loop I had to make obvious was short enough to remember on a noisy floor.

Find the product from a partial SKU, a name, an attribute, or a photo. Apply this customer’s price. Respect the minimum and the case pack. Handle the missing SKU. Park a shortlist if the buyer is not ready. Leave with a quote or an order. Keep going if the connection drops.

Discovery under time pressure is a search problem, and a photo problem. A buyer may point at a product instead of naming a SKU. Image search appears on the current rep-app page and on the storefront. I need to say which surface I designed first.

View Similar is the edge case that proves the system. The current card marks the item out of stock. The alternatives open beside it, each with availability and price, and each with a way to order now. Customer stories from Port Style, Tremont, Sagebrook, and Pom Pom keep returning to a substitute found without leaving the order. The craft is the availability on the alternative. A similar product that is also gone is a second dead end.

The cart had to hold more than SKUs. I designed wishlists so a rep could keep several collections, on a customer or for themselves. A market conversation often starts as a shortlist. Named wishlists, with counts, are how the shortlist survives the next booth.

Catalogs sat beside that. Pick products, choose a template, control price and grouping, send the assortment. Indian clients used catalogs heavily. US clients asked for them. My notes call this a merge of the India and US apps. That is an information-architecture problem: two selling habits, one product. I still need the screens to describe the merge properly.

The cart upgrades in my notes are the wholesale details. Sorting and grouping. A container and volumetric summary. Scanning on the cart. View similar and variants on the line. Frequently bought together. Item notes. Custom line items. The volumetric summary is the one I would crop large. A furniture buyer needs carton count, cube, and weight beside the total, to know whether the order fills a container. That screen is not in the workspace.

Quote and order share the cart on the current product. Create quote and Create order sit side by side. I am proposing that this was the decision: the same shortlist can leave as a proposal or as a commitment. Confirm it was mine.

Trade-show mode had two scan jobs. Scan a product and add it to the order. Scan a badge and capture the person. Either a handheld scanner or the device camera. The badge scan had to link an existing account or create a new customer. Accent Decor later described the result on their floor: the wait dropped, and duplicates dropped. That outcome is theirs. The design claim is the scan-to-account flow, once I confirm the screens.

Offline is part of the system, and I have to be careful. Current marketing describes WizOrder as offline-first, with sync when the connection returns. PD Home later said an order could move from one device to another, and that reps could keep working when connectivity dropped. I need to confirm which offline states, empty states, and sync conflicts I designed in v1. If the first version was thinner, the essay should say so. MVP honesty is part of the craft story.

[EVIDENCE: current UI, confirm against my frames. `sales-rep-app/images/background-16-1536x1351.webp`, `wizorder-2-1536x1299.webp`, `background-15-1536x1351.webp`, `wzord-2.webp`, `wz-order-prd1-1536x1299.webp`. Scanner and volumetric frames still need to be recovered.]

## What I will not claim as impact

I do not have a personal metric for WizOrder. Customer stories can sit beside the screens, labeled. Accent Decor: order writing from about 40 minutes to about 5, and average order value from about $2,800 to $3,650. Orchid Lux: an order or quote in about 5 minutes, down from 45. Jaipur Living: 2 to 5 hours saved per rep each day, across the broader platform. Larger show-revenue figures stay off this page. They do not show what I designed.

## The principle that travels

Design the wholesale order as a conversation with rules. Keep price, quantity, stock, and the substitute in the same place as the sale. Give the shortlist a way to become a quote or an order. Treat a dead network and a new visitor as normal floor conditions.

That is the pre-AI craft foundation. Later AI features can recommend a product. They cannot repair an order flow that loses the buyer’s price or the missing SKU. The next chapter can talk about AI sales experiences. This essay stays with the floor.

## Assumptions and gap-fills to verify

- Shared quote-or-order cart is a proposed decision.
- Offline behaviour, scanner screens, volumetric cart, and the India/US merge need my frames and my memory.
- Current marketing screens may be later than my v1.
- Customer numbers stay labeled as customer outcomes.
- No rejected wireframes are recorded in the archive. The essay does not invent a testing failure.
