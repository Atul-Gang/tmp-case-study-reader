# I want my AI prototypes to repeat themselves

For a certain kind of design review, a voice assistant that gives exactly the same answer every time is more useful than the best model I can get my hands on.

I want it to hesitate in the same place. I want the same syllable to land just as the presenter gets smaller. I want the same quiet stretch at the end, when I can see whether the background has settled down enough for me to read the slide.

Give me a brilliant new answer on the second run and I've lost my comparison.

I designed a visual library and a browser studio for exploring the voice guide at Interact AI. The work changed how I think about fidelity. I used to be able to point at the parts of a prototype that were fake. Now I also want to know which of the real parts are getting in the way.

## The wrong screen, in a very convincing voice

In one of our Sophia prototype checks, a request to see the dashboard opened a contact form.

We'd connected a local language model to the demo. It could answer a typed question outside our script, produce follow-up suggestions and choose what to open. The browser could speak its answer aloud. Suddenly there were many more interesting things to ask Sophia.

There was also a tedious new way to fail at reviewing a presentation layout: never get to the presentation.

I was trying to judge what happened to the guide when the product appeared. Could I still find her? Was she covering something? Did the movement read as the same presenter changing position, or did one element vanish and another one turn up? The model was now making an independent decision about whether I got to see that transition at all.

In that prototype, we gave a few screen choices to plain rules. A dashboard request opened the presentation. Asking for a person brought up the contact form. A request for case studies opened a picker. The model could still compose the reply.

That solution would be a poor way to evaluate how well a model selects screens. It was a good way to get the screen I was there to evaluate. That's a distinction I wish we'd make more often when we call something a high-fidelity prototype.

## There are at least two performances going on

Consider a speaking indicator. A designer draws an orb, gives it some movement and connects its size to the volume of a voice. It looks remarkably alive the first time it responds to sound.

Now turn the sound down between words. Has the agent stopped speaking? Is it listening? Is it waiting for a tool? A quiet instant in an audio signal doesn't answer any of those questions. An interface that derives the whole performance from volume can give a very persuasive impression of the wrong thing.

The distinction I found useful was between **what the guide is doing** and **what the voice is doing**. The first can stay constant through a pause. The second changes within a word. A visual treatment needs a way to respond to each, and a designer needs a way to decide how much of each belongs on screen.

In our library, I could select an agent state manually. I could also run a scenario and let it advance through a conversation. The voice controls let me choose which level affected a parameter, and adjust the range and curve of that response. If an effect had its own idea of how it should react to sound, I could turn that behavior off.

One of my favorite examples started life as a cursor effect. It expected a pointer to move around a page. We gave it a virtual one. It could lean toward the visitor while listening, orbit while thinking and send out droplets on syllables while speaking.

I wouldn't ship a burst of droplets on every syllable just because I could. I liked the experiment because it made the mapping explicit. I could see the path the invisible pointer was taking and decide whether it had any business drawing my eye there.

## A beautiful still can make a poor neighbor

Most of the references I collected got to be the most interesting thing on their page. Our guide often had to be the second most interesting thing on hers.

Take two of the Sophia templates. In one, pale waves ran across the background. The presenter used the same underlying visual effect, cropped and tuned differently. In another, the backdrop was plain until an aurora appeared while Sophia spoke.

I could have put screenshots of those directions next to each other and picked the composition I liked. I'd have missed the most interesting difference. In one direction the room had movement of its own. In the other, the room responded to the speaker.

Which one is quieter? It depends on when you look. A faint continuous drift can be easy to ignore. A brighter effect that's usually absent might draw your eye every time the guide starts a sentence. A still taken during silence would make that second direction look like the obvious choice.

That's why the studio had a comparison view. It could run several designs under one scenario and one signal. The variation strip let me hold the layout steady and change just the background, or leave the room alone and try a different presenter. I could watch the same pause in each. The coded Sophia templates gave us a separate place to refine the more particular choreography of the actual tour.

I cared as much about seeing a treatment beside the product as I did about seeing it beside its alternatives. A moving line in an empty composition is an invitation to look. Behind the name of a product feature, it's a demand for divided attention.

## The hardest control to design was the one that appeared to do nothing

The studio had a general set of visual controls and more specific values for individual states. An effect might run slowly when idle and speed up while speaking. If the current state had its own speed, I could move the general speed control and see no change at all.

The implementation had a perfectly coherent answer for this. The more specific value won.

My hand on the slider had a different interpretation. I'd asked to make the effect slower. If the thing in front of me hadn't slowed down, why would I trust the next control?

We changed how those edits worked. A numerical change to the overall look also moved the corresponding state values, preserving their offsets. I could lower the energy of a design without flattening the distinction between waiting and speaking.

That choice has a cost. A general edit can now affect a state I'm not looking at. The ability to step through states, replay a scenario and go back to an earlier version matters much more once a control has that reach.

I think of this as an editor's obligation to show the extent of a decision. A visitor needs to know what the guide is doing. The person designing the guide needs to know what else they just changed.

## What I would hold still in the next review

If I were reviewing an AI writing tool, I'd give two proposed revision interfaces the same paragraph and the same set of edits. I'd want to see where a writer notices a change in meaning and how they recover the original. Only after that would I let the model surprise us with a different rewrite. Otherwise an unusually good suggestion might win an argument about the quality of the controls.

That's the discipline I'd take from the studio. Decide which uncertainty you're studying before you add realism. Give the designer a repeatable input for judging the interface. Then deliberately put the uncertainty back in and look for what the controlled version concealed.

I directed the studio's design, drew the reference layouts in Figma and worked with Claude Code on the implementation. It gave me a way to examine these differences in running software. It couldn't tell me whether a visitor understood the guide's movements. For that I'd put someone in front of an unfamiliar product, let the guide go quiet and see whose turn they thought it was.

<!-- Source: context/chats-and-notes/claude-code/Intercact-AI/2026-11-27_Demo-visualization-design-tool.md: Phase 0 controls; L1 Blob Cursor; S4 Compare; Dec 1 state overrides and Voice tab; Dec 10 Sophia templates and template 3 live conversation check. -->

## Assumptions & Gap-Fills to Verify

- The repeated syllable, attention comparisons and writing-tool review are thought experiments. No preference study or comprehension result is implied.
- The dashboard misroute came from a prototype check with typed input. The scripted studio and the model-backed template were distinct environments.
