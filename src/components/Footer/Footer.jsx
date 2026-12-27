import { Container } from 'react-bootstrap'
import logo from '../../assets/images/logo.jpeg'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-inner">
          <img src={logo} alt="Myplay247" className="footer-logo" />
          <p className="footer-copy">
            © 2025 Myplay247. All rights reserved. Powered by ♠ Betfair
          </p>
          <p className="footer-domain">myplay247.net</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
