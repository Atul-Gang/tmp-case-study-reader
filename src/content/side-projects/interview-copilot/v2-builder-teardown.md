`SIDE PROJECT` · `PRODUCT TEARDOWN` · `B2B SAAS` · `LIVE AI ASSIST` · `PROTOTYPE · NO USERS YET`

# The overlay was the cheap bet. The glass was the expensive one.

**Interview Copilot: a builder's teardown.** This covers the bet, the constraints, the decisions with what each one cost, how the AI pair worked, and what is and isn't proven so far.

| Field | |
|---|---|
| **Product** | An interviewer-side live assist: a platform to prepare the interview, plus a Chrome MV3 extension that runs over Google Meet during the call |
| **Market intent** | B2B, to sell to other companies' hiring teams |
| **My role** | Art director and product owner. I wrote the specs, decided the scope, set the visual direction and critiqued each build. |
| **Engineering** | An AI pair (Claude / Claude Code) built the glass material and the Figma-to-code implementation. A collaborator owned the repository and the server. |
| **Stack** | FastAPI · Python 3.12 · MongoDB · Firebase auth · Azure OpenAI / OpenAI / Anthropic · Deepgram · Vite + TypeScript + React 19 |
| **Artefacts** | A working extension · the locked Liquid Glass Surface · a design-system doc and screen docs · preview harnesses · a standalone Demo Mode build (v0.8.0) |
| **Validation** | None with users. No usage metrics, no user testing, no end-to-end run in a real Meet interview. |

> **TL;DR.** The bet is that interviewers run better interviews when the next good question appears while the candidate is still talking, *as long as the help doesn't cost them their attention*. Most of the product risk sat in that condition. I moved the UI from Chrome's side panel into a floating overlay on Meet, wrote down what it must never do before building it, cut the interface to one question and two actions, and made the AI's output something you can say out loud. The most expensive call was the material: four approaches to "liquid glass" over live video, two of them rejected on evidence, one locked and named. Plenty is built. None of it has been through a real interview, and this teardown keeps those two things apart.

---

## 1 · The bet
### Help that gets in the way is worse than no help

An interviewer is listening, judging and planning the next question at the same moment. The product tries to take on the third job. The design brief I set myself was to **show guidance during the live call without covering the call or pulling the interviewer's eyes away from it.** That broke down into three requirements:

1. A **small, draggable, resizable floating overlay**, not a side panel.
2. A material that **belongs on top of live video**, so the candidate's face, movement and shared screen show through.
3. **Content you can use at a glance**: questions that sound like a person, not a model.

As a hypothesis: if the suggestion can be read in one glance and said out loud as it is, the interviewer stays present and covers more ground. **This hasn't been tested.** There's no baseline and no study.

---

## 2 · The product as built
### Prepare before the call, stay quiet during it

