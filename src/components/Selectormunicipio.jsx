import { useEffect, useId, useState } from "react"
import { ZONAS_TEXTO } from "../helpers/entregas"

// Campo "Ciudad o municipio" con buscador sobre la lista DANE (combobox accesible)
const Selectormunicipio = ({ municipio, onElegir, buscar, error, describedBy, inputRef, onBlur }) => {

  const [texto, setTexto] = useState(municipio?.etiqueta || '')
  const [abierto, setAbierto] = useState(false)
  const [activo, setActivo] = useState(0)
  const idLista = useId()

  // Si el municipio llega después (borrador o ciudad de la PDP), se refleja en el campo
  useEffect(() => {
    if (municipio) setTexto(municipio.etiqueta)
  }, [municipio])

  const opciones = buscar ? buscar(texto === municipio?.etiqueta ? '' : texto) : []
  // Los que no tienen cobertura se ven en la lista (para que uno encuentre su municipio
  // y entienda el porqué) pero no se pueden elegir, así que el teclado los salta.
  const elegibles = opciones.filter(opcion => opcion.cubierto !== false)
  const sinCobertura = opciones.length > 0 && elegibles.length === 0
  // Nunca se resalta una opción que no se puede elegir: si el activo cayó en una sin
  // cobertura, no hay resaltado y Enter no hace nada.
  const resaltado = opciones[activo]?.cubierto === false ? -1 : activo

  const elegir = opcion => {
    if (opcion.cubierto === false) return
    onElegir(opcion)
    setTexto(opcion.etiqueta)
    setAbierto(false)
  }

  const moverA = paso => setActivo(indice => {
    const posicion = elegibles.indexOf(opciones[indice])
    const siguiente = Math.min(Math.max((posicion === -1 ? 0 : posicion) + paso, 0), elegibles.length - 1)
    return opciones.indexOf(elegibles[siguiente])
  })

  const alTeclear = e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setAbierto(true)
      moverA(1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      moverA(-1)
    } else if (e.key === 'Enter' && abierto && opciones[resaltado]) {
      e.preventDefault()
      elegir(opciones[resaltado])
    } else if (e.key === 'Escape') {
      setAbierto(false)
    }
  }

  return (
    <div className="chk-combo">
      <input
        ref={inputRef}
        id="ciudad"
        name="ciudad"
        type="text"
        role="combobox"
        autoComplete="off"
        autoCapitalize="words"
        spellCheck="false"
        placeholder="Escribe tu ciudad o municipio"
        className={`chk-input ${error ? 'con-error' : ''} ${municipio ? 'valido' : ''}`}
        aria-expanded={abierto && opciones.length > 0}
        aria-controls={idLista}
        aria-autocomplete="list"
        aria-activedescendant={abierto && opciones[resaltado] ? `${idLista}-${opciones[resaltado].codigo}` : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        value={texto}
        onChange={e => {
          setTexto(e.target.value)
          setActivo(0)
          setAbierto(true)
          if (municipio) onElegir(null)
        }}
        onFocus={() => setAbierto(true)}
        onBlur={() => {
          setAbierto(false)
          onBlur?.()
        }}
        onKeyDown={alTeclear}
      />
      {abierto && opciones.length > 0 && (
        <ul className="chk-combo-lista" id={idLista} role="listbox">
          {opciones.map((opcion, indice) => (
            <li
              key={opcion.codigo}
              id={`${idLista}-${opcion.codigo}`}
              role="option"
              aria-selected={indice === resaltado}
              aria-disabled={opcion.cubierto === false || undefined}
              className={`${indice === resaltado ? 'activo' : ''}${opcion.cubierto === false ? ' sin-cobertura' : ''}`.trim()}
              // mousedown en vez de click: se elige antes de que el input pierda el foco
              onMouseDown={e => {
                e.preventDefault()
                elegir(opcion)
              }}
            >
              <strong>{opcion.nombre}</strong>
              {opcion.codigo !== '11001' && <span>{opcion.departamento}</span>}
              {opcion.cubierto === false && <em>Sin cobertura esta semana</em>}
            </li>
          ))}
        </ul>
      )}
      {abierto && buscar && texto.trim().length > 1 && opciones.length === 0 && (
        <p className="chk-combo-vacio">No encontramos ese municipio. Revisa cómo está escrito.</p>
      )}
      {abierto && sinCobertura && (
        <p className="chk-combo-vacio">
          Las transportadoras están congestionadas y ahí no llegaríamos a tiempo.
          Esta semana solo entregamos en {ZONAS_TEXTO}.
        </p>
      )}
    </div>
  )
}

export default Selectormunicipio
