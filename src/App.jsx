import { Link, Routes, Route } from 'react-router-dom'
import Atmosphere from './components/Atmosphere'
import Cursor from './components/Cursor'
import AIAssistant from './components/AIAssistant'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import Archive from './pages/Archive'
import ProjectEvidence from './pages/ProjectEvidence'
import ProfessionalProfile from './pages/ProfessionalProfile'
import useSmoothScroll from './lib/useSmoothScroll'

function NotFound() {
  return (
    <main className="archive">
      <h1 className="zt">Página no encontrada</h1>
      <p className="lede">Puedes volver a recepción o abrir el archivo de proyectos.</p>
      <div className="sheet-links">
        <Link to="/" className="btn btn-solid">Volver a recepción</Link>
        <Link to="/expedientes" className="btn btn-ghost">Abrir expedientes</Link>
      </div>
    </main>
  )
}

export default function App() {
  useSmoothScroll()

  return (
    <>
      <Atmosphere />
      <Cursor />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/expedientes" element={<Archive />} />
        <Route path="/proyectos/:slug" element={<ProjectEvidence />} />
        <Route path="/perfil" element={<ProfessionalProfile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ErrorBoundary>
        <AIAssistant />
      </ErrorBoundary>
    </>
  )
}
