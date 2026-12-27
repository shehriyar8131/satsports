import { useState, useEffect } from 'react'
import Loader      from './components/Loader/Loader'
import Navbar      from './components/Navbar/Navbar'
import BannerSlider from './components/BannerSlider/BannerSlider'
import ComingSoon  from './components/ComingSoon/ComingSoon'
import Footer      from './components/Footer/Footer'

function App() {
  const [loading, setLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const f = setTimeout(() => setFadeOut(true),  2200)
    const h = setTimeout(() => setLoading(false), 2600)
    return () => { clearTimeout(f); clearTimeout(h) }
  }, [])

  return (
    <>
      {/* Loader overlay */}
      {loading && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          transition: 'opacity 0.4s ease',
          opacity: fadeOut ? 0 : 1,
          pointerEvents: fadeOut ? 'none' : 'all',
        }}>
          <Loader />
        </div>
      )}

      {/* Main content */}
      <div style={{
        opacity: loading && !fadeOut ? 0 : 1,
        transition: 'opacity 0.5s ease',
      }}>
        <Navbar />
        <BannerSlider />
        <ComingSoon />
        <Footer />
      </div>
    </>
  )
}

export default App
