import { useMemo, useState, useEffect, useLayoutEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { FileCard } from '../sections/Zones'
import { expedientes } from '../data/content'

const hasLink = (url) => Boolean(url) && url !== '#'

export default function Archive() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('Todos')
  const [open, setOpen] = useState(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const dialogRef = useRef(null)
  const searchRef = useRef(null)
  const reduce = useReducedMotion()

  const cats = useMemo(() => ['Todos', ...new Set(expedientes.map((p) => p.categoria))], [])

  const list = useMemo(() => {
    const t = q.trim().toLowerCase()
    return expedientes.filter((p) => {
      const okCat = cat === 'Todos' || p.categoria === cat
      const okQ =
        !t ||
        p.nombre.toLowerCase().includes(t) ||
        p.resumen.toLowerCase().includes(t) ||
        p.stack.join(' ').toLowerCase().includes(t)
      return okCat && okQ
    })
  }, [q, cat])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // deep-link desde las tarjetas destacadas de la home (/expedientes?p=slug):
  // abre directo el expediente correspondiente en vez de dejar que el
  // visitante lo busque de nuevo en la grilla completa
  useEffect(() => {
    const slug = searchParams.get('p')
    setOpen(expedientes.find((p) => p.slug === slug) ?? null)
  }, [searchParams])

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const previousFocus = document.activeElement
    dialog.showModal()
    dialog.querySelector('.sheet-close')?.focus({ preventScroll: true })
    return () => {
      dialog.close()
      if (previousFocus instanceof HTMLElement && previousFocus !== document.body && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true })
      } else {
        searchRef.current?.focus({ preventScroll: true })
      }
    }
  }, [open])

  function closeSheet() {
    setOpen(null)
    if (searchParams.has('p')) {
      const params = new URLSearchParams(searchParams)
      params.delete('p')
      setSearchParams(params, { replace: true })
    }
  }

  return (
    <div className="archive">
      <Link to="/" className="back" data-cursor>
        ← Volver a recepción
      </Link>

      <Reveal from="mask">
        <span className="zone-tag">
          <i />
          <b>ARCHIVO</b> Expedientes completos
        </span>
        <h1 className="zt">Archivo de <em>proyectos</em></h1>
      </Reveal>

      <div className="filters">
        <div className="search">
          <span>BUSCAR</span>
          <input
            ref={searchRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nombre, tecnología o descripción..."
            aria-label="Buscar expedientes"
          />
        </div>
        <div className="chips">
          {cats.map((c) => (
            <button key={c} className={`chip${cat === c ? ' on' : ''}`} onClick={() => setCat(c)} aria-pressed={cat === c} data-cursor>
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="count" role="status">
        {list.length} {list.length === 1 ? 'expediente' : 'expedientes'}
      </p>

      {list.length ? (
        <div className="archive-grid">
          {list.map((p, i) => (
            <Reveal key={p.slug} from="up" delay={Math.min(i, 6) * 0.06}>
              <FileCard p={p} onOpen={() => setOpen(p)} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="empty">Sin resultados para esa búsqueda</p>
      )}

      {open && (
        <dialog
          ref={dialogRef}
          className="sheet"
          aria-labelledby="project-sheet-title"
          onCancel={(event) => {
            event.preventDefault()
            closeSheet()
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeSheet()
          }}
        >
          <motion.div
            className="sheet-body"
            data-lenis-prevent
            initial={reduce ? false : { y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <button className="sheet-close" onClick={closeSheet} aria-label="Cerrar">
              ✕
            </button>
            <span className="zone-tag">
              <i />
              <b>{open.anio}</b> {open.categoria}
            </span>
            <h3 id="project-sheet-title">{open.nombre}</h3>
            <p className="lede">{open.resumen}</p>

            <div className="file-tags" style={{ marginTop: 18 }}>
              {open.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>

            {open.problema && (
              <div className="sheet-problema">
                <h5>Problema</h5>
                <p>{open.problema}</p>
              </div>
            )}

            {open.resultado && (
              <div className="sheet-problema">
                <h5>Qué permite hacer</h5>
                <p>{open.resultado}</p>
              </div>
            )}

            <div className="sheet-cols">
              <div>
                <h5>Arquitectura</h5>
                <ul>
                  {open.arquitectura.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h5>Aprendizajes</h5>
                <ul>
                  {open.aprendizajes.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>

            {(hasLink(open.demo) || hasLink(open.repo)) && (
              <div className="sheet-links">
                {hasLink(open.demo) && (
                  <a className="btn btn-solid" href={open.demo} target="_blank" rel="noreferrer" data-cursor>
                    Ver demo ↗
                  </a>
                )}
                {hasLink(open.repo) && (
                  <a className="btn btn-ghost" href={open.repo} target="_blank" rel="noreferrer" data-cursor>
                    Código en GitHub
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </dialog>
      )}
    </div>
  )
}
