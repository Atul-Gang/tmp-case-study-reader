export interface TextAnchor {
  exact: string;
  prefix: string;
  suffix: string;
  start: number;
  end: number;
}

const CONTEXT = 48;
const INLINE_PARENTS = new Set([
  "P", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "A", "EM", "STRONG", "CODE", "MARK", "SPAN", "B", "I", "S", "DEL", "FIGCAPTION", "BLOCKQUOTE", "TD", "TH",
]);

/** Text nodes that make up a section's anchorable text, in document order. */
export function getTextNodes(root: Node): Text[] {
  const nodes: Text[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest("[data-noanchor]")) return NodeFilter.FILTER_REJECT;
      const value = node.nodeValue ?? "";
      if (!/\S/.test(value) && value.includes("\n") && !INLINE_PARENTS.has(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  return nodes;
}

export function getText(root: Node): string {
  return getTextNodes(root).map((n) => n.nodeValue ?? "").join("");
}

function pointToOffset(root: Node, nodes: Text[], container: Node, offset: number): number {
  if (container.nodeType === Node.TEXT_NODE) {
    let pos = 0;
    for (const n of nodes) {
      if (n === container) return pos + Math.min(offset, n.length);
      pos += n.length;
    }
  }
  const probe = document.createRange();
  probe.setStart(root, 0);
  try {
    probe.setEnd(container, offset);
  } catch {
    return 0;
  }
  let pos = 0;
  for (const n of nodes) {
    if (!probe.intersectsNode(n)) break;
    if (n === container) {
      pos += Math.min(offset, n.length);
      break;
    }
    pos += n.length;
  }
  return pos;
}

/** Convert a DOM Range (already clamped to `root`) into a quote anchor. */
export function anchorFromRange(root: HTMLElement, range: Range): TextAnchor | null {
  const nodes = getTextNodes(root);
  const text = nodes.map((n) => n.nodeValue ?? "").join("");
  let start = pointToOffset(root, nodes, range.startContainer, range.startOffset);
  let end = pointToOffset(root, nodes, range.endContainer, range.endOffset);
  if (end < start) [start, end] = [end, start];
  while (start < end && /\s/.test(text[start])) start++;
  while (end > start && /\s/.test(text[end - 1])) end--;
  if (end - start < 1) return null;
  return {
    exact: text.slice(start, end),
    prefix: text.slice(Math.max(0, start - CONTEXT), start),
    suffix: text.slice(end, end + CONTEXT),
    start,
    end,
  };
}

function commonSuffixLen(a: string, b: string): number {
  let i = 0;
  while (i < a.length && i < b.length && a[a.length - 1 - i] === b[b.length - 1 - i]) i++;
  return i;
}

function commonPrefixLen(a: string, b: string): number {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

/** Find the best position of an anchor's exact text, scored by surrounding context. */
export function locate(text: string, anchor: TextAnchor): [number, number] | null {
  const { exact, prefix, suffix } = anchor;
  if (!exact) return null;
  if (text.slice(anchor.start, anchor.end) === exact &&
      text.slice(Math.max(0, anchor.start - prefix.length), anchor.start) === prefix &&
      text.slice(anchor.end, anchor.end + suffix.length) === suffix) {
    return [anchor.start, anchor.end];
  }
  let best: { at: number; score: number } | null = null;
  let from = 0;
  for (;;) {
    const at = text.indexOf(exact, from);
    if (at === -1) break;
    const before = text.slice(Math.max(0, at - prefix.length), at);
    const after = text.slice(at + exact.length, at + exact.length + suffix.length);
    const score =
      commonSuffixLen(before, prefix) + commonPrefixLen(after, suffix) - Math.abs(at - anchor.start) / 100000;
    if (!best || score > best.score) best = { at, score };
    from = at + 1;
  }
  return best ? [best.at, best.at + exact.length] : null;
}

/** Number of times the exact text appears in the section, for disambiguation in exports. */
export function occurrences(text: string, exact: string): number {
  if (!exact) return 0;
  let count = 0;
  let from = 0;
  for (;;) {
    const at = text.indexOf(exact, from);
    if (at === -1) return count;
    count++;
    from = at + 1;
  }
}

/** Wrap the character range [start, end) of root's anchorable text in <mark> elements. */
export function wrapRange(root: HTMLElement, start: number, end: number, decorate: (mark: HTMLElement) => void): HTMLElement[] {
  const nodes = getTextNodes(root);
  const marks: HTMLElement[] = [];
  let pos = 0;
  for (const node of nodes) {
    const len = node.length;
    const nodeStart = pos;
    const nodeEnd = pos + len;
    pos = nodeEnd;
    if (nodeEnd <= start) continue;
    if (nodeStart >= end) break;
    const a = Math.max(start, nodeStart) - nodeStart;
    const b = Math.min(end, nodeEnd) - nodeStart;
    if (b <= a) continue;
    let target = node;
    if (b < len) target.splitText(b);
    if (a > 0) target = target.splitText(a);
    if (!/\S/.test(target.nodeValue ?? "") && target.parentElement && !INLINE_PARENTS.has(target.parentElement.tagName)) {
      continue;
    }
    const mark = document.createElement("mark");
    decorate(mark);
    target.parentNode?.insertBefore(mark, target);
    mark.appendChild(target);
    marks.push(mark);
  }
  return marks;
}

const BLOCK_SELECTOR = "p, li, h1, h2, h3, h4, h5, h6, figcaption, blockquote, td, th, aside, pre";

/** Readable quote for [start, end), with paragraph breaks between block elements. */
export function quoteFor(root: HTMLElement, start: number, end: number): string {
  const nodes = getTextNodes(root);
  let pos = 0;
  let out = "";
  let lastBlock: Element | null = null;
  for (const node of nodes) {
    const len = node.length;
    const nodeStart = pos;
    pos += len;
    if (pos <= start) continue;
    if (nodeStart >= end) break;
    const piece = (node.nodeValue ?? "").slice(Math.max(start, nodeStart) - nodeStart, Math.min(end, pos) - nodeStart);
    const block = node.parentElement?.closest(BLOCK_SELECTOR) ?? null;
    if (lastBlock && block !== lastBlock) out += "\n\n";
    lastBlock = block;
    out += piece;
  }
  return normalizeQuote(out);
}

export function normalizeQuote(s: string): string {
  return s
    .replace(/\r/g, "")
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n\n");
}
