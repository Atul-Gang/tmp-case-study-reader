# In defence of saying the same thing twice

I’d rather have an AI repeat itself on screen than have it follow my instructions perfectly.

I know because I wrote the instructions. When a visitor opens chat, turn off captions. When they turn on captions outside a presentation, hide the narration under the guide. During a presentation, put captions over the slide.

In the desktop prototype of Sophia, Interact AI’s product guide, those instructions worked. Turn on captions while Sophia was talking to you, with no slide open, and the last readable word on the screen disappeared.

I’d been quite precise about where a sentence shouldn’t be.

## The trouble with “at most once”

Sophia could explain a product, show it and take questions along the way. There were good reasons to give her words three different homes. A short line beneath the presenter works when you’re talking face to face. A caption lets you keep your eyes on a demonstration. A transcript lets you go back to the part you missed.

Lay all three over the same product and you have a fairly persuasive argument for cutting two of them. That was the design instinct behind my instructions. I wanted one place to look.

Here’s the distinction I missed: *at most one* place to read includes zero. And if I’m following a sentence as the screen changes, even *exactly one* can be a problem. Halfway through a thought, you’ve moved the next word to a different part of the screen. Now I have to find it.

I’d allow a little repetition today. I’d keep the old line until the new one is visible and carries enough of the sentence to pick up where I left off. I’d make the same allowance when a caption gives way to chat. In the browser pass, the floating transcript opened at the oldest message. Technically, every word was there.

That failure changed how I think about the space an AI takes up. I used to account for it by measuring the box around the agent. I now ask what work someone has to do when that box moves.

## A very expensive way to save 256 pixels

In our deployed desktop player, the presenter lived in a column with the transcript, microphone and input. At 256 pixels wide it was easy to argue against. On a product tour you could be watching a dashboard with its own navigation and an open drawer. We were taking width away from that dashboard to display paragraphs about it.

But that column did a remarkable amount of quiet work. You knew where to ask a question. The previous answer was nearby. Whatever the product did on the right, your conversation stayed on the left. Even switching off the video left those coordinates intact.

I was the sole designer on the Sophia desktop redesign. I laid out the states in Figma and directed Claude Code through the implementation and browser checks. The redesign stayed a prototype. It took a surprising number of interactions to replace the stability we’d got for free with a column.

In my design, a visitor could start with the guide in the middle of the screen. When a slide appeared, Sophia moved to a small window at the lower right. I kept the same visual element through that move. A label travelled with it, so you could read “Thinking” without needing to learn how fast an orb ought to move when it thinks.

The window had a resize handle that worked with arrow keys. You could drag it off a detail or tuck it beside the logos. You could still mute Sophia there. Asking a question stayed in the bar at the bottom, independent of where you’d left her.

I like that last detail more than the travelling avatar. I can afford to lose sight of the presenter while I study a screen. I don’t want to go looking for her to ask about it.

## Sometimes the bigger panel is more considerate

I made the chat panel 412 pixels wide. After all that effort to recover 256.

Opening chat meant someone had chosen to read. I was willing to spend more on the line of text at that point. I docked chat against the right edge and made the presentation narrower to accommodate it. Popping it out restored the slide’s width but left the reader to manage the overlap. On its first appearance the floating panel covered the controls for chat and minimizing the session.

We’d seen a more consequential version of that geometry on a customer deployment. On Sprinto, our “Powered by” badge covered Cancel in a product drawer. The badge was small. The cost of putting it there was the whole button.

That’s why I’m wary of design reviews where the smallest AI treatment wins by default. Our team used a floating invitation on Yellow.ai. On Lightbeam, where traffic was low and discovery was a concern, we put the guide on the page from the start, in a desktop column of its own.

The frontend engineers found the navigation wrapping even after they’d made room for the column. The site was choosing its layout based on the width of the browser, which hadn’t changed. They adjusted the breakpoints while the guide was open. When it closed, the header and the body could use the whole window again.

There’s a useful test for a supposedly unobtrusive widget: can the thing underneath it tell that it’s there? The much larger Lightbeam guide had an answer. Our little badge didn’t.

## The smallest version has the most explaining to do

Consider the word *close*. Close the presenter window in my prototype and a slide stays up. Minimize the session and you’re looking at the customer’s website. End it and you’re also looking at the customer’s website.

Those last two screens can look almost identical while differing on a rather intimate question: am I still on a call?

In the deployed desktop player, “Leave call” could send you back to the page with the guide still speaking in a corner. On mobile it ended the session. I split the two actions in Sophia. The return button said “Back to Sophia,” but its hover preview cheerfully introduced her all over again. I’d designed a preview of what was possible for a new visitor and reused it for someone with a past.

For a first visit, I still like that preview. On hover or keyboard focus, a little presentation opens above the invitation. It contains an actual slide. An invitation to *talk* can look like support; a slide gives the visitor another clue. On return I’d trade that slide for the last thing we were looking at together.

There’s another answer in my separate mobile explorations. In one version, the minimized pill carried Sophia’s name, status and a mute control. I asked for it to stay as wide as the listening state, even when the shorter muted label would have let it shrink. Spending a few apparently empty pixels kept the button from shifting as the state changed.

In landscape I went much further the other way. The dashboard could take the entire screen. A tap brought the controls back for five seconds. I still don’t know whether someone who hadn’t drawn those controls would know to tap. A browser check can show me where the buttons land. It can’t tell me whether a person expects them to be there.

## What I’d put in the next design review

I’d start in the middle of a sentence, with the volume off.

Open a slide. Turn captions on. Open chat. Find the sentence. Go back to the site and decide whether the guide can still speak. Do it again on a phone, this time with the keyboard up. For each move, I want to know what I’ve asked the visitor to find again, and what clue I’ve left them.

That’s a better brief for me than “make the AI less prominent.” It makes room for a wide panel, a second copy of a sentence, even a button that’s bigger than its label needs. If I take something familiar away, I owe the person using it a way to pick up the thought.

<!-- Sources: context/chats-and-notes/claude-code/Intercact-AI/2026-11-27_Demo-visualization-design-tool.md (Dec 10, 14:42); context/customer-stories/sophia-source-design-doc.md §4A, C–G; context/code-and-prototypes/Intercact-AI/redesign-case-study/design-comparison.md §§2–7, rough edges 2–5; context/code-and-prototypes/Intercact-AI/current-widget-baseline/README.md §§7–8; context/core/Product_walkthrough.md (Lightbeam); context/clickup-docs/other-docs/Frontend.md (Lightbeam §5); context/chats-and-notes/cursor/mobile-experience/2026-10-07_Mobile-design-implementation.md (V8 landscape and pill widths). -->

## Assumptions & Gap-Fills to Verify

The argument for temporary duplication and the returning visitor’s preview are my proposed changes. The caption failure comes from one desktop prototype pass. The customer examples are team deployments, not a trial of these ideas. The mobile controls still need a physical-device study.
