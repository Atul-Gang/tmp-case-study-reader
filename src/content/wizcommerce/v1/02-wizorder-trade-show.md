# Write the order while the buyer is still standing there

WizOrder and the trade-show floor · WizCommerce · Product Designer · Sep 2023 to Nov 2025

**TL;DR.** A wholesale order has to carry the buyer’s price, the case pack, the stock on hand, and a clean record the back office can trust. I designed the rep app so discovery, the cart, the quote, and the order lived in one place, including the trade-show scan that turns a booth conversation into an account. I do not have a personal metric for this work. Customer stories published later show how painful the old floor tools were, and how much time order writing used to take.

[EVIDENCE: `context/wizcommerce-kb/sales-rep-app/images/background-16-1536x1351.webp`. Caption: Current product UI. Three carts, availability on the line, and two exits: Create quote, Create order. Confirm this matches the cart I shipped.]

## The sale happens in the conversation

A rep at a market is not browsing. The buyer already knows the line. They want their price, a quantity that respects the case pack, a substitute if the SKU is gone, and something they can take back to the store.

The old tools split that job. Paper at the booth. Email later. A slow iPad app. A back office re-keying the order into the ERP.

Accent Decor’s published story is the clearest version of that pain. Their previous app ran slowly on iPads and never sat cleanly on NetSuite. Writing a single order end to end took around 40 minutes. Orchid Lux estimates an order or quote used to take 45 minutes. PD Home’s orders were locked to one iPad. Coastline Art’s reps could not see stock while they sold.

Those are customer accounts of the market WizCommerce sold into. My job was the product those reps held.

## One loop, from find to commit

I designed the order-taking app from scratch, for tablet and the rest of the surfaces a rep actually uses. The loop I had to make obvious:

1. Find the product, even from a partial SKU, a name, or a photo.
2. Apply this customer’s price.
3. Respect the minimum and the case pack.
4. Handle the out-of-stock moment without losing the sale.
5. Park a shortlist if the buyer is not ready.
6. Leave with a quote or an order.
7. Keep going if the Wi-Fi drops.

Current marketing describes WizOrder as offline-first, with a sync when the connection returns. PD Home later said reps could start an order on one device and continue on another. I still need to confirm which offline states, empty states, and sync conflicts I actually designed in v1. If the first version was thinner than today’s page, the case should say so.

[EVIDENCE: `context/wizcommerce-kb/sales-rep-app/images/wz-order-prd1-1536x1299.webp`. Caption: current discovery screen. Say whether image search shipped on the rep app, the storefront, or both, and which I designed first. Storefront image search is also shown in `b2b-ecommerce-platform/images/wzshbox1-1536x750.webp`.]

## When the SKU is gone, the sale can still move

Out of stock is a floor problem. The buyer is standing there. “I’ll check and email you” loses the moment.

View Similar was the save. The product card says the item is out of stock. The alternatives open beside it, each with its own availability and price, and each with a way to order now. Customer stories keep returning to this pattern. Port Style, Tremont, Sagebrook, and Pom Pom all talk about finding a substitute without leaving the order.

[EVIDENCE: `context/wizcommerce-kb/sales-rep-app/images/wizorder-2-1536x1299.webp`. Caption: current UI. Out-of-stock chair on the left. Three in-stock alternatives on the right, each with available quantity.]

## The cart had to hold more than a list of SKUs

A market conversation often starts as a shortlist and ends as a commitment. I designed wishlists so a rep could keep several collections, on a customer or for themselves, and come back to them. Catalogs sat next to that: pick products, choose a template, control price and grouping, and send the assortment. Indian clients used catalogs heavily. US clients asked for them. The Notion note is a merge of the India and US apps, which is an information-architecture problem, two selling habits, one product. I still need to describe the screens.

The cart itself grew. My notes list sorting and grouping, a container and volumetric summary, scanning, view similar and variants on the cart line, frequently-bought-together rails, item notes, and custom line items. The volumetric summary is the detail that proves this was wholesale software. A furniture buyer needs to see carton count, cube, and weight next to the total, so they know whether the order fills a container. I do not have that screen in the workspace. It needs a Figma export.

Quote and order share the cart in the current product. Create quote and Create order sit side by side. If that was my decision, the reason is the conversation: the same shortlist can leave as a proposal or as a commitment. I want to confirm that before the case states it as the decision.

[EVIDENCE: `context/wizcommerce-kb/sales-rep-app/images/wzord-2.webp` and `background-15-1536x1351.webp`. Caption: current cart actions, and a wishlist picker with named collections and item counts.]

## A badge scan had to create the account on the spot

My Notion dump is specific. Trade-show work had two scan jobs. Scan a product barcode and add it to the order. Scan a badge and capture the person, either with a handheld scanner or the device camera.

Accent Decor’s story shows why the badge scan mattered on their floor. They had used a separate tool. A second person hovered, or borrowed the phone, and typed each new customer in by hand. Reps who could not find an existing account created another one. Duplicates piled up. After badge scanning lived in the product, a scan linked the visitor to an existing account or created a new customer on the spot. That outcome belongs to Accent Decor. The design I can claim is the scan-to-account flow, once I confirm the screens.

[EVIDENCE: no scanner UI in the workspace scrape. Recover a Figma frame or a current screenshot of badge scan and product scan, and label which one is mine.]

## What the floor looked like after customers switched

These figures are from WizCommerce customer stories. They describe the company and the customer. They are not my personal results.

- Accent Decor: order writing from about 40 minutes to about 5. Average order value from about $2,800 to $3,650. Badge scanning at the Atlanta market.
- Orchid Lux: an order or quote in about 5 minutes, down from 45. The same story also cites 160 hours a month across a wider set of manual work, including inventory uploads and payments.
- Jaipur Living: 2 to 5 hours saved per rep each day, across the broader platform.

I left the larger show-revenue figures off this page on purpose. They do not tell a hiring manager what I designed.

## What I would show next to the screens

Four slides can carry the parts that do not need another essay. Trade-show scan. Catalog templates. Volumetric cart. The India and US wishlist merge. Each slide needs one caption and a frame I can stand behind.

The craft I want remembered is small and specific. A similar product when the SKU is gone. A cart that can become a quote. A badge scan that turns a booth conversation into an account.

## Assumptions and gap-fills to verify

- Proposed ownership, for me to correct: I owned the rep-app flows, the trade-show scan paths, and the cart, wishlist, catalog, and similar-product states. Engineering owned ERP sync. A PM owned rollout. Team size and dates are unknown.
- Offline behaviour, scanner hardware, and the India/US merge are named in my Notion dump. The screens are not described there.
- The shared quote-or-order cart is a proposed decision. Confirm it was mine.
- Current marketing screens may be later than my v1. Prefer my own frames if I still have them.
- No first-hand metric exists for this case. Customer numbers above stay labeled as customer outcomes.
- Accent Decor’s $975,000 Atlanta figure and similar revenue totals stay off the page unless I want one labeled proof band.
