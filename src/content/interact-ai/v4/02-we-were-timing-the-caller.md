# The call I built a debugger around

On November 13, I could tell you how many sessions our new voice agent had handled in the last seven days. I could tell you how often it got interrupted, which version was running and even which countries people were calling from.

I couldn’t tell you how long it took to answer.

LiveKit listed 278 sessions for that agent. Both charts I wanted, the response time and its breakdown, were empty. The settings showed we were recording transcripts, traces and audio. The page where I could inspect them said “Access denied.”

That’s where my first inventory of Interact AI’s testing tools left me. Four days later I had the opposite problem. I had enough detail on one conversation to fill a debugger three times over, and I’d pretty much done that.

## November 13 · An ambitious first draft

We were changing our AI product guide almost every day. The new version could listen and speak while a second model, Sol, worked out what to do. Sol could search a knowledge base, pick pages for a walkthrough and ask the browser to open them. A visitor could cut in halfway through and send the whole thing in a different direction.

I wanted a way to try a change before we deployed it. If a walkthrough kept going after I interrupted, I wanted to play that bit back and see where we’d missed the interruption.

The first proposal covered 54 things I wanted to see. Eighteen looked available. Nineteen were behind an access or configuration problem, and the remaining seventeen appeared to need new instrumentation. There was a plan to bring the engineering view together in Grafana, a dashboard for the whole fleet, an anomaly catalog and a release checklist.

It was quite a plan for someone who couldn’t yet open the transcript.

## November 17 · A shorter brief and a bad sample

I started again with a narrower question for Claude Code. Look at what our accounts actually recorded, read-only. Work out what we’d need to test basic reliability. Leave the quality of the answers, production monitoring and Grafana dashboards out of it.

I was doing both product and design on this. I’d already made six documents with AI help, including an engineering discovery plan and a build checklist. I handed those over separately with a warning that I hadn’t verified them. I wanted a comparison against the data before we used any of it.

This time the session logs were accessible. Our engineers had already logged when the guide advanced through a workflow, when a visitor took over by clicking, and what happened when the agent sent a command to the browser. The older drafts proposed building some of that from scratch.

The new review made a mistake of its own. In the first duplex session it checked, the transcript showed the agent’s side of the conversation. There were no tool calls or handoffs to Sol. Claude came back with a list of places where we’d need engineers to add logging.

I went ahead with a first pass at three documents: a catalog of what we could measure, requirements for running a test, and the interface for investigating the results. I set a few limits while we were there. The team needed to test each customer’s actual workflow. The calendar had to load. Booking a meeting, writing to a CRM or sending form data out to an integration were off limits.

Then I supplied another session and asked Claude to check PostHog alongside LiveKit.

The research file now has a section called “What was wrong.”

The first session hadn’t handed anything to Sol. In the second, the logs showed the handoff, individual responses, which tools ran and how long they took. We could even follow a tool call to the command it sent the browser. I could take whole items off the proposed engineering backlog.

There was one catch. This visitor had typed. They’d joined without a microphone track. We still hadn’t established whether we could see the caller’s half of a *voice* conversation.

## A session with one typed word

I found a call with voice and text and supplied both the LiveKit session and the corresponding PostHog replay. The typed message was “ok.”

That little message was surprisingly useful. We could see it leave the widget and arrive at the agent about 376 milliseconds later. It was a recognizable point on two clocks we needed to line up. PostHog’s own event time could be nearly eleven seconds behind the agent logs in that call. Two microphone events came out in the wrong order. The timestamps recorded by our widget were much closer, so we used those.

The spoken turns were there too. The LiveKit transcript had them, the agent logs had them and Sol had received the words. One field in the agent logs described spoken input as text. The turn tracker marked even answered turns as abandoned.

I’d been going through the catalog looking for gaps to fill. Now we had entries for things to ignore.

One of them had practically the exact name I’d have gone looking for: `USER_SPEECH_ENDED`. On the first exchange we checked, the guide started replying at 1:57.16. The event saying the caller had finished arrived at 1:59.72.

It marked the arrival of the final transcript. The guide had already been answering for two and a half seconds.

The voice model’s timing record had a different field, `caller_end_ms`, alongside the start of the agent’s audio. That gave us a way to measure the gap on one clock. Across five first replies in this call, the gaps ranged from zero to 1.6 seconds. Follow-up answers involving Sol could come much later.

I kept the extra logging request for the turn tracker. I also had a more useful request for the widget team now. The agent and browser each gave the same command a different identifier. We’d matched nine pairs by their names and order. I wanted one identifier that survived the trip, including the browser’s report of what it actually displayed.

## Two versions of the same afternoon

