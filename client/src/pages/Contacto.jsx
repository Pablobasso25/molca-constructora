import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Instagram,
  Facebook,
  Linkedin,
  Briefcase,
} from "lucide-react";
import { leadService, whatsappService } from "../services/api";
import { Reveal } from "../components/ui/Reveal";
import { PhotoBackdrop } from "../components/ui/PhotoBackdrop";
import { getImageUrl } from "../landing/utils/cloudinary";

const heroImage = getImageUrl(
  "https://res.cloudinary.com/x5jf5vpw/image/upload/c_scale,w_1800/RESIDENCIAL_tr4rh9.jpg",
);

const WHATSAPP_NUMBER = "543872506871";

const contactoInfo = [
  {
    icon: Phone,
    label: "Teléfono",
    value: "+54 9 3874 12-4191",
    href: "tel:+5493874124191",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+54 9 3876 14-1998",
    href: "tel:+5493876141998",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@molcaconstructora.com.ar",
    href: "mailto:info@molcaconstructora.com.ar",
  },
  {
    icon: MapPin,
    label: "Dirección",
    value: "Ruta Provincial 99 Km 3,5, Salta",
  },
];

const redes = [
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/molcaconstructora/",
  },
  {
    icon: Facebook,
    label: "Facebook",
    href: "https://www.facebook.com/constructoramolca/",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/molca/",
  },
];

const tiposDeConsulta = [
  {
    id: "constructora",
    title: "Constructora",
    hint: "Quiero cotizar una obra",
  },
  {
    id: "desarrollos",
    title: "Desarrollos",
    hint: "Quiero invertir o comprar",
  },
];

const tiposDeObra = [
  "Movimiento de suelos",
  "Hormigones",
  "Arquitectura",
  "Ingeniería",
  "Topografía",
  "Otro",
];
const proyectos = [
  "GPS",
  "Casas del Río",
  "Dúplex Ventus",
  "Mitre 2695",
  "GS01",
  "Osadía",
];

const emptyForm = { nombre: "", email: "", telefono: "", mensaje: "" };

// Campo con línea inferior y etiqueta que sube al escribir (la etiqueta depende del placeholder vacío).
const Field = ({ id, label, as: Tag = "input", ...props }) => (
  <div className="relative">
    <Tag
      id={id}
      name={id}
      placeholder=" "
      className="peer block w-full resize-none border-0 border-b border-white/30 bg-transparent px-0 pb-2 pt-6 text-white outline-none transition-colors focus:border-molca-accent"
      {...props}
    />
    <label
      htmlFor={id}
      className="pointer-events-none absolute left-0 top-5 origin-left text-white/55 transition-all duration-200 peer-focus:top-0 peer-focus:scale-75 peer-focus:text-molca-accent peer-[&:not(:placeholder-shown)]:top-0 peer-[&:not(:placeholder-shown)]:scale-75"
    >
      {label}
    </label>
    <span
      aria-hidden
      className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-molca-accent transition-transform duration-300 peer-focus:scale-x-100"
    />
  </div>
);

// Opción seleccionable. Si se vuelve a tocar la elegida, se deselecciona.
const Chip = ({ active, onClick, children }) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={`rounded-sm border px-4 py-2 text-sm font-semibold transition-colors ${
      active
        ? "border-molca-blue bg-molca-blue text-white"
        : "border-white/20 text-white/75 hover:border-white/50 hover:text-white"
    }`}
  >
    {children}
  </button>
);

