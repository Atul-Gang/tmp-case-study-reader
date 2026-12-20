import type { CaseRanking, Company, PortfolioPick, VariantId } from "../content";

interface RankingsProps {
  company: Company;
  ranking: CaseRanking | null;
  portfolio: PortfolioPick | null;
  currentVariant: VariantId | null;
  mode: "case" | "portfolio";
  onMode: (mode: "case" | "portfolio") => void;
  onPickVariant: (variantId: VariantId) => void;
  onOpenReport?: () => void;
}

const scoreLabel = (score: number, scoreMax: number) => (scoreMax === 100 ? String(Math.round(score)) : score.toFixed(1));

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
        <span className="rank-row__score">{scoreLabel(row.score, row.scoreMax)}</span>
        {row.rank === 1 && <span className="rank-row__win">Winner</span>}
      </div>
      <p className="rank-row__verdict">{row.verdict}</p>
      {row.strengths?.length || row.weaknesses?.length ? (
        <dl className="rank-row__dims">
          {row.strengths?.length ? (
            <div>
              <dt>Strengths</dt>
              <dd>
                <ul>
                  {row.strengths.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
          {row.weaknesses?.length ? (
            <div>
              <dt>Weaknesses</dt>
              <dd>
                <ul>
                  {row.weaknesses.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>
      ) : (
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
      )}
    </button>
  );
}

export function RankingsPanel({ company, ranking, portfolio, currentVariant, mode, onMode, onPickVariant, onOpenReport }: RankingsProps) {
  const side = company.id === "side-projects" || company.id === "wizcommerce";
  return (
    <div className="rankings">
      <div className="rankings__tabs" role="tablist" aria-label="Rankings scope">
        <button type="button" role="tab" aria-selected={mode === "case"} className={mode === "case" ? "is-on" : ""} onClick={() => onMode("case")}>
          {side ? "This project" : "This case study"}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "portfolio"}
          className={mode === "portfolio" ? "is-on" : ""}
          onClick={() => onMode("portfolio")}
        >
          {side ? "Portfolio strategy" : "Portfolio overview"}
        </button>
      </div>

      {mode === "case" && ranking && (
        <>
          <p className="rankings__lead">
            {company.id === "side-projects"
              ? `Opus 5.5 ranked the three Side Projects treatments of this project. Recommended placement: ${ranking.placement ?? "unspecified"}.`
              : company.id === "wizcommerce"
                ? `The hiring-bar critique ranked the four WizCommerce treatments of this case study. Recommended placement: ${ranking.placement ?? "unspecified"}.`
                : `Opus 5.5 ranked the four ${company.name} treatments of this case study. Open a row to read that variant.`}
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
          {ranking.factCheckFlags && ranking.factCheckFlags.length > 0 && (
            <section className="rankings__note">
              <div className="eyebrow">Fact-check flags</div>
              <ul className="rankings__flags">
                {ranking.factCheckFlags.map((flag) => (
                  <li key={flag.claim}>
                    <strong>{flag.severity}</strong> · {flag.claim}
                    <span>{flag.fix}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}

      {mode === "case" && !ranking && <p className="rankings__empty">No rankings are loaded for this case study yet.</p>}

      {mode === "portfolio" && (
        <>
          {portfolio ? (
            <>
              <section className="rankings__note">
                <div className="eyebrow">{side ? "Executive summary" : "Portfolio-level pick"}</div>
                <p>{portfolio.executiveSummary ?? portfolio.recommendedStrategy}</p>
                {!side && <p>{portfolio.summary}</p>}
              </section>
              {side && portfolio.projectRanking && (
                <section className="rankings__note">
                  <div className="eyebrow">Project ranking and placement</div>
                  <ol className="rankings__projects">
                    {portfolio.projectRanking.map((row) => (
                      <li key={row.slug}>
                        <strong>
                          #{row.rank} {row.slug}
                        </strong>
                        <span>
                          {row.placement} · winner {row.winner} · {row.winnerScore}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p>
                    Homepage: {(portfolio.homepage ?? []).join(", ") || "—"}. Lab tiles: {(portfolio.labTiles ?? []).join(", ") || "—"}.
                    Archive or hold: {(portfolio.archiveOrHold ?? []).join(", ") || "—"}.
                  </p>
                </section>
              )}
              {side && portfolio.crossCuttingIssues && (
                <section className="rankings__note">
                  <div className="eyebrow">Cross-cutting issues</div>
                  <ul className="rankings__flags">
                    {portfolio.crossCuttingIssues.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}
              {side && portfolio.topFixes && (
                <section className="rankings__note">
                  <div className="eyebrow">Top fixes before publishing</div>
                  <ul className="rankings__flags">
                    {portfolio.topFixes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}
              {onOpenReport && (
                <p className="rankings__note">
                  <button type="button" className="btn btn--ghost" onClick={onOpenReport}>
                    Open full critique report
                  </button>
                </p>
              )}
              <div className="rankings__grid">
                {company.rankings.map((r) => (
                  <article key={r.caseStudyId} className="rankings__card">
                    <div className="eyebrow">{r.placement ?? r.caseStudyId.slice(0, 2)}</div>
                    <h3>{r.caseStudyTitle}</h3>
                    <ol>
                      {r.ordered.map((row) => (
                        <li key={row.variantId}>
                          <span>
                            #{row.rank} {row.variantLabel}
                          </span>
                          <span>{scoreLabel(row.score, row.scoreMax)}</span>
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
