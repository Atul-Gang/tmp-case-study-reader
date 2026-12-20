import MarkdownIt from "markdown-it";
import readmeRaw from "./content/README.md?raw";
import sideIndexRaw from "./content/side-projects/VARIANTS-INDEX.md?raw";
import sideReportRaw from "./content/side-projects/critique-side-projects-report.md?raw";
import wizIndexRaw from "./content/wizcommerce/VARIANTS-INDEX.md?raw";
import wizReportRaw from "./content/wizcommerce/critique-wizcommerce-report.md?raw";
import session2 from "./data/critique-session-2-variants.json";
import sideCritique from "./data/critique-side-projects.json";
import wizCritique from "./data/critique-wizcommerce.json";

export interface Section {
  index: number;
  slug: string;
  heading: string;
  level: 1 | 2 | 3;
  isOpening: boolean;
  html: string;
}

export type InteractVariantId = "v1" | "v2" | "v3" | "v4";
export type SideVariantId = "v1-showcase-story" | "v2-builder-teardown" | "v3-craft-essay";
export type WizVariantId = "v1" | "v2-executive-teardown" | "v3-craft-essay" | "v4-narrative-build-log";
export type VariantId = InteractVariantId | SideVariantId | WizVariantId;
export type CompanyId = "interact-ai" | "wizcommerce" | "side-projects";

export function isVariantId(v: string | null | undefined): v is VariantId {
  return (
    v === "v1" ||
    v === "v2" ||
    v === "v3" ||
    v === "v4" ||
    v === "v1-showcase-story" ||
    v === "v2-builder-teardown" ||
    v === "v3-craft-essay" ||
    v === "v2-executive-teardown" ||
    v === "v4-narrative-build-log"
  );
}

export function isCompanyId(v: string | null | undefined): v is CompanyId {
  return v === "interact-ai" || v === "wizcommerce" || v === "side-projects";
}

export interface VariantMeta {
  id: VariantId;
  label: string;
  shortLabel: string;
  folder: string;
}

export interface CaseStudyMeta {
  num: string;
  slug: string;
  file: string;
  shortTitle: string;
}

export interface CaseStudy extends CaseStudyMeta {
  companyId: CompanyId;
  variantId: VariantId;
  sourcePath: string;
  title: string;
  sections: Section[];
  raw: string;
}

export interface RankedVariant {
  rank: number;
  variantId: VariantId;
  variantLabel: string;
  score: number;
  scoreMax: number;
  verdict: string;
  strongest: string;
  weakness: string;
  readerFit: string;
  strengths?: string[];
  weaknesses?: string[];
}

export interface FactCheckFlag {
  severity: string;
  variants: string[];
  claim: string;
  evidence: string;
  fix: string;
}

export interface CaseRanking {
  caseStudyId: string;
  caseStudyTitle: string;
  winnerVariantId: VariantId;
  overallRecommendation: string;
  placement?: string;
  factCheckFlags?: FactCheckFlag[];
  ordered: RankedVariant[];
}

export interface PortfolioPick {
  recommendedStrategy: string;
  summary: string;
  executiveSummary?: string;
  homepage?: string[];
  labTiles?: string[];
  archiveOrHold?: string[];
  projectRanking?: { rank: number; slug: string; placement: string; winner: string; winnerScore: number }[];
  crossCuttingIssues?: string[];
  topFixes?: string[];
}

export interface Company {
  id: CompanyId;
  name: string;
  ready: boolean;
  placeholder?: string;
  cases: CaseStudyMeta[];
  variants: VariantMeta[];
  rankings: CaseRanking[];
  portfolioPick: PortfolioPick | null;
  notesHtml?: string;
  reportHtml?: string;
}

