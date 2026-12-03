import { getImageUrl } from "../../../utils/cloudinary";
const GpsBrochure = "/pdf/MOLCA_GPS.pdf";

// --- IMÁGENES GPS (GREEN PARK STORAGE) ---
const GPS1 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-9-_1_t53dv4.jpg",
); // Portada Principal
const GPS2 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/GPS-10-_1_vmf9mt.jpg",
); // Masterplan
const GPS3 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/GPS-6-_1_w4v4bi.jpg",
); // Galpón / Interior
const GPS4 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-3-_1_om3hbh.jpg",
); // Detalle / Servicio
const GPS5 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-9-_1_t53dv4.jpg",
); // Logo de GPS
const GPS6 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-1-_1_pho5rt.jpg",
); // Mapa de GPS
const GPS7 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-2-_1_yadssx.jpg",
); // Mapa de GPS
const GPS8 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1777491986/Recurso_3_2x_oxhvov.png",
); // Mapa de GPS
const GPS9 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886609/Recurso_7_fuf7kn.png",
);
const GPS10 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/Recurso_6_wcelka.png",
);
const GPS11 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/Recurso_4_vmzvcd.png",
);
const GPS12 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/Recurso_5_c70l0j.png",
);
const GPS_ICON_PNG = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886609/Recurso_39_2x_ovcgn4.png",
); // Loguito PNG temporal
const GPS_ubicacion = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/Recurso_3_vugzys.png",
);
const GPS13 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886608/GPS-7-_1_driehd.jpg",
);
const GPS14 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886609/Recurso_8_vpiage.png",
);
const GPS15 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1776886607/GPS-1-_1_pho5rt.jpg",
);
const GPS16 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1778122577/eliminar_cartel_2K_202605041304_f4ncly.jpg",
);
const GPS17 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1778122703/04-cargo.jpg_xkua13.jpg",
);
const GPS18 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1778122800/surveillance-camera-on-corner-of-industrial-buildi-2026-03-25-01-34-55-utc.jpg_h3negi.jpg",
);
const GPS19 = getImageUrl(
  "https://res.cloudinary.com/da1hje3a1/image/upload/v1778123179/Recurso_ylayrb.png",
);
const GPS20 = getImageUrl("");

