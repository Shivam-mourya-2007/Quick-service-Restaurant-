/*
 * src/components/AppShell.jsx
 * Responsive layout wrapper that adapts between mobile and desktop.
 * Accepts a `variant` prop:
 * - "card": centered mobile-sized card on >= 768px (splash, onboarding, login, OTP)
 * - "full": centered 1200px .container on >= 768px (home, deals, map, comparison)
 */

import './AppShell.css'

function AppShell({ variant = 'full', children }) {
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
