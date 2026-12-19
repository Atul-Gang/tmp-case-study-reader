import type { CaseRanking, Company, PortfolioPick, VariantId } from "../content";

interface RankingsProps {
  company: Company;
  ranking: CaseRanking | null;
  portfolio: PortfolioPick | null;
  currentVariant: VariantId | null;
  mode: "case" | "portfolio";
  onMode: (mode: "case" | "portfolio") => void;
  onPickVariant: (variantId: VariantId) => void;
}

function RankRow({
  row,
  active,
  onPick,
}: {
  row: CaseRanking["ordered"][number];
  active: boolean;
  onPick: () => void;
}) {
  return (
    <button type="button" className={`rank-row ${active ? "is-active" : ""} ${row.rank === 1 ? "is-winner" : ""}`} onClick={onPick}>
      <div className="rank-row__top">
        <span className="rank-row__place">#{row.rank}</span>
        <span className="rank-row__label">{row.variantLabel}</span>
        <span className="rank-row__score">{row.score.toFixed(1)}</span>
        {row.rank === 1 && <span className="rank-row__win">Winner</span>}
      </div>
      <p className="rank-row__verdict">{row.verdict}</p>
      <dl className="rank-row__dims">
        <div>
          <dt>Strongest</dt>
          <dd>{row.strongest}</dd>
        </div>
        <div>
          <dt>Weakness</dt>
          <dd>{row.weakness}</dd>
        </div>
        <div>
          <dt>Best reader fit</dt>
          <dd>{row.readerFit}</dd>
        </div>
      </dl>
    </button>
  );
}

export function RankingsPanel({ company, ranking, portfolio, currentVariant, mode, onMode, onPickVariant }: RankingsProps) {
  return (
    <div className="rankings">
      <div className="rankings__tabs" role="tablist" aria-label="Rankings scope">
        <button type="button" role="tab" aria-selected={mode === "case"} className={mode === "case" ? "is-on" : ""} onClick={() => onMode("case")}>
          This case study
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "portfolio"}
          className={mode === "portfolio" ? "is-on" : ""}
          onClick={() => onMode("portfolio")}
        >
          Portfolio overview
        </button>
      </div>

      {mode === "case" && ranking && (
        <>
          <p className="rankings__lead">
            Opus 5.5 ranked the four {company.name} treatments of this case study. Open a row to read that variant.
          </p>
          <div className="rankings__list">
            {ranking.ordered.map((row) => (
              <RankRow
                key={row.variantId}
                row={row}
                active={row.variantId === currentVariant}
                onPick={() => onPickVariant(row.variantId)}
              />
            ))}
          </div>
          <section className="rankings__note">
            <div className="eyebrow">Hybrid recommendation</div>
            <p>{ranking.overallRecommendation}</p>
          </section>
        </>
      )}

      {mode === "case" && !ranking && <p className="rankings__empty">No rankings are loaded for this case study yet.</p>}

      {mode === "portfolio" && (
        <>
          {portfolio ? (
            <>
              <section className="rankings__note">
                <div className="eyebrow">Portfolio-level pick</div>
                <p>{portfolio.recommendedStrategy}</p>
                <p>{portfolio.summary}</p>
              </section>
              <div className="rankings__grid">
                {company.rankings.map((r) => (
                  <article key={r.caseStudyId} className="rankings__card">
                    <div className="eyebrow">{r.caseStudyId.slice(0, 2)}</div>
                    <h3>{r.caseStudyTitle}</h3>
                    <ol>
                      {r.ordered.map((row) => (
                        <li key={row.variantId}>
                          <span>
                            #{row.rank} {row.variantLabel}
                          </span>
                          <span>{row.score.toFixed(1)}</span>
                        </li>
                      ))}
                    </ol>
                    <p>{r.overallRecommendation}</p>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <p className="rankings__empty">Portfolio rankings will appear here once this company’s variants are loaded.</p>
          )}
        </>
      )}
    </div>
  );
}
