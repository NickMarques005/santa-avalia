import type { PublicEventItem } from "@/features/events/types/event.public.types";

export interface EventHeroSliderProps {
  events: PublicEventItem[];
  /** Imagem do mascote decorativo — opcional */
  mascotImageUrl?: string;
  className?: string;
}