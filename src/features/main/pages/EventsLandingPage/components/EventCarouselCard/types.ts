import { UpcomingPublicEventItem } from "@/features/events/types/event.item.types";

export interface EventCarouselCardProps {
  event: UpcomingPublicEventItem;
  /** Índice do card — usado para stagger de entrada */
  index?: number;
  to: string;
}