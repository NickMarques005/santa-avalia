import React from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";
import { FormSelectionTabType } from "@/features/form-builder/constants/importQuestionTab.options";
import FormExportInnerContent from "./components/FormExportInnerContent";
import { FormExportSelectionFloatingPanelProps } from "./types";

const FormExportSelectionFloatingPanel: React.FC<FormExportSelectionFloatingPanelProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      height="80vh"
      maxHeight="900px"
      minHeight="600px"
      size="md"
    >
      <InternalNavigationProvider<FormSelectionTabType> initialView="recent" viewMetadata={undefined}>
        <FormExportInnerContent onClose={onClose} />
      </InternalNavigationProvider>
    </BaseFloatingPanel>
  );
};

export default FormExportSelectionFloatingPanel;
