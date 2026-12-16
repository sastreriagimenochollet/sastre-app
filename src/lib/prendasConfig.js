// Definición de campos por tipo de prenda, tal como en la ficha
// de pedido en papel: medidas propias de la prenda + detalles de
// confección. Cada campo puede ser texto libre, número, o una
// lista de opciones (select).

export const TIPOS_PRENDA = [
  { id: 'chaqueta', label: 'Chaqueta / Americana' },
  { id: 'pantalon', label: 'Pantalón' },
  { id: 'chaleco', label: 'Chaleco' },
]

export function labelTipoPrenda(id) {
  return TIPOS_PRENDA.find((t) => t.id === id)?.label ?? id
}

// ------------------------------------------------------------
// CHAQUETA / AMERICANA
// ------------------------------------------------------------
export const CAMPOS_CHAQUETA = {
  medidas: [
    { key: 'pecho', label: 'Pecho', tipo: 'numero' },
    { key: 'cintura', label: 'Cintura', tipo: 'numero' },
    { key: 'cadera', label: 'Cadera', tipo: 'numero' },
    { key: 'talle', label: 'Talle', tipo: 'numero' },
    { key: 'largo', label: 'Largo', tipo: 'numero' },
    { key: 'cuadro', label: 'Cuadro', tipo: 'numero' },
    { key: 'manga_l', label: 'Manga L', tipo: 'numero' },
    { key: 'manga_i', label: 'Manga I', tipo: 'numero' },
    { key: 'puno', label: 'Puño', tipo: 'numero' },
    { key: 'hombro', label: 'Hombro', tipo: 'numero' },
    { key: 'prof_sisa', label: 'Prof. sisa', tipo: 'numero' },
    { key: 'espalda', label: 'Medida de espalda', tipo: 'numero' },
    { key: 'altura_trasera', label: 'Altura trasera', tipo: 'numero' },
    { key: 'altura_delantera', label: 'Altura delantera', tipo: 'numero' },
    { key: 'altura_delantera_sisa_pecho', label: 'Altura delantera de sisa al pecho', tipo: 'numero' },
    { key: 'altura_delantera_suelo_sisa', label: 'Altura delantera de suelo a sisa', tipo: 'numero' },
    { key: 'otros_medidas', label: 'Otros (medidas)', tipo: 'textoLargo' },
  ],
  confeccion: [
    { key: 'delantero', label: 'Delantero', tipo: 'select', opciones: ['Recto', 'Cruzado'] },
    { key: 'solapa', label: 'Solapa', tipo: 'select', opciones: ['Recta', 'Pico', 'Chal', 'Otro'] },
    { key: 'solapa_cm', label: 'Solapa CM', tipo: 'texto' },
    { key: 'aberturas', label: 'Aberturas', tipo: 'select', opciones: ['0', '1', '2'] },
    { key: 'botones', label: 'Botones', tipo: 'select', opciones: ['1', '2', '3', '2/3', '4/1', '4/2', '6/2', '6/1'] },
    { key: 'bolsillos', label: 'Bolsillos', tipo: 'select', opciones: ['2', '3'] },
    { key: 'bolsillos_tipo', label: 'Tipo', tipo: 'select', opciones: ['Recto', 'Inclinado', 'Parche', 'Parche con cartera', 'Otros'] },
    { key: 'forro', label: 'Forro', tipo: 'select', opciones: ['Entero', 'Medio'] },
    { key: 'ref_forro', label: 'Referencia forro', tipo: 'texto' },
    { key: 'torzal', label: 'Torzal (referencia)', tipo: 'texto' },
    { key: 'otros', label: 'Otros', tipo: 'textoLargo' },
  ],
}