export const gpsProject = {
  id: 4,
  slug: "gps",
  // Datos de la tarjeta en /desarrollos (grilla de obras).
  card: {
    tipo: "Comercial y logístico",
    unidades: "16 locales y 28 depósitos",
    superficie: "Desde 109 m²",
  },
  viewBrochureOnline: true,
  name: "GPS - Green Park Storage",
  location: "Salta Capital",
  status: "LANZAMIENTO 2026",
  category: "Logística e Industria",
  themeClass: "theme-gps",
  image: GPS1,
  logo: GPS_ICON_PNG /* <--- ACÁ SE COLOCA EL LOGO PARA LA TARJETA DEL HOME */,
  headerImage: GPS2,
  carouselImages: [GPS3, GPS4, GPS5, GPS6, GPS7, GPS13, GPS14, GPS15],
  description:
    "Nace como una infraestructura pensada para las empresas que buscan progreso y organizar su logística. Un complejo donde depósitos, locales y servicios se integran para convertirse en la base operativa de negocios que buscan expandirse",
  brochureUrl: GpsBrochure,

  // ESTADÍSTICAS INDEPENDIENTES PARA EL HERO DEL PROYECTO
  heroStats: [
    { icon: "Store", value: "109-223 m²", label: " 16 Locales" },
    { icon: "Warehouse", value: "128-416 m²", label: " 28 Depósitos " },
    { icon: "Layers", end: 1301, suffix: " m²", label: "Planta libre" },
    { icon: "Car", end: 70, prefix: "+", label: "Estacionamientos" },
  ],

  // SECCIÓN 02: Características
  caracteristicas: [
    {
      id: "01",
      titulo: "Ecosistema Corporativo Integral",
      desc: "Fusionamos locales comerciales de primer nivel con depósitos estratégicos.",
      img: GPS17,
    },
    {
      id: "02",
      titulo: "Paseo Comercial y Polo Gastronómico",
      desc: "Un espacio vibrante diseñado para convertirse en el nuevo punto de encuentro.",
      img: GPS16,
    },
    {
      id: "03",
      titulo: "Seguridad y gestión profesional",
      desc: "Complejo privado con seguridad 24 hs, control de accesos y monitoreo.",
    },
    {
      id: "04",
      titulo: "Funcionalidad logística",
      desc: "Circulación fluida para transporte pesado y zonas de carga optimizadas.",
      img: GPS6,
    },
  ],

  // NUEVA GALERÍA DE FOTOS HORIZONTAL
  featuresGallery: [
    {
      image: GPS17,
      text: "Ecosistema Corporativo Integral",
      desc: "Fusionamos locales comerciales de primer nivel con depósitos estratégicos, creando el entorno ideal para empresas que buscan optimizar su funcionamiento diario y proyectar una expansión sólida y eficiente.",
    },
    {
      image: GPS16,
      text: "Paseo Comercial y Polo Gastronómico",
      desc: "Un espacio vibrante diseñado para convertirse en el nuevo punto de encuentro de la zona. Un entorno dinámico que combina arquitectura de vanguardia con una experiencia urbana única.",
    },
    {
      image: GPS18,
      text: "Seguridad y gestión profesional",
      desc: "Complejo privado con seguridad 24 hs, control de accesos, monitoreo y administración.",
    },
    {
      image: GPS11,
      text: "Funcionalidad logística",
      desc: "Circulación fluida para transporte pesado, amplios estacionamientos y zonas de carga optimizadas. Un entorno diseñado para potenciar la operatividad y el rendimiento de las empresas.",
    },
  ],

  // NUEVAS 3 CARDS INFERIORES
  bottomCards: [
    {
      title: "Locales Comerciales",
      image: GPS4,
      icon: "/img/Logogps1.jpeg",
      desc: "Más que un local, un ecosistema donde la actividad comercial y el movimiento del complejo se retroalimentan, potenciando la atención al cliente y la relevancia de su negocio en la zona.",
    },
    {
      title: "Depósitos",
      image: GPS5,
      icon: "/img/LogoGps2.jpeg",
      desc: "Ofrecemos espacios versátiles que facilitan la organización interna y aseguran la fluidez operativa, convirtiéndose en el aliado estratégico para la expansión de su empresa.",
    },
    {
      title: "Planta Libre",
      image: GPS15,
      icon: "/img/LogoGps3.jpeg",
      desc: "Un punto clave dentro del complejo diseñado para desplegar proyectos comerciales o de servicios de manera flexible, permitiendo una configuración a medida según los objetivos de expansión de cada empresa.",
    },
  ],

  // SECCIÓN NUEVA: Resumen / Stats

  resumenCards: [
    {
      icon: GPS_ICON_PNG,
      title: "16",
      subtitle: "Locales Comerciales",
      specs: [
        { label: "DESDE", value: "109.1", unit: "m²" },
        { label: "HASTA", value: "223.10", unit: "m²" },
      ],
    },
    {
      icon: GPS_ICON_PNG,
      title: "28",
      subtitle: "Depósitos",
      specs: [
        { label: "DESDE", value: "128.53", unit: "m²" },
        { label: "HASTA", value: "435.94", unit: "m²" },
      ],
    },
    {
      icon: GPS_ICON_PNG,
      title: "Planta Libre",
      subtitle: "1.301,9 m²",
    },
    {
      icon: GPS_ICON_PNG,
      title: "+ 70",
      subtitle: "estacionamientos",
    },
  ],

  // SECCIÓN 04: Etapas
  etapasDesc:
    "Comenzamos con la edificación de la Etapa 1, dando paso al desarrollo subsiguiente de cada fase hasta completar este ecosistema integral.",
  etapasBg: GPS19,
  etapas: [
    {
      num: 1,
      label: "Locales Comerciales",
      color: "#cb3f4d",
      icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E1_sfecb8.png",
    },
    {
      num: 2,
      label: "Depósitos Triángulo Central",
      color: "#715f5f",
      icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E2_khhwrl.png",
    },
    {
      num: 3,
      label: "Depósitos Ala Sur",
      color: "#E67E22",
      icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E3_pttdvx.png",
    },
    {
      num: 4,
      label: "Depósitos Ala Norte",
      color: "#F1C40F",
      icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E4_gb319p.png",
    },
    {
      num: 5,
      label: "Planta Libre",
      color: "#62746a",
      icon: "https://res.cloudinary.com/da1hje3a1/image/upload/v1777660662/E5_qd3ff4.png",
    },
  ],

  planos: [
    {
      id: "locales",
      tipo: "LOCALES COMERCIALES",
      letra: "G",
      subtitle: "Generador de Sinergia",
      img: GPS1,
      desc: "Más que un local, un ecosistema donde la actividad comercial y el movimiento del complejo se retroalimentan.",
      unidades: [
        { id: "01", sup: "109.1 m²" },
        { id: "02", sup: "212.6 m²" },
        { id: "03", sup: "137.7 m²" },
        { id: "04", sup: "205.4 m²" },
      ],
    },
    {
      id: "depositos",
      tipo: "DEPÓSITOS",
      letra: "P",
      subtitle: "Proyección",
      img: GPS1,
      desc: "Ofrecemos espacios versátiles que facilitan la organización interna y aseguran la fluidez operativa.",
      unidades: [
        { id: "01", sup: "392 m²" },
        { id: "02", sup: "231.3 m²" },
        { id: "03", sup: "231.3 m²" },
      ],
    },
    {
      id: "servicios",
      tipo: "SERVICIOS CORPORATIVOS",
      letra: "S",
      subtitle: "Sinergia",
      img: GPS1,
      desc: "Espacios y amenidades pensados para brindar soporte integral, potenciando el confort y la eficiencia de tu equipo y clientes.",
      unidades: [{ id: "01", sup: "Consultar" }],
    },
  ],
  mapData: {
    locationDesc:
      "Se alza sobre la colectora de la Circunvalación Oeste, en el corredor productivo que conecta a la ciudad con las principales rutas y zonas industriales.",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3248.743873743724!2d-65.492722!3d-24.821418400000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941be9ae5beb24c9%3A0xdba08d296affc9fe!2sGPS!5e1!3m2!1ses-419!2sar!4v1778097035310!5m2!1ses-419!2sar",
    linkUrl:
      "https://www.google.com/maps/place/GPS/@-24.8214184,-65.492722,753m/data=!3m2!1e3!4b1!4m6!3m5!1s0x941be9ae5beb24c9:0xdba08d296affc9fe!8m2!3d-24.8214184!4d-65.492722!16s%2Fg%2F11m6r0f459?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D",
    points: [
      { name: "Aeropuerto", time: "10 min", icon: "Navigation" },
      { name: "Centro de Salta", time: "20 min", icon: "Factory" },
      { name: "San Lorenzo Chico", time: "5 min", icon: "Navigation" },
      { name: "San Luis", time: "5 min", icon: "Factory" },
    ],
  },
};
