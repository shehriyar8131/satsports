import { Carousel } from 'react-bootstrap'
import banner1 from '../../assets/images/banner-1.png'
import banner2 from '../../assets/images/banner-2.png'
import banner3 from '../../assets/images/banner-3.png'
import banner4 from '../../assets/images/banner-4.png'
import './MainContent.css'

const PROVIDERS = [
  { name: 'Indian Casino',       bg: '#6b21a8', icon: '◎' },
  { name: 'Smart Soft',          bg: '#1a1a1a', icon: 'S' },
  { name: 'Creedroomz Live Casino', bg: '#14532d', icon: '♣' },
  { name: 'Mac88',               bg: '#1e3a5f', icon: '♠' },
  { name: 'EEAI Games',          bg: '#1a2e1a', icon: '✦' },
  { name: 'RV Gaming',           bg: '#2d1a3a', icon: 'RV' },
]

const FLAGS = [
  { code: 'AU', flag: '🇦🇺' }, { code: 'NZ', flag: '🇳🇿' },
  { code: 'ZA', flag: '🇿🇦' }, { code: 'FR', flag: '🇫🇷' },
  { code: 'GB', flag: '🇬🇧' }, { code: 'IE', flag: '🇮🇪' },
  { code: 'US', flag: '🇺🇸' },
]

const MATCHES = [
  { status: 'live', time: null,     team1: 'Australia',      team2: 'New Zealand',       league: 'TEST MATCHES',     b1:'5',   l1:'4.8', b2:'5.1', l2:'482', b3:'3.05', l3:'80', b4:'3.1', l4:'44' },
  { status: 'today',time: '01:00pm',team1: 'South Africa',   team2: 'England',           league: 'TEST MATCHES',     b1:'3',   l1:'756', b2:'3.05',l2:'62',  b3:'5.9',  l3:'283',b4:'6',   l4:'316'},
  { status: 'live', time: null,     team1: 'Central Stags',  team2: 'Wellington Firebirds',league:'SUPER SMASH T20', b1:'1.33',l1:'7',   b2:'1.35',l2:'2',   b3:'–',    l3:'–',  b4:'3.5', l4:'3'  },
  { status: 'live', time: null,     team1: 'Auckland Aces',  team2: 'Northern Districts', league:'SUPER SMASH T20',  b1:'3.55',l1:'2',   b2:'3.75',l2:'1.39K',b3:'–',   l3:'–',  b4:'1.39',l4:'1'  },
  { status: 'live', time: null,     team1: 'Puducherry',     team2: 'Assam',              league:'VIJAY HAZARE TROPHY',b1:'1.57',l1:'3',  b2:'1.58',l2:'439', b3:'–',    l3:'–',  b4:'2.72',l4:'255'},
  { status: 'live', time: null,     team1: 'Tripura',        team2: 'Bengal',             league:'VIJAY HAZARE TROPHY',b1:'7.8', l1:'4',  b2:'15.5',l2:'1',   b3:'–',    l3:'–',  b4:'1.07',l4:'18' },
  { status: 'live', time: null,     team1: 'Karnataka',      team2: 'Uttar Pradesh',      league:'VIJAY HAZARE TROPHY',b1:'1.52',l1:'46', b2:'1.7', l2:'65',  b3:'–',    l3:'–',  b4:'2.42',l4:'45' },
]

function OddsCell({ back, lay }) {
  if (back === '–') return (
    <>
      <div className="odds-cell back muted">–</div>
      <div className="odds-cell lay muted">–</div>
    </>
  )
  return (
    <>
      <div className="odds-cell back">{back}</div>
      <div className="odds-cell lay">{lay}</div>
    </>
  )
}

function MainContent() {
  return (
    <main className="main-content">

      {/* ── Banner Slider ── */}
      <div className="banner-wrap">
        <Carousel fade interval={3500} controls={false} indicators className="banner-carousel">
          {[banner1, banner2, banner3, banner4].map((src, i) => (
            <Carousel.Item key={i}>
              <img src={src} alt={`Banner ${i + 1}`} className="banner-img" />
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      {/* ── Game Providers ── */}
      <section className="section providers-section">
        <h2 className="section-title">Game Providers</h2>
        <div className="providers-scroll">
          {PROVIDERS.map(p => (
            <div key={p.name} className="provider-card" style={{ background: p.bg }}>
              <span className="provider-icon">{p.icon}</span>
              <span className="provider-name">{p.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Races ── */}
      <section className="section races-section">
        <div className="races-header">
          <span className="races-title">🏇 Races</span>
          <button className="races-toggle">▲</button>
        </div>
        <div className="races-body">
          <div className="races-tabs">
            <button className="race-tab active">🏇 Today's Horse Racing</button>
            <button className="race-tab">🐕 Today's Greyhound Racing</button>
          </div>
          <div className="flags-row">
            {FLAGS.map(f => (
              <button key={f.code} className="flag-btn">
                <span>{f.flag}</span>
                <span className="flag-code">{f.code}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Inplay ── */}
      <section className="section inplay-section">
        <div className="inplay-header">
          <button className="inplay-tab active">Inplay</button>
          <button className="inplay-tab">Upcoming</button>
        </div>

        {/* Sport filter */}
        <div className="sport-filter">
          <button className="sf-btn active">🏏 Cricket <span className="sf-badge">27</span></button>
          <button className="sf-btn">⚽ Soccer <span className="sf-badge">339</span></button>
          <button className="sf-btn">🎾 Tennis <span className="sf-badge">44</span></button>
        </div>

        {/* Match table */}
        <div className="match-list">
          {/* Header */}
          <div className="match-header">
            <div className="mh-left" />
            <div className="mh-odds">
              <span>1</span><span>X</span><span>2</span>
            </div>
          </div>

          {MATCHES.map((m, i) => (
            <div key={i} className="match-row">
              <div className="match-left">
                {m.status === 'live'
                  ? <span className="badge-live">E</span>
                  : <span className="badge-today">Today<br />{m.time}</span>
                }
                <div className="match-teams">
                  <span className="team-name">{m.team1} <span className="vs">VS</span> {m.team2}</span>
                  <span className="league-name">{m.league}</span>
                </div>
                <div className="match-icons">
                  <span className="mi">1</span>
                  <span className="mi">22</span>
                  <span className="mi">8</span>
                </div>
              </div>
              <div className="match-odds">
                <OddsCell back={m.b1} lay={m.l1} />
                <OddsCell back={m.b2} lay={m.l2} />
                <OddsCell back={m.b3} lay={m.l3} />
                <OddsCell back={m.b4} lay={m.l4} />
              </div>
            </div>
          ))}

          <button className="view-more-btn">View More ▾</button>
        </div>
      </section>

    </main>
  )
}

export default MainContent