// ------------------------------------------------------------
// PANTALÓN
// ------------------------------------------------------------
export const CAMPOS_PANTALON = {
  medidas: [
    { key: 'largo', label: 'Largo', tipo: 'numero' },
    { key: 'entrepierna', label: 'Entrepierna', tipo: 'numero' },
    { key: 'caja', label: 'Caja', tipo: 'numero' },
    { key: 'cadera', label: 'Cadera', tipo: 'numero' },
    { key: 'cintura', label: 'Cintura', tipo: 'numero' },
    { key: 'muslo', label: 'Muslo', tipo: 'numero' },
    { key: 'rodilla', label: 'Rodilla', tipo: 'numero' },
    { key: 'bajo', label: 'Bajo', tipo: 'numero' },
    { key: 'otros_medidas', label: 'Otros (medidas)', tipo: 'textoLargo' },
  ],
  confeccion: [
    { key: 'bragueta', label: 'Bragueta', tipo: 'select', opciones: ['Cremallera', 'Botones'] },
    { key: 'trincha', label: 'Trincha (cm)', tipo: 'texto' },
    {
      key: 'pasadores',
      label: 'Pasadores',
      tipo: 'select',
      opciones: ['7', '8', 'Ceñidores laterales', 'Ceñidor central', '8+Ceñidor'],
    },
    { key: 'bolsillo', label: 'Bolsillo', tipo: 'select', opciones: ['Italiano', '2 vivos', 'Costura', 'Otro'] },
    {
      key: 'revolvera',
      label: 'Revolvera',
      tipo: 'select',
      opciones: ['Sí', 'No'],
      campoCondicional: {
        valorActivador: 'Sí',
        subcampo: { key: 'revolvera_cantidad', label: 'Cantidad', tipo: 'select', opciones: ['1', '2'] },
      },
    },
    {
      key: 'relojera',
      label: 'Relojera',
      tipo: 'select',
      opciones: ['Sí', 'No'],
      campoCondicional: {
        valorActivador: 'Sí',
        subcampo: { key: 'relojera_cantidad', label: 'Cantidad', tipo: 'select', opciones: ['1', '2'] },
      },
    },
    {
      key: 'delantero',
      label: 'Delantero',
      tipo: 'select',
      opciones: ['Gafa Tira Botón', 'Acabado Recto', 'Cinturilla Extendida'],
    },
    { key: 'ardillon', label: 'Ardillón', tipo: 'select', opciones: ['Sí', 'No'] },
    {
      key: 'bajo_tipo',
      label: 'Tipo de bajo',
      tipo: 'select',
      opciones: ['Recto', 'Vuelta'],
      campoCondicional: {
        valorActivador: 'Vuelta',
        subcampo: { key: 'bajo_vuelta_cm', label: 'CM vuelta', tipo: 'select', opciones: ['3', '3,5', '4', '4,5', '5'] },
      },
    },
    { key: 'forro', label: 'Forro', tipo: 'texto' },
    {
      key: 'pinzas',
      label: 'Pinzas',
      tipo: 'select',
      opciones: ['0', '1', '2'],
      campoCondicional: {
        valorActivador: ['1', '2'],
        subcampo: { key: 'pinzas_direccion', label: 'Dirección', tipo: 'select', opciones: ['Hacia delante', 'Hacia atrás'] },
      },
    },
    { key: 'torzal', label: 'Torzal (referencia)', tipo: 'texto' },
    { key: 'otros', label: 'Otros', tipo: 'textoLargo' },
  ],
}

// ------------------------------------------------------------
// CHALECO
// ------------------------------------------------------------
export const CAMPOS_CHALECO = {
  medidas: [
    { key: 'pecho', label: 'Pecho', tipo: 'numero' },
    { key: 'cintura', label: 'Cintura', tipo: 'numero' },
    { key: 'cadera', label: 'Cadera', tipo: 'numero' },
    { key: 'primer_boton', label: '1er botón', tipo: 'numero' },
    { key: 'ultimo_boton', label: 'Último botón', tipo: 'numero' },
    { key: 'largo_delantero', label: 'Largo delantero', tipo: 'numero' },
    { key: 'talle', label: 'Talle', tipo: 'numero' },
    { key: 'largo_espalda', label: 'Largo espalda', tipo: 'numero' },
    { key: 'otros_medidas', label: 'Otros (medidas)', tipo: 'textoLargo' },
  ],
  confeccion: [
    { key: 'cruzado', label: 'Cruzado', tipo: 'select', opciones: ['Sí', 'No'] },
    { key: 'solapa', label: 'Solapa', tipo: 'select', opciones: ['Recta', 'Pico', 'Chal', 'Otro'] },
    { key: 'espalda', label: 'Espalda', tipo: 'texto' },
    { key: 'forro', label: 'Forro', tipo: 'texto' },
    { key: 'ref_forro', label: 'Referencia forro', tipo: 'texto' },
    { key: 'torzal', label: 'Torzal (referencia)', tipo: 'texto' },
    { key: 'otros', label: 'Otros', tipo: 'textoLargo' },
  ],
}

