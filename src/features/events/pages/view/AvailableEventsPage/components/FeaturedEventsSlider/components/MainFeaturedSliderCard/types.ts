import type { FeaturedEventItem } from "@/shared/types/features/event/event.item.types";

export interface MainFeaturedSliderCardProps {
  item: FeaturedEventItem;
  onEnter?: (id: string) => void;
  onRequestJoin?: (id: string) => void;
}