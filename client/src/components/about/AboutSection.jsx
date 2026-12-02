import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Reveal, RevealLine } from '../ui/Reveal'
import { TeamScroll } from '../team/TeamScroll'

const pillars = [
  {
    number: '01',
    title: 'Compromiso',
    description:
      'Cumplimos con lo que prometemos. Plazos, calidad y transparencia en cada etapa del proceso son nuestra marca registrada. No hay obra en la que no estemos presentes de principio a fin.',
  },
  {
    number: '02',
    title: 'Calidad constructiva',
    description:
      'Materiales seleccionados, procesos auditados bajo norma ISO 9001 y entrega que supera expectativas. Carpintería DVH, porcelanato, granito, artefactos de primera linea: sin atajos.',
  },
  {
    number: '03',
    title: 'Visión de desarrollo',
    description:
      'No construimos solo metros cuadrados. Desarrollamos proyectos con propuesta de valor clara, retorno sostenible y una experiencia auténtica para quienes eligen vivir o invertir en MOLCA.',
  },
  {
    number: '04',
    title: 'Presencia nacional',
    description:
      'Nuestra huella se extiende desde el norte hasta el centro del país. En cada provincia dejamos algo más que obras: dejamos compromiso, conocimiento del territorio y una forma responsable de hacer.',
  },
]

const easeOutBezier = [0.22, 1, 0.36, 1]
const brandGradient = 'linear-gradient(135deg, #0d2f49 0%, #3b6db4 50%, #0d2f49 100%)'

// El degradé de marca (azul marino → azul acero) se desplaza con el scroll.
const ScrollGradientText = ({ children }) => {
  const textRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: textRef, offset: ['start end', 'end start'] })
  const backgroundPositionX = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <motion.span
      ref={textRef}
      className="inline-block bg-clip-text text-transparent"
      style={{
        backgroundImage: brandGradient,
        backgroundSize: '200% 100%',
        backgroundPositionX: reduceMotion ? '0%' : backgroundPositionX,
      }}
    >
      {children}
    </motion.span>
  )
}

const Pillar = ({ pillar, pillarIndex }) => {
  const pillarRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: pillarRef, offset: ['start 0.95', 'start 0.35'] })
  const lineScale = useTransform(scrollYProgress, [pillarIndex * 0.1, 0.7 + pillarIndex * 0.1], [0, 1])
  const numberY = useTransform(scrollYProgress, [0, 1], [48, 0])

  return (
    <div
      ref={pillarRef}
      className="relative overflow-hidden border border-white/15 bg-white/5 p-6 sm:p-8"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-4 select-none font-sans text-[9rem] font-black leading-none text-white/[0.04]"
      >
        {pillar.number}
      </span>
      <span
        aria-hidden
        className="absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-molca-accent"
      />
      <div className="relative z-10">
        <div className="h-1 w-full bg-white/15">
          <motion.div
            className="h-1 origin-left bg-molca-accent"
            style={{ scaleX: reduceMotion ? 1 : lineScale }}
          />
        </div>
        <motion.p
          className="mt-6 font-sans text-6xl font-extrabold leading-none text-molca-accent"
          style={{ y: reduceMotion ? 0 : numberY }}
        >
          {pillar.number}
        </motion.p>
        <Reveal delay={pillarIndex * 0.1}>
          <h3 className="mt-6 text-sm font-extrabold uppercase tracking-widest text-white">{pillar.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {pillar.description}
          </p>
        </Reveal>
      </div>
    </div>
  )
}

// La franja azul marino "se abre" de los costados a pantalla completa al llegar con el scroll.
const PillarsBand = () => {
  const bandRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ['start end', 'start 0.25'] })
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(0% 5%)', 'inset(0% 0%)'])

  return (
    <motion.div
      ref={bandRef}
      className="bg-molca-dark py-24"
      style={{ clipPath: reduceMotion ? 'none' : clipPath }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, pillarIndex) => (
            <Pillar key={pillar.number} pillar={pillar} pillarIndex={pillarIndex} />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

const headerViewport = { once: true, margin: '-80px' }

// Cada línea del título sube desde una máscara, como los titulares del hero.
const MaskedLine = ({ children, delay }) => {
  const reduceMotion = useReducedMotion()

  // El que observa el scroll es el contenedor (que no se mueve); si observara al hijo desplazado,
  // el overflow-hidden lo dejaría "fuera de pantalla" y la animación nunca arrancaría.
  return (
    <motion.span
      className="block overflow-hidden pb-[0.12em] -mb-[0.12em]"
      initial={reduceMotion ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={headerViewport}
    >
      <motion.span
        className="block"
        variants={{
          hidden: { y: '110%' },
          visible: { y: '0%', transition: { duration: 1, delay, ease: easeOutBezier } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}

const SectionHeader = ({ kicker, titleLines, text }) => {
  const reduceMotion = useReducedMotion()

  return (
    <>
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="flex items-center gap-4 text-[13px] font-extrabold uppercase tracking-[0.3em] text-molca-blue">
            <motion.span
              aria-hidden
              className="h-1 w-10 origin-left bg-molca-blue"
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={headerViewport}
              transition={{ duration: 0.8, ease: easeOutBezier }}
            />
            <motion.span
              initial={reduceMotion ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={headerViewport}
              transition={{ duration: 0.8, delay: 0.2, ease: easeOutBezier }}
            >
              {kicker}
            </motion.span>
          </p>
          <h2 className="mt-5 font-sans text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-molca-dark md:text-6xl">
            {titleLines.map((titleLine, lineIndex) => (
              <MaskedLine key={lineIndex} delay={0.3 + lineIndex * 0.14}>
                {titleLine}
              </MaskedLine>
            ))}
          </h2>
        </div>
        <Reveal delay={0.7}>
          <p className="max-w-xl text-base leading-relaxed text-slate-600 lg:ml-auto">{text}</p>
        </Reveal>
      </div>
      <div className="mt-10">
        <RevealLine delay={0.5} />
      </div>
    </>
  )
}

export const AboutSection = () => {
  return (
    <div id="nosotros">
      <section className="bg-white pt-28">
        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Nuestros pilares"
            titleLines={['Lo que nos', <ScrollGradientText>define como empresa</ScrollGradientText>]}
            text="Cada proyecto que llevamos adelante está guiado por valores que no negociamos. La seriedad en el compromiso, la calidad en la ejecución y la visión de largo plazo nos permiten construir relaciones de confianza con clientes, inversores y socios en todo el país."
          />
        </div>
        <PillarsBand />
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker="Equipo"
            titleLines={['Nuestro equipo']}
            text="Las personas que hacen posible cada obra."
          />
          <TeamScroll />
        </div>
      </section>
    </div>
  )
}

export default AboutSection
