import { useState, useEffect, useMemo, useRef } from "react";
import {
  Home,
  MapPin,
  Image,
  Users,
  Trophy,
  PencilRuler,
} from "lucide-react";
import "./Navbar.css";
import { scrollTo } from "../../utils/scroll";

export const Navbar = ({ isViewingProject, setIsViewingProject, onExit }) => {
  const [activeSection, setActiveSection] = useState("inicio");
  const [isAtBottom, setIsAtBottom] = useState(false);

  const sections = useMemo(() => {
    if (isViewingProject) {
      return [
        { id: "inicio-back", label: "Inicio", icon: Home },
        { id: "proyectos-back", label: "Proyectos", icon: PencilRuler },
        { id: "ubicacion", label: "Ubicación", icon: MapPin },
      ];
    }
    return [
      { id: "inicio", label: "Inicio", icon: Home },
        { id: "proyecto", label: "Proyectos", icon: PencilRuler },
      { id: "galeria", label: "Galería", icon: Image },
      { id: "nosotros", label: "Nosotros", icon: Users },
      { id: "showcase", label: "Terminados", icon: Trophy },
    ];
  }, [isViewingProject]);

  const sectionRefs = useRef({});

  useEffect(() => {
    sections.forEach(section => {
      let id = section.id;
      if (section.id === "inicio-back") id = "proyecto"; // Mantiene la lógica original para el scroll-spy
      // "proyectos-back" funciona como un botón puro de redirección por lo que no requiere modificar su id
      sectionRefs.current[section.id] = document.getElementById(id);
    });
  }, [sections]);

  const debounceTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
      debounceTimeout.current = setTimeout(() => {
        // Detectar si el usuario llegó al final de la página (Footer).
        // Aumentamos a 200px para que se oculte apenas el Footer empieza a aparecer.
        const scrollPosition = window.innerHeight + window.scrollY;
        const documentHeight = document.documentElement.scrollHeight;
        if (scrollPosition >= documentHeight - 200) {
          setIsAtBottom(true);
        } else {
          setIsAtBottom(false);
        }

        const sectionElements = Object.entries(sectionRefs.current).map(([id, element]) => ({
          id,
          element,
        }));
        const currentSection = [...sectionElements]
          .reverse()
          .find(({ element }) => {
            if (element) {
              const rect = element.getBoundingClientRect();
              return rect.top <= window.innerHeight / 2 && rect.bottom >= 100;
            }
            return false;
          });
        if (currentSection) setActiveSection(currentSection.id);
      }, 150);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sections]);

  const scrollToSection = (sectionId) => {
    if (sectionId === "inicio-back" || sectionId === "proyectos-back") {
      if (onExit) {
        onExit(sectionId)
        return
      }
      if (setIsViewingProject) setIsViewingProject(false);
      // Disparamos un evento global para forzar el cierre del detalle
      window.dispatchEvent(new Event("closeProjectView"));
      
      // Definimos a dónde tiene que escrollear después de cerrar el proyecto
      const targetId = sectionId === "inicio-back" ? "inicio" : "proyecto";

      scrollTo(`#${targetId}`, { offset: 0, duration: 1, delay: 100 });
      return;
    }

    scrollTo(`#${sectionId}`, {
      offset: sectionId === "showcase" ? 60 : 0,
      duration: 1,
    });
  };
  return (
    <>
      <nav
        className={`nav-desktop nav-bottom ${isAtBottom ? "nav-hidden" : ""}`}
      >
        <div className="nav-container">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`nav-button ${isActive ? "active" : ""}`}
              >
                <div className="icon-wrapper">
                  <Icon size={20} strokeWidth={2} />
                </div>
                <span className="nav-label">{section.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
