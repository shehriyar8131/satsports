import { useState } from 'react'
import './Sidebar.css'

const SPORTS = [
  { icon: '🏏', label: 'Cricket' },
  { icon: '⚽', label: 'Soccer' },
  { icon: '📅', label: 'Soccer Fixtures' },
  { icon: '🎾', label: 'Tennis' },
  { icon: '📅', label: 'Tennis Fixtures' },
  { icon: '🏇', label: 'Horse Racing' },
  { icon: '📋', label: 'Horse Race Todays Card' },
  { icon: '🐕', label: 'Greyhound Racing' },
  { icon: '📋', label: 'Greyhound Todays Card' },
  { icon: '📝', label: 'Blog' },
]

function Sidebar() {
  const [mode, setMode]     = useState('Sports')
  const [active, setActive] = useState('Cricket')

  return (
    <aside className="sidebar">
      {/* Casino / Sports toggle */}
      <div className="mode-row">
        <button
          className={`mode-btn ${mode === 'Casino' ? 'active-casino' : ''}`}
          onClick={() => setMode('Casino')}
        >
          <span className="m-icon">🎰</span>
          Casino
        </button>
        <button
          className={`mode-btn ${mode === 'Sports' ? 'active-sports' : ''}`}
          onClick={() => setMode('Sports')}
        >
          <span className="m-icon">🏆</span>
          Sports
        </button>
      </div>

      {/* Search */}
      <div className="sb-search">
        <span className="sb-search-icon">🔍</span>
        <input type="text" placeholder="Search Market..." />
      </div>

      {/* Links */}
      <nav className="sb-nav">
        {SPORTS.map(s => (
          <button
            key={s.label}
            className={`sb-link ${active === s.label ? 'active' : ''}`}
            onClick={() => setActive(s.label)}
          >
            <span className="sb-icon">{s.icon}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
