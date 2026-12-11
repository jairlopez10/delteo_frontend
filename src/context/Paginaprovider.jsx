import { createContext, useState } from "react";
import { buscarCupon, leerCuponActivo } from "../helpers/cupones";

const Paginacontext = createContext();

const Paginaprovider = ({children}) => {

    const [pagina, setpagina] = useState('inicio');
    const [contador, setContador] = useState(0);
    /*
    Cupón puesto. Vive aquí y no dentro del checkout porque el cupón familiar baja el
    precio de cada juguete, así que el listado, la home y la ficha también tienen que
    saber cuál está puesto. Arranca con el que quedó guardado en el navegador.
    */
    const [cupon, setCupon] = useState(() => buscarCupon(leerCuponActivo()));

    return (
        <Paginacontext.Provider value={{
            pagina,
            setpagina,
            contador,
            setContador,
            cupon,
            setCupon
        }} >
            {children}
        </Paginacontext.Provider>
    )
}

export {
    Paginaprovider
}

export default Paginacontext