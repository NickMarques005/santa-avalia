import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useReportActions } from "@/features/reports/hooks/useReportActions";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";
import type { Response } from "@/shared/types/api/response.types";
import type {
  AdminReportCardActionHandler,
  AdminReportCardReport,
} from "@/features/admin/components/_cards/adminReportCard.types";
import type {
  AdminReportItem,
  BulkRevokeReportSharesResult,
  BulkTrashReportsResult,
} from "@/features/admin/types/adminReport.types";

export type ReportDetailsTab = "details" | "preview";

interface DetailsPayload {
  report: AdminReportItem;
  tab: ReportDetailsTab;
}

interface UseAdminReportManagementActionsParams {
  removeReport: (id: string) => Promise<Response<null>>;
  removeManyReports: (ids: string[]) => Promise<Response<BulkTrashReportsResult>>;
  revokeManyShares: (ids: string[]) => Promise<Response<BulkRevokeReportSharesResult>>;
  retryReport: (id: string) => Promise<unknown>;
  onTrashedMany?: (ids: string[]) => void;
}

const errorMessage = (err: unknown, fallback: string) => (err instanceof Error && err.message ? err.message : fallback);

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

// Ações da página de gerenciamento: abre detalhe/pré-visualização, baixa, gerencia links, tenta de novo,
// vai ao evento e manda para a lixeira (1 ou em lote, com confirmação).
export function useAdminReportManagementActions({
  removeReport,
  removeManyReports,
  revokeManyShares,
  retryReport,
  onTrashedMany,
}: UseAdminReportManagementActionsParams) {
  const navigate = useNavigate();
  const toast = useRequestToast();
  // Download + painel de links reaproveitam as ações da biblioteca (o backend já libera o admin).
  const { handleDownload, handleShare, isDownloading, sharePanelProps } = useReportActions();

  const detailsPanel = useOverlayPanelToggle<DetailsPayload>();
  const trashPanel = useOverlayPanelToggle<AdminReportCardReport>();
  const bulkTrashPanel = useOverlayPanelToggle();
  const bulkRevokePanel = useOverlayPanelToggle();

  const [trashingId, setTrashingId] = useState<string | null>(null);
  const [trashingIds, setTrashingIds] = useState<Set<string>>(new Set());
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const [isRevokingShares, setIsRevokingShares] = useState(false);

  const handleRetry = useCallback(
    async (report: AdminReportCardReport) => {
      setRetryingId(report.id);
      try {
        await retryReport(report.id);
        toast.success(`Geração de "${report.title}" reiniciada.`);
      } catch (err) {
        toast.error(errorMessage(err, "Não foi possível reiniciar a geração do relatório."));
      } finally {
        setRetryingId(null);
      }
    },
    [retryReport, toast],
  );

  const handleCardAction = useCallback<AdminReportCardActionHandler>(
    (action, report) => {
      const item = report as AdminReportItem;
      switch (action) {
        case "view":
          detailsPanel.open({ report: item, tab: "details" });
          break;
        case "preview":
          detailsPanel.open({ report: item, tab: "preview" });
          break;
        case "download":
          handleDownload(item);
          break;
        case "share":
          handleShare(item);
          break;
        case "go_event":
          if (item.eventId) navigate(getEventEditPath(item.eventId));
          break;
        case "retry":
          void handleRetry(item);
          break;
        case "trash":
          trashPanel.open(item);
          break;
      }
    },
    [detailsPanel, handleDownload, handleShare, navigate, handleRetry, trashPanel],
  );

  // Individual
  const handleConfirmTrash = useCallback(async () => {
    const report = trashPanel.payload;
    if (!report) return;

    trashPanel.close();
    setTrashingId(report.id);
    try {
      await removeReport(report.id);
      toast.success(`"${report.title}" foi movido para a lixeira.`);
    } catch (err) {
      toast.error(errorMessage(err, "Erro ao mover relatório para a lixeira."));
    } finally {
      setTrashingId(null);
    }
  }, [trashPanel, removeReport, toast]);

  // Em lote — só `persisted`/`failed` vão; o servidor devolve os ignorados em `notFoundIds`.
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
    handleCardAction,
    isDownloading,
    // Detalhe + links (painéis)
    detailsPanel,
    sharePanelProps,
    // Retry
    retryingId,
    // Lixeira individual
    trashPanel,
    trashingId,
    handleConfirmTrash,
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
