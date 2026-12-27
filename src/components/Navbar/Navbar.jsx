import { useState } from 'react'
import { Navbar as BSNavbar, Nav, Container, Button } from 'react-bootstrap'
import logo from '../../assets/images/logo.jpeg'
import './Navbar.css'

const NAV_LINKS = [
  'Exchange', 'Evolution', 'All Casinos', 'QTech',
  'Lottery & Slots', 'RV Gaming', 'Virtual Sports', 'Sports Book', 'Blog'
]

function Navbar() {
  return (
    <BSNavbar expand="lg" className="site-navbar" sticky="top">
      <Container fluid className="px-3 px-lg-4">
        <BSNavbar.Brand href="#" className="d-flex align-items-center me-3">
          <img src={logo} alt="Myplay247" className="nav-logo" />
        </BSNavbar.Brand>

        <BSNavbar.Toggle aria-controls="main-nav" className="custom-toggler" />

        <BSNavbar.Collapse id="main-nav">
          <Nav className="me-auto nav-links-wrap">
            {NAV_LINKS.map(link => (
              <Nav.Link key={link} href="#" className="nav-item-link">{link}</Nav.Link>
            ))}
          </Nav>
          <div className="d-flex align-items-center gap-2 mt-2 mt-lg-0">
            <Button variant="outline-light" className="btn-login">Login</Button>
            <Button className="btn-register">Register Now</Button>
          </div>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  )
}

export default Navbar
