# I’d give the guide a third of a laptop screen. Briefly.

**My bet at Interact AI:** give the demo room to sell itself on the website, then give that space to the product being sold.  
**In market:** our team deployed both floating invitations and an embedded desktop guide. I worked on the visitor experience with the team.  
**My redesign:** I was the sole designer of the Sophia desktop prototype in Figma. Claude Code implemented it. I also explored nine mobile variants separately with Cursor.  
**Outcome:** the prototypes made a permanent presenter optional and exposed problems with getting back to the conversation. I’m reporting prototype behavior, not a rollout or a measured lift in demo starts.

## The bottleneck was getting two products to share a screen

Our customers wanted visitors to see their software. Interact supplied an AI guide that could take questions and walk through it. We could get our own interface exactly right and still make the customer’s harder to use.

Take two screenshots from the deployed Sprinto demo. In one, our “Talk to human” button covered the product’s booking button. In the other, our branding covered Cancel on a drawer. Neither collision would have shown up in a review of the guide alone.

I’d judge the design by what someone can still do underneath it. That changes which layout I’d back at three points in the experience.

## 1. On a low-traffic page, reserve space for discovery

**What we shipped.** Yellow.ai used a floating invitation. On Lightbeam, traffic was already low and we were concerned visitors were missing the demo. We wanted the guide visible on page load. We gave it a right-hand column on selected desktop pages.

A bigger floating card would have been cheaper to integrate. It could also have landed over the page’s own invitation to talk to sales. A column meant the customer had to give up real width. In a 960-pixel laptop window, the guide would take 320.

The frontend team worked out the limits. At a straight 22% of the window, smaller laptops lost part of “Talk to an expert.” On wide monitors, scaling video to fill the column cut into the presenter’s forehead. Engineering bounded the width at 320–400 pixels and used the same value to size the guide and reserve space on the site.

The harder fix was the navigation wrapping onto a second line. The browser still thought it had a full desktop. Engineering adjusted the site’s responsive breakpoints while the guide was open and restored them on close. They verified the switching mechanism on a standalone browser page. That integration cost is why I wouldn’t make the column the default for every customer.

## 2. Inside the demo, make the transcript earn its width

**What I prototyped.** In the live desktop player on Exotel and Sprinto, the presenter and transcript occupied a fixed 256-pixel column. Switching the video to an orb saved no space. Keeping the column had one strong advantage: you could always read back a sentence without touching a control.

I gave that up. In Sophia, the guide started in the centre. Hovering over the launcher had already shown a miniature slide, so the visitor could see what the guide offered. When the presentation began, the slide expanded and Sophia moved into a window the visitor could drag, resize or collapse to a status pill.

Opening chat docked it on the right. It took 412 pixels, more than the old column, but only when someone asked to read. The slide resized around it. A floating option restored the width at a price: in the browser walkthrough it opened over Chat and Minimize. Moving a window is useful. Having to move it to reach the control you just used is a defect.

## 3. Make returning to the website a reversible choice

**What I changed in the prototypes.** In the deployed desktop flow, choosing “Leave call” put the conversation in a corner and the guide kept talking. In the mobile walkthrough, the same choice ended the session. Keeping every call alive would preserve context. It would also make a red phone a poor way to stop a conversation.

I separated Minimize from End on desktop. Minimize returned the visitor to the site with a “Back to Sophia” pill. End stopped the session. The browser pass caught a contradiction: hovering over the return pill still showed the pitch for a first visit.

In a separate mobile prototype, I tried stepping down from full screen to a card, then to a pill with status and mute. That cost an extra tap to get all the way back. It also left a way to silence the guide without reopening the demo.

## What we could verify in a browser

The host integration used the guide’s open state to tell the website when to reserve space. The frontend team could test that change by opening and closing the rail. Inside the player, I needed a different check: drag the presenter, open chat and try to reach the same part of the product again.

The December review used different desktop widths and stand-in services for Sophia. In 375-pixel device emulation, Sprinto’s slides were readable while text in Exotel’s desktop console was tiny. Different content, different customers. My desktop prototype simply scaled down on phones.

## What I’d require before rollout

I’d put real product screens in the prototype earlier. A slide with a headline and a software console with its own menus and drawers put very different demands on the same space.

I’d compare the two invitations on one site, holding the demo and entry form constant. I’d count eligible visitors who reach a product screen and check the site’s own booking action alongside it. Then I’d watch people find a specific detail, recover chat and end the session on a laptop and a physical phone. If more people opened the guide but fewer could get to booking, I’d keep the lighter entry.

<!-- Sources: context/core/Product_walkthrough.md (Yellow.ai and Lightbeam entry); context/clickup-docs/other-docs/Frontend.md (Lightbeam §§1, 4–6); context/code-and-prototypes/Intercact-AI/current-widget-baseline/README.md §§2–8 and redesign-case-study/design-comparison.md §§1–5, rough edges 2, 5; context/customer-stories/sophia-source-design-doc.md §4A; context/chats-and-notes/cursor/mobile-experience/2026-10-07_Mobile-design-implementation.md (V8). -->

## Assumptions & Gap-Fills to Verify

The laptop fraction is a layout calculation. The case for spending that width is my judgment, not a conversion result. Confirm the Lightbeam build date and page scope before pairing it with captures. The proposed rollout checks haven’t run.
