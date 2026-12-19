`SIDE PROJECT` · `PRODUCT TEARDOWN` · `SHOPIFY D2C` · `AOV` · `EXPLORATION · NOT SHIPPED`

# Separate the logic from the skin, and 21 prototypes become one system

**Shopify Floating Cart Widgets: a builder's teardown.** This covers the bet, the constraints that shaped the architecture, the decisions I made, and what five rounds of prototyping did and didn't prove.

| Field | |
|---|---|
| **Problem owner** | A Shopify D2C store (the merchant), selling to shoppers on mobile |
| **My part** | Competitive research, direction for each round, interaction design, the written pattern library |
| **Build method** | Single-file HTML/CSS/JS prototypes made in an AI-assisted workflow. No framework, no build step, no backend. |
| **Scope shipped** | None. Shopper-facing prototypes only. |
| **Artefacts** | 21 prototypes in 5 rounds (the original set) · later variants V22–V26 · 9 host storefront concepts · a 10-pattern testbed · a pattern library spec |
| **Validation** | None yet: no user testing, no quantitative data, no accessibility audit |

> **TL;DR.** The bet: a persistent cart widget that names the next reward will get shoppers to add the item that tips an order into profit. I didn't start from screens. I treated the widget as **a five-state machine with swappable skins**, which meant each round of prototypes could test one variable while the logic stayed the same. That produced 21 comparable prototypes, five later mechanics, nine host stores to test fit, and a spec that generalises. What it hasn't produced is evidence about AOV. This teardown separates what was decided from what is still a hypothesis.

---

## 1 · The bet
### Close the gap between "almost worth shipping" and "worth shipping"

There are two linked problems. **For the merchant:** below a minimum order value, shipping, platform fees and operating costs eat the margin. **For the shopper:** active offers go unnoticed while browsing, and nothing in the experience pushes them to add one more thing.

The proposed fix comes from quick-commerce apps like Zepto and Blinkit: a cart element that stays visible on collection pages, product pages and the cart, and does four jobs at once. It's a cart summary, an offer indicator, a progress tracker and the entry point to checkout.

**Stated as a hypothesis:** if the widget names the specific reward and the exact gap, more orders will clear the threshold. That's still a hypothesis. The problem statement in the source material is qualitative. There's no baseline AOV and no target lift.

---

## 2 · Constraints
### The hard constraint was structural, not visual

