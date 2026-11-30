import { EventDayCardId } from "../../constants/previewSlots";

// Só a altura varia; a largura é a mesma em todos os cards
export type EventDayCardSize = "small" | "large";

export interface EventDayCardItem {
  id: EventDayCardId;
  title: string;
  size: EventDayCardSize;
}

export interface EventDayCardProps {
  card: EventDayCardItem;
}

export interface EventDaySectionProps {
  id?: string;
}
