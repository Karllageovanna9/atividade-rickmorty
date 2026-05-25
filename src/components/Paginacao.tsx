interface Props {
  pagina: number;
  totalPaginas: number;
  onPaginaChange: (pagina: number) => void;
}

function Paginacao({
  pagina,
  totalPaginas,
  onPaginaChange,
}: Props) {
  return (
    <div
      style={{
        marginTop: "20px",
        display: "flex",
        gap: "10px",
      }}
    >
      <button
        disabled={pagina === 1}
        onClick={() =>
          onPaginaChange(pagina - 1)
        }
      >
        ← Anterior
      </button>

      <span>
        Página {pagina} de {totalPaginas}
      </span>

      <button
        disabled={pagina === totalPaginas}
        onClick={() =>
          onPaginaChange(pagina + 1)
        }
      >
        Próxima →
      </button>
    </div>
  );
}

export default Paginacao;