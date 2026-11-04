import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListAdminEvents } from "@/features/admin/services/eventManagement/useListAdminEvents.api";
import { useGetEventManagementStats } from "@/features/admin/services/eventManagement/useGetEventManagementStats.api";
import { useArchiveAdminEvent } from "@/features/admin/services/eventManagement/useArchiveAdminEvent.api";
import { useUnarchiveAdminEvent } from "@/features/admin/services/eventManagement/useUnarchiveAdminEvent.api";
import { useArchiveManyAdminEvents } from "@/features/admin/services/eventManagement/useArchiveManyAdminEvents.api";
import { useUnarchiveManyAdminEvents } from "@/features/admin/services/eventManagement/useUnarchiveManyAdminEvents.api";
import { useRemoveEventToTrash } from "@/features/admin/services/eventManagement/useRemoveEventToTrash.api";
import { useRemoveManyEventsToTrash } from "@/features/admin/services/eventManagement/useRemoveManyEventsToTrash.api";
import type { EventStatus } from "@/features/events/types/event.structure.types";
import type { AdminEventLifecycleFilter } from "@/features/admin/types/adminEvent.types";

export interface UseAdminEventManagementServiceParams {
  search?: string;
  status?: EventStatus;
  lifecycle?: AdminEventLifecycleFilter;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

export function useAdminEventManagementService({
  search,
  status,
  lifecycle,
  page = 1,
  limit = 12,
  enabled = true,
}: UseAdminEventManagementServiceParams = {}) {
  const qc = useQueryClient();

  const listQuery = useListAdminEvents({
    search,
    status,
    lifecycle,
    page,
    limit,
    enabled,
  });
  const statsQuery = useGetEventManagementStats({ enabled });

  const events = listQuery.data?.data ?? [];
  const total = listQuery.data?.total ?? 0;

  const stats = {
    total: statsQuery.data?.data?.totalEvents ?? 0,
    active: statsQuery.data?.data?.activeEvents ?? 0,
    archived: statsQuery.data?.data?.archivedEvents ?? 0,
    inProgress: statsQuery.data?.data?.inProgressEvents ?? 0,
    drafts: statsQuery.data?.data?.draftEvents ?? 0,
  };

  const invalidateAll = () => {
    qc.invalidateQueries({ queryKey: ["admin", "events", "list"] });
    qc.invalidateQueries({ queryKey: ["admin", "events", "stats"] });
    qc.invalidateQueries({ queryKey: ["admin", "events", "bin"] });
  };

  // Mutations
  const archiveMutation = useArchiveAdminEvent({
    onSuccess() {
      invalidateAll();
    },
  });

  const unarchiveMutation = useUnarchiveAdminEvent({
    onSuccess() {
      invalidateAll();
    },
  });

  const archiveManyMutation = useArchiveManyAdminEvents({
    onSuccess() {
      invalidateAll();
    },
  });

  const unarchiveManyMutation = useUnarchiveManyAdminEvents({
    onSuccess() {
      invalidateAll();
    },
  });

  const removeMutation = useRemoveEventToTrash({
    onSuccess(_data, id) {
      invalidateAll();
      qc.removeQueries({ queryKey: ["admin", "events", id] });
    },
  });

  const removeManyMutation = useRemoveManyEventsToTrash({
    onSuccess(_data, ids) {
      invalidateAll();
      ids.forEach((id) =>
        qc.removeQueries({ queryKey: ["admin", "events", id] }),
      );
    },
  });

  // Actions
  const archiveEvent = useCallback(
    (id: string) => archiveMutation.mutateAsync(id),
    [archiveMutation],
  );
  const unarchiveEvent = useCallback(
    (id: string) => unarchiveMutation.mutateAsync(id),
    [unarchiveMutation],
  );
  const archiveManyEvents = useCallback(
    (ids: string[]) => archiveManyMutation.mutateAsync(ids),
    [archiveManyMutation],
  );
  const unarchiveManyEvents = useCallback(
    (ids: string[]) => unarchiveManyMutation.mutateAsync(ids),
    [unarchiveManyMutation],
  );
  const removeEvent = useCallback(
    (id: string) => removeMutation.mutateAsync(id),
    [removeMutation],
  );
  const removeManyEvents = useCallback(
    (ids: string[]) => removeManyMutation.mutateAsync(ids),
    [removeManyMutation],
  );

  return {
    // Dados da página atual
    events,
    total,

    // Stats
    stats,
    isStatsLoading: statsQuery.isLoading,

    // Estados
    isListLoading: listQuery.isLoading,
    isListFetching: listQuery.isFetching,
    isError: listQuery.isError,
    error: listQuery.error,
    refetch: listQuery.refetch,

    // Mutations
    archiveEvent,
    unarchiveEvent,
    archiveManyEvents,
    unarchiveManyEvents,
    removeEvent,
    removeManyEvents,
    isArchiving: archiveMutation.isPending,
    isUnarchiving: unarchiveMutation.isPending,
    isArchivingMany: archiveManyMutation.isPending,
    isUnarchivingMany: unarchiveManyMutation.isPending,
    isRemoving: removeMutation.isPending,
    isRemovingMany: removeManyMutation.isPending,

    // Raw (acesso avançado)
    listQuery,
    statsQuery,
  };
}
