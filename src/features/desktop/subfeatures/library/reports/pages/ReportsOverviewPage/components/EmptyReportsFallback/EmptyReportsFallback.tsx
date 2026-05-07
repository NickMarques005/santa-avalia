import React from "react";
import EmptyListFallback from "@/shared/components/feedback/empty-state/EmptyListFallback";
import { FaChartSimple } from "react-icons/fa6";

const EmptyReportFallback: React.FC = () => {
  return (
    <EmptyListFallback
      icon={FaChartSimple}
      message="Nenhum relatório encontrado."
    />
  );
};

export default EmptyReportFallback;
