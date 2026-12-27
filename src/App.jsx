import { useState, useEffect } from 'react'
import { Navbar, Nav, Container, Button, Carousel } from 'react-bootstrap'
import Loader from './Loader'
import logo from './assets/logo.jpeg'
import banner1 from './assets/banner-1.png'
import banner2 from './assets/banner-2.png'
import banner3 from './assets/banner-3.png'
import banner4 from './assets/banner-4.png'
import './App.css'

const NAV_LINKS = [
  'Exchange', 'Evolution', 'All Casinos', 'QTech',
  'Lottery & Slots', 'RV Gaming', 'Virtual Sports', 'Sports Book', 'Blog'
]

function App() {
  const [loading, setLoading]   = useState(true)
  const [fadeOut, setFadeOut]   = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const f = setTimeout(() => setFadeOut(true),  2200)
    const h = setTimeout(() => setLoading(false), 2600)
    return () => { clearTimeout(f); clearTimeout(h) }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── LOADER ── */}
      {loading && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          transition: 'opacity 0.4s ease',
          opacity: fadeOut ? 0 : 1,
          pointerEvents: fadeOut ? 'none' : 'all'
        }}>
          <Loader />
        </div>
      )}

      <div style={{ opacity: loading && !fadeOut ? 0 : 1, transition: 'opacity 0.5s ease' }}>

        {/* ════════════════════════════════
            NAVBAR
        ════════════════════════════════ */}
        <Navbar expand="lg" className={`site-navbar ${scrolled ? 'scrolled' : ''}`} sticky="top">
          <Container fluid className="px-3 px-lg-4">

            {/* Logo */}
            <Navbar.Brand href="#" className="d-flex align-items-center gap-2 me-4">
              <img src={logo} alt="Myplay247" className="nav-logo" />
            </Navbar.Brand>

            <Navbar.Toggle aria-controls="main-nav" className="custom-toggler" />

            <Navbar.Collapse id="main-nav">
              {/* Nav Links */}
              <Nav className="me-auto nav-links-wrap">
                {NAV_LINKS.map(link => (
                  <Nav.Link key={link} href="#" className="nav-item-link">{link}</Nav.Link>
                ))}
              </Nav>

              {/* Auth Buttons */}
              <div className="d-flex align-items-center gap-2 mt-2 mt-lg-0">
                <Button variant="outline-warning" className="btn-login">Login</Button>
                <Button variant="warning"         className="btn-register">Register Now</Button>
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* ════════════════════════════════
            BANNER SLIDER
        ════════════════════════════════ */}
        <div className="banner-wrap">
          <Carousel fade interval={3500} controls indicators className="banner-carousel">
            {[banner1, banner2, banner3, banner4].map((src, i) => (
              <Carousel.Item key={i}>
                <img src={src} alt={`Banner ${i + 1}`} className="banner-img" />
              </Carousel.Item>
            ))}
          </Carousel>
        </div>

        {/* ════════════════════════════════
            COMING SOON SECTION
        ════════════════════════════════ */}
        <div className="coming-section">
          {/* Blobs */}
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
          <div className="noise" />
          <div className="grid-bg" />

          <Container className="coming-inner">
            <div className="top-label">
              <span className="dot" />
              <span>Myplay247 · Powered by ♠ Betfair</span>
            </div>

            <h1 className="heading">
              <span className="line-1">Something</span>
              <span className="line-2">Extraordinary</span>
              <span className="line-3">is Coming</span>
            </h1>

            <p className="sub">
              The ultimate sports betting platform is almost here.<br className="d-none d-md-block" />
              Bigger markets. Smarter odds. Unmatched experience.
            </p>

            {/* Stats */}
            <div className="stats-row">
              <div className="stat">
                <span className="stat-num">500+</span>
                <span className="stat-label">Markets</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">24/7</span>
                <span className="stat-label">Live Betting</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">100%</span>
                <span className="stat-label">Secure</span>
              </div>
            </div>
          </Container>
        </div>

        {/* ════════════════════════════════
            FOOTER
        ════════════════════════════════ */}
        <footer className="site-footer">
          <Container>
            <div className="footer-inner">
              <img src={logo} alt="Myplay247" className="footer-logo" />
              <p className="footer-copy">© 2025 Myplay247. All rights reserved. Powered by ♠ Betfair</p>
              <p className="footer-domain">myplay247.net</p>
            </div>
          </Container>
        </footer>

      </div>
    </>
  )
}

export default App
