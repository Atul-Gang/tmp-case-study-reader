# One product demo, two ways in

**The bet:** Give sales teams control of the tour and buyers the freedom to leave it, without building a second demo for the detour.  
**The result:** We shipped Interact AI on customer websites. Buyers could watch a guided pitch, operate a product replica and ask the guide to bring up relevant material. Our team still set up each deployment.  
**My scope:** As founding product designer and product & architecture lead, I designed the visitor experience and internal builder, worked out the guide’s behavior with engineering and tested demos. Engineering built the production backend.

## The bottleneck was the second way in

On Yellow.ai, a buyer could open a customer story from a button. Yellow.ai supplied the finished slides. We added narration. One button, one destination.

Now take away the button. A buyer describes a problem that the customer story addresses. The slides are in the system. Can the guide find them?

That second request exposed the hidden work in each deployment. Picking a slide for a pitch and making it findable in conversation were different jobs. The same problem applied to every product screen. And someone on our team had to know enough about the customer’s business to do both jobs well.

Here’s where I’d defend the investment, looking back.

## 1. Build the authoring tools for our own team first

Custom code per customer would have given us precise control. It would also have made a change to a sales pitch an engineering request. At the other extreme, opening the builder to customers would have put them in charge of unfinished tools that still had bugs and required technical setup.

**We shipped a configurable workflow that our team operated.** I designed the canvas around things an implementer could assemble: a greeting, a form, a sequence of slides, a product tour. At publish time we could choose the guide, attach its source material and set what the buttons did.

Consider the difference between two sales teams. Yellow.ai had no calendar in the experience I demonstrated. Its guide could offer follow-up. Lightbeam used employee count and region to determine which calendar to present. A calendar could have a form in front of it, or a button could open a link directly.

That flexibility had a ceiling. We were still working through customer-specific calendar setups. We hadn’t built a universal scheduling service, and a buyer couldn’t simply dictate a time and have the guide book it.

## 2. Give the buyer and the guide the same product to navigate

A recording would have made playback dependable at the expense of exploration. Giving strangers accounts in a working application would have brought along a different job: maintaining a usable environment for every visitor. We needed the buyer to be able to take the next click away from the presenter.

**We used captured product pages and a map of the links between them.** Highlighted controls let the buyer explore. The map gave the guide a way to reach another page from its current location. The limit was explicit in the implementation: if we hadn’t captured an interaction, the replica couldn’t stand in for it.

The most useful control in the builder went one level deeper. An author could specify a section partway down a long page and describe what mattered there. The guide could scroll to it and explain it. Otherwise we could have delivered a pitch about a feature sitting two screenfuls out of sight.

On Exotel, the visible payoff was a clickable copy of the Voicebot console. Selecting **AI Voice Agents** brought up **My Bots**. Juhi’s labelled cursor moved over a roster of bots while she explained what the team could manage there.

## 3. Prepare a route, then let the guide choose evidence

Starting with an empty chat would have required a first-time buyer to know what to ask. Locking the guide to a script would have made a specific question an inconvenience.

**We gave the guide a prepared sequence and a separate way to find material during conversation.** The author chose which pages to present and in what order. Written sources supplied facts. Descriptions attached to visual material let the guide look for something worth showing. That’s how the same Yellow.ai slides could answer a question without the buyer finding the button.

I accepted a real cost here. In the workflow I demonstrated, a conversational interruption could leave the prepared route for good. Sales lost the certainty that the buyer would see the rest of the pitch.

## From a workflow to a browser action

I worked with engineers on the boundary between choosing a response and doing something in the browser. Once a session connected, the widget registered actions with LiveKit. The guide could request a slide or highlight a section. In the other direction, the widget could ask the guide to start a flow.

That split mattered when testing a deployment. I could inspect the source text and edit the description of a page in our admin tools. To check whether the change worked, I needed to go back through the visitor experience. A sensible answer and a request to open a screen still didn't prove the buyer could see it.

## Where the product failed its own test

Two separate Sprinto tests make the distinction concrete. On the Zones feature page, the guide reported it couldn’t show a verified Zones screen and offered a human walkthrough. In a different session it announced an open calendar over a thank-you screen. There were no slots to select.

**I’d put a coverage check into publishing.** For each page hosting the demo, I’d test its central promise through the tour, a direct click and a typed request. I’d record what became visible and whether the buyer could act on it. An honest refusal would flag a coverage gap. A claim that contradicted the screen would block release.

That’s the work I’d do twice: check the route we wrote, then check what happens when a buyer asks for the same thing in their own words.

<!-- Sources: context/core/Product_walkthrough.md (Yellow.ai case studies; Lightbeam calendar; demo assets, interactions, publishing and knowledge bases); context/clickup-docs/other-docs/Frontend.md (LiveKit + two-way agent RPC); context/customer-stories/widget-teardown-notes/01b-exotel-desktop.md §12 and 02-sprinto-desktop.md §§10–14; context/code-and-prototypes/Intercact-AI/current-widget-baseline/README.md §6. -->
## Assumptions & Gap-Fills to Verify

The alternatives are my retrospective assessment, not a record of competing builds. The tests show individual outcomes, not failure rates or root causes. The publishing check is a proposal.
