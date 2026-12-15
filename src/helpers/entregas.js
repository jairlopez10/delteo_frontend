// Reglas de entrega que se muestran en la ficha y en el checkout.
// ⚠️ PROVISIONAL: confirmar si Inter Rapidísimo entrega los sábados.

export const configEntrega = {
  // Corte para la entrega del mismo día en Bogotá y la sabana: 11:30 a.m. hora Colombia.
  horaCorte: 11.5,
  sabadosHabiles: false, // ¿Inter Rapidísimo despacha/entrega los sábados? PROVISIONAL
  // Días hábiles contados desde el día del pedido.
  // En la sabana son 0: con el corte decide si entra hoy o el siguiente día hábil.
  diasPorZona: {
    bogota: 0, // Bogotá y la sabana: mismo día antes de las 11:30 a.m.
    principal: 3, // Cali, Medellín, demás capitales y todo Cundinamarca
    nacional: 5 // lo más lejano de Bogotá
  }
}

// Bogotá y los municipios de la sabana donde entregamos el mismo día (código DANE,
// no el nombre: hay dos Mosquera en el país, el de Cundinamarca y el de Nariño).
const codigosSabana = new Set([
  '11001', // Bogotá
  '25126', // Cajicá
  '25175', // Chía
  '25214', // Cota
  '25269', // Facatativá
  '25286', // Funza
  '25430', // Madrid
  '25473', // Mosquera
  '25754' // Soacha
])

/*
COBERTURA LIMITADA — diciembre de 2026.

Las transportadoras están congestionadas por la temporada y fuera de la sabana no
alcanzamos a entregar a tiempo, así que por ahora solo se reciben pedidos de
Bogotá, Chía, Cota y Soacha.

Para volver a vender a todo el país: pon COBERTURA_LIMITADA en false y listo.
El resto del sitio (ficha, checkout y aviso) vuelve solo a como estaba, porque
todos preguntan por `hayCobertura`.
*/
export const COBERTURA_LIMITADA = true

// Las únicas zonas que reciben pedidos mientras dure la restricción (código DANE).
// Las localidades de Bogotá (Usme, Ciudad Bolívar, San Cristóbal...) entran en '11001':
// no son municipios y el selector no las ofrece aparte.
export const codigosCobertura = new Set([
  '11001', // Bogotá
  '25175', // Chía
  '25214', // Cota
  '25754' // Soacha
])

export const hayCobertura = (codigo) => !COBERTURA_LIMITADA || codigosCobertura.has(codigo)

// Para los textos de cara al cliente, en un solo sitio
export const ZONAS_TEXTO = 'Bogotá, Chía, Cota y Soacha'

// Rellena los "envío gratis a ___" del header, la ficha, la home y Nosotros, para que
// ninguno siga prometiendo todo el país mientras dure la restricción.
export const COBERTURA_TEXTO = COBERTURA_LIMITADA ? ZONAS_TEXTO : 'toda Colombia'

// Ciudades que se ofrecen en el selector rápido de la ficha
export const ciudadesEntrega = [
  { codigo: '11001', nombre: 'Bogotá', departamento: 'Cundinamarca', zona: 'bogota' },
  { codigo: '25175', nombre: 'Chía', departamento: 'Cundinamarca', zona: 'bogota' },
  { codigo: '25214', nombre: 'Cota', departamento: 'Cundinamarca', zona: 'bogota' },
  { codigo: '25754', nombre: 'Soacha', departamento: 'Cundinamarca', zona: 'bogota' },
  { codigo: '05001', nombre: 'Medellín', departamento: 'Antioquia', zona: 'principal' },
  { codigo: '76001', nombre: 'Cali', departamento: 'Valle del Cauca', zona: 'principal' },
  { codigo: '08001', nombre: 'Barranquilla', departamento: 'Atlántico', zona: 'principal' },
  { codigo: '13001', nombre: 'Cartagena', departamento: 'Bolívar', zona: 'principal' },
  { codigo: '68001', nombre: 'Bucaramanga', departamento: 'Santander', zona: 'principal' },
  { codigo: '66001', nombre: 'Pereira', departamento: 'Risaralda', zona: 'principal' },
  { codigo: '17001', nombre: 'Manizales', departamento: 'Caldas', zona: 'principal' },
  { codigo: '63001', nombre: 'Armenia', departamento: 'Quindío', zona: 'principal' },
  { codigo: '73001', nombre: 'Ibagué', departamento: 'Tolima', zona: 'principal' },
  { codigo: '47001', nombre: 'Santa Marta', departamento: 'Magdalena', zona: 'principal' },
  { codigo: '50001', nombre: 'Villavicencio', departamento: 'Meta', zona: 'principal' },
  { codigo: '54001', nombre: 'Cúcuta', departamento: 'Norte de Santander', zona: 'principal' },
  { codigo: '41001', nombre: 'Neiva', departamento: 'Huila', zona: 'principal' },
  { codigo: '52001', nombre: 'Pasto', departamento: 'Nariño', zona: 'principal' },
  { codigo: '23001', nombre: 'Montería', departamento: 'Córdoba', zona: 'principal' }
]

