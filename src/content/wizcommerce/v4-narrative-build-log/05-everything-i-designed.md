# The account that took two weeks, and the modules under the sale

Onboarding a wholesale customer took 1 to 2 weeks. My Org Settings note is specific about why. Every customer had different products, data, and workflows. The platform had to be fitted to that account. The fitting was grunt work for onboarding and development. A later change took days. That bottleneck is the opening scene for the rest of the platform. The sales screens could be ready, and the account could still be waiting.

I designed these modules from scratch, by hand, as part of the same first job. This log walks the build in the order the dependence shows up: catalog, settings, sync, the daily account view, options, and the work that did not ship.

## The moment it broke

A new customer did not arrive as a standard setup. Their catalog was theirs. Their ERP was theirs. Their product options were theirs. If only specialists could touch those things, every launch waited.

The catalog break was dependence. Product information lived with the onboarding team. Customers could not upload or edit products, categories, collections, and attributes themselves. The interface for that work was hard to use. Every season became a queue.

The sync break was the same shape, one system over. Manual integration was slow and easy to get wrong. Developers wrote custom connections for each client. Onboarding could not manage the sync. The rep app and the storefront could only be honest if stock, price, and orders actually moved.

The sales day had its own break. Reps switched tools to find orders, quotes, invoices, payments, leads, and the next account to call. My dashboard note is about putting that morning view in one place. My Wiz AI note is about purchase probability, outreach status, and saved filter views, so the call list did not have to be rebuilt from scratch.

## Dead ends and the work that stopped

I do not have discarded prototypes for these modules in the archive. I will not invent them. The recorded dead ends are the old operating pattern, and one project that was built and then deprioritized.

Dispatch was a two-day sprint. Tracking shipments and delivery routes mattered for food clients, and the project was a way into a new set of customers. I researched other platforms, watched demos, flowed the work, designed the UI, and prototyped it. Then it was deprioritized because of development load and low bandwidth. The log keeps it as unshipped work.

AI Chatbot is a heading in my Notion dump with no problem statement. I cannot tell from the archive whether it was Kai, a buyer-facing bot, or a dropped exploration. It stays an open edge.

The other dead end is evidentiary. Most of these modules have no screen in the workspace scrape. A marketing logo row is not a mapping UI. A CRM activity dated 27 Jul 2026 is later than my last day, 28 Nov 2025. A dashboard crop with demo revenue figures is not my dashboard. Using those artifacts would be the wrong way to fill the gap.

## The pivot

The platform decision was to move ordinary changes to the people who had to finish them.

PIM: single and bulk upload, and categories, collections, and attributes in one place. The customer’s team could manage product info. Onboarding got the weeks back. Bulk mattered because a new season arrives as a file.

Org Settings: configs an onboarding person could run, written so the setup could happen in hours. The customer could also change settings without waiting on engineering. My notes say this freed development bandwidth. The resume says the admin panel saves about 72 hours per client. That figure needs a source. The Notion claim, weeks down to hours, is the one I can describe from my own notes.

Integrations console: push and pull workflows, a visual attribute map, and controls onboarding could run. My notes say deployment went from days to hours. Confirm this is the resume’s Data Sync Engine before the 40-hour weekly claim is attached.

CRM: the account as the object. History, pipeline, a quote, the reorder that is due. I designed it as part of the platform. I need my own frames.

Dashboard: orders, quotes, invoices, payments, leads, and a customer-level read, in one place.

Wiz AI: insights and purchase probability, outreach status, and saved views a rep could keep.

Modifiers: options and sub-options, so a finish or an add-on did not need a new SKU. The seller set them up. The buyer picked them. The choice had to reach the order and the price.

Order-entry review is a separate claim. Current UI matches an emailed request to internal SKUs, flags a PO price that misses the ERP price, and offers Apply. Howard Elliott’s story says Ella cut their order processing to about 15 minutes. If I designed that review flow, the human check is the work. If I only supported the agents, the screens stay unclaimed.

