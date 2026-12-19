`SIDE PROJECT` · `E-COMMERCE` · `INTERACTION DESIGN` · `EXPLORATION · NOT SHIPPED`

# 21 cart widgets. One state machine.

**Shopify Floating Cart Widgets.** Quick-commerce apps keep the cart on screen and tell you what one more item gets you. I wanted to see what that would look like on a Shopify D2C store.

| | |
|---|---|
| **What** | A floating cart and offer widget for mobile Shopify storefronts |
| **My part** | Competitive research, direction for each round, interaction design, the written pattern library |
| **How it was built** | Single-file HTML/CSS/JS mobile prototypes, made in an AI-assisted workflow |
| **What exists** | 21 prototypes in 5 rounds (the original set) · 5 later variants, V22–V26 · 9 host storefront concepts · a 10-pattern widget testbed · a pattern library spec |
| **Status** | Static prototypes. Not shipped and not tested with shoppers. |

> **TL;DR.** A D2C store loses money on orders below a certain value, and shoppers scroll right past the offers that would get them over it. My bet was a cart widget that stays on screen and always says, by name, what the next reward is. I built 21 interactive prototypes in five rounds, all running the same five-state logic, then built fake storefronts to check whether they'd fit in a real theme. **There's no AOV number here because I haven't tested anything with shoppers.** What I do have is a design space you can click through and a written rulebook for building the next variant.

---

## 01 · The leak
### Small orders lose money, and the offers that would fix them go unnoticed

There are two problems here. Shipping, platform fees and operating costs mean the store only makes money above a minimum order value. Separately, shoppers don't notice active offers while they browse, and nothing about the experience makes them want to add one more thing.

Blinkit and Zepto already handle a version of this with a cart that never leaves the screen. So the brief was to bring that to Shopify: **one persistent element** on collection pages, product pages and the cart that works as the cart summary, the offer indicator, the progress tracker and the way into checkout.

`[EVIDENCE: a collection page with the widget at rest. Caption: the rule is that, at rest, the widget is about one nav bar tall.]`

---

## 02 · The research
### The best apps all say the reward's name

I put a FigJam board together with screenshots from Blinkit, BigBasket, Swiggy, Swiggy Bistro, Zomato, EatClub, Myntra, Zepto, Flipkart, Flipkart Minutes, Country Delight and District, plus existing Shopify AOV apps, Dribbble and Mobbin. Two findings shaped every round after that:

- **Name the reward.** Swiggy Bistro doesn't promise "a reward". It offers a free Triple Chocolate Mousse if you add ₹150 more. Country Delight's banner says *"Shop for ₹51 more to avail Clove (Laung) AT 50% OFF"*, and once you get there it turns green.
- **Celebrate somewhere else.** BigBasket and Country Delight show the "you unlocked it" moment in its own element, apart from the cart bar.

`[EVIDENCE: a crop of the research board, showing 4 cart bars side by side. Caption: in every one, the reward has a name.]`

---

## 03 · The spine
### Every visual style runs the same five states

```
EMPTY  →  BUILDING  →  THRESHOLD CROSSED  →  MET  →  CHECKOUT
 quiet     "add ₹X        confetti + a          CTA       native Shopify
           more for        permanent change     becomes   checkout (simulated
           <reward>"                            Checkout  in the prototypes)
```

The **threshold crossed** state gets the biggest animation budget. It also has to leave something permanent behind: the CTA changes colour and label, and the progress bar locks at 100%. That way a shopper who missed the confetti still sees that something changed.

`[EVIDENCE: a 5-frame strip of one prototype moving through all five states.]`

---

## 04 · Five rounds
### Each round tested a new question, not a new colour

| Round | The question | Prototypes |
|---|---|---|
| **1 · Visual language** | How wide can the tone range go on one free-shipping threshold? | V1 QuickAdd Pill · V2 Orbit Bubble · V3 Luxe Ribbon · V4 Neo Glass Dock · V5 Split Morph Bar |
| **2 · Research-driven** | What happens if each prototype targets a gap from the research? | V6 Unlock Banner Stack · V7 XP Reward Ladder · V8 BOGO Stepper · V9 Offer Checklist Dock · V10 Nav-Docked Badge · V11 Auto-Peek Pill · V12 Mystery Vault Scratch Card · V13 Live Savings Ticker |
| **3 · Gamified progress** | With cross-sell removed, how many ways can progress be shown? | V14 Treasure Trail · V15 Potion Fill Jar · V16 Rocket Launch Gauge · V17 Sprout to Bloom · V18 Comet Ring |
| **4 · Apple-like restraint** | Can a near-monochrome widget still pay off? | V19 Closable Banner + Ring Transfer · V20 Scroll-Aware Banner |
| **5 · Structural** | What if the banner docks to the nav and the cart button shows what's in the cart? | V21 Nav-Docked Banner + Thumbnail Stack FAB |

