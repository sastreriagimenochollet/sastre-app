import { supabase } from './supabase'

// Los importes viven en tablas privadas (solo las ve el perfil "dueño"):
//   pedidos_privado (precio_total, anticipo)  y  tejidos_privado (precio_metro, lista)
// Estos ayudantes juntan y separan esos datos para que el resto de la app
// siga trabajando con p.precio_total, t.precio_metro, etc.

export const CAMPOS_PEDIDO_PRIVADOS = ['precio_total', 'anticipo']
export const CAMPOS_TEJIDO_PRIVADOS = ['precio_metro', 'lista']

function uno(x) {
  return Array.isArray(x) ? x[0] : x
}

export function aplanarPedido(p) {
  const { pedidos_privado, ...resto } = p
  const priv = uno(pedidos_privado)
  return {
    ...resto,
    precio_total: priv?.precio_total ?? resto.precio_total ?? 0,
    anticipo: priv?.anticipo ?? resto.anticipo ?? 0,
  }
}

export function aplanarTejido(t) {
  const { tejidos_privado, ...resto } = t
  const priv = uno(tejidos_privado)
  return {
    ...resto,
    precio_metro: priv ? priv.precio_metro : resto.precio_metro ?? null,
    lista: priv ? priv.lista : resto.lista ?? null,
  }
}

export function separar(obj, camposPrivados) {
  const publico = {}
  const privado = {}
  for (const [k, v] of Object.entries(obj)) {
    if (camposPrivados.includes(k)) privado[k] = v
    else publico[k] = v
  }
  return { publico, privado }
}

export async function guardarPrivadoPedido(pedidoId, campos) {
  if (Object.keys(campos).length === 0) return
  const { error } = await supabase
    .from('pedidos_privado')
    .upsert({ pedido_id: pedidoId, ...campos }, { onConflict: 'pedido_id' })
  if (error) throw error
}

export async function guardarPrivadoTejido(tejidoId, campos) {
  if (Object.keys(campos).length === 0) return
  const { error } = await supabase
    .from('tejidos_privado')
    .upsert({ tejido_id: tejidoId, ...campos }, { onConflict: 'tejido_id' })
  if (error) throw error
}
