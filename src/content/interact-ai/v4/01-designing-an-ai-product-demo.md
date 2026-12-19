# My question was about the founders. Alex was still talking about voice.

I was sharing my screen, giving a demo of a product that gives demos. I’d got to the part where I was explaining how to ask a question while the guide was talking.

“Who are the founders?”

That was my example. On the Yellow.ai website, Alex, our AI guide, was still explaining voice. One of the people on the call jumped in with a question of her own. Did we record everything a visitor asked? Could we get a summary?

I took her question. I never did give the room a clean demonstration of what happened to mine.

By the time we got back to the founders, I was in a part of the product that even our customers couldn’t see.

## A button I knew would work

I was the founding product designer at Interact Labs. I led product and architecture work alongside the design of Interact AI. On this call I had two things to show: what we’d put on our customers’ websites and how our team put it there. I’d started on the public side, choosing the customer experience tour on Yellow.ai.

There was a whole application next to Alex. I could go into Agents, for example, and Alex could explain the screen I’d chosen. The highlighted parts were fair game. We’d taken a copy of the product from an account Yellow.ai gave us. I was showing the room the same thing a prospective buyer could get to from the website.

The next thing I reached for was a shortcut to the case studies. I clicked. Up came the slides and the guide started presenting.

Somebody asked whether the AI had made those too. I explained that Yellow.ai gave us the finished slides, right down to the design. Our side of the job included preparing what Alex would say over them.

That button was a useful way to explain what we were trying to build. If you wanted customer stories, there they were. Or you could be talking to Alex about a problem, with no idea the story existed, and she could pull it up if it helped answer your question.

I’d shown the easy way in. To show how the other one worked, I’d need to get into our tools.

## I changed websites to show the calendar

First I needed another customer. Yellow.ai didn’t have a calendar in this setup. A visitor asking for a meeting could get an offer of follow-up. I switched to Lightbeam.

The guide was already alongside the website. While we talked about who could use our internal platform, she got on with explaining the Lightbeam dashboard. I called this the *happy flow*, our name for the route we prepared for someone who was quite content to sit there and watch.

I’d spent part of the walkthrough inviting people to interrupt. Here I had a good example of why we bothered to write a tour at all. We’d managed to have an entire conversation about the product over the top of it, and the person watching still had something to follow.

Then we got to booking. Lightbeam wanted to collect employee count and region to work out which calendar to show. We were in the middle of updating the calendar link.

I minimized the guide to get back to Lightbeam’s website. Here was a piece of the experience we hadn’t figured out yet. We’d wanted the guide to navigate the company’s own website while answering a question. In the build I could show, it put a link in chat. You opened it in another tab.

I’d just shown a guide moving through a software product. Why did I need a link to get around an ordinary website?

Someone wanted to know if they could skip the clicking altogether, tell the guide a day and time and have it schedule a meeting with the right person.

No. We could bring up a calendar. The visitor still had to pick a slot. Different companies had their own ways of getting a meeting to the right person, and we were still looking for a setup that didn’t need custom work for each of them.

## I had to leave the canvas to explain a click

I switched to our internal platform and opened a ScoreApp project. Down the side of the canvas were the pieces we used to put a tour together. I went through the slides first: pick a few, put them in sequence, add narration. Images and video worked much the same way.

When I got to the product demo I had to back up and open Assets.

Two inputs there explained why the guide could navigate a product demo but had to hand you a link on Lightbeam’s website. Our capture process produced the HTML for the pages and a navigation graph. Say you’re on the dashboard and you want a particular report. The HTML gives you the two places. The graph tells you which things you can click to get from one to the other. The guide could use it to work out the shortest route.

Once we’d put those inputs in, we got a list of page IDs and descriptions we could edit. I could save that collection as a demo, return to the canvas and pick it from the list.

Now I had a different problem. I’d just got all those pages into the builder. For the pitch I wanted most of them out of the way.

I showed how to choose a handful, rearrange them and give the guide instructions for each one. Then I got to the control I wish I could have shown beside the finished tour. I used the example of a page three or four screens tall. Say the part about workflows is buried somewhere in the middle. How do I get a presenter to stop there?

We had a field where the person building the demo could paste a reference to that exact section. Beside it went the context for what to explain. On the visitor’s side the guide could scroll down and point out the section.

That awkward little paste step captures a lot of my work with engineering. I needed an author to be able to direct the presenter’s attention inside a page. The engineers built the production machinery that let the guide call actions in the browser, including navigation and highlighting. What we put between the two was a field somebody on our team knew how to fill in. It was a long way from something I’d expect a new customer to figure out.

