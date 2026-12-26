import { useState, useEffect } from 'react'
import logo from './assets/logo.jpeg'
import Loader from './Loader'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Start fade out at 2.2s, fully hide at 2.6s
    const fadeTimer = setTimeout(() => setFadeOut(true), 2200)
    const hideTimer = setTimeout(() => setLoading(false), 2600)
    return () => { clearTimeout(fadeTimer); clearTimeout(hideTimer) }
  }, [])

  return (
    <>
      {loading && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 999,
          transition: 'opacity 0.4s ease',
          opacity: fadeOut ? 0 : 1,
          pointerEvents: fadeOut ? 'none' : 'all'
        }}>
          <Loader />
        </div>
      )}

      <div className="page" style={{ opacity: loading && !fadeOut ? 0 : 1, transition: 'opacity 0.4s ease' }}>

        {/* Ambient blobs */}
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />

        {/* Noise overlay */}
        <div className="noise" />

        {/* Grid lines */}
        <div className="grid" />

        <div className="content">

          {/* Top label */}
          <div className="top-label">
            <span className="dot" />
            <span>Myplay247 · Powered by ♠ Betfair</span>
          </div>

          {/* Logo */}
          <div className="logo-ring">
            <div className="logo-glow" />
            <img src={logo} alt="Myplay247" className="logo" />
          </div>

          {/* Main text */}
          <h1 className="heading">
            <span className="line-1">Something</span>
            <span className="line-2">Extraordinary</span>
            <span className="line-3">is Coming</span>
          </h1>

          <p className="sub">
            The ultimate sports betting platform is almost here.<br />
            Bigger markets. Smarter odds. Unmatched experience.
          </p>

          {/* Stats */}
          <div className="stats">
            <div className="stat">
              <span className="stat-num">500+</span>
              <span className="stat-label">Markets</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">24/7</span>
              <span className="stat-label">Live Betting</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">100%</span>
              <span className="stat-label">Secure</span>
            </div>
          </div>

          {/* Footer */}
          <p className="footer">© 2025 Myplay247. All rights reserved.</p>

        </div>
      </div>
    </>
  )
}

export default App
