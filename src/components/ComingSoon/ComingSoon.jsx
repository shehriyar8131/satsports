import { Container } from 'react-bootstrap'
import './ComingSoon.css'

const STATS = [
  { num: '500+', label: 'Markets' },
  { num: '24/7', label: 'Live Betting' },
  { num: '100%', label: 'Secure' },
]

function ComingSoon() {
  return (
    <section className="coming-section">
      {/* Decorative background */}
      <div className="cs-blob cs-blob-1" />
      <div className="cs-blob cs-blob-2" />
      <div className="cs-blob cs-blob-3" />
      <div className="cs-noise" />
      <div className="cs-grid" />

      <Container className="coming-inner">

        {/* Top label */}
        <div className="cs-top-label">
          <span className="cs-dot" />
          <span>Myplay247 · Powered by ♠ Betfair</span>
        </div>

        {/* Heading */}
        <h1 className="cs-heading">
          <span className="cs-line-1">Something</span>
          <span className="cs-line-2">Extraordinary</span>
          <span className="cs-line-3">is Coming</span>
        </h1>

        {/* Subtext */}
        <p className="cs-sub">
          The ultimate sports betting platform is almost here.<br className="d-none d-md-block" />
          Bigger markets. Smarter odds. Unmatched experience.
        </p>

        {/* Stats */}
        <div className="cs-stats">
          {STATS.map((s, i) => (
            <>
              <div key={s.label} className="cs-stat">
                <span className="cs-stat-num">{s.num}</span>
                <span className="cs-stat-label">{s.label}</span>
              </div>
              {i < STATS.length - 1 && <div key={`div-${i}`} className="cs-stat-divider" />}
            </>
          ))}
        </div>

      </Container>
    </section>
  )
}

export default ComingSoon
