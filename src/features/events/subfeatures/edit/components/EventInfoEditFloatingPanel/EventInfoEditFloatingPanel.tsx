import React from "react";
import { FormProvider } from "react-hook-form";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import { useEditEventInfo } from "@/features/events/subfeatures/edit/contexts/EditEventInfoContext";
import EventInfoInnerContent from "./components/EventInfoInnerContent";

const EventInfoEditFloatingPanel: React.FC = () => {
  const { isOpen, requestClose, methods } = useEditEventInfo();

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={requestClose}
      height="100%"
      size="md"
    >
      <FormProvider {...methods}>
        <EventInfoInnerContent />
      </FormProvider>
    </BaseFloatingPanel>
  );
};

export default EventInfoEditFloatingPanel;
