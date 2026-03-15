import { useState } from "react";
import "./App.css";

function App() {

    const [alcool, setAlcool] = useState("");
    const [gasolina, setGasolina] = useState("");
    const [resultado, setResultado] = useState("");

    function calcular() {

      const a = parseFloat(alcool);
      const g = parseFloat(gasolina);

      if (!a || !g) {
        setResultado("Digite os valores");
        return
      }

      const conta = a / g;

      if (conta < 0.7) {
        setResultado("Melhor usar Álcool");
      } else {
        setResultado("Melhor usar Gasolina");
      }
    }

    return (
        <div className="container">

          <img
          src="https://cdn-icons-png.flaticon.com/128/3166/3166114.png"
          className="logo"
          />

            <h1>Qual a melhor opção?</h1>

            <input
              type="number"
              placeholder="Preço do Álcool"
              value={alcool}
              onChange={(e) => setAlcool(e.target.value)}
            />

            <input
              type="number"
              placeholder="Preço da Gasolina"
              value={gasolina}
              onChange={(e) => setGasolina(e.target.value)}
            />

            <button onClick={calcular}>
                Calcular
            </button>

            <h2>{resultado}</h2>

          </div>
    );
}

export default App;