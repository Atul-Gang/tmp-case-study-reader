# The browser should own the word “here”

I’d let an AI presenter improvise an entire sales pitch before I’d let it say *here* on its own authority.

In a desktop test of Interact AI on Exotel’s website, someone typed “Can you show me pricing?” Our guide, Juhi, replied, “You can check the pricing here:” followed by a tidy little link labelled “check pricing.” The product on the rest of the screen stayed put. Fair enough. A link was a perfectly good answer.

In a separate run at phone width, the same question produced the same opening words. Then came `#REF!`, the label, a vertical bar and the raw URL.

I find that a much more useful AI design problem than a wildly wrong answer. The pricing URL was sitting right there in the response. How much better would the model have to get before the link looked like a link?

As the founding product designer at Interact Labs, I designed both the demo on the website and the tools our team used to make it. I worked with engineering on what the guide could choose and what the interface could do for it. Engineering built the production systems. The uncomfortable thing about the broken link is how easily I could have approved the experience from a transcript of the desktop exchange.

## A demo is a peculiar kind of conversation

When I give a demo myself, I can get away with remarkably bad prose. I can say *this one*, move my cursor about an inch and wait. I can tell from my own screen whether I opened the wrong tab. If I did, I can correct myself halfway through the sentence.

In designing a guide that could do some of that work, I found it useful to distinguish two kinds of knowledge. One survives a printout. How does a company price its product? Which channels does it support? The other expires the moment somebody clicks. Which tab are we on? Is the row I’m describing still visible? Whose turn is it to do something?

We put considerable effort into the first kind. We collected product information from customers, attached written sources to workflows and gave our team a way to inspect what the guide had to draw on. If a visitor asked about a company’s founders, I could look for the passage that would support an answer. If it was missing, we could add it.

There’s no paragraph I can add to a knowledge base that will tell me whether a calendar is open on your computer.

## Giving a sentence an address

Take a long dashboard. For the sake of the example, the important bit is a section about workflows, halfway down. I want the presenter to spend very little time on the overview and most of its time there.

In our builder I could choose that dashboard, move it earlier in the tour and give the guide an instruction to be brief. I still hadn’t done the most important piece of editing. I had to specify the section itself. Our implementer could paste a reference to the target and put the explanation alongside it. Now the guide could scroll down to the section or hover over it.

That field was a rather inelegant piece of UI. You needed to know where to get the reference. We were comfortable asking our own team to do it; we weren’t handing the builder to a marketing team to figure out unaided. But I’d defend the distinction it made. A page is a convenient unit for the person organizing a tour. **The person watching gets one viewport.**

Even the page took some work. We captured HTML from a customer account and kept a map of which controls led to which pages. That gave the guide routes through a finite copy of the application. It also meant a visitor could take a highlighted link and change the subject without saying a word. On Yellow.ai, for instance, a buyer exploring the CX demo could click into Agents and get an explanation from Alex.

It’s tempting to regard that click as one more way to ask a question. I think it has a stronger claim on the presenter than a question does. The buyer has already changed what both parties are supposed to be looking at. Every *here* in the previous explanation has just expired.

## Where I’d put the intelligence

I want a lot of judgment in deciding which example will help someone. I want very little judgment in deciding whether that example has appeared.

Yellow.ai supplied finished customer stories as slides. Our team prepared the narration. An author could give a story a permanent place behind a button. We could also include slides in the collection of visuals available to the guide during conversation. Each item had a description the guide could use to match it to a request, alongside the facts available from written sources.

I like that division of labor. A buyer doesn’t know the title of the customer story that will make a product click for them. Recognizing the resemblance between their problem and somebody else’s is worth quite a bit of inference. Once the guide picks a slide, though, the title of the slide actually on screen is a fact.

The production widget gave the server-side guide a set of actions it could call in the browser: navigate, open slides, highlight a section, start a form. That’s where I’d draw a harder line today. Issuing one of those instructions gives the guide grounds to say it’s trying. I’d reserve present-tense descriptions of the result for a browser that can confirm the target is in view.

This gets tricky even when every action works. In an Exotel test at phone width, the product console appeared, shrunk into the space normally occupied by a slide. Much of the text was illegible. A check for the right page would have passed. I still wouldn’t have asked a buyer to follow a cursor across that table.

## The screen outside the screen

The hardest edge of this model is deciding which screen counts. We put our presentation inside somebody else’s website. To a visitor, that site has already started the conversation.

In one Sprinto test the page itself advertised Zones. The tester picked the enterprise tour, watched the opening slides and asked to see how Zones worked. The guide said it didn’t have a Zones screen or verified guidance in that demo and offered a walkthrough with the team.

I’d keep that response. I’d take a hard look at publishing that particular tour on that particular page. The guide had described the limits of its own material honestly. We’d left the visitor to discover that the subject of the page they were standing on might be outside those limits.

In a different Sprinto session, a pricing question led to an offer to open a calendar. The tester agreed. The guide said “the calendar is open” while the stage showed “Thank you for reaching out!” Nothing to pick. I can’t establish the cause from those screens. I can say exactly which sentence the experience had no business delivering.

## A review I’d run with the sound off

I’d give one reviewer the words and ask them to mark every place the presenter assumes a shared view. Give another reviewer just the screen, starting on the host website. At each mark, could they point to the thing in question? Could they do what the presenter was inviting them to do?

Then I’d repeat the exercise with one change: let the buyer click somewhere else halfway through. In the builder version I walked through, leaving the prepared tour for conversation could mean losing the rest of that route. A stale reference could last a lot longer than a sentence.

This is the principle I’d take to any product where a model speaks on behalf of an interface. Give the model room to interpret what a person means. Give the part of the system that can observe the result authority over what just happened. And when the two disagree, let the screen interrupt the speaker.

<!-- Sources: context/customer-stories/widget-teardown-notes/01b-exotel-desktop.md §§12–14, 04c-exotel-mobile.md §§9–12 and 02-sprinto-desktop.md §§10–14; context/core/Product_walkthrough.md (CX/Agents, case studies, navigation graph, section interaction, interruption, knowledge sources and super admin); context/clickup-docs/other-docs/Frontend.md (LiveKit + two-way agent RPC); context/code-and-prototypes/Intercact-AI/current-widget-baseline/README.md §6. -->
## Assumptions & Gap-Fills to Verify

The dashboard is an illustration from my walkthrough. The mobile test used browser emulation. The confirmation rule and silent review are proposals, not descriptions of shipped safeguards. The desktop pricing link wasn’t followed.
