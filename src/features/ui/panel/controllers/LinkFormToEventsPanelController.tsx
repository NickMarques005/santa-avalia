import React, { lazy } from "react";
import { useLinkFormToEvents } from "@/features/form/contexts/LinkFormToEventsContext";
import MountWhenOpened from "@/shared/components/utility/lazy/MountWhenOpened";

const LinkFormToEventsFloatingPanel = lazy(
  () => import("@/features/form/components/LinkFormToEventsFloatingPanel/LinkFormToEventsFloatingPanel"),
);

const LinkFormToEventsPanelController: React.FC = () => {
  const { isOpen } = useLinkFormToEvents();

  return (
    <MountWhenOpened isOpen={isOpen}>
      <LinkFormToEventsFloatingPanel />
    </MountWhenOpened>
  );
};

export default LinkFormToEventsPanelController;
