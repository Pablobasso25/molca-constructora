import { ArrowRight } from 'lucide-react'

// Botón de entrada: ámbar sobre azul, con pulso para invitar al clic.
// Va dentro de un enlace con la clase "group".
export const CtaPill = ({ children, className = '' }) => (
  <span
    className={`inline-flex items-center gap-3 rounded-full bg-molca-accent py-1.5 pl-5 pr-1.5 font-display text-xs font-extrabold uppercase tracking-widest text-molca-dark transition duration-300 [text-shadow:none] group-hover:scale-105 group-hover:bg-white group-focus-visible:ring-4 group-focus-visible:ring-white motion-safe:animate-cta-pulse sm:gap-5 sm:py-2 sm:pl-9 sm:pr-2 sm:text-base ${className}`}
  >
    {children}
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-molca-dark text-white sm:h-12 sm:w-12">
      <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-6 sm:w-6" />
    </span>
  </span>
)

export default CtaPill
