# Interact AI — Case Study Review

An editorial reader for Atul Gang's four Interact AI case studies. Read them verbatim, highlight and comment, overlay AI critique sessions, and export structured revision feedback for GPT-6.3 Astra.

## Run

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production build
npm run verify     # end-to-end checks in headless Chromium (dev server must be running)
```

## Content

- Case studies: `src/content/0X-*.md`, rendered verbatim. `<!-- Visual N: … -->` comments become placeholder frames.
- Suite overview: `src/content/README.md` (the **Suite Notes** sheet).
- Revision label shown in the top bar and exports: `src/data/revision.json`. Bump it when Astra delivers a new draft and you replace the markdown files.

## Critique sessions

Built-in sessions live in `src/data/critique-sessions.json`:

```json
{ "sessions": [ { "sessionId": "session-02", "label": "Session 2 — …", "reviewer": "…", "createdAt": "…", "summary": "…", "items": [ … ] } ] }
```

Each item needs `caseStudySlug` (a markdown filename without `.md`), `sectionHeading` (the exact heading, or the H1 title for the opening), `quote` (a verbatim substring of that section, or `""` for a section-level critique), `severity` (`critical` | `high` | `medium`), `category`, `title`, `critique` and `suggestedFix`.

Append a session to the array to ship it. To try one without editing the repo, use **Import Critique JSON…** in the session menu (accepts a single session object or `{ "sessions": [...] }`; stored in this browser).

## Storage

Comments, imported sessions, "Include in Astra Export" choices and the critique toggle live in `localStorage` under `interact-review:v1:*`, keyed per case study.
