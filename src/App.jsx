import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ListaTrabajos from './pages/ListaTrabajos'
import ListaClientes from './pages/ListaClientes'
import FichaCliente from './pages/FichaCliente'
import Reportes from './pages/Reportes'
import Telas from './pages/Telas'
import PlanTrabajo from './pages/PlanTrabajo'
import Login from './pages/Login'
import NavSuperior from './components/NavSuperior'
import { SesionProvider, useSesion } from './lib/sesion'

function Contenido() {
  const { cargando, usuario, rol, esDueno, salir } = useSesion()

  if (cargando) return <p className="text-center text-tinta/40 text-sm py-20">Cargando…</p>
  if (!usuario) return <Login />
  if (!rol) {
    return (
      <div className="max-w-sm mx-auto px-5 py-20 text-center">
        <p className="text-tinta/70 text-sm mb-4">Este usuario todavía no tiene permisos asignados.</p>
        <button onClick={salir} className="text-sm underline text-tinta/60">Cerrar sesión</button>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen textura-lino">
        <NavSuperior />
        <Routes>
          <Route path="/" element={<ListaTrabajos />} />
          <Route path="/clientes" element={<ListaClientes />} />
          <Route path="/clientes/:id" element={<FichaCliente />} />
          <Route path="/plan" element={<PlanTrabajo />} />
          {esDueno && <Route path="/reportes" element={<Reportes />} />}
          {esDueno && <Route path="/telas" element={<Telas />} />}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <SesionProvider>
      <Contenido />
    </SesionProvider>
  )
}
