import { useCallback } from "react";
import { useGetEventViewBySlug } from "@/resources/api/services/event/useGetEventViewBySlug.api";
import { useGetEventMembers } from "@/resources/api/services/event/useGetEventMembers.api";
import type { EventMember } from "@/shared/types/features/event/event.types";

export interface UseEventViewServiceParams {
  slug: string | null;
  enabled?: boolean;
}

export function useEventViewService({
  slug,
  enabled = true,
}: UseEventViewServiceParams) {
  const query = useGetEventViewBySlug({ slug, enabled });

  const eventView = query.data?.data ?? null;

  // Membros carregados assim que o eventView.id estiver disponível
  const membersQuery = useGetEventMembers({
    eventId: eventView?.id ?? null,
    enabled: !!eventView?.id,
  });

  const members: EventMember[] = membersQuery.data?.data ?? [];

  const refetch = useCallback(async () => {
    await Promise.all([query.refetch(), membersQuery.refetch()]);
  }, [query.refetch, membersQuery.refetch]);

  return {
    eventView,
    members,
    isLoading: query.isLoading,
    isMembersLoading: membersQuery.isLoading,
    error: query.error,
    refetch,
    query,
    membersQuery,
  };
}
