import { useState } from "react";

const ActivoForm = ({ onAgregar }) => {
  const [nombre, setNombre] = useState("");
  const [estado, setEstado] = useState("Activo");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nombre.trim()) return;

    const nuevoActivo = {
      id: Date.now(),
      nombre,
      estado
    };

    onAgregar(nuevoActivo);

    setNombre("");
    setEstado("Activo");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nombre del activo"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <select
        value={estado}
        onChange={(e) => setEstado(e.target.value)}
      >
        <option value="Activo">Activo</option>
        <option value="Inactivo">Inactivo</option>
      </select>

      <button type="submit">Agregar</button>
    </form>
  );
};

export default ActivoForm;