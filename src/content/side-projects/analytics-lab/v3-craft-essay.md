`BUILD LOG` · `SIDE PROJECT` · `LEARNING` · `AUDIENCE OF ONE`

# Show your working

*A short essay about Product Analytics Lab, a practice platform I built for an audience of one, and the rule that held it together.*

---

## I. An audience of one

Most products start with the question "who's it for?" This one had a short answer: me.

Product Analytics Lab is a personal practice platform. It has a knowledge base of metrics and frameworks, a bank of practice problems, a spaced-repetition system that brings problems back, and progress that can sync across devices. The README says it plainly: *"a single-user personal tool."*

Designing for one person is strangely freeing. Every feature that only exists because other people exist can go.

---

## II. What I didn't build

- **No accounts.** Auth is one shared passcode, set as an environment variable and compared exactly. A gate in `proxy.ts` (Next.js 16 renamed middleware to proxy) keeps everything behind it.
- **No content database.** Articles and problems live as versioned files in the repo.
- **No admin panel.** To add a problem, you write JSON.
- **No database required to start.** Every article and every problem works without Supabase. Only progress needs it, and until it's connected the dashboard just says so.

Each item on that list is work I didn't have to do. The time went into the one thing an audience of one can't fake: the quality of the content.

---

## III. The rule

Problems come in four types: **multiple choice, numeric, free-text** and **case study**. Whatever the type, every problem has to include three fields:

1. **`realWorldContext`**: the situation. A metric always belongs to a product, a team, a moment.
2. **`solution`**: the full working, not just the answer.
3. **`source`**: where the idea came from.

Those three fields are what make it a practice gym and not a quiz. A quiz tells you whether you were right. This tells you *why*, in a situation that looks like work, and where to go to read more.

---

## IV. The validator as an editor

Rules only matter if something enforces them. Zod schemas in `lib/schema.ts` define every problem type, and `npm run validate-content` checks all eight topics against them. It catches duplicate problem IDs and multiple-choice questions whose correct answer points to an option that doesn't exist.

Then it does something more interesting: it **warns, without failing,** when a topic has fewer than 10 or more than 15 problems, or uses fewer than 3 problem types. Those aren't errors. They're editorial notes. The validator behaves like an editor who doesn't stop the draft from going out but does mention when a topic relies on too few formats.

---

## V. Eight rooms

The topics are **experimentation and A/B testing, funnels and conversion, metrics fundamentals, metric trees and guesstimates, company case studies, engagement and retention, dashboards and OKRs,** and **monetisation metrics.** Each one has an article, an estimated reading time and its problems. The app is split into five areas: **Dashboard, Learn, Practice, Progress, Roadmap**. One area for each of reading, doing, reviewing and planning, plus a dashboard that ties them together.

Behind Practice is a small loop: `submitAttempt`, `fetchNextProblem`, and a spaced-repetition schedule that decides what comes back and when. Four Postgres tables hold the record: attempts, spaced-repetition state, topic progress and daily activity. That's the entire memory of the system.

---

## VI. The shortcut I'd undo for a second user

The app runs entirely server-side and talks to Supabase with the `service_role` key, which bypasses row-level security. The README is open about why: it's for the single user. That's fine for one person. For two, it's the first thing I'd rebuild, along with the passcode.

---

## VII. What I'm not claiming

No learner metrics, no streak screenshots presented as proof, no "I got better at X%." With one user and no baseline, any number here would be a diary entry dressed up as data.

## VIII. What I'm keeping

1. **Design for the actual audience, even if it's one person.** Leaving features out is a design decision too.
2. **Put quality rules in the schema.** "Every problem has a solution and a source" works because the types require it.
3. **Hard errors for broken data, warnings for taste.** That's how a validator acts as an editor.
4. **Make the backend optional.** The lab can be read and practised with nothing connected. Only memory needs a database.

<!--
Editor notes (not rendered). Before publishing:
- Never include .env.local values, the passcode, or Supabase URLs or keys.
- Confirm the repo's visibility before naming it on the page. It isn't named in this essay.
-->