- **Platform.** Sign in with Google, create an interview with its Meet link, upload the JD and résumé as PDFs, and pick the topics. A rubric and a personalised opening question are generated then, so the interviewer can read them before the call.
- **Gate.** The extension only unlocks on a Meet that has a prepared interview. There's no way to start an interview that wasn't created on the platform.
- **Suggestion loop.** Evaluation happens while the candidate is still speaking, and nothing is shown while it runs. The system shows **at most one follow-up card per answer**, and that limit is enforced in code, not just requested in the prompt. Nothing is published while the model thinks the candidate is mid-thought. The next-topic card is a separate lane driven only by coverage, so it doesn't keep changing. `⌘↵` forces a suggestion.
- **Known limits.** 1:1 interviews only. Candidate and interviewer are told apart by source (tab audio vs. microphone), not by voice. The docs say consent has to be announced before capturing audio (India's DPDP Act).

The design point: **a quiet panel during a long answer means the system is working.** That's an unusual thing to ask an interviewer to trust, and it's one of the first things a real test would need to check.

---

## 3 · Constraints
### What decided the architecture before anything was drawn

| Constraint | Consequence |
|---|---|
| The backdrop is live, moving video | The glass has to be live. No screenshots, no texture snapshots. |
| No capture permissions and no extra GPU load next to Meet's encoder | Anything that has to read the video stream is ruled out |
| Text on the glass has to stay readable at all times | Distortion and blur are limited by legibility, not looks |
| Chrome extension only | Chromium-specific techniques are fine |
| Meet owns the page | The UI is injected as a content script. The glass has to live in the light DOM, because `backdrop-filter` doesn't blur page content from inside a shadow root. |

---

## 4 · Decisions and what they cost

**D1 · A floating overlay instead of the side panel.**
*Why:* the side panel shrinks the call. A floating overlay doesn't, and the interviewer can move it.
*Cost:* a full architectural rewrite into a content script, plus a new state model (Peek, Expanded, Pill). Pill was later replaced by Figma's collapsed toolbar.

**D2 · Write down what it must never do.**
The spec listed rejected directions: no dev-tool look, no timestamps, no "listening" indicator, no card actions visible all the time, no text input outside the notes tab, no animated mesh-gradient blobs.
*Why:* each one is a way to steal attention. Early mockup prompts had included a breathing "Listening" pulse and timestamped cards. The spec ruled both out.

**D3 · Cut the interface down hard.**
Kept: the question, its type (follow-up, drill-down or topic pivot), two actions (generate a follow-up, change topic) and two tabs (Suggestions, Topic coverage). Cut: the question's reasoning, interview time, interview name, the exchanges count.
*Cost:* less context on screen. The reasoning moved behind a `why` field instead of disappearing.

**D4 · A content contract: one sentence you can say out loud.**
The backend prompt was changed to return one short, natural question, with the context in `why`. Suggestions became plain rows with a coloured dot instead of boxed cards. The three newest are prominent, older ones fade, and each new one animates in.
*Why:* in the middle of a call, the interviewer reads the question and then says it. Anything in between slows them down.

**D5 · An SVG-filter `backdrop-filter` instead of WebGL.**
*Why:* see the matrix below.
*Cost:* the React 18 → 19 upgrade had been accepted to install the WebGL route, which was later rejected. iOS-style squircle corners were dropped, because a `drop-shadow` filter anywhere near the card silently kills `backdrop-filter`. The fringing and symmetry work on a newer card is paused, not solved.

**D6 · Lock and name the primitive.**
The tuned material became the **Liquid Glass Surface**: displacement 60, edge concentration 2, aberration 0.05, blur 4, saturate 1.35, brightness 1.05, specular 1, radius 28, black tint 0.3, rim 0.5 px. The rim is lit at 60% on the top-left and bottom-right corners, 20% along the edges and 0% on the other corners, worked out from the card's aspect ratio.
*Why:* once something is locked, it can't drift during later feature work. In Figma, the "Fluid Glass Panel" layer is treated as an **opaque placeholder**. Its look is never read off the mockup.

**D7 · Frontend first, with backend seams.**
The Figma screens included a résumé view, a timer and status tags that the backend didn't support yet. They were built as mocks marked `TODO(backend)`.
*Why:* design review didn't have to wait for the backend, and the handoff stays clean.

**D8 · Make the proof portable.**
A **Demo Mode** build ("AI Interview Copilot — Demo", v0.8.0) runs on any Meet tab with mock data. It has no backend, no sign-in and no transcription, and only needs `storage` and `activeTab`.
*Why:* the project can be shown in a portfolio or an interview without depending on shared infrastructure.

---

## 5 · The material decision matrix
### Two promising options failed against the real situation

| Approach | Live over `<video>` | Permissions / feedback loop | Text legibility | Verdict |
|---|---|---|---|---|
| SVG filter + `backdrop-filter` (Sobel dome, per-channel displacement) | Yes. The browser composites it every frame. | None / none | Held up | **Kept as the technique** |
| WebGL / Three.js FluidGlass, attempt 1 (tab capture) | — | The capture included the overlay itself, which created a **video feedback loop** | Text smeared into RGB fringes in preview | **Rejected** |
| WebGL, attempt 2 (Meet's video tiles) | Produced "a weirdly morphed video inside random blobs" | — | — | **Rejected** |
| Standalone WebGL card (revisited later) | Would need Meet DOM hooks, position syncing and a single video source | — | — | **Scrapped before building into Meet** |
| Open-source liquid-glass library | JPEG displacement map did nothing in Chrome; tint only showed on hover | — | — | **Rejected** |
| Published CSS + SVG recipe, retuned | Yes | None | Held up | **Adopted and locked** |

The principle that settled it, in the AI pair's words: *"A 3D scene can only refract pixels it's explicitly been given, never the real page behind it."*

The WebGL panel was a call I made against the AI's own recommendation, because I wanted to see it fail on the real problem before I dropped it. It did, and I dropped it. Later, I built a standalone WebGL card as a v2 experiment. Before taking it into Meet, I asked the direct question: would it work on a call where the candidate's video is moving, *"will it work there or not?"* The answer was no, so I scrapped it.

---

## 6 · Working with an AI pair
### What the process got right, and where it broke

**What worked**
- **Tuning in physical terms.** I gave direction in terms of thickness, refraction, aberration and light direction, for example a four-stop thickness profile from rim to centre and *"thick, static, like a lens, no wobble."* The AI turned that into SVG and CSS parameters.
- **Changing the method when output drifted.** I switched from screenshots to reading Figma's real properties. The stroke angle (146.6°), padding and gaps (14 px / 8 px) and gradient stops came from the file, not from eyeballing.
- **Checking the claims.** I kept asking whether it would work on a live Meet call with moving video, and I didn't accept a workaround as the answer.

**What broke, and the rule each failure produced**

| Failure | Rule |
|---|---|
| A fix was verified on one large card and flattened the Peek size, which people see most | Verify at every real size (Pill 136×40, Peek 300×132, Expanded about 340–360×420) |
| A shared file and the locked older widget were changed during new-card experiments | "Do everything on the new card, never the older one." Isolate experiments. |
| The AI admitted it had only ever tested preview harnesses, never the loaded extension | Name the gap between the harness and the real extension. Verify in the real thing. |
| A JPEG map failed, and the AI concluded "feImage is dead" | Re-test any absolute claim. PNG worked. |
| Heavy blur hid the distortion | Reducing blur from 0.176 to 0.03 helped more than adding distortion |

One bug came from walking through the product flow myself: reopening an interrupted interview returned a server error because the session schema didn't allow an `"interrupted"` status. The fix was one line.

---

## 7 · Proof inventory

| Artefact | What it proves | What it doesn't prove |
|---|---|---|
| Liquid Glass Surface (locked parameters plus a live tuning harness) | The material is live over composited content and needs no permissions | That it holds up in a real Meet call. That hasn't been tested end to end. |
| Design-system doc: 12 colours, 10 opacities, 13 type styles, 6 effects, 8 radii, 7 atoms, 3 containers, 11 molecules, 9 components | The UI is systematised and can be handed off | Usability |
| Screen doc: 4 screens (Expanded 378×522, Collapsed 433×113, Starting 378×476, Permission Needed 378×517) | The states are fully specified | — |
| Built components: TopBar, CandidateHeader, TopicCard, TipCard, PrimaryButton, Panel, TabBar, SuggestionCard, ActionBar, collapsed Toolbar | The Figma-to-code pipeline produced working components | — |
| Demo Mode build | It can be demonstrated anywhere, with nothing to set up | Anything about live suggestion quality |
| Backend test suite (47 passing tests covering the parts that don't need a network: publish gates, one-card-per-answer, echo dedup, coverage ranking) | The suggestion rules behave as specified | Interview outcomes |

---

## 8 · Not proven
1. **Value to interviewers.** No usage metrics, no user testing.
2. **The real call.** No end-to-end run on a live Google Meet interview. Capturing audio from both sides in the browser is still marked as needing a browser check.
3. **Trusting the silence.** Whether interviewers read a quiet panel as "working" or as "broken."
4. **The glass at small sizes.** Peek still looks flatter than the larger sizes. Fringing and symmetry on the newer card are paused.
5. **Brand.** Foxpulse is an exploratory direction. Its taglines are marked "pick later", with "Stay in the room." as the recommended default. Nothing has launched.

## 9 · Next gates
1. **Live run:** one real interview, recorded, with both audio sides checked.
2. **Glance test:** interviewers rate suggestions on two things: can they read it in one look, and can they say it out loud as written.
3. **Silence test:** does the one-card-per-answer rule build trust or confuse people?
4. **Glass at Peek size:** define a fixed acceptance set (several backdrops, three sizes) before tuning again.

---

**What I did / what the AI did.** I set the problem, wrote the specs and the list of rejected directions, cut the scope, chose the references, directed the tuning, locked the primitive, set the Figma → doc → code workflow, and found regressions by testing the product flow myself. Claude engineered the glass filters, implemented the Figma screens and built the Demo Mode build. A collaborator owned the repository and the server. I wouldn't claim to have hand-built the glass engineering. I directed it.

<!--
Editor notes (not rendered). Before publishing:
- Confirm the "47 passing tests" line still matches the current repo, or cut it.
- Do not include server addresses, hostnames, SSH/key names, the extension ID, the Firebase project ID, emails, Figma links, or the collaborator's repo link/name without their OK.
- Check dates against git history if you add any. The transcript dates are inconsistent.
- Credit the Unsplash test portrait if it appears in screenshots.
-->
