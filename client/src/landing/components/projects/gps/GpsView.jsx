import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import { motion } from "framer-motion";
import Location from "../../location/Location";
import { getBottomCardIcon } from "../../../utils/icons";
import ProjectHeroBanner from "../shared/ProjectHeroBanner";
import FeaturesGallery from "../shared/FeaturesGallery";
import BottomCards from "../shared/BottomCards";
import "./GpsView.css";

// --- VISTA EXCLUSIVA PARA GPS (Diseño Industrial Brutalista) ---
export const GpsView = ({ project, onBack }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [iframeContainer, setIframeContainer] = useState(null);
  const [showPlanoModal, setShowPlanoModal] = useState(false);
  const [showBgModal, setShowBgModal] = useState(false);

  useEffect(() => {
    // Buscamos el contenedor del mapa estático para inyectarle el iframe interactivo
    const timer = setTimeout(() => {
      const container = document.querySelector(
        ".gps-master-container .map-frame",
      );
      if (container) setIframeContainer(container);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Igual que utils/icons getBottomCardIcon, pero con zoom extra
  // en el logo de Locales Comerciales (compensa el margen blanco de la foto)
  const getGpsBottomCardIcon = (iconName) => {
    const isLocales =
      typeof iconName === "string" && iconName.includes("Logogps1");
    if (isLocales) {
      return (
        <img
          src={iconName}
          alt="icono"
          style={{
            width: "40px",
            height: "40px",
            objectFit: "contain",
            transform: "scale(1.4)",
          }}
        />
      );
    }
    return getBottomCardIcon(iconName);
  };

  const nextSlide = () => {
    if (!project.carouselImages) return;
    setCurrentSlide((prev) =>
      prev === project.carouselImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    if (!project.carouselImages) return;
    setCurrentSlide((prev) =>
      prev === 0 ? project.carouselImages.length - 1 : prev - 1,
    );
  };

  return (
    <div className={`gps-master-container ${project.themeClass}`}>
      {/* Hero Section */}
      <ProjectHeroBanner project={project} onBack={onBack} />

      {/* Galería (Reemplaza Características) */}
      {project.carouselImages && project.carouselImages.length > 0 && (
        <div className="project-detail-carousel">
          <button className="pd-nav-btn prev" onClick={prevSlide}>
            <ChevronLeft size={24} />
          </button>
          <div className="pd-carousel-track">
            {project.carouselImages.map((img, index) => {
              let positionClass = "";
              const total = project.carouselImages.length;
              if (index === currentSlide) positionClass = "active";
              else if (
                index === (currentSlide === 0 ? total - 1 : currentSlide - 1)
              )
                positionClass = "prev";
              else if (
                index === (currentSlide === total - 1 ? 0 : currentSlide + 1)
              )
                positionClass = "next";

              return (
                <div
                  key={index}
                  className={`pd-slide ${positionClass}`}
                  onClick={() =>
                    positionClass !== "active" && setCurrentSlide(index)
                  }
                >
                  <img
                    src={img}
                    alt={`Galería ${project.name} ${index + 1}`}
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
          <button className="pd-nav-btn next" onClick={nextSlide}>
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      <div
        className="gps-etapas-row"
        style={{
          backgroundImage: project.etapasBg
            ? `url(${project.etapasBg})`
            : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="gps-etapas-overlay"></div>
        <div className="gps-etapas-left">
          <div
            className="gps-header-num"
            style={{
              padding: 0,
              marginBottom: "30px",
              borderBottomColor: "rgba(255, 255, 255, 0.31)",
            }}
          >
            <span
              style={{
                color: "var(--gps-red)",
                borderRight: "3px solid rgba(255,255,255,0.2)",
                paddingRight: "20px",
              }}
            >
              <img
                src={project.logo}
                alt="Logo GPS"
                style={{
                  height: "60px",
                  objectFit: "contain",
                  filter: "brightness(0) invert(1)",
                }}
              />
            </span>
            <h2 style={{ color: "#fff" }}>Etapas</h2>
          </div>
          {project.etapasDesc && (
            <motion.div
              className="gps-etapas-footer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <p>{project.etapasDesc}</p>
              {project.planoModalImg && (
                <button
                  className="gps-etapas-btn"
                  onClick={() => setShowPlanoModal(true)}
                >
                  <Maximize size={18} /> Ver Detalle de Planta
                </button>
              )}
              {project.etapasBg && (
                <button
                  className="gps-etapas-btn mobile-only-bg-btn"
                  onClick={() => setShowBgModal(true)}
                >
                  <Maximize size={18} /> Ver plano etapas
                </button>
              )}
            </motion.div>
          )}
        </div>
        <div className="gps-etapas-right">
          <ul className="gps-etapas-list">
            {project.etapas?.map((e, index) => (
              <motion.li
                key={e.num}
                className="gps-etapa-item right-aligned"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              >
                <div className="gps-etapa-label-group">
                  <div
                    className="gps-etapa-num"
                    style={{ backgroundColor: e.color }}
                  >
                    {e.num}
                  </div>
                  <span>{e.label}</span>
                </div>
                {e.icon && (
                  <img
                    src={e.icon}
                    alt="Icono Etapa"
                    className="gps-etapa-icon"
                  />
                )}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Nueva Galería de Características */}
      <FeaturesGallery items={project.featuresGallery} prefix="gps" />

      {/* Nuevas 3 Cards Inferiores */}
      <BottomCards
        cards={project.bottomCards}
        prefix="gps"
        getIcon={getGpsBottomCardIcon}
      />

      {/* Mapa Location */}
      {project.mapData && (
        <div className="gps-location-wrapper-standard">
          <Location customData={project.mapData} isProjectView={true} />
          {iframeContainer &&
            createPortal(
              <iframe
                src={project.mapData.embedUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  position: "absolute",
                  top: 0,
                  left: 0,
                  zIndex: 10,
                }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>,
              iframeContainer,
            )}
        </div>
      )}

      {/* Modal para visualizar el Plano GPS en pantalla completa */}
      {showPlanoModal &&
        createPortal(
          <div
            className="lightbox-overlay"
            onClick={() => setShowPlanoModal(false)}
          >
            <button
              className="lightbox-close"
              onClick={() => setShowPlanoModal(false)}
            >
              ×
            </button>
            <img
              src={project.planoModalImg}
              alt="Detalle de Planta GPS"
              className="lightbox-image"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body,
        )}

      {/* Modal para visualizar el Fondo Industrial en celulares */}
      {showBgModal &&
        createPortal(
          <div
            className="lightbox-overlay"
            onClick={() => setShowBgModal(false)}
          >
            <button
              className="lightbox-close"
              onClick={() => setShowBgModal(false)}
            >
              ×
            </button>
            <img
              src={project.etapasBg}
              alt="Fondo Industrial"
              className="lightbox-image"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body,
        )}
    </div>
  );
};

export default GpsView;