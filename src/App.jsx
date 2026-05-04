import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import InputNombre from "./Componentes/InputNombre";
import Formulario from "./Componentes/Formulario";
import Formulariodos from "./Componentes/Formulariodos";
import Tarjeta from "./Componentes/Tarjeta";
import "./App.css";

function App() {
  const [datos, setDatos] = useState(null);
  return (
    <div>
      <InputNombre />
      <Formulario />
      <div>
        {datos === null ? (
          <Formulariodos setDatos={setDatos} />
        ) : (
          <Tarjeta datos={datos} />
        )}
      </div>
    </div>
  );
}

export default App;
