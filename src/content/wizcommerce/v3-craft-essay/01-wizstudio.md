# B2B image tools fail when they sell control

WizStudio is the proof. Wholesale buyers did not need a more flexible generator. They needed a catalog image, attached to the right SKU, before a market deadline. I designed the product around that constraint, first as a reviewable service and then as a self-serve flow.

## The conventional wisdom

Consumer AI tools taught a simple lesson: give the user the prompt, the model, and the edit controls, and quality will follow from freedom. Image products in 2024 mostly competed on that freedom. Presti, in my own notes, was the granular-control example. The implied user was a person who could describe a scene, judge a model, and iterate until the picture was right.

That lesson fails in wholesale catalog work. The person who needs the image is often a merchandiser or a creative lead on a calendar, with 150 SKUs and a market date that will not move. Freedom is another job.

## Why the obvious pattern breaks

I studied Flux, Runway, Photoroom, Creatify, Hailuo, Presti, Creator Kit, and Caimera, and tested the workflows. The same breaks showed up.

Output depended on prompt skill. My Draft 1 note is blunt: almost everyone was subpar at writing prompts. A merchandiser who cannot write the prompt cannot use the freedom the tool is selling.

The catalog job is a batch job. One beautiful image is a demo. A High Point launch is 150 SKUs. A single-image editor makes the user repeat the hard part.

The generated image has to stay attached to a product. Draft 1 records that 93% of the interactions we counted said mapping SKUs to generations was a hassle. A gallery of pretty scenes that cannot be tied back to a SKU is not a catalog.

Pricing by generation punishes the attempt. Early users needed room to fail. Paying for every try makes people stop before the image is usable.

And the calendar is the real brief. Draft 2 puts Howard Elliott in March 2024, needing 150+ SKUs before High Point. The CGI path I recorded was 3 to 5 days and $60+ an image. Confirm that baseline. The public story later used a different comparison: 6 weeks down to 2 weeks. Either way, the failure mode is the same. The creative team spends the deadline on logistics.

Draft 2 also records the trade the obvious pattern refuses: 67% would accept an “80% perfect” image if delivery was 5x faster. I still need to confirm the sample. The direction is the point. Speed beat control.

## The mental-model shift

The reframe was to sell the outcome, and to earn the product by watching the revisions.

We had a binary choice for the pilot. Build a sophisticated self-service tool, or start as a done-for-you service. We started with the service. Service first, product eventually. That was a design decision as much as a go-to-market one. If the first users were our operators and a client reviewing results, the interface had to support review, download, revision, and feedback. The prompt box could wait.

The second reframe was about control. Enterprise buyers wanted creative capacity. They did not want to become prompt engineers. Restricting the controls was how the product respected that. Presets, category pipelines, and a short path to a usable image were the craft. An open prompt was the consumer pattern, carried into a job that did not want it.

## Anatomy of the shipped system

The first Howard Elliott surface was a basic Lovable prototype. The client used it to review and download lifestyle images, request revisions, and leave feedback. That prototype is the exception to the handmade Figma story of this job. It was also honest. We needed a review loop before we needed a generation studio in the client’s hands.

The prototype became a review portal. I designed it for two speeds of work. A fast pass, with keyboard shortcuts and quick view. And a detailed review, when the image needed a closer look. Feedback was supposed to become data for the self-serve product. Every service interaction was a chance to see what a merchandiser actually rejected.

The self-serve journey I designed stayed short. Upload a product image. Pick a category and a style from presets. Generate options, with a person still in the quality loop. Review and approve. Download, or hand the image into the existing workflow.

The details that mattered were the ones that removed a decision.

Category pipelines kept a lamp and a rug from sharing one generation recipe. Draft 1 also says we mapped products to Shopify’s category system and started with the top categories by sales. Confirm I designed that mapping.

SKU and metadata linkage answered the mapping hassle. A generation that floats free of the product creates a second cataloging job.

Light edits beat a full regeneration when the complaint was small. A brass finish instead of chrome should not restart the scene from zero.

Pay per download changed the cost of trying. The user paid for the image they kept.

Bulk came first, with an override. Draft 1 says 150+ images could move in one pass. The override was the craft. Speed without a way to fix one SKU would have failed the creative lead who still had to stand behind the catalog.

The pilot taught the next layer. Draft 2 records 150 images in 3 weeks, 60% accepted on the first round, and 40% revised, usually within 24 hours. I also recorded the previous CGI first-round acceptance as 45%. Confirm both before they are published. The revision split is the systems detail: colour 32%, seasonal 28%, brand 25%, proportions 15%. Those four buckets became colour batching, seasonal presets, brand style, and better scale in the scene. The product roadmap was a taxonomy of disappointment.

Current marketing shows a wider WizStudio: silo shots, line drawings, finish variants, video. I will show those only if I designed them while I was there. The current three-step marketing flow is a useful picture of the product family. It is not automatically my v1.

[EVIDENCE: `context/wizcommerce-kb/ai-product-photo-generator/images/wzstudstep-1-1536x1512.webp`, `wzstudstep-2-1536x1512.webp`, `wzstudstep-3-1536x1512.webp`. Recover Draft 1 Canva videos and the Medium self-serve GIF.]

## What the numbers can and cannot carry

Howard Elliott later told WizCommerce that imagery timelines fell from 6 weeks to as little as 2 weeks, and that they saved about $10,000 a year. Ganz reported 500+ feature images, while keeping an in-house studio. Those are customer outcomes.

My drafts contain a second set of figures: pilot price, cost savings, approval rates, service revenue, retention, self-serve adoption. They conflict across the two drafts. Draft 1 says 80% first-round approval. Draft 2 says 60% on the pilot. Until I confirm one ledger, the essay should not pretend the number is settled. The 60% figure is the more useful one, because it forced me to explain the comparison instead of dressing the pilot up as a triumph.

Research counts also need a method. Draft 1 says 55+ customer interactions. Draft 2 says 12 manufacturer interviews. Both record the same preference for speed, deadline fear, and weak prompts.

## The principle that travels

In B2B creative work, the scarce resource is often the deadline, and the scarce skill is prompt writing. A designer who adds controls is adding labor. A designer who restricts control, keeps the image attached to the SKU, and puts a review step in the workflow is designing the job the user actually has.

That principle is also the bridge. AI is useful when the workflow around it is designed, including the moment a person can reject the output. The architecture story of later AI products belongs to Interact AI. This essay stays with the craft decision: take the prompt away on purpose, and learn the product from the revisions.

## Assumptions and gap-fills to verify

- Role stays Product Designer. Draft 2’s senior title is dropped.
- March 2024 pilot date, CGI baseline, and revision percentages are unconfirmed.
- 55+ interactions versus 12 interviews: confirm counts and method.
- Draft 1 metrics on revenue, retention, approval, and onboarding stay unpublished until sourced.
- Current marketing screens may be later than the self-serve flow I shipped.
- Shopify category mapping and confidence scoring are Draft 1 claims that need confirmation.
