`SIDE PROJECT` · `PRODUCT TEARDOWN` · `DESIGN TOOLING` · `WEBGL` · `v0.1 · NOT LAUNCHED`

# The hard part of a gradient tool isn't the gradient

**Gradient Studio: a builder's teardown.** It's a small codebase, so this teardown is short. Each claim below comes from the README or `package.json`.

| Field | |
|---|---|
| **Product** | A web studio to generate, preview and export GPU-accelerated motion gradients, mesh backgrounds and textures |
| **Version** | `gradient-studio` 0.1.0, private |
| **Stack** | `@paper-design/shaders-react` (WebGL, zero-dependency) · Next.js `^16.2.3` · React 19 · Tailwind v4 · Framer Motion · Radix UI (dialog, popover, select, slider, slot, tabs, toast, tooltip) · Lucide icons · TypeScript |
| **History** | First commit "Gradient Studio v0.1" on 13 Apr 2026. Next.js upgraded to 16.2.3 for a CVE fix on 14 Apr 2026. No git remote. |
| **Validation** | None. No users, usage, launch or deployment evidence. |

> **TL;DR.** The bet is that people want shader-quality backgrounds without writing shaders. The main build decision was **not to write the shaders**: rendering is handed to an existing WebGL library, and the effort goes into everything around it: a preset gallery to start from, a live editor, a gallery that only runs shaders you can see, and export to three code formats. It's v0.1 and nothing has been measured yet.

---

## 1 · The bet
Animated mesh gradients and shader textures are hard to make by hand and hard to hand off. The hypothesis is that a tool which lets you **pick, tune and copy** would make them practical. That hasn't been tested with anyone.

## 2 · Decisions

**D1 · Use an existing shader engine instead of writing one.**
Rendering comes from `@paper-design/shaders-react`, which the README describes as WebGL and zero-dependency.
*Gain:* the product effort goes into the workflow, not the graphics maths.
*Cost:* the look of the output depends on that library, which is pinned at a 0.0.x version (`^0.0.61`), so updates can break things.

**D2 · Three screens, three jobs.**
`app/page.tsx` is the landing page, `app/templates/` is where you pick a starting point, and `app/studio/` is where you tune and export.
*Why:* starting from a preset makes the first step easy. You adjust something that already looks good rather than building from zero.

**D3 · One renderer for every surface.**
`components/shader-render.tsx` is the single rendering path.
*Gain:* what you see in the gallery is what the editor shows and what the export reproduces.

**D4 · Render thumbnails only when they need it.**
`live-thumb` gates each shader tile behind an `IntersectionObserver`, and `static-thumb` replaces tiny thumbnails with a CSS fallback.
*Why:* every live tile is a running WebGL shader, and browsers limit how many WebGL contexts can be active at once. A gallery that renders everything at full cost wouldn't scale.
*Cost:* tiles scrolling into view have to start up, and the smallest thumbnails show an approximation instead of the real shader.

**D5 · Export as code, in three formats.**
`lib/export.ts` generates React, CSS and JSON.
*Why:* the result isn't a picture. It's something a developer can drop into a codebase or save as configuration.

**D6 · Use accessible primitives for the controls.**
The slider, select, tabs, popover, dialog, tooltip and toast components come from Radix, not hand-rolled widgets.
*Gain:* keyboard and focus handling come from the library instead of being rebuilt by hand, which matters in an interface that's mostly controls.
*Not claimed:* no accessibility audit has been done on the tool itself.

**D7 · Patch security issues immediately.**
The day after the first commit, Next.js was upgraded to 16.2.3 for a CVE fix.
*Note:* the README still says "Next.js 15". `package.json` (`^16.2.3`) is the correct source.

## 3 · Proof inventory

| Artefact | Shows |
|---|---|
| `lib/presets.ts` | 19 presets |
| `app/studio/` | A live preview, controls and export in one editor |
| `components/live-thumb.tsx`, `static-thumb.tsx` | A gallery that renders only what's visible |
| `lib/export.ts` | React, CSS and JSON code generation |
| `package.json` scripts | Dev server with Turbopack on port 3939; build, start and lint scripts |
| README "Ship it" section | Deploy instructions for Vercel, Netlify and self-hosting. These are instructions, not evidence that it was deployed. |

## 4 · Not proven
1. **Demand.** There are no users and no usage data.
2. **Performance.** The README calls the presets "benchmarked", but no benchmark method or results exist. I'm treating it as an undefined word.
3. **Deployment.** A Vercel project named `gradient-builder` is linked. There's no evidence of a live deployment.
4. **Export quality.** Nobody has checked whether the exported code matches the preview outside the app.

## 5 · Next gates
1. **Define "benchmarked."** Pick a frame-cost budget per preset on a reference device, measure all 19, and publish the method.
2. **Round-trip test.** Export each preset to all three formats and compare the result with the Studio render.
3. **Public v0.2.** Ship it, then track which presets people start from and which format they copy.

<!--
Editor notes (not rendered). Before publishing:
- Confirm your role and build method. The source files don't state either.
- Personal vs company work isn't stated (the folder sits inside Intercact AI). Confirm before calling it a side project publicly.
- The README compares its output to named brands. Those names were left out on purpose: they aren't an affiliation.
- The browser limit on WebGL contexts is general background, not a measurement from this project.
-->
