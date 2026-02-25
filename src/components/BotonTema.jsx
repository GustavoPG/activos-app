import { useTema } from "../context/TemaContext"

function BotonTema() {
  const { oscuro, toggleTema } = useTema()

  return (
    <button onClick={toggleTema}>
      {oscuro ? '☀️ Modo claro' : '🌙 Modo oscuro'}
    </button>
  )
}

export default BotonTema