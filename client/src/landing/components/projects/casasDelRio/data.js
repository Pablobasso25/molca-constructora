import { getImageUrl } from "../../../utils/cloudinary";

const CasasDelRioBrochure = "/pdf/MOLCA_CasasdelRio.pdf";

// --- LLAMADAS A CLOUDINARY (Casas del Río) ---
const CR1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012097/CR1_ezdogc.png",
);
const CR2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012119/CR6_gl4gfo.png",
);
const CR3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012110/CR5_a4pelg.png",
);
const CR4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012103/CR3_mzwfey.png",
);
const CR5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012106/CR4_xiwqge.png",
);
const CR6 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776011051/CR9_vtwjkz.png",
);
const CR7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012123/CR7_j1hrqh.png",
);
const CR8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012100/CR2_q4zwmq.png",
);
const CR9 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304669/casa_A_p_baja_wxe7xa.png",
);
const CR10 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776644855/Dise%C3%B1o_sin_t%C3%ADtulo_19_hhfgat.png",
);
const CR11 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304699/AXO_A_PB_qlmtsn.png",
);
const CR12 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304697/AXO_A_PA_f09uo9.png",
);
const CR13 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776976278/WhatsApp_Image_2026-04-23_at_5.30.42_PM_wwtwsi.jpg",
);
const CR15 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776483608/CR8_xflevr.webp",
);
const CR16 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304698/AXO_ByC_tfo1zt.png",
);
const CR17 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776643727/Dise%C3%B1o_sin_t%C3%ADtulo_17_bsha7k.png",
);
const CR18 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304671/casa_C_rytwuu.png",
);
const CR19 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776022075/DORM_1_a_wp1lsa.png",
);
const CR20 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777846589/Dise%C3%B1o_sin_t%C3%ADtulo_i0ksxh.png",
);
const CR21 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776721881/Dise%C3%B1o_sin_t%C3%ADtulo_20_dspgbs.png",
);

// --- LOGOS Y FOTOS DE TIPOLOGÍAS (Casas del Río) ---
export const CRLOGOa = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886718/2plantas_u5al8x.png",
); // <-- Reemplazar con el PNG de Cloudinary
const CRLOGOb = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886717/1planta_legf8i.png",
);
const FotoCardAzulA = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776970745/DORM1_edit_hyighi.jpg",
); // <-- Reemplazar con la foto de Cloudinary
const FotoCardAzulB = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776971562/INT_0009_gcljdq.png",
);
const FotoCardAzulb = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776022075/DORM_1_a_wp1lsa.png",
);
const FotoCardAzulc = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776972026/INT_0008_oqvg1p.png",
);
const LogoCR = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776012162/LOGO1_bukdkc.png",
);

