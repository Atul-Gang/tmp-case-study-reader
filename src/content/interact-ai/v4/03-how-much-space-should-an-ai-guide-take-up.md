# I could put Sophia away. I couldn’t get her back.

I closed the sidebar, tapped the dashboard and pressed the arrow to bring the sidebar back. Nothing.

This was version two of a mobile demo I was building in October. I’d already sent the implementation back once because the menu button was missing and the controls sat too high. Now I had an arrow that looked as if it would bring my AI presenter back, and a nice big dashboard all to myself.

Somewhere in the next seven versions I got quite attached to that empty screen.

## October · Five ways to turn a phone sideways

At Interact AI we made product demos that lived on other companies’ websites. A visitor could ask a question or let an AI guide take them through the software. My mobile Figma file had several answers to a fairly small part of that experience: what should happen when someone wants a better look and turns the phone sideways?

I asked Cursor to build a page where I could pick a version. I wanted to come in through the same widget, wait through the same loading screen and start in the same portrait view each time. Only when I hit Rotate would the paths diverge.

The first two versions opened with the guide in a sidebar. Close it and the dashboard took over. Tap the dashboard and a set of controls appeared. The next three skipped the sidebar on arrival. Each had its own arrangement of controls on tap.

The broken arrow was on the way back from one of those taps. The video crop had also stretched the menu icon. After the correction, the browser check reported a 16-pixel icon inside a 30-pixel button, the right gap below the controls and, finally, an open sidebar.

I asked for a link I could open on a phone. The next problem made my notes about padding look a little premature.

The prototype was turning the picture sideways inside the portrait screen. I wanted to use the whole landscape display. We changed the behaviour so that if the phone was still upright, the prototype prompted me to turn it. Then I tried typing a question. Up came the keyboard, and the entire demonstration zoomed out.

The first correction kept the scale but moved the whole demo up. I asked for another pass. This time only the input followed the keyboard. I wanted it to feel attached to the keys, with a translucent strip behind it. There was still a gap. After another adjustment, the field stopped coming up at all.

Rotate had stopped working too.

Cursor traced both failures to one leftover line throwing an error whenever the screen resized. Removing it cleared the error. What stayed with me was how far apart those two actions had been in my Figma file. One belonged to inspecting a product. The other belonged to asking about it. In the browser they depended on the same piece of code.

## October · I went back to the moment before the dashboard

For version six I changed the brief. If there was no screen to show, I wanted Sophia large. When there was a dashboard, I wanted her small. The interesting part was the instant one became the other. My five landscape layouts had all started with the dashboard already there.

In version seven I asked for a small card over a website that I could keep scrolling. I could put the conversation away in a pill or grow it to fill the screen. Cursor reused the conversation code from six, so I could still open the full-screen version separately. This made it possible to try a much less demanding entrance without rebuilding the rest of the demo.

Version eight had twelve frames in Figma. I used a scrollable capture of Snabbit’s site as the backdrop. It was a design study, with scripted replies, not a Snabbit deployment.

I could tap “Talk to Sophia,” wait for her greeting and pick “Take me to dashboard.” Her picture shrank to 64 pixels. I could expand the card, rotate and get back to the bare dashboard I’d liked in the early versions. A tap revealed the controls for five seconds. This time one of them explicitly said “Show agent.”

Going the other way, Minimize took me down one size at a time. Full screen became a card. The card became a pill. I asked for the pill to keep its width when muted because the shorter label was making it contract. Even at that size I wanted to know what Sophia was doing and be able to quiet her.

The browser checks had a peculiar limitation. The test tab froze animations in the background. I had a record of where everything landed, with very little to tell me how the journey felt. For one especially irritating bit of movement, there was a way to get more specific.

The captions wriggled sideways as Sophia spoke. Each new word arrived in a centred line, so the words I’d already read shifted to make room. In the revised build the whole scripted sentence was laid out invisibly first. Words faded in where they would finish. When the third line started, the two-line window rolled up once.

The browser check sampled a 25-word reply every 150 milliseconds. No words shifted sideways. That was a satisfying result with a rather large condition attached: the prototype knew the end of the sentence before it started speaking.

In version nine I moved the email request out of the opening modal and into the card itself. I wanted the visitor to encounter the guide before being asked to join. The browser pass checked the field, its error state and the connecting screen separately. It never submitted the address and made it all the way to the greeting. That last join was still open.

## November 3 · On a white page, I wanted a louder guide

The screenshot I was working from for ScoreApp had the opposite problem. Our launcher was disappearing into the white around it.

I rejected the first set of treatments and asked for two more distinct directions: fill the pill with the primary colour, or give it a moving shadow in yellow, red and sky blue. Then I asked for the second one to be much subtler. I could see shapes rotating behind the button. I wanted a trace of colour travelling along its edge. These were mockups.

We also had a much more expensive way of making a demo visible. In our customer work, the team used a floating invitation on Yellow.ai and an embedded guide on Lightbeam. As I explained in a product walkthrough, Lightbeam had less traffic and we were worried about people missing the demo. We wanted it there when the page loaded.

The part of that decision I appreciate most now is in the frontend team’s implementation notes. They’d allowed the guide 22% of the desktop window. Below 320 pixels, the second button got clipped. Above 400, the video began cropping the presenter’s forehead. They set those as the limits.

Then there was the rest of the website. Its fixed header didn’t move with the page padding. The navigation wrapped. Engineering had to change when the site switched layouts while the guide was open, then give the header and page their width back together on close.

I could put a brighter edge on a button inside our widget. Giving a guide a dedicated place on the page meant taking responsibility for someone else’s navigation.

## December 10 · I put the presentation inside the invitation

I started a separate desktop prototype of Sophia. I was the sole designer. I gave Claude Code my Figma frames with the behaviour written into their names and asked it to implement them. I left the presentation area empty on purpose. It might eventually hold a video, a product or a set of slides.

The visitor started with a small pill. Hovering brought up a preview of the experience. Clicking opened the full session, with Sophia in the centre, a greeting and an email field. Once there was something to present, Sophia moved into a small, movable window. Closing that window tucked her beside the logos while the presentation carried on.

At 4:10 that afternoon I supplied five HTML slides. I wanted them to resize with the available space, including when someone opened chat alongside them. In the same message I asked for the preview to open above the launcher. It was covering the very button I’d hovered over.

Within half an hour I was sending back screenshots of the slide controls colliding with captions. Claude Code changed the controls to move up by the measured height of the caption and drop back when it cleared.

Then I noticed the preview still had an empty, clipped rectangle in it. I asked for one of the slides there too. The new version showed “Meet Interact AI” in miniature. For the first time in that build, someone could see what I meant by a guided tour without starting one.

## December 11 · The trip back exposed more than the entrance

I asked for a browser walkthrough with made-up details, including the easy things to skip: hover, drag, resize, pop chat out, dock it, minimize and come back. I also had the team’s live player captured on Exotel and Sprinto. Those were different customers using the same platform. My prototype used stand-in services, so I was looking at behaviour and layout, not comparing the agents’ answers.

The live player had a permanent transcript on desktop. I’d made mine optional. When I looked at the floating version it was sitting over Chat and Minimize, scrolled to the beginning of the conversation. My design had given the slide back its width and the visitor two jobs: move the window and find the last message.

The next failure was entirely mine. I went back to the instructions I’d written the afternoon before. Turning captions on was supposed to hide the narration when Sophia wasn’t presenting. I’d also specified that captions should appear when she *was* presenting. In conversation, switching captions on left nothing to read.

Even the entrance needed a second pass. After minimizing, the pill said “Back to Sophia.” Hovering brought up my lovely first-time sales pitch.

On phones the deployed player was ahead. It had a dedicated layout; my desktop design just shrank. Even with that dedicated layout, the 375-pixel emulation showed how much depended on the material. I could read Sprinto’s designed slides. I could barely make out the type in Exotel’s software.

## December 14 · The change I kept

In a further desktop video variant I tried a circular presenter window. Fourteen minutes later I asked for the rectangle back.

I kept a quieter change from that round. When I put the presenter away, her small picture landed between the menu and the question field. The menu slid left to make room. The field stayed exactly where it was.

That’s the detail I’d carry into another build. Back in October I’d been trying to keep an entire dashboard still so I could ask a question about it. Here I could at least move the presenter without moving the place I’d started typing.

I’d take the next pass onto a physical phone. I’d let the landscape controls disappear, then ask someone to bring the guide back, type a question and leave the call. This time I wouldn’t point out the arrow.

<!-- Sources: context/chats-and-notes/cursor/mobile-experience/2026-10-07_Mobile-design-implementation.md (V2 arrow, keyboard regression, V6–9); context/chats-and-notes/cursor/scoreapp-demo-launcher/2026-11-03_Scoreapp-launcher-visibility.md; context/core/Product_walkthrough.md (Lightbeam); context/clickup-docs/other-docs/Frontend.md (Lightbeam §§1, 4–6); context/chats-and-notes/claude-code/Intercact-AI/2026-11-27_Demo-visualization-design-tool.md (Dec 10 and 14) and 2026-12-11_Case-study-skill-installation.md; context/code-and-prototypes/Intercact-AI/current-widget-baseline/README.md §§3–7 and redesign-case-study/design-comparison.md (component pass). -->

## Assumptions & Gap-Fills to Verify

I’ve grouped separate prototype threads by date. The Lightbeam implementation is context, not a November release claim. The design connections are retrospective. Neither redesign is presented as shipped. Browser checks don’t establish reliable touch, keyboard or live caption behaviour, and the later video variant doesn’t verify a fix for the earlier caption failure.
