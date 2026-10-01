import React from "react";
import type { IconType } from "react-icons";
import { LuX } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import FormTextAreaField from "@/shared/components/controls/textarea/FormTextAreaField";
import { LIFECYCLE_REASON_MAX_LENGTH } from "@/features/events/constants/liveLifecycle.constants";
import styles from "./LiveLifecycleActionPanel.module.scss";

interface LiveLifecycleActionPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  isLoading?: boolean;
  title: string;
  icon: IconType;
  // Ação destrutiva (cancelar): ícone e botão de confirmar em vermelho.
  danger?: boolean;
  confirmText: string;
  loadingText: string;
  confirmDisabled?: boolean;
  reason: string;
  onReasonChange: (value: string) => void;
  reasonLabel: string;
  reasonPlaceholder: string;
  reasonError?: string;
  // Texto/conteúdo acima dos campos (impacto da ação).
  description?: React.ReactNode;
  // Campos extras entre a descrição e o motivo (ex.: seletor do novo término).
  children?: React.ReactNode;
}

// Painel das ações do ciclo de vida do live que exigem MOTIVO (estender prazo, cancelar): os dois ficam no
// histórico e no aviso aos participantes, então o backend pede de 3 a 500 caracteres.
const LiveLifecycleActionPanel: React.FC<LiveLifecycleActionPanelProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  title,
  icon: Icon,
  danger = false,
  confirmText,
  loadingText,
  confirmDisabled = false,
  reason,
  onReasonChange,
  reasonLabel,
  reasonPlaceholder,
  reasonError,
  description,
  children,
}) => {
  const handleClose = () => {
    if (isLoading) return;
    onClose();
  };

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={handleClose} size="sm" hasOverlay overlayDismissible={!isLoading}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={danger ? `${styles.iconWrapper} ${styles.iconDanger}` : styles.iconWrapper}>
              <Icon size={18} />
            </span>
            <h3 className={styles.title}>{title}</h3>
          </div>
          <button onClick={handleClose} className={styles.closeButton} aria-label="Fechar" disabled={isLoading}>
            <LuX size={20} />
          </button>
        </div>

        <div className={styles.content}>
          {description && <div className={styles.description}>{description}</div>}
          {children}

          <FormTextAreaField
            id="lifecycleReason"
            label={reasonLabel}
            showTitle
            placeholder={reasonPlaceholder}
            value={reason}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onReasonChange(e.target.value)}
            rows={4}
            maxLength={LIFECYCLE_REASON_MAX_LENGTH}
            errorMessage={reasonError}
            theme="admin"
          />

          <div className={styles.actions}>
            <Button scheme="neutral" variant="outline" size="md" radius="pill" onClick={handleClose} disabled={isLoading}>
              Cancelar
            </Button>
            <Button
              scheme={danger ? "danger" : "primary"}
              variant="filled"
              size="md"
              radius="pill"
              onClick={onConfirm}
              disabled={isLoading || confirmDisabled}
              loading={isLoading}
              loadingText={loadingText}
            >
              {confirmText}
            </Button>
          </div>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default LiveLifecycleActionPanel;
