# The High Point clock, and the review tool we built first

March 2024, as I wrote it in my second draft. Howard Elliott needed lifestyle images for 150+ new SKUs before High Point Market. Their CGI path, as I recorded it, took 3 to 5 days and $60+ an image. The math in that draft was a 6-month timeline and a $9,000+ budget for the images alone. Confirm the date and the baseline before this scene is published as fact. The feeling of the scene is the one I kept: the creative team was spending more time on photographers, props, and studio schedules than on design.

I was the product designer. This log follows the build in the order I lived it: the deadline, the tools that did not fit, the service, the review surfaces, the pilot numbers, and the self-serve product that came after.

## The moment it broke

A wholesale catalog does not sell from a warehouse photo. Buyers want the product in a room. Howard Elliott sold mirrors, furniture, and decorative accessories. Imagery was how those products were judged.

The break was the clock. High Point is the furniture industry’s biggest market. Missing it, in the way I framed the pilot, meant losing months of market opportunity. Their creative director’s line, if I am quoting the draft accurately, was that they were creative people stuck in logistics. They did not need a perfect first image. They needed a fast loop.

That was also an industry pattern in my notes. Manufacturers managed many sales channels. Trade-show deadlines did not wait. A studio shoot could not scale to a bulk launch.

[EVIDENCE: `context/medium-drafts/02-designing-wizstudio-lifestyle-image-generator.md`, opening.]

## Dead ends and the first ugly tool

The market’s answer was a DIY generator. I studied Flux, Runway, Photoroom, Creatify, Hailuo, Presti, Creator Kit, and Caimera, and I tested the workflows. The gaps were consistent. Good output depended on prompt skill. Too many models sat in the way. Generation-based pricing charged people for trying.

Our own research, as my drafts record it, pointed the same way. Draft 1 says 55+ customer interactions. Draft 2 says 12 interviews with wholesale manufacturers. I need to confirm both counts. What both drafts agree on is enough to name the dead end. Faster turnaround beat perfect images. Trade-show deadlines were the fear. Mapping a generation back to a SKU was a hassle. Almost everyone was weak at writing prompts. Draft 2 adds that 67% would accept an “80% perfect” image for 5x faster delivery.

So the obvious product, a self-serve tool with rich controls, was the dead end we refused to start with. Competitors such as Presti were optimizing for granular control. Our buyers were optimizing for the calendar.

The first thing I actually put in a client’s hands was basic. For Howard Elliott I made a Lovable prototype. They used it to review and download lifestyle images, request revisions, and leave feedback. It was not the finished product. It was the review surface we needed while the backend team built generation pipelines and we settled category prompt templates after multiple proofs of concept. That prototype is the exception to the handmade Figma work on this job. I am keeping it visible.

[EVIDENCE: Draft 1 Canva embed for the Lovable prototype. Recover the video. It is not in the workspace.]

## The pivot

The product bet was written down as a choice. Build a sophisticated self-service tool, or launch as a done-for-you service and learn the market. We chose the service. Service first, product eventually.

The design consequence was immediate. The interface had to let a client review, download, request a revision, and leave feedback. A prompt box could wait. We were selling a usable catalog image, attached to the work of a market deadline.

The craft decisions that followed were restrictions.

Standardized prompt suggestions, so a merchandiser did not have to invent language. Category-specific pipelines, so different products did not share one recipe. SKU and metadata linkage, so a generation stayed with a product. Light edits instead of a full regeneration. Restricted control, to cut choice overload and keep the catalog consistent. Pay per download, so early users could fail without paying for every attempt.

Bulk came first, with an override. A catalog launch is a batch job. One beautiful image is a demo. Draft 1 later says 150+ images could move in one pass, with individual control when a SKU needed it.

Draft 1 also records a taxonomy decision: map products to Shopify’s category system, and start with the top categories by sales. Confirm I designed that mapping. The same draft claims a confidence score and 70% of quality checks automated. Those stay unverified.

## Shipping into the wild

The Lovable prototype became a review portal. I designed it for a fast pass and a detailed review. Keyboard shortcuts for people doing this all day. Quick view. A feedback loop meant to improve the service and inform the self-serve product. Every service interaction was supposed to become data.

The pilot, as Draft 2 records it, was structured. 150 images across living room, bedroom, and office. $7.50 per accepted image. A 48-hour turnaround target against their 3 to 5 day CGI path. My hypothesis was 70%+ first-round acceptance with a sub-24-hour turnaround.

The result I wrote down was 60% first-round acceptance. 40% needed revisions, usually within 24 hours. $1,125 against a $9,000+ traditional path. 150 images in 3 weeks. Confirm these figures. I also wrote the comparison that keeps 60% from sounding like a quiet failure: their previous CGI first-round acceptance was 45%, with longer revision cycles. Even with revisions, the draft says time to a final asset fell from 5 days to 1.5 days on average.

