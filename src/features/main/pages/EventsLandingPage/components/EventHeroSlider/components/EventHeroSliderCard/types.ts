import { SlidePosition } from "@/shared/components/media/slider/HeroSlider/types";
import type { PublicEventItem } from "@/features/events/types/event.public.types";

export interface EventHeroSliderCardProps {
  event: PublicEventItem;
  position: SlidePosition;
  to: string;
}