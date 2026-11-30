import { SlidePosition } from "@/shared/components/media/slider/HeroSlider/types";
import type { PublicEventHeroItem } from "@/features/events/types/event.public.types";

export interface EventHeroSliderCardProps {
  event: PublicEventHeroItem;
  position: SlidePosition;
  to: string;
}