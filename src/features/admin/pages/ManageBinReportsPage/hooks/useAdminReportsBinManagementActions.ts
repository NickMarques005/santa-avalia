import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import type { Response } from "@/shared/types/api/response.types";
import type { AdminReportCardActionHandler, AdminReportCardReport } from "@/features/admin/components/_cards/adminReportCard.types";
import type {
  BulkPermanentDeleteReportsResult,
  BulkRestoreReportsResult,
  EmptyReportsBinResult,
  RestoreAllReportsResult,
} from "@/features/admin/types/adminReport.types";

interface UseAdminReportsBinManagementActionsParams {
  restoreReport: (id: string) => Promise<unknown>;
  restoreMany: (ids: string[]) => Promise<Response<BulkRestoreReportsResult>>;
  restoreAll: () => Promise<Response<RestoreAllReportsResult>>;
  permanentDelete: (id: string) => Promise<unknown>;
  permanentDeleteMany: (ids: string[]) => Promise<Response<BulkPermanentDeleteReportsResult>>;
  emptyBin: () => Promise<Response<EmptyReportsBinResult>>;
  onRestoredMany?: () => void;
  onDeletedMany?: () => void;
}

const errorMessage = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

// Ações da lixeira de relatórios. Restaurar é reversível (vai direto, com toast); excluir de vez, restaurar tudo
// e esvaziar passam por confirmação.
export function useAdminReportsBinManagementActions({
  restoreReport,
  restoreMany,
  restoreAll,
  permanentDelete,
  permanentDeleteMany,
  emptyBin,
  onRestoredMany,
  onDeletedMany,
}: UseAdminReportsBinManagementActionsParams) {
  const toast = useRequestToast();

  const deletePanel = useOverlayPanelToggle<AdminReportCardReport>();
  const bulkDeletePanel = useOverlayPanelToggle();
  const restoreAllPanel = useOverlayPanelToggle();
  const emptyBinPanel = useOverlayPanelToggle();

  // Ids com operação em andamento (loader/opacidade no card)
  const [pendingIds, setPendingIds] = useState<Set<string>>(new Set());

  const withPending = useCallback(async (ids: string[], run: () => Promise<void>) => {
    setPendingIds(new Set(ids));
    try {
      await run();
    } finally {
      setPendingIds(new Set());
    }
  }, []);

  const handleRestore = useCallback(
    (report: AdminReportCardReport) =>
      withPending([report.id], async () => {
        try {
          await restoreReport(report.id);
          toast.success(`"${report.title}" foi restaurado.`);
        } catch (err) {
          toast.error(errorMessage(err, "Erro ao restaurar o relatório."));
        }
      }),
    [withPending, restoreReport, toast],
  );

  const handleCardAction = useCallback<AdminReportCardActionHandler>(
    (action, report) => {
      if (action === "restore") void handleRestore(report);
      if (action === "permanent_delete") deletePanel.open(report);
    },
    [handleRestore, deletePanel],
  );

  const handleBulkRestore = useCallback(
    (ids: string[]) => {
      if (ids.length === 0) return;
      return withPending(ids, async () => {
        try {
          const result = await restoreMany(ids);
          toast.success(`${plural(result.data?.restoredCount ?? ids.length, "relatório restaurado", "relatórios restaurados")}.`);
          onRestoredMany?.();
        } catch (err) {
          toast.error(errorMessage(err, "Erro ao restaurar os relatórios."));
        }
      });
    },
    [withPending, restoreMany, toast, onRestoredMany],
  );

  const handleConfirmRestoreAll = useCallback(async () => {
    restoreAllPanel.close();
    try {
      const result = await restoreAll();
      toast.success(`${plural(result.data?.restoredCount ?? 0, "relatório restaurado", "relatórios restaurados")}.`);
    } catch (err) {
      toast.error(errorMessage(err, "Erro ao restaurar os relatórios."));
    }
  }, [restoreAllPanel, restoreAll, toast]);

  const handleConfirmPermanentDelete = useCallback(async () => {
    const report = deletePanel.payload;
    if (!report) return;

    deletePanel.close();
    await withPending([report.id], async () => {
      try {
        await permanentDelete(report.id);
        toast.success(`"${report.title}" foi excluído definitivamente.`);
      } catch (err) {
        toast.error(errorMessage(err, "Erro ao excluir o relatório."));
      }
    });
  }, [deletePanel, withPending, permanentDelete, toast]);

  const handleConfirmBulkDelete = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      bulkDeletePanel.close();
      await withPending(ids, async () => {
        try {
          const result = await permanentDeleteMany(ids);
          toast.success(`${plural(result.data?.deletedCount ?? ids.length, "relatório excluído", "relatórios excluídos")} definitivamente.`);
          onDeletedMany?.();
        } catch (err) {
          toast.error(errorMessage(err, "Erro ao excluir os relatórios."));
        }
      });
    },
    [bulkDeletePanel, withPending, permanentDeleteMany, toast, onDeletedMany],
  );

  const handleConfirmEmptyBin = useCallback(async () => {
    emptyBinPanel.close();
    try {
      const result = await emptyBin();
      toast.success(`Lixeira esvaziada: ${plural(result.data?.deletedCount ?? 0, "relatório excluído", "relatórios excluídos")}.`);
    } catch (err) {
      toast.error(errorMessage(err, "Erro ao esvaziar a lixeira."));
    }
  }, [emptyBinPanel, emptyBin, toast]);

  return {
    handleCardAction,
    pendingIds,
    handleBulkRestore,
    // Restaurar todos
    restoreAllPanel,
    handleOpenRestoreAll: () => restoreAllPanel.open(),
    handleConfirmRestoreAll,
    // Excluir definitivamente
    deletePanel,
    handleConfirmPermanentDelete,
    bulkDeletePanel,
    handleOpenBulkDelete: () => bulkDeletePanel.open(),
    handleConfirmBulkDelete,
    // Esvaziar
    emptyBinPanel,
    handleOpenEmptyBin: () => emptyBinPanel.open(),
    handleConfirmEmptyBin,
  };
}

export default useAdminReportsBinManagementActions;
