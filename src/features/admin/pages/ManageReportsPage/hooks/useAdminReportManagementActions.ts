import { useCallback, useState } from "react";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import type { Response } from "@/shared/types/api/response.types";
import type {
  BulkRevokeReportSharesResult,
  BulkTrashReportsResult,
} from "@/features/admin/types/adminReport.types";

interface UseAdminReportManagementActionsParams {
  removeManyReports: (ids: string[]) => Promise<Response<BulkTrashReportsResult>>;
  revokeManyShares: (ids: string[]) => Promise<Response<BulkRevokeReportSharesResult>>;
  onTrashedMany?: (ids: string[]) => void;
}

const errorMessage = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

// Ações em lote da página de gerenciamento (lixeira e revogar links, com confirmação). As de um relatório só
// ficam em useAdminReportCardActions, compartilhadas com o Painel.
export function useAdminReportManagementActions({
  removeManyReports,
  revokeManyShares,
  onTrashedMany,
}: UseAdminReportManagementActionsParams) {
  const toast = useRequestToast();

  const bulkTrashPanel = useOverlayPanelToggle();
  const bulkRevokePanel = useOverlayPanelToggle();

  const [trashingIds, setTrashingIds] = useState<Set<string>>(new Set());
  const [isRevokingShares, setIsRevokingShares] = useState(false);

  // Só `persisted`/`failed` vão; o servidor devolve os ignorados em `notFoundIds`.
  const handleConfirmBulkTrash = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      bulkTrashPanel.close();
      setTrashingIds(new Set(ids));
      try {
        const result = await removeManyReports(ids);
        const moved = result.data?.movedCount ?? ids.length;
        const skipped = result.data?.notFoundIds?.length ?? 0;
        toast.success(
          `${plural(moved, "relatório movido", "relatórios movidos")} para a lixeira.` +
            (skipped > 0 ? ` ${plural(skipped, "não pôde ser movido", "não puderam ser movidos")} (em andamento ou já removidos).` : ""),
        );
        onTrashedMany?.(ids);
      } catch (err) {
        toast.error(errorMessage(err, "Erro ao mover relatórios para a lixeira."));
      } finally {
        setTrashingIds(new Set());
      }
    },
    [bulkTrashPanel, removeManyReports, toast, onTrashedMany],
  );

  const handleConfirmBulkRevoke = useCallback(
    async (ids: string[]) => {
      if (ids.length === 0) return;

      bulkRevokePanel.close();
      setIsRevokingShares(true);
      try {
        const result = await revokeManyShares(ids);
        const revoked = result.data?.revokedCount ?? 0;
        toast.success(
          revoked === 0
            ? "Os relatórios selecionados não tinham links ativos."
            : `${plural(revoked, "link revogado", "links revogados")}.`,
        );
      } catch (err) {
        toast.error(errorMessage(err, "Erro ao revogar os links de compartilhamento."));
      } finally {
        setIsRevokingShares(false);
      }
    },
    [bulkRevokePanel, revokeManyShares, toast],
  );

  return {
    // Lixeira em lote
    bulkTrashPanel,
    trashingIds,
    handleOpenBulkTrash: () => bulkTrashPanel.open(),
    handleConfirmBulkTrash,
    // Revogar links em lote
    bulkRevokePanel,
    isRevokingShares,
    handleOpenBulkRevoke: () => bulkRevokePanel.open(),
    handleConfirmBulkRevoke,
  };
}

export default useAdminReportManagementActions;
