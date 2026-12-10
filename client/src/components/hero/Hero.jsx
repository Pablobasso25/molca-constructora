import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import {
  animate,
  motion,
  transform,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { CtaPill } from "../ui/CtaPill";
import { Wordmark, wordmarkLoaderSize, wordmarkFinalSize } from "./Wordmark";
const useMap = (motionValue, input, output) =>
  useTransform(motionValue, (value) => transform(value, input, output));
const useEvents = (motionValue) =>
  useTransform(motionValue, (opacity) => (opacity > 0.5 ? "auto" : "none"));
const useVisibility = (motionValue) =>
  useTransform(motionValue, (opacity) =>
    opacity > 0.01 ? "visible" : "hidden",
  );

const easeInOutBezier = [0.76, 0, 0.24, 1];
const easeOutBezier = [0.22, 1, 0.36, 1];

let introPlayed = false;

const unlockScroll = () => {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
  document.documentElement.dataset.intro = "done";
  window.lenisInstance?.start();
  // En mobile el layout cambia al soltar el overflow: forzamos a Framer/Lenis a remedir.
  requestAnimationFrame(() => {
    window.lenisInstance?.resize();
    window.dispatchEvent(new Event("resize"));
  });
};

const sections = {
  left: {
    label: "Constructora",
    kicker: "Obra civil y ejecución técnica",
    to: "/constructora",
    title: ["OBRA", "CIVIL", "EJECUCIÓN", "TÉCNICA"],
    text: "Construimos con rigor técnico, plazos claros y control en cada etapa de la obra.",
    cta: "Ver obras",
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=70",
    brochure: "/pdf/MOLCA-Constructora_2026_low.pdf",
  },
  right: {
    label: "Desarrollos",
    kicker: "Proyectos para invertir con confianza",
    to: "/desarrollos",
    title: ["PROYECTOS PARA", "INVERTIR", "CON CONFIANZA"],
    text: "Desarrollos inmobiliarios en preventa y venta, pensados para crecer en el tiempo.",
    cta: "Ver obras",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=70",
    brochure: "/pdf/MOLCA-Constructora_2026_low.pdf",
  },
};

const headline = ["CONSTRUIMOS", "CON VISIÓN", "Y DESARROLLAMOS", "FUTURO"];
const intro =
  "Empresa especializada en proyectos comerciales y residenciales que combinan calidad constructiva, diseño funcional y una visión integral del entorno. Cuidamos cada detalle, desde la ingeniería inicial hasta la experiencia final.";

const LoaderUI = () => {
  const counter = useMotionValue(0);
  const label = useTransform(counter, (value) =>
    String(Math.round(value)).padStart(3, "0"),
  );
  const bar = useTransform(counter, (value) => value / 100);
  useEffect(() => {
    const controls = animate(counter, 100, {
      duration: 3,
      ease: [0.65, 0, 0.35, 1],
    });
    return () => controls.stop();
  }, [counter]);

  return (
    <>
      <motion.img
        src={sections.left.img}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-[0.13] grayscale"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.13 }}
        transition={{ duration: 3, ease: easeOutBezier }}
      />
    </>
  );
};

const BlockReveal = ({ children, ready, delay, skip }) => (
  <span className="relative inline-block overflow-hidden align-top">
    <motion.span
      className="block"
      initial={skip ? false : { opacity: 0 }}
      animate={{ opacity: ready ? 1 : 0 }}
      transition={{ duration: 0, delay: delay + 0.45 }}
    >
      {children}
    </motion.span>
    {!skip && (
      <motion.span
        aria-hidden
        className="absolute inset-0 bg-white"
        initial={{ x: "-101%" }}
        animate={ready ? { x: ["-101%", "0%", "101%"] } : { x: "-101%" }}
        transition={{
          duration: 0.95,
          delay,
          times: [0, 0.5, 1],
          ease: easeInOutBezier,
        }}
      />
    )}
  </span>
);

const Panel = ({
  side,
  split,
  overlay,
  tint,
  shade,
  splitOpacity,
  detailOpacity,
  wipe,
  wipeText,
}) => {
  const section = sections[side];
  const reduceMotion = useReducedMotion();
  // Barrido blanco atado al scroll, igual al de los titulares de la intro (BlockReveal).
  const wipeX = useTransform(wipe, (value) => transform(value, [0, 0.5, 1], ["-101%", "0%", "101%"]));
  const wipeTextOpacity = useTransform(wipe, (value) => (value >= 0.5 ? 1 : 0));
  const paragraphX = useTransform(wipeText, (value) => transform(value, [0, 0.5, 1], ["-101%", "0%", "101%"]));
  const paragraphOpacity = useTransform(wipeText, (value) => (value >= 0.5 ? 1 : 0));
  const isLeft = side === "left";
  const detailY = useMap(detailOpacity, [0, 1], [40, 0]);
  const splitEvents = useEvents(splitOpacity);
  const detailEvents = useEvents(detailOpacity);
  const splitVisibility = useVisibility(splitOpacity);
  const detailVisibility = useVisibility(detailOpacity);

  const wrapX = useTransform(split, (position) =>
    isLeft ? `${position - 100}%` : `${position}%`,
  );
  const innerX = useTransform(split, (position) =>
    isLeft ? `${100 - position}%` : `${-position}%`,
  );

  return (
    <motion.div
      style={{ x: wrapX }}
      className="absolute inset-0 overflow-hidden md:will-change-transform"
    >
      <motion.div
        style={{ x: innerX }}
        className="absolute inset-0 md:will-change-transform"
      >
        <img
          src={section.img}
          alt=""
          className="h-full w-full object-cover grayscale brightness-90"
        />
        <motion.div style={{ opacity: tint }} className="absolute inset-0">
          <motion.div
            style={{ opacity: overlay }}
            className="absolute inset-0 bg-molca-dark"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-molca-dark/80 via-molca-dark/50 to-molca-dark/80" />
        </motion.div>
        <motion.div
          style={{ opacity: shade }}
          className="absolute inset-0 bg-black"
        />

        <motion.div
          style={{
            opacity: splitOpacity,
            pointerEvents: splitEvents,
            visibility: splitVisibility,
          }}
          className={`absolute inset-y-0 flex w-1/2 ${isLeft ? "left-0" : "right-0"}`}
        >
          <Link
            to={section.to}
            aria-label={`Entrar a ${section.label}`}
            className="group flex w-full flex-col items-center justify-center px-2 text-center focus:outline-none"
          >
            <h2 className="font-display text-[4.2vw] font-extrabold uppercase tracking-[0.02em] drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)] sm:text-[3.9vw]">
              <span className="relative inline-block overflow-hidden px-2 pb-1 align-top">
                <motion.span
                  style={{ opacity: reduceMotion ? 1 : wipeTextOpacity }}
                  className="block bg-gradient-to-r from-white from-60% to-[#3b6db4] bg-clip-text text-transparent"
                >
                  {section.label}
                </motion.span>
                {!reduceMotion && (
                  <motion.span aria-hidden style={{ x: wipeX }} className="absolute inset-0 bg-white" />
                )}
              </span>
            </h2>
            <span
              aria-hidden
              className="mt-3 h-1 w-12 bg-gradient-to-r from-molca-blue to-[#8fb0e8] transition-all duration-300 group-hover:w-28 sm:mt-5"
            />
            {/* Franja azul marino que se desvanece hacia los costados, con filos azules arriba y abajo, para que el texto se lea sobre la foto. */}
            <span className="relative mt-5 hidden max-w-md overflow-hidden sm:block">
                          <motion.p style={{ opacity: reduceMotion ? 1 : paragraphOpacity }} className="block bg-gradient-to-r from-transparent via-black/70 to-transparent px-10 py-4 text-base font-semibold uppercase leading-relaxed tracking-[0.16em] text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.85)] lg:text-lg">
              {section.kicker}
            </motion.p>
              {!reduceMotion && (
                <motion.span aria-hidden style={{ x: paragraphX }} className="absolute inset-0 bg-white" />
              )}
            </span>
          </Link>
        </motion.div>

        <motion.div
          style={{
            opacity: detailOpacity,
            y: detailY,
            pointerEvents: detailEvents,
            visibility: detailVisibility,
          }}
          className="absolute inset-0 flex items-center px-5 sm:px-8"
        >
          <div className="mx-auto w-full max-w-7xl [text-shadow:0_2px_18px_rgba(0,0,0,0.6)]">
            <p className="mb-4 flex items-center gap-4 text-sm font-extrabold uppercase tracking-[0.3em] text-[var(--hero-accent)] sm:mb-6 sm:text-xl">
              <span aria-hidden className="h-1 w-10 bg-[var(--hero-accent)]" />
              {section.label}
            </p>
            <h2 className="font-display text-[min(7.6vw,9vh,6rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.01em] text-white">
              {section.title.map((titleLine) => (
                <span key={titleLine} className="block">
                  {titleLine}
                </span>
              ))}
            </h2>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-white sm:mt-6 sm:text-xl">
              {section.text}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-9">
              <Link
                to={section.to}
                className="group inline-block focus:outline-none"
              >
                <CtaPill>{section.cta}</CtaPill>
              </Link>
              {section.brochure && (
                <a
                  href={section.brochure}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-block focus:outline-none"
                >
                  <CtaPill variant="secondary">Ver brochure</CtaPill>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export const Hero = () => {
  const reduce = useReducedMotion();
  const heroSectionRef = useRef(null);
  const { scrollYProgress: scrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end end"],
  });

  // loading → moving (el logo viaja a su lugar) → done
  const [stage, setStage] = useState(() =>
    introPlayed || reduce || window.location.hash ? "done" : "loading",
  );
  const skip = useRef(stage === "done").current;
  const ready = stage !== "loading";
  const done = stage === "done";

  useEffect(() => {
    if (skip) return;
    const html = document.documentElement;
    window.scrollTo(0, 0);
    html.style.overflow = "hidden";
    html.dataset.intro = "playing";
    window.lenisInstance?.stop();

    let alive = true;
    const minWait = new Promise((resolve) => setTimeout(resolve, 3200));
    const loadImage = (imageUrl) =>
      new Promise((resolve) => {
        const image = new Image();
        image.onload = image.onerror = resolve;
        image.src = imageUrl;
      });
    const images = Promise.race([
      Promise.all([sections.left.img, sections.right.img].map(loadImage)),
      new Promise((resolve) => setTimeout(resolve, 6000)),
    ]);
    Promise.all([minWait, images]).then(() => {
      if (alive) setStage("moving");
    });
    return () => {
      alive = false;
      unlockScroll();
    };
  }, [skip]);

  const finish = () => {
    introPlayed = true;
    setStage("done");
    unlockScroll();
  };
  useEffect(() => {
    if (stage !== "moving") return;
    const timeoutId = setTimeout(finish, 2600);
    return () => clearTimeout(timeoutId);
  }, [stage]);

  // Red de seguridad: si la intro quedó trabada en mobile, la cerramos igual.
  useEffect(() => {
    if (done) return;
    const safetyId = setTimeout(finish, 10000);
    return () => clearTimeout(safetyId);
  }, [done]);

  const split = useMap(
    scrollProgress,
    [0, 0.3, 0.46, 0.62, 0.78, 1],
    [50, 50, 100, 100, 0, 0],
  );
  const lineX = useTransform(split, (position) => `${position}vw`);

  const uiOpacity = useMap(scrollProgress, [0, 0.03, 0.09], [1, 1, 0]);
  const uiY = useMap(scrollProgress, [0, 0.09], [0, -50]);
  const uiEvents = useEvents(uiOpacity);

  const labels = useMap(scrollProgress, [0.05, 0.1, 0.27, 0.32], [0, 1, 1, 0]);
  const leftDetail = useMap(
    scrollProgress,
    [0.4, 0.46, 0.57, 0.62],
    [0, 1, 1, 0],
  );
  const rightDetail = useMap(scrollProgress, [0.72, 0.8, 1], [0, 1, 1]);
  const leftOverlay = useMap(scrollProgress, [0.3, 0.46], [0, 0.35]);
  const rightOverlay = useMap(scrollProgress, [0.62, 0.8], [0, 0.35]);
  const colorStops = [0.04, 0.1, 0.3, 0.42, 0.62, 0.74];
  const tint = useMap(scrollProgress, colorStops, [1, 0, 0, 1, 1, 0]);
  const shade = useMap(scrollProgress, colorStops, [0, 0.4, 0.4, 0, 0, 0.4]);
  const accentColor = useTransform(tint, [0, 1], ["#ffffff", "#7aa6e6"]);
  const buttonFillColor = useTransform(tint, [0, 1], ["#3f3f46", "#3b6db4"]);
  const scrollHintOpacity = useMap(scrollProgress, [0.9, 0.97], [1, 0]);

  // El barrido de cada título cruza al entrar a la vista dividida; el de Desarrollos va un poco después.
  const wipeLeft = useMap(scrollProgress, [0.06, 0.14], [0, 1]);
  const wipeRight = useMap(scrollProgress, [0.08, 0.16], [0, 1]);

  // El párrafo cruza un instante después que su título.
  const wipeLeftText = useMap(scrollProgress, [0.09, 0.17], [0, 1]);
  const wipeRightText = useMap(scrollProgress, [0.11, 0.19], [0, 1]);

  const barOpacity = useMap(scrollProgress, [0.08, 0.16], [0, 1]);
  const fill1 = useMap(scrollProgress, [0.3, 0.62], [0, 1]);
  const fill2 = useMap(scrollProgress, [0.62, 1], [0, 1]);

  const rise = (delay) => ({
    initial: skip ? false : { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 0.9, delay, ease: easeOutBezier },
  });

  return (
    <motion.section
      ref={heroSectionRef}
      style={{
        "--hero-accent": accentColor,
        "--hero-button-fill": buttonFillColor,
      }}
      className="relative h-[600vh] bg-molca-dark text-white"
    >
      <div className="sticky top-0 h-screen h-[100svh] w-full overflow-hidden">
        <Panel
          side="left"
          split={split}
          overlay={leftOverlay}
          tint={tint}
          shade={shade}
          splitOpacity={labels}
          detailOpacity={leftDetail}
          wipe={wipeLeft}
          wipeText={wipeLeftText}
        />
        <Panel
          side="right"
          split={split}
          overlay={rightOverlay}
          tint={tint}
          shade={shade}
          splitOpacity={labels}
          detailOpacity={rightDetail}
          wipe={wipeRight}
          wipeText={wipeRightText}
        />

        <motion.div
          style={{ x: lineX, opacity: labels }}
          className="pointer-events-none absolute inset-y-0 left-0 w-px bg-white/30 will-change-transform"
        />

        <motion.div
          style={{ opacity: uiOpacity, y: uiY, pointerEvents: uiEvents }}
          className="absolute inset-0 z-10 flex flex-col px-5 pb-5 pt-20 sm:px-6 sm:pb-6 sm:pt-24"
        >
          <div className="flex flex-1 flex-col justify-between gap-8 pb-6 md:flex-row md:pb-10">
            <div className="relative flex items-start justify-between self-start md:block md:w-1/2">
              <div style={{ opacity: done ? 1 : 0 }}>
                <Wordmark className={wordmarkFinalSize} />
              </div>
            </div>

            <div className="md:w-1/2 md:self-end">
              <h1 className="font-display text-[7.4vw] font-extrabold uppercase leading-[1.04] tracking-[-0.02em] [text-shadow:0_2px_20px_rgba(0,0,0,0.35)] md:text-[3.7vw]">
                {headline.map((headlineLine, lineIndex) => (
                  <div key={headlineLine}>
                    <BlockReveal
                      ready={ready}
                      skip={skip}
                      delay={0.75 + lineIndex * 0.14}
                    >
                      {headlineLine}
                    </BlockReveal>
                  </div>
                ))}
              </h1>
              <motion.div
                {...rise(1.3)}
                className="mt-6 max-w-xl sm:mt-9 md:mt-14"
              >
                <p className="text-sm font-medium leading-[1.55] text-white [text-shadow:0_1px_14px_rgba(0,0,0,0.7)] sm:text-[17px] sm:leading-[1.65] md:text-lg">
                  {intro}
                </p>
                <p className="mt-5 flex items-center gap-4 sm:mt-8 text-xs font-extrabold uppercase tracking-[0.3em] text-white md:text-base">
                  <span
                    aria-hidden
                    className="h-1 w-8 bg-[var(--hero-accent)]"
                  />
                  Salta, Argentina
                </p>
              </motion.div>
            </div>
          </div>

          <motion.div
            className="h-px w-full origin-left bg-white"
            initial={skip ? false : { scaleX: 0 }}
            animate={{ scaleX: ready ? 1 : 0 }}
            transition={{ duration: 1.3, delay: 0.95, ease: easeInOutBezier }}
          />
        </motion.div>

        <motion.div
          aria-hidden
          style={{ opacity: scrollHintOpacity }}
          className="pointer-events-none absolute left-2.5 top-1/2 z-20 hidden -translate-y-1/2 sm:block lg:left-4"
        >
          <motion.div
            {...rise(1.6)}
            className="flex flex-col items-center gap-3"
          >
            <span className="rotate-180 text-[20px] font-extrabold uppercase tracking-[0.4em] text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.9)] [writing-mode:vertical-rl]">
              Deslizá
            </span>
            <motion.span
              animate={reduce ? undefined : { y: [0, 18, 0] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-[var(--hero-accent)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
            >
              <ArrowDown strokeWidth={3.5} className="h-10 w-10" />
            </motion.span>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: barOpacity }}
          className="pointer-events-none absolute inset-x-5 bottom-6 z-20 grid grid-cols-2 gap-5 sm:inset-x-8"
        >
          {[
            { label: "Constructora", fill: fill1 },
            { label: "Desarrollos", fill: fill2 },
          ].map((progressBar) => (
            <div key={progressBar.label}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-white">
                {progressBar.label}
              </p>
              <div className="h-1 w-full bg-white/25">
                <motion.div
                  style={{ scaleX: progressBar.fill }}
                  className="h-1 origin-left bg-[var(--hero-accent)]"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {!done &&
        createPortal(
          <>
            <motion.div
              aria-hidden
              className="fixed inset-0 z-[100] bg-molca-dark"
              initial={{ opacity: 1 }}
              animate={{ opacity: stage === "loading" ? 1 : 0 }}
              transition={{ duration: 1, delay: 0.1, ease: "easeInOut" }}
              style={{ pointerEvents: stage === "loading" ? "auto" : "none" }}
            >
              <LoaderUI />
            </motion.div>
            <div
              className={`pointer-events-none fixed inset-0 z-[101] flex ${
                stage === "loading"
                  ? "items-center justify-center"
                  : "items-start justify-start px-5 pb-5 pt-20 sm:px-6 sm:pb-6 sm:pt-24"
              }`}
            >
              <motion.div
                layout
                transition={{ duration: 1.1, ease: easeInOutBezier }}
                onLayoutAnimationComplete={() => stage === "moving" && finish()}
              >
                <Wordmark
                  build
                  className={
                    stage === "loading" ? wordmarkLoaderSize : wordmarkFinalSize
                  }
                />
              </motion.div>
            </div>
          </>,
          document.body,
        )}
    </motion.section>
  );
};

export default Hero;
