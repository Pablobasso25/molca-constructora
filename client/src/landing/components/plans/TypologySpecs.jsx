import { ChevronRight } from "lucide-react";
import { getFeatureIcon } from "../../utils/icons";

// --- Sección de especificaciones horizontales de una tipología ---
// (logo + título, m², ambientes, servicios y terminaciones)
export const TypologySpecs = ({ selected, currentFloorData, currentSpecs, servicios }) => {
  return (
    <div id="especificaciones-section" className="typology-specs-section">
      <div
        className={`typology-specs-container ${selected.hideServicios && selected.hideTerminaciones ? "centered-specs" : ""}`}
      >
        {/* Columna 1: Logo y Título */}
        <div className="typology-logo-col">
          {selected.typologyLogo ? (
            <img src={selected.typologyLogo} alt="Logo Tipología" />
          ) : (
            <div className="typology-logo-placeholder">
              <span>Logo</span>
              <span>Tipología</span>
            </div>
          )}
          <h3 className="typ-title-logo">
            {(() => {
              const text = currentFloorData.subtitle || selected.tipo;
              if (typeof text !== "string") return text;

              let part1 = text;
              let part2 = "";
              const lowerText = text.toLowerCase();

              if (lowerText.startsWith("casa de ")) {
                part1 = text.substring(0, 7);
                part2 = text.substring(8);
              } else if (lowerText.startsWith("depto. de ")) {
                part1 = text.substring(0, 6);
                part2 = text.substring(10);
              } else if (lowerText.startsWith("depto. ")) {
                part1 = text.substring(0, 6);
                part2 = text.substring(7);
              } else if (lowerText.startsWith("dúplex ")) {
                part1 = text.substring(0, 6);
                part2 = text.substring(7);
              } else if (lowerText.startsWith("general del ")) {
                part1 = text.substring(0, 11);
                part2 = text.substring(12);
              } else if (lowerText === "1 dormitorio") {
                part1 = "Depto.";
                part2 = "1 Dormitorio";
              } else if (lowerText.startsWith("planta ")) {
                part1 = text.substring(0, 6);
                part2 = text.substring(7);
              }

              if (!part2) {
                return (
                  <span className="typ-title-bottom">{part1}</span>
                );
              }

              return (
                <>
                  <span className="typ-title-top">{part1}</span>
                  <span className="typ-title-bottom">{part2}</span>
                </>
              );
            })()}
          </h3>
        </div>

        <div className="typ-divider"></div>

        {/* Columna 2: Metros Cuadrados */}
        <div className="typology-sup-col">
          {currentFloorData.sup && (
            <div className="typ-sup-block">
              <span className="typ-sup-val">
                {currentFloorData.sup}
              </span>
              <span className="typ-sup-lbl">
                {currentFloorData.supLabel || "Totales"}
              </span>
            </div>
          )}
          {currentFloorData.sup2 && (
            <div className="typ-sup-block">
              <span
                className="typ-sup-val"
                style={{ fontSize: "1.4rem" }}
              >
                {currentFloorData.sup2}
              </span>
              <span
                className="typ-sup-lbl"
                style={{ fontSize: "1rem", color: "#64748b" }}
              >
                {currentFloorData.sup2Label}
              </span>
            </div>
          )}
          {currentFloorData.detalle && (
            <p className="typ-detalle">{currentFloorData.detalle}</p>
          )}
        </div>

        {/* Columna 3: Ambientes */}
        {!selected.hideAmbientes && (
          <>
            <div className="typ-divider"></div>
            <div className="typology-content-col">
              <div className="typ-specs-group">
                {!selected.hideLeftTitle && (
                  <h5 className="tech-h5">
                    {selected.leftTitle || "Ambientes"}
                  </h5>
                )}
                {(() => {
                  let items = [];
                  if (
                    currentFloorData.features &&
                    currentFloorData.features.length > 0
                  ) {
                    items = [...items, ...currentFloorData.features];
                  } else {
                    if (
                      currentFloorData.dormitorios &&
                      currentFloorData.dormitorios !== "-" &&
                      currentFloorData.dormitorios !== "0"
                    ) {
                      items.push({
                        text: `${currentFloorData.dormitorios} Dormitorios`,
                        icon: "BedDouble",
                      });
                    }
                    if (
                      currentFloorData.baños &&
                      currentFloorData.baños !== "-"
                    ) {
                      items.push({
                        text: `${currentFloorData.baños} Baños`,
                        icon: "Bath",
                      });
                    }
                  }
                  return (
                    <div>
                      {items.map((f, i) => {
                        const isObj = typeof f === "object";
                        const text = isObj ? f.text : f;
                        const icon =
                          isObj && f.icon ? (
                            getFeatureIcon(f.icon)
                          ) : (
                            <ChevronRight size={16} />
                          );
                        return (
                          <div key={i} className="tech-item">
                            <span className="tech-icon-detail">
                              {icon}
                            </span>
                            <span>{text}</span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>
            </div>
          </>
        )}

        {/* Columna NUEVA: Servicios */}
        {servicios &&
          servicios.length > 0 &&
          !selected.hideServicios && (
            <>
              <div className="typ-divider"></div>
              <div className="typology-content-col">
                <div className="typ-specs-group">
                  <h5 className="tech-h5">Servicios</h5>
                  {servicios.map((s, i) => (
                    <div key={i} className="tech-item">
                      <span className="tech-bullet">•</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

        {/* Columna 4: Calidad */}
        {!selected.hideTerminaciones && (
          <>
            <div className="typ-divider"></div>
            <div className="typology-content-col">
              <div className="typ-specs-group">
                <h5 className="tech-h5">
                  {selected.rightTitle || "Terminaciones"}
                </h5>
                {(() => {
                  let list = [];
                  currentSpecs.forEach((spec) => {
                    if (spec.features)
                      list = [...list, ...spec.features];
                    else if (spec.desc) list.push(spec.desc);
                  });
                  return list.map((t, i) => (
                    <div key={i} className="tech-item">
                      <span className="tech-bullet">•</span>
                      <span>{t}</span>
                    </div>
                  ));
                })()}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TypologySpecs;