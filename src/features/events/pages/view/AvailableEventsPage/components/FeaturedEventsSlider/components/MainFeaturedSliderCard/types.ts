import type { FeaturedEventItem } from "@/shared/types/event/event.item.types";

export interface MainFeaturedSliderCardProps {
  item: FeaturedEventItem;
  onEnter?: (item: FeaturedEventItem) => void;
  onRequestJoin?: (item: FeaturedEventItem) => void;
}