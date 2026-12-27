import { useState } from 'react'
import { Carousel } from 'react-bootstrap'
import banner1 from '../../assets/images/banner-1.png'
import banner2 from '../../assets/images/banner-2.png'
import banner3 from '../../assets/images/banner-3.png'
import banner4 from '../../assets/images/banner-4.png'
import './MainContent.css'

/* ── Game Providers ── */
const PROVIDERS = [
  { name: 'Indian Casino',           bg: 'linear-gradient(135deg,#4c1d95,#7c3aed)' },
  { name: 'Smart Soft',              bg: 'linear-gradient(135deg,#111,#2d2d2d)'    },
  { name: 'Creedroomz Live Casino',  bg: 'linear-gradient(135deg,#064e3b,#065f46)' },
  { name: 'Mac88',                   bg: 'linear-gradient(135deg,#1e3a5f,#1e40af)' },
  { name: 'EEAI Games',              bg: 'linear-gradient(135deg,#064e3b,#166534)' },
  { name: 'RV Gaming',               bg: 'linear-gradient(135deg,#312e81,#4338ca)' },
]

/* ── Country flags ── */
const FLAGS = [
  {code:'AU',f:'🇦🇺'},{code:'ZA',f:'🇿🇦'},{code:'FR',f:'🇫🇷'},
  {code:'GB',f:'🇬🇧'},{code:'IE',f:'🇮🇪'},{code:'US',f:'🇺🇸'},
]

/* ── Matches ── */
const MATCHES = [
  {
    live:true, label:'E', time:'',
    t1:'Australia', t2:'New Zealand', league:'TEST MATCHES',
    odds:[
      {b:'6.6',bv:'59',   l:'6.8', lv:'233'  },
      {b:'3.1',bv:'249',  l:'3.15',lv:'1.1K' },
      {b:'1.89',bv:'313', l:'',    lv:''     },
    ]
  },
  {
    live:false, label:'Starting In', time:'01:00 pm',
    t1:'South Africa', t2:'England', league:'TEST MATCHES',
    odds:[
      {b:'3.1', bv:'',  l:'3.15',lv:'' },
      {b:'5.9', bv:'',  l:'6',   lv:'' },
      {b:'1.96',bv:'',  l:'1.97',lv:'' },
    ]
  },
  {
    live:true, label:'E', time:'',
    t1:'Central Stags', t2:'Wellington Firebirds', league:'SUPER SMASH T20',
    odds:[
      {b:'1.33',bv:'7',  l:'1.35',lv:'2'  },
      {b:'',    bv:'',   l:'',    lv:''   },
      {b:'3.5', bv:'3',  l:'4.1', lv:'46' },
    ]
  },
  {
    live:true, label:'E', time:'',
    t1:'Auckland Aces', t2:'Northern Districts', league:'SUPER SMASH T20',
    odds:[
      {b:'3.55',bv:'2',    l:'3.75',lv:'1.39K' },
      {b:'',    bv:'',     l:'',    lv:''       },
      {b:'1.39',bv:'1',    l:'1.4', lv:'13.96K' },
    ]
  },
  {
    live:true, label:'E', time:'',
    t1:'Puducherry', t2:'Assam', league:'VIJAY HAZARE TROPHY',
    odds:[
      {b:'1.57',bv:'3',   l:'1.58',lv:'439' },
      {b:'',    bv:'',    l:'',    lv:''    },
      {b:'2.72',bv:'255', l:'2.76',lv:'2'   },
    ]
  },
  {
    live:true, label:'E', time:'',
    t1:'Tripura', t2:'Bengal', league:'VIJAY HAZARE TROPHY',
    odds:[
      {b:'7.8', bv:'4',  l:'15.5',lv:'1' },
      {b:'',    bv:'',   l:'',    lv:''  },
      {b:'1.07',bv:'18', l:'1.13',lv:'3' },
    ]
  },
  {
    live:true, label:'E', time:'',
    t1:'Karnataka', t2:'Uttar Pradesh', league:'VIJAY HAZARE TROPHY',
    odds:[
      {b:'1.52',bv:'46', l:'1.7', lv:'65' },
      {b:'',    bv:'',   l:'',    lv:''   },
      {b:'2.42',bv:'45', l:'2.94',lv:'2'  },
    ]
  },
]

/* ── Odds pair cell ── */
function OddsPair({ b, bv, l, lv }) {
  const empty = !b && !l
  return (
    <div className="odds-pair">
      <div className={`ocell back ${empty ? 'empty' : ''}`}>
        {empty
          ? <span className="o-dash">–</span>
          : <><span className="o-val">{b}</span><span className="o-vol">{bv}</span></>
        }
      </div>
      <div className={`ocell lay ${empty ? 'empty' : ''}`}>
        {empty
          ? <span className="o-dash">–</span>
          : <><span className="o-val">{l}</span><span className="o-vol">{lv}</span></>
        }
      </div>
    </div>
  )
}

