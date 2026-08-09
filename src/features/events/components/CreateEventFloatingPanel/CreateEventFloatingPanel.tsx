import React from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import { CreateEventProviderHandle } from "@/features/desktop/contexts/CreateEventContext/CreateEventFormProvider";
import { CreateEventFormProvider } from "@/features/desktop/contexts/CreateEventContext";
import CreateEventInnerContent from "./components/CreateEventInnerContent";
import { CreateEventFloatingPanelProps } from "./types";
import { useImperativeRef } from "@/shared/hooks/ref/useImperativeRef";

const CreateEventFloatingPanel: React.FC<CreateEventFloatingPanelProps> = ({
  isOpen,
  onClose,
}) => {
  const { ref: providerRef, call } =
    useImperativeRef<CreateEventProviderHandle>();

  const handlePanelCloseRequested = () => call("handleRequestClose");
  const handlePanelExited = () => call("handleExited");

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handlePanelCloseRequested}
      onExited={handlePanelExited}
      height="100%"
      size="md"
    >
      <CreateEventFormProvider ref={providerRef} onClose={onClose}>
        <CreateEventInnerContent />
      </CreateEventFormProvider>
    </BaseFloatingPanel>
  );
};

export default CreateEventFloatingPanel;
