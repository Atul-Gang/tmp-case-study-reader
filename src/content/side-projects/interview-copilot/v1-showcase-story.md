`SIDE PROJECT` · `B2B SAAS` · `CHROME EXTENSION` · `AI PRODUCT` · `PROTOTYPE · NOT YET TESTED IN A REAL INTERVIEW`

# A glass card that sits on top of a live interview

**Interview Copilot** (working name; also called Interview Assistant). It's a live assistant for the person running the interview. While the candidate talks, it suggests what to ask next, in a small floating overlay on top of Google Meet. It's designed so the candidate's face stays visible through it.

| | |
|---|---|
| **What** | A Chrome (Manifest V3) extension that transcribes both sides of a Google Meet interview and suggests follow-up, drill-down and topic-pivot questions, plus a platform where the interview is set up beforehand |
| **My role** | Art director and product owner. I wrote the specs, cut the scope, set the visual direction and critiqued every build. |
| **Built with** | An AI pair (Claude / Claude Code) for the glass engineering and the Figma-to-code implementation, and a collaborator who owned the repository and the server |
| **Stack** | FastAPI backend (Python 3.12, MongoDB, Firebase auth, Azure OpenAI / OpenAI / Anthropic), Deepgram transcription, Vite + TypeScript + React 19 extension |
| **Status** | Working prototype, plus a standalone Demo Mode build. No usage data, no user testing, no end-to-end run on a real Meet call yet. |
| **Year** | 2026 |

> **TL;DR.** Interviewers are trying to listen, think and plan the next question all at once. I wanted the help to show up *during* the call without covering it. I moved the extension out of Chrome's side panel into a floating overlay, cut the interface down to one question, its type and two actions, and rewrote the AI's questions so they sound like something a person would say. Then I spent most of the project on one problem: a glass material that stays live over moving video. The result is a locked, named component called the **Liquid Glass Surface**, a documented design system, and a demo that runs on any Meet call with no backend. **No interview has gone through it yet**, so there are no outcome numbers here.

`[EVIDENCE: hero GIF of the overlay floating over a Meet call, with the candidate visible through the glass. Caption: the card bends what's behind it instead of covering it.]`

---

## 01 · The pivot
### The side panel squeezed the call, so I made it float

The first version lived in Chrome's side panel. That panel takes space away from the call, which is the one thing the interviewer needs to see. I asked for a redesign: *"a draggable, resizable, small, un-restrictive, floating overlay widget."* That meant rewriting the architecture so the UI is injected into the Meet tab as a content script.

Before anything was built, I wrote a spec with three states, **Peek**, **Expanded** and **Pill**, plus the drag and resize behaviour. It also had a list of **rejected directions**:

- no dev-tool look
- no timestamps
- no "listening" indicator
- no card actions visible all the time
- no text input outside the notes tab
- no animated mesh-gradient blobs

`[EVIDENCE: before/after. The side panel pushes the Meet grid aside; the overlay floats in the Peek state. Caption: same content, and the call stays full width.]`

---

## 02 · The cut
### One question, one label, two buttons

I used a layout reference and a keep/remove list to strip the panel back.

| Kept | Cut |
|---|---|
| The main question to ask | The question's reasoning |
| Its type: follow-up, drill-down or topic pivot | Interview time |
| Two actions: generate a follow-up, change topic | Interview name |
| Two tabs: Suggestions and Topic coverage | The "exchanges" count |

Then I rewrote the voice. A suggestion *"should not feel like an AI question… it should feel like a question the interviewer can directly shoot up during the conversation."* The backend prompt now returns one short sentence you can say out loud, and the reasoning moves into a separate `why` field.

A few more changes:
- **Plain rows instead of boxed cards.** A coloured dot shows the type: blue for follow-up, orange for drill-down, green for pivot.
- **Newest is loudest.** The three newest questions are prominent and older ones fade as you scroll.
- **Each new question animates in**, so it's obvious it was just generated.
- **The cursor-following highlight blob is gone**, and the CTA uses a fresher colour instead of the usual AI purple or mint.

`[EVIDENCE: the old feature-rich panel next to the cut version. Caption: four things were removed so the question reads in one glance.]`

---

## 03 · The material
### Real glass has to bend video that's moving

