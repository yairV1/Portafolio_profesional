import { useEffect, useState } from 'react'
import { zones } from '../data/content'
import { getLenis } from '../lib/lenisSingleton'

// línea de activación: sección considerada "activa" es la última (en orden
// de documento) cuyo borde superior ya cruzó este % de la altura del viewport
const ACTIVE_LINE_RATIO = 0.5

export default function Checkpoints() {
  const [active, setActive] = useState('z01')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const els = zones.map((z) => document.getElementById(z.id)).filter(Boolean)
    if (!els.length) return

    const pickActive = () => {
      const lineY = window.innerHeight * ACTIVE_LINE_RATIO
      let current = els[0].id
      for (const el of els) {
        if (el.getBoundingClientRect().top <= lineY) current = el.id
      }
      setActive((prev) => (prev === current ? prev : current))
    }

    pickActive()
    window.addEventListener('resize', pickActive)

    // usa el evento de scroll de Lenis (misma fuente que el resto del sitio)
    // en vez de 'scroll' nativo: Lenis emite en cada tick de su propio rAF,
    // mientras que el evento nativo puede llegar coalescido/más espaciado
    // por el navegador durante scroll inercial, lo que hacía sentir atrasado
    // el indicador respecto al contenido que ya se ve en pantalla
    const lenis = getLenis()
    if (lenis) {
      lenis.on('scroll', pickActive)
    } else {
      window.addEventListener('scroll', pickActive, { passive: true })
    }

    return () => {
      window.removeEventListener('resize', pickActive)
      if (lenis) lenis.off('scroll', pickActive)
      else window.removeEventListener('scroll', pickActive)
    }
  }, [])

  // progreso de scroll para el indicador móvil — el nav lateral se oculta
  // bajo 780px (poco espacio, gestos táctiles), esto lo reemplaza sin
  // competir por espacio en pantalla
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const activeZone = zones.find((z) => z.id === active) || zones[0]

  return (
    <>
      <nav className="checkpoints" aria-label="Zonas del portafolio">
        {zones.map((z) => (
          <a
            key={z.id}
            href={`#${z.id}`}
            className={`cp${active === z.id ? ' on' : ''}`}
            aria-label={`${z.code} ${z.name}`}
            aria-current={active === z.id ? 'true' : undefined}
          >
            <span className="cp-core" />
            <span className="cp-text">
              {z.name}
            </span>
          </a>
        ))}
      </nav>

      <nav className="mobile-nav" aria-label="Navegación del portafolio">
        <div className="mobile-nav-row">
          <span className="mobile-nav-label">{activeZone.name}</span>
          <div className="mobile-nav-links">
            <a href="#z04" aria-current={active === 'z04' ? 'location' : undefined}>Proyectos</a>
            <a href="#z06" aria-current={active === 'z06' ? 'location' : undefined}>Contacto</a>
          </div>
        </div>
        <div className="mobile-nav-track" aria-hidden="true">
          <div className="mobile-nav-fill" style={{ width: `${progress * 100}%` }} />
        </div>
      </nav>
    </>
  )
}
