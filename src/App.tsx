import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { anchorFromRange, locate, quoteFor, type TextAnchor } from "./anchor";
import { Article } from "./components/Article";
import { Margin, type MarginFilter } from "./components/Margin";
import { Toc } from "./components/Toc";
import { TopBar } from "./components/TopBar";
import { Confirm, SelectionPopover, Sheet, type PopoverState } from "./components/ui";
import { CASE_STUDIES, RAW_SOURCES, SUITE_NOTES_HTML } from "./content";
import { SEVERITY_LABEL, SEVERITY_ORDER, useCritiques } from "./critiques";
import revision from "./data/revision.json";
import { buildAllExport, buildCaseExport, copyText, downloadMarkdown } from "./exportMd";
import { sectionText } from "./sectionText";
import { useComments, type Draft } from "./store";

function slugFromHash(hash: string): string {
  const key = decodeURIComponent(hash.replace(/^#\/?/, "")).split("/")[0];
  const match = CASE_STUDIES.find((cs) => cs.slug === key || cs.num === key || cs.num === key.padStart(2, "0"));
  return (match ?? CASE_STUDIES[0]).slug;
}

function useRoute() {
  const [slug, setSlug] = useState(() => slugFromHash(window.location.hash));
  useEffect(() => {
    const sync = () => {
      const next = slugFromHash(window.location.hash);
      if (window.location.hash !== `#/${next}`) history.replaceState(null, "", `#/${next}`);
      setSlug(next);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return slug;
}

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const on = () => setMatches(mql.matches);
    mql.addEventListener("change", on);
    return () => mql.removeEventListener("change", on);
  }, [query]);
  return matches;
}

const wordCount = (raw: string) =>
  raw
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/[#*_`>[\]()]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

interface PendingSelection {
  sectionSlug: string;
  anchor: TextAnchor;
  quote: string;
}

export function App() {
  const slug = useRoute();
  const cs = CASE_STUDIES.find((c) => c.slug === slug)!;
  const { bySlug, add, edit, remove, clear } = useComments();
  const crit = useCritiques();
  const isWide = useMedia("(min-width: 1280px)");

  const [marginOpen, setMarginOpen] = useState(isWide);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [filter, setFilter] = useState<MarginFilter>("all");
  const [flashSection, setFlashSection] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState(0);
  const [popover, setPopover] = useState<PopoverState | null>(null);
  const [suiteOpen, setSuiteOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const pendingRef = useRef<PendingSelection | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<number>();

  const comments = bySlug[slug] ?? [];
  const critiques = crit.visibleBySlug(slug);

  useEffect(() => setMarginOpen(isWide), [isWide]);

  useEffect(() => {
    document.title = `${cs.num} · ${cs.title} — Interact AI review`;
    window.scrollTo({ top: 0 });
    setDraft(null);
    setActiveId(null);
    setPopover(null);
    setActiveSection(0);
  }, [cs]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const numbers = useMemo(() => {
    const m = new Map<string, string>();
    comments.forEach((c, i) => m.set(c.id, String(i + 1)));
    critiques.forEach((p, i) => m.set(p.uid, `A${i + 1}`));
    return m;
  }, [comments, critiques]);

  const orphans = useMemo(() => {
    const s = new Set<string>();
    for (const c of comments) {
      if (c.kind === "inline" && c.anchor && !locate(sectionText(cs, c.sectionIndex), c.anchor)) s.add(c.id);
    }
    return s;
  }, [comments, cs]);

  const counts = useMemo(
    () => Object.fromEntries(CASE_STUDIES.map((c) => [c.slug, bySlug[c.slug]?.length ?? 0])),
    [bySlug],
  );
  const aiCounts = Object.fromEntries(CASE_STUDIES.map((c) => [c.slug, crit.visibleBySlug(c.slug).length]));
  const includedAll = CASE_STUDIES.reduce((n, c) => n + crit.includedBySlug(c.slug).length, 0);

  const sectionCounts = useMemo(() => {
    const m = new Map<number, number>();
    comments.forEach((c) => m.set(c.sectionIndex, (m.get(c.sectionIndex) ?? 0) + 1));
    return m;
  }, [comments]);
  const sectionAiCounts = new Map<number, number>();
  critiques.forEach((p) => sectionAiCounts.set(p.sectionIndex, (sectionAiCounts.get(p.sectionIndex) ?? 0) + 1));

  // Selection → "Highlight & Comment" popover.
  useEffect(() => {
    let raf = 0;
    const evaluate = () => {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
        pendingRef.current = null;
        setPopover(null);
        return;
      }
      const range = sel.getRangeAt(0);
      const startNode = range.startContainer;
      const startEl = startNode.nodeType === Node.ELEMENT_NODE ? (startNode as Element) : startNode.parentElement;
      let body = startEl?.closest<HTMLElement>("[data-section-body]") ?? null;
      let r = range;
      if (!body) {
        const endEl =
          range.endContainer.nodeType === Node.ELEMENT_NODE ? (range.endContainer as Element) : range.endContainer.parentElement;
        body = endEl?.closest<HTMLElement>("[data-section-body]") ?? null;
        if (!body) {
          pendingRef.current = null;
          setPopover(null);
          return;
        }
        r = range.cloneRange();
        r.setStart(body, 0);
      } else if (!body.contains(range.endContainer)) {
        r = range.cloneRange();
        r.setEnd(body, body.childNodes.length);
      }
      const anchor = anchorFromRange(body, r);
      if (!anchor) {
        pendingRef.current = null;
        setPopover(null);
        return;
      }
      pendingRef.current = { sectionSlug: body.dataset.sectionBody!, anchor, quote: quoteFor(body, anchor.start, anchor.end) };
      const rects = r.getClientRects();
      const first = rects[0] ?? r.getBoundingClientRect();
      const box = r.getBoundingClientRect();
      const topLimit = 104;
      const below = first.top - 48 < topLimit;
      const x = Math.min(window.innerWidth - 110, Math.max(110, below ? box.left + box.width / 2 : first.left + first.width / 2));
      const y = below ? Math.min(window.innerHeight - 56, Math.max(topLimit, box.bottom + 10)) : first.top - 10;
      setPopover({ x, y, below });
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(evaluate);
    };
    const onSelChange = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        pendingRef.current = null;
        setPopover(null);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.shiftKey || e.key.startsWith("Arrow") || e.key === "Shift") schedule();
    };
    const onScroll = () => {
      if (pendingRef.current) schedule();
    };
    document.addEventListener("mouseup", schedule);
    document.addEventListener("keyup", onKeyUp);
    document.addEventListener("selectionchange", onSelChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mouseup", schedule);
      document.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("selectionchange", onSelChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Scroll spy for the contents rail.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const secs = document.querySelectorAll<HTMLElement>(".article .sec");
        let idx = 0;
        secs.forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.3) idx = Number(el.dataset.sectionIndex);
        });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = secs.length - 1;
        setActiveSection(idx);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [cs]);

  const ensureFilterShows = (kind: "mine" | "ai") => {
    setFilter((f) => (f === "all" || f === kind ? f : "all"));
  };

  const startInline = () => {
    const pending = pendingRef.current;
    if (!pending) return;
    const section = cs.sections.find((s) => s.slug === pending.sectionSlug);
    if (!section) return;
    setDraft({
      caseSlug: cs.slug,
      kind: "inline",
      sectionSlug: section.slug,
      sectionIndex: section.index,
      sectionHeading: section.heading,
      anchor: pending.anchor,
      quote: pending.quote,
    });
    window.getSelection()?.removeAllRanges();
    pendingRef.current = null;
    setPopover(null);
    setActiveId(null);
    ensureFilterShows("mine");
    setMarginOpen(true);
  };

  const startSection = (index: number) => {
    const section = cs.sections[index];
    setDraft({
      caseSlug: cs.slug,
      kind: "section",
      sectionSlug: section.slug,
      sectionIndex: section.index,
      sectionHeading: section.heading,
    });
    setActiveId(null);
    ensureFilterShows("mine");
    setMarginOpen(true);
  };

  const saveDraft = (body: string) => {
    if (!draft) return;
    const c = add(draft, body);
    setDraft(null);
    setActiveId(c.id);
    showToast(draft.kind === "inline" ? "Highlight saved" : "Section comment saved");
  };

  const pulse = (els: Element[]) => {
    els.forEach((el) => {
      el.classList.remove("pulse");
      void (el as HTMLElement).offsetWidth;
      el.classList.add("pulse");
      window.setTimeout(() => el.classList.remove("pulse"), 1700);
    });
  };

  const revealInText = (id: string) => {
    const esc = CSS.escape(id);
    const marks = Array.from(document.querySelectorAll(`.article mark[data-hl="${esc}"], .article mark[data-crit="${esc}"]`));
    if (marks.length) {
      marks[0].scrollIntoView({ block: "center", behavior: "smooth" });
      pulse(marks);
      return;
    }
    const c = comments.find((x) => x.id === id);
    const p = critiques.find((x) => x.uid === id);
    const index = c?.sectionIndex ?? p?.sectionIndex;
    if (index === undefined) return;
    const head = document.querySelector(`.article [data-sec-head="${CSS.escape(cs.sections[index].slug)}"]`);
    if (head) {
      head.scrollIntoView({ block: "start", behavior: "smooth" });
      pulse([head]);
    }
  };

  const selectCard = (id: string) => {
    setActiveId(id);
    if (!isWide) setMarginOpen(false);
    window.setTimeout(() => revealInText(id), isWide ? 0 : 220);
  };

  const onMarkClick = (id: string) => {
    setActiveId(id);
    ensureFilterShows(id.includes("::") ? "ai" : "mine");
    setMarginOpen(true);
  };

  const onShowSectionNotes = (index: number) => {
    setMarginOpen(true);
    setFlashSection(index);
    window.setTimeout(() => setFlashSection(null), 1400);
  };

  const jumpTo = (index: number) => {
    const el = document.getElementById(cs.sections[index].slug);
    el?.scrollIntoView({ block: "start", behavior: "smooth" });
  };

  const exportCurrent = () => buildCaseExport(cs, comments, crit.includedBySlug(slug));
  const exportAll = () => buildAllExport(bySlug, crit.includedBySlug);
  const summarize = (n: number, extra: number) =>
    `${n} ${n === 1 ? "comment" : "comments"}${extra ? ` + ${extra} AI ${extra === 1 ? "critique" : "critiques"}` : ""}`;

  const onCopyCurrent = async () => {
    const ok = await copyText(exportCurrent());
    showToast(ok ? `Copied for Astra · ${summarize(comments.length, crit.includedBySlug(slug).length)}` : "Couldn’t access the clipboard");
  };
  const onCopyAll = async () => {
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    const ok = await copyText(exportAll());
    showToast(ok ? `Copied all 4 · ${summarize(total, includedAll)}` : "Couldn’t access the clipboard");
  };
  const onDownloadCurrent = () => {
    downloadMarkdown(`astra-feedback-${cs.slug}.md`, exportCurrent());
    showToast(`Downloaded astra-feedback-${cs.slug}.md`);
  };
  const onDownloadAll = () => {
    downloadMarkdown("astra-feedback-all-case-studies.md", exportAll());
    showToast("Downloaded astra-feedback-all-case-studies.md");
  };

  const onImportFile = async (file: File) => {
    const result = crit.importJson(await file.text());
    if (result.error) showToast(result.error);
    else {
      const items = result.added.reduce((n, s) => n + s.items.length, 0);
      showToast(`Imported ${result.added.length} ${result.added.length === 1 ? "session" : "sessions"} · ${items} critiques`);
      setFilter("all");
      setMarginOpen(true);
    }
  };

  const summarySessions = crit.activeSession ? [crit.activeSession] : crit.sessions;
  const drawer = !isWide;

  return (
    <div className={`app ${marginOpen && !drawer ? "app--margin" : ""} ${crit.on ? "app--ai" : ""}`}>
      <TopBar
        cases={CASE_STUDIES}
        current={cs}
        counts={counts}
        aiCounts={aiCounts}
        revisionLabel={revision.label}
        currentCount={comments.length}
        includedCritiques={{ current: crit.includedBySlug(slug).length, all: includedAll }}
        marginOpen={marginOpen}
        critiquesOn={crit.on}
        sessions={crit.sessions}
        activeSessionId={crit.activeSessionId}
        onToggleCritiques={(on) => {
          crit.setOn(on);
          if (!on) setFilter("all");
          if (on && !crit.sessions.length) showToast("No critique sessions loaded yet. Import a JSON file from the session menu.");
        }}
        onSelectSession={crit.setSession}
        onShowSummary={() => setSummaryOpen(true)}
        onImport={() => fileRef.current?.click()}
        onRemoveSession={(id) => {
          crit.removeImported(id);
          showToast("Imported session removed");
        }}
        onToggleMargin={() => setMarginOpen((o) => !o)}
        onSuiteNotes={() => setSuiteOpen(true)}
        onCopyCurrent={onCopyCurrent}
        onCopyAll={onCopyAll}
        onDownloadCurrent={onDownloadCurrent}
        onDownloadAll={onDownloadAll}
      />

      <div className="layout">
        <aside className="rail">
          <Toc
            cs={cs}
            activeIndex={activeSection}
            counts={sectionCounts}
            aiCounts={sectionAiCounts}
            words={wordCount(RAW_SOURCES[cs.slug])}
            onJump={jumpTo}
          />
        </aside>

        <main className="reading" id="main">
          <Article
            key={cs.slug}
            cs={cs}
            comments={comments}
            critiques={critiques}
            numbers={numbers}
            draft={draft}
            activeId={activeId}
            onMarkClick={onMarkClick}
            onSectionComment={startSection}
            onShowSectionNotes={onShowSectionNotes}
          />
        </main>

        {drawer && marginOpen && <div className="scrim" onClick={() => setMarginOpen(false)} />}
        <Margin
          cs={cs}
          comments={comments}
          critiques={critiques}
          critiquesOn={crit.on}
          hasSessions={crit.sessions.length > 0}
          showSessionLabel={crit.activeSessionId === "all" && crit.sessions.length > 1}
          included={crit.include}
          numbers={numbers}
          orphans={orphans}
          draft={draft}
          activeId={activeId}
          flashSection={flashSection}
          filter={filter}
          open={marginOpen}
          drawer={drawer}
          onFilter={setFilter}
          onClose={() => setMarginOpen(false)}
          onSaveDraft={saveDraft}
          onCancelDraft={() => setDraft(null)}
          onEdit={(id, body) => {
            edit(slug, id, body);
            showToast("Comment updated");
          }}
          onDelete={(id) => {
            remove(slug, id);
            if (activeId === id) setActiveId(null);
            showToast("Comment deleted");
          }}
          onSelect={selectCard}
          onClearAll={() => setConfirmClear(true)}
          onToggleInclude={crit.toggleInclude}
          onIncludeMany={crit.setIncludeMany}
          onImport={() => fileRef.current?.click()}
        />
      </div>

      <SelectionPopover state={popover} onActivate={startInline} />

      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        hidden
        data-testid="critique-import"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void onImportFile(file);
          e.target.value = "";
        }}
      />

      <Sheet open={suiteOpen} onClose={() => setSuiteOpen(false)} eyebrow="Suite Notes · README.md" title="Interact AI case study suite">
        <div
          className="prose prose--notes"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a[data-case-link]")) setSuiteOpen(false);
          }}
          dangerouslySetInnerHTML={{ __html: SUITE_NOTES_HTML }}
        />
      </Sheet>

      <Sheet
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        eyebrow="AI critique · executive summary"
        title={crit.activeSession ? crit.activeSession.label : "All critique sessions"}
      >
        {summarySessions.map((s) => {
          const bySev = SEVERITY_ORDER.map((sev) => [sev, s.items.filter((i) => i.severity === sev).length] as const);
          return (
            <section key={s.sessionId} className="summary">
              {summarySessions.length > 1 && <h3 className="summary__label">{s.label}</h3>}
              <div className="summary__meta">
                {s.reviewer && <span>{s.reviewer}</span>}
                {s.createdAt && <span>{new Date(s.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</span>}
                <span>{s.source === "imported" ? "Imported" : "src/data/critique-sessions.json"}</span>
              </div>
              <div className="summary__body">
                {(s.summary || "No summary provided.").split(/\n{2,}/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="summary__stats">
                {bySev.map(([sev, n]) => (
                  <span key={sev} className={`sev sev--${sev}`}>
                    {n} {SEVERITY_LABEL[sev]}
                  </span>
                ))}
              </div>
              <table className="summary__table">
                <tbody>
                  {CASE_STUDIES.map((c) => {
                    const n = s.items.filter((i) => i.caseStudySlug === c.slug).length;
                    return (
                      <tr key={c.slug}>
                        <td className="summary__num">{c.num}</td>
                        <td>
                          <a href={`#/${c.slug}`} onClick={() => setSummaryOpen(false)}>
                            {c.title}
                          </a>
                        </td>
                        <td className="summary__n">{n}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          );
        })}
        {crit.unmatchedCount > 0 && (
          <p className="card__warn">
            {crit.unmatchedCount} critique {crit.unmatchedCount === 1 ? "item uses" : "items use"} a caseStudySlug that doesn’t match a
            case study and {crit.unmatchedCount === 1 ? "is" : "are"} hidden.
          </p>
        )}
      </Sheet>

      <Confirm
        open={confirmClear}
        title={`Clear all comments on Case Study ${cs.num}?`}
        body={
          <p>
            This removes {comments.length} {comments.length === 1 ? "comment" : "comments"} and their highlights from “{cs.title}”. This
            can’t be undone. AI critiques and other case studies are not affected.
          </p>
        }
        confirmLabel="Clear all"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          clear(slug);
          setConfirmClear(false);
          setDraft(null);
          setActiveId(null);
          showToast(`Cleared all comments on ${cs.num}`);
        }}
      />

      <div className={`toast ${toast ? "is-on" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
