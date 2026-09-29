import React from "react";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import LiveEventsCompactContent from "@/features/events/components/LiveEventsCompactContent";
import { LiveEventsSidebarWidgetPopoverProps } from "./types";
import styles from "./LiveEventsSidebarWidgetPopover.module.scss";

const LiveEventsSidebarWidgetPopover: React.FC<
  LiveEventsSidebarWidgetPopoverProps
> = ({
  events,
  isOpen,
  onClose,
  triggerRef,
  placement = "right-start",
}) => {
  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement={placement}
      maxWidth={336}
      className={styles.popover}
    >
      <LiveEventsCompactContent events={events} onNavigate={onClose} />
    </BasePopover>
  );
};

export default LiveEventsSidebarWidgetPopover;
