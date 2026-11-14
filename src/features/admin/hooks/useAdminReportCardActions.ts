import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useReportActions } from "@/features/reports/hooks/useReportActions";
import { useRetryAdminReport } from "@/features/admin/services/reportManagement/useRetryAdminReport.api";
import { invalidateAdminReports } from "@/features/admin/hooks/useAdminReportManagementService";
import { useAdminReportTrash } from "@/features/admin/hooks/useAdminReportTrash";
import { getEventEditPath } from "@/shared/constants/paths/app/event/eventPaths";
import type { AdminReportCardActionHandler } from "@/features/admin/components/_cards/adminReportCard.types";
import type { AdminReportItem } from "@/features/admin/types/adminReport.types";

export type ReportDetailsTab = "details" | "preview";

/**
 * Ações do menu de um relatório (admin), todas no lugar: detalhe/prévia e links abrem painéis, baixar e tentar
 * de novo rodam direto, lixeira pede confirmação. Só "Ir ao evento" sai da página. Os painéis ficam em
 * `AdminReportActionPanels`.
 */
export function useAdminReportCardActions() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const toast = useRequestToast();
  // Download + painel de links reaproveitam as ações da biblioteca (o backend já libera o admin).
  const { handleDownload, handleShare, sharePanelProps } = useReportActions();
  const detailsPanel = useOverlayPanelToggle<{ report: AdminReportItem; tab: ReportDetailsTab }>();
  const trash = useAdminReportTrash();

  const [retryingId, setRetryingId] = useState<string | null>(null);
  const { mutateAsync: retry } = useRetryAdminReport({ onSuccess: () => invalidateAdminReports(qc) });

  const handleRetry = useCallback(
    async (report: AdminReportItem) => {
      setRetryingId(report.id);
      try {
        await retry(report.id);
        toast.success(`Geração de "${report.title}" reiniciada.`);
      } catch (err) {
        toast.error(err instanceof Error && err.message ? err.message : "Não foi possível reiniciar a geração do relatório.");
      } finally {
        setRetryingId(null);
      }
    },
    [retry, toast],
  );

  const handleCardAction = useCallback<AdminReportCardActionHandler>(
    (action, report) => {
      const item = report as AdminReportItem;
      switch (action) {
        case "view":
        case "preview":
          detailsPanel.open({ report: item, tab: action === "view" ? "details" : "preview" });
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
          trash.open(item);
          break;
      }
    },
    [detailsPanel, handleDownload, handleShare, navigate, handleRetry, trash],
  );

  return { handleCardAction, detailsPanel, sharePanelProps, trash, retryingId };
}

export type AdminReportCardActions = ReturnType<typeof useAdminReportCardActions>;
