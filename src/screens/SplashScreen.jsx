/*
 * src/screens/SplashScreen.jsx
 * Splash screen for nocapdeals.
 * Renders the full-bleed background image and a centered vertical stack
 * containing the brand logo, drop-shadow SVG, gradient title, and tagline.
 */

import backgroundImg from '../assets/splash/background.png'
import logoImg from '../assets/splash/logo.png'
import logoShadowSvg from '../assets/splash/logo-shadow.svg'
import './SplashScreen.css'

function SplashScreen() {
  return (
    <section className="splash-screen" aria-label="NoCapDeals splash screen">
      <img
        src={backgroundImg}
        alt=""
        className="splash-bg"
        aria-hidden="true"
      />

      <div className="splash-content">
        <img
          src={logoImg}
          alt="NoCapDeals logo"
          className="splash-logo"
        />
        <img
          src={logoShadowSvg}
          alt=""
          className="splash-logo-shadow"
          aria-hidden="true"
        />
        <h1 className="splash-title">NoCapDeals</h1>
        <p className="splash-tagline">DINE MORE. PAY LESS</p>
      </div>
    </section>
  )
}

export default SplashScreen
