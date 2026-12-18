# Designing an AI that can give a product demo

*We put a clickable copy of a software product on a public website. Then we had to teach a guide how to use it in front of a buyer.*

**Interact AI · Founding Product Designer + Product & Architecture Lead**  
I led the design of the visitor experience and the tools our team used to put demos together. I worked with engineering on how the guide should behave, what it could act on and where a person needed to make the call. Engineering built the production systems.

During a walkthrough of our Yellow.ai deployment, someone stopped me to ask whether the dashboard on the right was something only I could see.

It was a fair question. I was on a public website, inside what looked like a customer account. I could click into Agents and the guide, Alex, would explain what I was looking at.

That was the part anyone visiting the site could do.

<!-- Visual 1: Yellow.ai walkthrough, CX selection to Agents, if cleared. Otherwise use a labelled reconstruction from the walkthrough. Exotel footage belongs to the separate example below. -->

## The first design decision was what to put behind the click

A recording gives a sales team control over every second of a demo. It also means the person watching has to wait for the part they care about. A chat window gives them a way to ask a question, provided they already know enough about the product to ask a good one.

I wanted a visitor who had never seen the software to get a useful tour without typing anything. I also wanted someone who knew exactly what they were looking for to be able to go there.

We used a copy of the product. Our team captured pages from a customer-provided account, along with the links between them. We could mark the parts a visitor could interact with. The guide could use that same map to work out how to get from one captured page to another.

There was a real limit to that choice. The visitor could explore the parts we’d prepared. They couldn’t expect to perform every action available in a signed-in account. That made the selection of pages a design decision in its own right.

## A demo author needed to direct attention inside a page

On Exotel’s site, choosing **AI Voice Agents** opened the Voicebot console on a tab called **My Bots**. You could see a table of bots, a list of other sections and a cursor labelled Juhi. As Juhi explained what the team could manage from this screen, the cursor moved over the console.

<!-- Visual 2: Exotel desktop pass 2, step 12. Start at the product choice, not the email form. Keep the cursor label visible. -->

Now turn that interaction around. You’re the person building the tour. What would you have to tell Juhi?

The page name gets you part of the way. A dashboard might be three screens tall. The part that makes the point could be a small section halfway down. If the guide talks about it while the visitor is still looking at the top of the page, both the navigation and the narration can be technically correct and the demo still makes no sense.

In our internal builder, an author could select a subset of the captured pages and put them in order. Within a page, they could point to a particular section and attach instructions about what to explain there. The guide could scroll or hover to bring that part into view.

<!-- Visual 3: Paired author and visitor views. Highlight a section target and its narration, then the matching scroll. Label an illustrative reconstruction if a matched pair isn't available. -->

The author also had a choice about the words. They could write a line for the guide to deliver as written, or give it an instruction to express in its own words. A separate setting told the guide to wait for an answer before moving on.

I liked how much those two controls settled. Deciding what the guide could say and deciding when the visitor got a turn were different jobs.

## Sometimes the best answer was already in the presentation

On Yellow.ai, a visitor could open a customer story from a button. The slides came from the customer, and our team prepared the narration. That was straightforward when the visitor knew the button was there.

But someone could also ask a question in conversation that the same slides answered. Why should they have to go looking for the button?

We gave the workflow two kinds of material to draw on. Written sources helped the guide answer questions. A separate collection held things it could show: a product page, an image, a video or a slide. Each visual needed a description so the guide could match it to a question.

That gave the customer story two ways into the demo. The team could place it deliberately on the tour, and the guide could bring it up when it became relevant to a conversation.

<!-- Visual 4: The same approved slide reached via a CTA and a relevant question. Caption the two routes. Keep prompts and private source material out of the capture. -->

## I drew the line at choices the visitor had already made

If a visitor selected a product from a form, I wanted the exact product they selected to open. There was no reason to ask a model to interpret a radio button.

Free text was different. In one workflow, the visitor could select “Brainstorm ideas” or type that they needed help figuring out what to build. We could describe the intent once and let the guide recognize different ways of expressing it.

If nothing matched, that workflow ended the prepared route and let the conversation continue. The visitor could ask who founded the company without getting pushed down a product path. The trade-off was that we couldn’t count on them seeing the rest of the tour. In the version I walked through, the guide didn’t automatically pick up where it left off.

<!-- Visual 5: One explicit choice beside one typed request. Keep the End fallback to a single annotation. -->

## A guide can know the answer and still have nothing to show

On Sprinto’s Zones page, a test visitor asked Sophia to show how Zones worked. Sophia said she didn’t have a verified screen for it in that demo and offered to connect them with the team.

That’s a painful gap on a page dedicated to the feature. At least the visitor knew where they stood.

In a separate session, the guide said the calendar was open. The screen still showed a thank-you message. There was nowhere to pick a time.

<!-- Visual 6: Separate, labelled Sprinto sessions. Hold on the unchanged screen in each. Do not imply a shared technical cause. -->

Both moments could look uneventful if you were only checking whether the agent answered. They point to different work. For Zones, I’d start by checking what we’d made available to the guide. For the calendar, I’d trace the action all the way to the browser before drawing a conclusion.

We had a product running on customer sites, with a team behind each implementation. Our team still prepared the content and configured the tours. Giving customers the tools to do that work themselves was a separate design problem.

The question I took into our testing work was more immediate: when the guide says it’s showing you something, how do we know it’s actually there?

**Next:** [We were timing the caller](02-we-were-timing-the-caller.md)
