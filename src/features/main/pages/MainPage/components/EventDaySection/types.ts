import { EventDayCardId } from "../../constants/previewSlots";

export interface EventDayCardItem {
  id: EventDayCardId;
  title: string;
}

export interface EventDayCardProps {
  card: EventDayCardItem;
}

export interface EventDaySectionProps {
  id?: string;
}
