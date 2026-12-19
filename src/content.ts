import MarkdownIt from "markdown-it";
import readmeRaw from "./content/README.md?raw";
import session2 from "./data/critique-session-2-variants.json";

export interface Section {
  index: number;
  slug: string;
  heading: string;
  level: 1 | 2 | 3;
  isOpening: boolean;
  html: string;
}

export type VariantId = "v1" | "v2" | "v3" | "v4";
export type CompanyId = "interact-ai" | "wizcommerce";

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
  verdict: string;
  strongest: string;
  weakness: string;
  readerFit: string;
}

export interface CaseRanking {
  caseStudyId: string;
  caseStudyTitle: string;
  winnerVariantId: VariantId;
  overallRecommendation: string;
  ordered: RankedVariant[];
}

export interface PortfolioPick {
  recommendedStrategy: string;
  summary: string;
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

const RAW_MODULES = import.meta.glob("./content/interact-ai/*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function rawFor(variantId: VariantId, file: string): string {
  const key = `./content/interact-ai/${variantId}/${file}`;
  const raw = RAW_MODULES[key];
  if (!raw) throw new Error(`Missing case study source: ${key}`);
  return raw;
}

function asVariantId(v: string): VariantId {
  return v === "v2" || v === "v3" || v === "v4" ? v : "v1";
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
  })),
}));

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
    ready: false,
    placeholder: "WizCommerce case studies & multi-variant critiques will load here once Astra finishes generating variants",
    cases: [],
    variants: VARIANTS,
    rankings: [],
    portfolioPick: null,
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
  const m = href.match(/^(?:\.\/)?(?:case-studies\/)?(0[1-4]-[a-z0-9-]+)\.md$/);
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

function parseCase(companyId: CompanyId, variantId: VariantId, meta: CaseStudyMeta, raw: string): CaseStudy {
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
    sourcePath: `interact-ai/${variantId}/${meta.file}`,
    title,
    sections,
    raw,
  };
}

const DOCUMENTS = new Map<string, CaseStudy>();
for (const variant of VARIANTS) {
  for (const meta of CASE_STUDY_META) {
    const cs = parseCase("interact-ai", variant.id, meta, rawFor(variant.id, meta.file));
    DOCUMENTS.set(docKey("interact-ai", meta.slug, variant.id), cs);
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

export function rawSource(cs: CaseStudy): string {
  return cs.raw;
}
