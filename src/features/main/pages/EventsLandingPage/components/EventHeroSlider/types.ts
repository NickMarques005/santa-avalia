import type { PublicEventHeroItem } from "@/features/events/types/event.public.types";

export interface EventHeroSliderProps {
  events: PublicEventHeroItem[];
  /** Imagem do mascote decorativo — opcional */
  mascotImageUrl?: string;
  className?: string;
}