export const VARIANTS: VariantMeta[] = [
  { id: "v1", label: "v1 · Original", shortLabel: "v1", folder: "v1" },
  { id: "v2", label: "v2 · Executive Teardown", shortLabel: "v2", folder: "v2" },
  { id: "v3", label: "v3 · Craft Essay", shortLabel: "v3", folder: "v3" },
  { id: "v4", label: "v4 · Build Log", shortLabel: "v4", folder: "v4" },
];

export const CASE_STUDY_META: CaseStudyMeta[] = [
  { num: "01", slug: "01-designing-an-ai-product-demo", file: "01-designing-an-ai-product-demo.md", shortTitle: "Product demo" },
  { num: "02", slug: "02-we-were-timing-the-caller", file: "02-we-were-timing-the-caller.md", shortTitle: "Timing the caller" },
  { num: "03", slug: "03-how-much-space-should-an-ai-guide-take-up", file: "03-how-much-space-should-an-ai-guide-take-up.md", shortTitle: "Guide space" },
  { num: "04", slug: "04-one-conversation-multiple-interfaces", file: "04-one-conversation-multiple-interfaces.md", shortTitle: "Many interfaces" },
];

export const SIDE_VARIANTS: VariantMeta[] = [
  { id: "v1-showcase-story", label: "v1 · Showcase Story", shortLabel: "v1", folder: "v1-showcase-story" },
  { id: "v2-builder-teardown", label: "v2 · Builder Teardown", shortLabel: "v2", folder: "v2-builder-teardown" },
  { id: "v3-craft-essay", label: "v3 · Craft Essay", shortLabel: "v3", folder: "v3-craft-essay" },
];

export const SIDE_CASE_META: CaseStudyMeta[] = [
  { num: "01", slug: "interview-copilot", file: "v2-builder-teardown.md", shortTitle: "Interview Copilot" },
  { num: "02", slug: "shopify-widgets", file: "v2-builder-teardown.md", shortTitle: "Shopify widgets" },
  { num: "03", slug: "analytics-lab", file: "v3-craft-essay.md", shortTitle: "Analytics Lab" },
  { num: "04", slug: "mascot-studio", file: "v3-craft-essay.md", shortTitle: "Mascot Studio" },
  { num: "05", slug: "gradient-builder", file: "v2-builder-teardown.md", shortTitle: "Gradient Builder" },
];

export const WIZ_VARIANTS: VariantMeta[] = [
  { id: "v1", label: "v1 · Original", shortLabel: "v1", folder: "v1" },
  { id: "v2-executive-teardown", label: "v2 · Executive Teardown", shortLabel: "v2", folder: "v2-executive-teardown" },
  { id: "v3-craft-essay", label: "v3 · Craft Essay", shortLabel: "v3", folder: "v3-craft-essay" },
  { id: "v4-narrative-build-log", label: "v4 · Narrative Build Log", shortLabel: "v4", folder: "v4-narrative-build-log" },
];

export const WIZ_CASE_META: CaseStudyMeta[] = [
  { num: "01", slug: "01-wizstudio", file: "01-wizstudio.md", shortTitle: "WizStudio" },
  { num: "02", slug: "02-wizorder-trade-show", file: "02-wizorder-trade-show.md", shortTitle: "WizOrder" },
  { num: "03", slug: "03-wizshop", file: "03-wizshop.md", shortTitle: "WizShop" },
  { num: "04", slug: "04-kai", file: "04-kai.md", shortTitle: "Kai" },
  { num: "05", slug: "05-everything-i-designed", file: "05-everything-i-designed.md", shortTitle: "Visual essay" },
  { num: "06", slug: "06-micro-stories", file: "06-micro-stories.md", shortTitle: "Micro stories" },
];

const RAW_MODULES = import.meta.glob(
  ["./content/interact-ai/*/*.md", "./content/side-projects/*/*.md", "./content/wizcommerce/*/*.md"],
  {
  query: "?raw",
  import: "default",
    eager: true,
  },
) as Record<string, string>;

