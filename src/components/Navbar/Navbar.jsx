import { useState, useEffect } from 'react'
import { Navbar as BSNavbar, Nav, Container, Button } from 'react-bootstrap'
import logo from '../../assets/images/logo.jpeg'
import './Navbar.css'

const NAV_LINKS = [
  'Exchange', 'Evolution', 'All Casinos', 'QTech',
  'Lottery & Slots', 'RV Gaming', 'Virtual Sports', 'Sports Book', 'Blog'
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <BSNavbar
      expand="lg"
      sticky="top"
      className={`site-navbar ${scrolled ? 'scrolled' : ''}`}
    >
      <Container fluid className="px-3 px-lg-4">

        {/* Logo */}
        <BSNavbar.Brand href="#" className="d-flex align-items-center me-4">
          <img src={logo} alt="Myplay247" className="nav-logo" />
        </BSNavbar.Brand>

        <BSNavbar.Toggle aria-controls="main-nav" className="custom-toggler" />

        <BSNavbar.Collapse id="main-nav">
          {/* Links */}
          <Nav className="me-auto nav-links-wrap">
            {NAV_LINKS.map(link => (
              <Nav.Link key={link} href="#" className="nav-item-link">
                {link}
              </Nav.Link>
            ))}
          </Nav>

          {/* Auth */}
          <div className="d-flex align-items-center gap-2 mt-2 mt-lg-0">
            <Button variant="outline-warning" className="btn-login">Login</Button>
            <Button variant="warning"         className="btn-register">Register Now</Button>
          </div>
        </BSNavbar.Collapse>

      </Container>
    </BSNavbar>
  )
}

export default Navbar
