import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getResizedImageUrl } from '../../landing/utils/cloudinary'

const maxVisibleOffset = 3
// Se renderiza un anillo extra (invisible) para que al avanzar la tarjeta ya esté cargada
const maxRenderedOffset = maxVisibleOffset + 1
const priorityOffset = 2
const swipeThreshold = 60
const entranceStagger = 0.09
const entranceSettleMs = 1600
const imagesReadyFallbackMs = 3000
const imageWidths = [480, 800, 1200]
const imageSizes = '(min-width: 1024px) 480px, (min-width: 640px) 370px, 270px'
const springTransition = { type: 'spring', stiffness: 300, damping: 32, mass: 0.8 }

const getCircularOffset = (index, activeIndex, total) => {
  let offset = index - activeIndex
  if (offset > total / 2) offset -= total
  if (offset < -total / 2) offset += total
  return offset
}

const buildImageSrcSet = (imageUrl) =>
  imageWidths.map((width) => `${getResizedImageUrl(imageUrl, width)} ${width}w`).join(', ')

const CoverflowItem = ({ project, offset, onSelect, onImageLoaded, reduceMotion, hasEntered, isSettled }) => {
  const absoluteOffset = Math.abs(offset)
  const isActive = offset === 0
  const isVisible = absoluteOffset <= maxVisibleOffset

  if (absoluteOffset > maxRenderedOffset) return null

  const handleImageRef = (imageElement) => {
    if (imageElement?.complete && imageElement.naturalWidth > 0) onImageLoaded(project.id)
  }

  const transition = reduceMotion || !isVisible
    ? { duration: 0 }
    : { ...springTransition, delay: isSettled ? 0 : absoluteOffset * entranceStagger }

  return (
    <motion.li
      className="absolute inset-0 m-auto h-[calc(100%-2rem)] w-[270px] list-none sm:w-[370px] lg:w-[480px]"
      style={{
        transformPerspective: 900,
        pointerEvents: isVisible ? 'auto' : 'none',
        willChange: 'transform, opacity',
      }}
      initial={false}
      animate={
        hasEntered
          ? {
              x: `${offset * 62}%`,
              z: -absoluteOffset * 120,
              rotateY: Math.max(-1, Math.min(1, -offset)) * (isActive ? 0 : 42),
              scale: 1 - Math.min(absoluteOffset, 3) * 0.1,
              opacity: isVisible ? 1 - absoluteOffset * 0.18 : 0,
              zIndex: 100 - absoluteOffset,
            }
          : { x: '0%', z: -400, rotateY: 0, scale: 0.5, opacity: 0, zIndex: 100 - absoluteOffset }
      }
      transition={transition}
    >
      <button
        type="button"
        onClick={() => onSelect()}
        aria-label={`Ver ${project.titulo}`}
        aria-current={isActive}
        className="group relative block h-full w-full overflow-hidden rounded-xl bg-molca-dark shadow-[0_12px_24px_rgba(13,47,73,0.3)] focus:outline-none focus-visible:ring-4 focus-visible:ring-molca-secondary"
      >
        <img
          ref={handleImageRef}
          src={getResizedImageUrl(project.imagen, 800)}
          srcSet={buildImageSrcSet(project.imagen)}
          sizes={imageSizes}
          alt={project.titulo}
          draggable={false}
          loading="eager"
          fetchPriority={isActive ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => onImageLoaded(project.id)}
          onError={() => onImageLoaded(project.id)}
          className="h-full w-full select-none object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-molca-dark/90 via-molca-dark/10 to-transparent" />
        <div
          className={`absolute inset-x-0 bottom-0 p-5 text-left text-white transition-opacity duration-500 sm:p-8 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="mb-3 inline-block rounded-full bg-molca-blue px-3 py-1 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:py-1.5 sm:text-sm">
            Entregado {project.anio}
          </span>
          <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">{project.titulo}</h3>
          <p className="mt-1 text-sm font-medium text-white sm:text-base lg:text-lg">{project.ciudad}</p>
        </div>
      </button>
    </motion.li>
  )
}

export const CoverflowCarousel = ({ projects, dark = false }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-120px' })
  const [areImagesReady, setAreImagesReady] = useState(false)
  const [isSettled, setIsSettled] = useState(false)
  const loadedImageIdsRef = useRef(new Set())
  const total = projects.length
  const hasEntered = isInView && areImagesReady
  // Cantidad de imágenes que deben estar cargadas antes de animar la entrada
  const requiredLoadedImages = Math.min(total, priorityOffset * 2 + 1)

  const handleImageLoaded = (projectId) => {
    const loadedImageIds = loadedImageIdsRef.current
    if (loadedImageIds.has(projectId)) return
    loadedImageIds.add(projectId)
    if (loadedImageIds.size >= requiredLoadedImages) setAreImagesReady(true)
  }

  // Si alguna imagen tarda demasiado, se anima igual para no dejar la sección vacía
  useEffect(() => {
    if (!isInView) return undefined
    const timeoutId = setTimeout(() => setAreImagesReady(true), imagesReadyFallbackMs)
    return () => clearTimeout(timeoutId)
  }, [isInView])

  useEffect(() => {
    if (!hasEntered) return undefined
    const timeoutId = setTimeout(() => setIsSettled(true), entranceSettleMs)
    return () => clearTimeout(timeoutId)
  }, [hasEntered])

  // Con la entrada terminada, se descargan y decodifican las imágenes restantes en segundo plano
  // (mismo srcset/sizes que el <img>, así el navegador reutiliza la descarga). Así, al pasar de
  // foto, la tarjeta que aparece ya está lista y no hay que decodificar durante la animación.
  useEffect(() => {
    if (!isSettled) return undefined
    let isCancelled = false
    const prefetchImages = () => {
      projects.forEach((project) => {
        if (isCancelled) return
        const prefetchedImage = new Image()
        prefetchedImage.sizes = imageSizes
        prefetchedImage.srcset = buildImageSrcSet(project.imagen)
        prefetchedImage.src = getResizedImageUrl(project.imagen, 800)
        prefetchedImage.decode?.().catch(() => {})
      })
    }
    const idleCallback = window.requestIdleCallback
    const handleId = idleCallback ? idleCallback(prefetchImages) : setTimeout(prefetchImages, 200)
    return () => {
      isCancelled = true
      if (idleCallback) window.cancelIdleCallback(handleId)
      else clearTimeout(handleId)
    }
  }, [isSettled, projects])

  const goTo = (index) => setActiveIndex(((index % total) + total) % total)
  const goNext = () => goTo(activeIndex + 1)
  const goPrev = () => goTo(activeIndex - 1)

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -swipeThreshold) goNext()
    else if (info.offset.x > swipeThreshold) goPrev()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') goNext()
    if (event.key === 'ArrowLeft') goPrev()
  }

  if (total === 0) return null

  return (
    <div
      ref={containerRef}
      className="relative"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Proyectos terminados"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="relative overflow-hidden">
        <motion.ul
          className="relative m-0 h-[410px] cursor-grab touch-pan-y overflow-hidden p-0 active:cursor-grabbing sm:h-[500px] lg:h-[min(570px,calc(100svh-250px))] lg:min-h-[430px]"
          style={{ perspective: 1200 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
        >
          {projects.map((project, index) => (
            <CoverflowItem
              key={project.id}
              project={project}
              offset={getCircularOffset(index, activeIndex, total)}
              onSelect={() => goTo(index)}
              onImageLoaded={handleImageLoaded}
              reduceMotion={reduceMotion}
              hasEntered={hasEntered}
              isSettled={isSettled}
            />
          ))}
        </motion.ul>
        {/* Degradados de borde: reemplazan al mask-image, que obligaba a recomponer todo en cada frame */}
        <div className={`pointer-events-none absolute inset-y-0 left-0 z-[200] w-[18%] bg-gradient-to-r ${dark ? 'from-molca-dark' : 'from-molca-light'} to-transparent`} />
        <div className={`pointer-events-none absolute inset-y-0 right-0 z-[200] w-[18%] bg-gradient-to-l ${dark ? 'from-molca-dark' : 'from-molca-light'} to-transparent`} />
      </div>

      <div className="mt-6 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Proyecto anterior"
          className={`rounded-full border p-3 transition focus-visible:ring-4 focus-visible:ring-molca-secondary sm:p-4 ${dark ? 'border-white/30 text-white hover:bg-molca-blue' : 'border-molca-dark/30 text-molca-dark hover:bg-molca-dark hover:text-white'}`}
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ir a ${project.titulo}`}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                index === activeIndex
                  ? `w-8 ${dark ? 'bg-molca-blue' : 'bg-molca-dark'}`
                  : `w-2 ${dark ? 'bg-white/25' : 'bg-molca-dark/25'}`
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={goNext}
          aria-label="Proyecto siguiente"
          className={`rounded-full border p-3 transition focus-visible:ring-4 focus-visible:ring-molca-secondary sm:p-4 ${dark ? 'border-white/30 text-white hover:bg-molca-blue' : 'border-molca-dark/30 text-molca-dark hover:bg-molca-dark hover:text-white'}`}
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  )
}

export default CoverflowCarousel
