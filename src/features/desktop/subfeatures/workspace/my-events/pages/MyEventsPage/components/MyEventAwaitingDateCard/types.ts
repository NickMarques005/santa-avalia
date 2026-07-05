import { AppEventItem } from "@/shared/types/features/event/event.item.types";

export interface MyEventAwaitingDateCardProps {
  event: AppEventItem;
  onEdit?: (event: AppEventItem) => void;
}