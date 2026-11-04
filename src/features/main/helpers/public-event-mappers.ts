import type { BaseEventCardData } from "@/features/events/components/_cards/BaseEventCard/types";
import type { PublicEventItem } from "@/features/events/types/event.public.types";

/** Mapeia um evento da API pública (lista/landing) para o BaseEventCardData. `startDate` é a referência da data relativa. */
export function mapPublicEventToCardData(ev: PublicEventItem): BaseEventCardData {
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