function rawFor(path: string): string {
  const raw = RAW_MODULES[path];
  if (!raw) throw new Error(`Missing case study source: ${path}`);
  return raw;
}

function asVariantId(v: string): VariantId {
  return isVariantId(v) ? v : "v1";
}

const SIDE_VARIANT_LABEL: Record<SideVariantId, string> = {
  "v1-showcase-story": "v1 · Showcase Story",
  "v2-builder-teardown": "v2 · Builder Teardown",
  "v3-craft-essay": "v3 · Craft Essay",
};

const WIZ_VARIANT_LABEL: Record<WizVariantId, string> = {
  v1: "v1 · Original",
  "v2-executive-teardown": "v2 · Executive Teardown",
  "v3-craft-essay": "v3 · Craft Essay",
  "v4-narrative-build-log": "v4 · Narrative Build Log",
};

function rankingsFromCritique(
  critique: typeof sideCritique,
  labels: Record<string, string>,
): CaseRanking[] {
  const placement = Object.fromEntries(critique.portfolio_summary.project_ranking.map((row) => [row.slug, row.placement]));
  return critique.projects.map((project) => {
    const byId = Object.fromEntries(project.variants.map((v) => [v.variant_id, v]));
    return {
      caseStudyId: project.slug,
      caseStudyTitle: project.title,
      winnerVariantId: asVariantId(project.recommended_winner),
      overallRecommendation: project.hybrid_recommendation,
      placement: placement[project.slug],
      factCheckFlags: project.fact_check_flags.map((flag) => ({
        severity: flag.severity,
        variants: flag.variants,
        claim: flag.claim,
        evidence: flag.evidence,
        fix: flag.fix,
      })),
      ordered: project.ranking.map((variantId, index) => {
        const variant = byId[variantId];
        return {
          rank: variant?.rank ?? index + 1,
          variantId: asVariantId(variantId),
          variantLabel: labels[variantId] ?? variantId,
          score: variant?.scores.overall_score ?? 0,
          scoreMax: 100,
          verdict: variant?.verdict ?? "",
          strongest: variant?.strengths[0] ?? "",
          weakness: variant?.weaknesses[0] ?? "",
          readerFit: placement[project.slug] ?? "",
          strengths: variant?.strengths ?? [],
          weaknesses: variant?.weaknesses ?? [],
        };
      }),
    };
  });
}

function portfolioFromCritique(critique: typeof sideCritique) {
  return {
    recommendedStrategy: critique.portfolio_summary.executive_summary,
    summary: critique.portfolio_summary.executive_summary,
    executiveSummary: critique.portfolio_summary.executive_summary,
    homepage: critique.portfolio_summary.homepage,
    labTiles: critique.portfolio_summary.lab_tiles,
    archiveOrHold: critique.portfolio_summary.archive_or_hold,
    projectRanking: critique.portfolio_summary.project_ranking.map((row) => ({
      rank: row.rank,
      slug: row.slug,
      placement: row.placement,
      winner: row.winner,
      winnerScore: row.winner_score,
    })),
    crossCuttingIssues: critique.portfolio_summary.cross_cutting_issues,
    topFixes: critique.portfolio_summary.top_fixes_before_publishing,
  };
}

const INTERACT_RANKINGS: CaseRanking[] = session2.rankings.map((r) => ({
  caseStudyId: r.case_study_id,
  caseStudyTitle: r.case_study_title,
  winnerVariantId: asVariantId(r.winner_variant_id),
  overallRecommendation: r.overall_recommendation,
  ordered: r.ordered_ranking.map((row) => ({
    rank: row.rank,
    variantId: asVariantId(row.variant_id),
    variantLabel: row.variant_label,
    score: row.score_out_of_10,
    verdict: row.verdict_one_liner,
    strongest: row.strongest_dimension,
    weakness: row.biggest_weakness,
    readerFit: row.best_reader_fit,
    scoreMax: 10,
  })),
}));

