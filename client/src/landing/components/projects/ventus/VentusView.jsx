import Plans from "../../plans/Plans";
import Location from "../../location/Location";
import "./ventus.css";

// Vista de detalle de Dúplex Ventus.
// Los textos y colores se editan en data.js y ventus.css (nada más).
export const VentusView = ({ project, onBack }) => {
  return (
    <div className="projects-container">
      <Plans
        data={project.planos}
        projectName={project.name}
        brochureUrl={project.brochureUrl}
        viewBrochureOnline={project.viewBrochureOnline}
        carouselImages={project.carouselImages}
        technicalSpecs={project.technicalSpecs}
        servicios={project.servicios}
        description={project.description}
        onBack={onBack}
        headerImage={project.headerImage || project.image}
        hideHeroTabs={project.hideHeroTabs}
        useDropdownTabs={project.useDropdownTabs}
      />
      {project.mapData && (
        <Location customData={project.mapData} isProjectView={true} />
      )}
    </div>
  );
};

export default VentusView;