**Five frames worth stopping on**

- **V12 · Mystery Vault.** Reaching the threshold unlocks a real scratch card: you erase a canvas overlay with your finger to see a mystery discount.
  `[EVIDENCE: GIF of the scratch card being revealed.]`
- **V16 · Rocket Launch Gauge.** A vertical fuel gauge fills up, and at the threshold the rocket actually launches off screen with a star trail.
  `[EVIDENCE: GIF from the last add-to-cart to the launch.]`
- **V10 · Nav-Docked Badge.** The cart sits inside the bottom nav's Cart tab as a progress ring, which avoids the risk of colliding with the nav.
  `[EVIDENCE: still image, with the ring circled.]`
- **V19 · Ring Transfer.** If you close the banner, progress moves to a ring around the cart button. When a threshold unlocks, the banner comes back to announce it.
  `[EVIDENCE: 3 frames: banner open, banner closed with the ring, banner back on unlock.]`
- **V21 · Thumbnail Stack.** The cart button shows up to three overlapping thumbnails of the most recent items added, so it works like a small receipt.
  `[EVIDENCE: close-up of the button after 1, 2 and 3 adds.]`

One refinement came out of Round 3. In V14–V18, the CTA now changes to **Checkout** a moment after the unlock celebration. Before, it stayed on "View Cart" indefinitely.

---

## 05 · After the first 21
### Then I put them in stores that look real

**Five later variants** added new mechanics on top of the spend threshold: **V22 Combo Chain Pill** (adding items back to back builds a combo, and hitting x3 earns a bonus), **V23 Aura Edge** (progress is a glow along the bottom edge of the screen), **V24 Happy Hour Rush** (beat a countdown to lock in 15% off), **V25 Cart Buddy** (a mascot you feed with every item you add) and **V26 Vault Slide** (a locked bar that rattles, pops open at the threshold and becomes slide-to-checkout).

**Nine host storefronts.** These are mobile product listing pages across beauty, apparel and food (Aurél, Glowbee, Dermata, Noir/8, Maison Luz, Surge, Terra & Co, Zipp, Harvest). Some have a bottom nav and some don't. A widget only counts as working if it works inside a store.

**One testbed.** On the Harvest store, a test panel swaps **10 AOV widget patterns** into the same page, including a pill, an offer banner, an expandable bottom widget, a draggable bubble, a recommendation pill and a nav-docked free-shipping bar. It runs a three-tier offer ladder and has a reset button.

`[EVIDENCE: the 9-storefront gallery grid, plus a GIF of the testbed swapping widgets.]`

---

## 06 · The rulebook
### The pattern library will outlast the prototypes

I wrote the rules down as a spec that someone, or an AI tool, could use to build variant 27 without reading any of my earlier conversations:

- **Footprint:** at rest, no taller than about one nav bar.
- **Glanceability:** item count, distance to the reward and the next action all readable in under a second.
- **Friction:** one tap to see the cart, and at most two taps to checkout once the threshold is met.
- **Nav-awareness:** check every layout against three theme setups: an always-visible bottom nav, a bottom nav that hides on scroll, and no nav at all.
- **Motion:** 150 ms press feedback, 600–800 ms progress fill, 1.6–2.2 s confetti, 44×44 px minimum touch targets, 500–600 ms debounce on scroll.
- **Copy:** name the reward, state the gap as a number, and make the celebration say what changed ("Free shipping unlocked", not "Congratulations!").

`[EVIDENCE: the brief-template section of the library, shown as a card.]`

---

## 07 · What this isn't
### No winner, no numbers and no merchant side, yet

- **No user testing and no quantitative validation.** No pattern has been measured against AOV or conversion.
- **No accessibility audit.** There's been no contrast, keyboard or screen-reader pass on any variant.
- **No merchant/admin experience.** How a store owner would set thresholds, offers or styling hasn't been designed.
- **No real Shopify integration.** Everything is a static mock-up. Checkout is a toast.
- **No single variant was chosen.** All of them are exploration, not a shortlist.

---

## 08 · Next
### What I'd test first

1. Install the nav-safe candidates (V10, V19/V20, V21) on a real theme in all three nav setups.
2. Run a moderated test: do shoppers notice and understand a named reward faster than a generic one?
3. Run an A/B test on AOV against a baseline set in advance before claiming any lift.
4. Do an accessibility pass, starting with the motion-heavy variants.
5. Prototype the merchant configuration flow, because every rule above has to make sense to a non-technical store owner.

*Twenty-one ways to say "add ₹X more". The prototypes can't pick the right one. Real shoppers have to.*

<!--
Editor notes (not rendered). Before publishing, confirm:
- Role line and the AI-assisted build credit. Who wrote which parts (research board, round direction, prototypes, library)?
- Year and duration, if you want them in the meta table. Neither appears in the source files.
- Do not add Figma/FigJam links or local file paths. Host prototype media on your own site.
-->
