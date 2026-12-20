# Kai: ship the assistant the meeting can actually open

Product Designer · WizCommerce · Medium draft dated July 2025

I designed Kai, the AI sales assistant, as a side panel on web and a bottom sheet on tablet and phone. The bet was to keep the answer inside the sale. The first idea was an assistant that adapted to every screen. Tech constraints forced a narrower product: general questions, plus shortcuts that opened Kai with the customer already loaded. I do not have a confirmed impact number I would put in a headline.

## The bet and the shipped outcome

Reps walked into meetings without the account in their head. I designed Kai so a rep could ask for a summary, an open quote, or an in-stock alternative without leaving the conversation. My draft is explicit about the pivot. We chose a side panel. We imagined something context-smart on every screen. Tech constraints meant we had to pivot.

My scope was the product design of that assistant: the panel, the responsive containers, and the launch points. I talked with internal reps, support, and PMs, and with early customers including PD Home and Jaipur Living. I also looked at Salesforce, Shopify, HubSpot, Amazon, and Myntra. Before the layout, I collected AI interaction patterns and used Google’s People + AI Guidebook and the Shape of AI library as references.

[EVIDENCE: `context/medium-drafts/03-designing-ai-sales-assistant-b2b.md`.]

## The real bottleneck

The surface problem was rep productivity. The constraint underneath was the thirty seconds of a live conversation. Stock, last order, and open quotes lived in other places. My draft’s showroom scene is Jaipur Living: reps sorted swatches by hand and checked discontinued items one by one. A Loom of that struggle and a Canva video of the assistant are named in the draft. Neither file is in this workspace.

The draft also splits its own diagnosis. One line says a rep spends about 5 hours a day on non-selling work. The problem statement says about 70% of the time. Those need one version, with the arithmetic shown. More than 80% of the people we asked said recovered time would go to personalized outreach. I need the sample before that percentage is published.

## Three load-bearing decisions

**1. A dedicated assistant app, or a panel inside the sales tool.**
My draft says we chose a side panel: chatty, quick, always ready. The rejected path is only partly recorded. The draft moves from imagining the assistant in the ecosystem to choosing the panel. I will not invent the other layouts we sketched. What shipped on web was an expandable side panel.

**2. Awareness on every screen, or shortcuts that load context.**
This is the documented decision. Options: a context-aware assistant that adapted to every screen, or a general assistant with entry points. We rejected full awareness because tech constraints blocked it. What shipped was a general assistant, plus shortcuts on key screens that launched Kai mid-conversation with context already loaded.

**3. One container on every device, or a panel and a sheet.**
What shipped was responsive by design. Side panel on web. Bottom sheets on tablet and mobile. The rejected path would have been forcing the web panel onto a phone in a showroom. My draft states the split. It does not narrate a device test. I will not invent one.

A fourth decision is still open. Current product screens show Kai answering questions, and also converting a cart into a quote and emailing it. The current confirmation shows a quote ID, recipients, and View Quote. Reading an account and sending a quote are different acts. I need to confirm which write actions existed in my version before the case shows them as mine.

## Hand-crafted execution

The draft’s own verdict was plain: not perfect, and surprisingly usable. That is the right register for a first AI surface on a sales platform. The craft was the entry point. A rep already on a customer screen should not have to restate who the meeting is about.

Current marketing screens show a summary card: sales, average order value, order count, pending payments, top categories. Some later marketing uses the name WizPilot. This page uses Kai unless I say the shipped name changed. Current chat UI may be later than the panel and bottom sheet I designed.

[EVIDENCE: recover Draft 3 Medium images for the imagined panel and the launch touchpoints. Current frames, labeled until confirmed: `ai-sales-copilot/images/get-a-complete-customer-summary-before-meetings-1488x1536.webp`, `entering-customer-meetings-without-full-context-2-1488x1536.webp`, `create-quotes-orders-during-live-conversations-1488x1536.webp`.]

## What broke, and what I would do differently

The ambitious assistant did not ship. That is the useful failure. A portfolio that only shows the chat UI hides the judgment.

Impact claims conflict. Draft 3 says a 60% jump in meaningful interactions, and Jaipur Living productivity up 50%, with ARR from $6k to $40k. My resume says the assistant saves about 4 hours a day per rep. Jaipur Living’s public story says 2 to 5 hours saved per rep daily, and a 5 to 10% revenue lift. I would pick one time claim I can stand behind, and drop the ARR line unless I can explain it. Placeholder metrics from an earlier AI writing exercise stay out.

I would also recover the two Jaipur Living videos before this page is published. Without them, the showroom scene is a description, and the current screens have to be labeled as current product UI.

Kai is an early copilot on a sales platform. At Interact AI I moved from a copilot inside a sales app to designing the sales conversation itself. This teardown stops at the pivot.

## Assumptions and gap-fills to verify

- Product name, dates, and write actions in my version are unconfirmed.
- Time claims and the Jaipur ARR line need one sourced version, or they come off.
- Current marketing chat screens may be later than my v1.
- Draft 3 images, Loom, and Canva video still need to be recovered.
- Wiz AI may be a separate insights module. Confirm the sequence.
