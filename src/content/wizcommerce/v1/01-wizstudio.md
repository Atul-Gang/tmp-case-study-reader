# Speed beat perfection. Then the service became a product.

WizStudio · WizCommerce · Product Designer · 2024 to 2025

**TL;DR.** Howard Elliott needed lifestyle images for 150 SKUs before High Point Market. Their creative team was stuck in shoot logistics. I designed WizStudio as a reviewable service first, then as a self-serve flow that asked for a category and a style instead of a prompt. Howard Elliott later told WizCommerce that imagery timelines fell from 6 weeks to as little as 2 weeks. The cost and approval numbers in my own drafts still need a single confirmed set before they go on the page as results.

WizCommerce builds sales and operations software for wholesale brands. WizStudio is the image product in that suite: a product photo in, a catalog-ready scene out.

[EVIDENCE: `context/wizcommerce-kb/ai-product-photo-generator/images/wzstudstep-1-1536x1512.webp` next to `wzstudstep-3-1536x1512.webp`. Caption: Current product UI. A plain product shot goes in. A finished scene comes out. Confirm these frames match the self-serve flow I shipped.]

## The deadline was the real brief

A wholesale manufacturer does not sell from a warehouse photo. Buyers want the lamp in a room. Getting that image used to mean samples, a photographer, props, and an editing queue.

My second draft puts Howard Elliott in March 2024, staring at High Point, the furniture industry’s biggest market. They needed 150+ new SKUs with lifestyle images. Their CGI path, as I wrote it then, took 3 to 5 days and $60+ per image. The math I recorded was a 6-month timeline and a $9,000+ budget for the images alone.

The line I kept from their creative side was simpler than the budget: the team was spending more time on photographers, props, and studio schedules than on design. Missing the market was the fear that mattered.

[EVIDENCE: `context/medium-drafts/02-designing-wizstudio-lifestyle-image-generator.md`, opening and “The Problem.” Caption: the pilot scene in my own draft. Confirm the March 2024 date and the CGI baseline before this paragraph is published as fact.]

## We sold the outcome before we built the tool

Everyone around us was shipping DIY generators. I studied Flux, Runway, Photoroom, Creatify, Hailuo, Presti, Creator Kit, and Caimera. The same gaps kept showing up. Good output depended on prompt skill. Too many models sat in the way. Generation-based pricing punished people for trying.

The pilot decision was binary. Build a sophisticated self-serve tool, or start as a done-for-you service and learn the revisions. We took the second path. Service first, product eventually.

That was a product bet, and it shaped the design. If the first users were our own operators plus a client reviewing results, the interface had to support review, download, revision, and feedback. A prompt box could wait.

[EVIDENCE: `context/medium-drafts/01-wizstudio-manual-service-to-self-serve.md`, “Product strategy,” and the roadmap image URL in that draft. Recover the Medium roadmap image. Draft 1 still has the company-brief placeholder open.]

## Customers wanted speed, and they were bad at prompts

Draft 1 says we pulled this from 55+ customer interactions. Draft 2 says I interviewed 12 wholesale manufacturers across home decor, jewelry, and furniture. Both drafts agree on the direction. I need to confirm the counts and the method before either set is printed as research.

What both drafts record:

- Faster turnaround mattered more than perfect images.
- Missing a trade-show deadline was the fear.
- Mapping a generated image back to the right SKU was a hassle.
- Almost everyone was weak at writing prompts.

Draft 2 adds a sharper trade: 67% would accept an “80% perfect” image if delivery was 5x faster. That is the insight the product had to honor. Consumer tools assumed the user wanted control. These buyers wanted a usable catalog on time.

## I took the prompt away on purpose

The guiding decisions in Draft 1 were practical.

Standardized prompt suggestions, so a merchandiser did not have to invent language. Category-specific pipelines, so a lamp and a rug did not share one generation recipe. SKU and metadata linkage, so a generation stayed attached to a product. Light edits instead of a full regeneration. Restricted control, to cut choice overload and keep the catalog consistent. Pay per download, so early users could fail without paying for every attempt.

Bulk came first, with an override. A catalog launch is a batch job. One beautiful image is a demo.

[EVIDENCE: Draft 1, “Gaps in the competitive landscape” and “Key Design Decisions.” Caption: the decision list in my own words. Shopify category mapping, confidence scoring, and the 70% automated quality-check claim are in Draft 1 and stay unverified.]

## The first interface was a review tool

For Howard Elliott I made a basic Lovable prototype. The client used it to review and download lifestyle images, request revisions, and leave feedback. That prototype is the one exception to the handmade-Figma story of this job. The later flows were designed by hand.

