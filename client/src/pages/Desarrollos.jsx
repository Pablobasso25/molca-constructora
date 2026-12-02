import { DesarrollosHero } from '../components/desarrollos/DesarrollosHero'
import ProjectPanel from '../components/projects/ProjectPanel'
import { Reveal } from '../components/ui/Reveal'
import { desarrollosObras } from '../data/desarrollosObras'

// Escritorio (6 columnas): la primera obra ocupa todo el ancho, las siguientes van de a tres
// y, si quedan dos sueltas al final, se reparten el ancho para no dejar un hueco.
const isWide = (index, total) => index > 0 && (total - 1) % 3 === 2 && index >= total - 2

const layoutFor = (index, total) => {
  if (index === 0) return 'md:col-span-2 lg:col-span-6'
  return isWide(index, total) ? 'lg:col-span-3' : 'lg:col-span-2'
}

export const Desarrollos = () => {
  return (
    <>
      <DesarrollosHero />
      <section id="proyectos" className="bg-white pb-24 pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:w-[80vw] lg:max-w-none lg:px-0">
          <Reveal>
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Portfolio de obras</p>
              <h2 className="mt-4 bg-gradient-to-br from-molca-dark to-molca-blue bg-clip-text font-display text-3xl font-extrabold text-transparent sm:text-5xl">
                Nuestras Obras
              </h2>
              <div aria-hidden className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-molca-blue to-transparent" />
              <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 md:text-xl">
                Conocé nuestros proyectos en construcción y desarrollos inmobiliarios en lanzamiento.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
            {desarrollosObras.map((project, index) => (
              <div key={project.slug} className={layoutFor(index, desarrollosObras.length)}>
                <ProjectPanel project={project} index={index} featured={index === 0} wide={isWide(index, desarrollosObras.length)} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Desarrollos
