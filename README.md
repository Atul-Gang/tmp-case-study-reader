# Unified Portfolio Case Study Reader

An editorial reader for Atul Gang's portfolio case studies. Switch between **Interact AI** and **WizCommerce**, compare four Interact AI style variants, overlay Session 1 and Session 2 AI critiques, rank variants, highlight and comment, and export structured revision feedback for GPT-6.3 Astra.

## Run

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production build
npm run verify     # end-to-end checks in headless Chromium (dev server must be running)
```

## Content

- Interact AI variants: `src/content/interact-ai/v1` … `v4`, rendered verbatim. `<!-- Visual N: … -->` comments become placeholder frames.
- Suite overview: `src/content/README.md` (the **Suite Notes** sheet).
- WizCommerce uses the same company schema and currently shows a placeholder until its variants are dropped in.
- Revision label shown in the top bar and exports: `src/data/revision.json`.

Each case study opens on its Opus 5.5 winning variant unless this browser already stored a last-selected variant.

## Critique sessions

- Session 1 (33 critiques on the original v1 drafts): `src/data/critique-sessions.json`
- Session 2 (84 critiques across all 16 variant files, plus rankings): `src/data/critique-session-2-variants.json`

Session 2 is the default active session. Inline highlights and sidebar cards follow the currently viewed `(case study, variant)`.

Imported sessions still use **Import Critique JSON…**. The importer accepts the original camelCase session schema and Session 2 snake_case fields (`case_study_id`, `variant_id`, `section_heading`, `suggested_fix`).

## Storage

Comments are keyed per company, case study and variant. Last company, last variant, imported sessions, "Include in Astra Export" choices and the critique toggle live in `localStorage` under `interact-review:v2:*`.
