import getImageUrl from "../../../utils/cloudinary";
const Gs01Brochure = "/pdf/MOLCA-Desarrollos-GS01.pdf";

// --- IMÁGENES GS01 (temporales, extraídas del brochure) ---
const GS01_PORTADA = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458245/GS-01_FACHADA_003_bvhag9.png",
);
const GS01_PORTADA_CARD = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/c_fill,g_auto,w_1440,h_680/v1787458245/GS-01_FACHADA_003_bvhag9.png",
); // Recorte ancho para la card del home
const GS01_PORTADA2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458246/GS-01_FACHADA_001_copia_undacr.png",
);

const GS01_PROYECTO = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458244/GS_01_SENITAL_01_copia_nhyzao.png",
);
const GS01_PLANTA = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458243/Recurso_28_3x_mcifjp.png",
);
const GS01_AXO_1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458245/GS-01_PLANTA3D_copia_vdlple.png",
);
const GS01_AXO_2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458244/GS_01_AEREA_01_copia_anzuzi.png",
);
const GS01_GALPON_1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458249/GS-01_INTERIOR_copia1_xfxk8y.png",
);
const GS01_GALPON_2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458246/GS-01_INTERIOR_copia_psalkj.png",
);
const GS01_UBICACION = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458242/Recurso_26_3x_an9ild.png",
);
const GS01_LOGO = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458242/Recurso_29_3x_fikg9d.png",
);

export const gs01Project = {
  id: 6,
  slug: "gs01",
  // Datos de la tarjeta en /desarrollos (grilla de obras).
  card: {
    tipo: "Comercial",
    unidades: "1 nave multiuso",
    superficie: "148,95 m² cubiertos",
  },
  viewBrochureOnline: true,
  name: "GS01",
  location: "Barrio Septiembre, San Lorenzo Chico | Salta",
  status: "PRÓXIMAMENTE",
  category: "Galpones e Industria",
  themeClass: "theme-gs01",
  image: GS01_PORTADA_CARD,
  logo: GS01_LOGO /* <--- ACÁ SE COLOCA EL LOGO PARA LA TARJETA DEL HOME */,
  headerImage: GS01_PORTADA2,
  description:
    "Un espacio pensado para trabajar mejor. GS01 es un galpón multiuso apto para oficina, taller, almacenamiento, local comercial, depósito y e-commerce. Diseñado para brindar funcionalidad, comodidad y eficiencia en cada etapa de la operación: desde el almacenamiento de mercadería hasta el trabajo diario.",
  brochureUrl: Gs01Brochure,
  servicios: [
    "Gas",
    "Agua potable",
    "Energía eléctrica",
    "Instalación sanitaria completa",
  ],
  technicalSpecs: [
    {
      icon: "Award",
      title: "Calidad y Servicios",
      features: [
        "Carpintería de aluminio con DVH",
        "Pisos cerámicos y hormigón armado",
        "Revoque plástico exterior texturado",
        "Artefactos de baño y grifería de calidad",
      ],
    },
  ],

  // ESTADÍSTICAS INDEPENDIENTES PARA EL HERO DEL PROYECTO
  heroStats: [
    { icon: "Maximize", value: "260,67 m²", label: "terreno" },
    { icon: "Pickaxe", value: "148,95 m²", label: "A construir" },
    { icon: "Warehouse", value: " ", label: "Galpón multiuso" },
    { icon: "TreeDeciduous", value: " ", label: "Patio privado" },
  ],
  planos: [
    {
      id: 502,
      tipo: "GALPÓN GS01",
      subtitle: "Galpón de 1 Planta",
      sup: "260,67 m²",
      supLabel: "de terreno",
      sup2: "148,95 m²",
      sup2Label: "a construir",
      img: GS01_AXO_2,
      typologyLogo: GS01_LOGO,
      specsImages: [GS01_AXO_1],
      carouselImages: [GS01_PORTADA, GS01_GALPON_1, GS01_PROYECTO],
      axonometriaImages: [GS01_AXO_2],
      planoImages: [GS01_PLANTA],
      features: [
        { text: "Galpón / Espacio de trabajo", icon: "Warehouse" },
        { text: "Acceso vehicular de gran porte", icon: "Car" },
        { text: "Patio privado", icon: "Sprout" },
        { text: "Baño", icon: "Bath" },
      ],
    },
  ],

  // NUEVA GALERÍA DE FOTOS HORIZONTAL
  /* featuresGallery: [
    {
      image: GS01_UBICACION,
      text: "Ubicación estratégica",
      desc: "En Barrio Septiembre, San Lorenzo Chico, con rápido acceso a los principales corredores de la ciudad. A 2 minutos de la Circunvalación y a 22 del centro de Salta.",
    },
    {
      image: GS01_GALPON,
      text: "Acceso para vehículos de gran porte",
      desc: "Portón de 3,82 m de ancho y 4,50 m de altura, ideal para carga, descarga y maniobras. Portón eléctrico.",
    },
    {
      image: GS01_PROYECTO,
      text: "Patio privado",
      desc: "Un espacio adicional que aporta mayor versatilidad para almacenamiento, circulación o expansión de la operación.",
    },
    {
      image: GS01_AXO,
      text: "Diseño funcional",
      desc: "Ambientes pensados para optimizar la logística y el trabajo diario. Espacio en doble altura, con posibilidad para realizar entrepiso.",
    },
  ], */

  // NUEVAS 3 CARDS INFERIORES
  bottomCards: [
    {
      title: "Ideal para múltiples rubros",
      image: GS01_GALPON_2,
      icon: "Store",
      desc: "Espacio en doble altura, con posibilidad de realizar entrepiso. Ideal para Depósito, logística, distribución, e-commerce, empresas de servicios, talleres, comercios y centros operativos.",
    },
    {
      title: "Ubicación estratégica",
      image: GS01_PROYECTO,
      icon: "Maximize",
      desc: "En Barrio Septiembre, San Lorenzo Chico, con rápido acceso a los principales corredores de la ciudad.",
    },
    {
      title: "Acceso vehicular de gran porte",
      image: GS01_PORTADA2,
      icon: "Warehouse",
      desc: "Portón eléctrico de 3,82 m de ancho y 4,50 m de altura, ideal para carga, descarga y maniobras de vehículos.",
    },
  ],

  // SECCIÓN 04: Etapas (eliminada: la sección ya no se renderiza en Gs01View)

  // Imagen que abre el modal "Ver Detalle de Planta"
  mapData: {
    locationDesc:
      "Ubicado en Barrio Septiembre, San Lorenzo Chico, uno de los sectores con mayor desarrollo de la ciudad. Su excelente conectividad permite acceder rápidamente a los principales corredores de circulación, facilitando la logística diaria y el vínculo con clientes y proveedores.",
    embedUrl:
      "https://www.google.com/maps?q=Barrio+Septiembre,+San+Lorenzo+Chico,+Salta&output=embed",
    linkUrl: "https://maps.app.goo.gl/rJftbb4h9bGj9mY39?g_st=iw",
    mapImage: GS01_UBICACION,
    points: [
      { name: "Circunvalación Oeste", time: "2 min", icon: "Navigation" },
      { name: "San Lorenzo", time: "13 min", icon: "Factory" },
      { name: "San Luis", time: "9 min", icon: "Navigation" },
      { name: "Centro de Salta", time: "22 min", icon: "Factory" },
    ],
  },
};
