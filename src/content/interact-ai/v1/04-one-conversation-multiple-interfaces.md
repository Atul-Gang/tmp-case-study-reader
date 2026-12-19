# One conversation, multiple interfaces

*How we built a visual library and a prototyping studio for an AI guide whose interface kept changing.*

**Interact AI · November–December 2026 · Internal design tool**  
I defined how the studio should work, designed the demo interfaces in Figma and reviewed the browser builds. I used Claude Code to implement the studio and integrate existing visual effects.

At 2:07 one afternoon, I asked to see our video presenter in a circle. Fourteen minutes later, I asked to put her back in a rectangle.

I wanted to keep the other two changes from that round. The captions should still fit the sentence, and the minimized presenter should still sit beside the input. I only wanted to undo the circle.

I’d spent the previous couple of weeks working on exactly this problem. How could I keep changing my mind about the interface without rebuilding the demo underneath it?

<!-- Visual 1: Video template. Rectangle / circle / rectangle, with the caption and minimized position held fixed in the last two states. Use the change requests as timestamps, not a build-time claim. -->

## It started with a question about avatars

Our demo player had a video presenter on the left, above the transcript. The product sat on the right. I wanted to see how the experience would feel without a realistic face talking to you.

I’d collected references for particles, waves, characters and orbs. They looked great in isolation. Then I’d put one next to a dense software dashboard and immediately have another question. Would the waves be quieter behind the page? What if they only appeared when the guide spoke? What if the guide lived in a small window over the product instead?

Each question changed a different part of the design. I needed a working demo where I could change those parts independently and keep the conversation going.

## A visual had to do more than look good in a gallery

We brought 81 effects together in a searchable library, including work from existing libraries such as React Bits. I could save a particular combination of settings as a preset. The guide and the background lived on separate layers, so I could put the same presenter against a plain page or a moving backdrop.

The fun part was adapting effects that had never been designed for voice. One followed a mouse pointer. We gave it a virtual pointer driven by the agent’s state. While the agent was thinking, the pointer moved in an orbit. While it spoke, each syllable could trigger a burst of droplets.

<!-- Visual 2: Library view with the virtual pointer path visible. Play listening, thinking and speaking on the same effect. Credit the original React Bits effect. Label simulated input. -->

I wanted to tune that behavior while watching it. We added a Voice tab where I could choose which part of an effect responded to the voice, how far it moved and how quickly it reacted. I could also switch the response off. Sometimes the best backdrop for a speaking presenter was a still one.

## I threw out the first three layouts

The studio could save a design, play it and compare it with another. The layouts still looked nothing like the directions I was drawing in Figma. Some settings appeared to do nothing. Clicking the presenter gave me controls for its frame when I wanted the effect inside it.

We replaced the starter layouts with four families drawn from my Figma work. **Hero** put the guide at the center of the page. **Popover** let it float over another surface. **Widget** contained the experience in a card. **Panel** kept the conversation beside the product.

<!-- Visual 3: Four small renders at the same point in the scenario. Under each, keep a sliver of the Figma reference. Identify stand-in host pages and approximate effects. -->

One setting exposed a deeper problem. I’d change the speed of an effect, but its listening state had a speed of its own. That value silently won. We changed the editor so an adjustment to the overall speed also moved the state-specific values, preserving the differences between them.

That mattered more to me than adding another effect. I could finally trust what a slider did as the conversation moved between states.

## The studio had to be quicker to use than starting over

At one point, eleven dropdowns were always visible. I had to look past font and button settings just to try a new layout. We cut the toolbar to four choices: layout, look, scenario and host. To change the presenter, I could click it on the stage and edit the layer I was looking at.

I’d open a working design, choose one thing to vary and see alternatives playing side by side. I could apply one, undo it or save it as a variant. A variant stored only what I’d changed, so a later edit to the original could carry through. When I needed an exact record of an earlier version, I saved a snapshot instead.

The comparison view played up to four designs against the same scripted conversation and voice signal. A pause in the dialogue happened at the same instant in every version. I could see which direction was still competing for attention when the guide had gone quiet.

<!-- Visual 4: One uninterrupted capture. Open a design, vary the background, save a variant, then play both in Compare. Show the actual controls and keep audio optional. -->

## The same idea held up in the coded templates

For Sophia, we took three directions further in code. The first used waves. The second kept the presenter but brought in an aurora only when she spoke. The third kept the waves and swapped the presenter for a character. These were coded templates with shared behavior, separate from the studio’s saved visual presets.

I wanted the suggested questions to wait until Sophia finished her introduction. All three templates shared the same component, so we could change that sequence once and preserve the things that made each version different.

<!-- Visual 5: Match the three coded templates at the end of the greeting. Reveal suggestions together. Keep this distinct from the Studio comparison screen. -->

Some experiments still needed code. The circular video window was one of them. What changed was how much of the demo I had to reconsider to try it. I could watch the new shape through a real interaction, decide against it and keep the rest of the work.

The studio helped me choose what to put in front of people. I’d still want to see whether a visitor could tell when it was their turn to speak.
