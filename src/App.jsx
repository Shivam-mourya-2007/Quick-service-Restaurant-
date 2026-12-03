/*
 * src/App.jsx
 * Root application component.
 * Wraps the active screen in AppShell with variant="card" for focused
 * auth/splash flows, or variant="full" for main browsing screens.
 */

import AppShell from './components/AppShell'
import SplashScreen from './screens/SplashScreen'

function App() {
  return (
    <AppShell variant="card">
      <SplashScreen />
    </AppShell>
  )
}

export default App
