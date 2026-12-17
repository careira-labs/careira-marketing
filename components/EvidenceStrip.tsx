interface EvidenceItem {
  figure: string;
  label: string;
}

interface EvidenceStripProps {
  items: EvidenceItem[];
  footnote?: string;
}

export default function EvidenceStrip({ items, footnote }: EvidenceStripProps) {
  return (
    <div className="strip">
      <div className="items">
        {items.map((it, i) => (
          <div className="item" key={i}>
            <span className="figure">{it.figure}</span>
            <span className="label">{it.label}</span>
          </div>
        ))}
      </div>
      {footnote && <p className="footnote">{footnote}</p>}

      <style jsx>{`
        .strip {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .items {
          display: flex;
          gap: 3.5rem;
          flex-wrap: wrap;
        }

        .item {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .figure {
          font-size: 2.25rem;
          font-weight: 800;
          color: #FF7A6F;
          line-height: 1;
        }

        .label {
          font-size: 0.9375rem;
          font-weight: 500;
          color: #4C526A;
        }

        .footnote {
          font-size: 0.8125rem;
          color: #667085;
          margin: 1.25rem 0 0;
          max-width: 760px;
          line-height: 1.5;
        }

        @media (max-width: 768px) {
          .strip {
            padding: 0 1.25rem;
          }

          .items {
            gap: 2rem;
          }

          .figure {
            font-size: 1.875rem;
          }
        }
      `}</style>
    </div>
  );
}