I brought in a separate timeline of this call and asked Claude to compare it with the full logs. The timeline had been built from a partial set of LiveKit records. Its opening verdict was five errors and twelve warnings.

I started with the request to run the demo from the top. The visitor had already interrupted once. The guide had asked where to restart, and the visitor was clarifying that they meant the beginning.

On the first timeline it took 7.41 seconds just to hand the work to Sol. With the end of the visitor’s sentence in place, the handoff was about 1.3 seconds later. The guide started replying about 1.6 seconds after the visitor finished.

The next part was harder to untangle. Sol looked for a section called Overview. The lookup came back with an error in the text of an otherwise ordinary result. Sol tried again without the section name, read several pages and started the walkthrough. The guide was already describing the dashboard when the visitor asked to go back to slides.

The whole job had taken 16.47 seconds. The original analysis counted that as the guide being stuck. I accepted the review’s recommendation to keep a warning on the slow work and judge silence separately. Some of that long bar in the timeline was the guide doing precisely what the visitor had asked.

For the switch to slides I wanted to see the individual milestones. From the end of the request, the first voice response came about 0.8 seconds later. The browser reported the slide transition complete at about three seconds. The earlier analysis had included roughly 9.6 seconds of the visitor speaking. The agent was exactly as fast as it had been that afternoon.

I kept my original ten checks and mapped the other document’s findings into them. The superseded walkthrough was still useful for understanding where we’d spent model time. It didn’t belong in the list of things the guide had failed to show.

## The first build gave everything a place

By then I wanted to play the thing. I liked LiveKit’s Agent Insights for poking around a call, but I wanted to watch the demo and get to a particular event without the other thousand rows of logs sitting in front of me.

I asked Claude Code to turn the flows into a screen-by-screen spec, then build it. We used the mixed voice and text session as the script. The first private HTML prototype had a generated waveform, a stand-in for the visitor’s screen and roughly 400 representative log rows. The timings came from the investigation. Nobody’s real voice needed to be in the prototype.

You could click a health chip and jump to a slow demo load. You could pick the restart request and walk through Sol’s seven steps. An Investigate mode opened five lanes of activity. A panel at the bottom had seven tabs of its own.

I hated using it.

There was a playback control, a strip of requests and a set of issue markers, each laying out the call at a different scale. A dozen toolbar buttons competed with the health summary. I’d asked for progressive disclosure and ended up with a screen where you had to learn the controls before you could follow the conversation.

## The second build lost the conversation

I sent it back for a redesign. Claude rebuilt the session around a single player. The requests became chapters, with the waveform drawn inside them and issue markers just above. Hover over a chapter and you get a preview of what was on screen.

Watch, Timeline and Data became three views of the current point in the call. The side panel got its own Back action so you could go from an issue to a particular occurrence, inspect the raw event and retrace your steps. I could get rid of the entire bottom panel.

Then the browser check jumped into the restart request. The screen changed. The conversation didn’t scroll. A “not ready” badge was also sitting on top of the page title.

Claude moved the badge and changed the layout. On the next check, the captions still wouldn’t follow. The measurements in the build log tell the story: a column about 649 pixels tall, a caption area 3,049 pixels tall, and 3,049 pixels of content. As far as the browser was concerned, every line was already visible.

It took another height constraint on the conversation section. This time the current line came forward, the preceding lines dimmed and the selected issue stayed visible beside the exchange.

That’s the moment I’d show someone now. Jump straight into a five-minute call and see if you can finish the sentence the visitor started.

## What I left open

The second private build still had a keyboard focus problem after switching views. The test library, thresholds and data sources were placeholders. The backend to run these checks against a build was still a specification.

I’d keep this call as the first regression example. I’d add another in which the guide really does go quiet during a restart. I want to see whether a reviewer can pick the broken one without ever looking at the length of the backend job.

<!-- Sources: context/chats-and-notes/box-research/testing-infra/{livekit_inventory.md,duplex-testing-observability-v1-plan.md,session-debug-timeline-v1.md,gold_session_aligned_timeline.md}; context/code-and-prototypes/Testing-infra/{ai-docs-review.md,phase1-research.md updates,decisions.md Q25,32–34,timeline-doc-review.md §§2–3,prototype-design-spec.md §§5,9}; context/chats-and-notes/claude-code/Testing-infra/2026-11-17_Testing-infrastructure-for-duplex-agent.md (03:19–04:06, 11:44, mixed session, 14:02, 14:47–15:18 and subsequent browser checks). -->

## Assumptions & Gap-Fills to Verify

The dates follow the inventory and build transcript. Session offsets are approximate; browser completion stands in for display. The prototype checks were AI-assisted browser checks, not a study with reviewers. No release or performance outcome is established.
