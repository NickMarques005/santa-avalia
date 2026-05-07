import { UpcomingPublicEventItem } from "@/shared/types/features/event/event.item.types";

export interface EventCarouselCardProps {
  event: UpcomingPublicEventItem;
  /** Índice do card — usado para stagger de entrada */
  index?: number;
  to: string;
}