const SIDE_RANKINGS: CaseRanking[] = rankingsFromCritique(sideCritique, SIDE_VARIANT_LABEL);
const WIZ_RANKINGS: CaseRanking[] = rankingsFromCritique(wizCritique, WIZ_VARIANT_LABEL);

export const COMPANIES: Company[] = [
  {
    id: "interact-ai",
    name: "Interact AI",
    ready: true,
    cases: CASE_STUDY_META,
    variants: VARIANTS,
    rankings: INTERACT_RANKINGS,
    portfolioPick: {
      recommendedStrategy: session2.portfolio_level_pick.recommended_strategy,
      summary: session2.portfolio_level_pick.summary,
    },
  },
  {
    id: "wizcommerce",
    name: "WizCommerce",
    ready: true,
    cases: WIZ_CASE_META,
    variants: WIZ_VARIANTS,
    rankings: WIZ_RANKINGS,
    portfolioPick: portfolioFromCritique(wizCritique),
  },
  {
    id: "side-projects",
    name: "Side Projects",
    ready: true,
    cases: SIDE_CASE_META,
    variants: SIDE_VARIANTS,
    rankings: SIDE_RANKINGS,
    portfolioPick: portfolioFromCritique(sideCritique),
  },
];

export const DEFAULT_COMPANY_ID: CompanyId = "interact-ai";

export function getCompany(id: string | null | undefined): Company {
  return COMPANIES.find((c) => c.id === id) ?? COMPANIES[0];
}

export function rankingFor(company: Company, slug: string): CaseRanking | undefined {
  return company.rankings.find((r) => r.caseStudyId === slug);
}

export function winnerVariant(company: Company, slug: string): VariantId {
  return rankingFor(company, slug)?.winnerVariantId ?? company.variants[0]?.id ?? "v1";
}

export function rankBadge(company: Company, slug: string, variantId: VariantId): RankedVariant | undefined {
  return rankingFor(company, slug)?.ordered.find((row) => row.variantId === variantId);
}

