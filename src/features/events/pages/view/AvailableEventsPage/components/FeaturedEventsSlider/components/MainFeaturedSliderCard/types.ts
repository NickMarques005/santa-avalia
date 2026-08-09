import type { FeaturedEventItem } from "@/features/events/types/event.item.types";

export interface MainFeaturedSliderCardProps {
  item: FeaturedEventItem;
  onEnter?: (id: string) => void;
  onRequestJoin?: (id: string) => void;
}