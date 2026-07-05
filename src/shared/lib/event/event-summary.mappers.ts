import type { AppEventItem } from "@/shared/types/features/event/event.item.types";
import type { EventCardSummary } from "@/shared/types/features/event/event.card.types";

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