[EVIDENCE: recover PIM, Org Settings, mapping, CRM, dashboard, Wiz AI, modifier, and Dispatch frames. Current review UI, unclaimed until confirmed: `ai-order-quote-automation/images/background-34.webp` and `background-36.webp`.]

## Shipping into the wild

I do not have rollout notes for these modules. What I can say is who they were for. Onboarding teams. Catalog managers. Reps starting the day. Customers who needed to change a setting or a product without a ticket.

The sales cases show the other half of the same platform. A storefront price list only works if the catalog and the account exist. A rep cart only works if stock and price have synced. An assistant only answers well if the account data is there. These modules were how that data and those rules got into the system.

Website, marketing, and pitch-deck work is on the resume as a contribution to go-to-market. It can be a short strip here only if I still have the assets.

The four long cases remain the deep stories. This log is the build record of the breadth. It should link to those cases and not retell them.

## Aftermath and open edges

What stuck is the shape of the job. Twenty-plus sub-products, designed from scratch, mostly as v1, across web, tablet, and mobile. The resume says that. My own description says I created the wholesale sales and operations products from scratch, and that I did not have many metrics.

What remains open is almost the whole visual record for this page. PIM, Org Settings, the mapping UI, modifiers, Wiz AI, Dispatch, and my CRM and dashboard frames still need to be recovered. Resume hour claims need sources. AI Chatbot needs an identity. Wiz AI versus Kai needs a sequence. The Ella review screen needs a yes or no.

Dispatch remains the cleanest unresolved story, because the outcome is known. It did not ship. Labeling that is better than leaving it out.

The principle from this stretch of the job is plain. The sales screen is only as true as the catalog, the settings, and the sync underneath it. Later AI products still depend on that foundation. The architecture story belongs to Interact AI. This log ends with the missing frames and the unshipped sprint.

## How I would walk the missing frames

If the Figma exports come back, this log should slow down on four screens and keep the rest as tiles.

The PIM screen should show both paths: one product, and a bulk file. Beside it, categories, collections, and attributes. The caption should say who the screen is for. The customer’s catalog manager, and the onboarding person who no longer has to do every edit.

The Org Settings screen should show a config a non-engineer can finish. My notes ask for examples of the configs. Without an example, “readable configuration” stays abstract. One real setting, named, would do more than a paragraph.

The integrations screen should show the map. Customer field on one side, platform field on the other, and the push or pull direction. The caption should say the mismatch is visible before the sync runs. Logo rows of ERPs do not show that.

The modifier screen should show the seller setup and the buyer choice. Options and sub-options. The order line carrying the choice and the price. Framed art or lighting is the right example if that is what the mockup shows.

CRM and the dashboard can stay shorter if the frames are mine. Account timeline. Morning list of orders, quotes, invoices, payments, and leads. The current CRM activity screen stays out, because its dates are July 2026. The demo revenue chart stays out, because the figures are marketing numbers.

Wiz AI should be shown only if I can separate it from Kai. Purchase probability, outreach status, and a saved filter view are a different job from a chat panel. If the only surviving screens are copilot cards, I should say the Wiz AI frames are missing.

Dispatch should show one wireframe or one prototype still, labeled unshipped. The research note is thin: other platforms, YouTube demos. That is enough to say I looked at the category. It is not enough to claim a shipped logistics product.

Order-entry review should be shown only after I say whether the review screen was mine. The current frames are strong. An email request becomes matched SKUs. A PO price that misses the ERP price is flagged. Apply accepts the suggested ERP price from the customer price list. That human check is exactly the kind of screen a 2026 portfolio wants. Wanting the screen is not the same as having designed it.

## Assumptions and gap-fills to verify

- The two-week onboarding scene is from my Org Settings note. It is a bottleneck, and the archive does not record a specific customer in that scene.
- Module ownership follows the Notion dump and my own description of the work. Screen-level decisions need confirmation.
- Resume hour claims need sources.
- Post-tenure CRM screens and demo dashboard charts are not evidence of my v1.
- AI Chatbot, Wiz AI versus Kai, and Ella review UI need a decision.
- Dispatch stays labeled as unshipped.
- No discarded prototype is recorded for these modules. None is invented here.
