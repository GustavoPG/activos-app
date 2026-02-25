const FiltroEstado = ({ estadoFiltro, onCambiarFiltro }) => {
  return (
    <div>
      <label>Filtrar: </label>
      <select
        value={estadoFiltro}
        onChange={(e) => onCambiarFiltro(e.target.value)}
      >
        <option value="Todos">Todos</option>
        <option value="Activo">Activo</option>
        <option value="Inactivo">Inactivo</option>
      </select>
    </div>
  );
};

export default FiltroEstado;