// Entrada de desarrollo.html, que se sirve en /desarrollos/<slug>: la ficha de cada obra, tal como en la landing.
// Es una página aparte a propósito: así no se mezcla con Tailwind ni con los estilos del sitio.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ProjectPage } from './ProjectPage'

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}
window.scrollTo(0, 0)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProjectPage />
  </StrictMode>,
)
