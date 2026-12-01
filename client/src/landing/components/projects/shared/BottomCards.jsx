import { motion } from "motion/react";

// Cards inferiores con efecto flip 3D (frente con foto y título, dorso con descripción).
// El prefijo define las clases y `getIcon` resuelve el icono del título.
export const BottomCards = ({ cards, prefix, getIcon }) => {
  if (!cards || cards.length === 0) return null;

  return (
    <section className={`${prefix}-bottom-cards-section`}>
      <div className={`${prefix}-bottom-cards-grid`}>
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            className={`${prefix}-bottom-card`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              delay: idx * 0.2,
              duration: 0.6,
              ease: "easeOut",
            }}
          >
            <div className={`${prefix}-bottom-card-inner`}>
              {/* CARA FRONTAL */}
              <div className={`${prefix}-bottom-card-front`}>
                <img src={card.image} alt={card.title} loading="lazy" />
                <div className={`${prefix}-bottom-card-overlay`}>
                  <h3 className={`${prefix}-bottom-card-title`}>
                    {card.icon && (
                      <span className={`${prefix}-bottom-card-icon`}>
                        {getIcon(card.icon)}
                      </span>
                    )}
                    {card.title}
                  </h3>
                </div>
              </div>
              {/* CARA TRASERA (DORSO) */}
              <div className={`${prefix}-bottom-card-back`}>
                <img
                  src={card.image}
                  alt={`${card.title} fondo`}
                  loading="lazy"
                />
                <p>{card.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BottomCards;