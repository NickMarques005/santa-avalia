import type { PublicEventItem } from "@/features/events/types/event.public.types";

export interface EventCarouselCardProps {
  event: PublicEventItem;
  /** Índice do card — usado para stagger de entrada */
  index?: number;
  to: string;
}