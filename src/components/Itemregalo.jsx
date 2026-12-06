import productosdb from "./Productosdb"
import Icono from "./Icono"
import { imagenPrincipal } from "../helpers/imagenes"

/*
El regalo de un cupón se ve como un producto más del pedido, debajo de lo que la
persona agregó al carrito, pero no se edita: no lleva cantidad ni “Eliminar”, porque
entra y sale con el cupón. El precio dice GRATIS.

La foto sale del catálogo cuando el cupón trae `idregalo`; si el regalo no es un
producto de la tienda, en su lugar va el icono de regalo.
*/
const Itemregalo = ({ nombre, codigo, idregalo }) => {

    const producto = idregalo == null ? null : productosdb.find(item => item.id === idregalo)
    const foto = producto ? imagenPrincipal(producto) : null

    return (
        <li className="chk-item chk-item-regalo">
            {foto ? (
                <img src={foto} className="chk-item-imagen" alt="" loading="lazy" decoding="async" />
            ) : (
                <span className="chk-item-imagen chk-regalo-icono"><Icono nombre="regalo" /></span>
            )}
            <div className="chk-item-texto">
                <p className="chk-item-nombre">{nombre}</p>
                <p className="chk-regalo-nota">Regalo de tu cupón {codigo}</p>
            </div>
            <p className="chk-item-precio chk-regalo-precio">GRATIS</p>
        </li>
    )
}

export default Itemregalo
