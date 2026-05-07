import { SlidePosition } from "@/shared/components/media/slider/HeroSlider/types";
import { InProgressPublicEventItem } from "@/shared/types/features/event/event.item.types";

export interface EventHeroSliderCardProps {
  event: InProgressPublicEventItem;
  position: SlidePosition;
  to: string;
}