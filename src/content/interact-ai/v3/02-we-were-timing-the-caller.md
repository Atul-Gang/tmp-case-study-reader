# I put “Can’t tell” above the warnings

I think an AI debugger should sometimes become *less* conclusive as you make it better.

The first specification for one of my checks said the voice agent passed. The working prototype, built around the same conversation, said it couldn’t tell. I’d take the second result into a release review.

The check was for an agent getting stuck. A visitor had started a question, trailed off, then started again. The transcript gave us two fragments about eight seconds apart. Eventually the guide prompted them to continue. We had text for both fragments, a reply and a recording of the session. What the prototype didn’t have for that exchange was a reliable timestamp for when the visitor had finished speaking.

It’s quite a specific hole. You can hear a pause and have an opinion about it. You can’t apply a rule about how long the agent stayed silent *after the visitor finished* if you don’t know where to begin.

I was defining an internal test tool for Interact AI in November 2026. I used Claude Code to examine session records, draft specifications and build two private prototypes. My part was deciding what we could hold the agent responsible for and how another person could challenge that decision. The discrepancy between the spec and the first build is my favorite example of why those two jobs belong together.

## A missing event has more than one meaning

Our guide could talk through a product while a second model looked up information and changed the screen. Visitors could interrupt either activity. I started with a reasonable sounding check: if the guide successfully calls a tool to show something and nothing happens, flag it.

Try designing the empty space at the end of that sentence.

In the session I used for the prototype, the visitor asked to restart a walkthrough, then changed direction and asked for slides. Work on the walkthrough was still in flight. The agent recorded the old work as superseded. If the old result never makes it to the screen, that’s a good thing. I’d be concerned if the walkthrough took the screen back.

Now keep the blank space but change the facts around it. Suppose the request still stands, the browser is reporting normally and a required screen fails to appear by the deadline. That’s a failure. Suppose instead that the feed carrying browser confirmations went down. The very same gap now tells me something about my test equipment.

Each version suggests a different next action. Leave the cancellation alone. Investigate the missing screen. Repair the feed and rerun the test. If the interface collapses all three into a red marker, whoever opens it has to reconstruct the distinction from scratch.

I stopped thinking of a request as a container for events. I started thinking of it as **something the guide still owes the visitor**. An interruption can cancel the debt. Evidence can settle it. Losing the evidence does neither.

## The smallest design detail was an approximate sign

There’s a seductive moment in building a timeline when everything finally lines up. I’d be particularly suspicious of a design review that ended there.

We found nine outgoing browser commands in the agent logs. There were nine corresponding calls in PostHog. Within that session, matching the kind of command and its position in the sequence gave us nine plausible pairs. It would be easy to draw a continuous line between the two sides of each pair.

The identifiers didn’t match. The agent recorded its own identifier, the browser used another, and the completion event lacked the request identifier. Two overlapping loads of the same kind could leave us with a very neat picture of the wrong relationship.

I wanted the approximate matches available. They’re useful if you’re trying to find the neighborhood of a problem. The spec marks them with `≈` and calls for one identifier to travel the full distance. A check that needs a missing key can’t issue a verdict just because two rows sit next to each other.

Time needed the same treatment. The widget and the analytics service both supplied a timestamp. In the session we examined, the service’s timestamp ran as much as 10.9 seconds late against the agent logs. Two microphone events even appeared out of order. We used the widget’s time for alignment and specified that the original time travel with it.

That last bit matters to me as a designer. Say a reviewer wants to know whether the guide advanced the old walkthrough *after* an interruption. A diagram has to put one mark to the left of the other. If the uncertainty in the two clocks is wider than the gap between the marks, that drawing has made a choice the test shouldn’t make. The ordering check has to stay open.

## A warning is a claim, too

There’s a temptation, once you’ve made room for uncertainty, to put every awkward case there. I found the distinction easier to draw by asking what I’d be willing to write on the issue itself.

Three loads of the demo overview came back with `ready: false`. The browser calls reported success. I could stand behind a warning that the demo reported it wasn’t ready at that point. I couldn’t stand behind a claim that three visitors saw a broken demo. For a start, it was one visitor. We also hadn’t established whether that response was normal during loading.

Even the word *repeat* needed work. The second load requested the overview while it was already there. The third came after the guide had switched to slides. Count by page name and both look redundant. Keep track of what was on screen in between and only one merits a second look. Whether restarting warranted that reload was still a product question.

That’s the level at which I want design to participate in defining a metric. I can polish the label *Repeated load* indefinitely. Changing the rule to *loaded again while still on screen* does more for the person who has to decide whether to act.

## I wanted disagreement to survive the summary

The hierarchy in the revised prototype was deliberate: errors first, then **Can’t tell**, then warnings. A known failure deserves attention even if another check couldn’t run. In the absence of an error, an unresolved check makes the session *Incomplete*. A warning can wait behind it because at least we know what we measured.

That puts a burden on the interface. If I’m going to interrupt someone’s review over a missing fact, I owe them a short route to the place it belongs.

The player uses the visitor’s requests as chapters. In Watch, the current line of conversation comes forward as the surrounding lines recede. Switch to Timeline and you can see what continued across a change of subject. Data holds the underlying records. There’s a separate history in the sidebar: follow an issue to an occurrence, open its raw data, then go back the way you came.

I like that there are two notions of *back* here. Rewind takes you to an earlier part of the conversation. Back takes you to the question you were asking about it. My first design had plenty of ways to move through time and very little respect for the second journey.

The prototypes used a generated waveform and a reconstruction of the screen. They let me work on that journey. They couldn’t establish how often reviewers would disagree, or whether anyone would catch a faulty diagnosis sooner.

## The review I’d run now

I’d show a team the same successful tool call three times. In one version I’d remove the browser confirmation. In another I’d remove the whole source of confirmations. In the third I’d put a change of mind just before the tool finished.

Then I’d ask which version deserves a bug report, and against what.

That’s become my design test for AI systems that act on someone’s behalf. Take away a piece of evidence and see if the interface knows how to change its mind. If it still tells the same confident story, I’d start there.

<!-- Sources: context/code-and-prototypes/Testing-infra/{prototype-design-spec.md §§5,9; doc1-telemetry-catalog.md §§1.6,3–5; phase1-research.md Update 2; timeline-doc-review.md §§1,4}; context/chats-and-notes/box-research/testing-infra/gold_session_aligned_timeline.md; context/chats-and-notes/claude-code/Testing-infra/2026-11-17_Testing-infrastructure-for-duplex-agent.md (first build “Two numbers that differ from the spec”, revision at 15:18). -->

## Assumptions & Gap-Fills to Verify

The debt analogy and three-part review are retrospective. The fragmented turn changed the mock result, not a production evaluation. Browser visibility events and automatic handling of clock uncertainty were requirements, not verified capabilities.
