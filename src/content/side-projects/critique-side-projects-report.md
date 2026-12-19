# Side Projects Case Study Critique

**Reviewer:** Independent Principal Product Designer & Hiring Manager (no attachment to the writer)  
**Reviewed:** 19 Dec 2026 · **Scope:** 5 projects × 3 variants = 15 drafts · 84 quote-anchored comments  
**Ground truth:** `INDEX.md` and `ALL_SIDE_PROJECTS_KB.md` (read in full)  
**Quote check:** every quoted string was matched with `quote in variant_text` against its own variant body, with editor comments removed. 0 mismatches.

---

## 1. Executive summary

Five side projects, fifteen drafts. Two belong on the homepage. Interview Copilot is the flagship: it is the only project with a real product problem, hard constraints, decisions with costs, a documented AI-collaboration process and an honest credit line. Its teardown (v2) is the best single piece in the set once four precision errors are fixed. It ties Shopify's winner on score and leads on scope and evidence. Shopify Floating Cart Widgets comes second: a well-organised design space (one state machine, 26 prototypes, a trade-off map), but its authorship line needs the same AI split Interview Copilot already has. Product Analytics Lab and Mascot Studio are good lab tiles, short and specific, but neither has the scope or the evidence for a full case study, and Mascot has no human role statement at all. Gradient Builder should be held: its provenance (personal or Interact AI) is unconfirmed, no role is stated, and the material is two files. The biggest risk across the portfolio isn't overclaiming impact. Every draft is careful about metrics. It's authorship: four of the five projects never say plainly what Atul did, as opposed to what an AI, a library or a collaborator did.

### Where each project goes

| # | Project | Placement | Winning draft | Score |
|---|---|---|---|---:|
| 1 | **Interview Copilot / Interview Assistant** | homepage (flagship) | v2 · Teardown | 84 |
| 2 | **Shopify Floating Cart Widgets** | homepage | v2 · Teardown | 84 |
| 3 | **Product Analytics Lab** | lab / playground tile | v3 · Essay | 79 |
| 4 | **Mascot Studio** | lab / playground tile (only after a role line is added) | v3 · Essay | 71 |
| 5 | **Gradient Builder (Gradient Studio)** | archive / hold (do not publish until provenance and role are confirmed) | v2 · Teardown | 66 |

### What to fix across the portfolio

