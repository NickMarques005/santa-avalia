import React from "react";
import { LuArchive, LuTrash2 } from "react-icons/lu";
import { TiDelete } from "react-icons/ti";
import Button from "@/shared/components/controls/toggle/button/Button";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useBulkTemplateAction } from "@/features/templates/hooks/useBulkTemplateAction";
import { TEMPLATES_TAB_TYPES } from "@/features/templates/constants/desktopTemplatesTab.options";
import styles from "./BulkSelectionBar.module.scss";

const TAB_LABEL: Record<string, string> = {
  disciplines: "disciplina",
  forms: "formulário",
  reports: "relatório",
};

// Substitui a linha normal do TemplatesToolbar enquanto pendingIntent está
// ativo (acionado ao clicar em "Arquivar Templates"/"Excluir Templates" no
// ManageTemplatesDropdown) — mostra contagem por tipo (cross-tab, ver
// TemplateSelectionContext) e confirma antes de executar.
const BulkSelectionBar: React.FC = () => {
  const {
    pendingIntent,
    totalSelected,
    countsByType,
    isRunning,
    confirm,
    cancel,
  } = useBulkTemplateAction();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  if (!pendingIntent) return null;

  const isDelete = pendingIntent === "delete";
  const actionLabel = isDelete ? "Excluir" : "Arquivar";
  const parts = TEMPLATES_TAB_TYPES.filter((tab) => countsByType[tab] > 0).map(
    (tab) => {
      const count = countsByType[tab];
      return `${count} ${TAB_LABEL[tab]}${count === 1 ? "" : "s"}`;
    },
  );

  const handleConfirmClick = () => {
    confirmAndRun(() => confirm(), {
      title: isDelete
        ? "Excluir templates selecionados"
        : "Arquivar templates selecionados",
      description: isDelete
        ? `Excluir ${totalSelected} template${totalSelected === 1 ? "" : "s"} (${parts.join(", ")})? Essa ação não pode ser desfeita.`
        : `Arquivar ${totalSelected} template${totalSelected === 1 ? "" : "s"} (${parts.join(", ")})? Templates arquivados podem ser restaurados depois.`,
      confirmText: actionLabel,
      cancelText: "Cancelar",
      danger: isDelete,
      icon: isDelete ? LuTrash2 : LuArchive,
      iconSize: 32,
      keepOpenWhileRunning: true,
    });
  };

  return (
    <div className={styles.bulkBar}>
      <span className={styles.summary}>
        {totalSelected > 0
          ? `${totalSelected} selecionado${totalSelected === 1 ? "" : "s"} (${parts.join(", ")})`
          : "Selecione templates nas tabelas para continuar"}
      </span>

      <div className={styles.actions}>
        <Button
          variant="glass"
          scheme="primary"
          size="sm"
          rightIcon={TiDelete}
          onClick={cancel}
          disabled={isRunning}
        >
          Cancelar
        </Button>
        <Button
          variant="filled"
          scheme={isDelete ? "danger" : "primary"}
          size="sm"
          leftIcon={isDelete ? LuTrash2 : LuArchive}
          onClick={handleConfirmClick}
          disabled={totalSelected === 0 || isRunning}
          loading={isRunning}
        >
          {actionLabel} ({totalSelected})
        </Button>
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default BulkSelectionBar;
