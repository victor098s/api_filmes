import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { BrowserRouter, data, NavLink, Route, Routes } from "react-router-dom";
import "./App.css";

function App() {
  const [nome, setNome] = useState("");
  const [filme, setFilme] = useState([]);
  const [filmeSelecionado, setFilmeSelecionado] = useState(null);

  async function buscarFilme() {
    try {
      const response = await fetch(
        `https://imdb.iamidiotareyoutoo.com/search?q=${nome}`,
      );
      if (!response.ok) {
        alert(`Não foi possível encontrar o filme !`);
      }

      const data = await response.json();

      setFilme(data.description);
    } catch (erro) {
      alert(`Não foi possível encontrar o filme ${nome}`, erro.message);
    }
  }

  return (
    <BrowserRouter>
      <div className="inputsDePesquisa">
        <input
          className="inputNome"
          type="text"
          placeholder="Nome do filme..."
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <button className="btnSubmit" onClick={buscarFilme}>
          Buscar
        </button>
      </div>

      <main>
        <div className="cards">
          {filme.map((f, i) => (
            <div
              className="card"
              key={i}
              onClick={() => setFilmeSelecionado(f)}
            >
              <h2 className="title">{f["#TITLE"]}</h2>
              <img className="imgs" src={f["#IMG_POSTER"]} alt={f["#TITLE"]} />
              <h4>{f["#YEAR"]}</h4>
              <h4>{f["#ACTORS"]}</h4>
            </div>
          ))}
        </div>

        {filmeSelecionado && (
          <div className="containerFilmeInfo">
            <h2>Titulo: {filmeSelecionado["#TITLE"]}</h2>
            <img
              src={filmeSelecionado["#IMG_POSTER"]}
              alt={filmeSelecionado["#TITLE"]}
            />
            <h3>Ano: {filmeSelecionado["#YEAR"]}</h3>
            <h3>Rank: {filmeSelecionado["#RANK"]}</h3>
            <h3>Atores: {filmeSelecionado["#ACTORS"]}</h3>
            <a href={filmeSelecionado["#IMDB_URL"]} target="_blank">
              Clique aqui
            </a>
            <h4>
              ID do IMDB: <span>{filmeSelecionado["#IMDB_ID"]}</span>
            </h4>

            <button onClick={() => setFilmeSelecionado(null)}> Fechar</button>
          </div>
        )}
      </main>

      <footer>&copy, Todos os direitos reservados</footer>
    </BrowserRouter>
  );
}

export default App;
