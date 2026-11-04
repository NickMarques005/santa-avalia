import { useCallback, useMemo } from "react";
import useReportActions from "@/features/reports/hooks/useReportActions";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import type { ReportItem } from "@/features/reports/types/report.types";
import type { ReportItemActionHandlers } from "../constants/reportItem.actions";

// Ações das linhas/cards de relatório do evento: abrir (detalhe na biblioteca), baixar, compartilhar e excluir — as três
// últimas reaproveitam useReportActions (mesma mutation e mesmo painel de confirmação da biblioteca).
export function useEventReportActions() {
  const { navigateTo } = useNavigationHelper();
  const { handleDownload, handleShare, handleDelete, confirmationProps, sharePanelProps } = useReportActions();

  const handleOpenReport = useCallback(
    (report: ReportItem) => navigateTo(`${CompleteDesktopPaths.LIBRARY_REPORTS}/${report.id}`),
    [navigateTo],
  );

  const actionHandlers = useMemo<ReportItemActionHandlers>(
    () => ({
      onOpenReport: handleOpenReport,
      onDownloadReport: handleDownload,
      onShareReport: handleShare,
      onDeleteReport: (report) => void handleDelete(report),
    }),
    [handleOpenReport, handleDownload, handleShare, handleDelete],
  );

  return { actionHandlers, confirmationProps, sharePanelProps };
}
