import { getImageUrl } from "../../../utils/cloudinary";

const DuplexVentusBrochure = "/pdf/MOLCA-Desarrollos-Ventus.pdf";

// Logo de tipología compartido con Casas del Río (duplicado a propósito
// para que cada proyecto sea independiente y no importe de otro).
const CRLOGOa = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886718/2plantas_u5al8x.png",
);

// --- LLAMADAS A CLOUDINARY (Dúplex Ventus) ---
const DL1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776726198/Dise%C3%B1o_sin_t%C3%ADtulo_26_d50hkq.png",
);
const DL2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011961/DL3_ujddvs.png",
);
const DL3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011967/DL5_xxeevb.png",
);
const DL4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011958/DL2_nhncaa.png",
);
const DL5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776740142/Dise%C3%B1o_sin_t%C3%ADtulo_27_apk8f2.png",
);
const DL6 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304753/axo_planta_baja_ffacer.png",
);
const DL7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304752/axo_planta_alta_am5ayd.png",
);
const DL8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1781202619/nuevoMapa_zljds7.png",
);
const DLLogo = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886748/DL_duplex_evtuaz.png",
);
const LogoDL = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1780517090/Ventus_co0ryo.png",
);

export const ventusProject = {
  id: 2,
  slug: "ventus",
  // Datos de la tarjeta en /desarrollos (grilla de obras).
  card: {
    tipo: "Residencial",
    unidades: "4 dúplex",
    superficie: "87,37 m² cada uno",
  },
  name: "Dúplex Ventus",
  location: "Salta Capital",
  status: "EN OBRA",
  category: "Dúplex Ventus",
  image: DL1,
  logo: LogoDL,
  description:
    "Ventus nace para quienes entienden que el futuro se construye con acción, con intención y con un lugar desde donde empezar.",
  brochureUrl: DuplexVentusBrochure,
  viewBrochureOnline: true,
  themeClass: "theme-duplex",
  heroStats: [
    {
      icon: "Maximize",
      end: 87,
      suffix: ",37 m² total",
      label: "Superficie",
    },
    {
      icon: "BedDouble",
      end: 2,
      suffix: " dormitorios 2 baños",
      label: "Ambientes",
    },
    { icon: "Sprout", end: 47, suffix: ",92 m²", label: "Jardín" },
    { icon: "Sun", value: "Galería + estac.", label: "Extras" },
  ],
  carouselImages: [DL2, DL3, DL4, DL1],
  servicios: ["Electricidad", "Agua"],
  technicalSpecs: [
    {
      icon: "Award",
      title: "Calidad y Servicios",
      features: [
        "Carpintería de aluminio con DVH",
        "Pisos cerámicos",
        "Artefactos y grifería de primera calidad",
        "Mesadas de granito",
        "Muebles bajo mesada en MDF",
        "Placares en dormitorios",
        "Preinstalación para aire acondicionado",
      ],
    },
  ],
  planos: [
    {
      id: 201,
      tipo: "DÚPLEX VENTUS",
      subtitle: "Dúplex 2 Plantas",
      sup: "87,37 m²",
      img: DL5,
      hideHeroTabs: true,
      typologyLogo: CRLOGOa, // <-- ACÁ ES DONDE VA, ADENTRO DE LA TIPOLOGÍA
      specsImages: [DL4, DL3], // <-- Puse 2 fotos porque el dúplex tiene Planta Baja y Alta
      carouselImages: [DL1, DL2, DL3, DL4],
      axonometriaImages: [DL6, DL7] /* 0: Planta Baja, 1: Planta Alta */,
      planoImages: [
        DL5,
        DL5,
      ] /* 0: Planta Baja, 1: Planta Alta (Es la misma imagen) */,
      floorData: [
        {
          subtitle: "Planta Baja",
          sup: "48,23 m²",
          features: [
            { text: "Living-Comedor", icon: "Sofa" },
            { text: "Cocina", icon: "Utensils" },
            { text: "1 Toilette", icon: "Bath" },
            { text: "Jardín", icon: "Sprout" },
            { text: "Galería con asador", icon: "FlameKindling" },
            { text: "Estacionamiento", icon: "Car" },
          ],
        },
        {
          subtitle: "Planta Alta",
          sup: "39,14 m²",
          features: [
            { text: "2 Dormitorios", icon: "BedDouble" },

            { text: "1 Baño", icon: "Bath" },
          ],
        },
      ],
    },
  ],
  mapData: {
    locationDesc:
      "Ubicado en la zona del Ex Hiper Libertad, este proyecto es el punto de proyección perfecto. Te conecta rápido, sin depender del centro. Ideal para quienes están en etapa de crecimiento.",
    mapImage: DL8, // <--- IMAGEN DEL MAPA DUPLEX LIBERTAD (Cambiala luego)
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
    linkUrl: "https://maps.app.goo.gl/UsiLAWKudGtk7sfaA",
    points: [
      { name: "Ex Hiper Libertad", time: "2 min", icon: "ShoppingBag" },
      { name: "Jockey Club", time: "5 min", icon: "MapPin" },
      { name: "Centro de Convenciones", time: "5 min", icon: "Users" },
      { name: "Estadio Martearena", time: "8 min", icon: "Users" },
    ],
  },
};
