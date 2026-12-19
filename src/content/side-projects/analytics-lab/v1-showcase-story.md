`SIDE PROJECT` · `LEARNING TOOL` · `SINGLE-USER` · `PERSONAL PRACTICE`

# A practice gym for product analytics, with one member

**Product Analytics Lab** is a personal practice platform I built for myself. It has articles on metrics and frameworks, a bank of practice problems that each come with a full written solution, a spaced-repetition system to bring problems back, and progress that can sync across devices.

| | |
|---|---|
| **What** | A single-user web app for learning and practising product analytics |
| **Audience** | Just me. Auth is one shared passcode. |
| **Content** | 8 topics, each with an article and a set of problems |
| **Problem types** | Multiple choice · numeric · free-text · case study |
| **Stack** | Next.js 16 · React 19 · shadcn/ui · Recharts · Zod · Supabase Postgres (progress only) |
| **Repo** | `Atul-Gang/analytics-lab`, first commit 14 Sep 2026 |
| **Status** | Personal tool. No other users, and no usage data to report. |

> **TL;DR.** I wanted somewhere to *practise* product analytics, not just read about it. The lab has eight topics, from A/B testing to monetisation metrics. Each one has an article and a set of problems in four formats, and every problem needs a real-world context, a written solution and a source. Problems resurface on a spaced-repetition schedule, and progress can sync across devices. It's built for one person, so the interesting part is how much it deliberately leaves out.

`[EVIDENCE: the dashboard next to a practice problem with its written solution open.]`

---

## 01 · Eight topics

**Experimentation and A/B testing · Funnels and conversion · Metrics fundamentals · Metric trees and guesstimates · Company case studies · Engagement and retention · Dashboards and OKRs · Monetisation metrics.**

Each topic has a reading time, an article and a set of problems. The app is organised into five areas: **Dashboard, Learn, Practice, Progress** and **Roadmap**.

`[EVIDENCE: the Roadmap view with all eight topics.]`

## 02 · Four kinds of problem, and every one shows its working

Problems come as **multiple choice, numeric, free-text** or **case study**. Whatever the format, each problem has to include three things:
- a **real-world context**, so it's grounded in a situation, not abstract;
- a **solution**, written out in full;
- a **source**.

`[EVIDENCE: one case-study problem with its solution expanded.]`

## 03 · Problems come back

Progress tracks attempts, streaks and spaced-repetition state. A resurfacing schedule decides when to bring a problem back, so practice can go to the things I'm about to forget instead of the things I already know.

`[EVIDENCE: the Progress view, showing streak and topic progress charts.]`

## 04 · Works first, syncs second

Everything you can read or practise works with no database connected. Only progress needs one. Until it's connected, the dashboard shows a banner saying progress tracking isn't set up. Once the app is deployed, the same passcode works from a phone.

## 05 · Content is code

Articles and problems are versioned files in the repo, not database rows. A `validate-content` script checks every topic against the schema, catches duplicate problem IDs and multiple-choice questions whose answer points to an option that doesn't exist, and warns when a topic has fewer than 10 or more than 15 problems or uses fewer than 3 problem types.

---

## What this isn't
- **Not a product for other people.** One user, one passcode, no accounts.
- **No learner metrics.** This page reports no streaks, problem counts or scores.

<!--
Editor notes (not rendered). Before publishing:
- Confirm whether the repo is public before printing its name. Don't link it if it's private.
- Never include values from .env.local (SESSION_SECRET, APP_PASSCODE) or any Supabase URL or key.
- Exact problem counts per topic aren't in the sources. The 10–15 range is the validator's target, not a count.
- Add a line on how it was built (solo, AI-assisted, etc.) if you want to. The sources don't say.
-->
