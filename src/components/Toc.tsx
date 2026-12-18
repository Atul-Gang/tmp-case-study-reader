import type { CaseStudy } from "../content";

interface TocProps {
  cs: CaseStudy;
  activeIndex: number;
  counts: Map<number, number>;
  aiCounts: Map<number, number>;
  words: number;
  onJump: (index: number) => void;
}

export function Toc({ cs, activeIndex, counts, aiCounts, words, onJump }: TocProps) {
  return (
    <nav className="toc" aria-label="Sections">
      <div className="eyebrow toc__eyebrow">Contents</div>
      <ol className="toc__list">
        {cs.sections.map((s) => {
          const n = counts.get(s.index) ?? 0;
          const ai = aiCounts.get(s.index) ?? 0;
          return (
            <li key={s.slug}>
              <button
                type="button"
                className={`toc__item ${activeIndex === s.index ? "is-active" : ""}`}
                onClick={() => onJump(s.index)}
                aria-current={activeIndex === s.index ? "location" : undefined}
              >
                <span className="toc__num">{s.isOpening ? "00" : String(s.index).padStart(2, "0")}</span>
                <span className="toc__text">{s.isOpening ? "Opening" : s.heading}</span>
                {(n > 0 || ai > 0) && (
                  <span className="toc__counts">
                    {n > 0 && <span className="toc__count" aria-label={`${n} comments`}>{n}</span>}
                    {ai > 0 && <span className="toc__count toc__count--ai" aria-label={`${ai} AI critiques`}>{ai}</span>}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="toc__meta">
        <div>{words.toLocaleString()} words · {Math.max(1, Math.round(words / 230))} min read</div>
        <div className="toc__hint">Select text to highlight. Hover a heading to comment on the whole section.</div>
      </div>
    </nav>
  );
}
