/*
 * src/screens/HomeScreen.jsx
 * Initial placeholder screen for nocapdeals.
 * Demonstrates Poppins 700 headings, Manrope 700 body text, and brand CSS tokens
 * inside the PhoneFrame container.
 */

import './HomeScreen.css'

function HomeScreen() {
  return (
    <section className="home-screen">
      <span className="home-badge">nocapdeals</span>
      <h1 className="home-title">
        Real QSR deals,{' '}
        <span className="home-title-accent">zero cap.</span>
      </h1>
      <p className="home-subtitle">
        Your mobile-first workspace is ready. Start building screens inside{' '}
        <code>src/screens</code>.
      </p>
      <button type="button" className="home-cta">
        Explore Deals
      </button>
    </section>
  )
}

export default HomeScreen
