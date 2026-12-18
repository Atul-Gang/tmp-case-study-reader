import { useEffect, useRef, useState } from "react";
import type { CaseStudy } from "../content";
import type { PlacedCritique } from "../critiques";
import { critiqueSortKey, SEVERITY_LABEL } from "../critiques";
import type { Draft, ReviewComment } from "../store";

export type MarginFilter = "all" | "mine" | "ai";

type Item =
  | { type: "comment"; sectionIndex: number; pos: number; comment: ReviewComment }
  | { type: "draft"; sectionIndex: number; pos: number; draft: Draft }
  | { type: "critique"; sectionIndex: number; pos: number; critique: PlacedCritique };

function Composer({
  initial = "",
  placeholder,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial?: string;
  placeholder: string;
  submitLabel: string;
  onSubmit: (body: string) => void;
  onCancel: () => void;
}) {
  const [value, setValue] = useState(initial);
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const ta = ref.current;
    if (!ta) return;
    ta.focus({ preventScroll: true });
    ta.setSelectionRange(ta.value.length, ta.value.length);
  }, []);

  useEffect(() => {
    const ta = ref.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.max(88, ta.scrollHeight)}px`;
  }, [value]);

  const submit = () => {
    if (value.trim()) onSubmit(value.trim());
  };

  return (
    <div className="composer">
      <textarea
        ref={ref}
        value={value}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            submit();
          } else if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            onCancel();
          }
        }}
      />
      <div className="composer__row">
        <span className="composer__hint">⌘ ↵ to save · Esc to cancel</span>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="btn btn--ink btn--sm" onClick={submit} disabled={!value.trim()}>
          {submitLabel}
        </button>
      </div>
    </div>
  );
}

function timeLabel(iso: string) {
  return new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

interface MarginProps {
  cs: CaseStudy;
  comments: ReviewComment[];
  critiques: PlacedCritique[];
  critiquesOn: boolean;
  hasSessions: boolean;
  showSessionLabel: boolean;
  included: Record<string, true>;
  numbers: Map<string, string>;
  orphans: Set<string>;
  draft: Draft | null;
  activeId: string | null;
  flashSection: number | null;
  filter: MarginFilter;
  open: boolean;
  drawer: boolean;
  onFilter: (f: MarginFilter) => void;
  onClose: () => void;
  onSaveDraft: (body: string) => void;
  onCancelDraft: () => void;
  onEdit: (id: string, body: string) => void;
  onDelete: (id: string) => void;
  onSelect: (id: string) => void;
  onClearAll: () => void;
  onToggleInclude: (uid: string, value: boolean) => void;
  onIncludeMany: (uids: string[], value: boolean) => void;
  onImport: () => void;
}

export function Margin(props: MarginProps) {
  const { cs, comments, critiques, critiquesOn, numbers, orphans, draft, activeId, flashSection, open, drawer, included } = props;
  const filter: MarginFilter = critiquesOn ? props.filter : "mine";
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const items: Item[] = [];
  if (filter !== "ai") {
    for (const c of comments) {
      items.push({ type: "comment", sectionIndex: c.sectionIndex, pos: c.kind === "section" ? -1 : c.anchor?.start ?? 0, comment: c });
    }
  }
  if (draft && draft.caseSlug === cs.slug) {
    items.push({
      type: "draft",
      sectionIndex: draft.sectionIndex,
      pos: draft.kind === "section" ? -0.9 : (draft.anchor?.start ?? 0) + 0.1,
      draft,
    });
  }
  if (filter !== "mine") {
    for (const p of critiques) items.push({ type: "critique", sectionIndex: p.sectionIndex, pos: critiqueSortKey(p), critique: p });
  }
  items.sort((a, b) => a.sectionIndex - b.sectionIndex || a.pos - b.pos);

  const groups: { sectionIndex: number; items: Item[] }[] = [];
  for (const item of items) {
    const g = groups[groups.length - 1];
    if (g && g.sectionIndex === item.sectionIndex) g.items.push(item);
    else groups.push({ sectionIndex: item.sectionIndex, items: [item] });
  }

  const scrollToEl = (el: Element | null) => {
    const box = scrollRef.current;
    if (!box || !el) return;
    box.scrollTo({ top: Math.max(0, (el as HTMLElement).offsetTop - 72), behavior: "smooth" });
  };

  useEffect(() => {
    if (!activeId) return;
    scrollToEl(scrollRef.current?.querySelector(`[data-card="${CSS.escape(activeId)}"]`) ?? null);
  }, [activeId, open, filter]);

  useEffect(() => {
    if (draft) scrollToEl(scrollRef.current?.querySelector(".card--draft") ?? null);
  }, [draft]);

  useEffect(() => {
    if (flashSection === null) return;
    scrollToEl(scrollRef.current?.querySelector(`[data-group="${flashSection}"]`) ?? null);
  }, [flashSection]);

  const sectionTitle = (index: number) => {
    const s = cs.sections[index];
    if (!s) return "Unknown section";
    return s.isOpening ? "Opening" : s.heading;
  };

  const includedHere = critiques.filter((p) => included[p.uid]).length;
  const countLabel =
    filter === "ai"
      ? `${critiques.length} AI ${critiques.length === 1 ? "critique" : "critiques"}`
      : `${comments.length} ${comments.length === 1 ? "comment" : "comments"}`;

  const renderCritique = (p: PlacedCritique) => {
    const { item } = p;
    const isActive = p.uid === activeId;
    const checked = !!included[p.uid];
    return (
      <div
        key={p.uid}
        data-card={p.uid}
        className={`card card--ai ${isActive ? "card--active" : ""} ${checked ? "card--included" : ""}`}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button, textarea, label, input")) return;
          props.onSelect(p.uid);
        }}
      >
        <div className="card__meta">
          <span className="card__pin card__pin--ai">{numbers.get(p.uid)}</span>
          <span className={`sev sev--${item.severity}`}>{SEVERITY_LABEL[item.severity]}</span>
          {item.category && <span className="card__cat">{item.category}</span>}
        </div>
        {item.title && <h4 className="card__title">{item.title}</h4>}
        {item.quote.trim() ? (
          <blockquote className="card__quote card__quote--ai">{p.anchor?.exact ?? item.quote.trim()}</blockquote>
        ) : (
          <p className="card__scope">Section-level critique</p>
        )}
        {!p.quoteFound && <p className="card__warn">Quote not found verbatim in this section.</p>}
        {!p.sectionMatched && item.sectionHeading && (
          <p className="card__warn">Heading “{item.sectionHeading}” not found; shown under the opening.</p>
        )}
        {item.critique && <p className="card__body">{item.critique}</p>}
        {item.suggestedFix && (
          <div className="card__fix">
            <span className="card__fix-label">Suggested fix</span>
            <p>{item.suggestedFix}</p>
          </div>
        )}
        <div className="card__foot">
          <label className="include">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => props.onToggleInclude(p.uid, e.target.checked)}
            />
            <span className="include__box" aria-hidden="true" />
            <span>Include in Astra Export</span>
          </label>
          {props.showSessionLabel && <span className="card__session">{p.session.label}</span>}
        </div>
      </div>
    );
  };

  const renderComment = (c: ReviewComment) => {
    const isActive = c.id === activeId;
    const isEditing = c.id === editingId;
    return (
      <div
        key={c.id}
        data-card={c.id}
        className={`card ${isActive ? "card--active" : ""}`}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button, textarea")) return;
          props.onSelect(c.id);
        }}
      >
        <div className="card__meta">
          <span className="card__pin" aria-label={`Comment ${numbers.get(c.id)}`}>
            {numbers.get(c.id)}
          </span>
          <span className="tag">{c.kind === "inline" ? "Inline highlight" : "Section"}</span>
          <span className="card__time">{timeLabel(c.updatedAt)}</span>
        </div>
        {c.kind === "inline" && <blockquote className="card__quote">{c.quote || c.anchor?.exact}</blockquote>}
        {orphans.has(c.id) && <p className="card__warn">This passage could no longer be found in the text.</p>}
        {isEditing ? (
          <Composer
            initial={c.body}
            placeholder="Edit comment"
            submitLabel="Update"
            onSubmit={(body) => {
              props.onEdit(c.id, body);
              setEditingId(null);
            }}
            onCancel={() => setEditingId(null)}
          />
        ) : (
          <p className="card__body">{c.body}</p>
        )}
        {!isEditing &&
          (confirmDeleteId === c.id ? (
            <div className="card__confirm">
              <span>Delete this comment{c.kind === "inline" ? " and its highlight" : ""}?</span>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirmDeleteId(null)}>
                Keep
              </button>
              <button
                type="button"
                className="btn btn--danger btn--sm"
                onClick={() => {
                  props.onDelete(c.id);
                  setConfirmDeleteId(null);
                }}
              >
                Delete
              </button>
            </div>
          ) : (
            <div className="card__actions">
              <button type="button" className="btn btn--link btn--sm" onClick={() => props.onSelect(c.id)}>
                {c.kind === "inline" ? "Show in text" : "Go to section"}
              </button>
              <span className="card__actions-spacer" />
              <button type="button" className="btn btn--link btn--sm" onClick={() => setEditingId(c.id)}>
                Edit
              </button>
              <button type="button" className="btn btn--link btn--sm" onClick={() => setConfirmDeleteId(c.id)}>
                Delete
              </button>
            </div>
          ))}
      </div>
    );
  };

  const renderDraft = (d: Draft) => (
    <div key="draft" className="card card--draft card--active">
      <div className="card__meta">
        <span className="tag tag--new">{d.kind === "inline" ? "New highlight" : "New section comment"}</span>
      </div>
      {d.kind === "inline" && d.quote && <blockquote className="card__quote">{d.quote}</blockquote>}
      {d.kind === "section" && <p className="card__scope">Applies to the whole section.</p>}
      <Composer
        placeholder={d.kind === "inline" ? "What should Astra change here?" : "Feedback on this whole section…"}
        submitLabel="Save comment"
        onSubmit={props.onSaveDraft}
        onCancel={props.onCancelDraft}
      />
    </div>
  );

  return (
    <aside className={`margin ${open ? "is-open" : ""} ${drawer ? "margin--drawer" : ""}`} aria-label="Comments" aria-hidden={!open}>
      <div className="margin__head">
        <div>
          <div className="eyebrow">Margin notes · {cs.num}</div>
          <div className="margin__count">{countLabel}</div>
        </div>
        <div className="margin__head-actions">
          {filter !== "ai" && (
            <button type="button" className="btn btn--link btn--sm" onClick={props.onClearAll} disabled={!comments.length}>
              Clear all
            </button>
          )}
          {drawer && (
            <button type="button" className="icon-btn" aria-label="Close comments" onClick={props.onClose}>
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {critiquesOn && (
        <div className="filters" role="tablist" aria-label="Filter margin notes">
          {(
            [
              ["all", "All", comments.length + critiques.length],
              ["mine", "My Notes", comments.length],
              ["ai", "AI Critiques", critiques.length],
            ] as const
          ).map(([key, label, n]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              className={`filters__tab ${filter === key ? "is-active" : ""} ${key === "ai" ? "filters__tab--ai" : ""}`}
              onClick={() => props.onFilter(key)}
            >
              {label}
              <span className="filters__n">{n}</span>
            </button>
          ))}
        </div>
      )}

      {critiquesOn && filter !== "mine" && critiques.length > 0 && (
        <div className="include-bar">
          <span>
            {includedHere} of {critiques.length} critiques in export
          </span>
          <span className="include-bar__actions">
            <button type="button" className="btn btn--link btn--sm" onClick={() => props.onIncludeMany(critiques.map((p) => p.uid), true)}>
              Select all
            </button>
            <button
              type="button"
              className="btn btn--link btn--sm"
              onClick={() => props.onIncludeMany(critiques.map((p) => p.uid), false)}
              disabled={!includedHere}
            >
              None
            </button>
          </span>
        </div>
      )}

      <div className="margin__scroll" ref={scrollRef}>
        {groups.length === 0 && filter === "ai" && (
          <div className="margin__empty margin__empty--ai">
            <p className="margin__empty-title">
              {props.hasSessions ? "No AI critiques on this case study in this session." : "No critique sessions loaded yet."}
            </p>
            <p>
              Built-in sessions come from <code>src/data/critique-sessions.json</code>. You can also load an ad-hoc session file.
            </p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={props.onImport}>
              Import Critique JSON
            </button>
          </div>
        )}
        {groups.length === 0 && filter !== "ai" && (
          <div className="margin__empty">
            <p className="margin__empty-title">No notes on this case study yet.</p>
            <p>
              Select any passage to <span className="hl-sample">highlight &amp; comment</span>, or hover a section heading and
              choose <em>+ Comment on section</em>.
            </p>
            <p className="margin__empty-small">Everything is saved in this browser and exported in reading order for Astra.</p>
          </div>
        )}

        {groups.map((g) => (
          <div key={g.sectionIndex} className={`group ${flashSection === g.sectionIndex ? "group--flash" : ""}`} data-group={g.sectionIndex}>
            <div className="group__head">
              <span className="group__num">{g.sectionIndex === 0 ? "—" : `§ ${String(g.sectionIndex).padStart(2, "0")}`}</span>
              <span className="group__title">{sectionTitle(g.sectionIndex)}</span>
            </div>
            {g.items.map((item) =>
              item.type === "draft"
                ? renderDraft(item.draft)
                : item.type === "comment"
                  ? renderComment(item.comment)
                  : renderCritique(item.critique),
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
