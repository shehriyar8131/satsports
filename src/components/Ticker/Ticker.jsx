import './Ticker.css'

function Ticker() {
  return (
    <div className="ticker-wrap">
      <div className="ticker-arrows left">❮❮❮❮❮❮❮❮</div>
      <div className="ticker-track">
        <span className="ticker-text">
          ★ WELCOME TO MYPLAY247 ★ &nbsp;&nbsp;&nbsp; ★ POWERED BY BETFAIR ★ &nbsp;&nbsp;&nbsp;
          ★ 500+ MARKETS AVAILABLE ★ &nbsp;&nbsp;&nbsp; ★ LIVE BETTING 24/7 ★ &nbsp;&nbsp;&nbsp;
          ★ WELCOME TO MYPLAY247 ★ &nbsp;&nbsp;&nbsp; ★ POWERED BY BETFAIR ★ &nbsp;&nbsp;&nbsp;
          ★ 500+ MARKETS AVAILABLE ★ &nbsp;&nbsp;&nbsp; ★ LIVE BETTING 24/7 ★ &nbsp;&nbsp;&nbsp;
        </span>
      </div>
      <div className="ticker-arrows right">❯❯❯❯❯❯❯❯</div>
    </div>
  )
}

export default Ticker
