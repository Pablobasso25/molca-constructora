// Reproduce la vista de detalle de la landing (lo que allí armaban App y Projects).
import { Suspense, useEffect, useState } from 'react'
import Lenis from '@studio-freight/lenis'
import { ChevronLeft } from 'lucide-react'
import { Navbar } from './components/navbar/Navbar'
import { HeroInfoCard } from './components/ui/HeroInfoCard'
import { Footer } from './components/hero/Footer'
import { WhatsAppButton } from './components/contact/WhatsAppButton'
import { projectsData, getProjectView } from './components/projects/registry'
import './components/projects/Projects.css'

// La obra se identifica por su "slug" (definido en data.js de cada proyecto).
// Dirección: /desarrollos/<slug>. También se acepta el formato viejo desarrollo.html?obra=<slug>.
const getSlug = () => {
  const match = window.location.pathname.match(/^\/desarrollos\/([^/]+)/)
  return match ? decodeURIComponent(match[1]) : new URLSearchParams(window.location.search).get('obra')
}
const slug = getSlug()
const project = projectsData.find((item) => item.slug === slug)

const goToList = () => window.location.assign('/desarrollos')

const viewFallback = <div style={{ minHeight: '100vh', backgroundColor: '#0f172a' }} />

export const ProjectPage = () => {
  const [showMobileBackBtn, setShowMobileBackBtn] = useState(false)

  useEffect(() => {
    if (!project) {
      window.location.replace('/desarrollos')
      return undefined
    }
    document.title = `MOLCA | ${project.name}`
    document.body.classList.add('project-open-mobile')

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    window.lenis = lenis
    let frameId
    const loop = (time) => {
      lenis.raf(time)
      frameId = requestAnimationFrame(loop)
    }
    frameId = requestAnimationFrame(loop)

    const handleScroll = () => {
      const section = document.getElementById('proyecto')
      if (section) setShowMobileBackBtn(section.getBoundingClientRect().top < -300)
    }
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frameId)
      lenis.destroy()
      window.lenis = null
      document.body.classList.remove('project-open-mobile')
    }
  }, [])

  if (!project) return null

  const View = getProjectView(project.slug)
  const noPadding = project.themeClass === 'theme-gps' || project.themeClass === 'theme-gs01'

  return (
    <main>
      <Navbar
        isViewingProject
        onExit={(target) => (target === 'inicio-back' ? window.location.assign('/') : goToList())}
      />
      <section
        id="proyecto"
        className={`projects-section is-viewing-details ${project.themeClass}`}
        style={noPadding ? { padding: 0 } : {}}
      >
        <button
          className={`mobile-floating-back-btn ${showMobileBackBtn ? 'show-btn' : ''}`}
          onClick={goToList}
          aria-label="Volver a Proyectos"
        >
          <ChevronLeft size={20} /> Volver a Proyectos
        </button>
        <div className="project-info-card-overlay">
          <HeroInfoCard stats={project.heroStats} />
        </div>
        <Suspense fallback={viewFallback}>
          <View project={project} onBack={goToList} />
        </Suspense>
      </section>
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
