import React from "react";
import { LuLoaderCircle, LuSearch, LuSearchX, LuTriangleAlert } from "react-icons/lu";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./SearchStateFallback.module.scss";

export type SearchState = "idle" | "short" | "loading" | "empty" | "error";

interface SearchStateFallbackProps {
  state: SearchState;
  term: string;
  minChars: number;
  idleDescription: string;
  onRetry?: () => void;
}

/** Os estados sem resultado da busca do header — um só lugar para texto e ícone de cada um. */
const SearchStateFallback: React.FC<SearchStateFallbackProps> = ({
  state,
  term,
  minChars,
  idleDescription,
  onRetry,
}) => {
  const common = { size: "compact" as const, variant: "minimal" as const, className: styles.fallback };

  switch (state) {
    case "idle":
      return (
        <EmptyStateFallback {...common} icon={<LuSearch />} title="O que você procura?" description={idleDescription} />
      );
    case "short":
      return (
        <EmptyStateFallback
          {...common}
          icon={<LuSearch />}
          title="Continue digitando"
          description={`Digite ao menos ${minChars} letras para buscar.`}
        />
      );
    case "loading":
      return (
        <EmptyStateFallback
          {...common}
          icon={<LuLoaderCircle className={styles.spin} />}
          title="Buscando…"
          aria-live="polite"
        />
      );
    case "empty":
      return (
        <EmptyStateFallback
          {...common}
          icon={<LuSearchX />}
          title="Nada encontrado"
          description={`Nenhum resultado para “${term}”. Confira a grafia ou tente outro termo.`}
          aria-live="polite"
        />
      );
    case "error":
      return (
        <EmptyStateFallback
          {...common}
          icon={<LuTriangleAlert />}
          title="Não foi possível buscar"
          description="Verifique sua conexão e tente de novo."
          aria-live="assertive"
          cta={
            onRetry && (
              <Button scheme="neutral" variant="outline" size="xs" onClick={onRetry}>
                Tentar de novo
              </Button>
            )
          }
        />
      );
  }
};

export default SearchStateFallback;
