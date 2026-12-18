import type { CaseStudy } from "../content";
import type { CritiqueSession } from "../critiques";
import { Menu, MenuItem } from "./ui";

interface TopBarProps {
  cases: CaseStudy[];
  current: CaseStudy;
  counts: Record<string, number>;
  aiCounts: Record<string, number>;
  revisionLabel: string;
  currentCount: number;
  includedCritiques: { current: number; all: number };
  marginOpen: boolean;
  critiquesOn: boolean;
  sessions: CritiqueSession[];
  activeSessionId: string;
  onToggleCritiques: (on: boolean) => void;
  onSelectSession: (id: string) => void;
  onShowSummary: () => void;
  onImport: () => void;
  onRemoveSession: (id: string) => void;
  onToggleMargin: () => void;
  onSuiteNotes: () => void;
  onCopyCurrent: () => void;
  onCopyAll: () => void;
  onDownloadCurrent: () => void;
  onDownloadAll: () => void;
}

const shortSessionLabel = (s: CritiqueSession) => s.label.split(/\s[—–-]\s/)[0] || s.sessionId;

export function TopBar(p: TopBarProps) {
  const activeSession = p.sessions.find((s) => s.sessionId === p.activeSessionId) ?? null;
  const sessionLabel = !p.sessions.length ? "No sessions" : activeSession ? shortSessionLabel(activeSession) : "All sessions";
  const hasSummary = activeSession ? !!activeSession.summary : p.sessions.some((s) => s.summary);

  return (
    <header className="topbar">
      <div className="topbar__row">
        <a className="wordmark" href={`#/${p.cases[0].slug}`} aria-label="Interact AI case study review">
          <span className="wordmark__mark" aria-hidden="true" />
          <span className="wordmark__name">Interact AI</span>
          <span className="wordmark__sub">Case study review</span>
        </a>

        <nav className="switcher" aria-label="Case studies">
          {p.cases.map((cs) => {
            const active = cs.slug === p.current.slug;
            const n = p.counts[cs.slug] ?? 0;
            const ai = p.critiquesOn ? p.aiCounts[cs.slug] ?? 0 : 0;
            return (
              <a
                key={cs.slug}
                href={`#/${cs.slug}`}
                className={`switcher__tab ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
                title={cs.title}
              >
                <span className="switcher__num">{cs.num}</span>
                <span className="switcher__title">{cs.shortTitle}</span>
                {n > 0 && (
                  <span className="switcher__badge" aria-label={`${n} comments`}>
                    {n}
                  </span>
                )}
                {ai > 0 && (
                  <span className="switcher__badge switcher__badge--ai" aria-label={`${ai} AI critiques`}>
                    {ai}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        <div className="topbar__actions">
          <button type="button" className="btn btn--quiet" onClick={p.onSuiteNotes}>
            Suite Notes
          </button>
          <button type="button" className="btn btn--ghost" onClick={p.onCopyCurrent} title="Copy this case study’s feedback as Markdown">
            Copy for Astra
          </button>
          <Menu
            label="Download comments"
            trigger={({ open, toggle }) => (
              <div className="split">
                <button type="button" className="btn btn--ink split__main" onClick={p.onDownloadCurrent}>
                  <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M7 1.5v8M3.5 6.5L7 10l3.5-3.5M2 12.5h10" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                  Download Comments (.md)
                </button>
                <button
                  type="button"
                  className="btn btn--ink split__caret"
                  aria-label="More export options"
                  aria-expanded={open}
                  onClick={toggle}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                    <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </button>
              </div>
            )}
          >
            {(close) => (
              <>
                <div className="menu__section">Download</div>
                <MenuItem hint={`${p.currentCount + p.includedCritiques.current}`} onClick={() => (close(), p.onDownloadCurrent())}>
                  This case study ({p.current.num}) .md
                </MenuItem>
                <MenuItem
                  hint={`${Object.values(p.counts).reduce((a, b) => a + b, 0) + p.includedCritiques.all}`}
                  onClick={() => (close(), p.onDownloadAll())}
                >
                  Export All 4 (.md)
                </MenuItem>
                <div className="menu__sep" />
                <div className="menu__section">Clipboard</div>
                <MenuItem onClick={() => (close(), p.onCopyCurrent())}>Copy Markdown — this case study</MenuItem>
                <MenuItem onClick={() => (close(), p.onCopyAll())}>Copy Markdown — all 4</MenuItem>
                <div className="menu__foot">
                  {p.includedCritiques.all
                    ? `Includes ${p.includedCritiques.all} AI ${p.includedCritiques.all === 1 ? "critique" : "critiques"} you selected.`
                    : "Your comments only. Tick “Include in Astra Export” on AI critiques to add them."}
                </div>
              </>
            )}
          </Menu>
        </div>
      </div>

      <div className="topbar__row topbar__row--sub">
        <div className="meta-chip" title="Revision under review and active critique session">
          <span className="meta-chip__dot" aria-hidden="true" />
          <span>{p.revisionLabel}</span>
          <span className="meta-chip__sep">·</span>
          <span className="meta-chip__file">{p.current.sourcePath}</span>
          {p.critiquesOn && p.sessions.length > 0 && (
            <>
              <span className="meta-chip__sep">·</span>
              <span className="meta-chip__session">{sessionLabel}</span>
            </>
          )}
        </div>

        <div className="topbar__tools">
          <label className={`toggle ${p.critiquesOn ? "is-on" : ""}`}>
            <input
              type="checkbox"
              role="switch"
              checked={p.critiquesOn}
              aria-checked={p.critiquesOn}
              onChange={(e) => p.onToggleCritiques(e.target.checked)}
            />
            <span className="toggle__track" aria-hidden="true">
              <span className="toggle__thumb" />
            </span>
            <span className="toggle__label">AI Critiques</span>
          </label>

          <Menu
            label="Critique sessions"
            className={p.critiquesOn ? "" : "is-muted"}
            trigger={({ open, toggle }) => (
              <button type="button" className="btn btn--quiet btn--sm session-btn" aria-expanded={open} onClick={toggle}>
                {sessionLabel}
                <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            )}
          >
            {(close) => (
              <>
                <div className="menu__section">Critique sessions</div>
                {p.sessions.length === 0 && <div className="menu__empty">None loaded yet.</div>}
                {p.sessions.map((s) => (
                  <MenuItem
                    key={s.sessionId}
                    checked={p.activeSessionId === s.sessionId}
                    hint={`${s.items.length}${s.source === "imported" ? " · imported" : ""}`}
                    onClick={() => {
                      close();
                      p.onSelectSession(s.sessionId);
                      p.onToggleCritiques(true);
                    }}
                  >
                    {s.label}
                  </MenuItem>
                ))}
                {p.sessions.length > 1 && (
                  <MenuItem
                    checked={p.activeSessionId === "all"}
                    hint={`${p.sessions.reduce((n, s) => n + s.items.length, 0)}`}
                    onClick={() => {
                      close();
                      p.onSelectSession("all");
                      p.onToggleCritiques(true);
                    }}
                  >
                    All Sessions
                  </MenuItem>
                )}
                <div className="menu__sep" />
                <MenuItem disabled={!hasSummary} onClick={() => (close(), p.onShowSummary())}>
                  Executive summary
                </MenuItem>
                <MenuItem onClick={() => (close(), p.onImport())}>Import Critique JSON…</MenuItem>
                {activeSession?.source === "imported" && (
                  <MenuItem onClick={() => (close(), p.onRemoveSession(activeSession.sessionId))}>
                    Remove imported session
                  </MenuItem>
                )}
              </>
            )}
          </Menu>

          <button
            type="button"
            className={`count-pill ${p.marginOpen ? "is-on" : ""}`}
            onClick={p.onToggleMargin}
            aria-pressed={p.marginOpen}
            title={p.marginOpen ? "Hide comments margin" : "Show comments margin"}
          >
            <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M2 2.5h10v7H6l-3 2.5v-2.5H2z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
            </svg>
            <span className="count-pill__n">{p.currentCount}</span>
            <span className="count-pill__label">{p.currentCount === 1 ? "comment" : "comments"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
