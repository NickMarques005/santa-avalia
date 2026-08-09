import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuClipboardX, LuSearchX } from "react-icons/lu";

interface EmptyMyEvaluationFallbackProps {
  hasActiveFilters?: boolean;
}

const EmptyMyEvaluationFallback: React.FC<EmptyMyEvaluationFallbackProps> = ({
  hasActiveFilters,
}) => {
  return (
    <EmptyStateFallback
      icon={
        hasActiveFilters ? (
          <LuSearchX aria-hidden="true" />
        ) : (
          <LuClipboardX aria-hidden="true" />
        )
      }
      title="Nenhuma avaliação encontrada"
      description={
        hasActiveFilters
          ? "Não há avaliações que correspondam aos filtros selecionados."
          : "Você ainda não tem avaliações atribuídas."
      }
      size="medium"
      variant="minimal"
    />
  );
};

export default EmptyMyEvaluationFallback;
