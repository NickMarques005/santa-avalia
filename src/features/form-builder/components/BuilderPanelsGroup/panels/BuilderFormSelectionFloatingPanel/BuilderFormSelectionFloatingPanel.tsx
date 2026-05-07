import React from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import { BuilderFormSelectionFloatingPanelProps } from "./types";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";
import { FormSelectionTabType } from "@/shared/constants/options/tabs/form-builder/importQuestionTab.options";
import FormSelectionInnerContent from "./components/FormSelectionInnerContent";
import { useBuilderFormSelection } from "../../../../contexts/BuilderFormSelectionContext/useBuilderFormSelection";

const BuilderFormSelectionFloatingPanel: React.FC<
  BuilderFormSelectionFloatingPanelProps
> = ({ isOpen, onClose }) => {
  const { state } = useBuilderFormSelection();

  const isLoading =
    state.isInsertingForms || state.isAuthenticating || state.isLoadingForms;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      height="80vh"
      maxHeight="900px"
      minHeight="600px"
      size="md"
      overlayDismissible={!isLoading}
    >
      <InternalNavigationProvider<FormSelectionTabType>
        initialView="recent"
        viewMetadata={undefined}
      >
        <FormSelectionInnerContent onClose={onClose} />
      </InternalNavigationProvider>
    </BaseFloatingPanel>
  );
};

export default BuilderFormSelectionFloatingPanel;
