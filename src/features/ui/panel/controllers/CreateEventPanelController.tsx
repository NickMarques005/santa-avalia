import { useCreateEventPanel } from "@/app/contexts/global/app/event/CreateEventPanelContext";
import MountWhenOpened from "@/shared/components/utility/lazy/MountWhenOpened";
import React, { lazy } from "react";

const CreateEventFloatingPanel = lazy(
  () => import("@/features/events/components/CreateEventFloatingPanel/CreateEventFloatingPanel"),
);

const CreateEventPanelController: React.FC = () => {
  const { isOpen, close } = useCreateEventPanel();

  return (
    <MountWhenOpened isOpen={isOpen}>
      <CreateEventFloatingPanel isOpen={isOpen} onClose={close} />
    </MountWhenOpened>
  );
};

export default CreateEventPanelController;