export function docKey(companyId: CompanyId, slug: string, variantId: VariantId): string {
  return `${companyId}:${slug}:${variantId}`;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type SlotKind = "single" | "pair" | "triple" | "quad" | "track" | "mobile";

function slotKind(text: string): SlotKind {
  const t = text.toLowerCase();
  if (/four small renders/.test(t)) return "quad";
  if (/three coded templates/.test(t)) return "triple";
  if (/horizontal track|align the long task|annotate the source events/.test(t)) return "track";
  if (/^mobile|mobile v\d/.test(t)) return "mobile";
  if (/paired|beside|open and closed|before and after|side by side/.test(t)) return "pair";
  return "single";
}

const PANE_COUNT: Record<SlotKind, number> = { single: 1, pair: 2, triple: 3, quad: 4, track: 1, mobile: 3 };
const RATIO_LABEL: Record<SlotKind, string> = {
  single: "16 : 9",
  pair: "2 × 4 : 3",
  triple: "3 × 4 : 3",
  quad: "4 × 4 : 3",
  track: "21 : 9 · timeline",
  mobile: "3 × 9 : 19.5",
};

function renderComment(inner: string): string {
  const text = inner.trim();
  const m = text.match(/^([^:]{0,40}\bvisual\b[^:]{0,12}):\s*([\s\S]*)$/i);
  if (!m) {
    return (
      `<aside class="enote"><span class="enote__label" data-noanchor>Editor’s note</span>` +
      `<span class="enote__text">${escapeHtml(text)}</span></aside>\n`
    );
  }
  const [, label, caption] = m;
  const kind = slotKind(caption);
  const panes = Array.from({ length: PANE_COUNT[kind] }, (_, i) =>
    `<div class="vslot__pane"><span class="vslot__tag">${String.fromCharCode(65 + i)}</span></div>`,
  ).join("");
  return (
    `<figure class="vslot vslot--${kind}">` +
    `<div class="vslot__frame" data-noanchor aria-hidden="true">` +
    `<span class="vslot__tick vslot__tick--tl"></span><span class="vslot__tick vslot__tick--tr"></span>` +
    `<span class="vslot__tick vslot__tick--bl"></span><span class="vslot__tick vslot__tick--br"></span>` +
    `<div class="vslot__panes">${panes}</div>` +
    `<span class="vslot__ratio">${RATIO_LABEL[kind]}</span>` +
    `</div>` +
    `<figcaption><span class="vslot__label">${escapeHtml(label.trim())}:</span> ` +
    `<span class="vslot__caption">${escapeHtml(caption.trim())}</span></figcaption>` +
    `</figure>\n`
  );
}

export function caseSlugFromHref(href: string): string | null {
  const m = href.match(/^(?:\.\/)?(?:case-studies\/)?(?:variants\/[^/]+\/)?(0[1-6]-[a-z0-9-]+)\.md$/);
  return m ? m[1] : null;
}

function createMd() {
  const md = new MarkdownIt({ html: true, linkify: false, typographer: false });

  md.renderer.rules.html_block = (tokens, idx) => {
    const content = tokens[idx].content.trim();
    const m = content.match(/^<!--([\s\S]*?)-->$/);
    return m ? renderComment(m[1]) : escapeHtml(content);
  };
  md.renderer.rules.html_inline = (tokens, idx) => escapeHtml(tokens[idx].content);

  const defaultLinkOpen =
    md.renderer.rules.link_open ?? ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const href = token.attrGet("href") ?? "";
    const slug = caseSlugFromHref(href);
    if (slug) {
      token.attrSet("href", `#/${slug}`);
      token.attrSet("data-case-link", slug);
    } else if (/^https?:/.test(href)) {
      token.attrSet("target", "_blank");
      token.attrSet("rel", "noopener noreferrer");
    }
    return defaultLinkOpen(tokens, idx, options, env, self);
  };

  md.core.ruler.push("editorial_classes", (state) => {
    const tokens = state.tokens;
    for (let i = 0; i < tokens.length - 1; i++) {
      if (tokens[i].type !== "paragraph_open") continue;
      const inline = tokens[i + 1];
      const kids = (inline.children ?? []).filter((k) => !(k.type === "text" && k.content === ""));
      const types = kids.map((k) => k.type);
      if (types.length === 3 && types[0] === "em_open" && types[2] === "em_close") {
        tokens[i].attrJoin("class", "dek");
      } else if (types[0] === "strong_open" && kids[1]?.content === "Next:") {
        tokens[i].attrJoin("class", "next-link");
      } else if (types[0] === "strong_open" && types[2] === "strong_close" && i < 12) {
        tokens[i].attrJoin("class", "byline");
      }
    }
  });

  return md;
}

const md = createMd();

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’'"“”]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function parseCase(companyId: CompanyId, variantId: VariantId, meta: CaseStudyMeta, raw: string, sourcePath: string): CaseStudy {
  const env = {};
  const tokens = md.parse(raw, env);
  const h1Idx = tokens.findIndex((t) => t.type === "heading_open" && t.tag === "h1");
  const title = h1Idx >= 0 ? tokens[h1Idx + 1].content : meta.file;

  const starts: number[] = [];
  tokens.forEach((t, i) => {
    if (t.type === "heading_open" && (t.tag === "h2" || t.tag === "h3")) starts.push(i);
  });

  const render = (slice: typeof tokens) => md.renderer.render(slice, md.options, env);
  const sections: Section[] = [];
  const firstStart = starts[0] ?? tokens.length;
  sections.push({
    index: 0,
    slug: "opening",
    heading: title,
    level: 1,
    isOpening: true,
    html: render(tokens.slice(0, firstStart)),
  });

  starts.forEach((start, n) => {
    const end = starts[n + 1] ?? tokens.length;
    const heading = tokens[start + 1].content;
    const index = n + 1;
    sections.push({
      index,
      slug: `s${String(index).padStart(2, "0")}-${slugify(heading)}`,
      heading,
      level: tokens[start].tag === "h3" ? 3 : 2,
      isOpening: false,
      html: render(tokens.slice(start + 3, end)),
    });
  });

  return {
    ...meta,
    companyId,
    variantId,
    sourcePath,
    title,
    sections,
    raw,
  };
}

