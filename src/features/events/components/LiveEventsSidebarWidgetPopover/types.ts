import { RefObject } from "react";
import { Placement } from "@floating-ui/react";
import { LiveEventCompactItem } from "@/features/events/types/live-event.types";

export interface LiveEventsSidebarWidgetPopoverProps {
  events: LiveEventCompactItem[];
  isOpen: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLElement>;
  notificationCount: number;
  placement?: Placement;
}