export const casasDelRioProject = {
  id: 1,
  slug: "casas-del-rio",
  // Datos de la tarjeta en /desarrollos (grilla de obras).
  card: {
    tipo: "Residencial",
    unidades: "3 casas",
    superficie: "126 a 150,8 m²",
  },
  name: "Casas del Río",
  location: "San Lorenzo | Salta",
  status: "EN OBRA",
  category: "Casas del Río",
  image: CR1,
  logo: LogoCR,
  headerImage: CR7,
  description:
    "Ubicado en una de las zonas más tranquilas de San Lorenzo. Un desarrollo residencial pensado para quienes buscan vivir mejor, en equilibrio con la naturaleza, sin resignar confort ni ubicación. Cada metro cuadrado está diseñado para aprovechar la luz natural y potenciar la conexión armónica con el exterior.",
  brochureUrl: CasasDelRioBrochure,
  viewBrochureOnline: true,
  themeClass: "theme-casadelrio",
  useDropdownTabs: "bottom-mobile", // Dropdown de tipologías solo en la botonera inferior (celulares)
  heroStats: [
    { icon: "Home", end: 3, suffix: " unidades", label: "Viviendas" },
    {
      icon: "Maximize",
      value: "Entre 126/142 m²",
      suffix: " m²",
      label: "Superficie",
    },
    { icon: "Layers", value: "1 y 2 plantas", label: "Tipología" },
    { icon: "MapPin", value: "San Lorenzo", label: "Ubicación" },
  ],
  carouselImages: [CR2, CR3, CR4, CR5, CR6],
  servicios: ["Electricidad", "Agua", "Gas"],
  technicalSpecs: [
    {
      icon: "Award",
      title: "Calidad y Servicios",
      features: [
        "Servicios y Terminaciones",
        "Carpintería de aluminio con DVH",
        "Pisos de porcelanato",
        "Artefactos y grifería de primera calidad",
        "Mesadas de granito",
        "Muebles bajo mesada en MDF",
        "Preinstalación para aire acondicionado y calefacción",
      ],
    },
  ],
  planos: [
    {
      id: 101,
      tipo: "TIPOLOGÍA A",
      vendida: true,
      subtitle: "Casa de 2 Plantas",
      sup: "126 m²",

      img: CR2,
      typologyLogo: CRLOGOa, // <-- Asignamos el logo
      specsImages: [FotoCardAzulB, FotoCardAzulA], // <-- Array de imágenes (una para PB y otra para PA)
      carouselImages: [CR4, CR8, CR21, CR5], // <-- AQUÍ PUEDES AGREGAR/QUITAR IMÁGENES PARA LA TIPOLOGÍA A
      axonometriaImages: [CR11, CR12], // <-- IMÁGENES AXONOMETRÍA TIPOLOGÍA A
      planoImages: [CR9, CR10], // <-- IMÁGENES PLANO TIPOLOGÍA A
      technicalSpecs: [
        // <-- AQUÍ DEFINES LAS ESPECIFICACIONES SOLO PARA ESTA TIPOLOGÍA
        {
          icon: "Award",
          title: "Terminaciones Tipología a",
          features: [
            "Carpintería de aluminio con DVH",
            "Pisos de porcelanato",
            "Artefactos y grifería de primera calidad",
            "Mesadas de granito",
            "Muebles bajo mesada en MDF",
            "Preinstalación para aire acondicionado y calefacción",
          ],
        },
      ],
      features: [
        { text: "Living-Comedor", icon: "Sofa" },
        { text: "Cocina", icon: "Utensils" },
        { text: "2 Dormitorios", icon: "BedDouble" },
        { text: "2 Baños", icon: "Bath" },
        { text: "Galería con asador", icon: "FlameKindling" },
        { text: "Lavadero", icon: "WashingMachine" },
        { text: "Terraza", icon: "Sun" },
      ],
    },
    {
      id: 102,
      tipo: "TIPOLOGÍA B",
      vendida: true,
      subtitle: "Casa de 1 Planta",
      sup: "141,78 m²",
      dormitorios: "2",
      baños: "2",
      img: CR2,
      typologyLogo: CRLOGOb, // <-- Asignamos el logo
      specsImages: [FotoCardAzulb], // <-- NUEVO: Imagen específica para la Tipología B
      carouselImages: [CR15, CR6, CR3, CR13], // <-- IMÁGENES DIFERENTES PARA LA TIPOLOGÍA B
      axonometriaImages: [CR16],
      planoImages: [CR17],
      technicalSpecs: [
        // <-- ESPECIFICACIONES DIFERENTES PARA ESTA TIPOLOGÍA
        {
          icon: "Settings",
          title: "Especificaciones Tipología B",
          features: [
            "Servicios y Terminaciones",
            "Carpintería de aluminio con DVH",
            "Pisos de porcelanato",
            "Artefactos y grifería de primera calidad",
            "Mesadas de granito",
            "Muebles bajo mesada en MDF",
            "Preinstalación para aire acondicionado y calefacción",
          ],
        },
      ],
      features: [
        { text: "Living-Comedor", icon: "Sofa" },
        { text: "Cocina", icon: "Utensils" },
        { text: "2 Dormitorios", icon: "BedDouble" },
        { text: "2 Baños", icon: "Bath" },
        { text: "Galería con asador", icon: "FlameKindling" },
        { text: "Lavadero", icon: "WashingMachine" },
        { text: "Garage (2 autos)", icon: "Car" },
      ],
    },
    {
      id: 103,
      tipo: "TIPOLOGÍA C",
      vendida: true,
      subtitle: "Casa de 1 Planta",
      sup: "141,84 m²",
      dormitorios: "2",
      baños: "2",
      img: CR4,
      typologyLogo: CRLOGOb, // <-- Asignamos el logo
      specsImages: [FotoCardAzulc], // <-- Convertido a Array también
      carouselImages: [CR2, CR5, CR19, CR13],
      axonometriaImages: [CR16],
      planoImages: [CR18],
      features: [
        { text: "Living-Comedor", icon: "Sofa" },
        { text: "Cocina", icon: "Utensils" },
        { text: "2 Dormitorios", icon: "BedDouble" },
        { text: "2 Baños", icon: "Bath" },
        { text: "Galería con asador", icon: "FlameKindling" },
        { text: "Lavadero", icon: "WashingMachine" },
        { text: "Garage (2 autos)", icon: "Car" },
      ],
    },
  ],
  mapData: {
    locationDesc:
      "Casas del Río se encuentra en una zona estratégica, rodeada de naturaleza, con excelente conectividad y cercanía a los principales accesos, servicios y áreas comerciales de San Lorenzo.",
    mapImage: CR20, // <--- IMAGEN DEL MAPA CASAS DEL RÍO
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28990.58941913101!2d-65.4851!3d-24.7335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc4a6007e5e01%3A0x6a2333b28f8042eb!2sVilla%20San%20Lorenzo%2C%20Salta!5e0!3m2!1ses!2sar!4v1710000000000",
    linkUrl:
      "google.com/maps/place/Colombia+286,+A4401+Villa+San+Lorenzo,+Salta/@-24.7401337,-65.4914521,16z/data=!4m5!3m4!1s0x941bea7e816fd7e5:0x40a8ef35af67e059!8m2!3d-24.7273245!4d-65.4815387?entry=tts&g_ep=EgoyMDI2MDExMy4wIPu8ASoASAFQAw%3D%3D&skid=a5145cc5-47bf-42de-a957-3d6eee93f55f",
    points: [
      { name: "Río San Lorenzo", time: "2 min", icon: "Waves" },
      { name: "Quebrada de San Lorenzo", time: "5 min", icon: "Trees" },
      { name: "Paseo San Lorenzo", time: "3 min", icon: "ShoppingBag" },
      { name: "Centro Salta", time: "15 min", icon: "Clock" },
    ],
  },
};