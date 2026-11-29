import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { expedientes } from '../data/content'

const steps = [
  ['Acceso y panel', 'El repositorio documenta el acceso y el panel entre los módulos migrados a Laravel.'],
  ['Matrículas y listados', 'El flujo de registro convive con los listados de estudiantes y personal administrativo.'],
  ['Gestión académica', 'La migración abarca materias y cursos. El repositorio documenta que las evaluaciones y los boletines siguen en PHP legado.'],
]

function SchoolCase({ project }) {
  return (
    <>
      <p className="evidence-intro">Proyecto de equipo para la administración académica del Colegio San Cristóbal.</p>
      <figure className="evidence-figure">
        <div className="evidence-image">
          <img src={project.imagen} alt="Portada pública del Sistema Escolar, con la presentación del colegio y un acceso a la plataforma" />
          <span className="evidence-marker evidence-marker-login" aria-hidden="true">1</span>
          <span className="evidence-marker evidence-marker-signup" aria-hidden="true">2</span>
        </div>
        <figcaption>
          <ol>
            <li><strong>Ingresar.</strong> Acceso a la plataforma académica.</li>
            <li><strong>Inscríbete ahora.</strong> Llamado a la inscripción en la portada pública.</li>
          </ol>
        </figcaption>
      </figure>
      <section className="evidence-section">
        <h2>El problema</h2>
        <p>{project.problema}</p>
      </section>
      <section className="evidence-section">
        <h2>Cómo se organizó la migración</h2>
        <p>El sistema original en PHP y la aplicación en Laravel comparten la base MySQL. Los módulos migrados se redirigen a Laravel, lo que permite reemplazar el sistema por partes.</p>
        <ol className="evidence-steps">
          {steps.map(([title, detail]) => (
            <li key={title}><h3>{title}</h3><p>{detail}</p></li>
          ))}
        </ol>
        <a className="btn btn-ghost" href={project.repo} target="_blank" rel="noreferrer">Ver documentación y código ↗</a>
      </section>
    </>
  )
}

function AppointmentDemo() {
  const [slot, setSlot] = useState('')
  const [result, setResult] = useState('')
  const [history, setHistory] = useState(false)

  function selectSlot(value) {
    setSlot(value)
    setResult('')
    setHistory(false)
  }

  return (
    <section className="evidence-demo glass">
      <h2>Agenda una cita de ejemplo</h2>
      <p>Simulación interactiva con datos ficticios. La cita solo existe durante este recorrido.</p>
      <div className="demo-patient"><strong>Luna</strong><span>Paciente de ejemplo · Perra · 4 años</span></div>
      <form onSubmit={(event) => {
        event.preventDefault()
        setResult(slot === '09:00' ? 'conflict' : 'booked')
      }}>
        <fieldset>
          <legend>Elige un horario</legend>
          {['09:00', '10:30'].map((time) => (
            <label key={time}><input type="radio" name="appointment" value={time}
              required checked={slot === time} onChange={() => selectSlot(time)} /> {time}</label>
          ))}
        </fieldset>
        <button className="btn btn-solid" type="submit">Comprobar horario</button>
      </form>
      <p className="demo-result" role="status">
        {result === 'conflict' && 'Ya hay una cita a las 09:00. Prueba con las 10:30.'}
        {result === 'booked' && 'Cita de ejemplo agendada a las 10:30.'}
      </p>
      {result === 'booked' && (
        <>
          <button className="btn btn-ghost" type="button" aria-expanded={history} aria-controls="example-history"
            onClick={() => setHistory(!history)}>{history ? 'Ocultar historial' : 'Consultar historial'}</button>
          <div id="example-history" hidden={!history} className="demo-history">
            <h3>Historial de Luna</h3>
            <p>Consulta anterior: control preventivo. Cita nueva: revisión general a las 10:30.</p>
          </div>
        </>
      )}
    </section>
  )
}

export default function ProjectEvidence() {
  const { slug } = useParams()
  const project = expedientes.find((item) => item.slug === slug && item.evidencia)
  useEffect(() => { window.scrollTo(0, 0) }, [slug])

  if (!project) return <Navigate to="/expedientes" replace />
  return (
    <main className="archive evidence-page">
      <Link className="back" to={`/expedientes?p=${project.slug}`}>← Volver al expediente</Link>
      <span className="zone-tag"><i />{project.evidencia.etiqueta}</span>
      <h1 className="zt">{project.nombre}</h1>
      <p className="lede">{project.resumen}</p>
      {slug === 'sistema-escolar' ? <SchoolCase project={project} /> : (
        <>
          <AppointmentDemo />
          <section className="evidence-section">
            <h2>Recorrido en video</h2>
            <video className="demo-video" controls playsInline preload="none" aria-label="Recorrido de la demo de VetWilling, sin audio">
              <source src={`${import.meta.env.BASE_URL}proyectos/vetwilling-recorrido.webm`} type="video/webm" />
            </video>
            <details className="demo-transcript">
              <summary>Leer el recorrido</summary>
              <ol>
                <li>Elegir el horario de las 09:00 para Luna, la paciente ficticia.</li>
                <li>El sistema indica que el horario ya está ocupado.</li>
                <li>Elegir las 10:30 y comprobar que la cita de ejemplo quedó agendada.</li>
                <li>Abrir el historial para ver la visita anterior y la cita nueva.</li>
              </ol>
            </details>
          </section>
        </>
      )}
    </main>
  )
}
