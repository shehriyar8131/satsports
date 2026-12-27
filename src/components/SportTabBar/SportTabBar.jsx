import { useState } from 'react'
import './SportTabBar.css'

const TABS = [
  { label: 'In Play',          emoji: '▶',  color: '#e53e3e' },
  { label: 'Cricket',          emoji: '🏏', color: '#38a169' },
  { label: 'Soccer',           emoji: '⚽', color: '#3182ce' },
  { label: 'Tennis',           emoji: '🎾', color: '#d69e2e' },
  { label: 'Horse Racing',     emoji: '🏇', color: '#805ad5' },
  { label: 'Greyhound Racing', emoji: '🐕', color: '#718096' },
]

function SportTabBar() {
  const [active, setActive] = useState('Cricket')

  return (
    <div className="sport-tabbar">
      <div className="tabs-inner">
        {TABS.map(t => (
          <button
            key={t.label}
            className={`stab ${active === t.label ? 'active' : ''}`}
            onClick={() => setActive(t.label)}
          >
            <span className="stab-icon" style={{ background: active === t.label ? t.color : 'rgba(255,255,255,0.1)' }}>
              {t.emoji}
            </span>
            <span className="stab-label">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default SportTabBar
