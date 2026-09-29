import React, { useEffect, useState } from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import CustomTextAreaField from "@/shared/components/controls/textarea/CustomTextAreaField";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import styles from "./EditFormBasicInfoFloatingPanel.module.scss";
import { EditFormBasicInfoFloatingPanelProps } from "./types";

// Edita o título/descrição PRINCIPAIS do formulário (`Form.title`/
// `Form.description`) — distintos do `FormHeader` (título/descrição
// exibidos no topo do conteúdo do form), que já tem edição própria via
// os cards do header.
const EditFormBasicInfoFloatingPanel: React.FC<EditFormBasicInfoFloatingPanelProps> = ({
  isOpen,
  onClose,
}) => {
  const currentTitle = useFormBuilderStore((s) => s.formData?.title ?? "");
  const currentDescription = useFormBuilderStore(
    (s) => s.formData?.description ?? ""
  );
  const updateTitle = useFormBuilderStore((s) => s.updateTitle);
  const updateDescription = useFormBuilderStore((s) => s.updateDescription);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (isOpen) {
      setTitle(currentTitle);
      setDescription(currentDescription);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleConfirm = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    if (trimmedTitle !== currentTitle) {
      updateTitle(trimmedTitle);
    }
    if (description !== currentDescription) {
      updateDescription(description);
    }
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      maxHeight="auto"
      className={styles.customPanel}
      contentClassName={styles.customPanelContent}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.title}>Editar informações do formulário</h2>
        </header>

        <div className={styles.formContent}>
          <div className={styles.inputGroup}>
            <label htmlFor="edit-form-title" className={styles.label}>
              Título
            </label>
            <FormInputField
              id="edit-form-title"
              type="text"
              value={title}
              theme={"light"}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setTitle(e.target.value)
              }
              placeholder="Digite o título do formulário"
              fontSize="md"
              autoFocus
            />
          </div>

          <div className={styles.inputGroup}>
            <CustomTextAreaField
              id="edit-form-description"
              label="Descrição"
              value={description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setDescription(e.target.value)
              }
              placeholder="Digite a descrição do formulário"
              rows={4}
              resizable={false}
            />
          </div>
        </div>

        <div className={styles.actionsRow}>
          <div className={styles.actionsContainer}>
            <Button
              onClick={handleCancel}
              size="md"
              radius="pill"
              variant={"outline"}
              scheme={"neutral"}
            >
              Cancelar
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={!title.trim()}
              size="md"
              radius="pill"
            >
              Salvar
            </Button>
          </div>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default EditFormBasicInfoFloatingPanel;
