import { getImageUrl } from "../../../utils/cloudinary";

const EdificioMitreBrochure = "/pdf/MOLCA-Brochure Mitre.pdf";

// --- LLAMADAS A CLOUDINARY (Edificio Mitre) ---
const EM1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011810/FRENTE_teo0bk.jpg",
);
const EM2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011778/EM2_z6flsx.png",
);
const EM3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011780/EM3_yrf62r.png",
);
const EM4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011783/EM4_gdqohs.png",
);
const EM5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011775/EM1_u62hdp.png",
);
const EM7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/c_fill,g_auto,w_1920,h_1200/v1776744118/Dise%C3%B1o_sin_t%C3%ADtulo_28_nhiayo.png",
);
const EM8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777083425/EM6_h6hnx3.jpg",
);

// --- NUEVAS IMÁGENES EDIFICIO MITRE ---

const EM9 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304826/PB_kruvax.png",
);
const EM10 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304824/TERRAZA_yxzenn.png",
);
const EM11 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777085907/A_mmdc0s.png",
);
const EM12 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777085951/AXO_A_g2iaky.png",
);
const EM13 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777171909/EM5_absytx.jpg",
);
const EM14 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304818/B_c7vit3.png",
);
const EM15 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304820/C_fvfqjj.png",
);
const EM16 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304846/AXO_C_g9mayt.png",
);
const EM17 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304821/D_vuwfri.png",
);
const EM18 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304844/AXO_D_jy3mqe.png",
);
const EM19 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777172687/INT_DPTO3_2_p6ohpw.jpg",
);
const EM20 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304823/E_ikbfij.png",
);
const EM21 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304847/AXO_E_lbl0kt.png",
);
const EM22 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777847018/Dise%C3%B1o_sin_t%C3%ADtulo_2_zh5eph.png",
);

// --- LOGOS DE TIPOLOGÍAS Y FOTOS PARA TARJETA AZUL (Mitre) ---
const EMLOGO = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776976112/M_edificio_zobwdw.png",
);
const LogoEM = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011868/LOGO1_o7sjkz.png",
);

