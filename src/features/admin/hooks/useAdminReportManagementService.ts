import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListAdminReports } from "@/features/admin/services/reportManagement/useListAdminReports.api";
import { useGetReportManagementStats } from "@/features/admin/services/reportManagement/useGetReportManagementStats.api";
import { useGetReportFilterOptions } from "@/features/admin/services/reportManagement/useGetReportFilterOptions.api";
import { useRemoveReportToTrash } from "@/features/admin/services/reportManagement/useRemoveReportToTrash.api";
import { useRemoveManyReportsToTrash } from "@/features/admin/services/reportManagement/useRemoveManyReportsToTrash.api";
import { useRevokeManyReportShares } from "@/features/admin/services/reportManagement/useRevokeManyReportShares.api";
import { useRetryAdminReport } from "@/features/admin/services/reportManagement/useRetryAdminReport.api";
import type { ListAdminReportsQuery } from "@/features/admin/types/adminReport.types";

export interface UseAdminReportManagementServiceParams
  extends ListAdminReportsQuery {
  enabled?: boolean;
}

export function useAdminReportManagementService({
  page = 1,
  limit = 12,
  enabled = true,
  ...filters
}: UseAdminReportManagementServiceParams = {}) {
  const qc = useQueryClient();

  const listQuery = useListAdminReports({ ...filters, page, limit, enabled });
  const statsQuery = useGetReportManagementStats({ enabled });
  const filterOptionsQuery = useGetReportFilterOptions({ enabled });

  const reports = listQuery.data?.data ?? [];
  const total = listQuery.data?.total ?? 0;

  // Mexer em relatório muda lista, stats, opções de filtro, a lixeira e a biblioteca do usuário.
  const invalidateAll = () => {
    qc.invalidateQueries({ queryKey: ["admin", "reports"] });
    qc.invalidateQueries({ queryKey: ["reports", "list"] });
  };

  // Mutations
  const removeMutation = useRemoveReportToTrash({
    onSuccess() {
      invalidateAll();
    },
  });

  const removeManyMutation = useRemoveManyReportsToTrash({
    onSuccess() {
      invalidateAll();
    },
  });

  const revokeManySharesMutation = useRevokeManyReportShares({
    onSuccess() {
      invalidateAll();
    },
  });

  const retryMutation = useRetryAdminReport({
    onSuccess() {
      invalidateAll();
    },
  });

  // Actions
  const removeReport = useCallback(
    (id: string) => removeMutation.mutateAsync(id),
    [removeMutation],
  );
  const removeManyReports = useCallback(
    (ids: string[]) => removeManyMutation.mutateAsync(ids),
    [removeManyMutation],
  );
  const revokeManyShares = useCallback(
    (ids: string[]) => revokeManySharesMutation.mutateAsync(ids),
    [revokeManySharesMutation],
  );
  const retryReport = useCallback(
    (id: string) => retryMutation.mutateAsync(id),
    [retryMutation],
  );

  return {
    // Dados da página atual
    reports,
    total,

    // Stats e opções de filtro
    stats: statsQuery.data?.data,
    isStatsLoading: statsQuery.isLoading,
    filterOptions: filterOptionsQuery.data?.data,

    // Estados
    isListLoading: listQuery.isLoading,
    isListFetching: listQuery.isFetching,
    isError: listQuery.isError,
    error: listQuery.error,
    refetch: listQuery.refetch,

    // Mutations
    removeReport,
    removeManyReports,
    revokeManyShares,
    retryReport,
    isRemoving: removeMutation.isPending,
    isRemovingMany: removeManyMutation.isPending,
    isRevokingManyShares: revokeManySharesMutation.isPending,
    isRetrying: retryMutation.isPending,
  };
}
