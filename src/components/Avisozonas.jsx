import { useEffect, useRef, useState } from "react"
import usePagina from "../hooks/usePagina"
import { marcarOcurrido, yaOcurrio } from "../helpers/analytics"
import { configEntrega, COBERTURA_LIMITADA, formatearHora } from "../helpers/entregas"

/*
Aviso de cobertura: mientras las transportadoras estén congestionadas, solo se
reciben pedidos de Bogotá, Chía, Cota y Soacha, y esto se lo decimos a la persona
apenas entra, en cualquier página.

Se abre una sola vez por pestaña (el mismo guard de sessionStorage que usa el aviso
del cupón), así que no reaparece al navegar ni al recargar.

El interruptor es COBERTURA_LIMITADA en helpers/entregas.js: en false, este aviso
desaparece solo y no hay que tocar nada aquí.
*/

// En el checkout no sale: ahí la persona ya está comprando y el campo de ciudad le
// dice lo mismo sin taparle el formulario. En la confirmación tampoco: ya compró.
const PAGINAS_SIN_AVISO = ['checkout', 'otros']

const CLAVE = 'aviso_zonas_dic2026'

const Avisozonas = () => {

    const { pagina } = usePagina()
    const [abierto, setAbierto] = useState(false)
    const botonRef = useRef(null)

    const silenciado = PAGINAS_SIN_AVISO.includes(pagina)

    useEffect(() => {
        if (!COBERTURA_LIMITADA || silenciado || yaOcurrio(CLAVE)) return
        marcarOcurrido(CLAVE)
        setAbierto(true)
    }, [silenciado])

    // Cerrar con Esc y bloquear el fondo mientras está abierto, como los otros avisos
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

    if (!abierto) return null

    return (
        <div className="zon-fondo" onClick={() => setAbierto(false)}>
            <div
                className="zon-tarjeta"
                role="dialog"
                aria-modal="true"
                aria-labelledby="zon-titulo"
                onClick={evento => evento.stopPropagation()}
            >
                <button
                    type="button"
                    className="zon-cerrar"
                    aria-label="Cerrar el aviso"
                    onClick={() => setAbierto(false)}
                >
                    ×
                </button>

                {/* Mapa de la sabana: los cuatro puntos aparecen uno tras otro */}
                <div className="zon-mapa">
                    <svg viewBox="0 0 310 146" aria-label="Mapa de Bogotá y la sabana con las cuatro zonas de entrega" role="img">
                        <path d="M118 8 L186 14 L214 52 L206 104 L168 136 L112 132 L82 98 L80 48 Z" fill="#D7E4F8" />
                        <path d="M118 8 L186 14 L214 52 L206 104 L168 136 L112 132 L82 98 L80 48 Z" fill="none" stroke="#B9CDEE" strokeWidth="1.5" />
                        <path className="zon-ruta" d="M138 22 L60 56 L132 70 L148 118" fill="none" stroke="#004EBC" strokeWidth="2" strokeLinecap="round" opacity=".45" />
                        <circle className="zon-onda" cx="132" cy="70" r="12" fill="#004EBC" opacity=".3" />
                    </svg>

                    <span className="zon-pin zon-pin-1" style={{ left: '36%', top: '32%' }}>
                        <i className="zon-punto zon-punto-grande" />
                        <small>Bogotá</small>
                    </span>
                    <span className="zon-pin zon-pin-2" style={{ left: '13%', top: '23%' }}>
                        <i className="zon-punto" />
                        <small>Cota</small>
                    </span>
                    <span className="zon-pin zon-pin-3" style={{ left: '40%', top: '68%' }}>
                        <i className="zon-punto" />
                        <small>Soacha</small>
                    </span>
                    <span className="zon-pin zon-pin-4" style={{ left: '42%', top: '7%' }}>
                        <i className="zon-punto" />
                        <small>Chía</small>
                    </span>
                </div>

                <p id="zon-titulo" className="zon-titulo">
                    Esta semana SOLO entregas en Bogotá, Cota, Chía y Soacha
                </p>

                <p className="zon-texto">
                    Las transportadoras están congestionadas por fuera de estas zonas.
                    Preferimos no prometerte una fecha que no se cumplirá 🚚
                </p>

                <div className="zon-verde">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 7v5l3 2" />
                        <circle cx="12" cy="12" r="9" />
                    </svg>
                    <p>
                        Pides antes de las {formatearHora(configEntrega.horaCorte)} y llega <strong>hoy mismo</strong>.
                        Después de esa hora, el siguiente día hábil.
                    </p>
                </div>

                <button
                    type="button"
                    ref={botonRef}
                    className="pdp-boton zon-boton"
                    onClick={() => setAbierto(false)}
                >
                    Entendido
                </button>

                <p className="zon-nota">Volvemos al resto del país apenas se normalice</p>
            </div>
        </div>
    )
}

export default Avisozonas
