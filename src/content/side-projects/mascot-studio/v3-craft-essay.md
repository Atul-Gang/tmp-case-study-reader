`BUILD LOG` · `SIDE PROJECT` · `3D CHARACTER` · `AGENT-BUILT`

# Finding the eyes

*A short essay about Mascot Studio: a tool for dressing up a small 3D character, and the unglamorous problem of putting a mouth on a face the app didn't draw.*

---

## I. Who made what

This comes first, because it matters most. The character isn't mine. It's a `<mochi-bot>` from the open-source **`mochiz-world`** library (MIT, © 2026 SYGEN SAS), drawn with Three.js. The code isn't hand-written either. The current Mascot Studio is a **rebuild created with a Cursor cloud agent**, which wrote it.

So this essay isn't about building something from scratch. It's about what a design tool *adds* to a character someone else made, and the decisions that shaped those additions.

---

## II. A character with no mouth

The library gives you a body, 22 shapes and four built-in render styles. It doesn't give you a mouth.

For a mascot, that's a real gap. A mouth is how a character shows how it's feeling. So the studio draws one, but it can't ask the library where the mouth should go. It has to look.

**Every frame, the app finds the two eyes in the rendered image and places the mouth just below them.** When the mascot bobs, tilts or turns, the mouth goes with it. When something covers the eyes, the mouth fades out until the eyes are visible again, instead of guessing where to put itself.

The fallback is to fade, and that's the right call. A mouth floating in the wrong place would look like a bug. A mouth that politely disappears looks like a decision.

---

## III. Eight moods, one mouth each

With "Mouth when not talking" on, each mood gets its own expression:

- **Idle** smiles
- **Done** grins
- **Blocked** frowns
- **Asleep** makes a small *o*
- **Thinking, Working, Waiting** hold a flat line

Talking plays the idle body with a single mouth and no tongue. Each of the ten render styles draws that mouth in its own way.

You might notice the mood names sound less like a cartoon and more like a status board: Thinking, Working, Waiting, Blocked, Done. I'll leave that as an observation.

---

## IV. Ten materials and two the library didn't have

The ten styles are Soft 3D, Ceramic, Matte clay, Satin metal, Velvet, Toon, Pixel (Chunky or Fine), Plush fur, **Icy frost** and **Ice glass**. The last two aren't among the library's built-in styles. Like the mouth, they're drawn over the render.

Ice glass comes with its own small rule. **It switches off the ground shadow, even when the shadow toggle is on**, because a shadow would pick up the same inner glow as the body and the illusion would fall apart. The toggle's hint text says so. And there's a **Night** stage colour, which is where Ice glass reads most clearly.

Rules like that are what make a tool feel considered. A shadow toggle that silently does nothing would feel broken. One that explains itself feels designed.

---

## V. Small kindnesses

A few defaults that protect people from combinations that would look wrong:

- **Very light bodies, like cream, get black eyes**, so the face doesn't vanish.
- **Stage light and gloss reshape the highlight on every style except Pixel**, which stays flat, the way pixel art should.
- **Brows and rosy cheeks follow the eyes.**
- **Anything the mascot is wearing can be recoloured from the body**, and two-tone pieces like the top hat and backpack get both a colour and an accent.

And the PNG export includes everything the app added: frost, ice glass and the mouth. An export that dropped the extras would show the library's character, not the studio's.

---

## VI. The latest commit is about the room

The most recent commit isn't about the mascot. It's about the studio around it: *"lit full-bleed stage, frosted floating inspector, material orbs, sliding segments, precision sliders."* After all the character work, the last change went into the space you work in.

---

## VII. What hasn't happened

No users, no usage numbers, no launch, no testing with people. Designs only live in one browser's `localStorage`. And how well the eye tracking holds up across every shape, style and accessory isn't documented.

## VIII. What I'm keeping

1. **When you can't control the render, anchor to what you can see.** The eyes became the landmark for the mouth.
2. **Fail by fading, not by floating.** A missing mouth reads better than a misplaced one.
3. **Every override needs an explanation.** The Ice glass shadow rule works because the toggle explains it.
4. **Credit the foundation.** The character and the code came from elsewhere. The choices about what to add, and when to hold back, are what this page shows.

<!--
Editor notes (not rendered). Before publishing:
- State your own role in one line (brief, art direction, review of the agent's output). The sources only document the Cursor cloud-agent rebuild.
- Don't link the private repo. Don't connect this to any Interact AI mascot. No link is documented.
-->
