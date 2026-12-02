import { useState } from "react";
import "./App.css";

function App() {
    const [ideias, setIdeias] = useState([]);
    const [novaIdeia, setNovaIdeia] = useState("");
    const [erro, setErro] = useState("");
  
    function adicionar(event) {
      event.preventDefault();
  
      if (novaIdeia.trim() === "") {
        setErro("Digite sua ideia antes de adicionar.");
      } else {
        const ideia = { id: Date.now(), texto: novaIdeia, feita: false };
        setIdeias([...ideias, ideia]);
        setNovaIdeia(""); 
        setErro(""); 
      }
    }
  
    function marcar(id) {
      const novaLista = ideias.map((ideia) => {
        if (ideia.id === id) {
          return { ...ideia, feita: !ideia.feita };
        } else {
          return ideia; 
        }
      });
      setIdeias(novaLista);
    }
  
    function remover(id) {
      const novaLista = ideias.filter((ideia) => ideia.id !== id);
      setIdeias(novaLista);
    }
  
    function digitar(event) {
      setNovaIdeia(event.target.value); 
    }
  
    const concluidas = ideias.filter((ideia) => ideia.feita).length;
  
    return (
      <div>
        <h1>Painel de Ideias</h1>
  
        <form onSubmit={adicionar}>
          <input value={novaIdeia} onChange={digitar} />
          <button type="submit">Adicionar</button>
        </form>

        {erro && <p className="erro">{erro}</p>}
  
        <ul>
          {ideias.map((ideia) => (
            <li key={ideia.id}>
              <input
                type="checkbox"
                checked={ideia.feita}
                onChange={() => marcar(ideia.id)}
              />
              <span className={ideia.feita ? "feita" : ""}>{ideia.texto}</span>
              <button onClick={() => remover(ideia.id)}>X</button>
            </li>
          ))}
        </ul>
  
        <p>{`${ideias.length} ideias no painel · ${concluidas} concluídas`}</p>
      </div>
    );
  }
  
  export default App;
  