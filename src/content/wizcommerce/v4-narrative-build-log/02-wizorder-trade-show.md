# The booth, the missing SKU, and the order that had to leave with the buyer

A market week is a bad place to discover that the order lives in four systems. Accent Decor later described their old floor that way. The previous app ran slowly on iPads and never sat cleanly on NetSuite. Writing a single order end to end took around 40 minutes. A second person typed badge details by hand. That story is theirs, published by WizCommerce. I am using it as the scene the product had to survive. My own record of the build is thinner: a Notion dump of the trade-show scans, the catalog and wishlist merge, and the cart upgrades, plus the fact that I designed the order-taking app from scratch.

## The moment it broke

The buyer is standing there. They want their price, a quantity that matches the case pack, a substitute if the SKU is gone, and something they can take back to the store. The rep has a tablet, a booth, and a connection that may drop.

Other customer stories name the same break from different angles. Orchid Lux put an old order or quote at 45 minutes. PD Home’s orders were locked to one iPad, so a buyer who walked away could not resume on another device. Coastline Art’s reps could not see stock while they sold. Those are customer accounts. They tell me what the floor punished. They do not tell me the date I started the file.

I designed the rep app as v1 work, by hand in Figma, for the surfaces a rep actually uses. The loop had to stay obvious under that pressure. Find the product. Apply this customer’s price. Respect the minimum and the case pack. Handle the missing SKU. Park a shortlist. Leave with a quote or an order. Keep going if the Wi-Fi drops.

## Dead ends and what the archive does not show

I do not have a record of a discarded prototype for WizOrder. I will not invent a failed test. The dead ends I can name are the old workflows customers described, and the gaps in my own notes.

The catalog-only app was the dead end of the category. A rep who can browse and still cannot see this buyer’s price, the case pack, or the stock has not finished the sale. Paper at the booth, email later, and a back office re-keying the order were the other dead end. The order was written twice.

Trade shows had a specific dead end. Accent Decor used a separate badge tool. A second person hovered, or borrowed the phone, and typed each new customer. Reps who could not find an existing account created another one. Duplicates piled up. Typing was the failure. The scan had to replace it.

My Notion notes name the work. They do not describe the screens. Offline states, scanner hardware, and the India and US merge are named and undescribed. If v1 was thinner than today’s marketing page, this log should say so once I confirm it.

## The pivot

The product decision was to keep the sale and the rules in one place.

Discovery had to accept a partial SKU, a name, an attribute, or a photo. A buyer on a floor may point instead of naming a SKU. Image search appears on the current rep-app page and on the storefront. I need to say which I designed first.

The out-of-stock save was View Similar. The current card marks the item out of stock. Alternatives open beside it, each with availability and price, and a way to order now. Customer stories from Port Style, Tremont, Sagebrook, and Pom Pom keep returning to a substitute found without leaving the order. I am treating that pattern as part of the rep app I designed. Confirm the screens.

The cart had to hold a shortlist. I designed wishlists so a rep could keep several collections, on a customer or for themselves. Catalogs sat beside that: pick products, choose a template, control price and grouping, and send the assortment. Indian clients used catalogs heavily. US clients asked for them. The notes call this a merge of the India and US apps. Two selling habits, one product. I still need the screens to tell that story properly.

The cart upgrades are where the wholesale craft shows. My notes list sorting and grouping, a container and volumetric summary, scanning, view similar and variants on the cart line, frequently bought together, item notes, and custom line items. The volumetric summary is the detail I would show large. Carton count, cube, and weight beside the total, so a furniture buyer can see whether the order fills a container. That frame is not in the workspace.

Quote and order sit on the same cart in the current product. Create quote and Create order are side by side. I am proposing that this was the decision: a market conversation often starts as a shortlist and ends as a commitment. Confirm it was mine.

Trade-show mode had two scans. Scan a product barcode and add it to the order. Scan a badge and capture the person. Handheld scanner or device camera. The badge scan had to link an existing account or create a new customer on the spot.

[EVIDENCE: current UI, confirm against my frames. `sales-rep-app/images/background-16-1536x1351.webp`, `wizorder-2-1536x1299.webp`, `background-15-1536x1351.webp`, `wzord-2.webp`. Recover scanner and volumetric frames.]

