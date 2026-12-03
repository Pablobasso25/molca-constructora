import { projectsData } from '../landing/components/projects/registry'

// Obras de Desarrollos para la grilla de /desarrollos.
// Se arman solas a partir de los proyectos registrados en landing/components/projects/registry.js
// (mismo orden). Cada proyecto define su tarjeta en el campo "card" de su data.js.
// "slug" identifica la ficha en /desarrollos/<slug>. La primera tarjeta es la destacada.
export const desarrollosObras = projectsData.map((project) => ({
  slug: project.slug,
  titulo: project.name,
  ciudad: project.location.replace(' | ', ', '),
  estado: project.status,
  descripcion: project.description,
  imagen: project.image,
  tipo: project.card.tipo,
  unidades: project.card.unidades,
  superficie: project.card.superficie,
}))
