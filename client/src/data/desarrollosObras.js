import { gpsProject } from '../landing/components/projects/gps/data'
import { mitreProject } from '../landing/components/projects/mitre/data'
import { osadiaProject } from '../landing/components/projects/osadia/data'
import { casasDelRioProject } from '../landing/components/projects/casasDelRio/data'
import { ventusProject } from '../landing/components/projects/ventus/data'
import { gs01Project } from '../landing/components/projects/gs01/data'

// Obras de la Desarrolladora para la grilla de /desarrollos.
// Portada, nombre, ubicación, estado y descripción salen de los datos de la landing (las mismas
// fichas que abre cada tarjeta). "tipo", "unidades" y "superficie" son los de las fichas del
// brochure de Desarrollos. "slug" identifica la ficha en desarrollo.html?obra=<slug>.
const build = (project, extra) => ({
  slug: extra.slug,
  titulo: project.name,
  ciudad: project.location.replace(' | ', ', '),
  estado: project.status,
  descripcion: project.description,
  imagen: project.image,
  tipo: extra.tipo,
  unidades: extra.unidades,
  superficie: extra.superficie,
})

// Orden del brochure. La primera tarjeta es la destacada (ancho completo).
export const desarrollosObras = [
  build(gpsProject, {
    slug: 'gps',
    tipo: 'Comercial y logístico',
    unidades: '16 locales y 28 depósitos',
    superficie: 'Desde 109 m²',
  }),
  build(mitreProject, {
    slug: 'mitre',
    tipo: 'Residencial',
    unidades: '18 departamentos',
    superficie: '36,88 a 86,25 m²',
  }),
  build(osadiaProject, {
    slug: 'osadia',
    tipo: 'Residencial',
    unidades: '3 casas',
    superficie: '113 m² cada una',
  }),
  build(casasDelRioProject, {
    slug: 'casas-del-rio',
    tipo: 'Residencial',
    unidades: '3 casas',
    superficie: '126 a 150,8 m²',
  }),
  build(ventusProject, {
    slug: 'ventus',
    tipo: 'Residencial',
    unidades: '4 dúplex',
    superficie: '87,37 m² cada uno',
  }),
  build(gs01Project, {
    slug: 'gs01',
    tipo: 'Comercial',
    unidades: '1 nave multiuso',
    superficie: '148,95 m² cubiertos',
  }),
]
