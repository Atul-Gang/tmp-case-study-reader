`SIDE PROJECT` · `PRODUCT TEARDOWN` · `SINGLE-USER TOOL` · `LEARNING`

# Content in git, progress in Postgres, one passcode at the door

**Product Analytics Lab: a builder's teardown.** It's a personal practice platform designed for exactly one user. This covers what that constraint let me cut, what it made me build carefully, and where it's thin.

| Field | |
|---|---|
| **Product** | A knowledge base of metrics and frameworks, a bank of practice problems with written solutions, spaced repetition, and progress that syncs across devices |
| **User** | One (me) |
| **Scope** | 8 topics: experimentation and A/B testing · funnels and conversion · metrics fundamentals · metric trees and guesstimates · company case studies · engagement and retention · dashboards and OKRs · monetisation metrics |
| **Stack** | Next.js 16.3.5 · React 19 · shadcn/ui · Base UI · Recharts · Zod · react-markdown + GFM · Supabase Postgres · Tailwind 4 |
| **Repo** | `Atul-Gang/analytics-lab`, "Initial commit: Product Analytics Lab", 14 Sep 2026 |
| **Validation** | None to report. It's a personal tool, so there are no external users or learner metrics. |

> **TL;DR.** The constraint was *one user*, and I designed around it on purpose. Content lives as versioned files with a schema and a validator. Only progress (attempts, streaks, spaced-repetition state) lives in a database, and the app works without one. Auth is a single passcode, because a sign-in system for one person would cost more than it gives. The care went into the content contract: every problem, in every format, has to include a real-world context, a written solution and a source.

---

## 1 · The bet
Reading about product analytics doesn't build the skill. Practising with worked answers does. The lab is set up so that every topic ends in problems, and every problem ends in a full explanation.

## 2 · Decisions

**D1 · Content as files, not rows.**
Each topic is a folder in `content/topics/<slug>/` holding `meta.json` (slug, order, title, short description, estimated minutes), `article.md` (Markdown with GFM tables) and `problems.json`.
*Gain:* content is versioned with the code, reviewed as diffs, and edited in any text editor.
*Cost:* there's no in-app editor. Adding a problem means writing a file.

**D2 · A schema for every problem.**
`lib/schema.ts` defines four problem types in Zod: `mcq`, `numeric`, `free-text` and `case-study`. Every problem, whatever its type, requires `realWorldContext`, `solution` and `source`.
*Why:* this is the quality rule written into the type system. A problem without a worked answer doesn't pass validation.

**D3 · A validator as editor.**
`npm run validate-content` checks every topic against the schema and fails on duplicate problem IDs or a `correctOptionId` that points to an option that doesn't exist. It **warns** if a topic has fewer than 10 or more than 15 problems, or uses fewer than 3 problem types.
*Why:* hard errors catch broken data. Warnings nudge each topic towards a balanced range of formats without blocking work in progress. The content is also validated again at runtime by `lib/content.ts`.

**D4 · Only progress needs a backend.**
Supabase Postgres holds four tables: attempts, spaced-repetition state, topic progress and daily activity.
*Gain:* without a database, every article and problem still works. The dashboard just shows that progress tracking isn't connected.
*Cost:* features that depend on progress (streaks, resurfacing, charts) only work once Supabase is set up.

**D5 · One passcode instead of an auth system.**
A single shared passcode is set by an environment variable and compared exactly. A passcode gate sits in front of the app routes (`proxy.ts`, which is Next.js 16's new name for middleware).
*Why:* for one user, accounts, roles and password resets are pure overhead.
*Trade-off:* the app runs entirely server-side with the Supabase `service_role` key, which bypasses row-level security. The README ties that choice to the single-user case. A second user would mean redoing it.

**D6 · Server actions for the core loop.**
The practice loop is three server actions: `submitAttempt`, `fetchNextProblem` and `logout`. `lib/spaced-repetition.ts` decides when a problem comes back.
*Why:* the loop is small, and keeping it on the server keeps the database key off the client.

**D7 · Five areas.**
**Dashboard, Learn, Practice, Progress, Roadmap.** Reading, doing, reviewing and planning each have their own place.

## 3 · Proof inventory

| Artefact | What it shows |
|---|---|
| `content/topics/*` (8 topics) | The scope and the content format |
| `lib/schema.ts` + `scripts/validate-content.ts` | The quality rules are enforced, not just hoped for |
| `supabase/migrations/0001_init.sql` | The whole progress model is 4 tables |
| `lib/spaced-repetition.ts` | Resurfacing logic exists |
| README deploy steps | It can be deployed to Vercel, and the same passcode then works from a phone |

## 4 · Not proven
1. **Learning effect.** There's no data showing that the spaced repetition or the problems improve anything. With one user, this would be a diary entry, not a measurement.
2. **Content depth.** Exact problem counts per topic aren't recorded here. The 10–15 range is the validator's target, not a count.
3. **Use by anyone else.** It was designed out on purpose. Opening it up would mean real auth and row-level security.

## 5 · If it ever had a second user
1. Replace the passcode with real accounts and turn row-level security on instead of relying on the service-role key.
2. Add an authoring screen, or keep content in git and accept contributions as pull requests.
3. Measure retention by topic before claiming the spaced repetition works.

<!--
Editor notes (not rendered). Before publishing:
- Confirm the repo's visibility before printing its name. Don't link it if it's private.
- Never include .env.local values, the passcode, or any Supabase URL or key.
- "Server actions keep the database key off the client" (D6) is reasoning from the README's "runs entirely server-side". Cut it if you'd rather not interpret.
- Add how it was built (solo, AI-assisted, etc.) if you want. The sources don't say.
-->
