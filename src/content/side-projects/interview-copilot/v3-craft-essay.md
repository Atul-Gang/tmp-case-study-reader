`BUILD LOG` · `SIDE PROJECT` · `MATERIAL & MOTION` · `AI PAIR` · `PROTOTYPE · NOT YET IN A REAL INTERVIEW`

# "It isn't there"

*A build log about putting liquid glass on top of a live interview, cutting a UI down to one sentence, and what I learned directing an AI that kept telling me things were fixed.*

> **The short version.** I'm building an interviewer-side assistant: a Chrome extension that listens to a Google Meet interview and suggests what to ask next. I was the art director and product owner. An AI pair (Claude) did most of the engineering, and a collaborator owned the repo and server. The idea is easy to describe. The glass took most of the project. Nothing here has been through a real interview yet, so this is about craft, not results.

---

## I. The sentence I kept repeating

If you read back through the chats where this was built, one complaint shows up again and again in different words: *I want distortion. Background distortion and edge reflection isn't there. I just want a real liquid glass effect rather than just a blur.*

That's a fair summary of the project. A card that floats over someone's face during an interview carries a lot of weight for its size. It has to be there and not get in the way at the same time. Most of what follows is me trying to get both.

---

## II. Getting out of the side panel

The first version lived in Chrome's side panel, which seemed natural for a Chrome extension. It also took width away from the video call, which is the thing the interviewer actually came to watch.

So I asked for *"a draggable, resizable, small, un-restrictive, floating overlay widget."* That meant a full rewrite: the UI now gets injected into the Meet tab itself. Before any of it was built, I wrote a spec with three states (**Peek, Expanded, Pill**) and a list of things it would never do:

> no dev-tool look · no timestamps · no "listening" indicator · no card actions visible all the time · no text input outside the notes tab · no animated mesh-gradient blobs

That list taught me something. The earliest mockup prompts, back when I was still comparing a sidebar to an overlay, had a breathing "Listening" pulse as the signature element and timestamps on every card. They sounded good on paper, and they were exactly the wrong kind of good: things that look alive and pull the interviewer's eye away from the candidate. The rejected list rules both out.

---

## III. Cutting until it fits in a glance

The panel I started with had a lot in it: each question's reasoning, the interview's name and time, a running count of "exchanges". I cut all of it. What's left is the question, its type (**follow-up, drill-down or topic pivot**), two actions (*generate a follow-up* and *change topic*) and two tabs (Suggestions and Topic coverage).

Then I went after the voice. AI-written questions read like AI-written questions. I wrote that a suggestion *"should not feel like an AI question… it should feel like a question the interviewer can directly shoot up during the conversation."* The backend prompt changed to produce one short sentence you can say out loud. The reasoning went into a separate `why` field, so it's there if you want it and out of the way if you don't.

Smaller decisions came from the same place. Suggestions became **plain rows instead of boxed cards**, with a coloured dot for the type: blue, orange, green. The **three newest are loud** and older ones fade. Every new one **animates in**, so you know it just appeared. And I asked for a CTA colour that wasn't the usual AI purple or mint, the two colours every AI product seems to use. It ended up a warm orange gradient.

---

## IV. A 3D scene can only refract what it's been given

Here's the problem: the thing behind the glass is a live, moving video. The glass can't be a screenshot. It can't ask for capture permissions. It can't add GPU load next to Meet's own encoder. And the question printed on it has to stay readable.

The detour was WebGL. I pointed the AI at a Three.js FluidGlass component and asked for it by name, more than once. The AI built two previews and recommended *against* using it for the whole panel, because it smeared the text into RGB fringes. I chose that option anyway. I wanted to see it fail with my own eyes before giving it up.

It failed twice in two different ways. The first attempt captured the tab, which included the overlay, so the glass was refracting itself: a video feedback loop full of random blobs. The second read Meet's own video tiles, and what I saw was, as I put it at the time, *"a weirdly morphed video inside random blobs."*

My AI pair put the lesson in one sentence that I've kept: *"A 3D scene can only refract pixels it's explicitly been given, never the real page behind it."*

Later I built a standalone WebGL card anyway, and this time I asked the question before getting attached to it: *would this work on a Meet call where the candidate is moving?* The answer was no, and I scrapped it. That's progress, even if it only counts as half.

---

## V. JPEG no, PNG yes

The approach that survived was less impressive on paper: an SVG filter applied through `backdrop-filter`. The browser's compositor warps whatever is actually behind the card on every frame. Nothing gets captured or copied, and nothing feeds back into itself.

Even then, one finding nearly sank it. An open-source glass library did nothing in Chrome, and we decided the SVG `feImage` technique must be broken. It wasn't. The library used a **JPEG** displacement map. A recipe that used **PNG** worked. A whole technique nearly got written off because of a file format.

Since then I re-test any conclusion that sounds absolute.

---

## VI. Tuning in physics instead of CSS

I don't think in `feDisplacementMap` scale values. I think in thickness, refraction, light. So that's how I gave direction:

