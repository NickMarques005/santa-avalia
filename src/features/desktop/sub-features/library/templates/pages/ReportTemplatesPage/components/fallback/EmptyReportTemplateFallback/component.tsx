import React from "react";
import EmptyListFallback from "@/shared/components/fallback/EmptyListFallback";

const EmptyReportTemplateFallback: React.FC = () => {
  return <EmptyListFallback iconName="FaChartSimple" message="Nenhum template de relatório encontrado." />;
};

export default EmptyReportTemplateFallback;
