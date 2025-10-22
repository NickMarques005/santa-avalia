import React from "react";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const EventReportsFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      title="Nenhum relatório disponível"
      description="Ainda não há relatórios gerados para este evento."
      icon={<BaseIcon name="FaChartLine" size={40} color="#999" ariaLabel="Sem relatórios" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  );
};

export default EventReportsFallback;