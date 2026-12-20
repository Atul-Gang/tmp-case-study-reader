# A new customer, a different ERP, and four jobs that could not wait on a ticket

Every new wholesale customer arrived with a different catalog, a different system of record, and products that changed by finish, size, or add-on. My notes say onboarding took 1 to 2 weeks, and a later change took days, because the people closest to the customer could not safely change the platform. That is the scene these four modules share. I designed Org Settings, the integrations console, PIM, and product modifiers so the ordinary change did not have to become a development ticket.

This log follows those four builds as one stretch of platform work. The screens are missing. The sequence below stays with the notes.

## The moment it broke

The account was sold. The sales tools were not yet true for that customer.

Their products were not in the catalog, or the categories were wrong. Their ERP did not speak the platform’s fields. Their settings did not match how they sold. Their products had options the SKU list could not carry cleanly. Onboarding and development absorbed the difference. The customer waited.

I wrote the Org Settings problem in those terms. Every customer had different products, data, and workflows. A generic platform was the wrong default. The fitting took 1 to 2 weeks and hours of grunt work.

The integrations note is the same break in data form. Manual sync was time-consuming and error-prone. Development spent time on custom connections. Onboarding could not manage synchronization alone.

The PIM note is the catalog form. Product information management was slow. Customers depended on onboarding to manage product data. The interface was hard to use.

The modifier note is the product form. Customers needed variations. The system could not handle those modifications cleanly. Orders went wrong. Sales were missed. A new SKU for every variation was the clumsy way out.

## Dead ends and what I will not invent

The archive does not contain a failed prototype for these four modules. I will not invent a usability test. The dead end I can name is the old path.

Keep settings with engineering, and every customization waits days. Write a custom integration per client, and onboarding stays blocked. Keep catalog edits with the onboarding team, and every season becomes a queue. Create a SKU for every finish, and the catalog fills up until search and stock stop being usable.

My notes still ask for pictures: Org Settings frames, the modifier mockup. The integrations and PIM sections describe the solution and leave the screens unstated. The missing artifacts are an open edge, and they are also the reason this log cannot yet show the ugly first pass.

## The pivot

The shared decision was to give the ordinary change to a non-engineer.

Org Settings was designed for two users. Someone on the onboarding team, who needed to stand up an account in hours. And the customer, who needed to adjust setup without a development ticket. The design problem was readable configuration. Settings a developer used to touch had to be written so a non-engineer could finish. My notes say the outcome was time, and development bandwidth returned to the team. The resume’s 72-hour claim stays off this log until it is sourced.

The integrations console was designed so an onboarding person could create a push or pull sync and map attributes visually. Field to field. Both sides of the map, the customer’s field and ours, had to be visible, so a mismatch showed up before the sync ran. My notes say that cut deployment from days to hours. Confirm this console is the Data Sync Engine on the resume before any hours claim is attached. The later mapping work in my next role is a different story. This pivot stays about onboarding speed.

PIM was designed so a customer could upload one product or a bulk file, and manage categories, collections, and attributes from one place. The interface had to be plain enough for a catalog manager to use without a training week. Bulk upload mattered as much as the single edit. A new season arrives as a file. The measure in my notes was independence. The customer’s team could do the catalog work. Onboarding got the interruption back.

Modifiers were designed as options and sub-options on the product. The seller set them up once. The buyer picked them while ordering. The choice traveled into the order and the price, so the warehouse still saw a specific line. Framed art and lighting are the obvious cases. Size, finish, and add-ons change the order. They do not each deserve a new SKU. I need to confirm whether buyers picked those options on the rep app, the storefront, or both, in the version I designed.

These four pivots only hold as a set. A mapped sync that lands in a catalog the customer cannot edit still creates a queue. A clean catalog with a new SKU for every finish still becomes unusable. Settings that only engineering can change still hold onboarding at two weeks.

[EVIDENCE: recover the frames named in `context/core/notion-projects-dump.md` for Org Settings, integrations, PIM, and modifiers.]

## Shipping into the wild

I do not have launch dates, client names, or rollout notes for these modules. The users are in the notes. Onboarding staff. Customers adjusting their own setup. Catalog managers. Sellers setting up options. Buyers choosing them. Warehouse staff reading the order line.

The edge cases are also in the notes, without screens. A bulk file instead of one product. A field mismatch before a sync. A customization after the account is live. An option that changes the price. Those are the moments the modules had to survive. I need the frames to show how each moment looked.

Shipping also meant living with custom requests elsewhere on the platform. The WizShop note calls that grunt work. These four modules were the attempt to make more of the ordinary variation configurable, so fewer requests had to become one-off design. I cannot prove from the archive how many requests disappeared. I can say that was the direction of the work.

## Aftermath and open edges

What I can claim, if the screens confirm it, is the handoff. Onboarding can finish a setup. A customer can fix a catalog. A sync can be mapped without a new build. An option can stay an option.

What remains open is the record. No screens. No dates. No sourced hour count. “Weeks to hours” and “days to hours” are my notes. The resume figures may describe the same work. They may not. I will not upgrade them until I know.

I would also drop any of the four stories if I cannot name the decision in my own words. A feature list does not become a build log because the portfolio needs one.

If the decisions hold, the aftermath is a small principle. Design the back office for the person who has to finish the setup today. Leave the architecture of later mapping systems to the next chapter. This log ends with the missing frames.

## The order I would tell these four in

I would start with Org Settings, because the two-week onboarding note is the clearest bottleneck. The reader sees why a settings surface existed. Then the integrations console, because a configured account still fails if the ERP data cannot sync. Then PIM, because the catalog has to stay editable after launch. Then modifiers, because even a clean catalog breaks if every finish becomes a new product.

That order is a telling choice. The archive does not say I designed them in that sequence. I should not imply a timeline I do not have.

Each stop needs one artifact.

Org Settings: one config example, and the two users. Onboarding staff, and the customer. The outcome stays “hours instead of one to two weeks,” from my notes, until the 72-hour resume line is sourced.

Integrations: the two-sided field map, and the push or pull direction. The outcome stays “days to hours,” from my notes, until I confirm this is the Data Sync Engine and the 40-hour line is sourced.

PIM: the bulk upload, and the category or attribute editor. The outcome is independence. The customer’s team can maintain the catalog. Onboarding gets the interruption back.

Modifiers: the seller’s option setup, and the buyer’s choice on the order. The outcome is a smaller SKU list and a specific order line. Framed art and lighting stay examples of the problem, drawn from the kinds of catalogs in the customer stories. They are not proof that I designed a modifier for a named customer.

If any artifact is missing at publish time, that module should drop back to a labeled tile. A build log without the screen can still tell the decision. It should not pretend the screen was shown.

The last open edge is language. These four modules are easy to overwrite with platform jargon. The log should keep the user’s words. Stand up the account. Map the field. Upload the season file. Pick the finish. If I cannot say the decision in those words, the story is not ready.

## Assumptions and gap-fills to verify

- The opening scene combines four Notion problems into one new-customer moment. The archive does not record a single named customer in that scene.
- Each decision is read from my notes. Confirm I can name it in my own words.
- No discarded prototype is recorded. None is invented here.
- Resume hour claims need sources.
- Screens for all four modules are missing.
- Where buyers picked modifiers, rep app or storefront, needs confirmation.
