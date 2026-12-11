/*
Cupones de descuento del checkout.

ESTA LISTA ES SOLO PARA MOSTRAR. El que manda es el backend (backend/helpers/cupones.js):
él recalcula el total del pedido y firma con ese valor la transacción de Wompi. Si cambias
un cupón aquí, cámbialo también allá y despliega los dos lados seguidos, o el cliente verá
un descuento que no se le cobra.

Cada cupón se puede usar una sola vez por pedido, pero no tiene límite de usos entre
pedidos: lo puede poner cuanta gente quiera, en todos los pedidos que haga.
Para desactivar un cupón, quítalo de esta lista (y de la del backend).

  tipo 'monto'      → descuenta `valor` pesos del total
  tipo 'regalo'     → no cambia el precio: suma `regalo` al pedido como producto gratis
  tipo 'porjuguete' → baja el precio de cada juguete (REGLA_POR_JUGUETE), así que se ve
                      en toda la página, no solo en el checkout

En un cupón de regalo, `idregalo` es el id del producto en Productosdb: de ahí sale
la foto que se ve en “Tu pedido”. Sin `idregalo` el regalo sale con un icono.
*/

export const CUPONES = [
    {
        codigo: 'BASTA26',
        tipo: 'regalo',
        // Producto que se despacha gratis con el pedido. Va en el texto que recibe el Sheet.
        regalo: 'Juego Basta',
        mensaje: 'Te llega el Juego Basta gratis con tu pedido.'
    },
    {
        codigo: 'PISTAGUA26',
        tipo: 'regalo',
        regalo: 'Pistola de Agua Recargable',
        idregalo: 371,
        mensaje: 'Te llega la Pistola de Agua gratis con tu pedido.'
    },
    {
        codigo: 'FAMDEL26',
        tipo: 'porjuguete',
        // `familiar` enciende el aviso de bienvenida y la barra verde (components/Avisocupon.jsx)
        familiar: true,
        mensaje: '¡Los precios que verás tienen el descuento aplicado! Espero te gusten 🎉'
    },
    {
        codigo: 'COMUNI26',
        tipo: 'monto',
        valor: 15000,
        mensaje: 'Descontamos $15.000 de tu pedido.'
    }
]

export const normalizarCupon = texto => String(texto ?? '').trim().toUpperCase()

export const buscarCupon = codigo => {
    const limpio = normalizarCupon(codigo)
    if (!limpio) return null
    return CUPONES.find(cupon => cupon.codigo === limpio) || null
}

// Lo que el cupón descuenta del total, en pesos. Un cupón de regalo no baja el precio.
export const descuentoCupon = cupon => (cupon?.tipo === 'monto' ? cupon.valor : 0)

/*
Cupón por juguete (FAMDEL26). Baja cada precio, no el total del pedido.

El umbral va sobre el precio que se ve en la página, que ya trae el envío incluido:
un juguete de $20.000 en Productosdb se muestra en $40.000, así que los dos umbrales
son el mismo número visto de dos maneras. El backend aplica esta misma regla sobre
su catálogo, que también guarda el precio con envío.

El piso es lo más bajo a lo que puede llegar un juguete con el cupón. Un juguete que
ya cuesta menos que el piso se queda como está: el cupón nunca sube un precio.
Para cambiar la promoción, cambia estos cuatro números y despliega los dos lados.
*/
export const REGLA_POR_JUGUETE = {
    umbral: 40000,
    descuentoAlto: 35000,
    descuentoBajo: 10000,
    piso: 19900
}

// Lo que baja un juguete de $precio con este cupón. Sin cupón por juguete: 0.
export const descuentoDelJuguete = (cupon, precio) => {
    if (cupon?.tipo !== 'porjuguete') return 0
    const { umbral, descuentoAlto, descuentoBajo, piso } = REGLA_POR_JUGUETE
    const rebaja = Number(precio) >= umbral ? descuentoAlto : descuentoBajo
    return Math.max(0, Math.min(rebaja, Number(precio) - piso))
}

// Precio que se muestra en toda la página. Sin cupón devuelve el mismo precio.
export const precioConCupon = (cupon, precio) => Number(precio) - descuentoDelJuguete(cupon, precio)

// Lo que el cupón le quita al pedido completo, sea de monto o por juguete
export const descuentoCuponCarrito = (cupon, carrito = []) => {
    if (cupon?.tipo !== 'porjuguete') return descuentoCupon(cupon)
    return carrito.reduce(
        (suma, item) => suma + descuentoDelJuguete(cupon, item.precio) * Number(item.cantidad),
        0
    )
}

// Cupón de los que se anuncian con el aviso de bienvenida y la barra verde
export const esFamiliar = cupon => Boolean(cupon?.familiar)

// Nombre del producto gratis que acompaña al pedido, si el cupón regala algo
export const regaloCupon = cupon => (cupon?.tipo === 'regalo' ? cupon.regalo : null)

// Producto del catálogo que hace de regalo, para mostrar su foto. Puede no haberlo.
export const idRegaloCupon = cupon => (cupon?.tipo === 'regalo' ? cupon.idregalo ?? null : null)

// Línea del regalo para el texto del pedido (Sheet y WhatsApp)
export const textoRegalo = (regalo, codigo) => `+ ${regalo} (gratis, cupón ${codigo})`

// ------------------------------------------------------- el cupón que está puesto

/*
El cupón activo vive aquí, venga del enlace (delteocol.com/juguetes?cupon=FAMDEL26)
o escrito a mano en el checkout. Lo lee el proveedor de página al arrancar
(context/Paginaprovider.jsx), así que toda la tienda sabe cuál está puesto y los
precios se muestran ya con el descuento.

Un código que no exista se ignora sin avisar: el enlace sigue siendo un enlace normal.
*/
export const PARAM_CUPON = 'cupon'

const CLAVE_CUPON = 'delteo_cupon_enlace'

// Después de este tiempo el cupón guardado deja de aplicarse solo
const DIAS_VIGENCIA = 30

export const guardarCuponActivo = codigo => {
    try {
        localStorage.setItem(CLAVE_CUPON, JSON.stringify({ codigo, guardado: Date.now() }))
    } catch {
        // Sin localStorage el cupón vale solo mientras la pestaña siga abierta
    }
}

export const olvidarCuponActivo = () => {
    try {
        localStorage.removeItem(CLAVE_CUPON)
    } catch {
        // No había nada guardado
    }
}

export const leerCuponActivo = () => {
    try {
        const guardado = JSON.parse(localStorage.getItem(CLAVE_CUPON))
        if (!guardado?.codigo) return null
        if (Date.now() - guardado.guardado > DIAS_VIGENCIA * 24 * 60 * 60 * 1000) {
            olvidarCuponActivo()
            return null
        }
        return guardado.codigo
    } catch {
        return null
    }
}
