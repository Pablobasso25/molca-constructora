import { motion } from "motion/react";

// Galería de características (bento grid) de las vistas custom.
// El prefijo define las clases: "gps" -> gps-features-section, "gs01" -> gs01-features-section.
export const FeaturesGallery = ({ items, prefix }) => {
  if (!items || items.length === 0) return null;

  return (
    <section className={`${prefix}-features-section`}>
      <motion.div
        className={`${prefix}-features-grid`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {items.map((item, idx) => (
          <div key={idx} className={`${prefix}-feature-card`}>
            <div className={`${prefix}-feature-image`}>
              <img
                src={item.image}
                alt={item.text || `Feature ${idx + 1}`}
                loading="lazy"
              />
            </div>
            <div className={`${prefix}-feature-text`}>
              <h4>{item.text}</h4>
              {item.desc && <p>{item.desc}</p>}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default FeaturesGallery;