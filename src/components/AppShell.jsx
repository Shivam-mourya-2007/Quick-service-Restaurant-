/*
 * src/components/AppShell.jsx
 * Fluid, mobile-first layout wrapper for nocapdeals screens.
 * - Default (no variant): full-bleed 100% width and 100dvh (e.g. SplashScreen).
 * - variant="full": applies .container at >= 768px (home, deals, map, comparison).
 */

import './AppShell.css'

function AppShell({ variant = 'fluid', children }) {
  const isFull = variant === 'full'

  return (
    <div className={`app-shell app-shell--${variant}`}>
      <main className={`app-shell-content${isFull ? ' container' : ''}`}>
        {children}
      </main>
    </div>
  )
}

export default AppShell
