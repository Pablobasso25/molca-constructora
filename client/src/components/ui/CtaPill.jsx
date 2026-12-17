import { ArrowRight } from 'lucide-react'

const variants = {
  primary: {
    border: 'border-white',
    bg: 'bg-molca-dark/50',
    ring: 'group-focus-visible:ring-white',
    fill: 'bg-[var(--hero-button-fill,#3b6db4)]',
    hoverBorder: 'group-hover:border-[var(--hero-button-fill,#3b6db4)]',
    hoverText: '',
    Icon: ArrowRight,
    iconHover: 'group-hover:translate-x-2',
  },
  secondary: {
    border: 'border-white/60',
    bg: 'bg-molca-dark/50',
    ring: 'group-focus-visible:ring-white',
    fill: 'bg-white',
    hoverBorder: 'group-hover:border-white',
    hoverText: 'group-hover:text-molca-dark',
    Icon: null,
    iconHover: '',
  },
  // El principal, para fondos claros: ahí el borde blanco y el fondo translúcido no se verían.
  onLight: {
    border: 'border-molca-dark',
    bg: 'bg-molca-dark',
    ring: 'group-focus-visible:ring-molca-accent',
    fill: 'bg-molca-blue',
    hoverBorder: 'group-hover:border-molca-blue',
    hoverText: '',
    Icon: ArrowRight,
    iconHover: 'group-hover:translate-x-2',
  },
}

// icon / iconHover (opcionales): permiten cambiar la flecha, por ejemplo una flecha hacia abajo.
export const CtaPill = ({ children, className = '', variant = 'primary', icon, iconHover: iconHoverOverride }) => {
  const { border, bg, ring, fill, hoverBorder, hoverText, Icon: variantIcon, iconHover: variantIconHover } = variants[variant]
  const Icon = icon ?? variantIcon
  const iconHover = iconHoverOverride ?? variantIconHover

  return (
    <span
      className={`relative inline-flex items-center overflow-hidden rounded-sm border-2 ${border} ${bg} font-display text-xs font-extrabold uppercase tracking-[0.25em] text-white backdrop-blur-sm transition duration-300 [text-shadow:none] ${hoverBorder} group-focus-visible:ring-4 ${ring} sm:text-sm ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 -translate-x-full ${fill} transition-transform duration-500 ease-out group-hover:translate-x-0`}
      />
      <span
        className={`relative z-10 flex items-center gap-4 px-6 py-3 transition-colors duration-500 sm:gap-6 sm:px-10 sm:py-4 ${hoverText}`}
      >
        {children}
        {Icon && (
          <Icon aria-hidden className={`h-4 w-4 transition-transform duration-500 sm:h-5 sm:w-5 ${iconHover}`} />
        )}
      </span>
    </span>
  )
}

export default CtaPill
