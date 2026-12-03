/*
 * src/App.jsx
 * Root application component.
 * Renders the active screen inside the fluid AppShell wrapper.
 */

import AppShell from './components/AppShell'
import SplashScreen from './screens/SplashScreen'

function App() {
  return (
    <AppShell>
      <SplashScreen />
    </AppShell>
  )
}

export default App