## Shipping into the wild

I do not have a launch date or a rollout note in the archive. What I have is the product customers later described, and the rule that their numbers are not mine.

Accent Decor’s published result: order writing from about 40 minutes to about 5. Average order value from about $2,800 to $3,650. Badge scanning built into the product, so a scan linked the visitor or created the customer. They also reported Atlanta market figures. I am leaving the large show-revenue number off this log. It does not show what I designed.

Orchid Lux: an order or quote in about 5 minutes, down from 45. The same story cites 160 hours a month across a wider set of manual work, including inventory uploads and payments. That wider number is not an order-app metric by itself.

Jaipur Living: 2 to 5 hours saved per rep each day, across the broader platform.

PD Home later said orders could start on one device and continue on another, and that reps could keep working offline and resume when the connection returned. Current marketing describes WizOrder as offline-first, with sync on reconnect. I need to confirm which of those states I designed in v1, including empty states and sync conflicts.

The iteration I can name from my own notes is the cart work and the catalog merge. Those came as upgrades to a product that already had to write orders. The notes do not say what failed in the first cart. I will not invent that failure.

## Aftermath and open edges

What stuck, if the screens confirm it, is a small set of floor decisions. A similar product when the SKU is gone. A wishlist that holds the shortlist. A cart that can become a quote or an order. A badge scan that turns a visitor into an account.

What remains open is the evidence. No scanner UI. No volumetric cart frame. No first-hand metric. No team size. No rejected wireframe. Current marketing screens may be later than the v1 I shipped. I would rather show a labeled gap than a borrowed demo chart.

The craft I want a reader to keep is the floor itself. Wholesale order writing is a conversation with rules. The app has to finish that conversation before the buyer walks away. Later AI recommendations can sit on top of that loop. They cannot replace it. This log stops at the open edges.

## What the current screens show, and what they do not settle

The current cart frame is the clearest picture of the loop. Three carts sit as tabs. Each line shows availability and price. Create quote and Create order sit at the bottom. That frame is current product UI. It matches the decision I still need to confirm: one cart, two exits.

The current similar-product frame shows the out-of-stock chair, then three alternatives, each with its own available quantity, price, and Order now. The craft detail is the quantity on the alternative. A substitute the rep cannot promise is another dead end.

The current wishlist frame shows named collections and counts: New Linen Style, Everyday Decor Refresh, Seasonal Neutrals. That matches the Notion job. A rep keeps more than one shortlist. I still need to confirm those names are demo data, which they almost certainly are, and that the wishlist model is the one I designed.

Current marketing also says WizOrder applies customer pricing, case packs, MOQs, and net terms as the order goes in, online or offline, then syncs to the ERP. The FAQ says reps can browse, build carts, capture orders, generate quotes, and apply customer pricing offline, and that the work syncs when connectivity returns. Those are current product claims. PD Home’s story supports the device and offline outcome from the customer side. Neither source tells me which of those states were in my v1. The log should keep that distinction.

Accent Decor’s story includes a custom freight program built into the app, with freight fields flowing into NetSuite. That may have been customer-specific configuration. I should not claim the freight design unless I remember doing it. The 40-minute to 5-minute order-writing change is the part of their story that belongs beside the rep app, labeled as their result.

If I recover the scanner frames, the log should show both inputs. Handheld scanner and device camera. Product scan and badge scan. The floor problem was speed and duplicate accounts. The design problem was making the scan create or link the record without a second person typing.

The volumetric cart, if recovered, should be cropped so carton count, cube, and weight sit next to the total. That crop is the proof this was wholesale software.

## Assumptions and gap-fills to verify

- The opening scene uses Accent Decor’s published story as market context. It is not a scene I personally witnessed in the archive.
- Ownership, dates, and team are unknown. Proposed ownership: I owned the flows, scans, cart, wishlist, catalog, and similar-product states. Engineering owned ERP sync.
- Shared quote-or-order cart is a proposed decision.
- Offline behaviour and the India/US screens need my memory.
- Customer numbers stay labeled as customer outcomes.
- No testing dead end is recorded. None is invented here.
