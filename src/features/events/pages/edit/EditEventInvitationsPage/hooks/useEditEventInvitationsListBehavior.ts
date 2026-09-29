import { useEffect, useMemo, useState } from "react";
import { useListEventInvitations } from "@/features/events/services/useListEventInvitations.api";
import type { EventInvitationType } from "@/features/events/types/eventInvitation.types";

export type InvitationSortOption = "recent" | "expiring";

// A API não tem parâmetro de sort — só devolve sempre por createdAt desc.
// "recent" usa a ordem que já vem do backend; "expiring" reordena só os
// itens da página atual (não é um sort global entre páginas, mas cobre o
// caso de uso real: achar rápido o que tá perto de expirar na tela aberta).
function applySort<T extends { createdAt: string; expiresAt: string }>(
  items: T[],
  sort: InvitationSortOption,
): T[] {
  if (sort === "expiring") {
    return [...items].sort(
      (a, b) => new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime(),
    );
  }
  return items;
}

export function useEditEventInvitationsListBehavior(eventId: string | null) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<EventInvitationType | "all">("all");
  const [sort, setSort] = useState<InvitationSortOption>("recent");
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, typeFilter]);

  const invitationsQuery = useListEventInvitations({
    eventId,
    type: typeFilter === "all" ? undefined : typeFilter,
    search: debouncedSearch || undefined,
    page,
    limit,
  });

  const items = useMemo(
    () => applySort(invitationsQuery.data?.data ?? [], sort),
    [invitationsQuery.data, sort],
  );
  const total = invitationsQuery.data?.total ?? 0;
  const totalPages = total > 0 ? Math.ceil(total / limit) : 1;

  return {
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    sort,
    setSort,
    page,
    setPage,
    limit,
    totalPages,
    items,
    total,
    isLoading: invitationsQuery.isLoading || invitationsQuery.isFetching,
  };
}

export default useEditEventInvitationsListBehavior;
