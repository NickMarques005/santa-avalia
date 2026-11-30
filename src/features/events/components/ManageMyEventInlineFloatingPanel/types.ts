import type { MyEventItem } from "@/shared/types/event/event.item.types";

export interface ManageMyEventInlineFloatingPanelProps {
  event: MyEventItem;
  isOpen: boolean;
  onClose: () => void;
}
