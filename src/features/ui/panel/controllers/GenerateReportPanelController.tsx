import React from "react";
import { useGenerateReportPanel } from "@/app/contexts/global/app/report/GenerateReportPanelContext";
import GenerateReportFloatingPanel from "@/features/reports/components/GenerateReportFloatingPanel";

const GenerateReportPanelController: React.FC = () => {
  const { isOpen, payload, close } = useGenerateReportPanel();

  if (!payload) return null;

  return <GenerateReportFloatingPanel isOpen={isOpen} onClose={close} {...payload} />;
};

export default GenerateReportPanelController;
