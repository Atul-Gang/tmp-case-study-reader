# Back-office design is product design

If the only screens that count are the ones a buyer or a rep touches, the platform will still fail in the first two weeks of an account. I designed Org Settings, the integrations console, PIM, and product modifiers so the people who set up a wholesale customer could finish the job. This essay treats those four modules as one argument.

## The conventional wisdom

Admin tools are often designed last, or designed for the engineer who already understands the data model. The sales experience gets the craft. Configuration gets a form. Integration gets a ticket. Catalog cleanup gets an onboarding specialist. Product options get another SKU.

That split feels efficient. The specialist knows the system. The customer should not have to. In a wholesale platform, the split becomes the bottleneck.

## Why the obvious pattern breaks

Onboarding time is a product failure. My notes say a customer took 1 to 2 weeks to onboard, with hours of grunt work, because every account had different products, data, and workflows. A later customization took days. The sales team could be trained on a demo account and still wait for the real one.

A developer-owned integration repeats the wait. Manual sync was slow and easy to get wrong. Development built custom connections. Onboarding could not run the sync alone. The rep app and the storefront can only show stock and price if that sync exists. A beautiful cart on top of a broken map is a sales problem with an admin cause.

Catalog queues break the customer’s season. Products, collections, and attributes change after launch. If only onboarding can upload and edit that data, the customer’s team is stuck, and onboarding never gets the week back. A single-product form is not enough. A new season arrives as a file.

SKU explosion breaks the sales UI from underneath. Every finish, size, or add-on as its own product makes search longer and stock harder to trust. The buyer still has to choose. The order still has to carry the choice and the price. Hiding the option, or multiplying the SKU, both fail.

## The mental-model shift

The reframe is to treat setup, sync, catalog, and options as user-facing work.

The user may be an onboarding person, a catalog manager, or a buyer choosing a finish. None of them should need a developer to complete a normal change. The interface has to expose the rule, the field, or the option in language that person can act on.

I designed these as v1 modules, from scratch, by hand. The notes record the problems and the shipped direction. They do not record rejected sketches. I will not invent a workshop. The anatomy below stays with what the notes and the product logic support.

## Anatomy of the shipped system

Org Settings had two users. Someone on the onboarding team needed to stand up an account in hours. The customer needed to adjust setup without opening a ticket. The design problem was readable configuration. The same settings a developer used to touch had to be written so a non-engineer could finish. My notes say the outcome was time, and development bandwidth returned to the team. The resume’s 72-hour claim stays off this essay until it is sourced. The frames are not in the workspace.

The integrations console had to make a mismatch visible. An onboarding person could create a push or pull sync and map attributes field to field. Both sides of the map, the customer’s field and ours, needed to be on screen before the sync ran. My notes say deployment went from days to hours. Confirm this is the resume’s Data Sync Engine before the 40-hour claim is attached. The later mapping work in my next role is a different story. This module stays about onboarding speed. The screen is missing, so the essay cannot yet show the map.

PIM had to handle both the single edit and the bulk file. A catalog manager needed to upload one product or a season, and to manage categories, collections, and attributes from one place. The measure in my notes was independence. The customer’s team could do the catalog work. Onboarding got the interruption back. The interface had to be usable without a training week. Upload and attribute screens still need to be recovered.

Modifiers kept the choice on the product. The seller set up options and sub-options once. The buyer picked them while ordering. The choice traveled into the order and the price, so the warehouse still saw a specific line. Framed art and lighting make the case. Size, finish, and add-ons change the order. They do not each deserve a new SKU. I need to confirm where buyers picked those options in my version, on the rep app, the storefront, or both. The mockup my notes ask for is still missing.

These four modules only work as a set. A mapped sync that lands in a catalog the customer cannot edit still creates a queue. A clean catalog with a new SKU for every finish still becomes unusable. Settings that only engineering can change still hold onboarding at two weeks. The craft is the handoff: each module removes one reason the customer has to wait.

[EVIDENCE: recover Org Settings, mapping, PIM, and modifier frames named in `context/core/notion-projects-dump.md`.]

## What this essay will not claim

No sourced metric belongs here yet. “Weeks to hours” and “days to hours” are my notes. The resume hour figures may describe the same work. They may not. Until I can say which, the outcome is the consequence. An onboarding person can finish a setup. A customer can fix a catalog. A sync can be mapped without a new build. An option can stay an option.

I would also drop any of the four stories if I cannot name the decision in my own words. A module list is not a design argument.

## The handoff is the design

Each module has a moment where the work changes hands. Org Settings hands a finished account from onboarding to the customer. The integrations console hands a mapped sync from a one-time build to a person who can run it again. PIM hands catalog edits from onboarding to the customer’s team. Modifiers hand a chosen finish from the buyer to the warehouse, without inventing a product.

Those handoffs are the interaction design. A settings page that only an engineer can read fails the first handoff. A field map that hides one side of the match fails the second. A catalog tool that cannot take a season file fails the third. An option that never reaches the order fails the fourth. I designed the modules so the next person could continue. The missing screens are why that claim still needs the artifacts.

## The principle that travels

Design the back office for the person who has to finish the setup today. Show the rule, the field map, the bulk file, and the option. Keep the developer for the change that is actually new.

That is platform craft, and it is part of the foundation before the AI chapter. Later products still need catalog data, account settings, and a sync someone can operate. The architecture of those later systems belongs to Interact AI. This essay stays with the first job: make the ordinary change possible without a ticket.

## Assumptions and gap-fills to verify

- The four decisions are read from my Notion notes. Confirm I can name each one in my own words.
- Rejected alternatives are not recorded. This essay describes the failure of the old pattern, and does not invent a discarded prototype.
- Resume hour claims need sources.
- Screens for all four modules are missing.
- Where modifiers appeared for the buyer, rep app or storefront, needs confirmation.
