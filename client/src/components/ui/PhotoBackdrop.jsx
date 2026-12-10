// Fondo de las páginas oscuras (Contacto, Trabajá con nosotros): foto apagada en blanco y negro
// con velo oscuro, igual que el encabezado de Constructora y Desarrollos.
export const PhotoBackdrop = ({ src }) => (
  <>
    <img
      src={src}
      alt=""
      decoding="async"
      fetchPriority="high"
      className="absolute inset-0 -z-20 h-full w-full object-cover grayscale brightness-90"
    />
    <div
      aria-hidden
      className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/80 to-black/80"
    />
  </>
);

export default PhotoBackdrop;
