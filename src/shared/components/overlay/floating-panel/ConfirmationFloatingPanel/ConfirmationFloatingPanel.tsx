import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useEffect, useState } from "react";
import { LuX } from "react-icons/lu";
import { FiAlertCircle } from "react-icons/fi";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import styles from "./ConfirmationFloatingPanel.module.scss";
import { ConfirmationFloatingPanelProps } from "./types";
import ConfirmationValidationInput from "./ConfirmationValidationInput";

const ConfirmationFloatingPanel: React.FC<ConfirmationFloatingPanelProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  title = "Confirmação",
  description = "Tem certeza que deseja continuar?",
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  scheme = "primary",
  danger = true,
  loadingText,
  showLoadingText = false,
  icon: Icon = FiAlertCircle,
  iconSize = 36,
  visual,
  className,
  requireValidation = false,
  validationValue = "",
  validationInputTitle,
  validationInputPlaceholder,
  validationErrorMessage,
}) => {
  const [validationInput, setValidationInput] = useState("");

  // Zera o campo sempre que o painel fecha/reabre — o mesmo componente é
  // reaproveitado por várias ações (excluir, arquivar, etc) via useConfirmAction.
  useEffect(() => {
    if (!isOpen) {
      setValidationInput("");
    }
  }, [isOpen]);

  const isValidationSatisfied =
    !requireValidation || validationInput.trim() === validationValue.trim();
  // Não fecha aqui: `onConfirm` só resolve a promise de confirmação (ver
  // useConfirmAction) — a ação em si roda por fora, no caller. Fechar aqui
  // forçaria o painel a sumir antes da ação terminar, mesmo com
  // keepOpenWhileRunning. Quem controla o fechamento é o "isOpen" (via
  // confirmationProps), não uma chamada local a onClose().
  const handleConfirm = async () => {
    if (isLoading || !isValidationSatisfied) return;
    try {
      await onConfirm();
    } catch (error) {
      console.error("[ConfirmationFloatingPanel] Erro ao confirmar:", error);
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
          {visual ? (
            <div className={styles.visualWrap}>{visual}</div>
          ) : (
            Icon && (
              <div className={`${styles.iconWrapper} ${danger ? styles.customDanger : ""}`}>
                <Icon size={iconSize} />
              </div>
            )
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

          {requireValidation && (
            <ConfirmationValidationInput
              value={validationInput}
              onChange={setValidationInput}
              expectedValue={validationValue}
              title={validationInputTitle}
              placeholder={validationInputPlaceholder}
              errorMessage={validationErrorMessage}
              disabled={isLoading}
            />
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
              disabled={isLoading || !isValidationSatisfied}
              loading={isLoading}
              loadingText={loadingText ?? "Aguarde..."}
              showLoadingText={showLoadingText}
              size="md"
              radius="pill"
              scheme={danger ? "danger" : scheme}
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