import React from "react";
import { LuFileX } from "react-icons/lu";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";

interface NoReportsFoundFallbackProps {
  isFilterActive?: boolean;
  onClearFilters?: () => void;
}

const NoReportsFoundFallback: React.FC<NoReportsFoundFallbackProps> = ({
  isFilterActive = false,
  onClearFilters,
}) => (
  <EmptyStateFallback
    icon={<LuFileX size={28} aria-hidden="true" />}
    title="Nenhum relatório encontrado"
    description={
      isFilterActive
        ? "Nenhum relatório corresponde aos filtros aplicados."
        : "Ainda não há relatórios gerados na plataforma."
    }
    size="small"
    variant="default"
    centered
    cta={
      isFilterActive && onClearFilters ? (
        <Button variant="outline" scheme="admin" size="sm" onClick={onClearFilters}>
          Limpar filtros
        </Button>
      ) : undefined
    }
  />
);

export default NoReportsFoundFallback;
