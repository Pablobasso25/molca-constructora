// Aquí debes pegar tu Cloud Name que copiaste del Dashboard
const CLOUD_NAME = "da1hje3a1";

/**
 * Función para obtener la URL optimizada de Cloudinary
 * @param {string} publicId - La ruta de la imagen en Cloudinary (Ej: "molca/CasasDelRio/CR1.jpg")
 * @returns {string} URL completa con transformaciones automáticas
 */
export const getImageUrl = (path) => {
  if (!path) return "";

  // ¡NUEVO!: Si pegas el link completo que te da Cloudinary, lo usamos directamente
  if (path.startsWith("http")) {
    // Le inyectamos la optimización de velocidad automáticamente si no la tiene
    if (path.includes("/upload/") && !path.includes("f_auto")) {
      return path.replace("/upload/", "/upload/f_auto,q_auto/");
    }
    return path;
  }

  // f_auto: Convierte a WebP o AVIF automáticamente según el navegador
  // q_auto: Ajusta la calidad visualmente perfecta pero con el menor peso posible
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto/${path}`;
};
export const getResizedImageUrl = (url, width) => {
  if (!url || !url.includes("/upload/")) return url;
  const urlWithoutScale = url.replace(/c_scale,w_\d+\//, "");
  return urlWithoutScale.replace("/upload/", `/upload/c_scale,w_${width}/`);
};

export default getImageUrl;