export function camposPorTipo(tipo) {
  if (tipo === 'chaqueta') return CAMPOS_CHAQUETA
  if (tipo === 'pantalon') return CAMPOS_PANTALON
  if (tipo === 'chaleco') return CAMPOS_CHALECO
  return { medidas: [], confeccion: [] }
}

// ------------------------------------------------------------
// Mapeo entre las medidas guardadas en la ficha del cliente
// (tabla "medidas": am_*, pa_*, ca_*) y los campos propios de
// cada prenda del pedido. Los campos que no tienen equivalente
// en la ficha del cliente quedan sin rellenar (el sastre los
// completa a mano).
// ------------------------------------------------------------
const MAPEO_CHAQUETA = {
  pecho: 'am_pecho',
  cintura: 'am_cintura',
  cadera: 'am_cadera',
  talle: 'am_talle',
  largo: 'am_largo',
  cuadro: 'am_cuadro',
  manga_l: 'am_largo_manga_ext',
  manga_i: 'am_largo_manga_int',
  hombro: 'am_hombro',
  prof_sisa: 'am_profundidad_sisa',
  espalda: 'am_espalda',
  altura_trasera: 'am_altura_trasera',
  altura_delantera: 'am_altura_delantera',
  altura_delantera_sisa_pecho: 'am_altura_delantera_sisa_pecho',
  altura_delantera_suelo_sisa: 'am_altura_delantera_suelo_sisa',
  otros_medidas: 'am_otros',
}

const MAPEO_PANTALON = {
  largo: 'pa_largo',
  entrepierna: 'pa_entrepierna',
  caja: 'pa_caja',
  cadera: 'pa_cadera',
  cintura: 'pa_cintura',
  rodilla: 'pa_rodilla',
  bajo: 'pa_bajo',
  otros_medidas: 'pa_otros',
}

const MAPEO_CHALECO = {
  pecho: 'am_pecho',
  cintura: 'am_cintura',
  cadera: 'am_cadera',
  talle: 'am_talle',
}

export function mapearMedidasCliente(tipo, medidasCliente) {
  if (!medidasCliente) return {}
  const mapeo = tipo === 'chaqueta' ? MAPEO_CHAQUETA : tipo === 'pantalon' ? MAPEO_PANTALON : MAPEO_CHALECO
  const resultado = {}
  for (const [campoLocal, campoCliente] of Object.entries(mapeo)) {
    const valor = medidasCliente[campoCliente]
    if (valor !== null && valor !== undefined) resultado[campoLocal] = valor
  }
  return resultado
}

// Dirección inversa: toma las medidas escritas en una prenda del
// pedido y arma el objeto a guardar en la ficha del cliente
// (botón "Guardar en ficha").
export function mapearMedidasHaciaCliente(tipo, detalles) {
  const mapeo = tipo === 'chaqueta' ? MAPEO_CHAQUETA : tipo === 'pantalon' ? MAPEO_PANTALON : MAPEO_CHALECO
  const resultado = {}
  for (const [campoLocal, campoCliente] of Object.entries(mapeo)) {
    const valor = detalles?.[campoLocal]
    if (valor !== null && valor !== undefined && valor !== '') resultado[campoCliente] = valor
  }
  return resultado
}
