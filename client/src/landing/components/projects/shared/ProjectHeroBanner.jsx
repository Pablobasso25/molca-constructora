import { FileText } from "lucide-react";

// Hero del detalle de proyecto (vistas custom tipo GPS/GS01).
// Usa las clases genéricas detail-hero-* de Projects.css.
export const ProjectHeroBanner = ({ project, onBack }) => {
  return (
    <div className="detail-hero-banner">
      <div className="detail-hero-image-wrapper">
        <img
          src={project.headerImage}
          alt={`Fondo de ${project.name}`}
          className="detail-hero-image"
        />
      </div>
      <div className="detail-hero-overlay"></div>
      <div className="detail-hero-content">
        <button className="back-btn" onClick={onBack}>
          ← Volver a Proyectos
        </button>
        <h2 className="detail-hero-title planos-title">
          <span>{project.name}</span>
        </h2>
        <p className="detail-hero-desc planos-description">
          {project.description}
        </p>

        {/* Botones de navegación y Brochure */}
        <div className="detail-hero-tabs">
          {project.brochureUrl ? (
            <a
              href={project.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={
                project.viewBrochureOnline ? undefined : `${project.name}-Brochure.pdf`
              }
              className="btn-brochure detail-brochure-btn"
            >
              <FileText size={18} />{" "}
              {project.viewBrochureOnline
                ? "Ver Brochure"
                : "Descargar Brochure"}
            </a>
          ) : (
            <button
              className="btn-brochure detail-brochure-btn disabled"
              disabled
            >
              <FileText size={18} /> Brochure no disponible
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectHeroBanner;