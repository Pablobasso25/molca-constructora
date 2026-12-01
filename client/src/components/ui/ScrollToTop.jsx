import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation()

  // Sin ancla vuelve arriba; con ancla (p. ej. /#nosotros) va a esa sección.
  useLayoutEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    const top = target ? target.getBoundingClientRect().top + window.scrollY : 0
    if (window.lenisInstance) {
      window.lenisInstance.resize()
      window.lenisInstance.scrollTo(top, { immediate: true, force: true })
    }
    window.scrollTo(0, top)
  }, [pathname, hash, key])

  return null
}

export default ScrollToTop
