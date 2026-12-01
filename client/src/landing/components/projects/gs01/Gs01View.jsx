import { getBottomCardIcon } from "../../../utils/icons";
import Location from "../../location/Location";
import Plans from "../../plans/Plans";
import ProjectHeroBanner from "../shared/ProjectHeroBanner";
import FeaturesGallery from "../shared/FeaturesGallery";
import BottomCards from "../shared/BottomCards";
import "./Gs01View.css";

// Vista propia de GS01. Se edita acá sin afectar a GPS y viceversa:
// el hero, las features y las cards inferiores son componentes compartidos,
// pero cada uno conserva sus clases propias (gs01-*) y su CSS.
export const Gs01View = ({ project, onBack }) => {
  return (
    <div className={`gs01-master-container ${project.themeClass}`}>
      {/* Hero Section */}
      <ProjectHeroBanner project={project} onBack={onBack} />

      {/* SECCIÓN PLANOS Y ESPECIFICACIONES (mismo estilo que Osadía).
          El hero interno de Plans se oculta con CSS porque GS01 ya tiene el suyo.
          Los datos viven en `planos` dentro de gs01/data.js */}
      {project.planos && project.planos.length > 0 && (
        <div className="gs01-plans-embedded">
          <Plans
            data={project.planos}
            projectName={project.name}
            brochureUrl={project.brochureUrl}
            viewBrochureOnline={project.viewBrochureOnline}
            carouselImages={project.carouselImages}
            technicalSpecs={project.technicalSpecs}
            servicios={project.servicios}
            description={project.description}
            headerImage={project.headerImage}
          />
        </div>
      )}

      {/* Galería de Características: solo si hay datos */}
      <FeaturesGallery items={project.featuresGallery} prefix="gs01" />

      {/* Cards Inferiores */}
      <BottomCards
        cards={project.bottomCards}
        prefix="gs01"
        getIcon={getBottomCardIcon}
      />

      {/* Mapa Location: muestra la imagen estática de ubicación (sin iframe de Google Maps) */}
      {project.mapData && (
        <div className="gs01-location-wrapper-standard">
          <Location customData={project.mapData} isProjectView={true} />
        </div>
      )}
    </div>
  );
};

export default Gs01View;