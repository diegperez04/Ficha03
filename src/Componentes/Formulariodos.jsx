import { useState } from "react";

function Formulariodos({ setDatos }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();

    setDatos({
      titulo: titulo,
      descripcion: descripcion,
    });
  };
  return (
    <div className="mt-3">
      <form onSubmit={manejarSubmit}>
        <input
          className="form-control"
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <input
          className="form-control"
          type="text"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Formulariodos;
