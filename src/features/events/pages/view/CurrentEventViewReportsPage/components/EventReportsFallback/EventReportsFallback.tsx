import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FaChartLine } from "react-icons/fa6";

const EventReportsFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      title="Nenhum relatório disponível"
      description="Ainda não há relatórios gerados para este evento."
      icon={<FaChartLine size={40} color="#999" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  );
};

export default EventReportsFallback;
