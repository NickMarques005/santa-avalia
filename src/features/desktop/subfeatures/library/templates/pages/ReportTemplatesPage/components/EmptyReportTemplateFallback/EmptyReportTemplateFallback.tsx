import React from "react";
import EmptyListFallback from "@/shared/components/feedback/empty-state/EmptyListFallback";
import { FaChartSimple } from "react-icons/fa6";

const EmptyReportTemplateFallback: React.FC = () => {
  return (
    <EmptyListFallback
      icon={FaChartSimple}
      message="Nenhum template de relatório encontrado."
    />
  );
};

export default EmptyReportTemplateFallback;
