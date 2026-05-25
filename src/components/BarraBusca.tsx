import { useEffect, useRef } from "react";

interface Props {
  busca: string;
  onBuscaChange: (valor: string) => void;
}

function BarraBusca({
  busca,
  onBuscaChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <input
      ref={inputRef}
      type="text"
      value={busca}
      onChange={(e) =>
        onBuscaChange(e.target.value)
      }
      placeholder="🔍 Buscar personagem..."
    />
  );
}

export default BarraBusca;