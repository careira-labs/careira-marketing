interface Band {
  label: string;
  pct: number;
  color: string;
}

const FUNNEL = [
  { n: '420', label: 'Students' },
  { n: '318', label: 'Sharing a profile' },
  { n: '275', label: 'On a caseload' },
];

const BANDS: Band[] = [
  { label: 'Getting started', pct: 14, color: '#C7CED6' },
  { label: 'Taking shape', pct: 26, color: '#E6A23C' },
  { label: 'Interview-ready', pct: 38, color: '#5FA87A' },
  { label: 'Strongly competitive', pct: 22, color: '#2E7D52' },
];

export default function InstitutionDashboard() {
  return (
    <div className="artifact">
      <div className="head">
        <div>
          <span className="eyebrow">Cohort dashboard</span>
          <h3>BSc Computer Science, final year</h3>
        </div>
        <span className="live">Live</span>
      </div>

      {/* Reach funnel – mirrors the real adviser dashboard */}
      <div className="funnel">
        {FUNNEL.map((f, i) => (
          <div className="tile" key={i}>
            <span className="tile-n">{f.n}</span>
            <span className="tile-l">{f.label}</span>
          </div>
        ))}
      </div>

      {/* Readiness spread – institution's own signal */}
      <div className="block">
        <span className="block-title">Career-readiness spread</span>
        <div className="bar">
          {BANDS.map((b) => (
            <span key={b.label} className="seg" style={{ width: `${b.pct}%`, background: b.color }} title={`${b.label}: ${b.pct}%`} />
          ))}
        </div>
        <div className="legend">
          {BANDS.map((b) => (
            <span key={b.label} className="lg"><span className="dot" style={{ background: b.color }} />{b.label} {b.pct}%</span>
          ))}
        </div>
      </div>

      {/* vs national – reference data kept visibly separate */}
      <div className="vs">
        <div className="vs-ours">
          <span className="vs-figure">68%</span>
          <span className="vs-cap">of this cohort are pointing at highly-skilled work</span>
        </div>
        <div className="vs-ref">
          <span className="vs-ref-label">National benchmark for their subjects</span>
          <span className="vs-ref-figure">56%</span>
          <span className="vs-delta">+12 pts vs national</span>
        </div>
      </div>

      <div className="foot">
        <span>Aggregate and consent-based. Groups under 10 students are never shown.</span>
        <span className="foot-note">Illustrative. National figure: HESA Graduate Outcomes, subject-level.</span>
      </div>

      <style jsx>{`
        .artifact {
          background: #FFFFFF;
          border-top: 2px solid #FF7A6F;
          border-radius: 14px;
          padding: 1.75rem;
          width: 100%;
          max-width: 640px;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14), 0 2px 8px rgba(0, 0, 0, 0.06);
        }

        .head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .eyebrow {
          display: block;
          font-size: 0.6875rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #667085;
          margin-bottom: 0.375rem;
        }

        .head h3 {
          font-size: 1.125rem;
          font-weight: 700;
          color: #33374A;
          margin: 0;
          line-height: 1.3;
        }

        .live {
          flex-shrink: 0;
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #1F9D6B;
          background: rgba(31, 157, 107, 0.1);
          border-radius: 999px;
          padding: 0.25rem 0.625rem;
        }

        .funnel {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .tile {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          background: #F2F4F6;
          border-radius: 10px;
          padding: 1rem;
        }

        .tile-n {
          font-size: 1.5rem;
          font-weight: 700;
          color: #33374A;
        }

        .tile-l {
          font-size: 0.75rem;
          color: #667085;
        }

        .block {
          margin-bottom: 1.5rem;
        }

        .block-title {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: #33374A;
          margin-bottom: 0.75rem;
        }

        .bar {
          display: flex;
          height: 14px;
          border-radius: 7px;
          overflow: hidden;
          background: #F2F4F6;
        }

        .seg {
          height: 100%;
        }

        .legend {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 1.25rem;
          margin-top: 0.75rem;
        }

        .lg {
          display: inline-flex;
          align-items: center;
          gap: 0.375rem;
          font-size: 0.75rem;
          color: #4C526A;
        }

        .dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          display: inline-block;
        }

        .vs {
          display: flex;
          gap: 1.5rem;
          align-items: center;
          background: #FAFBFC;
          border: 1px solid #E5E7EB;
          border-radius: 10px;
          padding: 1.25rem;
        }

        .vs-ours {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          flex: 1;
        }

        .vs-figure {
          font-size: 1.75rem;
          font-weight: 800;
          color: #33374A;
          line-height: 1;
        }

        .vs-cap {
          font-size: 0.8125rem;
          color: #667085;
        }

        .vs-ref {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          padding-left: 1.5rem;
          border-left: 1px solid #E5E7EB;
        }

        .vs-ref-label {
          font-size: 0.75rem;
          color: #667085;
        }

        .vs-ref-figure {
          font-size: 1.25rem;
          font-weight: 700;
          color: #4C526A;
        }

        .vs-delta {
          font-size: 0.8125rem;
          font-weight: 700;
          color: #FF7A6F;
        }

        .foot {
          display: flex;
          justify-content: space-between;
          gap: 1.5rem;
          margin-top: 1rem;
          padding-top: 0.875rem;
          border-top: 1px solid #E5E7EB;
          font-size: 0.75rem;
          color: #667085;
        }

        .foot span {
          flex: 1 1 0;
          min-width: 0;
        }

        .foot-note {
          font-style: italic;
          text-align: right;
        }

        @media (max-width: 560px) {
          .artifact {
            padding: 1.25rem;
          }

          .funnel {
            gap: 0.5rem;
          }

          .tile {
            padding: 0.75rem;
          }

          .tile-n {
            font-size: 1.25rem;
          }

          .vs {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .vs-ref {
            padding-left: 0;
            border-left: none;
            padding-top: 1rem;
            border-top: 1px solid #E5E7EB;
            width: 100%;
          }

          .foot {
            flex-direction: column;
            gap: 0.375rem;
          }

          .foot-note {
            text-align: left;
          }
        }
      `}</style>
    </div>
  );
}
