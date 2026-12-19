# We were timing the caller

*A slide appeared 12.57 seconds after a visitor started asking for it. How long did they actually wait?*

**Interact AI · November 2026 · Internal debugger prototype**  
I defined what our voice tests should flag and designed how the team would investigate a session. I used AI assistance to reconstruct the timeline from logs and build the interactive prototypes.

About three seconds.

The other nine and a half belonged to the visitor. They were still talking.

Both numbers came from the same request, on the same build, during the same call. Nobody had made the agent faster. We’d changed the point at which we started the clock, and that changed which problem the team would investigate.

<!-- Visual 1: One horizontal track. Mark request start and slide completion, then reveal the speech band and the shorter wait. Keep both measurements visible in the static version. Timing from a recorded session; waveform and screen reconstruction simulated. -->

## A screen recording only tells half the story

Our AI guide could talk while another part of the system looked up an answer or opened a product screen. The visitor could also change their mind halfway through. That made a simple question surprisingly hard to answer: did the demo work?

A recording could show me that a slide stayed on screen too long. It couldn’t tell me whether the agent chose the wrong slide, the browser took a long time to load it, or the visitor had already asked for something else.

The evidence was spread across LiveKit, our agent logs, OpenAI and PostHog. For one session alone, the review covered 1,148 log rows, 68 browser analytics events and 18 backend responses. A list of everything we recorded would have given the next person the same investigation to do all over again.

I wanted them to start with a request the visitor made.

## The moment that changed the test

A visitor asked the guide to switch back to slides and explain Interact AI. The initial timeline put the request at **02:32.7** in the session. The browser reported the slide transition complete at **02:45.3**. The first pass marked that as an error.

The transcript timestamp told us when the visitor started speaking. The agent logs had another timestamp: when they stopped. That was around **02:42.3**.

<!-- Visual 2: Annotate the source events at 02:32.7, 02:42.3 and 02:45.3. Display rounded session times. Calculate 12.57s from the unrounded timestamps. Remove all IDs. -->

I chose the end of speech as the starting point for the wait. I also kept two finish lines. When did the visitor hear a reply? When did the thing they asked for appear?

An agent can say “Sure” almost immediately and leave someone staring at the old screen. A fast acknowledgment shouldn’t give the whole interaction a clean bill of health.

## Sixteen seconds of work can sound very different

Earlier in the call, the visitor had asked to start the demo again. A backend task ran for 16.47 seconds. The first analysis called it stuck.

During that task, the guide spoke twice. It acknowledged the request and began explaining the dashboard. Some of the time we were counting as a stall was the demonstration itself.

I kept the slow task visible as a warning. I reserved the stuck alert for silence after the visitor finished speaking. That left an engineer free to investigate a long operation without telling the product team that the visitor had sat through sixteen seconds of dead air.

<!-- Visual 3: Align the long task with the two speaking intervals. Show the warning and the separate silence check. This is a different request from the slide switch. -->

## My first design had three competing timelines

I’d given the player, requests and flagged moments their own ways to navigate time. Each made sense on its own. Together, they asked the reviewer to keep track of which part of the call they were looking at.

In the second prototype, each request became a chapter in one player. Pick the request about slides and the rest of the interface follows it.

**Watch** shows what the visitor saw and heard. **Timeline** lines up the speaking turns, background work and screen changes. **Data** takes you to the underlying events. You can move between the three without hunting for the timestamp again.

The issue panel follows the same logic. Open a warning, choose an occurrence, inspect the raw event. Going back takes you to the issue you were investigating.

<!-- Visual 4: Use the three-view revision. Follow one request from Watch to Timeline to Data and back. Don't combine it with the later four-tab exploration. -->

## I needed a verdict for “we can’t tell”

In that session, all nine browser calls reported success. Three demo loads also returned `ready: false`. A successful call told us the browser had handled a command. It didn’t settle whether the visitor could use the screen.

That distinction shaped the test results. If we lacked the evidence needed to judge a check, the debugger had to say so. I didn’t want an absent event turning into a reassuring green checkmark.

<!-- Visual 5: One example of command success beside readiness. Label the unresolved result. Don't present ready:false as three confirmed visitor failures. -->

I kept the first version focused on checking a demo before release. The test rules allowed the agent to open a calendar but prohibited booking a real meeting or writing to a customer’s CRM.

We had a prototype and a set of decisions about what counted as a failure. The test I’d run next is to give the same session to a designer and an engineer separately. Can they identify what the visitor was waiting for, point to the same evidence and agree on what we still don’t know?

**Next:** [How much space should an AI guide take up?](03-how-much-space-should-an-ai-guide-take-up.md)
