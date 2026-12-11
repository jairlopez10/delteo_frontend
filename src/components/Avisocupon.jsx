import { useEffect, useRef, useState } from "react"
import usePagina from "../hooks/usePagina"
import Icono from "./Icono"
import { esFamiliar, precioConCupon, REGLA_POR_JUGUETE } from "../helpers/cupones"
import { formatoPrecio } from "../helpers/pedido"
import { marcarOcurrido, yaOcurrio } from "../helpers/analytics"

/*
Aviso del cupón familiar: la bienvenida que se abre una sola vez y la barra verde
que acompaña a la persona mientras recorre la tienda.

El aviso sale una vez por pestaña y por código (el mismo guard de analytics), así que
no vuelve a aparecer al cambiar de página ni al recargar: quien llega por el enlace lo
ve, y de ahí en adelante solo queda la barra.

La barra no se muestra en la ficha ni en el checkout porque esas dos páginas ya tienen
su propia barra fija abajo (el botón de comprar y el de confirmar el pedido), y dos
barras encimadas taparían el botón.
*/

// Ejemplo con el que se explica el cupón: un juguete de $99.900
const PRECIO_EJEMPLO = 99900

// La ficha y el checkout ya tienen su propia barra fija abajo; el mayorista no usa el cupón
const PAGINAS_SIN_BARRA = ['producto', 'checkout', 'mayorista', 'mayoristaproducto']

const Avisocupon = () => {

    const { cupon, pagina } = usePagina()
    const familiar = esFamiliar(cupon)
    const clave = cupon ? `aviso_${cupon.codigo}` : null

    const [abierto, setAbierto] = useState(false)
    const botonRef = useRef(null)

    useEffect(() => {
        if (!familiar || !clave || yaOcurrio(clave)) return
        marcarOcurrido(clave)
        setAbierto(true)
    }, [familiar, clave])

    // Cerrar con Esc y bloquear el fondo mientras el aviso está abierto, como el pop-up de orvis
    useEffect(() => {
        if (!abierto) return
        const alPresionar = evento => { if (evento.key === 'Escape') setAbierto(false) }
        const overflowPrevio = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', alPresionar)
        botonRef.current?.focus()
        return () => {
            document.body.style.overflow = overflowPrevio
            window.removeEventListener('keydown', alPresionar)
        }
    }, [abierto])

    if (!familiar) return null

    const precioRebajado = precioConCupon(cupon, PRECIO_EJEMPLO)
    const mostrarBarra = !PAGINAS_SIN_BARRA.includes(pagina)

    return (
        <>
            {abierto && (
                <div className="fam-fondo" onClick={() => setAbierto(false)}>
                    <div
                        className="fam-tarjeta"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="fam-titulo"
                        onClick={evento => evento.stopPropagation()}
                    >
                        <div className="fam-regalo" aria-hidden="true">
                            <span className="fam-papel fam-papel-1" />
                            <span className="fam-papel fam-papel-2" />
                            <span className="fam-papel fam-papel-3" />
                            <span className="fam-papel fam-papel-4" />
                            <span className="fam-papel fam-papel-5" />
                            <span className="fam-papel fam-papel-6" />
                            <span className="fam-caja" />
                            <span className="fam-tapa" />
                        </div>

                        <p id="fam-titulo" className="fam-titulo">¡Estás usando un cupón FAMILIAR!</p>
                        <p className="fam-texto">{cupon.mensaje}</p>

                        <p className="fam-ejemplo">
                            <s>{formatoPrecio(PRECIO_EJEMPLO)}</s>
                            <Icono nombre="derecha" />
                            <strong>{formatoPrecio(precioRebajado)}</strong>
                        </p>

                        <button
                            type="button"
                            ref={botonRef}
                            className="pdp-boton fam-boton"
                            onClick={() => setAbierto(false)}
                        >
                            Ver los juguetes
                        </button>

                        <p className="fam-nota">¡Es solamente para nuestra familia! Mantenlo así por favor</p>
                    </div>
                </div>
            )}

            {mostrarBarra && (
                <div className="fam-barra">
                    <div className="fam-barra-caja">
                        <Icono nombre="regalo" />
                        <div>
                            <p className="fam-barra-titulo">Cupón FAMILIAR activo</p>
                            <p className="fam-barra-nota">
                                Ahorras {formatoPrecio(REGLA_POR_JUGUETE.descuentoAlto)} en cada juguete
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Avisocupon
