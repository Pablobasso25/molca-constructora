import { useEffect, useState } from "react";
import { Award, Square, Building2 } from "lucide-react";
import { getStatIcon } from "../../utils/icons";
import "./HeroInfoCard.css";

// Contador animado de estadísticas (usado por HeroInfoCard y por las
// tarjetas de stats de cada proyecto en Projects.jsx)
export const AnimatedCounter = ({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
  delay = 0,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animationFrame;
    let timeoutId;
    const startAnimation = () => {
      const animate = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * end));
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };
      animationFrame = requestAnimationFrame(animate);
    };
    if (delay > 0) {
      timeoutId = setTimeout(startAnimation, delay);
    } else {
      startAnimation();
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [end, duration, delay]);
  return (
    <>
      {prefix}
      {count.toLocaleString("es-AR")}
      {suffix}
    </>
  );
};

// Tarjeta de estadísticas de MOLCA.
// Sin prop: muestra las stats generales de la empresa (Hero).
// Con prop `stats` (heroStats del proyecto): muestra las del proyecto
// en formato compacto (usado en el overlay del detalle).
export const HeroInfoCard = ({ stats } = {}) => {
  if (stats && stats.length === 0) return null;
  const useCustomStats = stats && stats.length > 0;

  const customItems = useCustomStats
    ? stats.map((s) => ({
        icon: getStatIcon(s.icon),
        label: s.label,
        value: s.value || (
          <AnimatedCounter
            end={s.end || 0}
            prefix={s.prefix || ""}
            suffix={s.suffix || ""}
            delay={1200}
          />
        ),
      }))
    : [];

  const defaultItems = [
    {
      icon: <Award size={24} strokeWidth={1.5} />,
      value: <AnimatedCounter prefix="+ " end={20} delay={1200} />,
      label: "Años de experiencia",
    },
    {
      icon: <Building2 size={24} strokeWidth={1.5} />,
      value: <AnimatedCounter prefix="+ " end={250} delay={1200} />,
      label: "Proyectos Ejecutados",
    },
    {
      icon: <Square size={24} strokeWidth={1.5} />,
      value: <AnimatedCounter prefix="+ " end={450} suffix="k" delay={1200} />,
      label: "m² Construidos",
    },
  ];

  const items = useCustomStats ? customItems : defaultItems;

  return (
    <div className="hero-info-card" aria-label="Estadísticas">
      {items.map((item, i) => (
        <div key={i} className="info-item">
          <div className="info-icon-wrapper">{item.icon}</div>
          <div
            className="info-text-wrapper"
            style={{ display: "flex", flexDirection: "column" }}
          >
            {useCustomStats ? (
              <>
                <span
                  className="info-val"
                  style={{
                    fontSize: "1.15rem",
                    fontWeight: "800",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: "2px",
                    lineHeight: 1.1,
                  }}
                >
                  {item.label}
                </span>
                <span
                  className="info-lab"
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: "500",
                    lineHeight: 1.1,
                  }}
                >
                  {item.value}
                </span>
              </>
            ) : (
              <>
                <span className="info-val">{item.value}</span>
                <span className="info-lab">{item.label}</span>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeroInfoCard;