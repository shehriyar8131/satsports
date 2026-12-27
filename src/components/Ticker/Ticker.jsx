import './Ticker.css'

function Ticker() {
  const text = Array(6).fill('❯❯❯❯❯❯❯❯  WELCOME TO MYPLAY247  ❮❮❮❮❮❮❮❮').join('          ')

  return (
    <div className="ticker-wrap">
      <div className="ticker-left-arr">❮❮❮❮❮❮❮❮</div>
      <div className="ticker-track">
        <span className="ticker-content">{text}</span>
      </div>
      <div className="ticker-right-arr">❯❯❯❯❯❯❯❯</div>
    </div>
  )
}

export default Ticker
