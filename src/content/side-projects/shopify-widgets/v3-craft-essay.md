`BUILD LOG` · `SIDE PROJECT` · `MOTION & MICROCOPY` · `EXPLORATION · NOT SHIPPED`

# Add ₹51 more

*A build log about floating cart widgets, spending the whole animation budget on one moment, and why I didn't pick a winner.*

> **The short version.** I set out to design a cart widget for Shopify D2C stores that makes adding one more item feel worth it. It turned into 21 prototypes over five rounds, five later variants, nine fake storefronts, a testbed and a rulebook. None of it has been tested with shoppers, and I didn't choose a final design. This essay covers what I learned about the craft anyway.

---

## I. A cart widget is a state machine in a costume

Look at the research board for long enough and one banner explains the whole project. Country Delight puts a sticky blue strip right above the main button: *Shop for ₹51 more to avail Clove (Laung) AT 50% OFF.* When you reach the threshold, it turns green and says the clove is unlocked.

It's a small strip with a lot of design in it. It names a real product, gives a gap you can act on in rupees, and flips state once you get there. It also sits apart from the cart bar, so the good news has its own space.

The problem behind it is less charming. A D2C store loses money on orders below a certain value, because shipping, platform fees and operations eat the margin. Meanwhile shoppers scroll past the offers that would fix it. Quick-commerce apps like Blinkit and Zepto get around this with a cart that never leaves the screen. I wanted to see that on a Shopify store's collection pages, product pages and cart.

Before I drew anything, I wrote down the logic every version would share:

**empty → building → threshold crossed → met → checkout.**

Everything after that was a costume on top of those five states.

---

## II. Skins are cheap

Round 1 made five costumes for a single free-shipping threshold. **QuickAdd Pill** was quick-commerce orange in Rubik. **Orbit Bubble** was a draggable chat-head with a radial ring. **Luxe Ribbon** was gold on charcoal in Cormorant Garamond, with no bounce or confetti at all. **Neo Glass Dock** borrowed dark glass and a violet-to-cyan gradient from fintech apps. **Split Morph Bar** was the utilitarian one, with a cross-sell tray that surfaces when you're close.

They look like five products. Underneath, they're one idea five times over, and that turned out to be the lesson of the round. Once the logic stayed fixed, a new colour scheme cost almost nothing and taught me almost nothing.

---

## III. Copy the grammar, not the look

So Round 2 stopped making skins. Each prototype had to answer a gap from the research: screenshots from Blinkit, BigBasket, Swiggy, Swiggy Bistro, Zomato, EatClub, Myntra, Zepto, Flipkart, Flipkart Minutes, Country Delight and District, plus Shopify's AOV apps, Dribbble and Mobbin.

What carried over wasn't any app's look. It was their grammar:

- **The reward has a name.** Swiggy Bistro offers a free Triple Chocolate Mousse if you add ₹150 more. Every app I studied names the specific reward. It's the most consistent finding on the board.
- **The celebration has its own space.** BigBasket shows its unlock toast above the product list, not inside the cart bar. That became **V6 Unlock Banner Stack**.
- **Count when the offer counts.** For "Buy 2, Get 1 Free", a currency bar is the wrong tool, so **V8** uses three slots and the third lights up gold.
- **Checklists suit stacked offers.** Blinkit's offer sheet with checkmarks became **V9 Offer Checklist Dock**.

Round 2 also took on the hardest constraint, which turned out to be the host page rather than anything visual. **V10 Nav-Docked Badge** puts the cart inside the bottom nav's Cart tab as a progress ring, because a widget that covers a store's own nav has failed, however good it looks.

By the end of the round, I had a note in the library telling future me to stop. Pill plus progress bar had been explored three times (V1, V5, V11), so any more variety had to come from a different mechanism.

---

## IV. Spend the animation budget on one moment

If the widget only gets one moment, it's the instant the shopper crosses the threshold. That's where the motion budget goes, and the rule I settled on has two parts that both have to be there:

1. **A temporary effect**, like confetti, a toast or a reveal.
2. **A permanent change**: the CTA changes label and colour, and the bar locks at 100%.

The second part is what matters. If a shopper looks away during the confetti, the screen still tells them what changed.

Round 3 took this as far as it would go. I removed cross-sell and kept only a product grid, the offer and one progress visual:

- **V14 Treasure Trail:** a cart avatar hops along a dotted board-game path toward a chest that pops open.
- **V15 Potion Fill Jar:** bubbling liquid fills an SVG jar until the lid pops off.
- **V16 Rocket Launch Gauge:** a fuel gauge fills, and at the threshold the rocket actually leaves the screen with a star trail.
- **V17 Sprout to Bloom:** seed, sprout, budding stem, coloured bud, then a full flower with bursting petals.
- **V18 Comet Ring:** a neon ring fills magenta to cyan while a comet traces its leading edge.

