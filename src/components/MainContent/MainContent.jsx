import { useState } from 'react'
import { Carousel } from 'react-bootstrap'
import banner1 from '../../assets/images/banner-1.png'
import banner2 from '../../assets/images/banner-2.png'
import banner3 from '../../assets/images/banner-3.png'
import banner4 from '../../assets/images/banner-4.png'
import './MainContent.css'

/* ── Data ── */
const PROVIDERS = [
  { name: 'Indian Casino',          bg: 'linear-gradient(135deg,#4a1d96,#7c3aed)', icon: '◎'  },
  { name: 'Smart Soft',             bg: 'linear-gradient(135deg,#111,#2d2d2d)',     icon: 'S'  },
  { name: 'Creedroomz Live Casino', bg: 'linear-gradient(135deg,#064e3b,#065f46)', icon: '♣'  },
  { name: 'Mac88',                  bg: 'linear-gradient(135deg,#1e3a5f,#1e40af)', icon: '♠'  },
  { name: 'EEAI Games',             bg: 'linear-gradient(135deg,#064e3b,#065f46)', icon: '✦'  },
  { name: 'RV Gaming',              bg: 'linear-gradient(135deg,#312e81,#4338ca)', icon: 'RV' },
]

const FLAGS = [
  { code:'AU',flag:'🇦🇺' },{ code:'ZA',flag:'🇿🇦' },{ code:'FR',flag:'🇫🇷' },
  { code:'GB',flag:'🇬🇧' },{ code:'IE',flag:'🇮🇪' },{ code:'US',flag:'🇺🇸' },
]

const MATCHES = [
  {
    live:true, time:null,
    team1:'Australia', team2:'New Zealand', league:'TEST MATCHES',
    odds:[
      {b:'6.6',bv:'59',  l:'6.8', lv:'233'},
      {b:'3.1',bv:'249', l:'3.15',lv:'1.1K'},
      {b:'1.89',bv:'313',l:'',    lv:'4'},
    ]
  },
  {
    live:false, time:'01:00 pm',
    team1:'South Africa', team2:'England', league:'TEST MATCHES',
    odds:[
      {b:'3.1', bv:'',   l:'3.15',lv:''},
      {b:'5.9', bv:'',   l:'6',   lv:''},
      {b:'1.96',bv:'',   l:'1.97',lv:''},
    ]
  },
  {
    live:true, time:null,
    team1:'Central Stags', team2:'Wellington Firebirds', league:'SUPER SMASH T20',
    odds:[
      {b:'1.33',bv:'7',  l:'1.35',lv:'2'},
      {b:'',    bv:'',   l:'',    lv:''},
      {b:'3.5', bv:'3',  l:'4.1', lv:'46'},
    ]
  },
  {
    live:true, time:null,
    team1:'Auckland Aces', team2:'Northern Districts', league:'SUPER SMASH T20',
    odds:[
      {b:'3.55',bv:'2',  l:'3.75',lv:'1.39K'},
      {b:'',    bv:'',   l:'',    lv:''},
      {b:'1.39',bv:'1',  l:'1.4', lv:'13.96K'},
    ]
  },
  {
    live:true, time:null,
    team1:'Puducherry', team2:'Assam', league:'VIJAY HAZARE TROPHY',
    odds:[
      {b:'1.57',bv:'3',  l:'1.58',lv:'439'},
      {b:'',    bv:'',   l:'',    lv:''},
      {b:'2.72',bv:'255',l:'2.76',lv:'2'},
    ]
  },
  {
    live:true, time:null,
    team1:'Tripura', team2:'Bengal', league:'VIJAY HAZARE TROPHY',
    odds:[
      {b:'7.8', bv:'4',  l:'15.5',lv:'1'},
      {b:'',    bv:'',   l:'',    lv:''},
      {b:'1.07',bv:'18', l:'1.13',lv:'3'},
    ]
  },
  {
    live:true, time:null,
    team1:'Karnataka', team2:'Uttar Pradesh', league:'VIJAY HAZARE TROPHY',
    odds:[
      {b:'1.52',bv:'46', l:'1.7', lv:'65'},
      {b:'',    bv:'',   l:'',    lv:''},
      {b:'2.42',bv:'45', l:'2.94',lv:'2'},
    ]
  },
]

/* ── Odds Cell ── */
function OddsCell({ b, bv, l, lv }) {
  const empty = !b && !l
  return (
    <div className="odds-pair">
      <div className={`ocell back ${empty ? 'empty' : ''}`}>
        {empty ? '–' : <><span className="oval">{b}</span><span className="ovol">{bv}</span></>}
      </div>
      <div className={`ocell lay ${empty ? 'empty' : ''}`}>
        {empty ? '–' : <><span className="oval">{l}</span><span className="ovol">{lv}</span></>}
      </div>
    </div>
  )
}

