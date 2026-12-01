import Plans from "../plans/Plans";
import Location from "../location/Location";

// Vista estándar de detalle (Plans + mapa). Es el fallback que usa
// Projects.jsx cuando un proyecto no tiene vista registrada en projectViews.js.
export const StandardProjectView = ({ project, onBack }) => {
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

export default StandardProjectView;