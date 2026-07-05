import { useCreateEventPanel } from "@/app/contexts/global/app/event/CreateEventPanelContext";
import CreateEventFloatingPanel from "@/features/events/components/CreateEventFloatingPanel/CreateEventFloatingPanel";
import React from "react";

const CreateEventPanelController: React.FC = () => {
  const { isOpen, close } = useCreateEventPanel();

  return <CreateEventFloatingPanel isOpen={isOpen} onClose={close} />;
};

export default CreateEventPanelController;
