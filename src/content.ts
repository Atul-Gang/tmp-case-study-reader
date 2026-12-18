import MarkdownIt from "markdown-it";
import readmeRaw from "./content/README.md?raw";
import cs01 from "./content/01-designing-an-ai-product-demo.md?raw";
import cs02 from "./content/02-we-were-timing-the-caller.md?raw";
import cs03 from "./content/03-how-much-space-should-an-ai-guide-take-up.md?raw";
import cs04 from "./content/04-one-conversation-multiple-interfaces.md?raw";

export interface Section {
  index: number;
  slug: string;
  heading: string;
  level: 1 | 2 | 3;
  isOpening: boolean;
  html: string;
}

export interface CaseStudy {
  num: string;
  slug: string;
  file: string;
  sourcePath: string;
  title: string;
  shortTitle: string;
  sections: Section[];
}

const SOURCES: { num: string; file: string; shortTitle: string; raw: string }[] = [
  { num: "01", file: "01-designing-an-ai-product-demo.md", shortTitle: "Product demo", raw: cs01 },
  { num: "02", file: "02-we-were-timing-the-caller.md", shortTitle: "Timing the caller", raw: cs02 },
  { num: "03", file: "03-how-much-space-should-an-ai-guide-take-up.md", shortTitle: "Guide space", raw: cs03 },
  { num: "04", file: "04-one-conversation-multiple-interfaces.md", shortTitle: "Many interfaces", raw: cs04 },
];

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

function parseCase(src: (typeof SOURCES)[number]): CaseStudy {
  const env = {};
  const tokens = md.parse(src.raw, env);
  const h1Idx = tokens.findIndex((t) => t.type === "heading_open" && t.tag === "h1");
  const title = h1Idx >= 0 ? tokens[h1Idx + 1].content : src.file;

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

  const slug = src.file.replace(/\.md$/, "");
  return {
    num: src.num,
    slug,
    file: src.file,
    sourcePath: `case-studies/${src.file}`,
    title,
    shortTitle: src.shortTitle,
    sections,
  };
}

export const CASE_STUDIES: CaseStudy[] = SOURCES.map(parseCase);

export const SUITE_NOTES_HTML: string = md.render(readmeRaw);

export const RAW_SOURCES: Record<string, string> = Object.fromEntries(
  SOURCES.map((s) => [s.file.replace(/\.md$/, ""), s.raw]),
);
