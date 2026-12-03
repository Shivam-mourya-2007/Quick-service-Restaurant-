/*
 * src/App.jsx
 * Root application component.
 * Wraps the active screen(s) inside PhoneFrame so every screen inherits
 * the responsive 412x917 mobile shell on desktop and 100dvh on mobile.
 */

import PhoneFrame from './components/PhoneFrame'
import HomeScreen from './screens/HomeScreen'

function App() {
  return (
    <PhoneFrame>
      <HomeScreen />
    </PhoneFrame>
  )
}

export default App
