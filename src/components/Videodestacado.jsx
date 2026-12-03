import { useEffect, useRef, useState } from "react"

// Cuanto antes de entrar en pantalla se empieza a descargar el clip. Con 300px
// el video arrancaba cuando el dedo ya estaba encima y se veia el cuadro gris.
const MARGEN_DESCARGA = '1200px 0px'

// Clip corto en bucle (reemplazo de los GIF). El poster se ve desde el primer
// pintado; el video se descarga antes de llegar y solo se reproduce cuando de
// verdad esta en pantalla (si no, sonarian 6 clips a la vez y el celular sufre).
const Videodestacado = ({ src, poster }) => {

  const videoRef = useRef(null)
  const [cerca, setCerca] = useState(false)
  const [visible, setVisible] = useState(false)
  const [sinMovimiento] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

  // 1) Descarga: con margen grande, para que llegue listo.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!('IntersectionObserver' in window)) {
      setCerca(true)
      return
    }
    const observer = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setCerca(true)
        observer.disconnect()      // ya tiene src, no hay nada mas que vigilar
      }
    }, { rootMargin: MARGEN_DESCARGA })

    // Los clips no le pelean el ancho de banda a la foto principal de la ficha:
    // se empiezan a vigilar cuando la pagina ya termino de cargar.
    let cancelado = false
    const empezar = () => { if (!cancelado) observer.observe(video) }
    if (document.readyState === 'complete') empezar()
    else window.addEventListener('load', empezar, { once: true })

    return () => {
      cancelado = true
      window.removeEventListener('load', empezar)
      observer.disconnect()
    }
  }, [])

  // 2) Reproduccion: sin margen, solo lo que se ve.
  useEffect(() => {
    const video = videoRef.current
    if (!video || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entrada]) => setVisible(entrada.isIntersecting)
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || sinMovimiento) return
    if (cerca && visible) video.play().catch(() => {})
    else video.pause()
  }, [cerca, visible, sinMovimiento])

  // Ojo con el preload: con "none" el navegador no baja nada aunque el src ya
  // este puesto, y el clip volveria a empezar a cargar al entrar en pantalla.
  // A quien pidio "reducir movimiento" no le gastamos datos: solo los metadatos,
  // el clip se baja cuando le de play.
  return (
    <video
      ref={videoRef}
      src={cerca ? src : undefined}
      poster={poster}
      controls={sinMovimiento}
      muted
      loop
      playsInline
      preload={cerca ? (sinMovimiento ? 'metadata' : 'auto') : 'none'}
      aria-hidden={!sinMovimiento}
    />
  )
}

export default Videodestacado
