# All 1,226 tests passed. I asked to delete the layouts.

The first time the studio ran through a demo and tucked the presenter into its compact window, the presenter disappeared.

The window was there. It measured zero pixels by zero pixels.

I'd spent the better part of the build so far making sure a designer could change almost anything about the guide. I hadn't accounted for what would give the window its size once the guide was inside it.

## November 30 · A window with nothing in it

Three days earlier, I'd written a brief for an experiment at Interact AI. Our product put a voice guide on a customer's website. Inside the demo, visitors saw a realistic video presenter above a transcript, with the product on the right. I wanted to try other arrangements and other kinds of presenters. I had a Figma file full of them.

I was directing the design and using Claude Code to build a local tool. By the time we hit the vanishing presenter, the tool had a library where I could pick an effect, make it listen or speak, tune it and save a preset. I could mark a direction Keep, Maybe or Cut. The first working set had been a CSS orb, a set of bars drawn on a canvas and an SVG ring. We'd added a collection of third-party effects, some made for voice, others borrowed from quite different contexts.

I'd already called a halt to adding more. At eighty effects, I sent over the Figma section with my layout explorations. Some of the effects I'd borrowed were sitting in there as stills. I wanted to see them running where I'd actually put them.

That took us from previewing a visual in the middle of a page to building a stage. On it, a presenter could move between a full screen, a smaller window and a compact pill as the scenario advanced. The transcript could update, chat could open and a dashboard could appear. We gave the background and the presenter separate stacks of layers.

The first attempt at opening the editor returned “not found.” The editor was looking for a field called `exp`. The function supplying the design had named it `experience`. Once that was fixed, the browser check reached the compact state and found my zero-size window.

We'd asked the window to size itself to its contents. Every layer inside was absolutely positioned to fill the window, so none contributed a size. The fix was almost embarrassingly ordinary. Give the compact layout an explicit 88-pixel square and the window manager a fallback for an automatic size.

The first useful thing the scenario did was take the design somewhere our opening screenshot hadn't.

## 9:05 pm · I stopped the build to work on the tool

By the evening I could change a theme, pull colors from a visual, edit a single control in a particular view or save a style for all the controls of its kind. The theme checker had caught a problem with our own starting design: white text on the blue accent came out at 3.68:1. We changed the accent.

The header had eleven dropdowns.

I asked for a pass on the editor alone. Leave the experiments and the effects exactly as they were. Keep every capability. I wanted to open the tool without having to read a description of every decision it would let me make.

We kept four choices at the top: Layout, Look, Scenario and Host. Fonts moved into the style controls. The action bar's appearance belonged with the action bar. I still wanted the agent states available at all times, but I didn't need a noise control next to them all day.

The library had reached 81 effects by then. A keyboard search could take me straight to any one of them. That bought us room to put the family filters and shortlist settings behind a single control.

The browser report at the end of that pass was a strange combination of reassuring and useless. The controls had names. Saving a preset worked. The preview pane reported that the page was hidden, so the effects had paused. We could inspect the contents of a popover without seeing how it actually appeared.

I kept that distinction in mind for the next feature. It was all about looking at several moving things at once.

## Later that night · I wanted to keep the odd one out

The variation strip let me start from a design I liked and choose a single thing to change. Say I kept the guide, the transcript and the layout, and asked for different backgrounds. The previews would play the same signal. Four could run at a time before we made the rest wait for a click.

There were two ways I wanted to leave that strip. Sometimes I wanted to apply a change to the design in front of me. Sometimes I wanted to keep an alternative around while continuing to work on the original.

We stored an alternative as a set of differences. In one test, all the variant file needed was the choice of display font. The test applied that difference to the original and checked that it got the edited design back. If I wanted a version to stay exactly as it was regardless of what happened to the original, I could save a snapshot.

Then a browser check found a way to ruin the distinction. Save your edits as a variant, go back to the original, and the editor offered to restore those same edits as an unsaved draft. We cleared the draft when the variant was saved.

There was a similar problem at the other end of the workflow. I wanted a place to show selected designs without taking someone through the editor. Our first attempt at a separate gallery export pulled source files along with the data. The export check caught it. We ended up with a private, read-only gallery that left out the editing tools, personal notes and reference images. The effects still came with their own usage restrictions.

Now I had something I could open for a review. I didn't like what was in it.

