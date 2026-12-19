import { memo, useEffect, useLayoutEffect, useRef } from "react";
import type { TextAnchor } from "../anchor";
import { getText, locate, wrapRange } from "../anchor";
import type { CaseStudy, Section } from "../content";
import type { PlacedCritique } from "../critiques";
import type { Draft, ReviewComment } from "../store";

export interface MarkSpec {
  id: string;
  anchor: TextAnchor;
  n: string;
  variant: "mine" | "draft" | "ai";
  severity?: string;
}

export const DRAFT_ID = "__draft__";

const SectionBody = memo(function SectionBody({ section, marks }: { section: Section; marks: MarkSpec[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const signature = JSON.stringify(marks.map((m) => [m.id, m.anchor.exact, m.anchor.start, m.n, m.variant]));

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = section.html;
    const text = getText(el);
    const resolved = marks
      .map((m) => ({ m, pos: locate(text, m.anchor) }))
      .filter((r): r is { m: MarkSpec; pos: [number, number] } => r.pos !== null)
      .sort((a, b) => b.pos[1] - b.pos[0] - (a.pos[1] - a.pos[0]));
    for (const { m, pos } of resolved) {
      const segments = wrapRange(el, pos[0], pos[1], (mark) => {
        if (m.variant === "ai") {
          mark.className = "hl hl--ai";
          mark.dataset.crit = m.id;
          if (m.severity) mark.dataset.severity = m.severity;
        } else {
          mark.className = m.variant === "draft" ? "hl hl--draft" : "hl";
          mark.dataset.hl = m.id;
        }
      });
      const last = segments[segments.length - 1];
      if (last && m.variant !== "draft") {
        last.classList.add("hl--end");
        last.dataset.n = m.n;
      }
    }
  }, [section.html, signature]);

  return <div className="prose" data-section-body={section.slug} ref={ref} />;
});

interface ArticleProps {
  cs: CaseStudy;
  comments: ReviewComment[];
  critiques: PlacedCritique[];
  numbers: Map<string, string>;
  draft: Draft | null;
  activeId: string | null;
  onMarkClick: (id: string) => void;
  onSectionComment: (sectionIndex: number) => void;
  onShowSectionNotes: (sectionIndex: number) => void;
}

export function Article(props: ArticleProps) {
  const { cs, comments, critiques, numbers, draft, activeId, onMarkClick, onSectionComment, onShowSectionNotes } = props;
  const rootRef = useRef<HTMLElement>(null);

  const marksBySection = new Map<string, MarkSpec[]>();
  const pushMark = (sectionSlug: string, spec: MarkSpec) => {
    const list = marksBySection.get(sectionSlug) ?? [];
    list.push(spec);
    marksBySection.set(sectionSlug, list);
  };
  for (const p of critiques) {
    if (!p.anchor) continue;
    pushMark(cs.sections[p.sectionIndex].slug, {
      id: p.uid,
      anchor: p.anchor,
      n: numbers.get(p.uid) ?? "",
      variant: "ai",
      severity: p.item.severity,
    });
  }
  for (const c of comments) {
    if (c.kind !== "inline" || !c.anchor) continue;
    pushMark(c.sectionSlug, { id: c.id, anchor: c.anchor, n: numbers.get(c.id) ?? "", variant: "mine" });
  }
  if (draft?.kind === "inline" && draft.anchor && draft.caseSlug === cs.slug) {
    pushMark(draft.sectionSlug, { id: DRAFT_ID, anchor: draft.anchor, n: "", variant: "draft" });
  }

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.querySelectorAll(".hl--active, .sec-head--active").forEach((el) => {
      el.classList.remove("hl--active", "sec-head--active");
    });
    if (!activeId) return;
    const id = CSS.escape(activeId);
    root.querySelectorAll(`mark[data-hl="${id}"], mark[data-crit="${id}"]`).forEach((el) => el.classList.add("hl--active"));
    const c = comments.find((x) => x.id === activeId);
    const p = critiques.find((x) => x.uid === activeId);
    const headSlug = c?.kind === "section" ? c.sectionSlug : p && !p.anchor ? cs.sections[p.sectionIndex].slug : null;
    if (headSlug) root.querySelector(`[data-sec-head="${CSS.escape(headSlug)}"]`)?.classList.add("sec-head--active");
  });

  const onClick = (e: React.MouseEvent) => {
    const mark = (e.target as HTMLElement).closest("mark[data-hl], mark[data-crit]") as HTMLElement | null;
    if (!mark || mark.dataset.hl === DRAFT_ID) return;
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed) return;
    onMarkClick(mark.dataset.hl ?? mark.dataset.crit!);
  };

  const sectionCounts = new Map<number, number>();
  comments.forEach((c) => sectionCounts.set(c.sectionIndex, (sectionCounts.get(c.sectionIndex) ?? 0) + 1));
  const critCounts = new Map<number, number>();
  critiques.forEach((p) => critCounts.set(p.sectionIndex, (critCounts.get(p.sectionIndex) ?? 0) + 1));

  const actions = (section: Section, label: string) => {
    const count = sectionCounts.get(section.index) ?? 0;
    const ai = critCounts.get(section.index) ?? 0;
    return (
      <span className="sec-actions">
        {count > 0 && (
          <button type="button" className="sec-count" onClick={() => onShowSectionNotes(section.index)}>
            {count} {count === 1 ? "note" : "notes"}
          </button>
        )}
        {ai > 0 && (
          <button type="button" className="sec-count sec-count--ai" onClick={() => onShowSectionNotes(section.index)}>
            {ai} AI
          </button>
        )}
        <button type="button" className="sec-comment" onClick={() => onSectionComment(section.index)}>
          {label}
        </button>
      </span>
    );
  };

  return (
    <article className="article" ref={rootRef} onClick={onClick} aria-label={cs.title}>
      {cs.sections.map((section) => {
        return (
          <section key={`${cs.slug}-${section.slug}`} className="sec" data-section-index={section.index} id={section.slug}>
            {section.isOpening ? (
              <div className="kicker" data-sec-head={section.slug}>
                <span className="kicker__num">{cs.companyId === "side-projects" ? "Side Project" : "Case Study"} {cs.num}</span>
                <span className="kicker__rule" aria-hidden="true" />
                <span className="kicker__path">
                  {cs.variantId} · {cs.sourcePath}
                </span>
                {actions(section, "+ Comment on opening")}
              </div>
            ) : (
              <header className={`sec-head sec-head--h${section.level}`} data-sec-head={section.slug}>
                <span className="sec-head__num" aria-hidden="true">
                  § {String(section.index).padStart(2, "0")}
                </span>
                {section.level === 3 ? <h3>{section.heading}</h3> : <h2>{section.heading}</h2>}
                {actions(section, "+ Comment on section")}
              </header>
            )}
            <SectionBody section={section} marks={marksBySection.get(section.slug) ?? []} />
          </section>
        );
      })}
      <footer className="article__end" aria-hidden="true">
        <span>■</span>
      </footer>
    </article>
  );
}
