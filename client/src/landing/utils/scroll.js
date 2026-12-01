// Scroll suave centralizado: usa window.lenis si existe y
// hace fallback a window.scrollTo cuando no (patrón único del repo).
//
// target: selector "#id", elemento DOM, o "top" para ir al inicio de la página.
// options: offset (px de ajuste), duration (s, solo lenis), immediate, delay (ms).
export const scrollTo = (
  target,
  { offset = 0, duration = 0.8, immediate = false, delay = 0 } = {},
) => {
  const run = () => {
    // Caso especial: scroll al tope de la página (sin elemento)
    if (target === "top") {
      if (window.lenis) {
        window.lenis.scrollTo(0, { immediate });
      } else {
        window.scrollTo({ top: 0, behavior: immediate ? "instant" : "smooth" });
      }
      return;
    }

    const el =
      typeof target === "string" ? document.querySelector(target) : target;
    if (!el) return;

    if (window.lenis) {
      window.lenis.scrollTo(el, { offset, duration, immediate });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: immediate ? "instant" : "smooth" });
    }
  };

  if (delay > 0) {
    setTimeout(run, delay);
  } else {
    run();
  }
};