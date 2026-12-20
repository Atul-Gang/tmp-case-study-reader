# The sales screen is only half the platform

A rep app and a storefront can look finished while the business still waits on onboarding to fix a catalog, on engineering to change a setting, and on a developer to stand up a sync. I designed the quieter half of WizCommerce: PIM, Org Settings, the integrations console, CRM, the dashboard, Wiz AI, and product modifiers. Those modules are the craft foundation under the sales surfaces.

## The conventional wisdom

Portfolio craft in B2B often follows the visible sale. Show the cart, the storefront, the assistant. The admin tools are treated as settings pages, too plain to discuss. The implied belief is that the product is the screen the buyer or the rep touches.

That belief fails in wholesale software. The sale depends on catalog data, account rules, ERP sync, and a setup someone had to finish. If those jobs stay hard, the sales UI is a demo.

## Why the obvious pattern breaks

Catalog dependence breaks the season. Products, collections, and attributes change. If only the onboarding team can upload and edit that data, every correction becomes a queue. The customer waits, and the storefront shows yesterday’s catalog.

Generic onboarding breaks the first weeks. My notes say every customer had different products, data, and workflows. A generic setup forced 1 to 2 weeks of onboarding, plus hours of grunt work. A later change took days. The sales tools could be ready in a demo and still be wrong for the account.

Custom integrations break the same way, one layer down. A new customer arrived with another system of record. Developers wrote custom syncs. Onboarding could not manage the sync alone. Deployment stayed measured in days, and mistakes in field mapping became data errors the reps later had to sell around.

A SKU for every variation breaks the catalog from the other direction. Framed art, lighting, and furniture need finishes, sizes, and add-ons. A new SKU for each combination makes search, stock, and ordering worse. The buyer still needs the option. The warehouse still needs a specific line.

A sales dashboard that copies demo revenue breaks trust in a portfolio. The current marketing crop with booked-revenue figures is not evidence of the dashboard I designed. CRM screens in the scrape dated July 2026 are later than my tenure. Using them as my work would be a craft failure of a different kind: showing the wrong artifact.

## The mental-model shift

The reframe is to design the platform for the person who has to make the sales surfaces true.

Sometimes that person is on the onboarding team. Sometimes it is the customer’s own catalog manager. Sometimes it is the rep who needs the account, the reorder, and the call list in the morning. The sales conversation is the destination. The configuration is what makes the conversation honest.

I designed these modules from scratch, by hand, as v1 work. The long cases cover the sales and AI surfaces. This essay is the systems argument for the rest.

## Anatomy of the shipped system

PIM was the catalog half of customer independence. I designed single and bulk upload, and a way to create and edit categories, collections, and attributes in one place. Bulk mattered because a new season arrives as a file. The interface had to be plain enough that the customer’s team could manage product info without waiting on onboarding. The scrape has no PIM screen. The claim waits on a Figma export.

Org Settings was configuration made readable. I designed an admin surface so someone on the onboarding team could set up an account in hours, and so the customer could change settings without a development ticket. My notes say weeks became hours, and development bandwidth came back. The resume says the admin panel saves about 72 hours per client. That figure needs a source. The Notion claim is the one I can describe from my own notes. The frames are missing.

The integrations console was a mapping tool. Push and pull workflows, a visual attribute map, and controls an onboarding person could run. My notes say deployment went from days to hours. The resume’s Data Sync Engine line, about 40 hours a week per customer, needs a source and a confirmation that it names this console. The mapping UI is not in the scrape. ERP logo rows on marketing pages are not a substitute.

CRM kept the account as the object. History, pipeline, a quote from the account, the reorder that is due. I designed it as part of the same platform. The current activity screen in the scrape shows a date of 27 Jul 2026, after I left. I need my own frames before CRM appears as visual proof.

The dashboard was the morning view. Orders, quotes, invoices, payments, leads, and a customer-level read, in one place. The Notion note is about not switching tools to answer a basic question. I need my dashboard frame. The marketing chart stays off the page.

Wiz AI was the earlier read on who to call. Purchase probability, outreach status, and saved views, a sort and filter combination a rep could keep. If later copilot screens are a different product, they should not stand in for this module. I need to confirm the sequence with Kai.

Modifiers kept the option on the product. Options and sub-options, a setup side for the seller, a selection side for the buyer, and a path into the order and the price. My notes still ask for the mockup. Framed art and lighting are the cases that make the decision obvious.

Two items stay small on purpose. AI Chatbot is a heading with no problem statement. I need to say whether it was Kai, a buyer-facing bot, or a dropped exploration. Dispatch was a two-day shipment-tracking sprint. I researched, flowed, designed, and prototyped it. It was deprioritized. An unshipped tile, labeled, is the honest artifact.

Order-entry review may be a fifth long story or a tile. Current UI matches email lines to internal SKUs, flags a PO price that misses the ERP price, and offers Apply. Howard Elliott’s story says Ella cut order processing to about 15 minutes. If I designed that review flow, the human check is the design. If I only supported the agents, the screens stay unclaimed.

[EVIDENCE: recover PIM, Org Settings, mapping, modifier, dashboard, and Dispatch frames. Current review UI, unclaimed until confirmed: `ai-order-quote-automation/images/background-34.webp` and `background-36.webp`.]

## Why these modules belong in one essay

A hiring manager does not need twelve short cases about admin screens. They do need to see that the sales work sat on a platform. PIM, settings, sync, CRM, the dashboard, insights, and modifiers are the reason a storefront could show a real catalog and a rep could trust a price. Leaving them out would make the job look narrower than it was.

The essay also has to stay honest about thin evidence. A missing screenshot is a gap. A borrowed marketing screen from after I left is a mistake. The principle survives a placeholder. It does not survive a false artifact.

## The principle that travels

Design the system that feeds the sale. Give catalog work to the customer’s team. Make onboarding a configuration job. Let a non-engineer map a sync. Keep options on the product. Show only the screens that are actually yours.

That principle is the unglamorous half of the pre-AI foundation. Later AI products still depend on catalog data, account rules, and a sync someone can operate. The architecture story belongs to Interact AI. This essay stays with the platform work that made the sales screens possible.

## Assumptions and gap-fills to verify

- Module ownership follows my Notion dump. Screen-level decisions need confirmation.
- Resume hour claims need sources.
- Post-tenure CRM screens and demo dashboard charts are not evidence of my v1.
- AI Chatbot, Wiz AI versus Kai, and the Ella review UI need a decision.
- Dispatch stays labeled as unshipped.
- Most module frames are missing from the workspace.