The prototype then became a review portal. The usability notes I wrote down were keyboard shortcuts, a quick view, support for both a fast pass and a detailed review, and a feedback loop that fed the next version of the product. Every service interaction was supposed to become data for the self-serve product.

Draft 1 still names later clients as a logo row to add: Antique Curiosities, Old World, Zuo Modern, Port Style, Signature Pillow, Karen Didion. Those names are a note, not proof of what I designed for each one.

[EVIDENCE: Draft 1 Canva embeds for the Lovable prototype and the review portal. Recover both videos. The workspace has no local copy.]

## 60% first-round acceptance was the useful number

Draft 2 records the pilot this way. 150 images across living room, bedroom, and office. $7.50 per accepted image. 150 images in 3 weeks. 60% accepted on the first round. 40% revised, usually within 24 hours. $1,125 against a $9,000+ traditional path.

I also wrote the comparison that keeps 60% honest. Howard Elliott’s previous CGI first-round acceptance, as I recorded it, was 45%, with longer revision cycles. Their creative director’s line, if I am quoting it accurately, was that they needed a fast feedback loop more than a perfect first try.

The revisions were not noise. Draft 2 splits the 40% into colour variants 32%, seasonal context 28%, brand consistency 25%, and technical proportions 15%. Those four buckets became the next product work: colour batching, seasonal presets, brand style, and better scale in the scene.

Draft 1 gives a different approval figure, 80% first-round across clients, and a different cost baseline, $100 to $400 per image. Both can be true if one is the pilot and one is a later average. Until I confirm that, the case should show the pilot as a labeled claim and keep the later public customer story as the number a stranger can check.

[EVIDENCE: Draft 2, “The Results” and “The Learning.” Caption: revision mix as a simple four-row bar, only after the percentages are confirmed.]

## Self-serve had to feel like a catalog job

The self-serve journey I designed was five steps. Upload a product image. Pick a category and a style from presets. Generate options, with a person still in the quality loop. Review and approve. Download, or hand the image into the existing workflow.

Current WizStudio marketing shows a later, wider product: lifestyle scenes, silo shots, line drawings, finish variants, and video. I should only show those outputs if I designed them while I was there.

[EVIDENCE: `context/wizcommerce-kb/ai-product-photo-generator/images/wzstudstep-1-1536x1512.webp`, `wzstudstep-2-1536x1512.webp`, `wzstudstep-3-1536x1512.webp`. Caption: current three-step marketing flow. Upload, choose a style, then self-serve or managed service. Label as current product UI until I confirm the v1 screens. Draft 1 Medium GIF `1*1BmwT8spIC41RvTT2ZBcqw.gif` is the better source if it can be recovered.]

## What other people later reported

These are customer outcomes published by WizCommerce. They are context for the product. They are not my personal KPIs.

Howard Elliott’s WizStudio story, from Bree Cassidy: imagery turnaround from 6 weeks to as little as 2 weeks, and about $10,000 a year saved. Ganz, from Kerri Christman: 500+ feature images across catalogues, while the in-house studio stayed. The marketing quote on the product page says Ganz had been spending $2,000 per product on 3D renders for 170 finish variants, and that WizStudio brought that under $50.

Draft 1 also lists service and product figures: $500K+ service revenue, 95% retention, 64 self-serve clients, 3,974 average images per client, and Caspari onboarding from 4 months to 7 days. Those stay in the review list until I can source them.

## What this taught me

B2B creative work wanted a finished catalog more than a flexible tool. Starting with service was how we learned which revisions a merchandiser actually made. Restricting the prompt was a design decision, and it came from watching people struggle with the open version.

The same lesson carries forward. AI is useful when the workflow around it is designed, including the review step. The architecture story belongs to the next chapter.

## Assumptions and gap-fills to verify

- Role on this page is Product Designer. Draft 2’s “Senior Product Designer & Strategic Lead” is dropped.
- Timeline March 2024 to September 2024 comes from Draft 2 and is unconfirmed.
- Team line from Draft 2, 2 engineers, 1 AI specialist, 1 business development, is unconfirmed.
- Sharpened problem statement used above (150 SKUs, High Point, creative team in logistics) is assembled from my drafts. Confirm it matches what I would say.
- Research counts conflict: 55+ interactions versus 12 interviews. Both sets of percentages need a method.
- Cost, approval, savings, revenue, retention, and self-serve adoption figures from both drafts are claims, not yet a single sourced result.
- Howard Elliott described as a $6.8M manufacturer with 4,500+ SKUs needs a check before it is public.
- Current marketing screens may be later than the v1 I shipped. Medium and Canva assets still need to be recovered.
- Draft 1 TODO holes remain: company brief, roadmap visual, client logos, journey diagrams, design-system shots, research artifacts.