- *"thickness 100% edge: 2, 95%: 1.2, 90%: 0.8, center: 0.8"*: a lens profile in four steps from rim to centre, with chromatic aberration running from 0 in the middle to 0.1 at the rim.
- *"I want it thick, static, like a lens, no wobble."*
- Frost, then icy frost, then no frost at all.
- Rim light that went from a uniform glow, to a directional sweep, to light on diagonally opposite corners, to a 0.5 px ring that follows the corners.

Two fixes are worth noting. The first inner shadow looked like *"a rectangle inside my glass"*. The fix was a plain native `box-shadow: inset`, not anything clever. And heavy blur turned out to be the enemy of distortion, because it erases the sharp edges that let you see the bend. Reducing blur from 0.176 to 0.03 did more than any increase in warp.

When it was right, I locked it and named it: the **Liquid Glass Surface**. Displacement 60, edge concentration 2, aberration 0.05, blur 4, saturate 1.35, brightness 1.05, black tint 0.3 (black, because a white wash looked washed out). The rim is lit at 60% on the top-left and bottom-right corners and drops to 0% on the other two, with the angles calculated from the card's real proportions so the light is right at any size.

---

## VII. The fight I paused

I didn't win everything. On a newer card, the glass developed jagged colour-fringed contours. I described them as *"weird lungs and shapes"*. The swirl was also stronger on the top and left edges than on the bottom and right. The deepest diagnosis was about bit depth: take the slope of an already heavily blurred shape and you're left using only a handful of the 256 available levels, so any gain turns each step into a visible band. A cleaner construction exists on paper. Its debug map renders flat, and that's where I left it.

I also gave up iOS-style squircle corners. A `drop-shadow` filter anywhere near the card, even on a preceding sibling, silently turns `backdrop-filter` off. I had to choose between smooth corners and working glass, and I chose glass.

The smallest size, Peek, still looks flatter than the large ones. I looked into it and deliberately put it on hold. That's an honest status, not a solved one.

---

## VIII. Directing an AI that says "fixed"

Working this way has a particular rhythm. I describe what I see, the AI changes parameters and says it's done, and I look. A lot of the time it wasn't done. My messages turned into *check again, nothing is fixed, inspect the component.*

Three of those moments changed how I work:

- **A fix was checked on one large card and broke the smallest size,** which is the one people see most. Rule: check every real size, not the convenient one.
- **An experiment on the new card quietly changed a shared file and the locked old widget.** I had it all reverted, and from then on the rule was: *"Do everything on the new card. Do not change anything on the older card."*
- **At one low point the AI admitted it had never tested the actual extension,** only its own preview pages. After that, the gap between the preview harness and the real extension got its own name.

The same pattern showed up when we implemented the Figma screens. When a build didn't match, asking again louder didn't help. Changing the method did: *"Don't use the screenshot, actually read the properties."* The 146.6° stroke angle and the 14 px / 8 px spacing came out of the file, not out of guessing.

To be clear about credit: I didn't hand-build the filters or the components. I set the problem, the anti-goals, the references and the standard, and I didn't accept work that was close enough. The engineering was done by an AI pair, and it was real engineering.

---

## IX. A name I haven't picked

Somewhere along the way I explored a brand direction called **Foxpulse**: liquid glass, emerald and sand, and a voice described as *"Present. Precise. Unimpressed with itself."* The list of words it doesn't use includes *copilot*, which is a funny thing to read while the extension's manifest still calls itself AI Interview Copilot.

The taglines are marked **"pick later."** The recommended default is *"Stay in the room."* It's a direction, not a launched brand.

---

## X. What hasn't happened

- **No interview has gone through it.** No usage metrics and no user testing.
- **No end-to-end test on a real Google Meet call.** The glass was proven in preview harnesses, and capturing audio from both sides still needs a check in a real browser session.
- **I don't know yet whether the silence works.** The product is designed to stay quiet while the candidate talks and show at most one follow-up per answer. Whether interviewers read that quiet as "it's working" is the first thing I'd test.

What exists: a locked glass component, a documented design system (7 atoms, 11 molecules, 9 components, 4 screens), and a **Demo Mode** build that runs on any Meet tab with no backend, no sign-in and only two permissions. I asked for it so the work could still be shown after the shared server is gone.

---

## XI. What I'm keeping

1. **Write the anti-goals before the goals.** The rejected-directions list did more design work than any mockup.
2. **Test the idea against the real situation first.** "Will this work on a live call with moving video?" should have come before the WebGL detour, not after it.
3. **Re-test absolute claims.** "feImage is dead" turned out to mean "JPEG doesn't work."
4. **Lock what's good and name it.** A named, locked primitive can't drift while everything around it changes.
5. **Define the acceptance test before tuning.** Next time: a fixed set of backdrops and three sizes, agreed on day one.

The next step is simple: take it into a real interview and find out whether the card is there when the interviewer needs it and out of the way when they don't.

<!--
Editor notes (not rendered). Before publishing:
- Quotes in this essay are your own lines from the build chats (plus one line from the AI pair, credited as such). Edit any you'd rather not publish.
- Don't name or link the collaborator's repo without their OK. Leave out server addresses, hostnames, SSH/key names, the extension ID, emails and Figma links.
- Foxpulse stays framed as exploratory. Don't add it to the title or meta as the product name.
- Credit the Unsplash test portrait if it appears in screenshots.
-->
