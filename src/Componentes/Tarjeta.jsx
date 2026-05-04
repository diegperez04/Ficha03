function Tarjeta({ datos }) {
  return (
    <div className="mt-3">
      <h1 className="fs-4">Datos enviados:</h1>
      <p>Título: {datos.titulo}</p>
      <p>Descripción: {datos.descripcion}</p>
    </div>
  );
}

export default Tarjeta;
