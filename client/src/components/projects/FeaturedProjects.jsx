import { useState } from 'react'
import { desarrollosObras } from '../../data/desarrollosObras'
import { CtaPill } from '../ui/CtaPill'

// Acordeón de obras del inicio: una tarjeta abierta y el resto como columnas angostas.
// En celular las columnas pasan a ser filas.

const bigNumber = 'shrink-0 text-4xl font-semibold leading-normal text-[#9e9e9e] lg:text-6xl'

// Ancho de la tarjeta abierta: el de la lista menos las columnas cerradas (66px) y los bordes.
const openWidth = `calc(100cqw - ${(desarrollosObras.length - 1) * 66 + 2}px)`

// El contenido abierto nace con ese ancho: la tarjeta lo descubre de costado y el texto no se reacomoda.
const ProjectCard = ({ project, number, isOpen, onOpen }) => (
  <li
    className={`border-b border-[#707070] last:border-b-0 lg:overflow-hidden lg:border-b-0 lg:border-l lg:last:border-r lg:transition-[flex] lg:duration-[350ms] lg:ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none ${
      isOpen ? 'lg:flex-[1_1_0%]' : 'lg:flex-[0_0_66px]'
    }`}
  >
    {isOpen ? (
      <div className="flex h-full animate-fade-in flex-col px-4 pt-4 motion-reduce:animate-none lg:min-h-[680px] lg:w-[var(--open-width)] lg:px-5 lg:pt-5">
        <a href={`/desarrollos/${project.slug}`} tabIndex={-1} aria-hidden className="block overflow-hidden">
          <img
            src={project.imagen}
            alt=""
            loading="lazy"
            className="h-[220px] sm:h-[360px] w-full object-cover lg:h-[380px]"
          />
        </a>
        <div className="flex flex-1 flex-col pt-7">
          <h3 className="mb-4 text-2xl font-bold leading-none tracking-tight text-black lg:truncate">{project.titulo}</h3>
          <p className="mb-3 text-base font-medium leading-relaxed text-slate-700 lg:line-clamp-4 lg:min-h-[6.5rem]">{project.descripcion}</p>
          <a href={`/desarrollos/${project.slug}`} className="group inline-block self-start focus:outline-none">
            <CtaPill variant="onLight">Ver más</CtaPill>
          </a>
        </div>
        <span className={`mt-5 ${bigNumber}`}>{number}</span>
      </div>
    ) : (
      <button
        type="button"
        onClick={onOpen}
        aria-expanded={false}
        aria-label={`Abrir ${project.titulo}`}
        className="group flex h-full w-full items-center gap-3 px-4 transition-colors hover:bg-molca-dark focus-visible:bg-molca-dark lg:min-h-[680px] lg:flex-col lg:gap-0 lg:px-0 lg:pt-3"
      >
        <span aria-hidden className="order-3 text-4xl leading-none text-[#9e9e9e] lg:order-1 lg:text-6xl">
          +
        </span>
        <span className="order-2 flex flex-1 items-center py-3 text-left text-xl font-bold tracking-tight text-black group-hover:text-white group-focus-visible:text-white lg:rotate-180 lg:whitespace-nowrap lg:py-0 lg:text-2xl lg:[writing-mode:vertical-rl]">
          {project.titulo}
        </span>
        <span className={`order-1 lg:order-3 ${bigNumber}`}>{number}</span>
      </button>
    )}
  </li>
)

export const FeaturedProjects = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="bg-white py-10 lg:pb-36 lg:pt-20">
      <div className="mx-auto grid grid-cols-1 gap-6 px-4 sm:px-6 lg:w-[90vw] lg:grid-cols-12 lg:px-0">
        <div className="flex flex-col items-start lg:col-span-3">
          <h2 className="text-xl font-bold text-black">Proyectos</h2>
          <p className="mt-3 text-base font-medium leading-relaxed text-slate-700 sm:text-lg">
            Desarrollos residenciales y comerciales, desde la concepción hasta la entrega. Conocé las obras que
            estamos llevando adelante.
          </p>
          <a href="/desarrollos" className="mt-6 lg:mt-auto group inline-block self-start focus:outline-none">
            <CtaPill variant="onLight">Ver todos</CtaPill>
          </a>
        </div>

        <ul className="flex flex-col overflow-hidden border-y border-[#707070] max-lg:border-x lg:col-span-9 lg:flex-row lg:[container-type:inline-size]"
          style={{ '--open-width': openWidth }}
        >
          {desarrollosObras.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              number={index + 1}
              isOpen={index === openIndex}
              onOpen={() => setOpenIndex(index)}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default FeaturedProjects
