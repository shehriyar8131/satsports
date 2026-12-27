import Navbar      from './components/Navbar/Navbar'
import SportTabBar  from './components/SportTabBar/SportTabBar'
import Ticker       from './components/Ticker/Ticker'
import Sidebar      from './components/Sidebar/Sidebar'
import MainContent  from './components/MainContent/MainContent'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      {/* ── Top Navbar ── */}
      <Navbar />

      {/* ── Sport tab bar ── */}
      <SportTabBar />

      {/* ── Welcome ticker ── */}
      <Ticker />

      {/* ── Body: Sidebar + Main ── */}
      <div className="body-wrap">
        <Sidebar />
        <MainContent />
      </div>
    </div>
  )
}

export default App
