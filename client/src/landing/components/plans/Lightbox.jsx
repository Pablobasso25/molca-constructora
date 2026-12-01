import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

// --- Lightbox / Modal para ampliar imágenes del detalle ---
export const Lightbox = ({ zoomedData, setZoomedData }) => {
  const close = () => setZoomedData(null);

  const nav = (dir) =>
    setZoomedData({
      ...zoomedData,
      index: (zoomedData.index + dir + zoomedData.images.length) % zoomedData.images.length,
    });

  return (
    <AnimatePresence>
      {zoomedData && (
        <motion.div
          className="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <button className="lightbox-close" onClick={close}>
            ✕
          </button>

          {zoomedData.images.length > 1 && (
            <button
              className="lightbox-nav prev"
              onClick={(e) => {
                e.stopPropagation();
                nav(-1);
              }}
            >
              <ChevronLeft size={40} />
            </button>
          )}

          <motion.img
            src={zoomedData.images[zoomedData.index]}
            alt="Ampliación"
            className="lightbox-image"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            onClick={(e) => e.stopPropagation()} // Evita que se cierre al hacer clic en la foto
          />

          {zoomedData.images.length > 1 && (
            <button
              className="lightbox-nav next"
              onClick={(e) => {
                e.stopPropagation();
                nav(1);
              }}
            >
              <ChevronRight size={40} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;