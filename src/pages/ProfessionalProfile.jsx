import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { contacto, expedientes, identity } from '../data/content'

export default function ProfessionalProfile() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <main className="archive evidence-page professional-profile">
      <Link className="back" to="/?z=z06">← Volver a contacto</Link>
      <h1 className="zt">{identity.nombre} {identity.apellido}</h1>
      <p className="lede">{identity.rol} · {identity.especialidad} · {contacto.ubicacion}</p>
      <p className="evidence-intro">{identity.descripcion}</p>
      <div className="profile-actions">
        <a href={`mailto:${contacto.email}`}>{contacto.email}</a>
        {contacto.redes.map(({ n, u }) => <a key={n} href={u} target="_blank" rel="noreferrer">{n} ↗</a>)}
        <button className="btn btn-ghost print-profile" type="button" onClick={() => window.print()}>Imprimir perfil</button>
      </div>
      <section className="evidence-section">
        <h2>Tecnologías</h2>
        <p>{identity.stackHero.join(' · ')}</p>
      </section>
      <section className="evidence-section">
        <h2>Proyectos</h2>
        <ul className="profile-projects">
          {expedientes.map((project) => (
            <li key={project.slug}>
              <h3><Link to={`/expedientes?p=${project.slug}`}>{project.nombre}</Link></h3>
              <p>{project.resumen}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
