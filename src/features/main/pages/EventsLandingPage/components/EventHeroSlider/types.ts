import { InProgressPublicEventItem } from "@/features/events/types/event.item.types";

export interface EventHeroSliderProps {
  events: InProgressPublicEventItem[];
  /** Imagem do mascote decorativo — opcional */
  mascotImageUrl?: string;
  className?: string;
}