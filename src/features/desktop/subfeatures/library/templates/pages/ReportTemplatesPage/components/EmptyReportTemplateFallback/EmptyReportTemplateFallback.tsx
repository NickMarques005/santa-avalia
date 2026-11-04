import React from "react";
import { LuChartBarBig } from "react-icons/lu";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";

interface EmptyReportTemplateFallbackProps {
  // Há busca/filtro ativo: a lista está vazia por causa dele, não porque não existam templates.
  filtered?: boolean;
  onClearFilters?: () => void;
}

const EmptyReportTemplateFallback: React.FC<EmptyReportTemplateFallbackProps> = ({ filtered = false, onClearFilters }) => {
  if (filtered) {
    return (
      <EmptyStateFallback
        icon={<LuChartBarBig />}
        title="Nenhum template encontrado com esses filtros."
        description="Ajuste a busca ou limpe os filtros para ver todos."
        size="small"
        variant="minimal"
        cta={
          onClearFilters && (
            <Button scheme="primary" variant="outline" onClick={onClearFilters}>
              Limpar filtros
            </Button>
          )
        }
      />
    );
  }

  return (
    <EmptyStateFallback
      icon={<LuChartBarBig />}
      title="Nenhum template de relatório ainda."
      description="Crie um template com o botão acima ou salve a configuração de um relatório como template."
      size="small"
      variant="minimal"
    />
  );
};

export default EmptyReportTemplateFallback;
