# Four short decisions from the rest of the platform

These are supporting stories. Each one is here only if the decision holds after I review it. If a module is just a feature list, it stays a tile in the visual essay.

## Org Settings: setup should not wait on engineering

Onboarding a wholesale customer meant fitting the platform to that company’s products, data, and habits. The default path took 1 to 2 weeks, and a later change took days, because the people closest to the customer could not safely change the system.

I designed Org Settings for two users. Someone on the onboarding team, who needed to stand up an account in hours. And the customer, who needed to adjust their own setup without opening a development ticket. The design problem was readable configuration: the same settings a developer used to touch, written so a non-engineer could finish the setup. The outcome in my notes was time, and development bandwidth returned to the team.

[EVIDENCE: recover the Org Settings frames named in the Notion dump. The resume’s 72-hour claim stays off this story until it is sourced.]

## Integrations: map the fields, do not write a new connector each time

Every new customer arrived with another system of record. The old path was a custom integration, written by developers, slow to stand up, and hard for onboarding to touch.

I designed a console where an onboarding person could create a push or pull sync and map attributes visually, field to field, without waiting for a custom build. My notes say that cut deployment from days to hours. The screen had to show both sides of the map, the customer’s field and ours, so a mismatch was visible before the sync ran. The later field-mapping work in my next role is a different story. This one stays about onboarding speed.

[EVIDENCE: recover the mapping UI. Confirm this console is the Data Sync Engine on the resume before any hours claim is attached.]

## PIM: the customer should be able to fix their own catalog

Catalog data is never finished. Products change, collections change, attributes change. When only the onboarding team could upload and edit that data, every correction became a queue.

I designed PIM so a customer could upload one product or a bulk file, and manage categories, collections, and attributes from one place. The interface had to be plain enough that a catalog manager could do the job without a training week. Bulk upload mattered as much as the single edit, because a new season arrives as a file. The measure of success was simple. The customer’s team could do the catalog work, and onboarding got the interruption back.

[EVIDENCE: recover a PIM upload screen and a category or attribute screen.]

## Product modifiers: keep the option on the product

Wholesale catalogs fill up when every finish, size, or add-on becomes its own SKU. Buyers still need those choices, and the order still needs the right price.

I designed modifiers as options and sub-options on the product. The seller sets them up once. The buyer picks them while ordering, on the rep app or the storefront. The choice travels into the order and the price, so the warehouse still sees a specific line. Framed art and lighting are the obvious cases: size, finish, and add-ons change the order without deserving a new SKU each time. The catalog stays smaller, and the order stays specific.

[EVIDENCE: the Notion dump still asks for the modifier mockup. Recover it before this story is published.]

## Assumptions and gap-fills to verify

- Each story assumes I can name the decision in my own words. If I cannot, drop that story back to a visual-essay tile.
- No metrics are attached here until the resume and Notion figures are sourced.
- Screens for all four modules are missing from the workspace.
