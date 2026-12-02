import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import { CtaPill } from "../ui/CtaPill";
import { getImageUrl } from "../../landing/utils/cloudinary";
import LogoConstructora from "../../assets/imgLogos/LogoConstructora.jpeg";
import LogoDesarrolladora from "../../assets/imgLogos/LogoDesarrolladora.jpeg";

const cloudinary = (path) =>
  getImageUrl(
    `https://res.cloudinary.com/da1hje3a1/image/upload/c_scale,w_800/${path}`,
  );
const unsplash = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

export const areas = [
  {
    name: "Constructora",
    to: "/constructora",
    logo: LogoConstructora,
    description:
      "Ejecutamos obras con equipos técnicos especializados, rigor en plazos y costos, y control de calidad en cada etapa. De la excavación al detalle de terminación.",
    services: [
      {
        title: "Movimiento de suelos",
        description:
          "Excavaciones, nivelaciones, rellenos, terraplenes, defensas, gaviones, canales, hormigones civiles.",
        image: cloudinary("v1780527196/MovimientoDeSuelos_saafnz.jpg"),
      },
      {
        title: "Hormigones",
        description:
          "Encofrados, armaduras y hormigonado de cualquier tipo de elemento y calidad de hormigón.",
        image: cloudinary("v1780527150/hormigonado_oiljcc.jpg"),
      },
      {
        title: "Arquitectura",
        description: "Construcción tradicional y sistema steel frame.",
        image: unsplash("photo-1503387762-592deb58ef4e"),
      },
      {
        title: "Obras industriales y metalúrgicas",
        description:
          "Estructuras metálicas, naves industriales, documentación técnica y dirección de obras.",
        image: unsplash("photo-1504307651254-35680f356dfd"),
      },
      {
        title: "Obras eléctricas",
        description:
          "Subestaciones, paneles solares, inversores, transformadores y sistemas de monitoreo.",
        image: unsplash("photo-1621905251189-08b45d6a269e"),
      },
    ],
  },
  {
    name: "Desarrolladora",
    to: "/desarrollos",
    logo: LogoDesarrolladora,
    description:
      "Desarrollamos proyectos residenciales y comerciales desde la concepción hasta la entrega, con propuesta de valor definida para inversores y compradores finales.",
    services: [
      {
        title: "Proyectos en pozo",
        description:
          "Inversión accesible con alta valorización. Financiación y opciones de pago disponibles.",
        image: cloudinary("v1780527445/PROYECTOSENPOZO_mvt4vb.jpg"),
      },
      {
        title: "Residencial",
        description:
          "Casas, dúplex y edificios en altura. Primera vivienda o inversión con respaldo constructivo propio.",
        image: cloudinary("v1780527584/RESIDENCIAL_tr4rh9.jpg"),
      },
      {
        title: "Comercial e industrial",
        description:
          "Infraestructura para empresas que buscan operar y crecer.",
        image: cloudinary("v1780527099/COMERCIALEINDUSTRIAL_awyary.jpg"),
      },
      {
        title: "Gestión integral",
        description:
          "Administración propia, expensas accesibles y acompañamiento en cada etapa del desarrollo.",
        image: unsplash("photo-1454165804606-c3d57bc86b40"),
      },
      {
        title: "Terminaciones de calidad",
        description:
          "Carpintería de aluminio con DVH, porcelanato, mesadas de granito, artefactos de primera línea.",
        image: unsplash("photo-1600585154340-be6161a56a0c"),
      },
    ],
  },
];

// La foto se enciende y la descripción se despliega al pasar el mouse o enfocar con el teclado.
// En pantallas táctiles (sin mouse) la descripción queda siempre visible.
const ServiceCard = ({ service, number }) => (
  <li
    tabIndex={0}
    className="group relative flex min-h-[9rem] items-end overflow-hidden rounded-xl border border-white/10 bg-molca-dark outline-none transition duration-300 hover:border-molca-accent focus:border-molca-accent focus-visible:ring-4 focus-visible:ring-molca-accent/60"
  >
    <img
      src={service.image}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full scale-105 object-cover opacity-30 grayscale transition duration-500 group-hover:scale-100 group-hover:opacity-100 group-hover:grayscale-0 group-focus:scale-100 group-focus:opacity-100 group-focus:grayscale-0 [@media(hover:none)]:opacity-50 [@media(hover:none)]:grayscale-0"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-molca-dark/95 via-molca-dark/55 to-molca-dark/10" />

    <div className="relative w-full p-5 sm:p-6">
      <h4 className="flex items-baseline gap-4 font-display text-base font-extrabold uppercase leading-snug tracking-wide text-white sm:text-lg">
        <span className="text-molca-accent">{number}</span>
        {service.title}
      </h4>
      <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-focus:grid-rows-[1fr]">
        <div className="overflow-hidden">
          <p className="pt-2 text-sm font-medium leading-relaxed text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.8)] sm:text-base">
            {service.description}
          </p>
        </div>
      </div>
    </div>
  </li>
);

export const ServicesSection = () => (
  <section className="bg-molca-dark py-20">
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-10 gap-y-20 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      {areas.map((area, areaIndex) => (
        <Reveal key={area.name} delay={areaIndex * 0.15} className="h-full">
          <article className="relative flex h-full flex-col">
            <img
              src={area.logo}
              alt=""
              aria-hidden
              loading="lazy"
              className="pointer-events-none absolute -right-4 -top-6 h-48 w-48 -rotate-12 object-contain opacity-[0.15] mix-blend-multiply"
            />
            <div className="relative">
              <h3 className="font-display text-3xl font-extrabold uppercase leading-tight text-white sm:text-4xl">
                {area.name}
                <span className="block text-molca-accent">Molca</span>
              </h3>
              {/* Altura mínima para que las dos listas empiecen alineadas */}
              <p className="mt-4 max-w-md text-base leading-relaxed text-white/85 sm:text-lg lg:min-h-[7.5rem]">
                {area.description}
              </p>
            </div>
            <ul className="relative mt-8 space-y-4">
              {area.services.map((service, serviceIndex) => (
                <ServiceCard
                  key={service.title}
                  service={service}
                  number={String(serviceIndex + 1).padStart(2, "0")}
                />
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <Link
                to={area.to}
                className="group inline-block rounded-full focus:outline-none"
              >
                <CtaPill>Ver obras</CtaPill>
              </Link>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </section>
);

export default ServicesSection;
