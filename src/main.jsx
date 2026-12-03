/*
 * src/main.jsx
 * JavaScript entry point for Vite.
 * Loads design tokens and global base styles first, then mounts <App />
 * into the #root DOM node from index.html.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
