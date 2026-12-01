import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// --- Componente: Carrusel Centrado (Cover Flow) ---
export const ProjectCarousel = ({ images, children }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCarouselVisible, setIsCarouselVisible] = useState(false);
  const carouselRef = useRef(null);

  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsCarouselVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!images || images.length === 0 || !isCarouselVisible) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images, isCarouselVisible]);

  if (!images || images.length === 0) return null;

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % images.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="project-detail-carousel" ref={carouselRef}>
      <button className="pd-nav-btn prev" onClick={handlePrev}>
        <ChevronLeft size={24} />
      </button>
      <div className="pd-carousel-track">
        {images.map((src, index) => {
          let position = "hidden";
          if (index === activeIndex) position = "active";
          else if (index === (activeIndex - 1 + images.length) % images.length)
            position = "prev";
          else if (index === (activeIndex + 1) % images.length)
            position = "next";

          return (
            <div
              key={index}
              className={`pd-slide ${position}`}
              onClick={() => setActiveIndex(index)}
            >
              <img
                src={src}
                alt={`Slide ${index}`}
                loading="lazy"
                decoding="async"
              />
            </div>
          );
        })}
      </div>
      <button className="pd-nav-btn next" onClick={handleNext}>
        <ChevronRight size={24} />
      </button>
      {children}
    </div>
  );
};

export default ProjectCarousel;