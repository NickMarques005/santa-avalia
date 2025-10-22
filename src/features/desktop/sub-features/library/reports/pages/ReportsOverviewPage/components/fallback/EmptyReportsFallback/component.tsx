import React from "react";
import EmptyListFallback from "@/shared/components/fallback/EmptyListFallback";

const EmptyReportFallback: React.FC = () => {
  return <EmptyListFallback iconName="FaChartSimple" message="Nenhum relatório encontrado." />;
};

export default EmptyReportFallback;
