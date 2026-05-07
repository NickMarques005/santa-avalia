import { InProgressPublicEventItem } from "@/shared/types/features/event/event.item.types";

export interface EventHeroSliderProps {
  events: InProgressPublicEventItem[];
  /** Imagem do mascote decorativo — opcional */
  mascotImageUrl?: string;
  className?: string;
}