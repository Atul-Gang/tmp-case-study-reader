# Swatches on the table, and the assistant that could not see every screen

At Jaipur Living, reps sorted swatches by hand and checked discontinued items one by one. My Kai draft uses that showroom as the scene. A Loom named in the draft shows the old order-writing struggle. A second video shows the assistant flagging discontinued items and suggesting products. Neither file is in this workspace. The scene is still the right opening. If the assistant cannot help while the swatches are on the table, it is a back-office tool.

I designed Kai as the AI sales assistant on the WizCommerce platform. This log follows the build in the order my draft records it: the calls, the patterns, the side panel, the constraint, the smaller product that shipped, and the impact claims that still conflict.

## The moment it broke

A rep walking into a meeting without the account in their head loses the minute. Stock, last order, open quotes, and a discontinued swatch lived in other places. The conversation stopped while someone assembled the facts.

I got closer to that break through calls. Internal reps, support, and PMs. Early customers, including PD Home and Jaipur Living. The questions were about the daily grind of a wholesale sale. My draft also uses two personas, Mark and Emily, and a typical-day diagram. Those can stay off this log. The showroom and the calls are enough.

What I wrote down afterward was a time claim, and the draft does not agree with itself. One line says a rep spends about 5 hours a day on non-selling work: about 45 minutes of meeting prep, 30 minutes generating quotes, and hours across platforms. The problem statement says reps waste about 70% of their time. Those need one version, with the arithmetic shown. More than 80% of the people we asked said recovered time would go to personalized outreach. I need the sample before that percentage is published.

## Dead ends and the assistant we imagined

I looked at how Salesforce, Shopify, HubSpot, Amazon, and Myntra handled AI interactions and automation. I collected interaction patterns, annotated them, and used Google’s People + AI Guidebook and the Shape of AI library as references. The draft still has the images for that pattern pass. They need to be recovered.

After talking with PMs and developers about where we could innovate, we chose a side panel. Chatty, quick, always ready. Then we imagined the ambitious version: context-smart, adapting to every screen. The draft includes a picture of that imagined web panel.

That imagined assistant was the dead end. Tech constraints meant we had to pivot. The draft does not spell out the engineering limit in detail. It is clear enough. Full awareness on every screen could not be built. A portfolio that hides that and only shows the chat UI hides the actual decision.

I will not invent a usability test that killed a prototype. The recorded failure is the constraint.

## The pivot

What shipped was smaller, and more specific.

A general assistant for the questions a rep actually asks. Shortcuts on key screens that launched the copilot mid-conversation, with context already loaded. Responsive containers: side panel on web, bottom sheets on tablet and mobile. My own verdict was plain. Not perfect, and surprisingly usable.

The design move was the entry point. If Kai could not know every screen, the screen could still open Kai with the customer already attached. The rep should not have to reintroduce the account who was already in front of them.

The container followed the device. A desktop panel that covers a phone would have failed the showroom. The bottom sheet was the tablet and mobile answer.

[EVIDENCE: recover Draft 3 images for the imagined panel, the launch touchpoints, and the final screens, named in `context/medium-drafts/03-designing-ai-sales-assistant-b2b.md`.]

## Shipping into the wild

The draft’s field proof is the Jaipur Living pair of videos. Before: swatches sorted by hand, discontinued items checked one by one. After: the assistant flags discontinued items, highlights bestsellers, and suggests products from live data. Until those videos are recovered, current copilot screens can only stand in if they are labeled as current product UI.

Current screens show the kind of answer a meeting needs. A summary card with sales, average order value, order count, and pending payments. Top categories. Open quotes and delivery status, on sibling screens. Some later marketing uses the name WizPilot. This log uses Kai unless I say the shipped name changed.

Current screens also show a write action. Convert a cart into a quote and email it. The confirmation shows the quote ID, the recipients, and View Quote. Reading an account and sending a quote are different acts. A summary can be read. A quote that emails a buyer needs a receipt and a way back. I need to confirm which write actions existed in my version: create quote, create order, build a catalog, or read-only answers plus shortcuts. The log should only claim the actions that were real.

Wiz AI, in my Notion dump, is an insights module: purchase probability, outreach status, saved analytics views. It may be the earlier sibling of Kai. If it was a separate dashboard, it does not belong inside this log. I need the sequence.

