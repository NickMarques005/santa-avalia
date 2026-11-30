import React, { lazy } from "react";
import { useGenerateReportPanel } from "@/app/contexts/global/app/report/GenerateReportPanelContext";
import MountWhenOpened from "@/shared/components/utility/lazy/MountWhenOpened";

const GenerateReportFloatingPanel = lazy(
  () => import("@/features/reports/components/GenerateReportFloatingPanel"),
);

const GenerateReportPanelController: React.FC = () => {
  const { isOpen, payload, close } = useGenerateReportPanel();

  if (!payload) return null;

  return (
    <MountWhenOpened isOpen={isOpen}>
      <GenerateReportFloatingPanel isOpen={isOpen} onClose={close} {...payload} />
    </MountWhenOpened>
  );
};

export default GenerateReportPanelController;
