import React from "react";
import { LuX } from "react-icons/lu";
import { LuCircleX } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import styles from "./RejectRequestFloatingPanel.module.scss";
import RejectFormSection from "../RejectFormSection";

interface RejectRequestFloatingPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  isLoading?: boolean;
  requestTitle?: string;
  reason: string;
  onReasonChange: (v: string) => void;
  error: string;
}

const RejectRequestFloatingPanel: React.FC<RejectRequestFloatingPanelProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  requestTitle,
  reason,
  onReasonChange,
  error,
}) => {
  const handleClose = () => {
    if (isLoading) return;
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
            <h3 className={styles.title}>Rejeitar solicitação</h3>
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
          {requestTitle && (
            <p className={styles.description}>
              Você está rejeitando: <strong>{requestTitle}</strong>
            </p>
          )}

          <RejectFormSection
            reason={reason}
            onReasonChange={onReasonChange}
            onConfirm={onConfirm}
            onCancel={handleClose}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default RejectRequestFloatingPanel;