They're silly on purpose. They also had a real gap in the logic: after the celebration, the CTA stayed on "View Cart" forever. The fix is a short pause after the payoff, then the button becomes **Checkout**. That's the one documented refinement round in the project.

---

## V. The quiet round kept the confetti

Round 4 went in the opposite direction visually: Inter, near-black `#1D1D1F` on `#F5F5F7`, one blue accent, one green for success, no heavy gradients. Both widgets stay hidden until the first item is added.

I still didn't remove the payoff. Both variants shimmer on progress and burst confetti on unlock. The round was really an experiment about dismissal:

- **V19** lets the shopper close the banner. Progress then moves to a ring around the cart button, and when a threshold unlocks, the banner comes back on its own to say what was earned.
- **V20** has no close button. The banner tucks away when you scroll down and comes back when you scroll up or pause.

Those two are the closest thing to a controlled pair in the set. Then **V21** docked the banner flush to the bottom nav and gave the cart button a stack of up to three thumbnails of the latest items. It made the button into a small receipt.

The later variants went further: **V22** builds combos from back-to-back adds, **V23** turns the screen edge into a glow that warms as you get close, **V24** races a countdown to lock in 15% off, **V25** is a mascot you feed with every add that dances when you unlock, and **V26** is a vault bar that rattles until it opens and becomes slide-to-checkout.

---

## VI. A widget is only as good as the store it sits in

A prototype on an empty phone frame doesn't tell you much. A widget that looks great on its own and then collides with a theme's nav is a failure, so I built the stores too.

There are nine mobile product listing pages: three beauty, three apparel and three food. They include a serif luxury brand with a hairline grid and no bottom nav, a dense three-column grocery grid with one, a dark streetwear masonry layout, and a calm organic store called Harvest. On Harvest I built a testbed where a small dashed test panel swaps **ten widget patterns** into the same page and resets the cart between runs. It gives you the same products and the same three offer tiers with a different widget each time. It's the fairest comparison I could set up without real shoppers.

---

## VII. Write the rulebook while it's fresh

The most durable thing I made isn't a prototype. It's the pattern library, a spec written so that someone (or an AI tool, which is how these prototypes were produced) could build variant 27 to the same standard without my conversation history.

The most useful entries are just numbers. Progress fills take 600–800 ms: long enough to enjoy, short enough not to drag. Button presses scale down for 150 ms. Confetti plays out and cleans itself up in 1.6–2.2 s. Anything driven by scrolling waits 500–600 ms so the widget doesn't flicker. Touch targets stay at 44×44 px even on a draggable bubble. Spring easing is only for things that represent state or progress. Plain easing is for things that just move.

The copy rules are shorter and stricter: **name the reward, give the gap as a number, use adding verbs before the threshold and finishing verbs after, and make the celebration say what changed.**

---

## VIII. What I didn't do

I want to be straightforward about this:

- **I didn't test any of this with shoppers.** No user testing and no quantitative validation against AOV or conversion. Any number I put here would be made up.
- **I didn't audit accessibility.** No contrast, keyboard or screen-reader pass on any variant. A reduced-motion rule in the testbed isn't an audit.
- **I didn't design the merchant side.** The person who sets thresholds and offers has no screens yet, and every mechanic above eventually has to make sense to them.
- **I didn't integrate with Shopify.** These are static mock-ups. Checkout is a toast that says it's redirecting.
- **I didn't choose a winner.** Every variant is exploration. Picking one without testing would have been a taste call presented as a decision.

---

## IX. What I'm keeping

1. **Fix the logic first, then explore the visuals.** Once the five states were locked, every prototype could be compared with every other one.
2. **The hardest constraint is usually somebody else's page.** Design against the host's nav from day one.
3. **Celebrate once, and change the state permanently.** The confetti is a bonus. The new button label is the message.
4. **Name the reward.** "Add ₹51 more for Clove at 50% off" does a job that "You're close to a reward!" can't.

What I'd do next is take the nav-safe candidates onto a real theme, put named-reward copy in front of real shoppers, and let an A/B test with a baseline settled in advance answer what 21 prototypes can't.

<!--
Editor notes (not rendered). Before publishing, confirm:
- "an AI tool, which is how these prototypes were produced": check that this credit split is accurate and that you're comfortable with the wording.
- Year/duration aren't in the source files. Add them only if you know them.
- Keep Figma/FigJam links and local paths out. Use your own hosted GIFs for V12, V16, V19 and V21.
-->
