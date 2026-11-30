import { useMemo } from "react";
import { formatDistanceToNowStrict, isValid, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useGetMyEvents } from "@/features/events/services/useGetMyEvents.api";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import { formatEventDateRange } from "@/features/events/helpers/eventData.helpers";
import type { MyEventItem } from "@/features/events/types/event.item.types";
import {
  getEventEditPath,
  getEventLivePath,
  getEventViewPath,
} from "@/shared/constants/paths/app/event/eventPaths";
import { FALLBACK_SHORTCUTS_LIMIT } from "../constants/fallbackBanner.constants";
import type {
  FallbackBannerVariant,
  FallbackEventShortcut,
  FallbackShortcutsState,
} from "../types";

const editedLabel = (updatedAt?: string) => {
  const date = updatedAt ? parseISO(updatedAt) : null;
  return date && isValid(date)
    ? `Editado ${formatDistanceToNowStrict(date, { addSuffix: true, locale: ptBR })}`
    : "Rascunho";
};

const toDraftShortcut = (event: MyEventItem): FallbackEventShortcut => ({
  id: event.id,
  title: event.name,
  imageUrl: event.imageUrl,
  badge: getEventStatusDisplay("draft"),
  meta: editedLabel(event.updatedAt),
  to: getEventEditPath(event.id),
  actionLabel: "Continuar",
});

const toMemberShortcut = (event: MyEventItem): FallbackEventShortcut => ({
  id: event.id,
  title: event.name,
  imageUrl: event.imageUrl,
  badge: getEventStatusDisplay(event.status),
  meta: formatEventDateRange(event.startDate, event.endDate) ?? "Datas a definir",
  to: event.status === "in_progress" ? getEventLivePath(event.id) : getEventViewPath(event.id),
  actionLabel: "Abrir",
});

const noop = () => {};

/**
 * Coluna lateral do banner: rascunhos editáveis (creator, mais recentes primeiro) ou eventos
 * publicados de que o usuário participa (member). O recorte `canEdit` é do backend, então o
 * limite vem sempre cheio quando há rascunhos suficientes.
 */
export function useFallbackEventShortcuts(
  variant: FallbackBannerVariant | null,
): FallbackShortcutsState {
  const isCreator = variant === "creator";
  const hasSideList = variant === "creator" || variant === "member";

  const query = useGetMyEvents({
    limit: FALLBACK_SHORTCUTS_LIMIT,
    lifecycle: "active",
    ...(isCreator
      ? ({ status: "draft", canEdit: true, sort: "updatedAt" } as const)
      : ({ isPublished: true, sort: "dateDesc" } as const)),
    enabled: hasSideList,
  });

  const firstPage = query.data?.pages[0]?.data;
  const items = useMemo(
    () => (firstPage ?? []).map(isCreator ? toDraftShortcut : toMemberShortcut),
    [firstPage, isCreator],
  );

  if (!hasSideList) return { status: "idle", items: [], retry: noop, isRetrying: false };

  const status = query.isPending ? "loading" : query.isError && !query.data ? "error" : "ready";
  return { status, items, retry: () => void query.refetch(), isRetrying: query.isFetching };
}