export const mitreProject = {
  id: 3,
  slug: "mitre",
  // Datos de la tarjeta en /desarrollos (grilla de obras).
  card: {
    tipo: "Residencial",
    unidades: "18 departamentos",
    superficie: "36,88 a 86,25 m²",
  },
  name: "Mitre 2695",
  location: "Salta Capital",
  status: "EN DESARROLLO",
  category: "Edificio Mitre",
  image: EM1,
  logo: LogoEM,
  typologyLogo: EMLOGO,
  headerImage: EM7,
  description:
    "Ubicado en una zona privilegiada de Salta, Mitre 2695 redefine el concepto de vivir en la ciudad. Un desarrollo diseñado con altos estándares de calidad, espacios luminosos y terminaciones exclusivas para quienes buscan confort, seguridad y cercanía a todo.",
  brochureUrl: EdificioMitreBrochure,
  viewBrochureOnline: true,
  themeClass: "theme-mitre",
  useDropdownTabs: "always", // Dropdown de tipologías siempre (arriba y abajo)
  heroStats: [
    { icon: "Home", end: 18, label: "Dptos. (unidades)" },
    { icon: "Layers", end: 6, label: "Pisos" },
    { icon: "Car", end: 8, label: "Cocheras cubiertas" },
    { icon: "Warehouse", end: 18, label: "Bauleras (1 x dpto.)" },
  ],
  carouselImages: [EM2, EM5, EM4, EM3],
  servicios: [
    "Agua y electricidad",
    "Equipo de administración propio",
    "Expensas accesibles",
    "Instalaciones 100% eléctricas",
    "Preinstalación para aire acondicionado",
    "Pet Friendly",
  ],

  planos: [
    {
      id: 300,
      tipo: "PLANTA BAJA",
      subtitle: "Planta Baja",
      sup: "47,71 m²",
      supLabel: "Local Comercial",
      hideServicios: true,
      hideTerminaciones: true,
      img: EM1,
      specsImages: [EM1],
      carouselImages: [EM2, EM5, EM3, EM4],
      axonometriaImages: [EM8],
      planoImages: [EM9],
      typologyLogo: EMLOGO,
      leftTitle: "Espacios",
      rightTitle: "Terminaciones",
      features: [
        { text: "Excelente Ubicación", icon: "Sun" },
        { text: "Hall de Ingreso", icon: "Sofa" },
        { text: "8 Cocheras Cubiertas", icon: "Car" },
        { text: "Local Comercial", icon: "Storefront" },
      ],
    },
    {
      id: 301,
      tipo: "TIPOLOGÍA a",
      subtitle: "Depto. 2 Dormitorios",
      sup: "86,25 m²",
      supLabel: "Cubiertos",
      sup2: "9,41 m²",
      sup2Label: "Balcón",
      img: EM2,
      typologyLogo: EMLOGO,
      specsImages: [EM5],
      carouselImages: [EM2, EM5, EM13],
      axonometriaImages: [EM12],
      planoImages: [EM11],

      features: [
        { text: "Sala de Estar", icon: "Armchair" },
        { text: "Comedor", icon: "Coffee" },
        { text: "Cocina", icon: "Utensils" },
        { text: "2 Dormitorios", icon: "BedDouble" },
        { text: "2 Baños", icon: "Bath" },
        { text: "Balcón", icon: "CloudSun" },
      ],
      technicalSpecs: [
        {
          features: [
            "Carpintería de aluminio con DVH",
            "Pisos de porcelanato",
            "Artefactos y grifería de primera calidad",
            "Mesadas de granito",
            "Placard y muebles bajo mesada en MDF",
          ],
        },
      ],
    },
    {
      id: 302,
      tipo: "TIPOLOGÍA b",
      subtitle: "Depto. 1 Dormitorio",
      sup: "48,17 m²",
      supLabel: "Cubiertos",
      sup2: "47,14 m²",
      sup2Label: "Terraza",
      img: EM1,
      typologyLogo: EMLOGO,
      specsImages: [EM4],
      carouselImages: [EM1, EM4, EM2],
      axonometriaImages: [EM13],
      planoImages: [EM14],

      features: [
        { text: "Sala de Estar", icon: "Armchair" },
        { text: "Comedor", icon: "Coffee" },
        { text: "Cocina", icon: "Utensils" },
        { text: "1 Dormitorio", icon: "BedDouble" },
        { text: "1 Baño", icon: "Bath" },
        { text: "Terraza con asador", icon: "FlameKindling" },
      ],
      technicalSpecs: [
        {
          features: [
            "Carpintería de aluminio con DVH",
            "Pisos de porcelanato",
            "Artefactos y grifería de primera calidad",
            "Mesadas de granito",
            "Placard y muebles bajo mesada en MDF",
          ],
        },
      ],
    },
    {
      id: 303,
      tipo: "TIPOLOGÍA c",
      subtitle: "Depto. 1 Dormitorio",
      sup: "48,17 m²",
      supLabel: "Cubiertos",
      sup2: "4,10 m²",
      sup2Label: "Balcón",
      img: EM3,
      typologyLogo: EMLOGO,
      specsImages: [EM13],
      carouselImages: [EM3, EM5, EM2],
      axonometriaImages: [EM16],
      planoImages: [EM15],

      features: [
        { text: "Sala de Estar", icon: "Armchair" },
        { text: "Comedor", icon: "Coffee" },
        { text: "Cocina", icon: "Utensils" },
        { text: "1 Dormitorio", icon: "BedDouble" },
        { text: "1 Baño", icon: "Bath" },
        { text: "Balcón", icon: "CloudSun" },
        { text: "Asador", icon: "FlameKindling" },
      ],
      technicalSpecs: [
        {
          features: [
            "Carpintería de aluminio con DVH",
            "Pisos de porcelanato",
            "Artefactos y grifería de primera calidad",
            "Mesadas de granito",
            "Placard y muebles bajo mesada en MDF",
          ],
        },
      ],
    },
    {
      id: 304,
      tipo: "TIPOLOGÍA d",
      subtitle: "Depto. 1 Dormitorio",
      sup: "36,88 m²",
      supLabel: "Cubiertos",
      sup2: "4,65 m²",
      sup2Label: "Balcón",
      img: EM4,
      typologyLogo: EMLOGO,
      specsImages: [EM2],
      carouselImages: [EM4, EM1, EM3],
      axonometriaImages: [EM18],
      planoImages: [EM17],

      features: [
        { text: "Sala de Estar", icon: "Armchair" },
        { text: "Comedor", icon: "Coffee" },
        { text: "Cocina", icon: "Utensils" },
        { text: "1 Dormitorio", icon: "BedDouble" },
        { text: "1 Baño", icon: "Bath" },
        { text: "Balcón", icon: "CloudSun" },
        { text: "Asador", icon: "FlameKindling" },
      ],
      technicalSpecs: [
        {
          features: [
            "Carpintería de aluminio con DVH",
            "Pisos de porcelanato",
            "Artefactos y grifería de primera calidad",
            "Mesadas de granito",
            "Placard y muebles bajo mesada en MDF",
          ],
        },
      ],
    },
    {
      id: 305,
      tipo: "TIPOLOGÍA e",
      subtitle: "Depto. 1 Dormitorio",
      sup: "42,57 m²",
      supLabel: "Cubiertos",
      sup2: "4,88 m²",
      sup2Label: "Balcón",
      img: EM5,
      typologyLogo: EMLOGO,
      specsImages: [EM19],
      carouselImages: [EM5, EM2, EM1],
      axonometriaImages: [EM21],
      planoImages: [EM20],

      features: [
        { text: "Sala de Estar", icon: "Armchair" },
        { text: "Comedor", icon: "Coffee" },
        { text: "Cocina", icon: "Utensils" },
        { text: "1 Dormitorio", icon: "BedDouble" },
        { text: "1 Baño", icon: "Bath" },
        { text: "Balcón", icon: "CloudSun" },
        { text: "Asador", icon: "FlameKindling" },
      ],
      technicalSpecs: [
        {
          features: [
            "Carpintería de aluminio con DVH",
            "Pisos de porcelanato",
            "Artefactos y grifería de primera calidad",
            "Mesadas de granito",
            "Placard y muebles bajo mesada en MDF",
          ],
        },
      ],
    },
    {
      id: 306,
      tipo: "TERRAZA",
      subtitle: "Terraza",
      sup: "18 Bauleras",
      supLabel: "Una por piso",
      hideServicios: true,
      hideTerminaciones: true,
      img: EM1,
      specsImages: [EM1],
      carouselImages: [EM2, EM5, EM3, EM4],
      axonometriaImages: [EM8],
      planoImages: [EM10],
      typologyLogo: EMLOGO,
      hideLeftTitle: true,
      hideAmbientes: true,
    },
  ],
  mapData: {
    locationDesc:
      "Situado en la calle Bartolomé Mitre 2695, este edificio se encuentra en una zona estratégica de la ciudad, con accesos rápidos y conexión directa a las principales avenidas. A solo 5 minutos de supermercados, farmacias, estaciones de servicio, shoppings, clubes sociales deportivos y reconocidas universidades.",
    mapImage: EM22, // <--- IMAGEN DEL MAPA EDIFICIO MITRE
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.987654321!2d-65.495!3d-24.740!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ0JzA2LjAiUyA2NcKwMjknMTYuOCJX!5e0!3m2!1ses!2sar!4v1710000000000",
    linkUrl:
      "https://www.google.com/maps/place/Bartolom%C3%A9+Mitre+2695,+A4400+Salta/@-24.7578445,-65.4134843,597m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941bc3d8c9d862e3:0x8a8d4609a098d94a!8m2!3d-24.7578494!4d-65.4109094!16s%2Fg%2F11thrc1v2s?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D",
    points: [
      { name: "UNSA", time: "3 min", icon: "GraduationCap" },
      { name: "UCASAL", time: "5 min", icon: "BookOpen" },
      { name: "Polo Club", time: "3 min", icon: "GraduationCap" },
      { name: "Shopping Portal", time: "5 min", icon: "BookOpen" },
    ],
  },
};
