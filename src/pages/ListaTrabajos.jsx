import { useMemo, useState } from 'react'
import { Plus, Search, X } from 'lucide-react'
import { usePedidos } from '../lib/usePedidos'
import { useSesion } from '../lib/sesion'
import { ESTADOS, ESTADOS_ARREGLOS, acentoDeRubro } from '../lib/constantes'

// Cada pestaña muestra un solo rubro
const RUBRO_DE_TAB = { sastreria: 'sastreria', camiseria: 'camiseria', industrial: 'medida_industrial', arreglos: 'arreglos' }
import { ESTADOS_CAMISERIA } from '../lib/camiseriaConfig'
import TarjetaPedido from '../components/TarjetaPedido'
import FiltrosEstado from '../components/FiltrosEstado'
import NuevoPedidoModal from '../components/NuevoPedidoModal'
import DetallePedidoModal from '../components/DetallePedidoModal'

export default function ListaTrabajos() {
  const { esDueno } = useSesion()
  const { pedidos, cargando, errorGuardado, limpiarErrorGuardado, actualizarEstado, actualizarEstadoCamiseria, recargar } = usePedidos()
  const [tab, setTab] = useState('sastreria') // 'sastreria' | 'camiseria'
  const acento = acentoDeRubro(tab)
  const [vista, setVista] = useState('proceso') // 'proceso' | 'entregados'
  const [filtro, setFiltro] = useState('todos')
  const [agrupar, setAgrupar] = useState('estado') // 'estado' | 'cliente' | 'fecha'
  const [busqueda, setBusqueda] = useState('')
  const [modalNuevo, setModalNuevo] = useState(false)
  const [pedidoAbierto, setPedidoAbierto] = useState(null)

  // Una pestaña por rubro: Sastrería y Medida Industrial usan las mismas etapas;
  // Camisería y Arreglos tienen las suyas.
  const pedidosDelTab = useMemo(() => {
    return pedidos.filter((p) => p.rubro === RUBRO_DE_TAB[tab])
  }, [pedidos, tab])

  function estadoDe(pedido) {
    if (tab === 'camiseria') return pedido.camiseria_seguimiento?.[0]?.estado ?? 'creada'
    return pedido.estado
  }

  function estaEntregado(pedido) {
    return estadoDe(pedido) === (tab === 'camiseria' ? 'entregada' : 'entregado')
  }

  // Los trabajos entregados salen del tablero y van a su propia sección
  const totalEntregados = useMemo(
    () => pedidosDelTab.filter(estaEntregado).length,
    [pedidosDelTab, tab]
  )
  const totalEnProceso = pedidosDelTab.length - totalEntregados

  const pedidosDeVista = useMemo(
    () => pedidosDelTab.filter((p) => (vista === 'entregados' ? estaEntregado(p) : !estaEntregado(p))),
    [pedidosDelTab, vista, tab]
  )

  const filtrados = useMemo(() => {
    let lista = pedidosDeVista
    if (filtro !== 'todos') lista = lista.filter((p) => estadoDe(p) === filtro)
    if (busqueda.trim()) {
      const q = busqueda.toLowerCase()
      lista = lista.filter(
        (p) =>
          p.clientes?.nombre?.toLowerCase().includes(q) ||
          String(p.numero ?? '').includes(q.replace('#', '').replace('nº', '').trim()) ||
          p.descripcion?.toLowerCase().includes(q)
      )
    }
    return lista
  }, [pedidosDeVista, filtro, busqueda, tab])

  const conteos = useMemo(() => {
    const c = { todos: pedidosDeVista.length }
    for (const p of pedidosDeVista) {
      const e = estadoDe(p)
      c[e] = (c[e] ?? 0) + 1
    }
    return c
  }, [pedidosDeVista, tab])

  const grupos = useMemo(() => {
    if (agrupar === 'fecha') {
      // Los pedidos con fecha de entrega más próxima van primero;
      // los que no tienen fecha, al final.
      const ordenados = [...filtrados].sort((a, b) => {
        if (!a.fecha_entrega_estimada && !b.fecha_entrega_estimada) return 0
        if (!a.fecha_entrega_estimada) return 1
        if (!b.fecha_entrega_estimada) return -1
        return a.fecha_entrega_estimada.localeCompare(b.fecha_entrega_estimada)
      })
      return { '': ordenados }
    }
    if (agrupar === 'estado') return { '': filtrados }
    const porCliente = {}
    for (const p of filtrados) {
      const nombre = p.clientes?.nombre ?? 'Sin cliente'
      if (!porCliente[nombre]) porCliente[nombre] = []
      porCliente[nombre].push(p)
    }
    return porCliente
  }, [filtrados, agrupar])

  function cambiarTab(nuevoTab) {
    setTab(nuevoTab)
    setFiltro('todos')
  }

  function cambiarVista(nuevaVista) {
    setVista(nuevaVista)
    setFiltro('todos')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pb-28 pt-5 scroll-suave">
      <header className="mb-5">
        <h1 className="font-serif text-2xl text-tinta">Trabajos</h1>
        <p className="text-sm text-tinta/50 mt-0.5">{pedidosDeVista.length} {vista === 'entregados' ? 'trabajos entregados' : 'pedidos en proceso'}</p>
      </header>

      {errorGuardado && (
        <div className="mb-4 bg-white border border-red-200 rounded-lg p-3 text-sm text-red-600 flex items-start justify-between gap-3">
          <span>{errorGuardado}</span>
          <button onClick={limpiarErrorGuardado} className="shrink-0 text-red-400">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Pestañas por rubro */}
      <div className={`grid ${esDueno ? 'grid-cols-4' : 'grid-cols-3'} gap-2 mb-4`}>
        {[
          { id: 'sastreria', label: 'Sastrería' },
          ...(esDueno ? [{ id: 'camiseria', label: 'Camisería' }] : []),
          { id: 'industrial', label: 'Industrial' },
          { id: 'arreglos', label: 'Arreglos' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => cambiarTab(t.id)}
            className={`py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
              tab === t.id ? 'text-white' : 'bg-white border border-bronce-100 text-tinta/60'
            }`}
            style={tab === t.id ? { backgroundColor: acentoDeRubro(t.id) } : undefined}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* En proceso / Entregados */}
      <div className="flex gap-2 mb-4">
        {[
          { id: 'proceso', label: 'En proceso', total: totalEnProceso },
          { id: 'entregados', label: 'Entregados', total: totalEntregados },
        ].map((v) => (
          <button
            key={v.id}
            onClick={() => cambiarVista(v.id)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              vista === v.id ? 'bg-white' : 'bg-transparent text-tinta/50 border-bronce-100'
            }`}
            style={vista === v.id ? { color: acento, borderColor: acento } : undefined}
          >
            {v.label} <span className="text-xs opacity-60">{v.total}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-tinta/35" />
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar cliente, nº o descripción…"
            className="w-full bg-white border border-bronce-100 rounded-full pl-9 pr-3 py-2 text-sm outline-none focus:border-bronce-300"
          />
        </div>
        <select
          value={agrupar}
          onChange={(e) => setAgrupar(e.target.value)}
          className="shrink-0 bg-white border border-bronce-100 rounded-full px-3 py-2 text-sm text-tinta/70 outline-none"
        >
          <option value="estado">Más recientes</option>
          <option value="cliente">Por cliente</option>
          <option value="fecha">Por fecha de entrega</option>
        </select>
      </div>

      {vista === 'proceso' && (
        <div className="mb-4">
          <FiltrosEstado
            filtro={filtro}
            onFiltrar={setFiltro}
            conteos={conteos}
            estados={(tab === 'camiseria' ? ESTADOS_CAMISERIA : tab === 'arreglos' ? ESTADOS_ARREGLOS : ESTADOS).filter(
              (e) => e.id !== 'entregado' && e.id !== 'entregada'
            )}
          />
        </div>
      )}

      {esDueno && (
      <button
        onClick={() => setModalNuevo(true)}
        className="w-full py-3.5 rounded-card font-medium text-white mb-5 flex items-center justify-center gap-2 shadow-sm active:scale-[0.99] transition-transform"
        style={{ backgroundColor: acento }}
      >
        <Plus size={18} /> Nuevo Trabajo
      </button>
      )}

      {cargando && <p className="text-center text-tinta/40 text-sm py-10">Cargando pedidos…</p>}

      {!cargando && filtrados.length === 0 && (
        <div className="text-center py-14 text-tinta/40">
          <p className="text-sm">No hay pedidos que coincidan.</p>
        </div>
      )}

      <div className="space-y-6">
        {Object.entries(grupos).map(([nombreGrupo, lista]) =>
          lista.length === 0 ? null : (
            <div key={nombreGrupo || 'todos'}>
              {agrupar === 'cliente' && (
                <h2 className="text-xs uppercase tracking-wide text-tinta/40 font-medium mb-2 px-1">
                  {nombreGrupo} · {lista.length}
                </h2>
              )}
              <div className="space-y-3">
                {lista.map((p) => (
                  <TarjetaPedido
                    key={p.id}
                    pedido={p}
                    onCambiarEstado={actualizarEstado}
                    onCambiarEstadoCamiseria={actualizarEstadoCamiseria}
                    onAbrir={setPedidoAbierto}
                  />
                ))}
              </div>
            </div>
          )
        )}
      </div>

      {modalNuevo && (
        <NuevoPedidoModal
          onCerrar={() => setModalNuevo(false)}
          onCreado={recargar}
          tabActual={tab}
        />
      )}
      {pedidoAbierto && (
        <DetallePedidoModal pedido={pedidoAbierto} onCerrar={() => setPedidoAbierto(null)} />
      )}
    </div>
  )
}
