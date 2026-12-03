import { getImageUrl } from "../../../utils/cloudinary";

const OsadiaBrochure = "/pdf/MOLCA-Desarrollos-Osadia.pdf";

// --- IMÁGENES OSADÍA ---

const OS1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458698/1_l9ohbp.jpg",
);
const OS1_WIDE = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/c_fill,g_auto,w_1920,h_1080/v1787458698/1_l9ohbp.jpg",
); // Recorte panorámico 16:9 para el hero
const OS1_CARD = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/c_fill,g_auto,w_1440,h_680/v1787458698/1_l9ohbp.jpg",
); // Recorte ancho para la card del home
const OS2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458698/2_ddpyfz.jpg",
);
const OS3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458700/osadia_plano_3x_ehswdv.png",
);
const OS4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458704/axo_3x_gw7pbl.png",
);
const OS5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458713/4_fizu4g.png",
);
const OS6 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458713/8_gkajoe.png",
);
const OS7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458698/mapa_rqznoa.png",
);
const OS8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458717/9_oaq9jw.png",
); // ¿Por qué elegir Osadía?
const OS9 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458714/5_dw7hnn.png",
); // ¿Por qué elegir Osadía?
const OS10 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458714/6_xcfbbc.png",
); // ¿Por qué elegir Osadía?
const OS11 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458712/7_upbvz9.png",
); // ¿Por qué elegir Osadía?
const OS12 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458697/3_qjrkuh.jpg",
); // ¿Por qué elegir Osadía?
const OS_FRENTE = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458697/frente_3x_hibpfk.png",
); // ¿Por qué elegir Osadía?
const OS_CORTE = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458697/corte_A-A_3x_x8n7ff.png",
); // ¿Por qué elegir Osadía?
const OS_CONTRAFRENTE = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1787458696/contrafrente_3x_ck0au4.png",
); // ¿Por qué elegir Osadía?
const OSLogo = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/e_colorize:30,co_white/v1787458698/osadia_isologo_3x_ibaqnk.png",
);

export const osadiaProject = {
  id: 5,
  slug: "osadia",
  // Datos de la tarjeta en /desarrollos (grilla de obras).
  card: {
    tipo: "Residencial",
    unidades: "3 casas",
    superficie: "113 m² cada una",
  },
  name: "Proyecto Osadía",
  location: "La Ciénega, San Lorenzo | Salta",
  status: "EN OBRA",
  category: "Viviendas",
  image: OS1_CARD,
  logo: OSLogo,
  headerImage: OS1_WIDE,
  description:
    "Osadía nace para quienes entienden que construir una vida con sentido también implica animarse a elegir un nuevo comienzo. Un proyecto exclusivo de tres viviendas en La Ciénega, San Lorenzo.",
  brochureUrl: OsadiaBrochure,
  viewBrochureOnline: true,
  hideHeroTabs: true,
  themeClass: "theme-osadia",
  heroStats: [
    { icon: "Home", end: 3, suffix: " unidades", label: "Viviendas" },
    {
      icon: "Maximize",
      value: "113 m²",
      suffix: " m²",
      label: "Superficie",
    },
    {
      icon: "CircleDollarSign",
      value: " ",
      label: "Sin expensas",
    },
    { icon: "KeyRound", value: " ", label: "Llave en mano" },
  ],
  servicios: ["Gas", "Energía eléctrica", "Instalación sanitaria completa"],
  technicalSpecs: [
    {
      icon: "Award",
      title: "Calidad y Servicios",
      features: [
        "Carpintería de aluminio con DVH",
        "Pisos porcelanato",
        "Artefactos y grifería de primera calidad",
        "Mesadas de granito",
        "Muebles bajo mesada en MDF",
        "Placares en dormitorios",
        "Preinstalación para aire acondicionado y calefacción",
      ],
    },
  ],
  planos: [
    {
      id: 501,
      tipo: "VIVIENDA OSADÍA",
      subtitle: "Casa de 1 Planta",
      sup: "113 m²",
      supLabel: "Construidos",
      img: OS4,
      typologyLogo: OSLogo,
      specsImages: [OS4],
      carouselImages: [OS5, OS6, OS2, OS8, OS9, OS10, OS11, OS12],
      axonometriaImages: [OS1],
      planoImages: [OS3],
      features: [
        { text: "Living comedor integrado", icon: "Sofa" },
        { text: "Cocina", icon: "Utensils" },
        { text: "2 Dormitorios (1 en suite)", icon: "BedDouble" },
        { text: "1 Baño completo", icon: "Bath" },
        { text: "Garage techado (1 auto)", icon: "Car" },
        { text: "Galería con asador", icon: "FlameKindling" },
      ],
    },
  ],
  mapData: {
    locationDesc:
      "A minutos de la ciudad, en el barrio Septiembre, San Lorenzo Chico, el verde sigue marcando el ritmo. Un entorno donde la naturaleza, la tranquilidad y la cercanía conviven en equilibrio, para quienes se animan a elegir una forma diferente de vivir.",
    mapImage: OS7,
    embedUrl: "https://maps.app.goo.gl/N5k736TaaNx5Vy9z6",
    linkUrl: "https://maps.app.goo.gl/qwTmWPkXQPAs57QK8",
    points: [
      { name: "Circunvalación Oeste", time: "2 min", icon: "Navigation" },
      { name: "Centro de Salta", time: "14 min", icon: "Factory" },
      { name: "Aeropuerto", time: "13 min", icon: "Factory" },
      { name: "YPF", time: "2 min", icon: "Navigation" },
    ],
  },
};
