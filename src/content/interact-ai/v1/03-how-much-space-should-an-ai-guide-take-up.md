# How much space should an AI guide take up?

*Before the demo, the guide had to be hard to miss. Once the product appeared, she had to get out of the way.*

**Interact AI · Customer deployments and a desktop redesign prototype**  
I worked with the team on how demos appeared on customer sites. I was the sole designer on the Sophia redesign, from the Figma explorations through interaction reviews in the browser. I used Claude Code to build the prototype.

On Exotel’s homepage there were two places to start a conversation. A purple robot in the corner opened the company’s chatbot. A greeting near the bottom of the page introduced Juhi, our AI product guide.

Only one of them could take you inside the product.

<!-- Visual 1: Exotel desktop, whole homepage with both invitations visible. Let readers look before adding labels. This is a product observation, not a user confusion study. -->

When I looked at the launcher on its own, I was deciding whether the invitation was clear. When I looked at the entire website, I had a different question. What else was the visitor being asked to do at the same time?

## On one site, we made the guide bigger

On Yellow.ai, our invitation floated over the page. Lightbeam had less traffic, and we were concerned that visitors weren’t discovering the demo. We gave the guide a place on the page as soon as it loaded.

That meant asking a customer to give us part of their website.

The frontend team’s implementation for Lightbeam reserved a strip along the right edge on desktop. They found two very human limits to its width. Below 320 pixels the second button, “Talk to an expert,” got clipped. Above 400 pixels the video started cutting off the presenter’s forehead.

The rest of the website had to respond to the width it actually had left. Close the guide and the page took that space back.

<!-- Visual 2: Lightbeam website open and closed. Annotate the 320–400px design limits on a separate crop. Credit the frontend team. Use design frames if there's no approved build capture. -->

Being visible was worth spending space on here. I was much less convinced by the same trade once a visitor had chosen to see the product.

## Inside the demo, the software needed that space

In the deployed desktop player we reviewed on Exotel and Sprinto, a 256-pixel column held the presenter, the transcript and the controls. You could switch the video to an orb, but you couldn’t put the column away.

On a title slide, that was fine. On a dashboard, it meant fitting a product with its own navigation, tables and controls into what was left. In one Sprinto capture, our “Talk to human” button covered the product’s own booking button.

I explored a different layout in the Sophia prototype. The guide could occupy the middle of the screen while you talked. As soon as there was something to present, the product filled the stage and Sophia moved into a small window.

<!-- Visual 3: Mark the change from live deployment to design prototype. Show the transition from greeting to presentation, then drag Sophia away from a detail on the slide. -->

I made that window movable and resizable. If it was still in the way, you could tuck Sophia into a small pill. The status moved with her, so shrinking the presenter didn’t mean losing track of the call.

Chat worked a little differently. If you wanted to read along, docking it made the product narrower without covering it. You could also pop it out and move it. That gave back the width, but introduced the very overlap I’d been trying to avoid. In one walkthrough, the floating chat opened right on top of the buttons for chat and minimize.

## I turned captions on and all the words disappeared

I wanted to avoid putting the same sentence on screen three times. Sophia had narration while you talked, captions during a presentation and a full transcript in chat.

Opening chat turned off captions. Turning captions on hid the narration. Each rule made sense in the view I’d designed it for.

In the conversation view, the second rule ran even though there was no presentation to put captions over. The result was a working captions button that removed the only readable text.

<!-- Visual 4: Show talk mode before and after enabling captions. Use the component pass, rough edge 4. Label the proposed correction separately from the observed behavior. -->

I’d change the order of that decision. First establish where the words will appear. Only then hide the duplicate. That’s the rule I’d verify across conversation, presentation and chat before calling the interaction finished.

## The smallest window still had to mean “I’m here”

On the deployed desktop player, I could click the red phone, choose **Leave call** and still hear the guide talking. The call had moved into a small panel on the website. On mobile, the same choice ended it.

I separated those actions in the prototype. Minimize kept the conversation. End stopped it. That distinction also mattered when someone wanted help from a person.

The prototype’s contact form remembered the name, email and use case the visitor had already supplied. After the confirmation, the visitor could continue exploring. But I’d moved “Talk to human” into a hover menu. The handoff asked less of someone who found it. I still needed to find out who would miss it.

<!-- Visual 5: Deployed Leave call beside the prototype’s separate Minimize and End actions. In a second frame show the prefilled form and return to the presentation. Use fictional contact details. -->

## The phone exposed the limit of my desktop design

The existing player had a dedicated phone layout. My desktop prototype simply scaled down. It lost that comparison.

In separate mobile explorations, I tried putting the guide in a compact card over the site, expanding the product when needed and revealing controls on tap in landscape. The harder question was how long those controls could disappear before someone stopped knowing they were there.

<!-- Visual 6: Mobile V8, card to landscape to controls on tap. Label prototype, not a continuation of the customer deployment. -->

I’d evaluate the whole journey together. Can someone find the demo on a busy homepage, read what the guide is pointing at and get back to the website without accidentally staying on a call? I wouldn’t trade the last two for a better click rate on the first.

**Next:** [One conversation, multiple interfaces](04-one-conversation-multiple-interfaces.md)
