import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListBinEvents } from "@/features/admin/services/eventsBin/useListBinEvents.api";
import { useRestoreEvent } from "@/features/admin/services/eventsBin/useRestoreEvent.api";
import { useRestoreAllEvents } from "@/features/admin/services/eventsBin/useRestoreAllEvents.api";
import { useRestoreManyEvents } from "@/features/admin/services/eventsBin/useRestoreManyEvents.api";
import { usePermanentDeleteEvent } from "@/features/admin/services/eventsBin/usePermanentDeleteEvent.api";
import { usePermanentDeleteManyEvents } from "@/features/admin/services/eventsBin/usePermanentDeleteManyEvents.api";
import { useEmptyEventsBin } from "@/features/admin/services/eventsBin/useEmptyEventsBin.api";

export interface UseAdminEventsBinServiceParams {
  search?: string;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

export function useAdminEventsBinService({
  search,
  page = 1,
  limit = 12,
  enabled = true,
}: UseAdminEventsBinServiceParams = {}) {
  const qc = useQueryClient();

  // List — delega ao hook dedicado, igual ao padrão de useAdminEventManagementService
  const listQuery = useListBinEvents({ search, page, limit, enabled });

  const events = listQuery.data?.data ?? [];
  const total = listQuery.data?.total ?? 0;

  // Mutations
  const restoreMutation = useRestoreEvent({
    onSuccess(_data, id) {
      qc.invalidateQueries({ queryKey: ["admin", "events", "bin"] });
      qc.invalidateQueries({ queryKey: ["admin", "events", "list"] });
      qc.invalidateQueries({ queryKey: ["admin", "events", "stats"] });
      qc.removeQueries({ queryKey: ["admin", "events", id] });
    },
  });

  const restoreAllMutation = useRestoreAllEvents({
    onSuccess() {
      qc.invalidateQueries({ queryKey: ["admin", "events", "bin"] });
      qc.invalidateQueries({ queryKey: ["admin", "events", "list"] });
      qc.invalidateQueries({ queryKey: ["admin", "events", "stats"] });
    },
  });

  const restoreManyMutation = useRestoreManyEvents({
    onSuccess(_data, ids) {
      qc.invalidateQueries({ queryKey: ["admin", "events", "bin"] });
      qc.invalidateQueries({ queryKey: ["admin", "events", "list"] });
      qc.invalidateQueries({ queryKey: ["admin", "events", "stats"] });
      ids.forEach((id) =>
        qc.removeQueries({ queryKey: ["admin", "events", id] }),
      );
    },
  });

  const permanentDeleteMutation = usePermanentDeleteEvent({
    onSuccess(_data, id) {
      qc.invalidateQueries({ queryKey: ["admin", "events", "bin"] });
      qc.removeQueries({ queryKey: ["admin", "events", id] });
    },
  });

  const permanentDeleteManyMutation = usePermanentDeleteManyEvents({
    onSuccess(_data, ids) {
      qc.invalidateQueries({ queryKey: ["admin", "events", "bin"] });
      ids.forEach((id) =>
        qc.removeQueries({ queryKey: ["admin", "events", id] }),
      );
    },
  });

  const emptyBinMutation = useEmptyEventsBin({
    onSuccess() {
      qc.removeQueries({ queryKey: ["admin", "events", "bin"] });
    },
  });

  // Actions
  const restoreEvent = useCallback(
    (id: string) => restoreMutation.mutateAsync(id),
    [restoreMutation],
  );

  const restoreMany = useCallback(
    (ids: string[]) => restoreManyMutation.mutateAsync(ids),
    [restoreManyMutation],
  );

  const restoreAll = useCallback(
    () => restoreAllMutation.mutateAsync(),
    [restoreAllMutation],
  );

  const permanentDelete = useCallback(
    (id: string) => permanentDeleteMutation.mutateAsync(id),
    [permanentDeleteMutation],
  );

  const permanentDeleteMany = useCallback(
    (ids: string[]) => permanentDeleteManyMutation.mutateAsync(ids),
    [permanentDeleteManyMutation],
  );

  const emptyBin = useCallback(
    () => emptyBinMutation.mutateAsync(),
    [emptyBinMutation],
  );

  return {
    // Dados
    events,
    total,

    // Estados
    isListLoading: listQuery.isLoading,
    isListFetching: listQuery.isFetching,
    isError: listQuery.isError,
    error: listQuery.error,
    refetch: listQuery.refetch,

    // Actions
    restoreEvent,
    restoreMany,
    restoreAll,
    permanentDelete,
    permanentDeleteMany,
    emptyBin,

    // Loading states
    isRestoring: restoreMutation.isPending,
    isRestoringMany: restoreManyMutation.isPending,
    isRestoringAll: restoreAllMutation.isPending,
    isPermanentDeleting: permanentDeleteMutation.isPending,
    isPermanentDeletingMany: permanentDeleteManyMutation.isPending,
    isEmptyingBin: emptyBinMutation.isPending,
  };
}
