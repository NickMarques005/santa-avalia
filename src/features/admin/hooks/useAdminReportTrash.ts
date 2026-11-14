import { useCallback, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useOverlayPanelToggle } from "@/shared/hooks/toggle/useOverlayPanelToggle";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useRemoveReportToTrash } from "@/features/admin/services/reportManagement/useRemoveReportToTrash.api";
import { invalidateAdminReports } from "@/features/admin/hooks/useAdminReportManagementService";
import type { AdminReportCardReport } from "@/features/admin/components/_cards/adminReportCard.types";

/** Mover um relatório para a lixeira, com confirmação. Serve ao Painel e a Gerenciar relatórios. */
export function useAdminReportTrash() {
  const qc = useQueryClient();
  const toast = useRequestToast();
  const panel = useOverlayPanelToggle<AdminReportCardReport>();
  const [trashingId, setTrashingId] = useState<string | null>(null);
  const { mutateAsync } = useRemoveReportToTrash({ onSuccess: () => invalidateAdminReports(qc) });

  const confirm = useCallback(async () => {
    const report = panel.payload;
    if (!report) return;
    panel.close();
    setTrashingId(report.id);
    try {
      await mutateAsync(report.id);
      toast.success(`"${report.title}" foi movido para a lixeira.`);
    } catch (err) {
      toast.error(err instanceof Error && err.message ? err.message : "Erro ao mover relatório para a lixeira.");
    } finally {
      setTrashingId(null);
    }
  }, [panel, mutateAsync, toast]);

  return { panel, trashingId, open: panel.open, confirm };
}

export type AdminReportTrash = ReturnType<typeof useAdminReportTrash>;
