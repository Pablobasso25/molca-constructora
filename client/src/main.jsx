import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// El navegador restaura el scroll anterior al recargar; lo desactivamos para empezar siempre arriba.
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}
const navigationEntry = performance.getEntriesByType('navigation')[0]
if (navigationEntry && navigationEntry.type === 'reload' && window.location.hash) {
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
}
window.scrollTo(0, 0)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