- **Authorship.** Only Interview Copilot separates Atul's decisions from the AI pair's and the collaborator's work. Shopify claims the AI-drafted library, Mascot credits only the agent, and Gradient and Analytics give no method at all.
- **One template for everything.** All 15 drafts end with the same 'What this isn't / Not proven / What I'm keeping' sequence. On one page it reads as rigour. Across five project pages it reads as generated. Vary the endings and cut limitations to one line on the small projects.
- **Placeholder proof.** Every showcase depends on [EVIDENCE] slots and none is filled. Do not publish any showcase or teardown with an empty slot.
- **Hindsight reasoning.** Several drafts add motives or lessons the sources don't record ('I wanted to see it fail', 'Round 1 showed skins are cheap', 'before I drew anything', 'variant 27'). These are the claims an interviewer probes.
- **Insinuation and disclosure.** Mascot's 'status board' aside hints at an Interact AI link that is not documented. The Analytics drafts publish a repo name and an RLS-bypass security posture. Both break the spirit of the do-not-use list.
- **AI-sounding tics.** The essays repeat 'X, not Y' antitheses, self-grading ('that's the right call', 'feels considered'), throat-clearing ('I want to be straightforward') and cute closing lines ('counts as half').

### Fix before anything goes live

1. Interview Copilot: correct the 146.6° attribution (it came from screenshots), remove the 'see it fail' motive, merge the Sobel-dome 'Kept' row into the LogRocket row, and replace 'smallest size' with 'the size users see most'.
2. Record one real Google Meet session with the extension and add 2-3 stills. That single piece of evidence improves the flagship more than any rewrite.
3. Shopify: rewrite the role line with the AI split and replace 'variant 27' with 'written after the first 13 prototypes'.
4. Mascot: add a role line written as decisions and delete the status-board aside in v2 and v3.
5. Analytics: remove the repo name and the service_role/RLS detail.
6. Gradient: confirm whether it was personal or company work, and what Atul's role was, before it appears anywhere.

---

## 2. Score matrix (all 15 drafts)

| Project | Draft | Rank | Hook & voice | Craft & decisions | Factual rigor | Scannability & proof | **Overall** |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Interview Copilot / Interview Assistant | v2 · Teardown 🏆 | 1 | 82 | 92 | 74 | 80 | **84** |
|  | v3 · Essay | 2 | 92 | 86 | 72 | 66 | **82** |
|  | v1 · Showcase | 3 | 74 | 82 | 80 | 86 | **80** |
| Shopify Floating Cart Widgets | v2 · Teardown 🏆 | 1 | 74 | 90 | 80 | 82 | **84** |
|  | v1 · Showcase | 2 | 86 | 78 | 76 | 84 | **81** |
|  | v3 · Essay | 3 | 84 | 80 | 74 | 62 | **76** |
| Product Analytics Lab | v3 · Essay 🏆 | 1 | 84 | 78 | 78 | 70 | **79** |
|  | v2 · Teardown | 2 | 74 | 82 | 70 | 78 | **76** |
|  | v1 · Showcase | 3 | 66 | 58 | 70 | 72 | **66** |
| Mascot Studio | v3 · Essay 🏆 | 1 | 80 | 72 | 62 | 64 | **71** |
|  | v2 · Teardown | 2 | 72 | 74 | 66 | 70 | **70** |
|  | v1 · Showcase | 3 | 66 | 58 | 66 | 74 | **64** |
| Gradient Builder (Gradient Studio) | v2 · Teardown 🏆 | 1 | 70 | 64 | 68 | 66 | **66** |
|  | v3 · Essay | 2 | 72 | 56 | 66 | 52 | **61** |
|  | v1 · Showcase | 3 | 62 | 48 | 58 | 64 | **57** |

*Overall is a judgment weighted toward craft and factual rigor, not an average of the four columns.*

---

## 3. Interview Copilot / Interview Assistant

**Winner: v2 · Teardown** · Ranking: v2 · Teardown → v3 · Essay → v1 · Showcase

| Rank | Draft | Overall | Verdict |
|:-:|---|:-:|---|
| 1 | v2 · Teardown | **84** | The best single piece in the portfolio. The decisions come with real costs, there is an evidence matrix, and the AI-collaboration section turns each failure into a rule. Two factual errors (the 146.6° source and a hindsight motive) are the only things stopping it from being publishable as is. |
| 2 | v3 · Essay | **82** | The best voice in the portfolio. 'It isn't there' is the strongest title in the set and §VIII is a memorable account of directing an AI. It repeats the 146.6° error and the hindsight motive, and its length and the Foxpulse aside make it a poor primary page. |
| 3 | v1 · Showcase | **80** | The cleanest and most honest packaging, with the best Credits block in the whole set. The headline is flat, the material table blurs which technique survived, and two small precision errors ('smallest', 'shipped') undercut an otherwise careful page. |

**Hybrid recommendation**

> Make this the flagship. Use v2 as the backbone: the bet, the product as built, the constraints, D1-D8 with costs, the material matrix, the AI-pair failure-to-rule table and the proof inventory. Replace v2's opening with v3's title ('It isn't there') and v3 §I, and put v3 §VIII ('Directing an AI that says fixed') into v2 §6 for voice. End with v1's Credits paragraph word for word, and keep v1's locked-parameter table as the single visual spec. Fix four errors first: the 146.6° source, the 'I wanted to see it fail' motive, the Sobel-dome 'Kept' row and 'smallest size'. Then record one real Meet session, which no version can replace.

**Fact-check flags**

| Severity | Claim | What the sources say | Fix | Drafts |
|---|---|---|---|---|
| 🟠 High | The 146.6° stroke angle came from reading Figma properties, not from screenshots. | CASE_STUDY_CONTEXT Phase G's specific bullet: 'The CTA gradient stroke angle came from your gradient-handle screenshots (146.6°). Padding and gap values came from get_metadata (14px/8px).' (Its summary line lists 'stroke angles' among read properties in general, so the sources conflict. The specific bullet is the stronger evidence.) | Attribute only the padding and gap (14 px / 8 px) and the gradient stops to read properties. The 146.6° came from Atul's own gradient-handle screenshots. | v2, v3 |
| 🟠 High | Atul chose the WebGL panel 'because I wanted to see it fail'. | The source says he 'pointed Claude at the React Bits FluidGlass component repeatedly and asked for it by name', then overrode its recommendation. The context doc calls it 'a legitimate call to see it with your own eyes', not a deliberate test to failure. | 'I overrode the recommendation because I wanted to judge it on the real problem. It failed twice, and I dropped it.' | v2, v3 |
| 🟠 High | The 'SVG filter + backdrop-filter' (Sobel dome) approach was 'Kept'. | design-system.md lists glassSurface.ts ('the original Sobel/dome-based approach') under 'Dismissed alternatives… superseded by this surface'. The locked surface is the LogRocket PNG-feImage recipe. Phase E's fringing came from the Sobel construction. | Merge the rows: the family (backdrop-filter plus an SVG filter) was kept. The Sobel-dome build was superseded by the LogRocket PNG recipe. | v1, v2 |
| 🟡 Medium | Peek (300x132) is 'the smallest size'. | The harness sizes are Pill 136x40, Peek 300x132 and Expanded about 340-360x420. The source calls Peek 'the one users see most', not the smallest. | 'The Peek size (300x132), the one interviewers see most…' | v1, v3 |
| 🟡 Medium | 'The locked surface is the result that shipped.' | Nothing has shipped to users. There's no real-Meet end-to-end test. | Use 'locked' or 'the result I kept'. | v1 |
| 🟡 Medium | Figma frames and collaborator assets used as evidence. | CASE_STUDY_CONTEXT §0 says to check you're allowed to show the Figma design, not to name the collaborator's repo without consent, and to credit the Unsplash test portrait. | Show only frames verified as built in commit 2c1dc52. Credit the portrait. Keep the repo unnamed. | v1, v2, v3 |
| ⚪ Low | '47 passing tests' presented as proof. | Verified in README §Status. But this is the collaborator- and AI-built backend suite, not design work, and the count can change. | Keep it only as context for the one-card-per-answer rule. Re-check the count before publishing. | v2 |

### v2 · Teardown · rank 1 · 84/100

**Strengths:** D1-D8 are framed as choice, why and cost. 'Pill was later replaced by Figma's collapsed toolbar' shows a change of mind. · '§2 The product as built' gives the gate, the silence rule and the one-card limit. It shows product thinking beyond the UI. · The table that turns each failure into a rule is the most hireable thing in the set for an AI-era design role. · 'Trusting the silence' is identified as the riskiest untested assumption. That's strong judgment.

**Weaknesses:** It states that the 146.6° stroke angle came 'from the file'. The source says it came from screenshots. · It adds a motive ('see it fail') to the WebGL decision that the sources don't support. · The matrix labels the Sobel dome 'Kept'. · The TL;DR is about 150 words, and the best section (§6) is buried sixth.

**Key inline comments** (3 of 6; all of them are in the JSON)

- 🟠 High · `fact-check`
  > “The stroke angle (146.6°), padding and gaps (14 px / 8 px) and gradient stops came from the file, not from eyeballing.”

  Very likely wrong, and it's the example you use to prove the method changed. CASE_STUDY_CONTEXT's specific bullet says the 146.6° 'came from your gradient-handle screenshots' (its summary line is vaguer). Only the padding and gap came from get_metadata. A reviewer who checks one fact will check this one.

  **Fix:** 'Padding and gaps (14 px / 8 px) came from get_metadata, and the gradient stops from the file. The 146.6° stroke angle I read off the gradient handle myself.'

- 🟠 High · `fact-check`
  > “The WebGL panel was a call I made against the AI's own recommendation, because I wanted to see it fail on the real problem before I dropped it.”

  This motive is supplied after the fact. The sources show you asked for FluidGlass by name, repeatedly, and chose option B. The honest version is a better story: you overrode the AI, judged the result yourself and changed course on evidence.

  **Fix:** 'I overrode the AI's recommendation and chose the WebGL panel anyway. I wanted to judge it on the real problem. It failed twice, and I dropped it.'

- 🟠 High · `fact-check`
  > “(Sobel dome, per-channel displacement)”

  The Sobel/dome build (glassSurface.ts) was dismissed and superseded by the LogRocket surface, and it caused the Phase E fringing. Labeling this row 'Kept as the technique' makes the matrix contradict §8.

  **Fix:** Rename the row to 'SVG filter + backdrop-filter (the family; first built as a Sobel dome)' with the verdict 'Family kept, Sobel build superseded by the PNG recipe'.

### v3 · Essay · rank 2 · 82/100

**Strengths:** The title is a real quote that captures the whole project in three words. · 'A 3D scene can only refract what it's been given' is the clearest technical insight in the set, and it's attributed to the AI. · 'JPEG no, PNG yes' turns a debugging footnote into a lesson about re-testing absolute claims. · The credit is unambiguous: 'I didn't hand-build the filters… The engineering was done by an AI pair.'

**Weaknesses:** It repeats the 146.6° misattribution. · It repeats the 'see it fail' motive. · The opening italic quote combines several separate messages into one. · §IX on Foxpulse is a tangent about a draft brand.

**Key inline comments** (3 of 6; all of them are in the JSON)

- 🟠 High · `fact-check`
  > “The 146.6° stroke angle and the 14 px / 8 px spacing came out of the file, not out of guessing.”

  Probably half wrong. The spacing came from Figma metadata. The 146.6° came from your gradient-handle screenshots. It's a small detail, but it's offered as proof of a method change, so it has to be exact.

  **Fix:** 'The 14 px / 8 px spacing came out of the file's metadata, not out of guessing. The 146.6° angle I measured off the gradient handle.'

- 🟠 High · `fact-check`
  > “I chose that option anyway. I wanted to see it fail with my own eyes before giving it up.”

  The sources say you wanted to see it with your own eyes, not see it fail. Rewriting desire as a planned experiment is the kind of retro-fit an interviewer will probe.

  **Fix:** 'I chose that option anyway. I wanted to see it with my own eyes before trusting the warning.'

- 🟡 Medium · `fact-check`
  > “*I want distortion. Background distortion and edge reflection isn't there. I just want a real liquid glass effect rather than just a blur.*”

  Three separate messages are stitched into one italic quote. Your own lead-in says it came 'in different words', but the formatting presents it as a single utterance.

  **Fix:** Set them as three short quoted fragments: '*I want distortion.* / *…edge reflection isn't there.* / *…a real liquid glass effect rather than just a blur.*'

### v1 · Showcase · rank 3 · 80/100

**Strengths:** The meta table states the role and the AI and collaborator split before the reader asks. · The keep/cut table turns the IA decision into something you can see at a glance. · Showing the locked-parameter table as a spec is a clear signal of craft. · The Credits paragraph is the right model for every other project in the portfolio.

**Weaknesses:** The headline describes the product and has no tension. · The material table lists the Sobel SVG approach as 'Kept', but it was superseded. · 'Smallest size' and 'shipped' are imprecise in a way a technical reviewer will notice. · The TL;DR runs to about 120 words.

**Key inline comments** (3 of 6; all of them are in the JSON)

- 🟠 High · `fact-check`
  > “**SVG filter + `backdrop-filter`** | **Kept.**”

  Misleading. The Sobel/dome SVG build (glassSurface.ts) is listed in design-system.md as a dismissed alternative that was 'superseded'. What survived is the LogRocket PNG-feImage recipe, which is the same family. Two rows read as two winners.

  **Fix:** Merge rows 1 and 4: '**backdrop-filter + SVG displacement (LogRocket recipe, PNG maps)** | **Kept and locked.** My first Sobel-dome build was superseded.'

- 🟡 Medium · `hook`
  > “# A glass card that sits on top of a live interview”

  It's an accurate description with no tension. The other two versions open with a conflict ('cheap bet / expensive one', 'It isn't there'). This one opens with a spec.

  **Fix:** '# Help that doesn't cover the call' or keep the noun and add the stakes: '# A glass card over a live interview, and the four materials that failed first'

- 🟡 Medium · `fact-check`
  > “**The smallest size (Peek, 300×132) still looks flatter than the larger ones.**”

  Pill (136x40) is smaller. The source's point is that Peek is the size users see most, which is the reason it matters.

  **Fix:** '**The Peek size (300x132), the one interviewers see most, still looks flatter than the larger ones.**'

---

## 4. Shopify Floating Cart Widgets

**Winner: v2 · Teardown** · Ranking: v2 · Teardown → v1 · Showcase → v3 · Essay

| Rank | Draft | Overall | Verdict |
|:-:|---|:-:|---|
| 1 | v2 · Teardown | **84** | The strongest thinking of the three. The decision log, the trade-off map and the 'what it doesn't prove' column read like senior work. The headline is a lecture, §9 is padding, and it inherits the same authorship and 'variant 27' problems. |
| 2 | v1 · Showcase | **81** | The most homepage-ready version. The hook is punchy and the meta table and evidence plan are clear. The authorship line and the 'variant 27' claim would not survive a hiring manager who asks who made what. |
| 3 | v3 · Essay | **76** | The best prose of the three, with a great title and a real feel for motion and copy. It turns into a catalogue in the middle, it makes one timeline claim the sources don't support, and it is the hardest to skim on a homepage. |

**Hybrid recommendation**

> Build on v2's decision log (D1-D6), the five-tension trade-off map and the proof inventory with its 'what it doesn't prove' column. Replace v2's headline with v1's '21 cart widgets. One state machine.' and keep v1's meta table, TL;DR and the 'Five frames worth stopping on' block, which is the only real plan for visual proof. Add one narrative passage from v3 §IV ('Spend the animation budget on one moment'). Cut v2 §9 (it repeats D1, D4 and D5) and v3's catalogue bullets. Before publishing, rewrite the role line to separate Atul's research and direction from the AI-generated prototypes and library text, and remove the 'variant 27' claim.

**Fact-check flags**

| Severity | Claim | What the sources say | Fix | Drafts |
|---|---|---|---|---|
| 🟠 High | The pattern library lets someone 'build variant 27' / was written for the full set. | cart-widget-ux-pattern-library.md was compiled from '13 working prototypes', and §11 asks for output 'comparably rigorous to the 13 already built'. It came before Rounds 3-5 and V22-V26. | Say the library was written after the first 13 prototypes and was used as the brief for later rounds. | v1, v2, v3 |
| 🟠 High | 'My part': interaction design and 'the written pattern library'. | Both PROJECT_CONTEXT.md and the library are written as briefs 'so it can be handed directly to an AI tool'. The gallery credits only 'Atul's FigJam competitive research' by name. | Name the split: research, briefs, round direction and critique were Atul's. Prototype code and the library text were produced with an AI pair. | v1, v2 |
| 🟡 Medium | The nine storefronts were built 'to check whether they'd fit in a real theme'. | The PLP gallery calls them 'standalone product listing page concepts'. Only Harvest hosts widgets (the testbed). None is a Shopify theme. | Say that nine mock storefronts exist and one (Harvest) was wired as a 10-pattern testbed. | v1 |
| 🟡 Medium | 'Problem owner: A Shopify D2C store (the merchant)'. | The brief is self-initiated. No source names a client or merchant. | Label it 'Self-initiated brief. Hypothetical D2C merchant.' | v2 |
| 🟡 Medium | 'Before I drew anything, I wrote down the logic every version would share.' | The state machine is recorded as a convention in PROJECT_CONTEXT §4. No source dates it before the first prototype. | Drop the timeline claim: 'Every version shares the same logic.' | v3 |
| ⚪ Low | Currency of the testbed offer ladder. | The Harvest testbed runs in USD ($20 / $35 / $50 tiers). Everything else is in ₹. None of the variants state a wrong value, but a screenshot will show $. | Caption testbed media with its own tier values so readers aren't confused by the mixed currencies. | v1, v2, v3 |

### v2 · Teardown · rank 1 · 84/100

**Strengths:** D1-D6 each give a choice, a reason and a trade-off. D1's note that V13 tests the opposite framing is exactly the kind of detail a hiring manager looks for. · The five-tension trade-off map places every variant on an axis. It turns 26 prototypes into a design space. · The proof inventory pairs each artefact with what it doesn't prove. That's rare and credible. · The decision gates in §8 are ordered and falsifiable, including 'only report a lift with the sample size and the method'.

**Weaknesses:** The headline is 13 words of principle and doesn't name the product or the scale. · 'Problem owner: the merchant' implies a client. The brief was self-initiated. · Round 1's 'lesson' ('showed that new skins are cheap') is told in hindsight. The sources don't record it. · At about 2,000 words with nine sections, §9 repeats D1, D4 and D5 and should go.

**Key inline comments** (3 of 6; all of them are in the JSON)

- 🟠 High · `privacy-attribution`
  > “Competitive research, direction for each round, interaction design, the written pattern library”

  The 'Build method' row admits an AI workflow, but the role row still claims the interaction design and the library text outright. In a teardown that is otherwise careful about what's proven, this is the one unexamined claim.

  **Fix:** Split it into two rows: '**My part** | Research, briefs, round direction, critique, the rules' and '**AI pair** | Prototype code, library drafting from my rules'.

- 🟠 High · `fact-check`
  > “someone new can build variant 27 to the same standard”

  Same anachronism as v1. The library was compiled from 13 prototypes. The real proof that it works as a handoff is that Rounds 3-5 were built after it, so say that.

  **Fix:** 'What it proves: Rounds 3-5 and V22-V26 were briefed from it. What it doesn't prove: that someone new can match the quality without critique.'

- 🟡 Medium · `hook`
  > “# Separate the logic from the skin, and 21 prototypes become one system”

  It's correct, but it reads like a principle slide. It doesn't name the product and it uses 13 words. v1 makes the same point in six.

  **Fix:** '# 21 cart widgets, one state machine: a teardown'

### v1 · Showcase · rank 2 · 81/100

**Strengths:** The headline '21 cart widgets. One state machine.' names the scale and the idea in six words. · The TL;DR says up front that there is no AOV number and why. That is credible, not defensive. · 'Five frames worth stopping on' is the best evidence plan of the three versions, with a GIF or still mapped to each claim. · The rulebook section turns a spec into numbers a reviewer can check (150 ms, 600-800 ms, 44x44 px).

**Weaknesses:** The role line claims interaction design and the pattern library without saying they were made with an AI. · The pattern library is presented as written for 'variant 27'. It was compiled from 13 prototypes. · Section 04's thesis ('not a new colour') is contradicted by Round 1, which was about visual tone. · There are nine [EVIDENCE] placeholders and no real media yet. Without them, the showcase format is empty.

**Key inline comments** (3 of 6; all of them are in the JSON)

- 🟠 High · `privacy-attribution`
  > “Competitive research, direction for each round, interaction design, the written pattern library”

  This is the authorship ambiguity INDEX §3 warns about. The library opens by saying it was 'written as a spec so it can be handed directly to an AI tool', and PROJECT_CONTEXT exists 'to brief a fresh AI session'. Claiming 'interaction design' and 'the written pattern library' with no AI split invites the first interview question you can't answer cleanly.

  **Fix:** Replace the row with: '**My part** | The research board (15 apps), the brief and the question for each round, critique of every build, and the rules the library codifies. Prototype code and the library text were generated with an AI pair.'

- 🟠 High · `fact-check`
  > “I wrote the rules down as a spec that someone, or an AI tool, could use to build variant 27 without reading any of my earlier conversations”

  Anachronism. The library was compiled from '13 working prototypes' (§1, §7, §11), before Rounds 3-5 and V22-V26 existed. Saying 'variant 27' implies it was written after 26 and validated against them. It wasn't.

  **Fix:** 'I wrote the rules down after the first 13 prototypes, as a brief that a person or an AI tool could use to build the next variant without my chat history. Rounds 3-5 were built from it.'

- 🟠 High · `proof`
  > “`[EVIDENCE: a collection page with the widget at rest. Caption: the rule is that, at rest, the widget is about one nav bar tall.]`”

  This is the first of nine placeholders. A showcase story lives or dies on its media, and right now there's none. Publishing with even two missing slots will look unfinished.

  **Fix:** Produce three assets before anything else: the five-state strip of one prototype, the V12 and V16 GIFs, and a testbed swap GIF. Delete any placeholder you can't fill this week.

### v3 · Essay · rank 3 · 76/100

**Strengths:** 'Add ₹51 more' is a hook taken straight from the research, concrete and specific to the domain. · §I's Country Delight teardown shows how Atul reads an interface before he designs one. · §IV states the two-part celebration rule more clearly than any other version. · It credits the AI-built prototypes honestly ('an AI tool, which is how these prototypes were produced').

**Weaknesses:** §III-§V list variants bullet by bullet (V14-V18, V19-V26), so the essay reads like a gallery index. · 'Before I drew anything' makes a timeline claim no source supports. · It repeats the 'variant 27' anachronism. · There's throat-clearing and a few AI-sounding constructions.

**Key inline comments** (3 of 6; all of them are in the JSON)

- 🟠 High · `fact-check`
  > “Before I drew anything, I wrote down the logic every version would share:”

  The state machine is recorded as the 'core interaction model' in PROJECT_CONTEXT §4 and library §2, both written after 13 prototypes. Nothing dates it before the first drawing. If anyone pulls the chat history, this is the line they'll check.

  **Fix:** 'Every version shares the same logic:'

- 🟠 High · `fact-check`
  > “the pattern library, a spec written so that someone (or an AI tool, which is how these prototypes were produced) could build variant 27”

  The AI credit here is good. 'Variant 27' is still wrong: the spec was compiled from 13 prototypes.

  **Fix:** '…a spec, written after the first 13 prototypes, so that someone (or an AI tool, which is how these prototypes were produced) could build the next one…'

- 🟡 Medium · `ai-phrasing`
  > “It's a small strip with a lot of design in it.”

  This is a filler line that says the next sentence is going to be interesting. The next sentence already is.

  **Fix:** Delete it. Start the paragraph with 'It names a real product, gives a gap you can act on in rupees…'

---

## 5. Product Analytics Lab

**Winner: v3 · Essay** · Ranking: v3 · Essay → v2 · Teardown → v1 · Showcase

| Rank | Draft | Overall | Verdict |
|:-:|---|:-:|---|
| 1 | v3 · Essay | **79** | The best small-project write-up in the set. The title has a double meaning, the 'validator as editor' idea is genuinely insightful, and it keeps the repo private. It still discloses the service_role posture and never shows a single real problem. |
| 2 | v2 · Teardown | **76** | A crisp, well-argued set of decisions, and 'one user' as a design constraint is a smart framing. But it's an engineering teardown that publishes its own security posture, and its title tells a design reader this isn't design work. |
| 3 | v1 · Showcase | **66** | A tidy feature tour with a good title. It promises that 'what it leaves out' is the interesting part and then doesn't deliver, and it prints a repo name of unknown visibility. |

**Hybrid recommendation**

> Use v3 ('Show your working') as the base, since its title has a double meaning and its design rules are the clearest. Add v2's D2 and D3 (the schema contract and the validator as editor) as a compact two-row table, and one real screenshot of a case-study problem with its solution open. Remove the repo name (v1, v2) and the service_role and RLS-bypass detail (v2 D5, v3 §VI). Say why a designer built an analytics practice tool, which is what a hiring manager will ask. Use it as a lab tile.

**Fact-check flags**

| Severity | Claim | What the sources say | Fix | Drafts |
|---|---|---|---|---|
| 🟠 High | The repo is named: `Atul-Gang/analytics-lab`. | INDEX gives the repo but not its visibility. Both editor notes say to confirm before printing. Together with the architecture details, it points at a deployed single-passcode app. | Remove it unless the repo is public and you want it found. | v1, v2 |
| 🟠 High | It publishes that the deployed app uses the Supabase service_role key, which bypasses RLS, behind one passcode. | This is accurate per the README, but it documents the attack surface of a live personal app. The README tells the user to keep these values private. | Describe it in general terms ('single-user auth; would need real accounts and RLS for a second user') without naming the key mode. | v2, v3 |
| 🟡 Medium | 'I built' with no build method. | The sources don't say whether it was solo or AI-assisted. All three editor notes flag this. | Add one honest build line, matching how the other projects are credited. | v1, v2, v3 |
| 🟡 Medium | Spaced repetition targets 'the things I'm about to forget'. | The README documents only 'resurfacing schedule logic'. The algorithm isn't described. | 'A resurfacing schedule brings problems back over time.' | v1 |

### v3 · Essay · rank 1 · 79/100

**Strengths:** 'Show your working' works as both the product rule and the author's stance. · §IV's 'hard errors for broken data, warnings for taste' is a reusable principle. · It doesn't name the repo.

**Weaknesses:** §VI discloses the security posture. · There's no real problem shown, even though content quality is the claimed care. · There are a few AI-sounding clichés. · It doesn't say why a designer built this.

**Key inline comments** (3 of 5; all of them are in the JSON)

- 🟠 High · `privacy-attribution`
  > “The app runs entirely server-side and talks to Supabase with the `service_role` key, which bypasses row-level security.”

  Even without the repo name, this is a public description of a live app's weakest point.

  **Fix:** 'Access control is sized for one person: one passcode, no accounts. For two, that's the first thing I'd rebuild.'

- 🟡 Medium · `ai-phrasing`
  > “Designing for one person is strangely freeing.”

  'Strangely freeing' is a stock phrase. The next sentence is the real point.

  **Fix:** Delete it. Open with: 'When the audience is one person, every feature that only exists because other people exist can go.'

- 🟡 Medium · `proof`
  > “1. **`realWorldContext`**: the situation. A metric always belongs to a product, a team, a moment.”

  The essay argues that the care went into content quality, then never shows a single problem. One real example would prove the rule.

  **Fix:** After the three fields, embed one case-study problem (context, the question and the first lines of the solution) as a screenshot.

### v2 · Teardown · rank 2 · 76/100

**Strengths:** D2's 'quality rule written into the type system' is a strong, transferable idea. · D3 separates errors (broken data) from warnings (taste) clearly. · §5 'If it ever had a second user' shows judgment about scaling.

**Weaknesses:** It names the repo. · It publishes the service_role and RLS-bypass detail. · D7 isn't a decision. · The headline reads as backend work.

**Key inline comments** (3 of 5; all of them are in the JSON)

- 🟠 High · `privacy-attribution`
  > “`Atul-Gang/analytics-lab`, "Initial commit: Product Analytics Lab", 14 Sep 2026”

  The same exposure as v1, plus the commit message. Visibility is unconfirmed.

  **Fix:** '| **Started** | Sep 2026 |'

- 🟠 High · `privacy-attribution`
  > “*Trade-off:* the app runs entirely server-side with the Supabase `service_role` key, which bypasses row-level security.”

  Accurate, but on a public page next to a repo name it describes exactly how the deployed app is protected: one passcode in front of an RLS-bypassing key. That's a security disclosure, not a design point.

  **Fix:** '*Trade-off:* access control is sized for one person. A second user would need real accounts and row-level security.'

- 🟡 Medium · `hook`
  > “# Content in git, progress in Postgres, one passcode at the door”

  A good line for engineers. For a design hiring manager it signals a backend side quest. The design insight is the content contract.

  **Fix:** Keep it as the subtitle. Title: '# Every problem has to show its working'.

### v1 · Showcase · rank 3 · 66/100

**Strengths:** The title 'A practice gym… with one member' sets the scope in one line. · §02 states the content contract clearly. · It explicitly refuses to show learner metrics.

**Weaknesses:** The TL;DR's promise about what's left out isn't paid off. · It names the repo. · It overstates what the spaced-repetition logic does. · There's no build-method line.

**Key inline comments** (3 of 5; all of them are in the JSON)

- 🟠 High · `privacy-attribution`
  > “| **Repo** | `Atul-Gang/analytics-lab`, first commit 14 Sep 2026 |”

  The repo's visibility is unconfirmed (see the editor note), and it's the handle of a deployed single-passcode app. There's no portfolio benefit to printing it.

  **Fix:** '| **Built** | Sep 2026 |' and drop the repo name.

- 🟠 High · `craft`
  > “It's built for one person, so the interesting part is how much it deliberately leaves out.”

  The TL;DR sets this up as the thesis. The page then covers features and has one line on omissions at the end. The promise goes unpaid.

  **Fix:** Either bring in v3 §II ('What I didn't build') as section 01, or end the TL;DR at 'progress can sync across devices'.

- 🟡 Medium · `fact-check`
  > “A resurfacing schedule decides when to bring a problem back, so practice can go to the things I'm about to forget instead of the things I already know.”

  This claims behaviour the sources don't describe. The README only says that 'resurfacing schedule logic' exists.

  **Fix:** 'A resurfacing schedule brings problems back over time, so practice isn't just the next unseen question.'

---

## 6. Mascot Studio

**Winner: v3 · Essay** · Ranking: v3 · Essay → v2 · Teardown → v1 · Showcase

| Rank | Draft | Overall | Verdict |
|:-:|---|:-:|---|
| 1 | v3 · Essay | **71** | It finds the real design story (a fallback that fades, and an override that explains itself) and phrases it memorably. It opens by saying what isn't Atul's, never says what is, and makes the most pointed version of the Interact AI insinuation. |
| 2 | v2 · Teardown | **70** | The best explanation of the decisions: D2, D3 and D5 show the 'work around a library you don't control' story well. The role gap, a status-board aside that hints at an undocumented Interact AI link, and speculation inside a decision log hold it back. |
| 3 | v1 · Showcase | **64** | A clear, well-structured feature tour, but a feature tour isn't a case study. With no role line and an 'agent built this' section, the page credits everyone except Atul. |

**Hybrid recommendation**

> Use v3's narrative spine: §II on the mouth, §IV on Ice glass and the shadow rule, §V's protective defaults, and the lesson 'Fail by fading, not by floating', which should be the headline. Add v2's 'design surface, counted' table and v1's evidence slots (the 10-style grid and the mouth-tracking GIF). Replace v3's opening disclaimer with an explicit role line written as decisions ('I specified the mouth fallback, the Ice glass shadow rule and the light-body eye swap; a Cursor cloud agent wrote the code on top of mochiz-world'). Remove the status-board insinuation (v2 D4 note, v3 §III). Use it as a lab tile, not a homepage case study.

**Fact-check flags**

| Severity | Claim | What the sources say | Fix | Drafts |
|---|---|---|---|---|
| 🔴 Critical | Atul's role is missing. The only authorship statement credits the agent ('which wrote the code'). | INDEX §1.4: the backup README describes it as 'a rebuilt AI mascot designer' from a Cursor cloud-agent export. INDEX §3 says to frame authorship honestly. Nothing documents Atul's own decisions. | Add a role line naming the decisions Atul made. 'Which wrote the code' is an inference from 'cloud-agent export', so confirm it. | v1, v2, v3 |
| 🟠 High | The mood names 'read like status states' / 'sound… like a status board… I'll leave that as an observation.' | INDEX §3: 'Its relation to the Interact AI "3D mascot agent" (Sophia Template 3) is not documented. Don't claim a link.' The aside invites exactly that inference. | Delete it. List the moods without commentary. | v2, v3 |
| 🟡 Medium | The 22 shapes come from mochiz-world. | The README says the four built-in styles are the library's and that the character is a <mochi-bot>. It doesn't say the 22 shapes are library shapes, though it's likely. | Check against the library docs, or write 'the body and its four built-in render styles come from mochiz-world'. | v2, v3 |
| ⚪ Low | 'Probably why the versions are pinned' and the reason the eyes were chosen as the landmark. | Both are reasoning, not documented facts (the editor note admits this). | Make them decisions you own, or cut them. | v2 |

### v3 · Essay · rank 1 · 71/100

**Strengths:** 'Fail by fading, not by floating' is the most quotable design principle in the five small projects. · §IV links the shadow override to the hint text, which is a real interaction-design insight. · The title 'Finding the eyes' is specific and intriguing.

**Weaknesses:** The first section is a disclaimer, and no section states Atul's contribution. · §III's status-board aside breaks the do-not-use rule. · It self-grades in places ('that's the right call', 'feels considered').

**Key inline comments** (3 of 6; all of them are in the JSON)

- 🟠 High · `privacy-attribution`
  > “This comes first, because it matters most. The character isn't mine.”

  Leading with what isn't yours is honest, but the essay never says what is. The reader leaves thinking you contributed nothing.

  **Fix:** Open with both halves in two sentences: 'The character is mochiz-world's and the code is a Cursor agent's. The decisions in this essay, about what to add and when to hide it, are mine.'

- 🟠 High · `privacy-attribution`
  > “You might notice the mood names sound less like a cartoon and more like a status board: Thinking, Working, Waiting, Blocked, Done. I'll leave that as an observation.”

  This is a deliberate wink at the undocumented Interact AI agent link that INDEX says not to claim. 'I'll leave that as an observation' makes it worse.

  **Fix:** Delete both sentences.

- 🟡 Medium · `craft`
  > “The fallback is to fade, and that's the right call.”

  You're grading your own decision. The next two sentences already make the case.

  **Fix:** 'The fallback is to fade.'

### v2 · Teardown · rank 2 · 70/100

**Strengths:** D2 and D3 lay out the chain from 'can't modify the library' to 'add on top' to 'must locate the eyes'. · D5 groups the protective defaults into one design principle. · D6's 'an export that left out the added effects would undermine the whole tool' is a sharp line.

**Weaknesses:** There's no role line. The 'Authorship' row credits only the agent. · D4's note hints at an undocumented link. · There's speculation ('probably why') in a decision log. · The 'proof inventory' is npm scripts.

**Key inline comments** (3 of 5; all of them are in the JSON)

- 🔴 Critical · `privacy-attribution`
  > “| **Authorship** | Rebuilt using a Cursor cloud agent, which wrote the code. Private repo. |”

  A row called 'Authorship' that names only the agent. In a teardown of decisions, the reader has to ask whose decisions D1-D7 are.

  **Fix:** '| **Authorship** | Decisions and review: me. Code: a Cursor cloud agent. Character: mochiz-world (MIT) |'

- 🟠 High · `privacy-attribution`
  > “*Note:* the mood names (Thinking, Working, Waiting, Blocked, Done) read like status states. The page reports them as they are and doesn't guess what they're for.”

  Saying it 'doesn't guess' while pointing at the pattern is still a hint. INDEX forbids implying a link to the Interact AI mascot agent.

  **Fix:** Delete the note.

- 🟡 Medium · `fact-check`
  > “*Cost:* the studio is tied to a 0.x library, which is probably why the versions are pinned.”

  'Probably' in a decision log tells the reader the author doesn't know why the decision was made, which undercuts the whole format.

  **Fix:** '*Cost:* the studio depends on a 0.x library, so both it and Three.js are pinned to exact versions.'

### v1 · Showcase · rank 3 · 64/100

**Strengths:** The evidence slots are well chosen (the 10-style grid and the mouth-follow GIF). · §04 explains the mouth mechanism clearly. · The credit to mochiz-world is correct and prominent.

**Weaknesses:** There's no role statement anywhere. · 'Built by an agent, honestly' names the agent and never the human. · Much of the body is feature counts lifted from the README.

**Key inline comments** (3 of 5; all of them are in the JSON)

- 🔴 Critical · `privacy-attribution`
  > “| **How it was built** | Rebuilt using a Cursor cloud agent, which wrote the code. Private repo. |”

  This is the only authorship line, and it credits the agent. A hiring manager will read the whole page as 'Atul prompted a tool'. 'Which wrote the code' also goes further than the source, which only says it was a cloud-agent export.

  **Fix:** Add '| **My role** | Product brief, art direction, and the rules (mouth fallback, Ice glass shadow, light-body eyes); review of every build |' above it, and confirm the agent's share before printing 'wrote the code'.

- 🟠 High · `privacy-attribution`
  > “## Built by an agent, honestly”

  The heading foregrounds the agent, and the section lists what came from elsewhere without saying what you decided. Honest framing means stating both halves.

  **Fix:** '## What I decided, and what the agent built', with two short lists.

- 🟡 Medium · `craft`
  > “There are eight presets to start from, plus a name field, all 22 shapes (each with an icon taken from its real silhouette), 18 palette colours and any custom hex.”

  This is README copy turned into prose. Counting features isn't showing them, and it buries the one design decision in the paragraph (black eyes on light bodies).

  **Fix:** Lead with the decision: 'Light bodies like cream switch to black eyes, so the face never disappears.' Put the counts in a caption under the shape-picker image.

---

## 7. Gradient Builder (Gradient Studio)

**Winner: v2 · Teardown** · Ranking: v2 · Teardown → v3 · Essay → v1 · Showcase

| Rank | Draft | Overall | Verdict |
|:-:|---|:-:|---|
| 1 | v2 · Teardown | **66** | The most honest and best-structured version of the three, and it says outright that it comes from a README and a package.json. That's also its ceiling: it's code-reading, not a design case study. One gain claim contradicts its own cost and 'not proven' lines. |
| 2 | v3 · Essay | **61** | It has the best lines of the three ('just a screensaver', the thumbnail-restraint passage), but it spends its biggest section auditing its own README, which tells a hiring manager about copy hygiene rather than design. |
| 3 | v1 · Showcase | **57** | A thin showcase built on two files. It contradicts itself on renderer parity and says nothing about who made it. Not publishable as is. |

**Hybrid recommendation**

> Don't publish any version until two facts are confirmed: whether this was personal or Interact AI work (it sits in the Intercact AI folder), and what Atul's role was. If it is cleared, make a short lab card of about 300 words, not a case study. Use v3's line 'A gradient you can't take out of the tool is just a screensaver' as the hook, v2's D1 (wrap the engine), D4 (render only visible thumbnails) and D5 (export as code) as the three decisions, one looping hero capture, and v2's 'Not proven' list cut to one line. Drop v3 §IV (the README audit), v2 D7 and every claim that the gallery, editor and export look identical.

**Fact-check flags**

| Severity | Claim | What the sources say | Fix | Drafts |
|---|---|---|---|---|
| 🔴 Critical | Tagged `SIDE PROJECT`. | INDEX §1.3 and §3: 'it lives inside the Intercact AI folder, and no file states outright whether it was personal or company work.' All three editor notes ask for confirmation, but the published tag already decides it. | Hold until confirmed. If it was company work, it can't appear as a side project. | v1, v2, v3 |
| 🔴 Critical | Authorship and role are not stated anywhere in the body. | The sources contain no role, build method or collaborators. Every version admits this only in an HTML comment. | Add a role or build-method row before publishing, or don't publish. | v1, v2, v3 |
| 🟠 High | The same shader renders in the gallery, the editor 'and the export'. | The README says shader-render.tsx is the 'unified shader renderer', but static-thumb.tsx is a 'CSS fallback for tiny thumbnails' and export.ts is 'React/CSS/JSON codegen'. v2's own 'Not proven #4' says round-trip parity is untested. | Limit the claim to 'one renderer for the gallery and the editor', and state that export parity is untested. | v1, v2 |
| 🟡 Medium | 'pinned at a 0.0.x version (^0.0.61), so updates can break things'. | In package.json, ^0.0.61 resolves only to 0.0.61, so it is effectively pinned. The risk is manual upgrades of a pre-1.0 API, not surprise breakage. | '…a pre-1.0 library (0.0.61), so every upgrade is manual and may change the output.' | v2 |
| 🟡 Medium | 'You pick one and keep tuning it' (a preset-to-Studio flow). | The README lists the files only. A handoff from a template to the Studio is plausible but isn't documented. | Check it in the running app and capture it, or say 'start from a preset'. | v1 |

### v2 · Teardown · rank 1 · 66/100

**Strengths:** D4 (gating WebGL contexts by visibility) has a clear gain and cost. · The 'Not proven' list is specific, including export round-trips and a definition of 'benchmarked'. · The next gates are measurable (a frame-cost budget on a reference device).

**Weaknesses:** D3's gain line contradicts D4's cost and 'Not proven #4'. · D1's 'pinned… so updates can break' reasoning is backwards. · D7 inflates one dependency bump into a principle. · There is no role and no visual.

**Key inline comments** (3 of 5; all of them are in the JSON)

- 🔴 Critical · `privacy-attribution`
  > “`SIDE PROJECT` · `PRODUCT TEARDOWN` · `DESIGN TOOLING` · `WEBGL` · `v0.1 · NOT LAUNCHED`”

  The same provenance problem as v1. A teardown that is careful about every other claim shouldn't open by asserting the one INDEX says is unknown.

  **Fix:** Hold until confirmed. If it was company work, this project can't be in the side-projects set.

- 🟠 High · `fact-check`
  > “*Gain:* what you see in the gallery is what the editor shows and what the export reproduces.”

  Three paragraphs later D4 says tiny thumbnails 'show an approximation', and 'Not proven #4' says export parity is unchecked. The page contradicts itself.

  **Fix:** '*Gain:* live gallery tiles and the editor share one rendering path. Export parity is untested (see Not proven).'

- 🟡 Medium · `fact-check`
  > “*Cost:* the look of the output depends on that library, which is pinned at a 0.0.x version (`^0.0.61`), so updates can break things.”

  In semver, ^0.0.61 allows only 0.0.61, so nothing updates by itself. The real cost is that every upgrade of a pre-1.0 API is manual and can change the look.

  **Fix:** '*Cost:* the output depends on a pre-1.0 library (0.0.61). Every upgrade is manual and can change how presets render.'

### v3 · Essay · rank 2 · 61/100

**Strengths:** 'A gradient you can't take out of the tool is just a screensaver' is the hook this project needs. · §III frames the thumbnail strategy as restraint, which is the right lens. · It's honest about what hasn't happened.

**Weaknesses:** §IV, a README audit, is the longest substantive section. · It's defensive in places ('None of this is embarrassing'). · It has the same provenance tag and the same missing role.

**Key inline comments** (3 of 6; all of them are in the JSON)

- 🔴 Critical · `privacy-attribution`
  > “`BUILD LOG` · `SIDE PROJECT` · `WEBGL` · `v0.1`”

  A provenance claim that hasn't been confirmed, like v1 and v2.

  **Fix:** Hold. If it's confirmed as personal, add the date and context to the tag row.

- 🟠 High · `structure`
  > “## IV. The words that need taking back”

  The most developed section of a portfolio essay is spent correcting your own README ('benchmarked', the brand names, Next 15 vs 16). It shows integrity, but it puts the project's weakest material in the spotlight and teaches the reader nothing about design.

  **Fix:** Fix the README in the repo. On the page, keep one sentence: 'The README promised more than the repo proves, so this page claims only 19 presets.'

- 🟡 Medium · `ai-phrasing`
  > “I like both versions. The pitch says what it should feel like. The folder says what it is.”

  A tidy antithesis that sounds like AI-written prose. 'I like both versions' adds nothing.

  **Fix:** Cut it to: 'The pitch is the feeling. The folder is the fact. This page describes the folder.'

### v1 · Showcase · rank 3 · 57/100

**Strengths:** It cuts 'benchmarked' down to '19 presets' and explains why. · The IntersectionObserver thumbnail detail is a genuine and specific engineering-meets-UX decision. · It doesn't name the brands from the README's marketing line.

**Weaknesses:** There's no role, method or collaborator line, so the reader can't tell what Atul did. · §02 says tiny thumbnails are a CSS fallback, and §03 says everything looks the same. · The '…and the export' parity claim is unverified, and v2 admits it is untested. · The 'SIDE PROJECT' tag decides an open question about provenance.

**Key inline comments** (4 of 6; all of them are in the JSON)

- 🔴 Critical · `privacy-attribution`
  > “`SIDE PROJECT` · `DESIGN TOOL` · `WEBGL` · `v0.1 · NOT LAUNCHED`”

  The first token on the page asserts something INDEX says is unknown. The repo sits in the Intercact AI folder. If it was company work, this tag misrepresents it publicly.

  **Fix:** Don't publish until it's confirmed. If it's confirmed as personal, keep the tag and add the date and context ('weekend build, Apr 2026').

- 🔴 Critical · `privacy-attribution`
  > “**Gradient Studio** (the repo folder is called Gradient Builder). It's a small web tool for creating GPU-rendered motion gradients”

  The intro and meta table never say who built it or how. In a portfolio, a project with no role line reads as either 'not mine' or 'hiding something'.

  **Fix:** Add a meta row: '| **My role** | … | **Built with** | … |'. If you can't fill it truthfully, archive the project.

- 🟠 High · `fact-check`
  > “`components/shader-render.tsx` is the single renderer, so a preset looks the same on its gallery tile as it does in the editor.”

  This contradicts §02 on the same page: tiny thumbnails use static-thumb, a CSS fallback, so they don't render the shader. Parity has also never been checked.

  **Fix:** '…the single renderer for live tiles and the editor. The smallest thumbnails use a CSS stand-in instead.'

- 🟠 High · `fact-check`
  > “### The same shader in the gallery, the editor and the export”

  The export is code generation to React, CSS and JSON. A CSS export isn't 'the same shader', and no one has round-tripped it.

  **Fix:** '### One renderer for the gallery and the editor'

---

*Generated from `critique-side-projects.json`. That file holds every inline comment for all 15 drafts.*
