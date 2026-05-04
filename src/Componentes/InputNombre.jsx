import { useState } from "react";

function InputNombre() {
  const [nombre, setNombre] = useState("");

  return (
    <div>
      <input
        className="form-control"
        placeholder="Nombre"
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <p>Hola {nombre}</p>
    </div>
  );
}

export default InputNombre;
