# Open the calendar. Don’t book the meeting.

**Bet:** We could test an AI sales demo through the real widget without putting fake meetings on a customer’s calendar.  
**Outcome:** I narrowed the engineering brief and changed which delays counted as failures. I delivered a telemetry catalog, product and UX specs, and two private debugger prototypes.  
**Scope:** Interact AI, November 2026. I led product definition and design for internal checks on our duplex voice agent. No live monitoring, automated release gate or shipped test platform.

## The bottleneck was deciding which team had a problem

We shipped changes almost daily. Our guide could speak to a visitor while a second model chose a product page and the browser loaded it. If the demo went quiet or the page stayed put, we needed to know where to look before changing a prompt, rolling back a build or asking frontend engineering to investigate.

Take the microphone. In one real session the browser reported it enabled. The first frame of caller audio reached the agent about **3.5 seconds later**. In between, the browser had to publish the audio track and the agent had to subscribe. A test that started at the model would miss that entire interval. A test that blamed the model for it would send the work to the wrong team.

That narrowed my brief to three decisions.

## 1. Exercise the real path, contain the consequences

The simpler way to simulate a caller was to join the voice room directly. That would test a conversation, but skip the widget’s microphone path and the browser commands that actually run the demo. At the other extreme, a fully live test could put an appointment on someone’s calendar.

I specified a sandbox that loads a read-only snapshot of the customer’s workflow. A scripted caller and a synthetic visitor capable of clicking around would both speak through the widget in Chrome. A PM could also run the test manually.

**The boundary:** Open the calendar. Never book a slot, write to a CRM or forward form data to a customer integration. The spec called for the backend to suppress and log writes, with a browser block as backup. An escaped write would fail the session. That buys coverage of the handoff to scheduling at the cost of leaving booking completion untested.

## 2. Test reliability and leave sales judgment to people

A quality score would bundle together questions we couldn’t answer equally well. Did the guide give persuasive pricing advice? Did it open the calendar? Did it keep talking over the visitor? I left the first question out and defined ten reliability checks for the other kinds of failure.

Even mechanical checks needed judgment. An early analysis called a **16.47-second** task stuck. During that interval the guide acknowledged a restart request and began narrating the dashboard. I accepted the review’s recommendation to cap the long-task flag at a warning while the guide was speaking. The separate silence check starts when the caller finishes.

I also separated the spoken reply from the screen change. On a request for slides, the guide responded about 0.8 seconds after the visitor finished. The browser reported completion at about three seconds. A single response metric would have hidden the time between the promise and its fulfillment.

**The deliverable:** A spec for a run summary that distinguishes a confirmed error from incomplete evidence. Each flag points to the events and the threshold in force for that run. Rechecking against new thresholds creates a separate evaluation without rewriting the old one. Release authority stays with the team.

## 3. Spend engineering time on the missing links

I could have handed engineering a long list of new events. An earlier AI-assisted draft proposed several we already had. I asked Claude Code to check real sessions against the draft. Our agent logs already connected the reasoning model’s responses to its tool calls and those calls to outgoing browser commands.

The connection broke at the browser. We could pair all nine commands in one session by method and order, but the two sides used different identifiers. Run two similar commands concurrently and that shortcut becomes risky.

**The decision:** Keep approximate matches visible for investigation. For a definitive result, require a shared identifier plus a browser acknowledgment of what appeared.

## Two sides of the engineering handoff

I specified what the agent needed to log and what the widget needed to return against the same command. Then I used one recorded conversation to check which verdicts the available evidence could support. When a demo load reports success and `ready: false`, is that an expected intermediate state? It happened three times in that session. I kept it a warning pending an answer.

## What broke in the prototype

My first pass at putting the evidence together made a reviewer navigate three different time scales. I rejected it. In the second build, one player owns the session and each visitor request is a chapter. A reviewer can jump to a warning, check the reconstructed screen, then inspect the event behind it without finding the moment again.

I used Claude Code for implementation and browser checks. Seeking into a request exposed captions stuck at the beginning of the conversation. After a layout fix and a second pass, the captions followed playback. The checks exercised the interface with simulated media, not the proposed sandbox.

## What I’d fund next

I’d reverse my order of investment. Before designing the rest of the run manager, I’d wire one calendar test all the way through and deliberately withhold the browser acknowledgment. Can a PM tell that the evidence is missing? Can an engineer locate the break? Can we prove no booking escaped? Those answers would give me a basis for expanding coverage.

<!-- Sources: context/code-and-prototypes/Testing-infra/{decisions.md Q12–14,25,32–34; phase1-research.md Update 2; doc1-telemetry-catalog.md §§3–4,7; doc2-product-requirements.md §§2,6–7; timeline-doc-review.md §§1,3–4}; context/chats-and-notes/claude-code/Testing-infra/2026-11-17_Testing-infrastructure-for-duplex-agent.md (03:19, 15:17 onward). -->

## Assumptions & Gap-Fills to Verify

The investment order is my retrospective recommendation. Engineering responsibilities describe the plan; implementation, write suppression and time saved in triage remain unverified. The timing examples come from one session, not a release comparison.
