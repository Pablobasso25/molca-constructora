import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Reveal } from "../components/ui/Reveal";
import { CtaPill } from "../components/ui/CtaPill";
import { PhotoBackdrop } from "../components/ui/PhotoBackdrop";
import { getImageUrl } from "../landing/utils/cloudinary";

const heroImage = getImageUrl(
  "https://res.cloudinary.com/x5jf5vpw/image/upload/v1796914258/trabaja-con-nos.jpg",
);

// Mismo formulario que usa hoy el sitio actual de MOLCA.
const formUrl = "https://forms.gle/YuxeGwewexuca2Cz5";

// Isologo de MOLCA en azul: es una placa azul con el dibujo calado (transparente).
// Va sobre un fondo blanco para que el dibujo se vea blanco, como en la marca.
const isologo = getImageUrl(
  "https://res.cloudinary.com/x5jf5vpw/image/upload/v1796914886/molca_iso2.png",
);

// Frases del sitio actual de MOLCA.
const valores = [
  "Las obras más sólidas se construyen con personas comprometidas, apasionadas y dispuestas a crecer en equipo.",
  "Somos una empresa en plena transformación, que combina experiencia, profesionalismo y mejora continua.",
  "Una cultura centrada en el respeto y la responsabilidad, para dejar huella en cada proyecto.",
];

// Mismo indicador "Deslizá" del Home, junto a la sección del medio (solo en pantallas anchas).
const ScrollHint = () => {
  const reduceMotion = useReducedMotion();
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -left-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex xl:-left-10"
    >
      <span className="rotate-180 text-[18px] font-extrabold uppercase tracking-[0.5em] text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.9)] [writing-mode:vertical-rl]">
        Deslizá
      </span>
      <motion.span
        animate={reduceMotion ? undefined : { y: [0, 18, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="text-molca-accent drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
      >
        <ArrowDown strokeWidth={3.5} className="h-10 w-10" />
      </motion.span>
    </div>
  );
};

export const TrabajaConNosotros = () => (
  <section className="relative isolate min-h-screen overflow-hidden bg-molca-dark text-white">
    <PhotoBackdrop src={heroImage} />

    <div className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 lg:px-8 lg:pt-32">
      <Reveal className="text-center">
        <p className="font-display text-xs font-extrabold uppercase tracking-[0.25em] text-[#8fb0e8]">
          Sumate a nuestro equipo
        </p>
        <h1 className="mt-4 bg-gradient-to-br from-white via-white to-[#8fb0e8] bg-clip-text font-display text-4xl font-extrabold leading-tight text-transparent drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] min-[420px]:text-5xl sm:text-6xl lg:text-7xl">
          Trabajá con nosotros
        </h1>
        <div
          aria-hidden
          className="mx-auto mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-molca-blue to-transparent"
        />
        <p className="mx-auto mt-7 max-w-3xl text-lg font-medium leading-relaxed text-white/90 sm:text-xl">
          ¿Querés ser parte de MOLCA? Combinamos experiencia, profesionalismo y
          una cultura centrada en las personas. Si te identificás con estos
          valores y querés dejar huella en cada proyecto, ¡nos encantaría
          conocerte!
        </p>
      </Reveal>

      <div className="relative mt-16 grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-14">
        <ScrollHint />
        <Reveal className="md:col-span-5">
          <div className="relative mx-auto w-3/4 max-w-xs">
            {/* Resplandor y marco desplazado en los azules de la marca */}
            <div aria-hidden className="absolute -inset-8 rounded-full" />
            <div
              aria-hidden
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-sm border-2 border-molca-accent/60"
            />
            <div
              aria-hidden
              className="absolute inset-0 -translate-x-4 -translate-y-4 rounded-sm border border-white/25"
            />
            <div className="relative overflow-hidden rounded-sm bg-white shadow-[0_20px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/30">
              <img
                src={isologo}
                alt="MOLCA"
                loading="lazy"
                className="block w-full"
              />
            </div>
          </div>
        </Reveal>

        <div className="space-y-5 md:col-span-7">
          {valores.map((text, index) => (
            <Reveal key={text} delay={index * 0.08}>
              <p className="rounded-r-sm border-l-[3px] border-molca-blue bg-gradient-to-r from-molca-blue/20 to-transparent py-5 pl-6 pr-4 font-display text-lg font-semibold leading-relaxed text-white transition-colors duration-300 hover:border-molca-accent hover:from-molca-blue/70 sm:text-xl">
                {text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-14">
        {/* Toda la tarjeta es el enlace: borde con un destello que la recorre, y al pasar el mouse se eleva y brilla. */}
        <a
          href={formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block overflow-hidden rounded-sm shadow-[0_0_40px_rgba(59,109,180,0.25)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_0_70px_rgba(59,109,180,0.55)] focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          {/* Anillo de 2px: la máscara deja visible solo el borde, así el relleno puede ser translúcido como antes. */}
          <span
            aria-hidden
            className="absolute inset-0 flex items-center justify-center bg-molca-blue/50 p-[2px] [-webkit-mask-composite:xor] [-webkit-mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude]"
          >
            <span className="aspect-square w-[200%] shrink-0 animate-border-spin bg-[conic-gradient(from_0deg,transparent_0_55%,#3b6db4_75%,#ffffff_88%,transparent_100%)] motion-reduce:animate-none" />
          </span>
          <span className="relative block rounded-sm bg-black/50 px-6 py-12 text-center backdrop-blur-md sm:px-12">
            <span className="block font-display text-2xl font-extrabold sm:text-3xl">
              Sumá tu perfil a nuestra base de talentos
            </span>
            <span className="mx-auto mt-4 block max-w-2xl text-white/70">
              Estamos siempre atentos a nuevas incorporaciones que nos ayuden a
              seguir construyendo lo que viene. Completá el formulario y nos
              pondremos en contacto cuando surja una búsqueda acorde a tu
              perfil.
            </span>
            <span className="mt-8 block">
              <CtaPill>Sumate aquí</CtaPill>
            </span>
          </span>
        </a>
      </Reveal>
    </div>
  </section>
);

export default TrabajaConNosotros;
