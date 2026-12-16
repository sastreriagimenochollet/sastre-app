import { ACENTO_SASTRERIA } from '../lib/constantes'
import { formatearResultado } from '../lib/medidasConfig'

// Bloque "Cálculos automáticos": cada fórmula se resuelve sola con las medidas escritas.
// "valores" usa las claves de la ficha del cliente (am_pecho, am_profundidad_sisa…).
export default function CalculosAutomaticos({ valores, formulas, acento = ACENTO_SASTRERIA }) {
  return (
    <div className="mt-5">
      <p className="text-[11px] uppercase tracking-wide text-tinta/45 font-medium mb-2">Cálculos automáticos</p>
      <div className="bg-white rounded-card border border-bronce-100 divide-y divide-bronce-100">
        {formulas.map((f) => {
          const resultado = f.calcular(valores)
          return (
            <div key={f.key} className="flex items-center justify-between gap-3 px-4 py-2.5">
              <div className="min-w-0">
                <p className="text-sm font-medium text-tinta">{f.label}</p>
                <p className="text-[11px] text-tinta/40">{f.formula}</p>
              </div>
              <p className="shrink-0 font-serif text-lg" style={{ color: resultado === null ? '#8A8378' : acento }}>
                {formatearResultado(resultado)}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
