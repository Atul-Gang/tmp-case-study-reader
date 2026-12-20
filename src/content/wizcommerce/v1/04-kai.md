# The copilot had to stay inside the sale

Kai · WizCommerce · Product Designer · draft dated July 2025

**TL;DR.** Reps were walking into meetings without the account in their head. I first designed Kai as an assistant that would adapt to every screen. Tech constraints forced a narrower product: a general assistant, plus shortcuts that opened it with the customer already loaded, as a side panel on web and a bottom sheet on tablet and phone. I do not have a confirmed impact number I would put in a headline. The design decision is the story.

[EVIDENCE: `context/wizcommerce-kb/ai-sales-copilot/images/get-a-complete-customer-summary-before-meetings-1488x1536.webp`. Caption: Current product UI. A rep asks for a summary before a meeting. The answer is a card: sales, average order value, order count, pending payments. Confirm this chat UI matches the Kai I shipped. Some later marketing uses the name WizPilot. This case uses Kai unless I say the shipped name changed.]

## The meeting dies in the lookup

My draft opens on a typical day, then on calls. I talked with internal reps, support, and PMs, and with early customers including PD Home and Jaipur Living. I also looked at how Salesforce, Shopify, HubSpot, Amazon, and Myntra handled AI interactions. The draft’s persona pair, Mark and Emily, can come off the page. One real scene does more work.

The scene I already had is Jaipur Living’s showroom. Reps sorted swatches by hand and checked discontinued items one by one. The Loom I linked shows that struggle. A second video shows the assistant flagging discontinued items and suggesting products. Those two recordings are the proof. They are not in this workspace yet.

What the calls left me with, in the draft: a rep spends about 5 hours a day on non-selling work. The problem statement in the same draft says about 70% of the time. Those two lines need one version, with the arithmetic shown. More than 80% of the people we asked said that recovered time would go to personalized outreach. I need the sample before that percentage is published.

## The assistant I wanted did not survive engineering

Before the layout, I collected AI interaction patterns and used Google’s People + AI Guidebook and the Shape of AI pattern library as references. We chose a side panel. Chatty, quick, always ready. I imagined it context-smart, adapting to every screen. Tech constraints meant we had to pivot.

That sentence is the climax. The rejected path is already in my own draft. A fully aware assistant on every screen lost. What shipped was smaller and more specific.

A general assistant for the questions a rep actually asks. Shortcuts on key screens that launch the copilot mid-conversation, with context already loaded. Side panel on web. Bottom sheets on tablet and mobile. My own note on the result was plain: not perfect, and surprisingly usable.

[EVIDENCE: Draft 3 Medium images for the imagined web panel, the use-case map, and the launch touchpoints. Recover `1*ztUnJ2ZbKvu15CHHFIwSMg.png`, `1*jdcqSW8S4JA6NRA-nhbrBw.png`, and the final screen images named in `context/medium-drafts/03-designing-ai-sales-assistant-b2b.md`. Until then, current copilot screens can stand in only if labeled as current product UI.]

## Reading the account is a different act from sending a quote

Current product screens show Kai answering questions. They also show a write action: convert a cart into a quote and email it to the buyer. Those two acts need different design.

A summary can be generated and read. The rep stays in the meeting. A quote that emails a buyer leaves the conversation and creates a record. The current screen shows the quote ID, the recipients, and a View Quote link. The rep needs to see what was sent, and a way back to the quote.

I need to confirm which write actions existed in my version. Create quote. Create order. Build a catalog. Or read-only answers plus the shortcuts. The case should only show the actions that were real.

[EVIDENCE: `context/wizcommerce-kb/ai-sales-copilot/images/entering-customer-meetings-without-full-context-2-1488x1536.webp` and `create-quotes-orders-during-live-conversations-1488x1536.webp`. Caption: current summary card, and the current quote confirmation with Quote ID and View Quote, only if that write action existed in my release. `see-open-quotes-pending-orders-and-next-actions-instantly-1488x1536.webp` can support the “what is open on this account” beat.]

## What I will and will not claim as impact

Draft 3 says clients reported a 60% jump in meaningful interactions, and that Jaipur Living saw productivity rise by 50%, with ARR from $6k to $40k. My resume says the AI sales assistant saves about 4 hours a day per rep. Jaipur Living’s public story says 2 to 5 hours saved per rep daily, and a 5 to 10% revenue lift.

Those lines cannot share a TL;DR. The public Jaipur story is the one a stranger can read. The $6k to $40k jump needs an explanation, or it comes off. The 4-hour and 5-hour time claims need one number I am willing to stand behind. Until then, the honest outcome is the consequence: a rep can ask for the account, the open quotes, or an in-stock alternative without leaving the conversation.

Placeholder metrics from an earlier AI draft are excluded: adoption rates, minute-level timings, deal-size lifts, and cognitive-load percentages that were invented for a writing exercise.

## Where this sits in the portfolio

Kai is an early copilot on a sales platform. It shows me deciding where a model is allowed to help, and accepting a smaller pattern when the ambitious one could not be built. At Interact AI I moved from a copilot inside a sales app to designing the sales conversation itself. That is the next chapter. This page stops here.

Wiz AI, the insights and purchase-probability module in my Notion dump, may be the earlier analytics sibling. If it was a separate dashboard, it belongs in the visual essay.

## Assumptions and gap-fills to verify

- Pick one time claim: about 5 hours a day, about 70% of time, the resume’s 4 hours, or the Jaipur story’s 2 to 5 hours.
- Confirm the 80% outreach figure, the 60% interaction figure, and the Jaipur ARR line, or drop them.
- Confirm the product name for my tenure: Kai, WizPilot, or Wiz AI.
- Confirm write actions in v1.
- Confirm dates. The Medium draft is dated July 2025. A proposed meta line, Product Designer, web, tablet, and mobile, shipped during 2024 to 2025, is unconfirmed.
- Recover the Draft 3 images, the Loom, and the Canva video.
- Proposed problem statement used in the plan, that a rep can lose a meeting in the thirty seconds it takes to find stock, last order, and open quotes, is a sharpening. Confirm it.
- Current marketing chat screens may be later than the panel and bottom sheet I designed.
