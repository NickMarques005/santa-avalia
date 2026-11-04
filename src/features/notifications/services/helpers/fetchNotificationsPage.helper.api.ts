import { makeRequest } from "@/resources/api/MakeRequest";
import { NOTIFICATION_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import type {
  PaginatedResponse,
  PaginatedResult,
  PaginationMeta,
} from "@/shared/types/api/pagination.types";
import {
  NotificationData,
  NotificationCategoryFilter,
  NotificationReadFilter,
  CATEGORY_FILTER_TYPE_MAP,
} from "@/features/notifications/types/notification.types";
import { normalizeNotification } from "@/features/notifications/helpers/normalizeNotification";

export interface NotificationPaginationMeta extends PaginationMeta {
  unread: number;
}

export interface NotificationPaginatedResult extends PaginatedResult<NotificationData> {
  unread: number;
}

interface FetchNotificationsPageArgs {
  pageParam: number;
  limit: number;
  categoryFilter?: NotificationCategoryFilter;
  readFilter?: NotificationReadFilter;
  // Painel de um evento: só os avisos daquele evento (inclui os do andamento).
  eventId?: string;
}

export async function fetchNotificationsPage({
  pageParam,
  limit,
  categoryFilter,
  readFilter,
  eventId,
}: FetchNotificationsPageArgs): Promise<NotificationPaginatedResult> {
  // Constrói query params — backend recebe types[] e isRead
  const query: Record<string, string | number | boolean | undefined> = {
    page: pageParam,
    limit,
  };

  if (eventId) query.eventId = eventId;

  if (!eventId && categoryFilter && categoryFilter !== "all") {
    query.types = CATEGORY_FILTER_TYPE_MAP[categoryFilter].join(",");
  }

  if (readFilter === "unread") {
    query.isRead = false;
  }

  const payload = await makeRequest<
    PaginatedResponse<NotificationData, NotificationPaginationMeta>
  >({
    endpoint: NOTIFICATION_ENDPOINTS.LIST,
    method: "GET",
    queryParams: query,
  });

  if (!payload?.success) {
    throw new Error(
      String(payload?.error ?? payload?.message ?? "Erro na requisição"),
    );
  }

  const data = (payload.data ?? []).map(normalizeNotification);
  const meta = payload.meta ?? {
    page: pageParam,
    limit,
    total: data.length,
    unread: 0,
  };

  const hasMore = meta.page * meta.limit < meta.total;

  return {
    data,
    hasMore,
    nextPage: hasMore ? meta.page + 1 : undefined,
    page: meta.page,
    limit: meta.limit,
    total: meta.total,
    unread: meta.unread ?? 0,
  };
}
