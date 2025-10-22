import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import type { EventImage } from "@/shared/types/features/event/event.structure.types";

export function resolveEventImageUrl(image?: EventImage | null | string): string | undefined {
  if (!image) return undefined;
  if (typeof image === "string") return image;
  return (image as EventImage).url ?? undefined;
}

export function getEventLocation(event: AcademicEvent): string | undefined {
  const loc = event.location;
  if (!loc) return undefined;
  if (typeof loc === "string") return loc;
  return loc.name ?? loc.address ?? undefined;
}