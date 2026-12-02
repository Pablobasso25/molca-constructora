import { Reveal } from '../ui/Reveal'
import CoverflowCarousel from './CoverflowCarousel'

export const TerminadosSection = ({ projects, className, dark = false }) => {
  return (
    <section className={`isolate ${className ?? ''}`} id="terminados">
      <div className="mx-auto max-w-[1700px] px-4 pb-24 pt-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 text-center">
            <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              Nuestro trabajo
            </p>
            <h2
              className={`mt-4 bg-gradient-to-br bg-clip-text font-display text-3xl font-extrabold text-transparent sm:text-5xl ${
                dark ? 'from-white to-molca-blue' : 'from-molca-dark to-molca-blue'
              }`}
            >
              Proyectos Terminados
            </h2>
            <div aria-hidden className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-molca-blue to-transparent" />
            <p className={`mx-auto mt-6 max-w-2xl text-lg md:text-xl ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
              Obras entregadas que ya forman parte de la ciudad.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <CoverflowCarousel projects={projects} dark={dark} />
        </Reveal>
      </div>
    </section>
  )
}

export default TerminadosSection
