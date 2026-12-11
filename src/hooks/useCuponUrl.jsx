/*
Cupón que llega en el enlace (?cupon=BASTA26), en cualquier página de la tienda.

Lo guarda en el navegador para que el checkout lo aplique solo y manda a GA4 el
evento coupon_from_link una sola vez por pestaña y por código. El código que no
existe se ignora: no se guarda nada y no se avisa nada.

El parámetro se queda en la URL a propósito: así GA4 ve la página de entrada con
el cupón y los utm_* del enlace, sin que una redirección le cambie la sesión.
*/
import { useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { buscarCupon, guardarCuponActivo, PARAM_CUPON } from "../helpers/cupones"
import usePagina from "./usePagina"
import { marcarOcurrido, track, yaOcurrio } from "../helpers/analytics"

const useCuponUrl = () => {
    const [parametros] = useSearchParams()
    const { setCupon } = usePagina()
    const codigoDelEnlace = parametros.get(PARAM_CUPON)

    useEffect(() => {
        const cupon = buscarCupon(codigoDelEnlace)
        if (!cupon) return
        guardarCuponActivo(cupon.codigo)
        // Toda la tienda muestra los precios con este cupón desde ya
        setCupon(cupon)

        // Una visita pasa por varias páginas: el evento sale una vez, no en cada una
        const clave = `coupon_from_link_${cupon.codigo}`
        if (yaOcurrio(clave)) return
        marcarOcurrido(clave)
        track('coupon_from_link', { coupon: cupon.codigo })
        // setCupon no cambia entre renders
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [codigoDelEnlace])
}

export default useCuponUrl
