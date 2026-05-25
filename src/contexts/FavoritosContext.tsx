import {
  createContext,
  useContext,
} from "react";

import type { ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface FavoritosContextType {
  favoritos: number[];

  toggleFavorito: (id: number) => void;

  isFavorito: (id: number) => boolean;

  totalFavoritos: number;
}

const FavoritosContext =
  createContext<FavoritosContextType>(
    {} as FavoritosContextType
  );

export function FavoritosProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [favoritos, setFavoritos] =
    useLocalStorage<number[]>(
      "favoritos",
      []
    );

  function toggleFavorito(id: number) {
    setFavoritos((prev) =>
      prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id]
    );
  }

  function isFavorito(id: number) {
    return favoritos.includes(id);
  }

  return (
    <FavoritosContext.Provider
      value={{
        favoritos,
        toggleFavorito,
        isFavorito,
        totalFavoritos:
          favoritos.length,
      }}
    >
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  return useContext(FavoritosContext);
}