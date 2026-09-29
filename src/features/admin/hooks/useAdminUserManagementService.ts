import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListAdminUsers } from "@/features/admin/services/userManagement/useListAdminUsers.api";
import { useCreateAdminUser } from "@/features/admin/services/userManagement/useCreateAdminUser.api";
import { useUpdateAdminUser } from "@/features/admin/services/userManagement/useUpdateAdminUser.api";
import { useRemoveUserToTrash } from "@/features/admin/services/userManagement/useRemoveUserToTrash.api";
import { useRemoveManyUsersToTrash } from "@/features/admin/services/userManagement/useRemoveManyUsersToTrash.api";
import { useGetUserManagementStats } from "@/features/admin/services/userManagement/useGetUserManagementStats.api";
import type {
  AdminUserStatus,
  CreateAdminUserPayload,
  UpdateAdminUserPayload,
} from "@/features/admin/types/adminUser.types";

export interface UseAdminUserManagementServiceParams {
  search?: string;
  status?: AdminUserStatus;
  isEmailVerified?: boolean;
  page?: number;
  limit?: number;
  enabled?: boolean;
}

export function useAdminUserManagementService({
  search,
  status,
  isEmailVerified,
  page = 1,
  limit = 10,
  enabled = true,
}: UseAdminUserManagementServiceParams = {}) {
  const qc = useQueryClient();

  const listQuery = useListAdminUsers({
    search,
    status,
    isEmailVerified,
    page,
    limit,
    enabled,
  });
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
