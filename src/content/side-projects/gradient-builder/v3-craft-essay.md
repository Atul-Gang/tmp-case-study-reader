`BUILD LOG` · `SIDE PROJECT` · `WEBGL` · `v0.1`

# An atelier with nineteen gradients on the wall

*A short essay about a small tool: Gradient Studio. It covers what the code does, what the README promises, and why the gap between the two is the most useful thing in the repo.*

---

## I. The pitch and the folder

The README opens with a big line: *"The atelier for cinematic gradients."* It promises GPU-accelerated motion gradients, mesh backgrounds and textures that you generate, preview and export.

The folder is more modest. It has three screens: a landing page, a **Studio** with a live preview, controls and an export panel, and a **Templates** gallery. It has one renderer, two kinds of thumbnail, a file of presets and a file that writes code. The version number is 0.1.0.

I like both versions. The pitch says what it should feel like. The folder says what it is. A portfolio page has to say which one it's describing, and this one describes the folder.

---

## II. Not writing the shader

The most important decision in the project is something it doesn't do: it doesn't write its own shaders. Rendering comes from **`@paper-design/shaders-react`**, which the README describes as a zero-dependency WebGL library. Everything else is the part a designer actually touches:

- **A place to start.** `lib/presets.ts` holds 19 presets, and the Templates page shows them as a gallery. You don't start with a blank canvas and a wall of sliders. You start with something that already looks good and adjust it.
- **One renderer.** `shader-render.tsx` draws the shader the same way everywhere, so a gallery tile and the editor show the same thing.
- **A way to leave with it.** `lib/export.ts` writes the result as React, CSS or JSON. A gradient you can't take out of the tool is just a screensaver.

It's a deliberate split. The library handles the graphics, and the product handles the choosing, tuning and handing off.

---

## III. The thumbnail problem

The most interesting detail is the least visible one. A gallery of live shaders sounds wonderful until you remember that every tile is a running GPU program, and browsers limit how many WebGL contexts can be active at once.

The answer comes in two parts:
- **`live-thumb`** only runs its shader once an `IntersectionObserver` says the tile is on screen.
- **`static-thumb`** skips the shader entirely for tiny thumbnails and uses a CSS stand-in.

That's a decision about restraint. The gallery shows motion where you're looking and saves the cost everywhere else.

---

## IV. The words that need taking back

Two phrases in the README need correcting before any of it goes on a portfolio:

1. **"19 benchmarked presets."** There are 19 presets. Nothing in the repo says what they were benchmarked against, how, or with what result. Until there's a method, the honest count is **19 presets**.
2. **The brand comparison.** The README says its output matches the standard of well-known product companies. That's aspiration written as marketing copy. There's no affiliation, so the names don't appear on this page.

There's also a smaller mismatch. The README says Next.js 15, but `package.json` says `^16.2.3`. The git history explains it: the first commit, "Gradient Studio v0.1", is dated 13 April 2026, and the next day brought "Upgrade Next.js to 16.2.3 (CVE fix)." The code moved on and the docs didn't.

None of this is embarrassing. It's what a v0.1 looks like. It only becomes a problem if the case study repeats the README's claims.

---

## V. Small fingerprints

A few small details:

- The dev server runs on **port 3939** with Turbopack, not Next.js's default 3000.
- The controls are built on **Radix** primitives (slider, select, tabs, popover, dialog, tooltip, toast), not hand-rolled ones, which makes sense for a tool that's mostly controls.
- The README's "Ship it" section covers Vercel, Netlify and self-hosting. A Vercel project named `gradient-builder` is linked, but the repo shows no evidence of a live deployment. So it's ready to ship, but it hasn't shipped.

---

## VI. What hasn't happened

No users, no usage, no launch, no measured performance. I haven't tested whether the exported code reproduces the preview outside the app.

## VII. What I'm keeping

1. **Wrap the hard engine and design the workflow around it.** Picking, tuning and exporting are where a tool like this succeeds or fails.
2. **Ration the expensive thing.** Live shaders run only where someone can see them.
3. **Keep the README honest.** Every adjective in the pitch should be something the repo can back up. Next for this one: define "benchmarked", measure all 19 presets, and ship v0.2 where people can actually use it.

<!--
Editor notes (not rendered). Before publishing:
- Confirm your role and build method (solo, AI-assisted, etc.). The sources don't say.
- Personal vs company work isn't stated (the folder sits inside Intercact AI). Confirm before calling it a side project publicly.
-->
