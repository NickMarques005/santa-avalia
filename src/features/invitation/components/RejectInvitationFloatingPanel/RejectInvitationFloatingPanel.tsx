import React from "react";
import { LuX } from "react-icons/lu";
import { LuCircleX } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import { useInvitationRejectForm } from "@/features/admin/hooks/useInvitationRejectForm";
import styles from "./RejectInvitationFloatingPanel.module.scss";
import RejectFormSection from "../RejectFormSection";

interface RejectInvitationFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void> | void;
  isLoading?: boolean;
  invitationTitle?: string;
}

const RejectInvitationFloatingPanel: React.FC<RejectInvitationFloatingPanelProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  invitationTitle,
}) => {
  const rejectForm = useInvitationRejectForm({
    onConfirm: async (reason) => {
      await onConfirm(reason);
      onClose();
    },
  });

  const handleClose = () => {
    if (isLoading) return;
    rejectForm.cancel();
    onClose();
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      size="sm"
      hasOverlay
      overlayDismissible={!isLoading}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.iconWrapper}>
              <LuCircleX size={18} />
            </div>
            <h3 className={styles.title}>Rejeitar convite</h3>
          </div>
          <button
            onClick={handleClose}
            className={styles.closeButton}
            aria-label="Fechar"
            disabled={isLoading}
          >
            <LuX size={20} />
          </button>
        </div>

        <div className={styles.content}>
          {invitationTitle && (
            <p className={styles.description}>
              Você está rejeitando: <strong>{invitationTitle}</strong>
            </p>
          )}

          <RejectFormSection
            reason={rejectForm.reason}
            onReasonChange={rejectForm.setReason}
            onConfirm={rejectForm.submit}
            onCancel={handleClose}
            isLoading={isLoading}
            error={rejectForm.error}
          />
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default RejectInvitationFloatingPanel;