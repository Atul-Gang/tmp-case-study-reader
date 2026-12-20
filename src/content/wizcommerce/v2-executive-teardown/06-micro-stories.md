# Four platform decisions, written as a memo

Product Designer · WizCommerce · Sep 2023 to Nov 2025

These four modules share one bet: the people closest to the customer should be able to change the system without waiting on engineering. I designed Org Settings, the integrations console, PIM, and product modifiers as v1 tools. I have no sourced metric for them. The outcome I can describe from my notes is time returned to onboarding, and catalogs that customers could maintain themselves.

## The bet and the shipped outcome

Wholesale software fails in the back office as often as it fails on the sales floor. I designed configuration, sync, catalog editing, and product options so onboarding staff, catalog managers, and buyers could finish those jobs. My scope was the product design of each module. The screens are not in this workspace. This memo stays close to my Notion notes.

## The real bottleneck

A new wholesale customer does not arrive with a standard catalog, a standard ERP, or a standard set of product options. The bottleneck is variation. Every account has different data, a different system of record, and products that change by finish, size, or add-on. If each variation becomes a ticket, onboarding and development absorb the work, and the customer waits.

## Three load-bearing decisions

The notes record what shipped. They do not record a rejected alternative in a meeting. The rejected paths below are proposed, and I need to confirm them.

**1. Readable configuration, or another developer-owned admin.**
Org Settings shipped for two users. An onboarding person needed to stand up an account in hours. The customer needed to adjust setup without a development ticket. The design problem was readable configuration: settings a developer used to touch, written so a non-engineer could finish. My notes say the old path took 1 to 2 weeks, and a later change took days. The proposed rejected path is keeping those configs inside engineering. The resume’s 72-hour claim stays off until it is sourced.

**2. A visual field map, or a custom connector per client.**
The integrations console shipped so an onboarding person could create a push or pull sync and map attributes field to field. The screen had to show both sides of the map, so a mismatch was visible before the sync ran. My notes say that cut deployment from days to hours. The proposed rejected path is a custom integration written by developers for each new customer. Confirm this console is the Data Sync Engine on the resume before any hours claim is attached. The later field-mapping work in my next role is a different story. This one stays about onboarding speed.

**3. Options on the product, or a new SKU for every variation.**
Modifiers shipped as options and sub-options. The seller sets them up once. The buyer picks them while ordering. The choice travels into the order and the price, so the warehouse still sees a specific line. Framed art and lighting are the obvious cases. The proposed rejected path is a new SKU for every finish, size, or add-on. That path fills the catalog until it is unusable. PIM sits beside this decision. A customer could upload one product or a bulk file, and manage categories, collections, and attributes from one place. Bulk upload mattered because a new season arrives as a file. The interface had to be plain enough for a catalog manager to use without a training week.

## Hand-crafted execution

I designed these modules from scratch, by hand, as part of the same platform as the storefront and the rep app. Onboarding teams were a primary user. That changes the design. The console and the settings surface had to be operable by someone who was not an engineer, under the time pressure of a new account.

I cannot show the craft until the frames are recovered: Org Settings configs, the mapping UI, a PIM upload, and the modifier mockup my notes still ask for. Publishing invented screens would be worse than publishing a gap.

## What broke, and what I would do differently

What broke is the record. I have the problem, the shipped direction, and the intended user. I do not have the screens, a date, or a sourced hour count. I would not upgrade “weeks to hours” or “days to hours” into the resume figures until I know they measure the same thing.

I would also drop any of these four stories back to a tile if I cannot name the decision in my own words. A feature list does not become a decision because the portfolio needs one.

If the decisions hold, the principle is small and reusable. Design the back office for the person who has to finish the setup today. Leave the architecture story of later mapping work to the next chapter.

## Assumptions and gap-fills to verify

- Each rejected path above is proposed, not quoted from a decision log.
- No metrics are attached until the resume and Notion figures are sourced.
- Screens for all four modules are missing.
- “On the rep app or the storefront” for modifiers needs confirmation of where buyers actually picked options in my version.
