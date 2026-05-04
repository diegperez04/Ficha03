import { useState } from "react";

function Formulario() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <form onSubmit={manejarSubmit}>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="number"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
        />

        <button type="submit">Enviar</button>
      </form>

      <p>Nombre: {nombre}</p>
      <p>Edad: {edad}</p>
    </div>
  );
}

export default Formulario;
