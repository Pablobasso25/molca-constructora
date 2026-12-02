import { ArrowDown, FileText } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { SpecialtySection } from '../ui/SpecialtySection'
import logoPlano from '../../assets/imgLogos/LogoDesarrolladoraPlano.png'
import { mitreProject } from '../../landing/components/projects/mitre/data'
import { casasDelRioProject } from '../../landing/components/projects/casasDelRio/data'
import { gs01Project } from '../../landing/components/projects/gs01/data'
import { getImageUrl } from '../../landing/utils/cloudinary'

// Foto de fondo: la de "Residencial" del Home, en mayor resolución.
const heroImage = getImageUrl(
  'https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1800/v1780527584/RESIDENCIAL_tr4rh9.jpg',
)

// Las tres formas de invertir, según el brochure de Desarrollos. Las fotos son las de las
// tarjetas de la landing (Mitre, Casas del Río y GS01).
const NL = String.fromCharCode(10)
const formasDeInvertir = [
  {
    title: 'Complejos y edificios',
    description: [
      'Proyectos de múltiples unidades y desarrollo por etapas, para inversores que buscan volumen y proyección.',
      'Green Park Storage: 16 locales, 28 depósitos y 3 niveles de plantas libres.',
      'Mitre 2695: 18 departamentos, local comercial, cocheras y bauleras.',
    ].join(NL),
    image: mitreProject.image,
  },
  {
    title: 'Conjuntos residenciales',
    description: [
      'Unidades con equilibrio entre exclusividad y demanda.',
      'Osadía: 3 casas.',
      'Casas del Río: 3 casas.',
      'Dúplex Ventus: 4 dúplex.',
    ].join(NL),
    image: casasDelRioProject.image,
  },
  {
    title: 'Unidades exclusivas',
    description: [
      'Propiedades únicas, cada una con un perfil de inversión definido.',
      'GS01: nave comercial multiuso.',
    ].join(NL),
    image: gs01Project.image,
  },
]

// Brochure general de Desarrollos (todavía no existe el PDF: hay que copiarlo en client/public/pdf).
const brochureUrl = '/pdf/MOLCA-Desarrollos.pdf'

const buttonClass =
  'inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-7 py-3 font-display text-sm font-extrabold uppercase tracking-widest text-white transition hover:border-molca-blue hover:bg-molca-blue focus-visible:ring-4 focus-visible:ring-molca-blue/60'

const goToProjects = () => {
  document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })
}

export const DesarrollosHero = () => (
  <section id="desarrollos-info" className="bg-molca-dark text-white">
    <div className="relative isolate flex flex-col overflow-hidden lg:min-h-screen">
      <img
        src={heroImage}
        alt=""
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover grayscale brightness-90"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/75 via-black/65 to-black/80" />

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 pb-14 pt-28 text-center sm:px-6 lg:px-8 lg:pt-32">
        <Reveal>
          <h1 className="bg-gradient-to-br from-white via-white to-[#8fb0e8] bg-clip-text font-display text-[2.6rem] font-extrabold leading-tight text-transparent min-[420px]:text-5xl drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl">
            Desarrolladora
          </h1>
          <div aria-hidden className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-molca-blue to-transparent" />
          <p className="mx-auto mt-7 max-w-3xl text-lg font-medium leading-relaxed text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.85)] sm:text-xl">
            Proyectos de todas las escalas para invertir con confianza. MOLCA Desarrollos nace para transformar nuestra experiencia en proyectos propios y abrirlos a quienes quieran invertir con nosotros.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={goToProjects} className={buttonClass}>
              Ver nuestras obras
              <ArrowDown aria-hidden className="h-5 w-5" />
            </button>
            {/* Se abre en una pestaña nueva, igual que en Constructora */}
            <a href={brochureUrl} target="_blank" rel="noopener noreferrer" className={buttonClass}>
              <FileText aria-hidden className="h-5 w-5" />
              Ver brochure
            </a>
          </div>
        </Reveal>
      </div>
    </div>

    <SpecialtySection
      services={formasDeInvertir}
      logo={logoPlano}
      logoOpacity={0.05}
      kicker="Elegí cómo invertir"
      title="Una escala para cada inversor"
    />
  </section>
)

export default DesarrollosHero
