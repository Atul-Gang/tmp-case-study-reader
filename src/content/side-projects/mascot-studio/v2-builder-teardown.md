`SIDE PROJECT` · `PRODUCT TEARDOWN` · `3D` · `AGENT-BUILT` · `NOT LAUNCHED`

# The library had no mouth, so the app draws one

**Mascot Studio: a builder's teardown.** This covers what a small design tool on top of an open-source 3D character library can do for itself, where it had to work around the library, and what's still unproven.

| Field | |
|---|---|
| **Product** | A browser designer for one 3D mascot: body, style, colour, accessories, then a full-screen preview with moods and a PNG export |
| **Foundation** | `mochiz-world` `<mochi-bot>` 0.3.1 (MIT, © 2026 SYGEN SAS), drawn with Three.js 0.187.0. Both are pinned to exact versions. |
| **App stack** | Vite · React 19 · Tailwind 4 · TypeScript · Vitest · ESLint |
| **Authorship** | Rebuilt using a Cursor cloud agent, which wrote the code. Private repo. |
| **Latest commit** | "Studio chrome overhaul: lit full-bleed stage, frosted floating inspector, material orbs, sliding segments, precision sliders" (18 Dec 2026) |
| **Validation** | None. No users, no usage, no testing with people. |

> **TL;DR.** The bet is that the hard part of a mascot tool is the interface around the character, not the character itself. So Mascot Studio doesn't build a 3D character. It uses one from a library and puts its effort into a design workflow, three effects the library doesn't have (Icy frost, Ice glass, a mouth), and an export that matches the screen. The interesting decisions are where it had to work around the library.

---

## 1 · Decisions

**D1 · Use an existing character instead of building one.**
The body, its 22 shapes and four of the render styles come from `mochiz-world`. Both the library and Three.js are pinned to exact versions instead of version ranges.
*Gain:* the effort goes into the studio, not into modelling.
*Cost:* the studio is tied to a 0.x library, which is probably why the versions are pinned.

**D2 · Add on top of the render rather than changing the library.**
Icy frost, Ice glass and the mouth are all drawn over the library's output, because the library has no mouth and neither finish is one of its four built-in styles.
*Gain:* new looks without forking the library.
*Cost:* the studio has to work out where things are in an image it didn't draw. That leads to D3.

**D3 · Track the eyes every frame to place the mouth.**
Each frame, the app finds the two eyes in the rendered image and puts the mouth just below them, so it follows bobs, tilts and turns. If the eyes are hidden, the mouth fades out.
*Why:* the library doesn't expose a mouth position, so the eyes are the most reliable landmark.
*Cost:* this runs on every frame, and it depends on the eyes being visible.

**D4 · A mouth for each mood, not one mouth for everything.**
With "Mouth when not talking" on: Idle smiles, Done grins, Blocked frowns, Asleep makes a small *o*, and Thinking, Working and Waiting hold a flat line. Talking plays the idle body with a single mouth and no tongue. Each render style draws the mouth in its own way.
*Note:* the mood names (Thinking, Working, Waiting, Blocked, Done) read like status states. The page reports them as they are and doesn't guess what they're for.

**D5 · Defaults that protect the design.**
- Very light bodies such as cream use black eyes, so the face doesn't disappear.
- Ice glass turns off the ground shadow even when the toggle is on, because the shadow would pick up the same inner glow as the body. The toggle's hint explains why.
- Stage light and gloss reshape the highlight on every style except Pixel, which stays flat.

*Why:* each of these stops a combination that would look broken. The app guards against it instead of leaving it to the user to notice.

**D6 · Export what's on screen.**
The PNG download includes the frost, the ice glass and the mouth, which are exactly the parts the library doesn't draw.
*Why:* an export that left out the added effects would undermine the whole tool.

**D7 · Remember designs locally, and version the key.**
Designs save to `localStorage` under `mascot-studio.design.v1`. The `.v1` suffix suggests the saved format has a version number, which would let it change later without breaking saved designs.
*Cost:* designs stay on one device in one browser. There's no sharing and no accounts.

## 2 · The design surface, counted

| Area | What's there |
|---|---|
| Body | 8 presets · a name · 22 shapes · 18 palette colours · any hex |
| Style | 10 render styles (Pixel has Chunky and Fine) · 4 stage lights · gloss · turn angle · preview size · ground shadow · cursor reactions · resting mouth |
| Colour | Library palette · custom hex · warmer, cooler and complementary shifts · accessories recoloured from the body |
| Accessories | 4 slots: Headwear, Eyewear, Neckwear, Back · two-tone pieces with a colour and an accent |
| Preview | Stage colours including Night · 8 moods · 5 reactions · PNG download |

## 3 · Proof inventory
- **A runnable app** with `dev`, `build`, `typecheck`, `lint` and `test` scripts. The dev server runs on port 4473 and accepts IPv4 and IPv6.
- **A README** that documents the mouth algorithm and the Ice glass shadow rule, not just a list of features.
- **A commit history** whose latest change is a redesign of the studio's own interface.

## 4 · Not proven
1. **Demand.** No users, no usage, no launch.
2. **Robustness of the mouth.** How the eye tracking performs across all 22 shapes, 10 styles and every accessory isn't documented with results.
3. **Authorship.** A Cursor cloud agent wrote the code, and this teardown doesn't claim otherwise.

## 5 · Next gates
1. Test every combination of shape, style and eyewear against the mouth placement, and log the ones where it fails.
2. Put the tool in front of a few people with a brief ("make a mascot for X") and time how long they take to get to a PNG they'd use.
3. Decide whether designs need to be shareable before adding any backend.

<!--
Editor notes (not rendered). Before publishing:
- Add your own role in one line (for example, brief, art direction, review). The sources only document the Cursor cloud-agent rebuild.
- "Probably why the versions are pinned" (D1) and the reason given for the eye landmark (D3) are reasoning, not stated facts. Cut them if you'd rather not interpret.
- Don't link the private repo. Don't connect this to any Interact AI mascot. No link is documented.
-->
