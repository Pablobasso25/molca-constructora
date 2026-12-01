import { motion } from "framer-motion";

// --- Visor técnico: foto (card azul) + plano + axonometría ---
// y botonera de plantas para TIPOLOGÍA A
export const TechnicalViewer = ({ selected, imageIndex, setImageIndex, isMobile, onZoom }) => {
  return (
    <div className="technical-view-main">
      <div className="tech-viewport">
        {/* Capa superpuesta (Izquierda): Ahora es una Foto (Card Azul) */}
        <div className="tech-specs-wrapper">
          <div className="tech-specs-overlay">
            <img
              src={
                selected.specsImages && selected.specsImages[imageIndex]
                  ? selected.specsImages[imageIndex]
                  : selected.specsImage || selected.img
              }
              alt="Especificaciones Visuales"
              className="clickable-img"
              loading="eager"
              decoding="sync"
              onClick={() =>
                onZoom({
                  images: selected.specsImages || [
                    selected.specsImage || selected.img,
                  ],
                  index:
                    selected.specsImages &&
                    selected.specsImages[imageIndex]
                      ? imageIndex
                      : 0,
                })
              }
            />
          </div>
        </div>

        {/* Capa de fondo (Centro): Plano */}
        <div className="tech-plano-layer">
          <div className="tech-plano-container">
            <motion.img
              key={`plano-${selected.id}-${imageIndex}`}
              src={
                selected.planoImages
                  ? selected.planoImages[imageIndex]
                  : selected.img
              }
              className="tech-plano-img clickable-img"
              alt="Plano Técnico"
              onClick={() =>
                onZoom({
                  images: selected.planoImages || [selected.img],
                  index: imageIndex,
                })
              }
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              loading="eager"
              decoding="sync"
            />
          </div>
        </div>

        {/* Capa superpuesta (Arriba): Axonometría */}
        <div className="tech-axo-wrapper">
          <motion.div
            key={`axo-${selected.id}-${imageIndex}`}
            className="tech-axo-overlay"
            initial={{
              opacity: isMobile ? 1 : 0,
              x: isMobile ? 0 : 60,
            }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: isMobile ? 0 : 0.6,
              delay: isMobile ? 0 : 0.2,
            }}
          >
            <img
              src={
                selected.axonometriaImages
                  ? selected.axonometriaImages[imageIndex]
                  : selected.img
              }
              alt="Vista Axonométrica"
              className="clickable-img"
              loading="eager"
              decoding="sync"
              onClick={() =>
                onZoom({
                  images: selected.axonometriaImages || [selected.img],
                  index: imageIndex,
                })
              }
            />
          </motion.div>
        </div>
      </div>

      {/* Botonera de Plantas/Niveles para TIPOLOGÍA A (Debajo del visor) */}
      {selected.planoImages &&
        selected.planoImages.length > 1 &&
        selected.tipo === "TIPOLOGÍA A" && (
          <div className="tech-tabs-container">
            {selected.planoImages.map((_, idx) => {
              const label =
                selected.floorData &&
                selected.floorData[idx] &&
                selected.floorData[idx].tabLabel
                  ? selected.floorData[idx].tabLabel
                  : idx === 0
                    ? "Planta Baja"
                    : idx === 1
                      ? "Planta Alta"
                      : `Nivel ${idx + 1}`;
              return (
                <button
                  key={idx}
                  onClick={() => setImageIndex(idx)}
                  className={`tech-tab-button ${imageIndex === idx ? "active" : ""}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
    </div>
  );
};

export default TechnicalViewer;