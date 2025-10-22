import React from "react";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const CompletedEventsFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      title="Nenhum evento concluído encontrado"
      description="Não encontramos eventos concluídos com os filtros aplicados."
      icon={
        <BaseIcon
          name="FaRegSquareCheck"
          size={40}
          color="#999"
          ariaLabel="Nenhum evento concluído"
        />
      }
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  );
};

export default CompletedEventsFallback;