function MainContent() {
  const [raceOpen,     setRaceOpen]     = useState(true)
  const [inplayTab,    setInplayTab]    = useState('Inplay')
  const [sportFilter,  setSportFilter]  = useState('Cricket')

  return (
    <main className="mc">

      {/* ══ BANNER SLIDER ══ */}
      <div className="mc-banner">
        <Carousel fade interval={3500} controls={false} className="mc-carousel">
          {[banner1,banner2,banner3,banner4].map((s,i)=>(
            <Carousel.Item key={i}>
              <img src={s} alt={`Banner ${i+1}`} className="mc-banner-img" />
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      {/* ══ BEWARE BAR ══ */}
      <div className="beware-bar">
        <span className="beware-icon">⚠ Beware</span>
        <div className="beware-track">
          <span className="beware-text">
            Beware of fraudsters — Myplay247 does not have any agents. Only deposit via official payment methods on myplay247.net &nbsp;&nbsp;&nbsp;&nbsp;
            Beware of fraudsters — Myplay247 does not have any agents. Only deposit via official payment methods on myplay247.net &nbsp;&nbsp;&nbsp;&nbsp;
          </span>
        </div>
      </div>

      {/* ══ GAME PROVIDERS ══ */}
      <div className="mc-section">
        <div className="mc-sec-title">Game Providers</div>
        <div className="providers-row">
          {PROVIDERS.map(p=>(
            <div key={p.name} className="provider-card" style={{background:p.bg}}>
              <span className="pc-name">{p.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══ RACES ══ */}
      <div className="races-block">
        <div className="races-hdr" onClick={()=>setRaceOpen(o=>!o)}>
          <span className="races-hdr-title">Races</span>
          <button className="races-tog">{raceOpen?'▲':'▼'}</button>
        </div>
        {raceOpen && (
          <div className="races-body">
            <div className="races-tabs">
              <button className="rtab active">🏇 Today's Horse Racing</button>
              <button className="rtab">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E" alt="" style={{width:0}}/>
                🐕 Today's Greyhound Racing
              </button>
            </div>
            <div className="flags-row">
              {FLAGS.map(f=>(
                <button key={f.code} className="flag-btn">
                  <span className="flag-em">{f.f}</span>
                  <span className="flag-cd">{f.code}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ══ INPLAY ══ */}
      <div className="inplay-block">

        {/* Inplay / Upcoming tabs */}
        <div className="ip-tabs-hdr">
          {['Inplay','Upcoming'].map(t=>(
            <button
              key={t}
              className={`ip-tab ${inplayTab===t?'active':''}`}
              onClick={()=>setInplayTab(t)}
            >{t}</button>
          ))}
        </div>

        {/* Gold gradient bar */}
        <div className="ip-gold-bar">
          <span className="ip-gold-bar-title">🏏 Cricket · Soccer · Tennis</span>
        </div>

        {/* Sport filter */}
        <div className="ip-sport-filter">
          {[
            {label:'Cricket',icon:'🏏',b1:27,b2:21},
            {label:'Soccer', icon:'⚽',b1:337,b2:2},
            {label:'Tennis', icon:'🎾',b1:44,b2:11},
          ].map(s=>(
            <button
              key={s.label}
              className={`sf-pill ${sportFilter===s.label?'active':''}`}
              onClick={()=>setSportFilter(s.label)}
            >
              <span className="sf-icon">{s.icon}</span>
              <span className="sf-badges">
                <span className="sf-b1">{s.b1}</span>
                <span className="sf-b2">{s.b2}</span>
              </span>
              <span className="sf-name">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Odds column headers */}
        <div className="odds-col-hdr">
          <div className="och-spacer" />
          <div className="och-cols">
            <div className="och-col">1</div>
            <div className="och-col">X</div>
            <div className="och-col">2</div>
          </div>
        </div>

        {/* Match rows */}
        <div className="match-list">
          {MATCHES.map((m,i)=>(
            <div key={i} className="match-row">

              {/* Status badge */}
              <div className="mr-status">
                {m.live
                  ? <div className="badge-live">{m.label}</div>
                  : <div className="badge-today">
                      <span className="bt-top">{m.label}</span>
                      <span className="bt-bot">{m.time}</span>
                    </div>
                }
              </div>

              {/* Teams */}
              <div className="mr-teams">
                <div className="mr-name">
                  {m.t1} <span className="vs-txt">VS</span> {m.t2}
                </div>
                <div className="mr-league">{m.league}</div>
              </div>

              {/* B F M info */}
              <div className="mr-info">
                <span className="ii ii-b">B</span>
                <span className="ii ii-f">F</span>
                <span className="ii ii-m">M</span>
              </div>

              {/* Odds */}
              <div className="mr-odds">
                {m.odds.map((o,j)=>(
                  <OddsPair key={j} {...o} />
                ))}
              </div>

            </div>
          ))}

          <button className="view-more-btn">View More ▾</button>
        </div>

      </div>
    </main>
  )
}

export default MainContent
