import { useState } from "react";
import "./App.css";
// 1. Agregamos la importación de tus figuritas
import { stickers } from "./data/stickers";

function App() {
  // 2. Agregamos el console.log que exige la guía para mostrar el array
  console.log(stickers);

  return (
    <div>
      {/* 3. Cambiamos el texto de las tareas por el del álbum */}
      <h1>Álbum Mundial 2026</h1>
    </div>
  );
}

export default App;