I do not have a launch date beyond the July 2025 draft date. Team size is unrecorded. A proposed meta line, Product Designer, web, tablet, and mobile, shipped during 2024 to 2025, is unconfirmed.

[EVIDENCE: current frames, labeled until confirmed. `ai-sales-copilot/images/get-a-complete-customer-summary-before-meetings-1488x1536.webp`, `entering-customer-meetings-without-full-context-2-1488x1536.webp`, `create-quotes-orders-during-live-conversations-1488x1536.webp`, `see-open-quotes-pending-orders-and-next-actions-instantly-1488x1536.webp`.]

## Aftermath and open edges

The draft’s impact section is the unresolved part.

It says clients reported a 60% jump in meaningful interactions. It says Jaipur Living saw productivity rise by 50%, with ARR from $6k to $40k. My resume says the AI sales assistant saves about 4 hours a day per rep. Jaipur Living’s public story says 2 to 5 hours saved per rep daily, and a 5 to 10% revenue lift.

Those lines cannot share a closing paragraph. The public story is the one a stranger can read. The ARR jump needs an explanation, or it comes off. The 4-hour and 5-hour claims need one number I am willing to stand behind. Placeholder metrics from an earlier AI writing exercise stay out: invented adoption rates, minute timings, deal lifts, and cognitive-load percentages.

Until one claim is confirmed, the honest aftermath is the consequence. A rep can ask for the account, the open quotes, or an in-stock alternative without leaving the conversation. And the ambitious assistant did not ship. The smaller pattern did.

What stuck is the pivot. What remains open is the evidence: the videos, the Medium screens, the product name, the write actions, and one sourced impact line.

Kai is an early copilot on a sales platform. At Interact AI I moved from a copilot inside a sales app to designing the sales conversation itself. This log stops at the constraint and the pattern that shipped.

## What the draft’s missing pictures were for

The Medium draft is mostly pictures. A typical-day diagram. The research questions. A use-case map. Pattern boards. The imagined web panel. Final screens of the side panel, the use cases, and the launch touchpoints. An impact graphic. Customer-delight frames. Those images are the build log’s missing half. The prose in the draft is short because the pictures carried the decisions.

The final-screen captions I wrote then are still the best description of the shipped pattern. An expandable side panel on web. A variety of use cases for reps. AI touchpoints and widgets that launch the copilot from anywhere, with context preloaded. If I recover those frames, the log should walk them in that order: container, questions, entry points. The current marketing chat can stay secondary.

The research questions image matters because it shows what I thought the assistant had to know. I cannot reconstruct those questions from the draft text. I should not invent them. The calls with PD Home and Jaipur Living are the named customer contact. The competitor list is the named market pass.

Current screens add questions the draft does not spell out. Who needs a follow-up today. Which customers have out-of-stock items on a wishlist. Which quotes are expiring. Those may be later Kai, or WizPilot, capabilities. The log should not fold them into my v1 unless I confirm they shipped while I was designing it.

The read-versus-write split is the edge I would test again. A summary card can be wrong and the rep can ignore it. A quote email cannot be casual. If my version included write actions, the confirmation screen is part of the design, with the quote ID and a way back. If my version was read-only plus shortcuts, the current quote screen stays off the claim.

Jaipur Living’s public story is the impact line a reader can check: 2 to 5 hours saved per rep each day, and a 5 to 10% revenue lift, attributed to the broader platform and AI. My draft’s $6k to $40k ARR line is the one that needs an explanation. Until I can explain it, the log should not use it as the ending.

The open edge I would name in a review is the constraint itself. “Tech constraints” is what I wrote. I no longer have the engineering conversation in the archive. I can say the always-aware assistant was blocked. I should not invent which model, API, or screen-context limit caused the pivot.

## Assumptions and gap-fills to verify

- Jaipur Living showroom is from my draft. The videos still need to be recovered.
- Product name, dates, team, and write actions are unconfirmed.
- Time claims, the 80% figure, the 60% figure, and the Jaipur ARR line need sources or they come off.
- Current chat screens may be later than the panel and bottom sheet I designed.
- The engineering constraint is recorded without a detailed technical explanation. This log does not invent one.
- Wiz AI versus Kai needs a sequence.
