import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListAdminUsers } from "@/resources/api/services/admin/userManagement/useListAdminUsers.api";
import { useCreateAdminUser } from "@/resources/api/services/admin/userManagement/useCreateAdminUser.api";
import { useUpdateAdminUser } from "@/resources/api/services/admin/userManagement/useUpdateAdminUser.api";
import { useRemoveUserToTrash } from "@/resources/api/services/admin/userManagement/useRemoveUserToTrash.api";
import { useRemoveManyUsersToTrash } from "@/resources/api/services/admin/userManagement/useRemoveManyUsersToTrash.api";
import { useGetUserManagementStats } from "@/resources/api/services/admin/userManagement/useGetUserManagementStats.api";
import type {
  AdminUserStatus,
  CreateAdminUserPayload,
  UpdateAdminUserPayload,
} from "@/shared/types/features/admin/adminUser.types";

export interface UseAdminUserManagementServiceParams {
  search?: string;
  status?: AdminUserStatus;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

export function useAdminUserManagementService({
  search,
  status,
  page = 1,
  limit = 10,
  enabled = true,
}: UseAdminUserManagementServiceParams = {}) {
  const qc = useQueryClient();

  const listQuery = useListAdminUsers({ search, status, page, limit, enabled });
  const statsQuery = useGetUserManagementStats({ enabled });

  const users = listQuery.data?.data ?? [];
  const total = listQuery.data?.total ?? 0;
  const currentPage = listQuery.data?.page ?? page;
  const currentLimit = listQuery.data?.limit ?? limit;

  const stats = {
    total: statsQuery.data?.data?.totalUsers ?? 0,
    active: statsQuery.data?.data?.activeUsers ?? 0,
    awaitingApproval: statsQuery.data?.data?.pendingUsers ?? 0,
  };

  // Mutations
  const createMutation = useCreateAdminUser({
    onSuccess(response) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "list"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "stats"] });
      if (response.data)
        qc.setQueryData(["admin", "users", response.data.id], response.data);
    },
  });

  const updateMutation = useUpdateAdminUser({
    onSuccess(response, { id }) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "list"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "stats"] });
      if (response.data) qc.setQueryData(["admin", "users", id], response.data);
    },
  });

  const removeMutation = useRemoveUserToTrash({
    onSuccess(_data, id) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "list"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "stats"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "bin"] });
      qc.removeQueries({ queryKey: ["admin", "users", id] });
    },
  });

  const removeManyMutation = useRemoveManyUsersToTrash({
    onSuccess(_data, ids) {
      qc.invalidateQueries({ queryKey: ["admin", "users", "list"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "stats"] });
      qc.invalidateQueries({ queryKey: ["admin", "users", "bin"] });
      // Remove cache individual de cada id movido para a lixeira
      ids.forEach((id) =>
        qc.removeQueries({ queryKey: ["admin", "users", id] }),
      );
    },
  });

  // Actions
  const createUser = useCallback(
    (payload: CreateAdminUserPayload) => createMutation.mutateAsync(payload),
    [createMutation],
  );

  const updateUser = useCallback(
    (id: string, payload: UpdateAdminUserPayload) =>
      updateMutation.mutateAsync({ id, payload }),
    [updateMutation],
  );

  const removeUser = useCallback(
    (id: string) => removeMutation.mutateAsync(id),
    [removeMutation],
  );

  const removeManyUsers = useCallback(
    (ids: string[]) => removeManyMutation.mutateAsync(ids),
    [removeManyMutation],
  );

  return {
    // Dados da página atual
    users,
    total,
    currentPage,
    currentLimit,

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
    createUser,
    updateUser,
    removeUser,
    removeManyUsers,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isRemoving: removeMutation.isPending,
    isRemovingMany: removeManyMutation.isPending,

    // Raw (acesso avançado)
    listQuery,
    statsQuery,
    createMutation,
    updateMutation,
    removeMutation,
    removeManyMutation,
  };
}
