import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FaChartSimple } from "react-icons/fa6";

const EmptyReportTemplateFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      icon={<FaChartSimple />}
      title="Nenhum template de relatório encontrado."
      size="small"
      variant="minimal"
    />
  );
};

export default EmptyReportTemplateFallback;
