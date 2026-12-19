import { getText } from "./anchor";
import type { CaseStudy } from "./content";

const cache = new Map<string, string>();

/** Anchorable plain text of a section exactly as the reader renders it. */
export function sectionText(cs: CaseStudy, sectionIndex: number): string {
  const key = `${cs.companyId}:${cs.slug}:${cs.variantId}#${sectionIndex}`;
  let text = cache.get(key);
  if (text === undefined) {
    const div = document.createElement("div");
    div.innerHTML = cs.sections[sectionIndex]?.html ?? "";
    text = getText(div);
    cache.set(key, text);
  }
  return text;
}