const DOCUMENTS = new Map<string, CaseStudy>();
for (const variant of VARIANTS) {
  for (const meta of CASE_STUDY_META) {
    const cs = parseCase(
      "interact-ai",
      variant.id,
      meta,
      rawFor(`./content/interact-ai/${variant.id}/${meta.slug}.md`),
      `interact-ai/${variant.id}/${meta.slug}.md`,
    );
    DOCUMENTS.set(docKey("interact-ai", meta.slug, variant.id), cs);
  }
}
for (const variant of SIDE_VARIANTS) {
  for (const meta of SIDE_CASE_META) {
    const file = `${variant.id}.md`;
    const cs = parseCase(
      "side-projects",
      variant.id,
      { ...meta, file },
      rawFor(`./content/side-projects/${meta.slug}/${file}`),
      `side-projects/${meta.slug}/${file}`,
    );
    DOCUMENTS.set(docKey("side-projects", meta.slug, variant.id), cs);
  }
}
for (const variant of WIZ_VARIANTS) {
  for (const meta of WIZ_CASE_META) {
    const cs = parseCase(
      "wizcommerce",
      variant.id,
      meta,
      rawFor(`./content/wizcommerce/${variant.folder}/${meta.file}`),
      `wizcommerce/${variant.folder}/${meta.file}`,
    );
    DOCUMENTS.set(docKey("wizcommerce", meta.slug, variant.id), cs);
  }
}

export function getCaseStudy(companyId: CompanyId, slug: string, variantId: VariantId): CaseStudy | null {
  return DOCUMENTS.get(docKey(companyId, slug, variantId)) ?? null;
}

export function caseStudiesFor(companyId: CompanyId, variantId: VariantId): CaseStudy[] {
  const company = getCompany(companyId);
  return company.cases
    .map((meta) => getCaseStudy(companyId, meta.slug, variantId))
    .filter((cs): cs is CaseStudy => cs !== null);
}

/** Default Interact AI documents (winning variant per case). Kept for callers that still expect a flat list. */
export const CASE_STUDIES: CaseStudy[] = CASE_STUDY_META.map((meta) => {
  const variantId = winnerVariant(COMPANIES[0], meta.slug);
  return getCaseStudy("interact-ai", meta.slug, variantId)!;
});

export const SUITE_NOTES_HTML: string = md.render(readmeRaw);
export const SIDE_NOTES_HTML: string = md.render(sideIndexRaw);
export const SIDE_REPORT_HTML: string = md.render(sideReportRaw);
export const WIZ_NOTES_HTML: string = md.render(wizIndexRaw);
export const WIZ_REPORT_HTML: string = md.render(wizReportRaw);

const interactCompany = COMPANIES.find((c) => c.id === "interact-ai");
const sideCompany = COMPANIES.find((c) => c.id === "side-projects");
const wizCompany = COMPANIES.find((c) => c.id === "wizcommerce");
if (interactCompany) interactCompany.notesHtml = SUITE_NOTES_HTML;
if (sideCompany) {
  sideCompany.notesHtml = SIDE_NOTES_HTML;
  sideCompany.reportHtml = SIDE_REPORT_HTML;
}
if (wizCompany) {
  wizCompany.notesHtml = WIZ_NOTES_HTML;
  wizCompany.reportHtml = WIZ_REPORT_HTML;
}

export function rawSource(cs: CaseStudy): string {
  return cs.raw;
}
