import type { AppEventItem } from "@/shared/types/features/event/event.item.types";
import { EventStatus } from "@/shared/types/features/event/event.structure.types";
import {
  formatDateRange,
  getStartDayAndMonth,
} from "@/shared/utils/event/event.helpers";

export interface EventCardDisplayData {
  hasValidImage: boolean;
  isSketch: boolean;
  dateRange: string | null;
  startDayMonth: { day: number; month: string } | null;
  locationLabel: string;
  statusBadge?: { label: string; className: string };
}

export interface EventStatusBadgeConfig {
  label: string;
  className: string;
}

export const APP_EVENT_STATUS_BADGE_CONFIG: Partial<
  Record<EventStatus, EventStatusBadgeConfig>
> = {
  in_progress: { label: "Em andamento", className: "statusBadgeInProgress" },
  completed: { label: "Concluído", className: "statusBadgeCompleted" },
  cancelled: { label: "Cancelado", className: "statusBadgeCancelled" },
};

export function getAppEventCardDisplayData(
  event: AppEventItem,
): EventCardDisplayData {
  const hasValidImage = !!event.imageUrl;
  const isSketch = !event.isPublished;
  const dateRange = formatDateRange(
    event.startDate as string,
    event.endDate as string,
  );
  const startDayMonth = getStartDayAndMonth(event.startDate as string);
  const locationLabel = event.locationName ?? "Escolha um local";
  const statusBadge = event.status
    ? APP_EVENT_STATUS_BADGE_CONFIG[event.status]
    : undefined;

  return {
    hasValidImage,
    isSketch,
    dateRange,
    startDayMonth,
    locationLabel,
    statusBadge,
  };
}
