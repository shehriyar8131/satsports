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
      <div className="mode-toggle">
        <button
          className={`mode-btn ${mode === 'Casino' ? 'active' : ''}`}
          onClick={() => setMode('Casino')}
        >
          <span className="mode-icon">🎰</span> Casino
        </button>
        <button
          className={`mode-btn ${mode === 'Sports' ? 'active' : ''}`}
          onClick={() => setMode('Sports')}
        >
          <span className="mode-icon">🏆</span> Sports
        </button>
      </div>

      {/* Search */}
      <div className="sidebar-search">
        <span className="search-icon">🔍</span>
        <input type="text" placeholder="Search Market..." className="search-input" />
      </div>

      {/* Sport links */}
      <nav className="sport-nav">
        {SPORTS.map(s => (
          <button
            key={s.label}
            className={`sport-link ${active === s.label ? 'active' : ''}`}
            onClick={() => setActive(s.label)}
          >
            <span className="sport-icon">{s.icon}</span>
            <span className="sport-label">{s.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
