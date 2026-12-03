import { lazy } from "react";
import { gpsProject } from "./gps/data";
import { mitreProject } from "./mitre/data";
import { osadiaProject } from "./osadia/data";
import { casasDelRioProject } from "./casasDelRio/data";
import { ventusProject } from "./ventus/data";
import { gs01Project } from "./gs01/data";

// ============================================================================
// REGISTRO DE OBRAS: el ÚNICO archivo que hay que tocar para sumar un proyecto.
//
// Para agregar una obra nueva (ej. "Aires de Berbena"):
//   1. Duplicar la carpeta de una obra parecida (ej. casasDelRio/ -> airesDeBerbena/)
//      y cambiar adentro: data.js (slug, themeClass, textos, imágenes, card),
//      el nombre del componente de la vista y el .css (colores).
//      El slug y el themeClass tienen que ser únicos.
//   2. Agregar acá DOS líneas: el import de su data.js y su entrada en la lista.
//
// El orden de la lista es el de la grilla de /desarrollos (la primera tarjeta es
// la destacada, de ancho completo). La ficha queda en /desarrollos/<slug> y la
// tarjeta de la grilla se arma sola con los datos del proyecto.
//
// "view" descarga la vista recién cuando se abre esa obra, así no pesa en las demás.
// ============================================================================
const registry = [
  { project: gpsProject, view: () => import("./gps/GpsView") },
  { project: mitreProject, view: () => import("./mitre/MitreView") },
  { project: osadiaProject, view: () => import("./osadia/OsadiaView") },
  { project: casasDelRioProject, view: () => import("./casasDelRio/CasasDelRioView") },
  { project: ventusProject, view: () => import("./ventus/VentusView") },
  { project: gs01Project, view: () => import("./gs01/Gs01View") },
];

export const projectsData = registry.map((entry) => entry.project);

// Componente de la vista de una obra (por su slug), para usar dentro de <Suspense>.
const viewCache = {};
export const getProjectView = (slug) => {
  const entry = registry.find((item) => item.project.slug === slug);
  if (!entry) return null;
  if (!viewCache[slug]) {
    viewCache[slug] = lazy(() =>
      entry.view().then((module) => ({
        default: module.default || Object.values(module).find((value) => typeof value === "function"),
      })),
    );
  }
  return viewCache[slug];
};
