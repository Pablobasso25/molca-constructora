import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Linkedin,
} from "lucide-react";
import "./Footer.css";

export const Footer = () => {
  // Obtenemos el año actual automáticamente para que nunca quede desactualizado
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-top-row">
          {/* --- Columna Izquierda: Inversión --- */}
          <div className="footer-invest-col">
            <h3 className="footer-invest-title">
              ¿Querés invertir o saber más sobre un <span>proyecto?</span>
            </h3>
            <p className="footer-invest-desc">
              Consultá financiación y opciones de pago disponibles. Contactanos.
            </p>
          </div>

          {/* --- Columna Centro: Información de Contacto --- */}
          <div className="footer-contact-col">
            <div className="footer-info-item">
              <MapPin size={18} className="footer-icon-inline" />
              <div className="footer-info-text">
                <h4>Ubicación</h4>
                <p>Ruta Provincial 99 Kilómetro 3,5, A4401 Salta</p>
              </div>
            </div>

            <div className="footer-info-item">
              <Phone size={18} className="footer-icon-inline" />
              <div className="footer-info-text">
                <h4>Teléfono</h4>
                <p>+54 9 387 267-4545</p>
              </div>
            </div>

            <div className="footer-info-item">
              <Mail size={18} className="footer-icon-inline" />
              <div className="footer-info-text">
                <h4>Email</h4>
                <p>ventas@molcaconstrucciones.com.ar</p>
              </div>
            </div>
          </div>

          {/* --- Columna Derecha: Logo y Redes Sociales --- */}
          <div className="footer-brand-col">
            <img
              src="/img/molca1.png"
              alt="Molca Desarrolladora"
              className="footer-logo"
              loading="lazy"
              decoding="async"
            />

            <div className="footer-socials-wrapper">
              <h4 className="footer-socials-title">Seguinos</h4>
              <div className="footer-socials">
                <a
                  href="https://www.instagram.com/molcaconstructora/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://www.facebook.com/constructoramolca/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/company/molca/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* --- Textos Inferiores (Copyright) --- */}
        <div className="footer-bottom-row">
          <div className="footer-texts">
            <p className="footer-copyright">
              &copy; {currentYear} Molca Desarrolladora. Todos los derechos
              reservados.
            </p>
            <a
              target="_blank"
              href="https://www.instagram.com/nexuscode.desarrollo/"
              rel="noreferrer"
              className="footer-developer"
            >
              Desarrollo Web by <span>NexusCode</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
