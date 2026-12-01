import { gpsProject } from "./gps/data";
import { gs01Project } from "./gs01/data";
import { casasDelRioProject } from "./casasDelRio/data";
import { ventusProject } from "./ventus/data";
import { mitreProject } from "./mitre/data";
import { osadiaProject } from "./osadia/data";

export const projectsData = [
  { ...gpsProject, viewBrochureOnline: true },
  { ...gs01Project, viewBrochureOnline: true },
  casasDelRioProject,
  ventusProject,
  mitreProject,
  osadiaProject,
];