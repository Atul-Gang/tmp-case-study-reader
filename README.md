# Unified Portfolio Case Study Reader

An editorial reader for Atul Gang's portfolio. Switch between **Interact AI**, **WizCommerce**, and **Side Projects**. Compare style variants, overlay quote-verified AI critiques, rank variants, highlight and comment, and export structured revision feedback for GPT-6.3 Astra.

## Run

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production build
npm run verify     # end-to-end checks in headless Chromium (dev server must be running)
```

## Content

- Interact AI variants: `src/content/interact-ai/v1` … `v4`, rendered verbatim. `<!-- Visual N: … -->` comments become placeholder frames.
- WizCommerce variants: `src/content/wizcommerce/v1`, `v2-executive-teardown`, `v3-craft-essay`, `v4-narrative-build-log`.
- Side Projects variants: `src/content/side-projects/<slug>/v1-showcase-story.md`, `v2-builder-teardown.md`, `v3-craft-essay.md`.
- Suite overview: `src/content/README.md` for Interact AI, `src/content/wizcommerce/VARIANTS-INDEX.md` for WizCommerce, `src/content/side-projects/VARIANTS-INDEX.md` for Side Projects.
- Revision label shown in the top bar and exports: `src/data/revision.json`.

Each case study or side project opens on its winning variant unless this browser already stored a last-selected variant.

## Critique sessions

- Session 1 (33 critiques on the original Interact AI v1 drafts): `src/data/critique-sessions.json`
- Session 2 (84 critiques across all 16 Interact AI variant files, plus rankings): `src/data/critique-session-2-variants.json`
- WizCommerce (65 inline comments across 24 variant files, plus placement and rankings): `src/data/critique-wizcommerce.json`
- Full WizCommerce critique report: `src/content/wizcommerce/critique-wizcommerce-report.md`
- Side Projects (84 inline comments across 15 variant files, plus placement and rankings): `src/data/critique-side-projects.json`
- Full Side Projects critique report: `src/content/side-projects/critique-side-projects-report.md`

Session 2 is the default Interact AI session. The WizCommerce and Side Projects critiques are the default sessions on those tabs. Inline highlights and sidebar cards follow the currently viewed company, case study and variant.

Imported sessions still use **Import Critique JSON…**. The importer accepts the original camelCase session schema and Session 2 snake_case fields (`case_study_id`, `variant_id`, `section_heading`, `suggested_fix`).

## Storage

Comments are keyed per company, case study and variant. Last company, last variant, imported sessions, "Include in Astra Export" choices and the critique toggle live in `localStorage` under `interact-review:v2:*`.
