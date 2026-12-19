# Which parts of an AI demo are worth turning into tools?

**Bet:** Give Interact AI designers control over the look and layout of a working voice demo. Leave the unusual interactions in code.  
**Delivered:** A private browser studio with 81 visual effects, four layout families and synchronized comparison, plus working Sophia templates built on a shared component.  
**My scope:** I set the product brief, designed the reference interfaces in Figma, specified how variants should behave and reviewed the builds. Claude Code implemented the tool.  
**Limit:** The outcome was a repeatable way to try designs internally. We didn't measure time saved or release the studio to customers.

## The bottleneck was the second change

Replacing a video presenter with an animated character was straightforward to describe. The cost showed up when I wanted a different introduction, a different placement for suggested questions and the original presenter back for comparison. Which changes should the other versions inherit?

That question determined whether it was worth investing in tooling. A collection of independent demos would let me try almost anything once. Every correction to a shared interaction would then need to find its way into each copy. I could easily end up comparing an older flow with a newer one and giving the credit to the visual design.

The useful unit of work was a change I could carry across designs or deliberately keep local. Three decisions made that possible.

## 1. Build the comparison around a shared input

**Options.** Review clips of each direction, run each against a live conversation or feed them the same sequence of states and voice levels.

**What I ruled out.** A clip fixes the output. I wanted to tune a design while it was running. Independent live calls introduce differences in when the agent replies, how long it speaks and how loud it gets. Those are exactly the things that drive the visuals.

**What we built.** A scenario could switch the guide between listening, thinking and speaking, update the transcript and change the view. Compare could drive two to four experiences from that same signal. The variation strip let me change a single property, such as the background, before deciding whether to keep it. We limited the strip to four live previews at a time to contain the cost of rendering GPU effects.

The limit was reasonable for choosing between directions. Browsing the entire library was a different task, handled by search, saved presets and a keep, maybe or cut shortlist.

## 2. Store the exception, not another copy

**Options.** Duplicate a design, take a snapshot or save a variant linked to its parent.

**What I ruled out.** Duplication as the default would make every experiment responsible for its own maintenance. Using linked variants for everything had the opposite problem: a later change to the parent could alter a design I wanted to preserve for review.

**What we built.** A variant stored only its differences. A snapshot preserved the whole design. Duplicate remained an explicit choice. The distinction was visible in the editor: I could turn an unsaved edit into a variant without changing the original or stop and capture a named version before a larger revision.

There was a small but revealing bug. After saving a variant, reopening the original offered to restore the very edits I'd just moved out of it. We cleared that draft on save. Keeping the original clean was the reason to use the feature.

## 3. Stop generalizing when the choreography becomes the design

**Options.** Continue adding settings to the editor, build each new concept independently or use a custom coded template with shared behavior.

**What I ruled out.** A panel of controls was a good way to explore fonts, voice response and placement. I didn't want to design another panel to specify when a greeting should finish, a form should appear and two logos should move into a dock. Those actions needed to be judged together.

**What we built.** I added a separate Templates surface to the brief. The first three Sophia directions used the same interaction component. One used waves, another changed the background to an aurora while the guide spoke, and a third replaced the presenter with a character. I could give one instruction about when to offer suggested questions and keep the visual differences intact.

## What had to hold up in implementation

I treated the boundary between the design and its saved representation as part of my job. A designer choosing a layout shouldn't need to know which renderer draws an effect. An effect shouldn't have to start a microphone to appear in a preview. We passed our own levels into compatible visualizers and skipped a waveform that insisted on opening its own microphone.

The implementation checks included saving a variant containing only a font change, merging it back onto its parent and checking the result against the edited design. Browser checks covered the editor and a separate read-only gallery. The gallery export omitted the library, editing routes, reference images and private notes. Integrated effects still had usage restrictions, so a working export wasn't permission to distribute it publicly.

## Where I'd spend the next week

I'd put one real design change through the editor before adding another integration. The first three layouts passed automated checks and still failed my design review. I replaced them with families based on my own Figma explorations. In another pass, controls appeared unresponsive because a state-specific value overrode the setting I was editing.

My next acceptance test would be to ask another designer to change the guide's behavior while listening, compare it against the original, then carry a separate layout change across both. I'd watch for an accidental overwrite, a setting that appears to do nothing, or a trip back into code. Those observations would tell me more about the investment than another hundred effects.

<!-- Source: context/chats-and-notes/claude-code/Intercact-AI/2026-11-27_Demo-visualization-design-tool.md: 1c deviations; L1; S4 checks and draft bug; S5 export; Dec 1 config/layout review; Dec 10 Templates and shared-code request. -->

## Assumptions & Gap-Fills to Verify

- The three options sets are my retrospective framing of the trade-offs, not minutes from a formal investment review.
- The library count includes third-party integrations. The comparison limit and layout count are separate. The proposed designer test has not been run.
