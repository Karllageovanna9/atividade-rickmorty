export interface Personagem {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

export interface RespostaAPI {
  info: {
    pages: number;
  };

  results: Personagem[];
}

export type FiltroStatus =
  | "all"
  | "alive"
  | "dead"
  | "unknown";