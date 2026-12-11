import { itemDesdeCarrito, track } from "../helpers/analytics"
import useBlackfriday from "../hooks/useBlackfriday"
import { precioAntes, textoPorcentaje } from "../helpers/blackfriday"
import { descuentoDelJuguete } from "../helpers/cupones"
import usePagina from "../hooks/usePagina"

// Solo GA4: en Meta, AddToCart queda para la intención de compra en la página de producto
const reportarCambio = (evento, item, unidades) => {
    const itemGA4 = { ...itemDesdeCarrito(item), quantity: unidades }
    track(evento, { value: itemGA4.price * unidades, items: [itemGA4] })
}

const Itemcheckout = ({item, carritomostrar, setCarritoMostrar}) => {

    const { id, nombre, imagen, cantidad, precio } = item
    const blackfriday = useBlackfriday()
    const { cupon } = usePagina()

    /*
    El carrito guarda el precio normal. Si hay cupón familiar, la fila muestra el
    precio ya rebajado y tacha el de siempre, para que cuadre con lo que vio afuera.
    */
    const rebajaCupon = descuentoDelJuguete(cupon, precio)
    const precioFila = (precio - rebajaCupon) * cantidad

    const eliminaritem = () => {
        const nuevocarrito = carritomostrar.filter(item => item.id !== id)
        setCarritoMostrar(nuevocarrito);
        reportarCambio('remove_from_cart', item, Number(cantidad))

    }

    //La cantidad se edita aqui (en la pagina de producto ya no hay selector)
    const cambiarcantidad = (cambio) => {
        const nuevacantidad = Number(cantidad) + cambio
        if (nuevacantidad < 1) return
        const nuevocarrito = carritomostrar.map(producto => producto.id === id ? { ...producto, cantidad: nuevacantidad } : producto)
        setCarritoMostrar(nuevocarrito);
        reportarCambio(cambio > 0 ? 'add_to_cart' : 'remove_from_cart', item, Math.abs(cambio))
    }

  return (
    <li className="chk-item">
        <img src={imagen} className="chk-item-imagen" alt="" />
        <div className="chk-item-texto">
            <p className="chk-item-nombre">{nombre}</p>
            {blackfriday.activo && <span className="card-pct chk-item-pct">{textoPorcentaje}</span>}
            <div className="chk-item-acciones">
                <div className="cantidad-stepper" role="group" aria-label={`Cantidad de ${nombre}`}>
                    <button type="button" onClick={() => cambiarcantidad(-1)} disabled={Number(cantidad) <= 1} aria-label="Quitar una unidad">−</button>
                    <span aria-live="polite">{cantidad}</span>
                    <button type="button" onClick={() => cambiarcantidad(1)} aria-label="Agregar una unidad">+</button>
                </div>
                <button type="button" className="chk-item-eliminar" onClick={() => eliminaritem()}>Eliminar</button>
            </div>
        </div>
        <p className="chk-item-precio">
            {`$${precioFila.toLocaleString('es-CO', { maximumFractionDigits: 0 })}`}
            {rebajaCupon > 0 ? (
                <s>{`$${(precio*cantidad).toLocaleString('es-CO')}`}</s>
            ) : blackfriday.activo && (
                <s>{`$${(precioAntes(precio)*cantidad).toLocaleString('es-CO')}`}</s>
            )}
        </p>
    </li>
  )
}

export default Itemcheckout
