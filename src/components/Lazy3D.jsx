import { Suspense, createContext, lazy, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { identity } from '../data/content'
import { ANCHOR_IDS, flipCard, waveRobot } from '../lib/stage3d'
import ErrorBoundary from './ErrorBoundary'

const Scene3D = lazy(() => import('../three/Scene3D'))
const StageReady = createContext(false)

const onActivate = (action) => (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    action()
  }
}

function SceneFailed({ onUnavailable }) {
  useEffect(onUnavailable, [onUnavailable])
  return null
}

export function Stage3D({ children }) {
  const wrapRef = useRef(null)
  const [status, setStatus] = useState('waiting')

  useEffect(() => {
    let idle
    let timer
    const frame = requestAnimationFrame(() => {
      const start = () => setStatus('loading')
      if (typeof window.requestIdleCallback === 'function') {
        idle = window.requestIdleCallback(start, { timeout: 1500 })
      } else {
        timer = window.setTimeout(start, 0)
      }
    })
    return () => {
      cancelAnimationFrame(frame)
      if (idle !== undefined) window.cancelIdleCallback(idle)
      window.clearTimeout(timer)
    }
  }, [])

  const ready = status === 'ready'
  const active = status === 'loading' || ready
  const onReady = useCallback(() => setStatus('ready'), [])
  const onUnavailable = useCallback(() => setStatus('unavailable'), [])

  return (
    <div
      className="stage3d"
      ref={wrapRef}
      data-ready={ready || undefined}
      data-unavailable={status === 'unavailable' || undefined}
    >
      <StageReady.Provider value={ready}>{children}</StageReady.Provider>
      {active && (
        <ErrorBoundary fallback={<SceneFailed onUnavailable={onUnavailable} />}>
          <Suspense fallback={null}>
            <Scene3D wrapRef={wrapRef} onReady={onReady} onUnavailable={onUnavailable} />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  )
}

export function LanyardAnchor() {
  const ready = useContext(StageReady)
  return (
    <div
      id={ANCHOR_IDS.lanyard}
      className="lanyard-stage"
      role={ready ? 'button' : undefined}
      tabIndex={ready ? 0 : undefined}
      aria-label={ready ? 'Credencial de acceso. Presiona Enter para girarla y ver el reverso.' : undefined}
      onKeyDown={ready ? onActivate(flipCard) : undefined}
    >
      {ready ? (
        <span className="drag-hint">Arrastra la credencial · toca para girarla</span>
      ) : (
        <div className="lanyard-static" aria-hidden="true">
          <img src={identity.foto} alt="" decoding="async" width="240" height="300" />
          <span>Credencial de acceso</span>
          <strong>{identity.nombre} {identity.apellido}</strong>
          <small>{identity.rol}</small>
        </div>
      )}
    </div>
  )
}

export function GuideAnchor() {
  const ready = useContext(StageReady)
  return (
    <div
      id={ANCHOR_IDS.guide}
      className="guide-stage"
      role={ready ? 'button' : undefined}
      tabIndex={ready ? 0 : undefined}
      aria-label={ready ? 'Robot guía. Haz clic para saludar.' : undefined}
      onClick={ready ? waveRobot : undefined}
      onKeyDown={ready ? onActivate(waveRobot) : undefined}
      aria-hidden={ready ? undefined : true}
    />
  )
}
