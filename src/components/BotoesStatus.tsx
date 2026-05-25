import type { FiltroStatus } from "../types/rickandmorty";

interface Props {
  filtroAtivo: FiltroStatus;
  onFiltroChange: (
    status: FiltroStatus
  ) => void;
}

function BotoesStatus({
  filtroAtivo,
  onFiltroChange,
}: Props) {
  const opcoes: FiltroStatus[] = [
    "all",
    "alive",
    "dead",
    "unknown",
  ];

  return (
    <div className="filtros">
      {opcoes.map((op) => (
        <button
          key={op}
          className={
            filtroAtivo === op ? "ativo" : ""
          }
          onClick={() => onFiltroChange(op)}
        >
          {op}
        </button>
      ))}
    </div>
  );
}

export default BotoesStatus;