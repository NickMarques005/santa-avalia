import React, { useRef } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import { CreateEventProviderHandle } from "@/features/desktop/contexts/CreateEventContext/CreateEventFormProvider";
import { CreateEventFormProvider } from "@/features/desktop/contexts/CreateEventContext";
import CreateEventInnerContent from "./components/CreateEventInnerContent";
import { CreateEventFloatingPanelProps } from "./types";

const CreateEventFloatingPanel: React.FC<CreateEventFloatingPanelProps> = ({
  isOpen,
  onClose,
}) => {
  const providerRef = useRef<CreateEventProviderHandle | null>(null);

  // quando overlay/esc/X for clicado -> delegar ao provider para decidir (confirm etc)
  const handlePanelCloseRequested = () => {
    providerRef.current?.handleRequestClose();
  };

  // quando animação terminou (AnimatePresence onExitComplete) -> provider faz reset final
  const handlePanelExited = () => {
    providerRef.current?.handleExited();
  };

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
