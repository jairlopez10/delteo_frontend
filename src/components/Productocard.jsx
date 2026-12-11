import { useNavigate } from "react-router-dom";
import usePagina from "../hooks/usePagina";
import { itemDesdeProducto, track } from "../helpers/analytics";
import useBlackfriday from "../hooks/useBlackfriday";
import { imagenPrincipal } from "../helpers/imagenes"
import { precioAntes, textoPorcentaje } from "../helpers/blackfriday";
import { descuentoDelJuguete } from "../helpers/cupones";

// lista e indice: solo los listados que se miden (el catálogo mayorista no los pasa)
const Productocard = ({producto, lista, indice}) => {

    const {titulo, precio, preciomayorista, edad2} = producto;

    const { pagina, cupon } = usePagina();
    const blackfriday = useBlackfriday();
    let tipocliente;
    let precioshow
    const envios = {
      pequeno: 10000,
      grande: 20000
    }

    if (pagina === "mayorista") {
      precioshow = preciomayorista
      tipocliente = "m";
    } else {
      //Define el precio del articulo con envio segun su precio base
      if(precio >= 20000){
        precioshow = precio + envios.grande
      } else {
        precioshow = precio + envios.pequeno
      }
      
      tipocliente = "d"
    }
     
    /*
    Cupón familiar: baja el precio de cada juguete, así que la tarjeta ya lo muestra
    con el descuento y tacha el precio de siempre. El mayorista queda fuera, igual
    que las campañas y los badges.
    */
    const rebajaCupon = tipocliente === "d" ? descuentoDelJuguete(cupon, precioshow) : 0
    const precioSinCupon = precioshow
    precioshow = precioshow - rebajaCupon

    const navegar = useNavigate();

    //Reemplaza el espacio por un - para que la url se pueda compartir
    const titulourl = titulo.replace(/ /g, "-");

    const abrir = () => {
      if (lista) {
        track('select_item', {
          item_list_id: lista.id,
          item_list_name: lista.nombre,
          items: [itemDesdeProducto(producto, { index: indice, item_list_id: lista.id, item_list_name: lista.nombre })]
        })
      }
      navegar(`/${titulourl}/${tipocliente}`)
    }

  return (
    <>
        <div className="productocard cursor-pointer" onClick={abrir}>
            <div className="div-imagen-prodcard">
              {/* El mayorista no entra en la campaña */}
              {blackfriday.activo && tipocliente === "d" && <span className="card-pct">{textoPorcentaje}</span>}
              <img src={imagenPrincipal(producto)} className="cursor-pointer imagencard" alt={`Imagen ${titulo}`} />
            </div>
            <div className="contenidocard">
                <p className="titulo cursor-pointer hover:underline" >{titulo}</p>
                {edad2 && tipocliente === "d" && <span className="card-edad">{edad2.replace(/\D/g, '')}+ años</span>}
                <p className="precio cursor-pointer" >{tipocliente === "d" ? "" : "Precio Mayorista:"} <span className={`${tipocliente === "d" ? "" : "preciocard"}`}>{`$${precioshow.toLocaleString('es-CO')}`}</span>
                  {rebajaCupon > 0 ? (
                    <s className="card-antes">{`$${precioSinCupon.toLocaleString('es-CO')}`}</s>
                  ) : blackfriday.activo && tipocliente === "d" && (
                    <s className="card-antes">{`$${precioAntes(precioshow).toLocaleString('es-CO')}`}</s>
                  )}
                </p>
                {tipocliente === "m" ? (
                  <>
                    <p className="precio cursor-pointer" >Precio Sugerido: <span className="preciocard">{`$${precio.toLocaleString('es-CO')}`}</span></p>
                  </>
                ) : (
                  <>
                  </>
                )}

                {/*<Link className="informacion">Ver Más</Link>*/}
            </div>
        </div>
    </>
  )
}

export default Productocard