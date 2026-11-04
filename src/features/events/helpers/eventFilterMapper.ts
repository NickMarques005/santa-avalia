import type { EventStatus } from "@/features/events/types/event.structure.types";
import {
  MY_EVENT_STATUS_FILTER_MAP,
  type MyEventStatusFilterValue,
} from "@/shared/constants/controls/filter/eventTypeFilterMap";
import type { EventLifecycleFilterValue } from "@/shared/types/controls/filter.types";

/**
 * MyEventStatusFilterValue → EventStatus (undefined para "all").
 * Cada entrada do mapa corresponde a exatamente um EventStatus — não há
 * filtro de UI que precise expandir para múltiplos status no backend.
 */
export function mapMyEventStatusToStatus(
  value?: MyEventStatusFilterValue,
): EventStatus | undefined {
  if (!value || value === "all") return undefined;
  return MY_EVENT_STATUS_FILTER_MAP[value].status;
}

/**
 * MyEventStatusFilterValue - isPublished boolean
 * - "draft" (não publicado)
 * - "in_progress" | "upcoming" | "completed" (publicado)
 * - "all" | undefined (sem restrição)
 */
export function mapMyEventStatusToIsPublished(
  value?: MyEventStatusFilterValue,
): boolean | undefined {
  if (!value || value === "all") return undefined;
  if (value === "draft") return false;
  return true;
}

/**
 * Categoria de publicação → isPublished boolean
 * Cobre AvailableEventCategory e similares ("all" | "published" | "draft")
 */
export function mapCategoryToIsPublished(
  category?: "all" | "published" | "draft",
): boolean | undefined {
  if (category === "published") return true;
  if (category === "draft") return false;
  return undefined;
}

/** EventLifecycleFilterValue → EventStatus[] */
export const LIFECYCLE_TO_STATUSES: Record<
  EventLifecycleFilterValue,
  EventStatus[]
> = {
  upcoming: ["upcoming"],
  inProgress: ["in_progress"],
  closed: ["closed"],
  completed: ["completed"],
  cancelled: ["cancelled"],
};

export function mapLifecycleToStatuses(
  filter?: EventLifecycleFilterValue,
): EventStatus[] | undefined {
  if (!filter) return undefined;
  return LIFECYCLE_TO_STATUSES[filter];
}
