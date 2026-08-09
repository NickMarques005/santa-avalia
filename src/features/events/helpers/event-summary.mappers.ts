import type { AppEventItem } from "@/features/events/types/event.item.types";
import type { EventCardSummary } from "@/features/events/types/event.card.types";

export const mapAppEventItemToCardSummary = (
  event: AppEventItem,
): EventCardSummary => ({
  id: event.id,
  name: event.name,
  slug: event.slug,
  isPublished: event.isPublished,
  status: event.status,
  imageUrl: event.imageUrl,
  locationName: event.locationName,
  startDate: event.startDate,
  endDate: event.endDate,
  projectCount: event.projectCount,
  memberCount: event.memberCount,
  memberAvatars: event.memberAvatars,
  updatedAt: event.updatedAt,
});