## December 1 · “Delete all the layouts”

At 12:45 am I wrote that in the build thread. The previous report had said all 1,226 automated tests passed. Thirteen screenshot comparisons had matched their saved baselines.

What I saw was a set of layouts that had drifted away from the Figma directions I cared about. Some controls brought up settings for an unrelated part of the design. Others seemed to have no effect.

The screenshots were doing the job we'd given them. We'd saved pictures of a design I wanted to replace.

We removed the three starter layouts and used the actual Figma frame size, 1710 by 985, as the stage. I could now compare positions in the design and the running version directly. We organized the new layouts into hero, popover, widget and panel families. A window could move relative to its anchor. Controls could sit on the host page outside the card, where I'd drawn them.

That got the pieces into better positions. It didn't make the experiences look right. At 1:14 I went back into the thread and asked for the compositions themselves to be rebuilt using effects we already had.

We ended up with 27 saved experiences in that build. The original Figma references could sit over the stage, with a difference view for checking what still disagreed. Where we couldn't extract the actual host site or dashboard, we used stand-ins. A cloud character made from a white shape, grain and two eyes looked flatter than the original. Two shader-heavy scenes needed more tolerance in the screenshot checks because they kept drawing slightly different frames.

The settings problem was more interesting than the count. I could slow down an effect and see no change because the active state had its own speed. We adjusted the editor to carry a general change through the state values while preserving their offsets. We also exposed the voice controls I'd previously needed code to adjust.

I could get much closer to a direction now. There was still a kind of work I didn't want to do with sliders.

## December 10 · I added a way around my own editor

I came back with a sequence of named frames. A visitor hovers over a pill and sees a glimpse of the demo. The guide greets them, asks for a work email and connects. Two logos come together and move to a corner. Questions appear. A presentation opens, and the guide moves into a small floating window.

I asked for a Templates tab. Each entry would open a full-screen prototype with its own code. The studio could get me to a visual direction. Now I wanted to work on the fraction of a conversation between the end of the greeting and the appearance of the form.

The first Sophia template used the same wave effect for the page and the avatar. The presentation area was an empty white rectangle, deliberately. The microphone simulated one question. We could get through the states while I worked on the sequence.

I asked for a second direction that changed the background. Then I supplied five HTML slides and asked for a third version with a moving character. The three shared a component. My instructions began to come in two kinds: changes for all three, and changes for just one.

One for all three: let the line finish before the thing beneath it appears. The browser check on the first template recorded the greeting before the email field, the welcome before the logos and the opening line before the suggested questions.

One for the versions with waves: I could barely tell the background was moving. We increased the drift. The browser could confirm that the shader was drawing frames, but the preview was running at about three frames per second. That wasn't enough to sign off on the feel.

Later, when we connected a local model for unscripted questions, a dashboard request opened the contact form. We moved the screen choices to simple rules and left the model to write the answer. The typed conversation worked in the browser check. The microphone was blocked in that environment, and the model could still invent product details.

## December 14 · The face came back

I had started this whole project to get away from a realistic presenter. For the fourth Sophia template, I sent a video and asked to put it where the orb had been.

The interesting discovery was in a different template. A form header still drew the original orb directly. In the character version, that left an empty white circle. Giving the header the shared presenter fixed the missing character while we were adding video.

That little white circle was a good test of how reusable we'd actually made the design. The presenter had to travel into every place the conversation went, including a tiny form header that was easy to overlook in a gallery of hero screens.

The video loop itself still played regardless of whether Sophia was listening or speaking. I'd want to try that version next to the reactive one with someone who hadn't watched either being built. The studio gave me a way to put that question on screen. I don't yet have their answer.

<!-- Source: context/chats-and-notes/claude-code/Intercact-AI/2026-11-27_Demo-visualization-design-tool.md: original brief; Nov 30 L1 and S1–S6 reports; Dec 1 00:45/01:14 feedback and rebuild; Dec 10 template requests, sequencing checks and local model trial; Dec 14 video template report. -->

## Assumptions & Gap-Fills to Verify

- Times follow the archived thread. I grouped related changes within each date and paraphrased most requests. Claude Code performed implementation and browser checks under my direction.
- This was an internal build. The checks establish specific behaviors in those versions, not a production release, team adoption or comparative user results.
