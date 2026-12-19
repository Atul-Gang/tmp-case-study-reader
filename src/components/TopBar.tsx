import type { CaseStudy, CaseStudyMeta, Company, CompanyId, RankedVariant, VariantId, VariantMeta } from "../content";
import type { CritiqueSession } from "../critiques";
import { Menu, MenuItem } from "./ui";

interface TopBarProps {
  companies: Company[];
  company: Company;
  cases: CaseStudyMeta[];
  current: CaseStudy | null;
  variants: VariantMeta[];
  currentVariant: VariantId | null;
  variantBySlug: Record<string, VariantId>;
  rankFor: (variantId: VariantId) => RankedVariant | undefined;
  counts: Record<string, number>;
  aiCounts: Record<string, number>;
  revisionLabel: string;
  currentCount: number;
  includedCritiques: { current: number; all: number };
  marginOpen: boolean;
  critiquesOn: boolean;
  sessions: CritiqueSession[];
  activeSessionId: string;
  onSelectCompany: (id: CompanyId) => void;
  onSelectVariant: (id: VariantId) => void;
  onShowRankings: () => void;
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
  const home = p.current ? `#/${p.company.id}/${p.current.slug}/${p.current.variantId}` : `#/${p.company.id}`;

  return (
    <header className="topbar">
      <div className="topbar__row">
        <a className="wordmark" href={home} aria-label={`${p.company.name} case study review`}>
          <span className="wordmark__mark" aria-hidden="true" />
          <span className="wordmark__name">{p.company.name}</span>
          <span className="wordmark__sub">Portfolio reader</span>
        </a>

        <div className="company-switch" role="tablist" aria-label="Company">
          {p.companies.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={c.id === p.company.id}
              className={`company-switch__btn ${c.id === p.company.id ? "is-active" : ""}`}
              onClick={() => p.onSelectCompany(c.id)}
            >
              {c.name}
            </button>
          ))}
        </div>

        <nav className="switcher" aria-label="Case studies">
          {p.cases.map((cs) => {
            const active = p.current?.slug === cs.slug;
            const n = p.counts[cs.slug] ?? 0;
            const ai = p.critiquesOn ? p.aiCounts[cs.slug] ?? 0 : 0;
            const variant = p.variantBySlug[cs.slug] ?? p.currentVariant ?? "v1";
            return (
              <a
                key={cs.slug}
                href={`#/${p.company.id}/${cs.slug}/${variant}`}
                className={`switcher__tab ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
                title={cs.shortTitle}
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
          {!p.company.ready && (
            <button type="button" className="btn btn--quiet" onClick={p.onShowRankings} disabled>
              Rankings
            </button>
          )}
          <button type="button" className="btn btn--quiet" onClick={p.onSuiteNotes} disabled={!p.company.ready}>
            Suite Notes
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={p.onCopyCurrent}
            disabled={!p.current}
            title="Copy this case study’s feedback as Markdown"
          >
            Copy for Astra
          </button>
          <Menu
            label="Download comments"
            trigger={({ open, toggle }) => (
              <div className="split">
                <button type="button" className="btn btn--ink split__main" onClick={p.onDownloadCurrent} disabled={!p.current}>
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
                  This case study ({p.current?.num ?? "—"}) .md
                </MenuItem>
                <MenuItem
                  hint={`${Object.values(p.counts).reduce((a, b) => a + b, 0) + p.includedCritiques.all}`}
                  onClick={() => (close(), p.onDownloadAll())}
                >
                  Export All {p.cases.length} (.md)
                </MenuItem>
                <div className="menu__sep" />
                <div className="menu__section">Clipboard</div>
                <MenuItem onClick={() => (close(), p.onCopyCurrent())}>Copy Markdown — this case study</MenuItem>
                <MenuItem onClick={() => (close(), p.onCopyAll())}>Copy Markdown — all {p.cases.length}</MenuItem>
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

      {p.company.ready && p.current && (
        <div className="topbar__row topbar__row--variants">
          <div className="variant-switch" role="tablist" aria-label="Style variant">
            {p.variants.map((v) => {
              const rank = p.rankFor(v.id);
              const active = v.id === p.currentVariant;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`variant-pill ${active ? "is-active" : ""} ${rank?.rank === 1 ? "is-winner" : ""}`}
                  onClick={() => p.onSelectVariant(v.id)}
                >
                  <span className="variant-pill__label">{v.label}</span>
                  {rank && (
                    <span className="variant-pill__badge">
                      #{rank.rank} · {rank.scoreMax === 100 ? Math.round(rank.score) : rank.score.toFixed(1)}
                    </span>
                  )}
                  {rank?.rank === 1 && <span className="variant-pill__win">Winner</span>}
                </button>
              );
            })}
          </div>
          <button type="button" className="btn btn--quiet btn--sm" onClick={p.onShowRankings}>
            Rankings
          </button>
        </div>
      )}

      <div className="topbar__row topbar__row--sub">
        <div className="meta-chip" title="Revision under review and active critique session">
          <span className="meta-chip__dot" aria-hidden="true" />
          <span>{p.revisionLabel}</span>
          {p.current && (
            <>
              <span className="meta-chip__sep">·</span>
              <span className="meta-chip__file">{p.current.sourcePath}</span>
            </>
          )}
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
