import { useMemo, useState, useEffect, useLayoutEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../components/Reveal'
import { FileCard } from '../sections/Zones'
import { expedientes } from '../data/content'

const hasLink = (url) => Boolean(url) && url !== '#'
const normalizeSearch = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export default function Archive() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('Todos')
  const [searchParams, setSearchParams] = useSearchParams()
  const open = expedientes.find((p) => p.slug === searchParams.get('p'))
  const dialogRef = useRef(null)
  const searchRef = useRef(null)
  const reduce = useReducedMotion()

  const cats = useMemo(() => ['Todos', ...new Set(expedientes.map((p) => p.categoria))], [])

  const list = useMemo(() => {
    const terms = normalizeSearch(q).trim().split(/\s+/).filter(Boolean)
    return expedientes.filter((p) => {
      if (cat !== 'Todos' && p.categoria !== cat) return false
      const content = normalizeSearch([p.nombre, p.categoria, p.resumen, p.resultado, ...p.stack].join(' '))
      return terms.every((term) => content.includes(term))
    })
  }, [q, cat])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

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

  function selectProject(project) {
    const params = new URLSearchParams(searchParams)
    if (project) params.set('p', project.slug)
    else params.delete('p')
    setSearchParams(params, { replace: true })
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
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
          <input
            type="search"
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
              <FileCard p={p} onOpen={() => selectProject(p)} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>Sin resultados para esa búsqueda</p>
          <button className="btn btn-ghost" onClick={() => {
            setQ('')
            setCat('Todos')
            searchRef.current?.focus()
          }}>Limpiar filtros</button>
        </div>
      )}

      {open && (
        <dialog
          ref={dialogRef}
          className="sheet"
          aria-labelledby="project-sheet-title"
          onCancel={(event) => {
            event.preventDefault()
            selectProject(null)
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) selectProject(null)
          }}
        >
          <motion.div
            className="sheet-body"
            data-lenis-prevent
            initial={reduce ? false : { y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <button className="sheet-close" onClick={() => selectProject(null)} aria-label="Cerrar">
              ✕
            </button>
            <span className="zone-tag">
              <i />
              <b>{open.anio}</b> {open.categoria}
            </span>
            <h3 id="project-sheet-title">{open.nombre}</h3>
            <p className="lede">{open.resumen}</p>

            {open.imagen && (
              <img key={open.slug} className="sheet-preview" src={open.imagen} alt={`Captura de pantalla de ${open.nombre}`}
                onError={(event) => { event.currentTarget.hidden = true }} />
            )}

            <div className="file-tags sheet-tags">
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

            {(open.evidencia || hasLink(open.demo) || hasLink(open.repo)) && (
              <div className="sheet-links">
                {open.evidencia && <Link className="btn btn-solid" to={open.evidencia.ruta}>{open.evidencia.etiqueta} ↗</Link>}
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