The 40% was the useful residue. Colour variants, 32%. Seasonal context, 28%. Brand consistency, 25%. Technical proportions, 15%. Those buckets became the next work: colour batching, seasonal presets, brand style, and better scale in the scene. The revision was the research.

Draft 1 names later clients as a logo row still to add: Antique Curiosities, Old World, Zuo Modern, Port Style, Signature Pillow, Karen Didion. Those names are a note in the draft. They are not proof of what I designed for each company.

Self-serve came after the service had shown us the revisions. The journey I designed was five steps. Upload a product image. Pick a category and a style from presets. Generate options, with a person still in the quality loop. Review and approve. Download, or hand the image into the existing workflow.

Current WizStudio marketing shows a wider product: silo shots, line drawings, finish variants, video, and a choice between self-serve and a managed service. I will only claim the outputs I designed while I was there. The current frames are a picture of the product family until I confirm they match v1.

[EVIDENCE: recover the review-portal Canva video and the Medium self-serve GIF. Current frames: `ai-product-photo-generator/images/wzstudstep-1-1536x1512.webp`, `wzstudstep-2-1536x1512.webp`, `wzstudstep-3-1536x1512.webp`.]

## Aftermath and open edges

Howard Elliott later told WizCommerce, through Bree Cassidy, that imagery timelines fell from 6 weeks to as little as 2 weeks, and that they saved about $10,000 a year. Ganz, through Kerri Christman, reported 500+ feature images while keeping an in-house studio. Those are customer outcomes published later. They are not my personal KPIs.

My drafts contain more numbers, and they do not agree. Draft 1 says 80% first-round approval, $100 to $400 per image, $500K+ service revenue, 95% retention, 64 self-serve clients, 3,974 average images per client, and Caspari onboarding from 4 months to 7 days. Draft 2 says 85% cost reduction, 67% faster time to market, and $1M+ pipeline. I will not collapse those into one success paragraph until I can source a single set.

Draft 2 also lists the role as Senior Product Designer and Strategic Lead, with a team of 2 engineers, 1 AI specialist, and 1 business development, from March to September 2024. The portfolio title stays Product Designer. The team line and the dates need confirmation.

What stuck was the sequence. Learn from the revisions. Restrict the prompt. Keep a person in the review. Then open self-serve. What remains open is the evidence: the Medium and Canva assets, the research method, and one confirmed metric ledger.

The lesson I carry is narrow. AI image tools fail in this market when they sell control to people who need a catalog on time. The review step is part of the product. The later architecture story belongs to Interact AI. This log ends at the self-serve journey and the unresolved numbers.

## The artifacts I would put back in the log

The draft still has the pictures. A Medium image of the creative-workflow problem. A roadmap image with three phases and tight feedback loops. Screens from the Lovable prototype and the review portal. A GIF of the self-serve flow. Those files were linked from Medium and never copied into this workspace. Until they are recovered, the log can describe the sequence and cannot show the iteration.

The current marketing steps are a stand-in only if labeled. Upload a product photo. Choose lifestyle, silo, line drawing, variant, or video. Then self-serve, or a managed service reviewed by people. That third step still contains the service idea. I need to confirm whether the managed-service choice was part of the product I designed, or a later packaging of the same bet.

Howard Elliott’s later public story adds texture the drafts do not. Bree Cassidy said the old process meant planning photography months ahead, across four market cycles a year. She also said mirror reflections were a place other AI tools had failed them. That quote is customer proof of the product. It is not a design decision I recorded. I would use it as context, beside the pilot, and I would not turn it into a claim that I solved reflective surfaces.

Ganz is the other useful contrast. They already had an in-house studio, two photographers, and a stylist. WizStudio helped them scale feature imagery. Kerri Christman’s marketing quote says 3D rendering for 170 finish variants had cost $2,000 per product, and that WizStudio brought that under $50. Again, customer proof. The design point that survives is narrower. Even a brand with a studio still hit a capacity wall when the catalog was large.

If I recover the review-portal video, the log should slow down on the keyboard shortcuts and the quick view. Those are the craft details of a service tool. A client reviewing 150 images does not want a consumer gallery. They want to accept, reject, and ask for a change without losing the SKU.

The self-serve GIF, if recovered, should be checked against the five-step journey in Draft 1. If the shipped flow added outputs I did not design, the log should say where my version stopped.

## Assumptions and gap-fills to verify

- March 2024 scene, CGI baseline, and pilot economics are Draft 2 claims.
- 55+ interactions versus 12 interviews: confirm counts and method.
- Draft 1 business metrics stay unpublished until sourced.
- Team, dates, and the senior title need a decision. The title is dropped unless I say otherwise.
- Current marketing screens may be later than v1.
- Canva videos, Medium images, and Draft 1 TODO holes are still open: company brief, roadmap, logos, journey diagrams, design-system shots, research artifacts.
