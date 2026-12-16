import { NavLink } from 'react-router-dom'
import { Shirt, Users, BarChart3, Palette, ListChecks, LogOut } from 'lucide-react'
import { useSesion } from '../lib/sesion'

const items = [
  { to: '/', label: 'Trabajos', icon: Shirt, fin: true },
  { to: '/clientes', label: 'Clientes', icon: Users },
  { to: '/telas', label: 'Telas', icon: Palette, soloDueno: true },
  { to: '/reportes', label: 'Reportes', icon: BarChart3, soloDueno: true },
  { to: '/plan', label: 'Plan', icon: ListChecks },
]

export default function NavSuperior() {
  const { esDueno, salir } = useSesion()
  const visibles = items.filter((i) => !i.soloDueno || esDueno)
  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-bronce-100 pt-[env(safe-area-inset-top)]">
      <div className="max-w-2xl mx-auto flex">
        {visibles.map(({ to, label, icon: Icon, fin }) => (
          <NavLink
            key={to}
            to={to}
            end={fin}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium border-b-2 ${
                isActive ? 'border-current' : 'border-transparent text-tinta/40'
              }`
            }
            style={({ isActive }) => (isActive ? { color: '#7C9473' } : undefined)}
          >
            <Icon size={20} />
            {label}
          </NavLink>
        ))}
        <button onClick={salir} title="Cerrar sesión" className="flex flex-col items-center gap-0.5 py-2.5 px-3 text-xs font-medium text-tinta/40 border-b-2 border-transparent">
          <LogOut size={20} />
          Salir
        </button>
      </div>
    </nav>
  )
}
