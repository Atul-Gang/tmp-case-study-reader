# An assistant that leaves the screen is already late

Wholesale selling happens in a conversation. An AI helper that requires the rep to go find the account, restate the customer, and then wait has already spent the minute the meeting could spare. I designed Kai to stay inside that conversation. The product that shipped was smaller than the assistant I first imagined, and the smaller pattern was the one that could actually open mid-sale.

## The conventional wisdom

Early AI product design borrowed a consumer pattern. Put a chat box somewhere prominent. Make it smart. Let it understand whatever screen the user is on. The more context the assistant absorbs, the better the answer. A side panel that “just knows” the current customer feels like the advanced version of that idea.

That pattern fails when the engineering cannot see every screen, and when the user is a rep on a tablet in a showroom. Awareness that cannot be built is a sketch. A chat box that opens empty is another lookup.

## Why the obvious pattern breaks

The rep’s time is already fragmented. My draft says a rep spends about 5 hours a day on non-selling work: meeting prep, quotes, and moving across platforms. The problem statement in the same draft says about 70% of the time. Those two lines need one version. The failure mode is consistent either way. Information is scattered. The meeting stops while the rep assembles it.

Jaipur Living’s showroom is the concrete scene. Reps sorted swatches by hand and checked discontinued items one by one. The Loom named in my draft shows that struggle. A second video shows the assistant flagging discontinued items and suggesting products. Those files are not in this workspace yet. The scene is still the right test. If the assistant cannot help while the swatches are on the table, it is a back-office tool.

A context-blind chat fails because the rep has to type the customer’s name, the question, and the missing history. That is the lookup, moved into a new box.

A fully aware assistant fails if the product cannot actually read every screen. My draft records that failure as a tech constraint. We had imagined something context-smart, adapting to every screen. The constraint killed that version.

A write action fails if it looks like a read. Current product screens show Kai creating a quote from a cart and emailing it. A summary can be read and discarded. A quote that emails a buyer creates a record. If the rep cannot see the quote ID, the recipients, and a way back to the quote, the assistant has acted without a receipt. I still need to confirm which write actions existed in my version.

Device changes the container. A side panel that works on a desktop can cover the sale on a phone. Tablet and mobile needed a bottom sheet. One layout for every device would have broken the showroom use.

## The mental-model shift

The reframe was to stop chasing awareness and design the entry point.

If the assistant cannot know every screen, the screen can still know how to open the assistant. Launch Kai from the place the rep already is. Load the customer. Keep the answer beside the work on web, and in a sheet on a smaller device. The intelligence can be general. The context has to be handed in.

That is a humbler model than the one I wanted. My own note on the result was plain: not perfect, and surprisingly usable. For a first AI surface on a sales platform, usable beat imaginary.

I got to the model through calls with internal reps, support, and PMs, and with early customers including PD Home and Jaipur Living. I looked at Salesforce, Shopify, HubSpot, Amazon, and Myntra. I collected interaction patterns and used Google’s People + AI Guidebook and the Shape of AI library. The draft’s persona pair, Mark and Emily, can stay off the page. The showroom scene does more work.

## Anatomy of the shipped system

We chose a side panel on web. Chatty, quick, always ready. The draft includes an image of that imagined web panel. I need to recover it. The shipped web pattern, in my draft, is an expandable side panel.

The pivot is the center of the system. Instead of full awareness, Kai handled general queries. Shortcuts on key screens launched the copilot mid-conversation, with context already loaded. That is the design. The rep should not have to reintroduce the customer who is already open.

Responsiveness was part of the same decision. Side panel for web. Bottom sheets for tablet and mobile. The container follows the device the rep is holding.

The answer had to be usable in a meeting. Current product UI shows a summary card: sales, average order value, order count, pending payments, and top categories. A rep can ask for that summary before the meeting, or read it as a card inside the chat. I will treat these screens as current product UI until I confirm they match the Kai I shipped. Some later marketing uses the name WizPilot. This essay uses Kai unless I say the shipped name changed.

Other current questions show the job: open quotes, pending orders, delivery status, products a customer has wishlisted, in-stock alternatives. Those are the lookups that used to pull a rep out of the conversation. The design test is whether the answer arrives as something the rep can use, with the customer still on screen.

If write actions existed in my version, they needed a receipt. The current quote confirmation shows that the cart became a quote, names the quote ID, lists the recipients, and offers View Quote. That is the minimum honesty for an action that leaves the chat. Confirm it was in my release before the essay treats it as shipped craft from my tenure.

Wiz AI, in my Notion dump, is a separate note: purchase probability, outreach status, saved analytics views. It may be the earlier insights sibling of Kai. If it was a separate dashboard, it belongs with the platform essay. I will not fold it into Kai without that confirmation.

[EVIDENCE: recover Draft 3 Medium images, the Loom, and the Canva video. Current frames, labeled until confirmed: `ai-sales-copilot/images/get-a-complete-customer-summary-before-meetings-1488x1536.webp`, `entering-customer-meetings-without-full-context-2-1488x1536.webp`, `create-quotes-orders-during-live-conversations-1488x1536.webp`.]

## Impact, with the conflicts left visible

Draft 3 says clients reported a 60% jump in meaningful interactions, and that Jaipur Living saw productivity rise by 50%, with ARR from $6k to $40k. My resume says the assistant saves about 4 hours a day per rep. Jaipur Living’s public story says 2 to 5 hours saved per rep daily, and a 5 to 10% revenue lift. These cannot share a headline. The public story is the one a stranger can read. The ARR line needs an explanation, or it comes off. Placeholder metrics from an earlier writing exercise stay out.

Until one time claim is confirmed, the honest outcome is the consequence. A rep can ask for the account, the open quotes, or an in-stock alternative without leaving the conversation.

## The principle that travels

Design the AI entry point, and design the limit. Say where the model may answer, where a person still has to see the result, and what happens when the ambitious context model cannot be built. A smaller assistant that opens with the customer already loaded can beat a smarter assistant that never survives engineering.

That is the bridge to Interact AI, and it should stay a bridge. At Interact I moved from a copilot inside a sales app to designing the sales conversation itself. This essay stops at the constraint, the pivot, and the pattern that shipped.

## Assumptions and gap-fills to verify

- Product name, dates, and write actions in my version are unconfirmed.
- Time claims, the 80% outreach figure, the 60% interaction figure, and the Jaipur ARR line need sources or they come off.
- Current chat screens may be later than the panel and bottom sheet I designed.
- Draft 3 images and videos still need to be recovered.
- Wiz AI versus Kai needs a sequence.