| Constraint | Where it comes from | What it changed in the design |
|---|---|---|
| Mobile screen space is scarce | The brief | At rest, the widget takes up at most about one nav bar's worth of height. Anything bigger is an expanded state. |
| Offer types are many and varied | The offer taxonomy (9 categories: cart, product, collection, payment method, campaign, customer segment, time, personalisation, inventory) | An offer data model built to generalise: id, type, threshold or condition, reward description, progress value |
| Every Shopify theme has different mobile chrome | Theme variety (bottom navs that hide, bottom navs that don't, existing chat FABs) | Every layout has to pass three nav setups. A design that only works with no nav is incomplete. |
| A non-technical merchant will configure it later | The second persona, which is in scope but not yet designed | Every offer rule and visual system has to be simple enough to explain in plain language |
| Checkout belongs to Shopify | The brief | Once the threshold is met, the widget opens native Shopify checkout. It doesn't replace it. |

---

## 3 · Architecture decisions
### Six calls that hold the 21 prototypes together

**D1 · One state machine, many skins.**
Every prototype runs empty → building → threshold crossed → met → checkout, driven by a single progress value. Each file uses the same small vanilla-JS cart model (`cart`, `total()`, `count()`, `renderAll()`).
*Why:* it lets visual and mechanic changes be compared without the logic changing underneath them.
*Trade-off:* it commits every variant to threshold framing. V13 Live Savings Ticker is the deliberate test of the opposite framing: it leads with "You're saving ₹X" instead of the gap.

**D2 · Model the full offer taxonomy, prototype a narrow part of it.**
The data model covers nine offer categories. The pixels mostly show cart-level spend thresholds, plus item-count (V8 BOGO Stepper), multi-tier ladders (V2, V7), a multi-offer checklist (V9) and a time-based mechanic (V24).
*Trade-off:* broad on paper and narrow in the prototypes. Payment-method and customer-segment offers are modelled but never shown.

**D3 · With several offers open, show the closest one by default.**
The spec recommends surfacing the offer with the smallest remaining gap, because it's the most achievable.
*Risk:* this hasn't been validated. A bigger reward that's further away could get buried.

**D4 · Separate the celebration from the summary.**
Following BigBasket and Country Delight, V6 puts "you unlocked X" in its own element above a minimal cart bar. Across all variants, crossing a threshold has to include **a temporary effect** (confetti, a toast or a reveal) **plus a permanent state change** (CTA label and colour, progress locked at 100%).
*Why:* the animation is easy to miss. The state change isn't.

**D5 · Treat nav collision as pass/fail.**
Several prototypes address this directly: V10 (the cart lives inside the nav's Cart tab), V11 (shrinks while scrolling and comes back about 600 ms after scrolling stops), V20 (tucks away on scroll-down), V21 (docks flush to the nav), and the testbed's flush-docked Free Shipping Nav Bar.

**D6 · Name the reward, quantify the gap, and use different verbs before and after the threshold.**
"Add ₹51 more" instead of "You're close". Before the threshold, the copy talks about adding. After it, the copy talks about finishing. A celebration says what changed ("Free shipping unlocked"), not "Congratulations!".

---

## 4 · Five rounds as a set of bets
### Each round held most variables fixed and changed one on purpose

| Round | Variable under test | Held constant | Output | What it changed for the next round |
|---|---|---|---|---|
| **1 · Visual language** | Tone and visual identity | One free-shipping ₹ threshold | V1–V5 (playful, gamified, quiet-luxury, dark glass, functional) | Showed that new skins are cheap. Round 2 stopped making skins and worked from research gaps instead. |
| **2 · Research-driven** | Interaction mechanism | The state machine | V6–V13: detached unlock banner, XP ladder, BOGO stepper, offer checklist, nav-docked badge, auto-peek, scratch card, savings ticker | The library records that "pill plus progress bar" had already been explored three ways (V1, V5, V11). From then on, variety had to come from a different mechanism. |
| **3 · Gamified progress** | How progress itself is shown | PLP only, one CTA, **no cross-sell** | V14–V18: trail, jar, rocket, sprout, comet ring | The one documented interaction refinement: the CTA now changes to "Checkout" a moment after the unlock celebration, instead of staying on "View Cart". |
| **4 · Apple-like** | How the banner is dismissed | Palette (Inter, `#1D1D1F` / `#F5F5F7` / `#0071E3` / `#34C759`), shimmer on progress, confetti on unlock, hidden until the first add | V19 closed by the user (progress moves to a ring) vs V20 tucked away by scroll | A controlled pair: the two differ only in their dismissal model. |
| **5 · Structural** | Where the banner sits, and what the FAB shows | Round 4's visual language | V21: banner docked to the nav, permanent; FAB shows up to 3 recent thumbnails | It turned the cart button into a receipt. |
| **Later set** | New mechanics on top of the threshold | The core states | V22 combo streak · V23 zero-footprint edge aura · V24 countdown-locked discount · V25 mascot · V26 vault that becomes slide-to-checkout | Pushed into streaks, time pressure and character. |

The Desktop copies of some earlier variants (2, 3, 6, 13, 21) differ from the originals, which shows those files kept being worked on after the first handoff.

---

## 5 · The trade-off map
### Every variant sits somewhere on five tensions

| Tension | One end | Middle | Other end |
|---|---|---|---|
| **Footprint vs visibility** | V23 Aura Edge: progress is the edge of the screen | V11 Auto-Peek: shrinks while you scroll | V9 Offer Checklist Dock: expands into every active offer |
| **Delight vs noise** | V3 Luxe Ribbon: slow fades, a hairline track, no bounce or confetti | V19/V20: restrained palette, still confetti | V12 scratch card, V16 rocket launch |
| **User control vs persistence** | V19: the shopper closes it | V20: scroll decides | V21: docked and permanent, no close |
| **Gap framing vs value framing** | Most variants: "Add ₹X more" | V5: a cross-sell tray with one-tap adds toward the gap | V13: "You're saving ₹X" |
| **Float vs integrate** | V2 Orbit Bubble: draggable chat-head | V21: floats just above the nav | V10: lives inside the nav tab |

The library's motion spec is how delight stays under control. Spring easing (`cubic-bezier(.22, 1, .36, 1)`) is for progress fills, a bouncier curve is reserved for pop moments, and plain easing is for anything that only moves position. Motion marks state changes. It shouldn't replay on every re-render.

---

## 6 · Proof inventory
### Everything here can be opened and clicked

| Artefact | What it proves | What it doesn't prove |
|---|---|---|
| 21 original prototypes plus a gallery grouped by round | The state machine holds across five rounds of different visual languages and mechanics; add-to-cart, live progress and celebration all run | That any of them lifts AOV |
| Later variants V22–V26 plus a viewer with resizable width and height | The model holds up when new mechanics are added | Shopper preference |
| 9 host storefront PLPs (beauty, apparel, food; with and without a bottom nav) | The widget can be judged in context, not alone | Fit with a real Shopify theme |
| Harvest testbed: 10 patterns swapped live into one store, a shared cart engine, 3 offer tiers, reset | Side-by-side comparison on identical content | Behaviour of real users |
| Pattern library (12 sections, including a brief template) | The system can be passed on: someone new can build variant 27 to the same standard | — |

---

## 7 · Not proven
### The risks I'd raise in my own review

1. **Behaviour.** There's no user testing or quantitative validation against AOV or conversion. Every pattern is a hypothesis.
2. **Accessibility.** No contrast, keyboard or screen-reader audit has been done on any variant. The testbed has a reduced-motion rule and focus styles, but that isn't an audit.
3. **The merchant side.** The admin and configuration experience hasn't been designed or prototyped. Some mechanics, like combos, countdowns and mascots, may be hard to explain to a merchant.
4. **Integration.** There's no Liquid, App Bridge or real cart API. Checkout is simulated with a toast.
5. **Decision.** No variant or combination has been chosen. All of them are exploration.

---

## 8 · If this moved to build
### Decision gates, in order

1. **Fit gate:** install the nav-safe candidates (V10, V19/V20, V21, the flush nav bar) on a real theme in all three nav setups. Drop anything that collides.
2. **Comprehension gate:** run a moderated test of named-reward copy against generic copy, and gap framing against savings framing (V13).
3. **Outcome gate:** run an A/B test on AOV and threshold-clear rate with a baseline and timeframe set in advance. Only report a lift with the sample size and the method.
4. **Accessibility gate:** audit before any beta, starting with the variants that rely on drag or scratch gestures.
5. **Merchant gate:** prototype the configuration flow for thresholds, offers and look, and cut any mechanic a merchant can't set up alone.

---

## 9 · What I'd tell a team building one

- **Build the state machine before you design any pixels.** Once the logic is fixed, the visual exploration costs very little and every variant can be compared with the others.
- **Your hardest constraint is the host page.** Design against three nav setups from the start, not at the end.
- **Spend most of the motion budget on one moment, and make sure it leaves a permanent change.**
- **Write the spec while you explore.** The library is the most reusable thing this project produced.

<!--
Editor notes (not rendered). Before publishing, confirm:
- The role and AI-assisted build credit split (research board, round direction, prototype generation, library authorship).
- Year/duration if wanted. They aren't in the source files.
- Prototype counts: 21 = the original 5-round set; V22–V26 = later Desktop variants; 10 = the testbed patterns. Keep the set label if you edit a count.
- No Figma/FigJam links or local paths. Embed prototype media from your own hosting.
-->
