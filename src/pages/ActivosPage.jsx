import { useState } from "react";
import { useEffect } from "react";
import ActivoList from "../components/ActivoList";
import ActivoForm from "../components/ActivoForm";
import FiltroEstado from "../components/FiltroEstado";

const ActivosPage = () => {
  const [activos, setActivos] = useState([
    { id: 1, nombre: "Laptop", estado: "Activo" },
    { id: 2, nombre: "Impresora", estado: "Inactivo" }
  ]);

  const [estadoFiltro, setEstadoFiltro] = useState("Todos");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  setLoading(true);

  setTimeout(() => {
    try {
      // simulamos respuesta backend
      const data = [
        { id: 1, nombre: "Laptop", estado: "Activo" },
        { id: 2, nombre: "Impresora", estado: "Inactivo" }
      ];

      setActivos(data);
      setError(null);
    } catch (err) {
      setError("Error cargando activos");
    } finally {
      setLoading(false);
    }
  }, 1000);
}, []);

  const agregarActivo = (nuevoActivo) => {
    setActivos((prev) => [...prev, nuevoActivo]);
  };

  const eliminarActivo = (id) => {
    setActivos((prev) =>
      prev.filter((activo) => activo.id !== id)
    );
  };

  const activosFiltrados =
    estadoFiltro === "Todos"
      ? activos
      : activos.filter(
          (activo) => activo.estado === estadoFiltro
        );

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;      

  return (
    <div>
      <h2>Módulo de Activos</h2>

      <ActivoForm onAgregar={agregarActivo} />

      <FiltroEstado
        estadoFiltro={estadoFiltro}
        onCambiarFiltro={setEstadoFiltro}
      />

      <ActivoList
        activos={activosFiltrados}
        onEliminar={eliminarActivo}
      />
    </div>
  );
};

export default ActivosPage;