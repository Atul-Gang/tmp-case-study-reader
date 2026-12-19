import { occurrences } from "./anchor";
import type { CaseStudy, Company } from "./content";
import type { PlacedCritique } from "./critiques";
import { critiqueSortKey, SEVERITY_LABEL } from "./critiques";
import revision from "./data/revision.json";
import { sectionText } from "./sectionText";
import type { ReviewComment } from "./store";

const REVIEWER = "Atul Gang";
const MODEL = "GPT-6.3 Astra";

function formatTimestamp(d: Date): string {
  const local = d.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
  return `${local} (${d.toISOString().replace(/\.\d{3}Z$/, "Z")})`;
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function countLine(list: ReviewComment[], critiques: PlacedCritique[]): string {
  const inline = list.filter((c) => c.kind === "inline").length;
  const section = list.length - inline;
  const base = `${list.length + critiques.length} (${plural(inline, "inline highlight")} · ${plural(section, "section comment")}`;
  return critiques.length ? `${base} · ${plural(critiques.length, "selected AI critique")})` : `${base})`;
}

function blockquote(text: string): string {
  return `“${text}”`
    .split("\n")
    .map((l) => (l.trim() ? `> ${l}` : ">"))
    .join("\n");
}

export function sectionLabel(cs: CaseStudy, sectionIndex: number): string {
  const s = cs.sections[sectionIndex];
  if (!s) return "Unknown section";
  return s.isOpening ? "Opening (title, standfirst and introduction — before the first section heading)" : s.heading;
}

type Entry =
  | { type: "comment"; sectionIndex: number; key: number; c: ReviewComment }
  | { type: "critique"; sectionIndex: number; key: number; p: PlacedCritique };

function disambiguation(cs: CaseStudy, sectionIndex: number, exact: string, prefix: string, suffix: string): string | null {
  if (!exact || occurrences(sectionText(cs, sectionIndex), exact) < 2) return null;
  const pre = prefix.replace(/\s+/g, " ").trimStart().slice(-40);
  const post = suffix.replace(/\s+/g, " ").trimEnd().slice(0, 40);
  return `_This phrase appears more than once in the section. This note refers to the occurrence in: “…${pre}**${exact.replace(/\s+/g, " ")}**${post}…”_`;
}

function renderEntries(cs: CaseStudy, comments: ReviewComment[], critiques: PlacedCritique[], startNumber: number): string {
  const entries: Entry[] = [
    ...comments.map((c): Entry => ({
      type: "comment",
      sectionIndex: c.sectionIndex,
      key: c.kind === "section" ? -1 : c.anchor?.start ?? 0,
      c,
    })),
    ...critiques.map((p): Entry => ({ type: "critique", sectionIndex: p.sectionIndex, key: critiqueSortKey(p), p })),
  ].sort((a, b) => a.sectionIndex - b.sectionIndex || a.key - b.key);

  const out: string[] = [];
  let n = startNumber;
  let current: string | null = null;
  for (const e of entries) {
    const heading =
      e.type === "critique" && !e.p.sectionMatched ? e.p.sectionHeading || sectionLabel(cs, 0) : sectionLabel(cs, e.sectionIndex);
    if (heading !== current) {
      current = heading;
      out.push(`## ${heading}`, "");
    }
    if (e.type === "comment") {
      const c = e.c;
      if (c.kind === "inline") {
        out.push(`### ${n}. Inline Highlight`, "", blockquote(c.quote || c.anchor?.exact || ""), "");
        const note = c.anchor && disambiguation(cs, c.sectionIndex, c.anchor.exact, c.anchor.prefix, c.anchor.suffix);
        if (note) out.push(note, "");
      } else {
        out.push(`### ${n}. Section Comment`, "", `_Applies to the whole section “${c.sectionHeading}”._`, "");
      }
      out.push("**Atul’s comment / requested change:**", "", c.body.trim() || "_(No note — highlight only.)_", "");
    } else {
      const { item, session, anchor } = e.p;
      const meta = [SEVERITY_LABEL[item.severity], item.category].filter(Boolean).join(" · ");
      out.push(`### ${n}. AI Critique — ${item.title || "Untitled critique"}`, "");
      out.push(
        `_${session.label}${session.reviewer ? ` (${session.reviewer})` : ""} · ${meta}. Variant ${item.variantId}. Selected by Atul for this export._`,
        "",
      );
      if (item.quote.trim()) {
        out.push(blockquote(anchor?.exact ?? item.quote.trim()), "");
        if (!e.p.quoteFound) out.push("_Note: this quote was not found verbatim in the current text._", "");
        const note = anchor && disambiguation(cs, e.sectionIndex, anchor.exact, anchor.prefix, anchor.suffix);
        if (note) out.push(note, "");
      } else {
        out.push("_Applies to the whole section._", "");
      }
      if (item.critique) out.push("**Critique:**", "", item.critique, "");
      if (item.suggestedFix) out.push("**Suggested fix:**", "", item.suggestedFix, "");
    }
    n++;
  }
  return out.join("\n");
}

function instructions(paths: string[], hasCritiques: boolean): string {
  const files = paths.map((p) => `\`${p}\``).join(", ");
  const lines = [
    `## Instructions for ${MODEL}`,
    "",
    `Apply the revisions above to ${files}.`,
    "",
    "1. Work through the notes in order. Each one names the exact section heading it belongs to.",
    "2. **Inline Highlight:** find the quoted text verbatim in that section and revise that passage. Change only as much of the surrounding text as the comment needs.",
    "3. **Section Comment:** revise the section as a whole to address the note.",
  ];
  if (hasCritiques) {
    lines.push(
      "4. **AI Critique:** these come from a separate hiring-bar critique session and were hand-picked by Atul. Apply them, using the suggested fix as direction rather than final wording. Where an AI critique conflicts with Atul’s own comment, Atul’s comment wins.",
    );
  }
  let k = hasCritiques ? 5 : 4;
  lines.push(
    `${k++}. Preserve the overall voice: first person, plain and specific, calm in tone, with concrete numbers and product names kept exact. Do not add marketing language, summaries or new claims that aren’t in the source.`,
    `${k++}. Keep the markdown structure intact: headings (unless a note asks to change one), the \`**Next:**\` links and every \`<!-- Visual … -->\` placeholder comment.`,
    `${k++}. Return the complete revised markdown file(s), followed by a short changelog that maps each note number to what you changed. Flag any note you chose not to apply, with the reason.`,
    "",
  );
  return lines.join("\n");
}

const revisionLine = `- **Revision reviewed:** ${revision.label} (${revision.author}, ${revision.date})`;

function identityLines(company: Company, cs: CaseStudy): string[] {
  return [
    `- **Company:** ${company.name} (\`${company.id}\`)`,
    `- **Variant:** ${cs.variantId}`,
    `- **Source file:** \`${cs.sourcePath}\``,
  ];
}

export function buildCaseExport(
  company: Company,
  cs: CaseStudy,
  list: ReviewComment[],
  critiques: PlacedCritique[] = [],
  now = new Date(),
): string {
  const head = [
    `# Revision feedback — ${company.name} · Case Study ${cs.num}: ${cs.title}`,
    "",
    ...identityLines(company, cs),
    revisionLine,
    `- **Exported:** ${formatTimestamp(now)}`,
    `- **Reviewer:** ${REVIEWER}`,
    `- **Total comments:** ${countLine(list, critiques)}`,
    "",
    "---",
    "",
  ].join("\n");
  const body =
    list.length || critiques.length ? renderEntries(cs, list, critiques, 1) : "_No comments on this case study yet._\n";
  return `${head}${body}\n---\n\n${instructions([cs.sourcePath], critiques.length > 0)}`;
}

export function buildAllExport(
  company: Company,
  documents: CaseStudy[],
  commentsFor: (cs: CaseStudy) => ReviewComment[],
  critiquesFor: (cs: CaseStudy) => PlacedCritique[] = () => [],
  now = new Date(),
): string {
  const allComments = documents.flatMap((cs) => commentsFor(cs));
  const allCritiques = documents.flatMap((cs) => critiquesFor(cs));
  const out: string[] = [
    `# Revision feedback — ${company.name} case study suite`,
    "",
    `- **Company:** ${company.name} (\`${company.id}\`)`,
    revisionLine,
    `- **Exported:** ${formatTimestamp(now)}`,
    `- **Reviewer:** ${REVIEWER}`,
    `- **Total comments across all case studies:** ${countLine(allComments, allCritiques)}`,
    "",
    ...documents.map((cs) => {
      const n = commentsFor(cs).length + critiquesFor(cs).length;
      return `- Case Study ${cs.num} · ${cs.variantId}: \`${cs.sourcePath}\` — ${plural(n, "note")}`;
    }),
    "",
    "---",
    "",
  ];
  let n = 1;
  for (const cs of documents) {
    const list = commentsFor(cs);
    const crit = critiquesFor(cs);
    out.push(
      `# Case Study ${cs.num}: ${cs.title}`,
      "",
      ...identityLines(company, cs),
      `- **Comments:** ${countLine(list, crit)}`,
      "",
    );
    out.push(list.length || crit.length ? renderEntries(cs, list, crit, n) : "_No comments on this case study._\n");
    n += list.length + crit.length;
    out.push("---", "");
  }
  out.push(instructions(documents.map((cs) => cs.sourcePath), allCritiques.length > 0));
  return out.join("\n");
}

export function downloadMarkdown(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}
