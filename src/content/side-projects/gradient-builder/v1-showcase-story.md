`SIDE PROJECT` · `DESIGN TOOL` · `WEBGL` · `v0.1 · NOT LAUNCHED`

# Moving gradients you can take with you

**Gradient Studio** (the repo folder is called Gradient Builder). It's a small web tool for creating GPU-rendered motion gradients, mesh backgrounds and textures. You preview them live, tweak them, and leave with the code.

| | |
|---|---|
| **What** | A browser studio for creating, previewing and exporting shader-based backgrounds |
| **Surfaces** | A landing page · the Studio editor (live preview, controls, export) · a Templates gallery |
| **Built on** | `@paper-design/shaders-react` (WebGL) · Next.js (`^16.2.3` in `package.json`) · React 19 · Tailwind v4 · Framer Motion · Radix UI primitives |
| **Exports** | React, CSS or JSON |
| **Status** | v0.1. Not launched: there's no evidence of users, usage or a public deployment. |
| **Year** | 2026 |

> **TL;DR.** Shader backgrounds look great and are hard to get right by hand. Gradient Studio wraps an existing WebGL shader library in three screens: a gallery of 19 presets to start from, an editor to tune one live, and an export that hands back React, CSS or JSON. It's a v0.1 with no users yet, so what's worth showing is how it's put together, not results.

`[EVIDENCE: hero loop of one gradient being tuned in the Studio. Caption: the preview is rendering live, not playing a video.]`

---

## 01 · Start from a preset, not a blank canvas
### The Templates gallery is how you get in

The gallery (`app/templates/`) lists **19 presets** defined in `lib/presets.ts`. You pick one and keep tuning it, instead of facing a blank canvas full of sliders.

`[EVIDENCE: the Templates grid, with every tile in motion.]`

## 02 · A gallery of live shaders, rendered only when you can see them
### Thumbnails animate only when they're on screen

A page full of WebGL tiles is expensive. So the project has two thumbnail components:
- **`live-thumb`**: a real shader tile that only runs once an `IntersectionObserver` reports it's on screen.
- **`static-thumb`**: a CSS fallback for thumbnails too small to need a live shader.

`[EVIDENCE: a scroll recording of the gallery. Caption: tiles start animating as they come into view.]`

## 03 · One renderer everywhere
### The same shader in the gallery, the editor and the export

`components/shader-render.tsx` is the single renderer, so a preset looks the same on its gallery tile as it does in the editor.

## 04 · Leave with code
### Export is the point

`lib/export.ts` generates **React, CSS or JSON**, so the gradient can go wherever the work is going next.

`[EVIDENCE: the export panel showing the same gradient in all three formats.]`

---

## What this isn't (yet)
- **Not launched.** It's linked to a Vercel project, but there's no evidence of a live deployment, users or usage.
- **"19 benchmarked presets"** is what the README says. "Benchmarked" isn't defined anywhere, so this page only claims *19 presets*.
- **Two commits on record.** The first commit is "Gradient Studio v0.1" on 13 April 2026. The next day, Next.js was upgraded to 16.2.3 for a CVE fix. (The README still says Next.js 15; `package.json` is the accurate source.)

## Next
1. Ship it publicly, then watch which presets people start from.
2. Find out which export format people copy most.
3. Define what "benchmarked" should mean, for example frame cost per preset on a mid-range laptop, and measure it before using the word again.

<!--
Editor notes (not rendered). Before publishing:
- Confirm your role and how it was built (solo, AI-assisted, etc.). The source files don't say.
- The files don't say whether this was personal or company work (it sits in the Intercact AI folder). Confirm before calling it a side project publicly.
- The README compares its output to well-known brands. Those names were left out on purpose: that's marketing copy, not an affiliation.
- Don't include .vercel project IDs or claim a live URL unless one exists.
-->
