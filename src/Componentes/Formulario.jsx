import { useState } from "react";

function Formulario() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();
    alert(`Nombre: ${nombre}. Edad: ${edad}`);
  };

  return (
    <div>
      <form onSubmit={manejarSubmit}>
        <input
          className="form-control"
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          className="form-control"
          type="number"
          placeholder="Edad"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
        />

        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Formulario;
