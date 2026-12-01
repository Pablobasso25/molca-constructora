import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, ChevronDown } from "lucide-react";
import { scrollTo } from "../../utils/scroll";
import "./Plans.css";
import ProjectCarousel from "./ProjectCarousel";
import TypologySpecs from "./TypologySpecs";
import TechnicalViewer from "./TechnicalViewer";
import Lightbox from "./Lightbox";

const heroContentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
  },
};

export const Plans = ({
  data,
  projectName,
  brochureUrl,
  viewBrochureOnline,
  carouselImages,
  technicalSpecs,
  servicios,
  description,
  onBack,
  headerImage,
  hideHeroTabs,
  useDropdownTabs,
}) => {
  const [selected, setSelected] = useState(
    data && data.length > 0 ? data[0] : null,
  );
  const [zoomedData, setZoomedData] = useState(null);

  const [imageIndex, setImageIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isBottomDropdownOpen, setIsBottomDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Tarjetas editables por defecto
  const defaultSpecs = [
    {
      icon: "Settings",
      title: "Aislación Premium",
      desc: "Carpintería de aluminio de alta prestación con DVH.",
    },
    {
      icon: "Grid",
      title: "Pisos y Revestimientos",
      desc: "Porcelanato y cerámicos de primera calidad.",
    },
    {
      icon: "Droplets",
      title: "Mobiliario de Diseño",
      desc: "Muebles bajo mesada y placares en MDF.",
    },
  ];

  // Sincronizar la tipología seleccionada con los datos (ajuste durante el render)
  const [prevData, setPrevData] = useState(data);
  if (data !== prevData) {
    setPrevData(data);
    setSelected(data && data.length > 0 ? data[0] : null);
  }

  // Al cambiar de tipología se resetea el índice de planta/nivel
  // (ajuste de estado durante el render, sin effects)
  const [prevSelected, setPrevSelected] = useState(selected);
  if (selected !== prevSelected) {
    setPrevSelected(selected);
    setImageIndex(0);
  }

  if (!data || data.length === 0 || !selected) return null;

  // Determinar qué especificaciones e imágenes mostrar:
  // 1ro busca en la tipología, si no hay, busca en el proyecto general, si no, usa por defecto.
  const currentImages =
    selected.carouselImages && selected.carouselImages.length > 0
      ? selected.carouselImages
      : carouselImages && carouselImages.length > 0
        ? carouselImages
        : [selected.img];

  // --- Datos dinámicos según el piso (Planta Baja / Planta Alta) ---
  const currentFloorData =
    selected.floorData && selected.floorData[imageIndex]
      ? selected.floorData[imageIndex]
      : selected;
  const currentSpecs =
    currentFloorData.technicalSpecs ||
    selected.technicalSpecs ||
    technicalSpecs ||
    defaultSpecs;

  // --- Función para hacer scroll automático hacia el visor ---
  const scrollToViewer = () => {
    scrollTo("#planos-viewer-section", { offset: -80, duration: 0.8, delay: 50 });
  };

  // --- Función para hacer scroll hacia las especificaciones (terminaciones) ---
  const scrollToSpecs = () => {
    scrollTo("#botonera-inferior", { offset: -25, duration: 0.8, delay: 50 });
  };

  // --- Función para cambiar de pestaña y hacer scroll ---
  const handleTabClick = (u) => {
    setSelected(u);
    setIsDropdownOpen(false);
    setIsBottomDropdownOpen(false);
    scrollToSpecs();
  };

  // --- Función para formatear el texto de la tipología (letra en círculo) ---
  const formatTipologia = (texto) => {
    if (!texto) return "";
    // Busca la palabra "Tipología" y separa lo que sigue (la letra)
    const match = texto.match(/^(tipolog[íi]a)\s+(.*)$/i);
    if (match) {
      return (
        <span style={{ display: "inline-flex", alignItems: "center" }}>
          TIPOLOGÍA{" "}
          <span className="letra-circulo">{match[2].toLowerCase()}</span>
        </span>
      );
    }
    return texto; // Si es otro texto (ej. "Planta Baja"), lo deja normal
  };

  const renderTabs = (isBottom = false) => {
    // Si el proyecto tiene hideHeroTabs, no mostramos los botones de tipologías (solo el de brochure)
    if (hideHeroTabs) return null;
    const isDropOpen = isBottom ? isBottomDropdownOpen : isDropdownOpen;
    const setIsDropOpen = isBottom
      ? setIsBottomDropdownOpen
      : setIsDropdownOpen;

    return (
      <div
        className="planos-tabs"
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          overflow: "visible",
          justifyContent: isBottom ? "center" : "flex-start",
        }}
      >
        {useDropdownTabs === "always" ||
        (useDropdownTabs === "bottom-mobile" && isBottom && isMobile) ? (
          <div
            className={`custom-dropdown-hover ${isDropOpen ? "is-open" : ""}`}
          >
            <button
              className="tab-btn detail-tab-btn dropdown-selected-btn active"
              onClick={() => setIsDropOpen(!isDropOpen)}
            >
              TIPOLOGÍAS
              <ChevronDown
                size={18}
                style={{ transition: "transform 0.3s" }}
                className="dropdown-arrow"
              />
            </button>

            <div className="dropdown-options">
              {data.map((u) => (
                <button
                  key={u.id}
                  className={`tab-btn detail-tab-btn ${selected.id === u.id ? "active" : ""} ${u.vendida ? "is-sold" : "is-available"}`}
                  data-status={u.vendida ? "VENDIDA" : "DISPONIBLE"}
                  onClick={() => handleTabClick(u)}
                >
                  {formatTipologia(u.tipo)}
                </button>
              ))}
            </div>
          </div>
        ) : (
          data.map((u) => (
            <button
              key={u.id}
              className={`tab-btn detail-tab-btn ${selected.id === u.id ? "active" : ""} ${u.vendida ? "is-sold" : "is-available"}`}
              data-status={u.vendida ? "VENDIDA" : "DISPONIBLE"}
              onClick={() => handleTabClick(u)}
            >
              {formatTipologia(u.tipo)}
            </button>
          ))
        )}
      </div>
    );
  };

  return (
    <div className="planos-content-wrapper">
      <div className="detail-hero-banner">
        <div className="detail-hero-image-wrapper">
          <img
            src={headerImage}
            alt={`Fondo de ${projectName}`}
            className="detail-hero-image"
          />
        </div>
        <div className="detail-hero-overlay"></div>
        <motion.div
          className="detail-hero-content"
          variants={heroContentVariants}
          initial="hidden"
          animate="visible"
        >
          {onBack && (
            <motion.button
              variants={textVariants}
              className="back-btn"
              onClick={onBack}
            >
              ← Volver a Proyectos
            </motion.button>
          )}

          <motion.h2
            variants={textVariants}
            className="planos-title detail-hero-title"
          >
            <span>{projectName}</span>
          </motion.h2>
          {description && (
            <motion.p
              variants={textVariants}
              className="planos-description detail-hero-desc"
            >
              {description}
            </motion.p>
          )}

          <motion.div variants={textVariants} className="detail-hero-tabs">
            {renderTabs(false)}
            {brochureUrl ? (
              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={
                  viewBrochureOnline ? undefined : `${projectName}-Brochure.pdf`
                }
                className="btn-brochure detail-brochure-btn"
              >
                <FileText size={18} />{" "}
                {viewBrochureOnline ? "Ver Brochure" : "Descargar Brochure"}
              </a>
            ) : (
              <button
                className="btn-brochure detail-brochure-btn disabled"
                disabled
              >
                <FileText size={18} /> Brochure no disponible
              </button>
            )}
          </motion.div>
        </motion.div>

        {/* Flecha animada apuntando hacia abajo */}
        <motion.div
          className="scroll-down-indicator"
          onClick={scrollToViewer}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <ChevronDown size={36} />
        </motion.div>
      </div>

      <div id="planos-viewer-section" className="planos-viewer">
        {/* --- Marcas de agua gigantes, separadas y 100% ancho --- */}
        <div className="molca-scatter-bg">
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-1"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-2"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-3"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-4"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-5"
          />
          <img
            src={`${import.meta.env.BASE_URL}img/logo.png`}
            alt=""
            className="scatter-huge s-6"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: isMobile ? 1 : 0, x: isMobile ? 0 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: isMobile ? 1 : 0, x: isMobile ? 0 : -20 }}
            transition={{ duration: isMobile ? 0 : 0.4 }}
            className={`planos-content ${selected.tipo.toLowerCase().includes("tipolog") ? "is-tipologia" : "is-general"} ${selected.tipo
              .toLowerCase()
              .replace(/\s+/g, "-")
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")}`}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0",
              position:
                "relative" /* Necesario para que la marca de agua quede contenida aquí */,
            }}
          >
            <ProjectCarousel images={currentImages}>
              {/* Contenedor de Botoneras (Tipologías) dentro del carrusel, en la parte inferior */}
              <div className="top-tabs-wrapper" id="botonera-inferior">
                {useDropdownTabs &&
                  data.length > 1 && (
                    <div className="bottom-tabs-container">
                      {renderTabs(true)}
                    </div>
                  )}

                {/* Botonera de Plantas/Niveles (Subida al carrusel, excepto Tipología A) */}
                {selected.planoImages &&
                  selected.planoImages.length > 1 &&
                  selected.tipo !== "TIPOLOGÍA A" && (
                    <div className="bottom-tabs-container">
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
                            onClick={() => {
                              setImageIndex(idx);
                              scrollToSpecs();
                            }}
                            className={`tab-btn detail-tab-btn ${imageIndex === idx ? "active" : ""}`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  )}
              </div>
            </ProjectCarousel>

            {/* === NUEVA SECCIÓN DE ESPECIFICACIONES HORIZONTALES === */}
            <TypologySpecs
              selected={selected}
              currentFloorData={currentFloorData}
              currentSpecs={currentSpecs}
              servicios={servicios}
            />

            {/* === VISOR TÉCNICO (PLANO / AXONOMETRÍA / FOTO) === */}
            <TechnicalViewer
              selected={selected}
              imageIndex={imageIndex}
              setImageIndex={setImageIndex}
              isMobile={isMobile}
              onZoom={setZoomedData}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* --- Lightbox / Modal para ampliar imágenes --- */}
      <Lightbox zoomedData={zoomedData} setZoomedData={setZoomedData} />
    </div>
  );
};

export default Plans;