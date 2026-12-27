import { useState } from 'react'
import './SportTabBar.css'

const TABS = [
  { label: 'In Play',          icon: '▶' },
  { label: 'Cricket',          icon: '🏏' },
  { label: 'Soccer',           icon: '⚽' },
  { label: 'Tennis',           icon: '🎾' },
  { label: 'Horse Racing',     icon: '🏇' },
  { label: 'Greyhound Racing', icon: '🐕' },
]

function SportTabBar() {
  const [active, setActive] = useState('Cricket')

  return (
    <div className="sport-tabbar">
      <div className="tabs-scroll">
        {TABS.map(t => (
          <button
            key={t.label}
            className={`sport-tab ${active === t.label ? 'active' : ''}`}
            onClick={() => setActive(t.label)}
          >
            <span className="tab-icon">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default SportTabBar
