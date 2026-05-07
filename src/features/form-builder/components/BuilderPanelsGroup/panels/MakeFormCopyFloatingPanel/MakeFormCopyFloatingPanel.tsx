import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useState, useEffect } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import styles from "./MakeFormCopyFloatingPanel.module.scss";
import { MakeFormCopyFloatingPanelProps } from "./types";
import FormInputField from "@/shared/components/controls/input/FormInputField";

const MakeFormCopyFloatingPanel: React.FC<MakeFormCopyFloatingPanelProps> = ({
  isOpen,
  onClose,
  originalFormTitle = "Formulário sem título",
  onConfirmCopy,
  isLoading = false,
  formId,
}) => {
  const [copyTitle, setCopyTitle] = useState("");

  // Atualiza o título quando o painel abre ou quando o título original muda
  useEffect(() => {
    if (isOpen) {
      setCopyTitle(`Cópia de ${originalFormTitle}`);
    }
  }, [isOpen, originalFormTitle]);

  const handleConfirm = async () => {
    if (!copyTitle.trim()) {
      return;
    }

    if (!formId) {
      return;
    }

    try {
      await onConfirmCopy(formId, copyTitle.trim());
      onClose();
    } catch (error) {
      console.error("Erro ao criar cópia:", error);
    }
  };

  const handleCancel = () => {
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isLoading) {
      e.preventDefault();
      handleConfirm();
    } else if (e.key === "Escape") {
      e.preventDefault();
      handleCancel();
    }
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="xs"
      maxHeight="auto"
      className={styles.customPanel}
      contentClassName={styles.customPanelContent}
      overlayDismissible={!isLoading}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.title}>Copiar Formulário</h2>
        </header>

        <div className={styles.formContent}>
          <div className={styles.inputGroup}>
            <label htmlFor="copy-form-title" className={styles.label}>
              Nome do formulário
            </label>
            <FormInputField
              id="copy-form-title"
              type="text"
              value={copyTitle}
              theme={"light"}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setCopyTitle(e.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder="Digite o nome da cópia"
              disabled={isLoading}
              fontSize="md"
              autoFocus
            />
          </div>
        </div>

        <div className={styles.actionsRow}>
          <div className={styles.actionsContainer}>
            <Button
              onClick={handleCancel}
              disabled={isLoading}
              size="md"
              radius="pill"
              variant={"outline"}
              scheme={"neutral"}
            >
              Cancelar
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={isLoading || !copyTitle.trim()}
              loading={isLoading}
              size="md"
              radius="pill"
            >
              Fazer uma cópia
            </Button>
          </div>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default MakeFormCopyFloatingPanel;
