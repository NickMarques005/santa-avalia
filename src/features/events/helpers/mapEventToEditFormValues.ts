import type { AcademicEvent } from "@/features/events/types/event.types";
import type { EditEventInfoFormValues } from "@/features/events/constants/editEventInfoSchema";

// Constrói os defaultValues do EventInfoEditFloatingPanel a partir do evento atual —
// usado tanto no reset() de abertura do painel quanto como snapshot "initial"
// para o diff feito em mapEditEventInfoFormToPayload.
export function mapEventToEditFormValues(event: AcademicEvent): EditEventInfoFormValues {
  return {
    name: event.name ?? "",
    shortDescription: event.shortDescription ?? "",
    description: event.description ?? "",
    imageUrl: event.image?.url ?? "",
    imageId: event.image?.imageId ?? "",
    locationName: event.location?.name ?? "",
    address: event.location?.address ?? "",
    latitude: event.location?.latitude ?? null,
    longitude: event.location?.longitude ?? null,
    period: {
      id: event.period?.id ?? undefined,
      startDate: event.period?.startDate ?? null,
      endDate: event.period?.endDate ?? null,
      timezone: event.period?.timezone ?? undefined,
      slots: event.period?.slots ?? [],
      excludedDates: event.period?.excludedDates ?? undefined,
      meta: event.period?.meta ?? undefined,
    },
  };
}
