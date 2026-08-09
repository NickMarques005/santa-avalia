import { AppEventItem } from "@/features/events/types/event.item.types";

export interface MyEventAwaitingDateCardProps {
  event: AppEventItem;
  onEdit?: (event: AppEventItem) => void;
}