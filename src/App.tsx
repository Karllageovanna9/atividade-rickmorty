import { useMemo, useState } from "react";

import "./App.css";

import type {
  FiltroStatus,
  RespostaAPI,
} from "./types/rickandmorty";

import { useFetch } from "./hooks/useFetch";

import { useDebounce } from "./hooks/useDebounce";

import BarraBusca from "./components/BarraBusca";

import BotoesStatus from "./components/BotoesStatus";

import CartaoPersonagem from "./components/CartaoPersonagem";

import Paginacao from "./components/Paginacao";

import { useFavoritos } from "./contexts/FavoritosContext";

function App() {
  const [pagina, setPagina] =
    useState(1);

  const [busca, setBusca] =
    useState("");

  const [filtro, setFiltro] =
    useState<FiltroStatus>("all");

  const buscaDebounced =
    useDebounce(busca, 400);

  const url = `https://rickandmortyapi.com/api/character?page=${pagina}${
    filtro !== "all"
      ? `&status=${filtro}`
      : ""
  }`;

  const { dados, loading, erro } =
    useFetch<RespostaAPI>(url);

  const personagens =
    useMemo(() => {
      return (
        dados?.results.filter((p) =>
          p.name
            .toLowerCase()
            .includes(
              buscaDebounced.toLowerCase()
            )
        ) || []
      );
    }, [dados, buscaDebounced]);

  const { totalFavoritos } =
    useFavoritos();

  function handleFiltroChange(
    novoFiltro: FiltroStatus
  ) {
    setFiltro(novoFiltro);
    setPagina(1);
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>
            🧬 Painel de Personagens
          </h1>

          <p className="subtitulo">
            Rick and Morty API
          </p>
        </div>

        <div className="contador">
          ❤️ {totalFavoritos}
        </div>
      </header>

      <div className="controles">
        <BarraBusca
          busca={busca}
          onBuscaChange={setBusca}
        />

        <BotoesStatus
          filtroAtivo={filtro}
          onFiltroChange={
            handleFiltroChange
          }
        />
      </div>

      {loading && (
        <p>Carregando...</p>
      )}

      {erro && <p>{erro}</p>}

      <div className="grid">
        {personagens.map((p) => (
          <CartaoPersonagem
            key={p.id}
            personagem={p}
          />
        ))}
      </div>

      {dados && (
        <Paginacao
          pagina={pagina}
          totalPaginas={
            dados.info.pages
          }
          onPaginaChange={
            setPagina
          }
        />
      )}
    </div>
  );
}

export default App;