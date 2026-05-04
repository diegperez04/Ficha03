import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import InputNombre from "./Componentes/InputNombre";
import Formulario from "./Componentes/Formulario";
import "./App.css";

function App() {
  return (
    <div>
      <InputNombre />
      <Formulario />
    </div>
  );
}

export default App;
