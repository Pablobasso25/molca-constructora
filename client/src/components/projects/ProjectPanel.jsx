import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../ui/Reveal'

// El estado viene tal cual de los datos de la landing ("EN OBRA", "LANZAMIENTO 2026", ...).
const toLabel = (status) => {
  const text = status.toLowerCase()
  return text.charAt(0).toUpperCase() + text.slice(1)
}

const StatusTag = ({ status }) => {
  const inProgress = status.toUpperCase().includes('OBRA')
  return (
    <span className="inline-flex items-center gap-2 bg-black/55 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
      <span className="relative flex h-2 w-2">
        {inProgress && <span className="absolute inline-flex h-full w-full animate-ping bg-molca-accent opacity-70" />}
        <span className={`relative inline-flex h-2 w-2 ${inProgress ? 'bg-molca-accent' : 'bg-slate-300'}`} />
      </span>
      {toLabel(status)}
    </span>
  )
}

export const ProjectPanel = ({ project, index, featured = false, wide = false }) => {
  const orderNumber = String(index + 1).padStart(2, '0')
  const shape = featured
    ? 'aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]'
    : wide
      ? 'aspect-[4/5] lg:aspect-[16/10]'
      : 'aspect-[4/5]'

  return (
    <Reveal delay={featured ? 0 : (index % 3) * 0.08}>
      <a
        href={`/desarrollo.html?obra=${project.slug}`}
        aria-label={`Ver ${project.titulo}`}
        className={`group relative block w-full overflow-hidden bg-molca-dark ${shape}`}
      >
        <img
          src={project.imagen}
          alt={project.titulo}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-[900ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent transition-opacity duration-500 group-hover:from-black/95" />

        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
          <span className="font-display text-xl font-bold tracking-wider text-white/90">{orderNumber}</span>
          <StatusTag status={project.estado} />
        </div>

        <div className={`absolute inset-x-0 bottom-0 p-5 sm:p-7 ${featured ? 'lg:p-10' : ''}`}>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.85)] sm:text-[13px]">
              {project.tipo} · {project.ciudad}
            </span>
            <h3
              className={`mt-2 font-display font-extrabold leading-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.7)] ${
                featured ? 'text-4xl sm:text-5xl lg:text-[3.4rem]' : 'text-[1.7rem] sm:text-3xl'
              }`}
            >
              {project.titulo}
            </h3>
            <p
              className={`mt-3 max-w-lg text-base font-medium leading-relaxed text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.85)] ${
                featured
                  ? 'hidden sm:line-clamp-2 sm:block'
                  : 'line-clamp-2 sm:max-h-0 sm:overflow-hidden sm:opacity-0 sm:transition-all sm:duration-500 sm:group-hover:mb-1 sm:group-hover:max-h-32 sm:group-hover:opacity-100'
              }`}
            >
              {project.descripcion}
            </p>
            {/* Como en la landing: el botón aparece al pasar el mouse (en pantallas táctiles queda visible) */}
            <span className="mt-4 block max-h-14 overflow-hidden transition-all duration-500 sm:max-h-0 sm:opacity-0 sm:group-hover:max-h-14 sm:group-hover:opacity-100 [@media(hover:none)]:!max-h-14 [@media(hover:none)]:!opacity-100">
              <span className="inline-block border border-white/40 bg-white/15 px-7 py-3 text-[13px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-md transition group-hover:bg-white/25">
                Ver detalles
              </span>
            </span>
          </div>
        </div>

        <ArrowUpRight
          aria-hidden
          size={22}
          className="absolute bottom-5 right-5 hidden text-molca-accent opacity-0 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100 sm:block lg:hidden"
        />
        <span
          aria-hidden
          className="absolute bottom-0 left-0 h-1 w-0 bg-molca-accent transition-all duration-500 group-hover:w-full"
        />
      </a>
    </Reveal>
  )
}

export default ProjectPanel
