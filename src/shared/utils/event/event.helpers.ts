import type { AcademicEvent } from "@/shared/types/features/event/event.types";
import type { EventImage, EventLocation } from "@/shared/types/features/event/event.structure.types";

export function resolveEventImageUrl(
  image?: EventImage | null | string,
): string | undefined {
  if (!image) return undefined;
  if (typeof image === "string") return image;
  return (image as EventImage).url ?? undefined;
}

export function getEventLocation(event: Partial<AcademicEvent>): string | undefined {
  const loc = event.location;
  if (!loc) return undefined;
  if (typeof loc === "string") return loc;
  return (loc as EventLocation).name ?? (loc as EventLocation).address ?? undefined;
}

export function formatDateRange(
  start?: string | null,
  end?: string | null,
): string | null {
  if (!start && !end) return null;
  try {
    if (start && end) {
      const s = new Date(start).toLocaleDateString();
      const e = new Date(end).toLocaleDateString();
      return `${s} - ${e}`;
    }
    if (start) return new Date(start).toLocaleDateString();
    if (end) return new Date(end).toLocaleDateString();
  } catch {
    return null;
  }
  return null;
}

export function formatStartDate(start?: string | null): string | null {
  if (!start) return null;
  try {
    const d = new Date(start);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return null;
  }
}

export function getStartDayAndMonth(
  start?: string | null,
): { day: number; month: string } | null {
  if (!start) return null;
  try {
    const d = new Date(start);
    if (Number.isNaN(d.getTime())) return null;
    const day = d.getDate();
    let monthRaw = d.toLocaleString("pt-BR", { month: "short" }); // "jun."
    monthRaw = monthRaw.replace(".", "");
    const month =
      monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1).toLowerCase(); // "Jun"
    return { day, month };
  } catch {
    return null;
  }
}