import type { MyEventItem } from "@/features/events/types/event.item.types";

export interface ManageMyEventInlineFloatingPanelProps {
  event: MyEventItem;
  isOpen: boolean;
  onClose: () => void;
}
