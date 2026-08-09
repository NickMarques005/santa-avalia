import type { AcademicEvent } from "@/features/events/types/event.types";
import type {
  EventImage,
  EventLocation,
} from "@/features/events/types/event.structure.types";

export function resolveEventImageUrl(
  image?: EventImage | null | string,
): string | undefined {
  if (!image) return undefined;
  if (typeof image === "string") return image;
  return (image as EventImage).url ?? undefined;
}

export function getEventLocation(
  event: Partial<AcademicEvent>,
): string | undefined {
  const loc = event.location;
  if (!loc) return undefined;
  if (typeof loc === "string") return loc;
  return (
    (loc as EventLocation).name ?? (loc as EventLocation).address ?? undefined
  );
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

// "set." "out." etc — mês abreviado em minúsculo, sem ponto
function shortMonthLower(d: Date): string {
  return d.toLocaleString("pt-BR", { month: "short" }).replace(".", "");
}

/**
 * Formata um intervalo de datas do evento tratando viradas de mês/ano:
 * - Mesmo dia:                    "19 de set. 2025"
 * - Mesmo mês e ano:              "19-21 de set. 2025"
 * - Mês diferente, mesmo ano:     "28 de ago. - 2 de set. 2025"
 * - Ano diferente:                "29 de dez. 2025 - 2 de jan. 2026"
 * - Apenas start (sem end):       igual a formatStartDate, por extenso
 */
export function formatEventDateRange(
  start?: string | null,
  end?: string | null,
): string | null {
  if (!start && !end) return null;

  try {
    const s = start ? new Date(start) : null;
    const e = end ? new Date(end) : null;

    if (s && Number.isNaN(s.getTime())) return null;
    if (e && Number.isNaN(e.getTime())) return null;

    // Apenas uma das duas datas presente
    if (s && !e) {
      return `${s.getDate()} de ${shortMonthLower(s)}. ${s.getFullYear()}`;
    }
    if (e && !s) {
      return `${e.getDate()} de ${shortMonthLower(e)}. ${e.getFullYear()}`;
    }

    // Ambas presentes
    const start2 = s as Date;
    const end2 = e as Date;

    const sameDay =
      start2.getFullYear() === end2.getFullYear() &&
      start2.getMonth() === end2.getMonth() &&
      start2.getDate() === end2.getDate();

    if (sameDay) {
      return `${start2.getDate()} de ${shortMonthLower(start2)}. ${start2.getFullYear()}`;
    }

    const sameYear = start2.getFullYear() === end2.getFullYear();
    const sameMonth = sameYear && start2.getMonth() === end2.getMonth();

    if (sameMonth) {
      // "19-21 de set. 2025"
      return `${start2.getDate()}-${end2.getDate()} de ${shortMonthLower(start2)}. ${start2.getFullYear()}`;
    }

    if (sameYear) {
      // "28 de ago. - 2 de set. 2025"
      return `${start2.getDate()} de ${shortMonthLower(start2)}. - ${end2.getDate()} de ${shortMonthLower(end2)}. ${start2.getFullYear()}`;
    }

    // Anos diferentes: "29 de dez. 2025 - 2 de jan. 2026"
    return `${start2.getDate()} de ${shortMonthLower(start2)}. ${start2.getFullYear()} - ${end2.getDate()} de ${shortMonthLower(end2)}. ${end2.getFullYear()}`;
  } catch {
    return null;
  }
}
