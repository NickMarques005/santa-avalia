import React from "react";
import DefaultDrawer from "@/shared/components/overlay/drawer/DefaultDrawer";
import LiveEventsCompactContent from "@/features/events/components/LiveEventsCompactContent";
import { LiveEventsSidebarWidgetDrawerProps } from "./types";
import styles from "./LiveEventsSidebarWidgetDrawer.module.scss";

const LiveEventsSidebarWidgetDrawer: React.FC<
  LiveEventsSidebarWidgetDrawerProps
> = ({ events, isOpen, onClose }) => {
  return (
    <DefaultDrawer
      open={isOpen}
      onClose={onClose}
      side="bottom"
      rounded
      roundedSize="1rem"
      variant="light"
      ariaLabel="Eventos em andamento"
    >
      <LiveEventsCompactContent
        events={events}
        onNavigate={onClose}
        headerClassName={styles.customHeader}
      />
    </DefaultDrawer>
  );
};

export default LiveEventsSidebarWidgetDrawer;
