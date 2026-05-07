import { BaseEventCardData } from "@/shared/components/display/card/event/BaseEventCard/types";
import {
  CompletedPublicEventItem,
  InProgressPublicEventItem,
  PublicEventItem,
  UpcomingPublicEventItem,
} from "@/shared/types/features/event/event.item.types";

/** Mapeia evento em andamento para BaseEventCardData */
export function mapInProgressToCardData(
  ev: InProgressPublicEventItem,
): BaseEventCardData {
  return {
    id: ev.id,
    name: ev.name,
    slug: ev.slug,
    status: ev.status,
    imageUrl: ev.imageUrl,
    shortDescription: ev.shortDescription,
    locationName: ev.locationName,
    // Usa startDate como referência de data relativa
    dateIso: ev.startDate,
  };
}

/** Mapeia próximo evento para BaseEventCardData */
export function mapUpcomingToCardData(
  ev: UpcomingPublicEventItem,
): BaseEventCardData {
  return {
    id: ev.id,
    name: ev.name,
    slug: ev.slug,
    status: ev.status,
    imageUrl: ev.imageUrl,
    shortDescription: ev.shortDescription,
    locationName: ev.locationName,
    dateIso: ev.startDate,
  };
}

/** Mapeia evento concluído para BaseEventCardData */
export function mapCompletedToCardData(
  ev: CompletedPublicEventItem,
): BaseEventCardData {
  return {
    id: ev.id,
    name: ev.name,
    slug: ev.slug,
    status: ev.status,
    imageUrl: ev.imageUrl,
    shortDescription: ev.shortDescription,
    locationName: ev.locationName,
    dateIso: ev.startDate,
  };
}

export function mapPublicEventToCardData(
  ev: PublicEventItem,
): BaseEventCardData {
  return {
    id: ev.id,
    name: ev.name,
    slug: ev.slug,
    status: ev.status,
    imageUrl: ev.imageUrl,
    shortDescription: ev.shortDescription,
    locationName: ev.locationName,
    dateIso: ev.startDate,
  };
}
