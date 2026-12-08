import { useState, Fragment } from 'react'
import { ChevronDown, ChevronUp, Trash2, Save } from 'lucide-react'
import { TIPOS_PRENDA, camposPorTipo, labelTipoPrenda, mapearMedidasCliente, mapearMedidasHaciaCliente } from '../lib/prendasConfig'
import { supabase } from '../lib/supabase'
import CalculosAutomaticos from './CalculosAutomaticos'
import { FORMULAS_AMERICANA } from '../lib/medidasConfig'

// Formulario para UNA prenda: elegir tipo, referencia, precio, y
// sus medidas + detalles de confección específicos. Se usa tanto
// al crear un pedido nuevo como al añadir/editar prendas después.
// "clienteId" (opcional) permite traer automáticamente las
// medidas ya guardadas en la ficha del cliente, o guardar las de
// aquí hacia la ficha.
export default function PrendaFormulario({ prenda, onCambiar, onEliminar, colapsableInicial = false, clienteId, acento = '#7C9473' }) {
  const [colapsado, setColapsado] = useState(colapsableInicial)
  const [usarMedidasCliente, setUsarMedidasCliente] = useState(false)
  const [cargandoMedidas, setCargandoMedidas] = useState(false)
  const [errorMedidas, setErrorMedidas] = useState('')
  const [guardandoFicha, setGuardandoFicha] = useState(false)
  const [mensajeFicha, setMensajeFicha] = useState('')
  const campos = camposPorTipo(prenda.tipo)

  function actualizarCampo(campo, valor) {
    onCambiar({ ...prenda, [campo]: valor })
  }

  function actualizarDetalle(key, valor) {
    onCambiar({ ...prenda, detalles: { ...prenda.detalles, [key]: valor } })
  }

  async function alternarUsarMedidasCliente() {
    const nuevoValor = !usarMedidasCliente
    setUsarMedidasCliente(nuevoValor)
    setErrorMedidas('')

    if (!nuevoValor) return // al desmarcar, se deja lo que haya escrito a mano

    if (!clienteId) {
      setErrorMedidas('Selecciona primero un cliente.')
      setUsarMedidasCliente(false)
      return
    }

    setCargandoMedidas(true)
    const { data, error } = await supabase
      .from('medidas')
      .select('*')
      .eq('cliente_id', clienteId)
      .maybeSingle()
    setCargandoMedidas(false)

    if (error) {
      setErrorMedidas('No se pudieron cargar las medidas del cliente.')
      setUsarMedidasCliente(false)
      return
    }
    if (!data) {
      setErrorMedidas('Este cliente aún no tiene medidas guardadas en su ficha.')
      setUsarMedidasCliente(false)
      return
    }

    const mapeadas = mapearMedidasCliente(prenda.tipo, data)
    onCambiar({ ...prenda, detalles: { ...prenda.detalles, ...mapeadas } })
  }

  async function guardarEnFicha() {
    setMensajeFicha('')
    if (!clienteId) {
      setMensajeFicha('Selecciona primero un cliente.')
      return
    }
    const cambios = mapearMedidasHaciaCliente(prenda.tipo, prenda.detalles)
    if (Object.keys(cambios).length === 0) {
      setMensajeFicha('No hay medidas para guardar todavía.')
      return
    }

    setGuardandoFicha(true)
    const { data: existente } = await supabase
      .from('medidas')
      .select('id')
      .eq('cliente_id', clienteId)
      .maybeSingle()

    const { error } = existente
      ? await supabase.from('medidas').update(cambios).eq('cliente_id', clienteId)
      : await supabase.from('medidas').insert({ cliente_id: clienteId, ...cambios })

    setGuardandoFicha(false)
    setMensajeFicha(error ? 'No se pudo guardar: ' + error.message : 'Guardado en la ficha del cliente.')
  }

  return (
    <div className="bg-white rounded-card border border-bronce-100 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3">
        <select
          value={prenda.tipo}
          onChange={(e) => onCambiar({ ...prenda, tipo: e.target.value, detalles: {} })}
          className="flex-1 min-w-0 bg-lino border border-bronce-100 rounded-lg px-2.5 py-2 text-sm font-medium outline-none"
        >
          {TIPOS_PRENDA.map((t) => (
            <option key={t.id} value={t.id}>{t.label}</option>
          ))}
        </select>
        <button
          onClick={() => setColapsado(!colapsado)}
          className="shrink-0 text-tinta/40 p-1.5"
          title={colapsado ? 'Expandir' : 'Contraer'}
        >
          {colapsado ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        </button>
        {onEliminar && (
          <button onClick={onEliminar} className="shrink-0 text-tinta/30 hover:text-red-500 p-1.5">
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {!colapsado && (
        <div className="px-4 pb-4 space-y-4">
          <div>
            <label className="text-[11px] uppercase tracking-wide text-tinta/45 font-medium">Referencia</label>
            <input
              value={prenda.referencia ?? ''}
              onChange={(e) => actualizarCampo('referencia', e.target.value)}
              placeholder="Código o descripción"
              className="mt-1 w-full bg-lino border border-bronce-100 rounded-lg px-3 py-2 text-sm outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[11px] uppercase tracking-wide text-tinta/45 font-medium">
                Medidas — {labelTipoPrenda(prenda.tipo)}
              </p>
              <label className="flex items-center gap-1.5 text-[11px] text-tinta/60 cursor-pointer">
                <input
                  type="checkbox"
                  checked={usarMedidasCliente}
                  onChange={alternarUsarMedidasCliente}
                  style={{ accentColor: acento }}
                />
                {cargandoMedidas ? 'Cargando…' : 'Usar medidas del cliente'}
              </label>
            </div>
            {errorMedidas && <p className="text-[11px] text-red-600 mb-2">{errorMedidas}</p>}
            <div className="grid grid-cols-2 gap-2">
              {campos.medidas.map((c) => (
                <CampoDetalle key={c.key} campo={c} valor={prenda.detalles?.[c.key]} onCambiar={actualizarDetalle} />
              ))}
            </div>
            <button
              onClick={guardarEnFicha}
              disabled={guardandoFicha}
              className="mt-2 flex items-center gap-1.5 text-[11px] font-medium disabled:opacity-60"
              style={{ color: acento }}
            >
              <Save size={13} />
              {guardandoFicha ? 'Guardando…' : 'Guardar en ficha del cliente'}
            </button>
            {mensajeFicha && <p className="text-[11px] text-tinta/45 mt-1">{mensajeFicha}</p>}
            {prenda.tipo === 'chaqueta' && (
              <CalculosAutomaticos
                valores={mapearMedidasHaciaCliente('chaqueta', prenda.detalles)}
                formulas={FORMULAS_AMERICANA}
                acento={acento}
              />
            )}
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-wide text-tinta/45 font-medium mb-2">Confección</p>
            <div className="grid grid-cols-2 gap-2">
              {campos.confeccion.map((c) => {
                const valorActual = prenda.detalles?.[c.key]
                const activador = c.campoCondicional?.valorActivador
                const mostrarSubcampo =
                  c.campoCondicional && (Array.isArray(activador) ? activador.includes(valorActual) : valorActual === activador)
                return (
                  <Fragment key={c.key}>
                    <CampoDetalle campo={c} valor={valorActual} onCambiar={actualizarDetalle} />
                    {mostrarSubcampo && (
                      <CampoDetalle
                        campo={c.campoCondicional.subcampo}
                        valor={prenda.detalles?.[c.campoCondicional.subcampo.key]}
                        onCambiar={actualizarDetalle}
                      />
                    )}
                  </Fragment>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function CampoDetalle({ campo, valor, onCambiar }) {
  return (
    <div className={campo.tipo === 'textoLargo' ? 'col-span-2' : undefined}>
      <label className="text-[11px] text-tinta/45">{campo.label}</label>
      {campo.tipo === 'textoLargo' ? (
        <textarea
          rows={5}
          value={valor ?? ''}
          onChange={(e) => onCambiar(campo.key, e.target.value)}
          className="mt-1 w-full bg-lino border border-bronce-100 rounded-lg px-2.5 py-2 text-sm outline-none resize-y"
        />
      ) : campo.tipo === 'select' ? (
        <select
          value={valor ?? ''}
          onChange={(e) => onCambiar(campo.key, e.target.value)}
          className="mt-1 w-full bg-lino border border-bronce-100 rounded-lg px-2.5 py-2 text-sm outline-none"
        >
          <option value="">—</option>
          {campo.opciones.map((op) => (
            <option key={op} value={op}>{op}</option>
          ))}
        </select>
      ) : (
        <input
          type={campo.tipo === 'numero' ? 'number' : 'text'}
          inputMode={campo.tipo === 'numero' ? 'decimal' : undefined}
          value={valor ?? ''}
          onChange={(e) => onCambiar(campo.key, e.target.value)}
          className="mt-1 w-full bg-lino border border-bronce-100 rounded-lg px-2.5 py-2 text-sm outline-none"
        />
      )}
    </div>
  )
}