## An interruption could cost us the rest of the tour

Back on the canvas, I explained a catch. In the version I was showing, an interruption that took the visitor into open conversation could take them out of the tour permanently. The guide wouldn’t automatically pick up the next page afterwards.

That made a control on the greeting surprisingly important. I could mark a message as a question and the guide would wait. Otherwise it could carry on. I could decide separately whether it had to read my words verbatim. I’d happily let it find its own way to acknowledge an answer. I wanted to be quite deliberate about when we were expecting one.

I moved on to publishing. Here I could select the presenter and hook up the material it could use once the visitor took over. I also had to tell the system which fields on our forms counted as email addresses for HubSpot. In the version I was showing, the mapping asked me to name those fields explicitly. If we collected an address in different places, I had to account for each one.

Finally I got back to the shortcut I’d clicked on Yellow.ai. I could make a button open a URL or point it at a step on the canvas. Pick a slide sequence and I had my case studies button. Pick the form where the visitor chose a product and I had a way to switch products. Both were things I’d been able to do without asking Alex to understand a word.

## The founders again

Someone asked to see what a customer would get after a conversation. I opened a visitor record. There were several flows against it because I’d been creating and testing them myself. We could see questions and a session summary. We were still sending customers weekly PDF reports while we worked on the fuller analytics experience.

From there I went into the two libraries behind the conversation. One held written information. The other held things a guide could show, including individual product pages, images and those customer slides. We gave the visuals descriptions so the guide could find a useful one even when a buyer didn’t use its title.

Then I opened our team’s admin tools. I could read the description of a specific page and change it. I could also look through the text the guide had been given. I reached for my example from the start of the call. If the guide couldn’t answer a question about the founders, was there even a passage about them in there?

A colleague turned the example around. Could we tell a customer how often people asked questions like that and came away without an answer?

That was where my demonstration ran out. I knew how to look for a missing fact once I suspected one. To know what to look for in the first place, I had to catch it in testing or dig through a session. We didn’t have a ready list of the questions we’d let slip by.

## December 11 · What never reached the guide

I have a separate set of field notes from tests on customer sites. The order of the attempts is worth keeping.

The first desktop pass on Exotel ended at the email field. Two tries, the same request to use a different address. Submit stayed disabled. We never got to ask Juhi, the guide, a single product question.

On Sprinto, the same address went through. The test started on the Zones page, took the enterprise tour and let the presentation run. After about a minute of silence the guide had moved on to another slide. Then came a typed request: “Show me how Zones work”.

The guide kept narrating for a few seconds. Eventually she said she didn’t have a Zones screen or verified guidance for it in that demo. She offered to connect the visitor with the team. The slide stayed where it was.

Back on Exotel, a fresh desktop pass with a different address got through. After the introduction came a choice between a call and a tour. The tester tried to ask “What does Exotel do?” The chat box was disabled.

Choosing the tour and then **AI Voice Agents** finally opened the Voicebot console. There was **My Bots**, a table with entries for customer feedback and bank collections, and a cursor carrying Juhi’s name. Chat was available again.

The tester typed the very same question. Juhi finished her narration, then answered it and asked what the visitor wanted to automate.

That second attempt is the ending I wish I’d had for my question about the founders. I can tell you when it was possible to ask, what else the presenter was doing and what came back. I can also tell you about the first attempt, the one that couldn’t possibly have made it into a list of questions the guide failed to answer.

I’d still build that missing-answers report. I’d start testing one step earlier, though. Before we review a single conversation, I want someone to try asking a question at the first moment they have one.

<!-- Sources: context/core/Product_walkthrough.md (in transcript order: founders, Yellow.ai slides, Lightbeam, ScoreApp Assets and workflow, publishing, visitor record, knowledge bases, super admin and reporting gaps); context/clickup-docs/other-docs/Frontend.md (LiveKit + two-way agent RPC); context/customer-stories/widget-teardown-README.md (pass order); context/customer-stories/widget-teardown-notes/01-exotel-desktop.md §7, 02-sprinto-desktop.md §§9–14 and 01b-exotel-desktop.md §§6–13. -->
## Assumptions & Gap-Fills to Verify

The walkthrough documents the order in which I demonstrated the build, not when each feature was developed. I’ve paired it with the December 11 desktop tests in their recorded order; the relative date of the walkthrough needs confirmation. The walkthrough doesn’t establish whether the founders question was submitted or answered. The deployment tests used typed input, not live speech.
