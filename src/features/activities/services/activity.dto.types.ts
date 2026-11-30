import type {
  ActivityEntityType,
  EventActivityScope,
} from "@/features/activities/types/activity.types";
import type { ActivityLastSeenScope } from "@/features/activities/types/activity-last-seen.types";
import type { ResourceActivityPeriodKey } from "@/features/events/subfeatures/edit/types/resource/resource-activity.types";

export type ActivitySortOrder = "recent" | "oldest";

// GET /events/:eventId/activities — scope é só EventActivityScope (1 fonte).
export interface EventActivityQuery {
  page?: number;
  limit?: number;
  scope?: EventActivityScope | "all";
  // "live" = só o que acontece com o evento em andamento (ciclo de vida, sessões, avaliações) — sem a preparação.
  feed?: "live";
  search?: string;
  sort?: ActivitySortOrder;
  unreadOnly?: boolean;
  startDate?: string; // ISO 8601
  endDate?: string; // ISO 8601
}

// GET /activities/mine — scope aceita também "user"|"system"|"notification"
// (ActivityEntityType), restringindo a fonte consultada na mescla.
export interface MyActivityQuery {
  page?: number;
  limit?: number;
  scope?: ActivityEntityType | "all";
  search?: string;
  sort?: ActivitySortOrder;
  unreadOnly?: boolean;
  startDate?: string;
  endDate?: string;
}

export interface EventActivityStats {
  total: number;
  unread: number;
  byScope: Partial<Record<EventActivityScope, number>>;
}

export interface MyActivityStats {
  total: number;
  unread: number;
  todayCount: number;
  lastActivityAt: string | null;
  byEntityType: Partial<Record<ActivityEntityType, number>>;
}

export interface GetResourceActivityTimelineArgs {
  eventId: string;
  period: ResourceActivityPeriodKey;
}

export interface MarkSeenDto {
  scope: ActivityLastSeenScope;
  eventId?: string;
  activityId: string;
}

export interface MarkAllSeenDto {
  scope: ActivityLastSeenScope;
  eventId?: string;
}

export interface ToggleUnmarkedDto {
  scope: ActivityLastSeenScope;
  eventId?: string;
  activityId: string;
}

export interface MarkReadDto {
  scope: ActivityLastSeenScope;
  eventId?: string;
  activityId: string;
}

export interface MarkUserActivityReadDto {
  id: string;
  read?: boolean;
}