export const otraCiudad = { nombre: 'Otra ciudad o municipio', departamento: '', zona: 'nacional' }

// Lo que ve la persona en la ficha: con la restricción puesta, solo las zonas con
// cobertura; sin ella, las 19 ciudades de siempre más "otra ciudad".
export const ciudadesOfrecidas = COBERTURA_LIMITADA
  ? ciudadesEntrega.filter(ciudad => hayCobertura(ciudad.codigo))
  : [...ciudadesEntrega, otraCiudad]

// Zona de entrega de un municipio según su código DANE (DIVIPOLA).
// Cundinamarca entero entra en 'principal' porque son los pueblos cercanos a Bogotá:
// su código empieza por 25, igual que los de la sabana, que ya salieron antes.
export const zonaPorCodigo = (codigo) => {
  if (codigosSabana.has(codigo)) return 'bogota'
  if (codigo?.startsWith('25')) return 'principal'
  return ciudadesEntrega.find(ciudad => ciudad.codigo === codigo)?.zona || 'nacional'
}

// Festivos de Colombia (fecha en que se descansa). Revisar cada año.
const festivos = new Set([
  '2026-01-01', '2026-01-12', '2026-03-23', '2026-04-02', '2026-04-03', '2026-05-01', '2026-05-18',
  '2026-06-08', '2026-06-15', '2026-06-29', '2026-07-20', '2026-08-07', '2026-08-17', '2026-10-12',
  '2026-11-02', '2026-11-16', '2026-12-08', '2026-12-25',
  '2027-01-01', '2027-01-11', '2027-03-22', '2027-03-25', '2027-03-26', '2027-05-01', '2027-05-10',
  '2027-05-31', '2027-06-07', '2027-07-05', '2027-07-12', '2027-07-20', '2027-08-07', '2027-08-16', '2027-10-18', '2027-11-01', '2027-11-15', '2027-12-08', '2027-12-25'
])

const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const CLAVE_CIUDAD = 'delteo_ciudad'

// Las fechas se manejan como "día de Colombia" guardado en UTC (Colombia no tiene horario de verano)
const ahoraColombia = (ahora) => new Date(ahora.getTime() - 5 * 60 * 60 * 1000)

const esHabil = (fecha) => {
  const dia = fecha.getUTCDay()
  if (dia === 0) return false
  if (dia === 6 && !configEntrega.sabadosHabiles) return false
  return !festivos.has(fecha.toISOString().slice(0, 10))
}

const siguienteHabil = (fecha) => {
  const siguiente = new Date(fecha)
  do {
    siguiente.setUTCDate(siguiente.getUTCDate() + 1)
  } while (!esHabil(siguiente))
  return siguiente
}

export const formatearFecha = (fecha) =>
  `${DIAS[fecha.getUTCDay()]} ${fecha.getUTCDate()} ${MESES[fecha.getUTCMonth()]}`

export const formatearHora = (hora) => {
  const enteras = Math.floor(hora)
  const minutos = Math.round((hora - enteras) * 60)
  const h12 = enteras % 12 === 0 ? 12 : enteras % 12
  const reloj = minutos ? `${h12}:${String(minutos).padStart(2, '0')}` : `${h12}`
  return `${reloj} ${enteras < 12 ? 'a.m.' : 'p.m.'}`
}

export const calcularEntrega = (ciudad, ahora = new Date()) => {
  const local = ahoraColombia(ahora)
  const hoy = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()))
  const dias = configEntrega.diasPorZona[ciudad.zona] ?? configEntrega.diasPorZona.nacional

  // Bogotá y la sabana: hoy mismo si el pedido entra antes del corte en día hábil,
  // si no el siguiente día hábil. La hora solo manda aquí.
  if (dias === 0) {
    const horaLocal = local.getUTCHours() + local.getUTCMinutes() / 60
    const aTiempo = esHabil(hoy) && horaLocal < configEntrega.horaCorte
    return { fecha: aTiempo ? hoy : siguienteHabil(hoy), despachaHoy: aTiempo, esRango: false }
  }

  // Resto del país: la promesa se cuenta en días hábiles desde el día del pedido,
  // sin depender de la hora, por eso despachaHoy va en false y no sale el aviso del corte.
  let fecha = hoy
  for (let i = 0; i < dias; i++) {
    fecha = siguienteHabil(fecha)
  }
  return { fecha, despachaHoy: false, esRango: true }
}

export const leerCiudadGuardada = () => {
  try {
    const guardada = JSON.parse(localStorage.getItem(CLAVE_CIUDAD))
    return guardada && guardada.nombre && guardada.zona ? guardada : null
  } catch {
    return null
  }
}

export const guardarCiudad = (ciudad) => {
  try {
    localStorage.setItem(CLAVE_CIUDAD, JSON.stringify(ciudad))
  } catch {
    // Sin localStorage (modo privado): la ciudad solo vive en esta visita
  }
}
