import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from './Reveal'

const easeOut = [0.22, 1, 0.36, 1]
const gradientText = 'bg-gradient-to-br from-white to-molca-blue bg-clip-text text-transparent'

// Igual que en el Home: la foto se enciende y la descripción se despliega al pasar el mouse o
// enfocar con el teclado. En pantallas táctiles la descripción queda siempre visible.
const SpecialtyCard = ({ service, number, index, className, showDescription }) => {
  const reduceMotion = useReducedMotion()
  return (
    <motion.li
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 48, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.12, ease: easeOut }}
    >
      <article
        tabIndex={0}
        className="group relative flex h-full min-h-[20rem] items-end overflow-hidden border border-white/10 bg-molca-dark outline-none transition duration-500 hover:-translate-y-1.5 hover:border-molca-blue hover:shadow-[0_24px_48px_rgba(0,0,0,0.45)] focus:border-molca-blue focus-visible:ring-4 focus-visible:ring-molca-blue/60 sm:min-h-[24rem] lg:min-h-[28rem]"
      >
        <img
          src={service.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-100 grayscale-[25%] transition duration-700 group-hover:scale-100 group-hover:grayscale-0 group-focus:scale-100 group-focus:grayscale-0 [@media(hover:none)]:grayscale-0"
        />
        {/* Velo azul parejo que se aclara al pasar el mouse, y sombra abajo para que el texto se lea */}
        <div className="absolute inset-0 bg-molca-dark/35 transition-opacity duration-500 group-hover:opacity-0 group-focus:opacity-0 [@media(hover:none)]:opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
        {/* Línea azul que se dibuja al pasar el mouse */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-molca-blue to-white transition-transform duration-500 group-hover:scale-x-100 group-focus:scale-x-100 [@media(hover:none)]:scale-x-100"
        />

        <div className="relative w-full p-6 sm:p-8">
          <span className="font-display text-5xl font-extrabold text-white/60 transition duration-500 group-hover:text-white sm:text-6xl">
            {number}
          </span>
          <h3 className="mt-2 font-display text-xl font-extrabold uppercase leading-snug tracking-wide text-white sm:text-2xl">
            {service.title}
          </h3>
          {showDescription && (
            <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-focus:grid-rows-[1fr]">
              <div className="overflow-hidden">
                <p className="whitespace-pre-line pt-3 text-base font-medium leading-relaxed text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.8)] sm:text-lg">
                  {service.description}
                </p>
              </div>
            </div>
          )}
        </div>
      </article>
    </motion.li>
  )
}

// Sección de tarjetas con foto (Constructora y Desarrolladora): ícono de la unidad de negocio
// de fondo, título y una tarjeta por servicio.
export const SpecialtySection = ({ services, logo, kicker, title, logoOpacity = 0.08, showDescription = true }) => (
  <div className="relative overflow-hidden bg-molca-dark">
    {/* Ícono de la unidad de negocio de fondo, a la izquierda y muy sutil */}
    <img
      src={logo}
      alt=""
      aria-hidden
      loading="lazy"
      style={{ opacity: logoOpacity }}
      className="pointer-events-none absolute left-4 top-8 w-[14rem] -rotate-6 select-none sm:left-6 sm:w-[18rem] lg:left-10 lg:top-8 lg:w-[24rem]"
    />
    <div className="relative mx-auto max-w-[1500px] px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mb-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">{kicker}</p>
          <h2 className={`mt-4 font-display text-3xl font-extrabold sm:text-5xl ${gradientText}`}>{title}</h2>
          <div aria-hidden className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-molca-blue to-transparent" />
        </div>
      </Reveal>
      <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
        {services.map((service, index) => (
          <SpecialtyCard
            key={service.title}
            service={service}
            number={String(index + 1).padStart(2, '0')}
            index={index}
            showDescription={showDescription}
            // Escritorio: 3 tarjetas arriba y 2 más anchas abajo
            className={index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
          />
        ))}
      </ul>
    </div>
  </div>
)

export default SpecialtySection
