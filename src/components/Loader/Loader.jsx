import logo from '../../assets/images/logo.jpeg'
import './Loader.css'

function Loader() {
  return (
    <div className="loader-page">
      <div className="l-blob l-blob-1" />
      <div className="l-blob l-blob-2" />
      <div className="l-noise" />

      <div className="loader-wrap">
        {/* Spinning ring */}
        <div className="ring-outer">
          <div className="ring-spin" />
          <div className="ring-spin ring-spin-2" />
          <div className="logo-box">
            <img src={logo} alt="Myplay247" className="l-logo" />
          </div>
        </div>

        {/* Brand */}
        <p className="l-brand">MYPLAY<span>247</span></p>

        {/* Progress bar */}
        <div className="l-bar-track">
          <div className="l-bar-fill" />
        </div>

        {/* Loading text */}
        <p className="l-text">
          Loading
          <span className="dots">
            <span>.</span><span>.</span><span>.</span>
          </span>
        </p>
      </div>
    </div>
  )
}

export default Loader
