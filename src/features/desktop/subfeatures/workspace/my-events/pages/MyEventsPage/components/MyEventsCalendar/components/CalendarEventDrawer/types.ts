import { AppEventItem } from "@/shared/types/features/event/event.item.types";

export interface CalendarEventDrawerProps {
  event: AppEventItem;
  open: boolean;
  onClose: () => void;
}