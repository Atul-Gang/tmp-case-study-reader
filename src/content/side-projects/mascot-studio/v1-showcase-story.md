`SIDE PROJECT` · `3D` · `CHARACTER DESIGN TOOL` · `BUILT WITH A CURSOR CLOUD AGENT` · `NOT LAUNCHED`

# Build a mascot. Then give it a mouth.

**Mascot Studio** is a browser tool for designing a 3D mascot. You pick a body, a render style and accessories, then open a full-screen stage, change its mood and download it as a PNG.

| | |
|---|---|
| **What** | A browser designer for a 3D character built on the `mochiz-world` `<mochi-bot>` (v0.3.1), drawn with Three.js |
| **How it was built** | Rebuilt using a Cursor cloud agent, which wrote the code. Private repo. |
| **Stack** | Vite · React 19 · Tailwind 4 · Three.js · Vitest, with typecheck and lint scripts |
| **Status** | Designs save in the browser (`localStorage`). There's no public launch and no usage data. |
| **Credit** | Mochiz is MIT-licensed, © 2026 SYGEN SAS. The studio is built on top of it. |

> **TL;DR.** The character library provides a body and four built-in render styles. Mascot Studio adds a design workflow around it: 22 shapes, 10 render styles, four accessory slots, eight moods, five reactions, and a PNG export that matches what's on screen. It also adds three things the library can't do on its own: **Icy frost**, **Ice glass** and **a mouth**. No outcome numbers yet. This page shows what the tool does.

`[EVIDENCE: hero loop. The same mascot switching from Soft 3D to Ceramic to Pixel to Ice glass on the Night stage.]`

---

## 01 · Body
### 22 shapes, 18 colours, and any hex you want

There are eight presets to start from, plus a name field, all 22 shapes (each with an icon taken from its real silhouette), 18 palette colours and any custom hex. Very light bodies like cream automatically switch to **black eyes** so the eyes stay visible.

`[EVIDENCE: the shape picker showing all 22 silhouette icons.]`

## 02 · Style
### Ten materials, and one that ignores the lighting

The render styles are **Soft 3D, Ceramic, Matte clay, Satin metal, Velvet, Toon, Pixel** (Chunky or Fine), **Plush fur, Icy frost** and **Ice glass**. Four stage lights (Studio, Lamp, Window, Footlight) plus a gloss control reshape the highlight on every style except Pixel, which stays flat. Brows and rosy cheeks follow the eyes. You can also set the turn angle, preview size, ground shadow and how the mascot reacts to the cursor.

`[EVIDENCE: a 5×2 grid of the same body in all ten styles.]`

## 03 · Colour and accessories
### Dress it up, recolour everything at once

The colour controls offer the library palette, a custom hex, and warmer, cooler and complementary shifts. The accessory slots are **Headwear, Eyewear, Neckwear and Back**. Two-tone pieces such as the top hat and backpack have a main colour and an accent, and anything the mascot is wearing can be recoloured from the body colour.

## 04 · The mouth
### The library doesn't have one, so the studio draws it

Every frame, the app finds the two eyes in the rendered image and places a mouth just below them, so the mouth follows every bob, tilt and turn. If something covers the eyes, the mouth fades out until they're visible again. With "Mouth when not talking" switched on, each mood gets its own expression: Idle smiles, Done grins, Blocked frowns, Asleep makes a small *o*, and Thinking, Working and Waiting hold a flat line. Each render style draws the mouth in its own way.

`[EVIDENCE: a GIF of the mascot turning, with the mouth staying in place.]`

## 05 · Preview and export
### A full-screen stage, then a PNG

The preview stage has its own background colours, including a **Night** stage that suits Ice glass. It also has eight moods, five reactions, and a **PNG download** that includes the frost, the ice glass and the mouth. One deliberate rule: **Ice glass turns off the ground shadow** even when the shadow toggle is on, because a shadow would pick up the same inner glow as the body. The toggle's hint text explains this.

---

## Built by an agent, honestly

The current version is a rebuild created with a Cursor cloud agent, which wrote the code. The 3D character, its shapes and its four built-in styles come from the open-source `mochiz-world` library. What the studio adds on top is the design workflow, the two ice finishes, the mouth and the export.

## Not yet
- **No users, usage data or public launch.**
- **No user testing.**

<!--
Editor notes (not rendered). Before publishing:
- Describe your own role precisely (for example, brief, art direction and review of the agent's output). The sources only say the app was rebuilt through a Cursor cloud agent.
- Don't link the private repo.
- Don't connect this to any Interact AI mascot work. No link is documented.
- The latest commit adds a lit full-bleed stage, a frosted floating inspector, material orbs, sliding segments and precision sliders. Show them in screenshots if you want to feature the studio's own UI.
-->
