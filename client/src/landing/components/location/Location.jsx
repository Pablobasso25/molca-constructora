import { motion } from "framer-motion";
import { MapPin, Car, Clock } from "lucide-react";
import { getPointIcon } from "../../utils/icons";
import "./Location.css";

export const Location = ({ customData, isProjectView = false }) => {
  const defaultPoints = [
    { name: "Parque Avellaneda", time: "2 min", icon: <MapPin size={18} /> },
    { name: "Shopping del Jardín", time: "5 min", icon: <Car size={18} /> },
    { name: "Microcentro", time: "10 min", icon: <Clock size={18} /> },
  ];

  const points = customData ? customData.points : defaultPoints;
  const defaultLink =
    "https://www.google.com/maps/place/San+Miguel+de+Tucum%C3%A1n";
  const mapLink = customData?.linkUrl || defaultLink;
  const mapImage =
    customData?.mapImage ||
    "https://res.cloudinary.com/da1hje3a1/image/upload/v1776304674/plano_gral_predio_h567q1.png";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
    },
  };

  return (
    <section
      id="ubicacion"
      className={`location-section ${isProjectView ? "project-mode" : ""}`}
    >
      <div className="location-container">
        <motion.div
          className="location-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.span variants={itemVariants} className="location-tag">
            Conectividad
          </motion.span>
          <motion.h2 variants={itemVariants} className="location-title">
            Ubicación{" "}
            <span>{isProjectView ? "del Proyecto" : "Privilegiada"}</span>
          </motion.h2>

          {customData?.locationDesc && (
            <motion.p variants={itemVariants} className="location-description">
              {customData.locationDesc}
            </motion.p>
          )}

          <motion.div variants={itemVariants} className="points-grid">
            {points.map((item, index) => (
              <motion.div
                key={index}
                className="point-card"
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <div className="point-icon">
                  {typeof item.icon === "string"
                    ? getPointIcon(item.icon)
                    : item.icon}
                </div>
                <div className="point-text">
                  <h4>{item.name}</h4>
                  <span>{item.time} de distancia</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.a
            variants={itemVariants}
            href={mapLink}
            target="_blank"
            className="btn-google-maps"
          >
            Ver en Google Maps
          </motion.a>
        </motion.div>

        <motion.div
          className="map-container"
          initial={{ opacity: 0, scale: 0.95, x: 30 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="map-frame">
            <img
              src={mapImage}
              alt="Mapa de Ubicación"
              className="static-map-image"
            />
          </div>
          {/* --- PIN PERSONALIZADO --- */}
          <div className="custom-map-pin">
            <div className="pin-dot"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Location;
