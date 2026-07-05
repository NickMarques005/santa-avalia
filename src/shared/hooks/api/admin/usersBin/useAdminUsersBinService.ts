import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListBinUsers } from "@/resources/api/services/admin/usersBin/useListBinUsers.api";
import { useRestoreUser } from "@/resources/api/services/admin/usersBin/useRestoreUser.api";
import { useRestoreAllUsers } from "@/resources/api/services/admin/usersBin/useRestoreAllUsers.api";
import { useRestoreManyUsers } from "@/resources/api/services/admin/usersBin/useRestoreManyUsers.api";
import { usePermanentDeleteUser } from "@/resources/api/services/admin/usersBin/usePermanentDeleteUser.api";
import { usePermanentDeleteManyUsers } from "@/resources/api/services/admin/usersBin/usePermanentDeleteManyUsers.api";
import { useEmptyBin } from "@/resources/api/services/admin/usersBin/useEmptyBin.api";

export interface UseAdminUsersBinServiceParams {
  search?: string;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

export function useAdminUsersBinService({
  search,
  page = 1,
  limit = 10,
  enabled = true,
}: UseAdminUsersBinServiceParams = {}) {
  const qc = useQueryClient();

  // List — delega ao hook dedicado, igual ao padrão de useAdminUserManagementService
  const listQuery = useListBinUsers({ search, page, limit, enabled });

  const users = listQuery.data?.data ?? [];
  const total = listQuery.data?.total ?? 0;

  // Mutations
  const restoreMutation = useRestoreUser({
    onSuccess(_data, id) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "bin"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "list"] });
      qc.removeQueries({ queryKey: ["admin", "users", id] });
    },
  });

  const restoreAllMutation = useRestoreAllUsers({
    onSuccess() {
      qc.invalidateQueries({ queryKey: ["admin", "users", "bin"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "list"] });
    },
  });

  const restoreManyMutation = useRestoreManyUsers({
    onSuccess(_data, ids) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "bin"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "list"] });
      ids.forEach((id) =>
        qc.removeQueries({ queryKey: ["admin", "users", id] }),
      );
    },
  });

  const permanentDeleteMutation = usePermanentDeleteUser({
    onSuccess(_data, id) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "bin"] });
      qc.removeQueries({ queryKey: ["admin", "users", id] });
    },
  });

  const permanentDeleteManyMutation = usePermanentDeleteManyUsers({
    onSuccess(_data, ids) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "bin"] });
      ids.forEach((id) =>
        qc.removeQueries({ queryKey: ["admin", "users", id] }),
      );
    },
  });

  const emptyBinMutation = useEmptyBin({
    onSuccess() {
      qc.removeQueries({ queryKey: ["admin", "users", "bin"] });
    },
  });

  // Actions
  const restoreUser = useCallback(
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
    users,
    total,

    // Estados
    isListLoading: listQuery.isLoading,
    isListFetching: listQuery.isFetching,
    isError: listQuery.isError,
    error: listQuery.error,
    refetch: listQuery.refetch,

    // Actions
    restoreUser,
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

    // Raw
    listQuery,
    restoreMutation,
    restoreManyMutation,
    restoreAllMutation,
    permanentDeleteMutation,
    permanentDeleteManyMutation,
    emptyBinMutation,
  };
}
