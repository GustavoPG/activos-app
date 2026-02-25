const ActivoList = ({ activos, onEliminar }) => {
  return (
    <ul>
      {activos.map((activo) => (
        <li key={activo.id}>
          {activo.nombre} - {activo.estado}
          <button onClick={() => onEliminar(activo.id)}>
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
};

export default ActivoList;