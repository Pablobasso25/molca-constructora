// Obras ejecutadas, traídas de la landing de MOLCA.
import { getImageUrl } from '../landing/utils/cloudinary'

export const obrasEjecutadas = [
  {
    id: 1,
    titulo: "Jumbo",
    ciudad: "Salta - San Lorenzo",
    category: "Supermercados",
    info: "Obra Nueva",
    area: "2.200 m²",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1776716571/IMG_4855_copia_1_kopdt6.jpg",
    ),
  },
  {
    id: 2,
    titulo: "Aeropuerto Internacional",
    ciudad: "Aeropuertos Argentina 2000, Salta",
    category: "Aeropuerto",
    info: "Remodelación",
    area: "10.300 m²",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1784745123/aerop_fasvd5.png",
    ),
  },
  {
    id: 3,
    titulo: "Banco Macro",
    ciudad: "Salta - Suc. Batalla de Salta",
    category: "Banco",
    info: "Obra Nueva",
    area: "1.200 m²",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994474/MACRO_rtpozs.png",
    ),
  },
  {
    id: 4,
    titulo: "UCASAL",
    ciudad: "Salta",
    info: "Obra nueva Auditorio y Esc. de Música",
    category: "Universidad",
    area: "3.112 m²",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994474/UCASAL_qswigs.png",
    ),
  },
  {
    id: 5,
    titulo: "YPF",
    ciudad: "Las Lajitas, Salta",
    category: "Estación de Servicio",
    info: "Remodelación Total - Obra Nueva",
    area: "8.000 m²",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994475/ypf_nsj1if.png",
    ),
  },
  {
    id: 6,
    titulo: "LMA Ganfeng Lithium",
    ciudad: "Salta - Salar del Lullaillaco",
    category: "",
    info: "Edificio de Seguridad, Oficina de Topografía, Oficina de RRHH, Edificio de Camiones y Oficinas modulares.",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994473/LMA_Ganfeng_Lithium_dpycgx.png",
    ),
  },
  {
    id: 7,
    titulo: "VEA",
    ciudad: "Salta - Ciudad Judicial",
    category: "Supermercado",
    info: "Obra Nueva",
    area: "6.500 m²",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994474/vea_rqwbc0.png",
    ),
  },
  {
    id: 8,
    titulo: "Banco ICBC",
    ciudad: "Salta - Suc. Centro",
    category: "Banco",
    info: "Remodelacion Total",
    area: "1.000 m²",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994473/ICBC_babwky.png",
    ),
  },
  {
    id: 9,
    titulo: "Petroandina Minería",
    ciudad: "Salta - San Antonio de los Cobres",
    category: "Social",
    info: "Red Contra Incendio (RCI)",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1777994473/petroandiina_owekrz.png",
    ),
  },
  {
    id: 10,
    titulo: "Casa en Altos de San Lorenzo",
    ciudad: "Villa San Lorenzo - Salta",
    category: "",
    info: "",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1780518953/Casa_Gerala.jpg_ktx07v.jpg",
    ),
  },
  {
    id: 11,
    titulo: "Casa en Cafayate",
    ciudad: "",
    category: "",
    info: "",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/v1790104785/Casa_en_Cafayate.jpg_1_vamzp2.jpg",
    ),
  },
  {
    id: 12,
    titulo: "Consultorios Zeman-Bardeci",
    ciudad: "",
    category: "",
    info: "",
    imagen: getImageUrl(
      "https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_1200/v1780518995/consultorios_Zeman-Bardeci__ywguas.png",
    ),
  },
];
