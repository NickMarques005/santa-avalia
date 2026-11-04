import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListBinReports } from "@/features/admin/services/reportsBin/useListBinReports.api";
import { useGetBinReportsStats } from "@/features/admin/services/reportsBin/useGetBinReportsStats.api";
import { useRestoreReport } from "@/features/admin/services/reportsBin/useRestoreReport.api";
import { useRestoreAllReports } from "@/features/admin/services/reportsBin/useRestoreAllReports.api";
import { useRestoreManyReports } from "@/features/admin/services/reportsBin/useRestoreManyReports.api";
import { usePermanentDeleteReport } from "@/features/admin/services/reportsBin/usePermanentDeleteReport.api";
import { usePermanentDeleteManyReports } from "@/features/admin/services/reportsBin/usePermanentDeleteManyReports.api";
import { useEmptyReportsBin } from "@/features/admin/services/reportsBin/useEmptyReportsBin.api";
import type { ListBinReportsQuery } from "@/features/admin/types/adminReport.types";

export interface UseAdminReportsBinServiceParams extends ListBinReportsQuery {
  enabled?: boolean;
}

export function useAdminReportsBinService({
  page = 1,
  limit = 12,
  enabled = true,
  ...filters
}: UseAdminReportsBinServiceParams = {}) {
  const qc = useQueryClient();

  const listQuery = useListBinReports({ ...filters, page, limit, enabled });
  const statsQuery = useGetBinReportsStats({ enabled });

  const reports = listQuery.data?.data ?? [];
  const total = listQuery.data?.total ?? 0;

  // Restaurar devolve o relatório à lista (e à biblioteca do usuário); excluir de vez só mexe na lixeira.
  const invalidateAfterRestore = () => {
    qc.invalidateQueries({ queryKey: ["admin", "reports"] });
    qc.invalidateQueries({ queryKey: ["reports", "list"] });
  };
  const invalidateBin = () => {
    qc.invalidateQueries({ queryKey: ["admin", "reports", "bin"] });
    qc.invalidateQueries({ queryKey: ["admin", "reports", "stats"] });
  };

  // Mutations
  const restoreMutation = useRestoreReport({ onSuccess: invalidateAfterRestore });
  const restoreAllMutation = useRestoreAllReports({ onSuccess: invalidateAfterRestore });
  const restoreManyMutation = useRestoreManyReports({ onSuccess: invalidateAfterRestore });
  const permanentDeleteMutation = usePermanentDeleteReport({ onSuccess: invalidateBin });
  const permanentDeleteManyMutation = usePermanentDeleteManyReports({ onSuccess: invalidateBin });
  const emptyBinMutation = useEmptyReportsBin({ onSuccess: invalidateBin });

  // Actions
  const restoreReport = useCallback(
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
    reports,
    total,
    stats: statsQuery.data?.data,
    isStatsLoading: statsQuery.isLoading,

    // Estados
    isListLoading: listQuery.isLoading,
    isListFetching: listQuery.isFetching,
    isError: listQuery.isError,
    error: listQuery.error,
    refetch: listQuery.refetch,

    // Actions
    restoreReport,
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