The hard constraint: whatever sits behind the card is a *live, moving* video. The glass can't be a screenshot. It also can't ask for capture permissions or add GPU load next to Meet's own video encoder, and the text on it has to stay readable.

| Approach | What happened |
|---|---|
| **SVG filter + `backdrop-filter`** | **Kept.** The browser applies it to whatever is behind the card on every frame. It needs no permissions, causes no feedback loop and is light on the GPU. |
| **WebGL / Three.js (FluidGlass)** | **Rejected twice.** Capturing the tab also captured the overlay, which created a video feedback loop. Reading Meet's own video tiles produced *"a weirdly morphed video inside random blobs."* |
| **An open-source liquid-glass library** | **Rejected.** Its JPEG displacement map did nothing in Chrome. |
| **A published CSS + SVG recipe** | **Adopted, then retuned.** The fix was simple once found: PNG displacement maps work where JPEG ones don't. |

`[EVIDENCE: a 4-frame strip: plain blur → WebGL blobs → early SVG warp → the locked surface. Caption: two of these failed on a live call.]`

---

## 04 · The lock
### Glass you can tune became one locked, named component

I set every value by eye in a live control panel, then locked the result and gave it a name: the **Liquid Glass Surface**.

| Displacement | Edge concentration | Aberration | Blur | Saturate | Brightness | Tint | Rim |
|---|---|---|---|---|---|---|---|
| 60 | 2 | 0.05 | 4 | 1.35 | 1.05 | 0.3 black | 0.5 px |

The rim light is set in degrees. The top-left and bottom-right corners are lit at 60%, the straight edges sit at 20%, and the other two corners drop to 0%. The angles are worked out from the card's real aspect ratio, so the light stays correct at any size.

`[EVIDENCE: close-up of the rim at two card sizes. Caption: the lit corners follow the card's shape, not a fixed 45°.]`

---

## 05 · The system
### Figma to doc to code, with the glass kept off limits

I set up a three-stage handoff: a design-system doc (atoms, molecules, components), then a screen doc, then a Figma frame for each screen. The result is 12 colour tokens, 7 atoms, 11 molecules and 9 components across 4 screens: Expanded, Collapsed, Starting and Permission Needed.

Two rules held it together:
- **"Fluid Glass Panel" is a locked placeholder.** In Figma, that layer just marks where the Liquid Glass Surface goes. Its look is never copied from Figma.
- **Build the frontend first, with `TODO(backend)` markers.** The resume view, the timer and the status tags were built as mocks so design review didn't have to wait for the backend.

When a build drifted from Figma, I changed the method instead of repeating the request: *"Don't use the screenshot, actually read the properties."*

`[EVIDENCE: the 4 Figma frames next to the built screens.]`

---

## 06 · The demo
### A build that runs without anyone's server

The **Demo Mode** build ("AI Interview Copilot — Demo") runs on any Google Meet tab with mock data. It has no backend, no sign-in and no transcription, and it only asks for two permissions: `storage` and `activeTab`. It will keep working after the shared infrastructure is gone.

---

## 07 · Not yet
### What this case study can't claim

- **No usage metrics and no user testing.**
- **No end-to-end test on a real Google Meet call.** The glass was checked in preview harnesses, not in a live interview.
- **The fringing and symmetry work on a newer glass card is paused, not solved.** The locked surface is the result that shipped.
- **The smallest size (Peek, 300×132) still looks flatter than the larger ones.** This was investigated and then deprioritised.
- **iOS-style squircle corners were dropped.** A `drop-shadow` filter anywhere near the card silently switches off `backdrop-filter`.

## 08 · Next
1. Run a real interview with the extension and record it.
2. Sit with interviewers and check whether the suggestions are glanceable and natural to say out loud.
3. Fix the glass at Peek size, since that's the size people will see most.

---

**Credits.** I set the problem, wrote the specs, cut the scope, chose the references and critiqued every build. Claude (as an AI pair) engineered the glass filters and implemented the Figma screens. A collaborator owned the repository and the server.

<!--
Editor notes (not rendered). Before publishing:
- Credit the Unsplash test portrait if it appears in any screenshot.
- Confirm you're allowed to show the Figma frames. Don't link to Figma.
- Don't name or link the collaborator's repo without their OK.
- Leave out server addresses, hostnames, SSH/key names, the extension ID, emails and account names.
- Best addition before publishing: 2–3 screenshots or a short recording from a real Meet session.
-->