export const Contacto = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [tipo, setTipo] = useState("constructora");
  const [detalle, setDetalle] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSending(true);
    setError("");
    try {
      // El backend guarda un solo campo "proyecto": ahí viaja el tipo de consulta y el detalle elegido.
      const proyecto =
        tipo === "constructora"
          ? `Constructora${detalle ? ` - ${detalle}` : ""}`
          : detalle || "Desarrollos";
      await leadService.create({ ...formData, proyecto });
      setSent(true);
      setFormData(emptyForm);
      setDetalle("");
    } catch (submitError) {
      setError(
        "No pudimos enviar el mensaje. Intentá de nuevo en unos minutos.",
      );
    } finally {
      setSending(false);
    }
  };

  const changeTipo = (nextTipo) => {
    setTipo(nextTipo);
    setDetalle("");
  };

  const openWhatsApp = () => {
    whatsappService.trackClick({ projectId: "general", type: "general" });
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola MOLCA, quisiera hacer una consulta.")}`,
      "_blank",
    );
  };

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-molca-dark text-white">
      <PhotoBackdrop src={heroImage} />

      <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <Reveal className="text-center">
          {/* <h1 className="bg-gradient-to-br from-white via-white to-[#8fb0e8] bg-clip-text font-display text-5xl font-extrabold leading-tight text-transparent drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl">
            Contacto
          </h1>
          <div
            aria-hidden
            className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-molca-blue to-transparent"
          /> */}
          <p className="mx-auto mt-0 max-w-2xl text-lg font-medium leading-relaxed text-white/90 sm:text-xl">
            Envianos tu consulta y un asesor se pondrá en contacto con vos a la
            brevedad.
          </p>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <div className="h-full rounded-sm border border-white/10 bg-black/35 p-7 backdrop-blur-md">
              <h2 className="font-display text-xs font-extrabold uppercase tracking-[0.25em] text-[#8fb0e8]">
                Información de contacto
              </h2>
              <ul className="mt-6 space-y-5">
                {contactoInfo.map(({ icon: Icon, label, value, href }) => (
                  <li key={value} className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-molca-blue/50 bg-molca-blue/15 text-[#8fb0e8]">
                      <Icon aria-hidden className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-white/50">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="break-words text-white/90 transition-colors hover:text-white"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-white/90">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-white/50">
                  Seguinos
                </p>
                <div className="mt-3 flex gap-3">
                  {redes.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-white/80 transition-colors hover:border-white hover:bg-white hover:text-molca-dark"
                    >
                      <Icon aria-hidden className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-md text-medium text-white/80">
                  ¿Preferís escribirnos por WhatsApp?
                </p>
                <button
                  type="button"
                  onClick={openWhatsApp}
                  className="mt-3 inline-flex items-center gap-2 rounded-sm bg-molca-whatsapp px-6 py-3 text-sm font-extrabold uppercase tracking-widest text-zinc-950 transition-colors hover:bg-emerald-600"
                >
                  WhatsApp general
                </button>
              </div>

              <Link
                to="/trabaja-con-nosotros"
                className="mt-8 flex items-center gap-3 rounded-sm border border-white/15 px-4 py-3 text-sm text-white/80 transition-colors hover:border-white/60 hover:text-white"
              >
                <Briefcase aria-hidden className="h-5 w-5 text-[#8fb0e8]" />
                ¿Querés trabajar con nosotros?
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="rounded-sm border border-white/10 bg-black/35 p-6 backdrop-blur-md sm:p-8">
              {sent ? (
                <div className="py-10 text-center">
                  <Send
                    aria-hidden
                    className="mx-auto h-12 w-12 text-[#8fb0e8]"
                  />
                  <h2 className="mt-5 font-display text-2xl font-extrabold">
                    Mensaje enviado
                  </h2>
                  <p className="mt-2 text-white/70">
                    Gracias por contactarnos. Te responderemos a la brevedad.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm font-semibold uppercase tracking-widest text-[#8fb0e8] hover:text-white"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <fieldset>
                    <legend className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/60">
                      ¿Sobre qué querés consultar?
                    </legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {tiposDeConsulta.map((option) => {
                        const active = tipo === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => changeTipo(option.id)}
                            className={`rounded-sm border-2 px-5 py-4 text-left transition-colors ${
                              active
                                ? "border-molca-blue bg-molca-blue/25"
                                : "border-white/15 hover:border-white/40"
                            }`}
                          >
                            <span className="block font-display text-lg font-extrabold">
                              {option.title}
                            </span>
                            <span className="block text-sm text-white/65">
                              {option.hint}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <motion.div
                    key={tipo}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="mt-7"
                  >
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/60">
                      {tipo === "constructora"
                        ? "Tipo de obra (opcional)"
                        : "Proyecto de interés (opcional)"}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(tipo === "constructora" ? tiposDeObra : proyectos).map(
                        (item) => (
                          <Chip
                            key={item}
                            active={detalle === item}
                            onClick={() =>
                              setDetalle(detalle === item ? "" : item)
                            }
                          >
                            {item}
                          </Chip>
                        ),
                      )}
                    </div>
                  </motion.div>

                  <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <Field
                        id="nombre"
                        label="Nombre completo"
                        type="text"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <Field
                      id="email"
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                    <Field
                      id="telefono"
                      label="Teléfono (opcional)"
                      type="tel"
                      value={formData.telefono}
                      onChange={handleChange}
                    />
                    <div className="md:col-span-2">
                      <Field
                        id="mensaje"
                        label="Contanos qué necesitás"
                        as="textarea"
                        rows={4}
                        value={formData.mensaje}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mt-5 rounded-sm border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="group mt-7 block w-full focus:outline-none disabled:opacity-60"
                  >
                    <span className="relative flex items-center justify-center overflow-hidden rounded-sm border-2 border-white bg-molca-dark/50 py-4 font-display text-xs font-extrabold uppercase tracking-[0.25em] transition duration-300 group-hover:border-molca-blue group-focus-visible:ring-4 group-focus-visible:ring-white sm:text-sm">
                      <span
                        aria-hidden
                        className="absolute inset-0 -translate-x-full bg-molca-blue transition-transform duration-500 ease-out group-hover:translate-x-0"
                      />
                      <span className="relative z-10">
                        {sending ? "Enviando..." : "Enviar mensaje"}
                      </span>
                    </span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contacto;
