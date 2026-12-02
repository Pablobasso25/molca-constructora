import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { FileText, ShieldCheck } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SpecialtySection } from '../ui/SpecialtySection'
import { areas } from '../about/ServicesSection'
import logoLadrillos from '../../assets/imgLogos/LogoConstructoraLadrillos.png'
import { getImageUrl } from '../../landing/utils/cloudinary'

// Foto de fondo del encabezado (la misma de Movimiento de suelos, en mayor resolución).
const heroImage = getImageUrl(
  'https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1800/v1780527196/MovimientoDeSuelos_saafnz.jpg',
)

// Mismos servicios (y fotos) que el Home: una sola fuente de datos.
const services = areas.find((area) => area.name === 'Constructora').services

// Datos tomados del brochure MOLCA-Constructora_2026.
const stats = [
  { value: 20, prefix: '+', suffix: '', label: 'años de experiencia' },
  { value: 450000, prefix: '+', suffix: ' m²', label: 'construidos' },
  { value: 250, prefix: '+', suffix: '', label: 'proyectos' },
]

const formatter = new Intl.NumberFormat('es-AR')
const easeOut = [0.22, 1, 0.36, 1]
const gradientText = 'bg-gradient-to-br from-white to-molca-blue bg-clip-text text-transparent'

// Cuenta desde 0 hasta el valor cuando el número entra en pantalla.
const CountUp = ({ value, prefix, suffix }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduceMotion = useReducedMotion()
  const [current, setCurrent] = useState(reduceMotion ? value : 0)

  useEffect(() => {
    if (!inView || reduceMotion) return undefined
    const controls = animate(0, value, {
      duration: 1.8,
      ease: easeOut,
      onUpdate: (latest) => setCurrent(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, reduceMotion, value])

  return (
    <span ref={ref}>
      {prefix}
      {formatter.format(current)}
      {suffix}
    </span>
  )
}

export const ConstructoraIntro = () => {
  return (
    <section id="constructora-info" className="bg-molca-dark text-white">
      {/* Encabezado + números, con foto de fondo apagada y velo azul */}
      <div className="relative isolate flex flex-col overflow-hidden lg:min-h-screen">
        <img
          src={heroImage}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover grayscale brightness-90"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/75 via-black/65 to-black/80" />

      {/* 1. Encabezado */}
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 pb-14 pt-28 text-center sm:px-6 lg:px-8 lg:pt-32">
        <Reveal>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-molca-blue/60 bg-molca-blue/15 px-5 py-2 text-sm font-bold uppercase tracking-[0.25em] text-white shadow-[0_0_24px_rgba(59,109,180,0.35)] backdrop-blur-sm">
            <ShieldCheck aria-hidden className="h-5 w-5 text-[#8fb0e8]" />
            Certificado ISO 9001
          </p>
          <h1 className={`mt-5 font-display text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl bg-gradient-to-br from-white via-white to-[#8fb0e8] bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]`}>
            Constructora
          </h1>
          <div aria-hidden className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-molca-blue to-transparent" />
          <p className="mx-auto mt-7 max-w-3xl text-lg font-medium leading-relaxed text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.85)] sm:text-xl">
            Empresa constructora con base en Salta, especializada en proyectos comerciales y
            residenciales que combinan calidad constructiva, diseño funcional y una visión integral
            del entorno.
          </p>
          {/* Se abre en una pestaña nueva, igual que "Ver Brochure" en las fichas de la landing */}
          <a
            href="/pdf/MOLCA-Constructora_2026_low.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-7 py-3 font-display text-sm font-extrabold uppercase tracking-widest text-white transition hover:border-molca-blue hover:bg-molca-blue focus-visible:ring-4 focus-visible:ring-molca-blue/60"
          >
            <FileText aria-hidden className="h-5 w-5" />
            Ver brochure
          </a>
        </Reveal>
      </div>

      {/* 2. Números */}
      <div className="border-y border-white/10 bg-black/35 backdrop-blur-sm">
        <dl className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 text-center sm:grid-cols-3 sm:gap-4 sm:px-6 sm:py-14 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <dd className={`order-1 whitespace-nowrap font-display text-5xl font-extrabold lg:text-6xl ${gradientText}`}>
                <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
              <dt className="order-2 mt-2 text-base font-semibold uppercase tracking-widest text-slate-400 sm:text-lg">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
      </div>

      {/* 3. Especialidad */}
      <SpecialtySection
        services={services}
        logo={logoLadrillos}
        kicker="Nuestra especialidad"
        title="Todo lo que hace falta para construir"
      />
    </section>
  )
}

export default ConstructoraIntro