function MainContent() {
  const [raceOpen, setRaceOpen] = useState(true)
  const [inplayTab, setInplayTab] = useState('Inplay')
  const [sportFilter, setSportFilter] = useState('Cricket')

  return (
    <main className="mc">

      {/* ── Banner ── */}
      <div className="mc-banner">
        <Carousel fade interval={3500} controls={false} className="mc-carousel">
          {[banner1,banner2,banner3,banner4].map((s,i)=>(
            <Carousel.Item key={i}>
              <img src={s} alt={`Banner ${i+1}`} className="mc-banner-img" />
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      {/* ── Beware ticker ── */}
      <div className="beware-bar">
        <span className="beware-icon">⚠</span>
        <div className="beware-track">
          <span className="beware-text">
            Beware of fraudsters. Myplay247 does not have any agents. Only deposit via official payment methods. &nbsp;&nbsp;&nbsp;
            Beware of fraudsters. Myplay247 does not have any agents. Only deposit via official payment methods. &nbsp;&nbsp;&nbsp;
          </span>
        </div>
      </div>

      {/* ── Game Providers ── */}
      <div className="mc-section">
        <div className="mc-sec-title">Game Providers</div>
        <div className="providers-row">
          {PROVIDERS.map(p => (
            <div key={p.name} className="provider-card" style={{ background: p.bg }}>
              <span className="pc-icon">{p.icon}</span>
              <span className="pc-name">{p.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Races ── */}
      <div className="races-block">
        <div className="races-hdr" onClick={() => setRaceOpen(!raceOpen)}>
          <span>🏇 Races</span>
          <button className="races-tog">{raceOpen ? '▲' : '▼'}</button>
        </div>
        {raceOpen && (
          <div className="races-body">
            <div className="races-tabs">
              <button className="rtab active">🏇 Today's Horse Racing</button>
              <button className="rtab">🐕 Today's Greyhound Racing</button>
            </div>
            <div className="flags-row">
              {FLAGS.map(f => (
                <button key={f.code} className="flag-btn">
                  <span className="flag-em">{f.flag}</span>
                  <span className="flag-cd">{f.code}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Inplay ── */}
      <div className="inplay-block">
        {/* Tab header */}
        <div className="ip-tabs-hdr">
          {['Inplay','Upcoming'].map(t => (
            <button
              key={t}
              className={`ip-tab ${inplayTab === t ? 'active' : ''}`}
              onClick={() => setInplayTab(t)}
            >{t}</button>
          ))}
        </div>

        {/* Sport filter */}
        <div className="ip-sport-filter">
          {[
            { label:'Cricket', icon:'🏏', c1:27, c2:21 },
            { label:'Soccer',  icon:'⚽', c1:337,c2:2  },
            { label:'Tennis',  icon:'🎾', c1:44, c2:11 },
          ].map(s => (
            <button
              key={s.label}
              className={`sf-pill ${sportFilter === s.label ? 'active' : ''}`}
              onClick={() => setSportFilter(s.label)}
            >
              <span className="sf-icon">{s.icon}</span>
              <span className="sf-badges">
                <span className="sf-b1">{s.c1}</span>
                <span className="sf-b2">{s.c2}</span>
              </span>
              <span className="sf-name">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Odds header */}
        <div className="odds-hdr">
          <div className="oh-left" />
          <div className="oh-cols">
            <span>1</span><span>X</span><span>2</span>
          </div>
        </div>

        {/* Matches */}
        <div className="match-list">
          {MATCHES.map((m, i) => (
            <div key={i} className="match-row">
              {/* Status */}
              <div className="mr-status">
                {m.live
                  ? <span className="badge-e">E</span>
                  : <div className="badge-time"><div className="bt-top">Starting In</div><div className="bt-bot">{m.time}</div></div>
                }
              </div>

              {/* Teams */}
              <div className="mr-teams">
                <div className="mr-name">
                  {m.team1} <span className="vs-txt">VS</span> {m.team2}
                </div>
                <div className="mr-league">{m.league}</div>
              </div>

              {/* Info icons */}
              <div className="mr-info">
                <span className="ii ii-1">1</span>
                <span className="ii ii-22">22</span>
                <span className="ii ii-8">8</span>
              </div>

              {/* Odds */}
              <div className="mr-odds">
                {m.odds.map((o, j) => (
                  <OddsCell key={j} {...o} />
                ))}
              </div>
            </div>
          ))}

          <button className="view-more">View More ▾</button>
        </div>
      </div>

    </main>
  )
}

export default MainContent
