import { useCallback, useState } from "react";
import { LuTrash2 } from "react-icons/lu";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import useDownloadReport from "@/features/reports/services/useDownloadReport.api";
import useDeleteReport from "@/features/reports/services/useDeleteReport.api";
import type { ReportItem } from "@/features/reports/types/report.types";

type ActionableReport = Pick<ReportItem, "id" | "title" | "status" | "restrictedSelfService">;

// Só o que o backend realmente serve: link de download existe em `ready`/
// `persisted` (reportStatus.service.ts) e magic link só sobre `persisted` não
// restrito (reportShare.service.ts, RDN §10/§5.1).
export const canDownloadReport = (report: Pick<ReportItem, "status">) =>
  report.status === "ready" || report.status === "persisted";

export const canShareReport = (report: Pick<ReportItem, "status" | "restrictedSelfService">) =>
  report.status === "persisted" && !report.restrictedSelfService;

interface DeleteOptions {
  // Chamado depois de excluir com sucesso (ex.: a página de detalhe volta pra lista).
  onDeleted?: () => void;
}

// Ações de um relatório persistido (baixar / compartilhar / excluir) reutilizadas
// pela grade, pela lista mobile e pela página de detalhe da biblioteca.
export function useReportActions() {
  const { success, error } = useRequestToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const [shareTarget, setShareTarget] = useState<ActionableReport | null>(null);

  const { mutate: download, isPending: isDownloading } = useDownloadReport({
    onSuccess: (response) => {
      const downloadUrl = response.data?.downloadUrl;
      if (!downloadUrl) {
        error("Link de download indisponível. Tente novamente.");
        return;
      }
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    },
    onError: (err) => error(err.message || "Não foi possível baixar o relatório."),
  });

  const { mutateAsync: deleteReport } = useDeleteReport();

  const handleDownload = useCallback((report: ActionableReport) => download(report.id), [download]);

  const handleShare = useCallback((report: ActionableReport) => setShareTarget(report), []);

  const handleDelete = useCallback(
    (report: ActionableReport, { onDeleted }: DeleteOptions = {}) =>
      confirmAndRun(
        async () => {
          try {
            await deleteReport(report.id);
            success("Relatório movido para a lixeira.");
            onDeleted?.();
          } catch (err) {
            error(err instanceof Error ? err.message : "Não foi possível excluir o relatório.");
          }
        },
        {
          title: "Excluir relatório",
          description: `"${report.title}" será removido da biblioteca e os links de compartilhamento deixarão de funcionar. Um administrador ainda pode restaurá-lo da lixeira por até 30 dias.`,
          confirmText: "Excluir",
          icon: LuTrash2,
          danger: true,
          keepOpenWhileRunning: true,
        },
      ),
    [confirmAndRun, deleteReport, success, error],
  );

  return {
    handleDownload,
    handleShare,
    handleDelete,
    isDownloading,
    confirmationProps,
    shareTarget,
    sharePanelProps: {
      isOpen: shareTarget !== null,
      onClose: () => setShareTarget(null),
      reportId: shareTarget?.id ?? null,
      reportTitle: shareTarget?.title,
    },
  };
}

export default useReportActions;
