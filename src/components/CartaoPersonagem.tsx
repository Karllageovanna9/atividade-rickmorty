import { memo } from "react";

import type { Personagem } from "../types/rickandmorty";

import { useFavoritos } from "../contexts/FavoritosContext";

interface Props {
  personagem: Personagem;
}

const CartaoPersonagem = memo(
  function CartaoPersonagem({
    personagem,
  }: Props) {
    const {
      toggleFavorito,
      isFavorito,
    } = useFavoritos();

    const favoritado =
      isFavorito(personagem.id);

    return (
      <div
        className={`card ${
          favoritado
            ? "card-favorito"
            : ""
        }`}
      >
        <img
          src={personagem.image}
          alt={personagem.name}
        />

        <div className="info">
          <h3>{personagem.name}</h3>

          <span>
            {personagem.status}
          </span>

          <p>{personagem.species}</p>

          <button
            onClick={() =>
              toggleFavorito(
                personagem.id
              )
            }
          >
            {favoritado
              ? "❤️"
              : "🤍"}
          </button>
        </div>
      </div>
    );
  }
);

export default CartaoPersonagem;