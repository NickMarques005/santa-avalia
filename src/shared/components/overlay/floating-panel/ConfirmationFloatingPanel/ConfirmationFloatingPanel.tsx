// ConfirmationFloatingPanel.tsx
import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import { LuX } from "react-icons/lu";
import { FiAlertCircle } from "react-icons/fi";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import styles from "./ConfirmationFloatingPanel.module.scss";
import { ConfirmationFloatingPanelProps } from "./types";

const ConfirmationFloatingPanel: React.FC<ConfirmationFloatingPanelProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  title = "Confirmação",
  description = "Tem certeza que deseja continuar?",
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  danger = true,
  icon: Icon = FiAlertCircle,
  iconSize = 36,
  className,
}) => {
  const handleConfirm = async () => {
    if (isLoading) return;
    try {
      await onConfirm();
    } catch (error) {
      console.error("[ConfirmationFloatingPanel] Erro ao confirmar:", error);
    } finally {
      onClose();
    }
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={isLoading ? undefined : onClose}
      size="xs"
      hasOverlay
      overlayDismissible={!isLoading}
      className={`${styles.panel} ${className ?? ""}`}
    >
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <button
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Fechar"
            disabled={isLoading}
          >
            <LuX size={20} />
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {Icon && (
            <div className={`${styles.iconWrapper} ${danger ? styles.customDanger : ""}`}>
              <Icon size={iconSize} />
            </div>
          )}

          {/*
           * description é ReactNode — pode ser string, fragment com <strong>,
           * ícones inline, ou qualquer JSX. O <p> envolve apenas quando é
           * string simples para manter o estilo de texto centralizado.
           * Para JSX complexo, o caller controla o markup completamente.
           */}
          {typeof description === "string" ? (
            <p className={styles.message}>{description}</p>
          ) : (
            <div className={styles.message}>{description}</div>
          )}

          <div className={styles.actions}>
            <Button
              onClick={onClose}
              disabled={isLoading}
              size="md"
              radius="pill"
              scheme="neutral"
              variant="outline"
            >
              {cancelText}
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={isLoading}
              loading={isLoading}
              loadingText="Aguarde..."
              size="md"
              radius="pill"
              scheme={danger ? "danger" : "primary"}
              variant={danger ? "outline" : "filled"}
            >
              {confirmText}
            </Button>
          </div>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default ConfirmationFloatingPanel;