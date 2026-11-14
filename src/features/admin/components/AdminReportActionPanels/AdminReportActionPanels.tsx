import React from "react";
import { LuTrash2 } from "react-icons/lu";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import ReportShareLinkFloatingPanel from "@/features/reports/components/ReportShareLinkFloatingPanel";
import ReportDetailsFloatingPanel from "@/features/admin/components/ReportDetailsFloatingPanel";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import type { AdminReportCardActions } from "@/features/admin/hooks/useAdminReportCardActions";

/** Painéis das ações de um relatório (detalhe, links, confirmação da lixeira) — par de `useAdminReportCardActions`. */
const AdminReportActionPanels: React.FC<{ actions: AdminReportCardActions }> = ({ actions }) => {
  const { detailsPanel, trash } = actions;
  const trashTitle = trash.panel.payload?.title ?? "este relatório";

  return (
    <>
      <ReportDetailsFloatingPanel
        isOpen={detailsPanel.isOpen}
        onClose={detailsPanel.close}
        report={detailsPanel.payload?.report}
        initialTab={detailsPanel.payload?.tab}
        onAction={actions.handleCardAction}
      />

      <ReportShareLinkFloatingPanel {...actions.sharePanelProps} />

      <ConfirmationFloatingPanel
        isOpen={trash.panel.isOpen}
        onClose={trash.panel.close}
        onConfirm={trash.confirm}
        title="Mover relatório para a lixeira"
        description={textHighlight(
          `Mover "${trashTitle}" para a lixeira? Os links de compartilhamento deixam de funcionar, e o relatório poderá ser restaurado em até 30 dias.`,
          [trashTitle],
        )}
        confirmText="Mover para lixeira"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />
    </>
  );
};

export default AdminReportActionPanels;
