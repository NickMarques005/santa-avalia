import React, { useState } from "react";
import clsx from "clsx";
import { BuilderEditableTextareaProps } from "./types";
import styles from "./BuilderEditableTextArea.module.scss";
import AutoExpandTextarea from "@/shared/components/controls/textarea/AutoExpandTextArea";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import ValidationFeature from "../../_features/ValidationFeature";

const BuilderEditableTextarea: React.FC<BuilderEditableTextareaProps> = ({
  questionId,
  placeholder = "Resposta de texto longo",
  validation,
  onPlaceholderChange,
  onValidationChange,
  disabled = false,
  isSelected = false,
  className,
  themeColor = "blue",
}) => {
  const [isEditingPlaceholder, setIsEditingPlaceholder] = useState(false);
  const [localPlaceholder, setLocalPlaceholder] = useState(placeholder);

  const { hasFeature } = useFormContentFeature();
  const hasValidation = questionId
    ? hasFeature(questionId, "validation")
    : false;

  const handlePlaceholderBlur = () => {
    setIsEditingPlaceholder(false);
    if (localPlaceholder !== placeholder) {
      onPlaceholderChange?.(localPlaceholder);
    }
  };

  if (disabled) {
    return (
      <AutoExpandTextarea
        value=""
        onValueChange={() => {}}
        className={clsx(styles.previewTextarea, className)}
        placeholder={placeholder}
        disabled
        minRows={3}
        maxRows={10}
      />
    );
  }

  return (
    <div className={clsx(styles.editableFieldWrapper, `theme-${themeColor}`)}>
      {isEditingPlaceholder ? (
        <AutoExpandTextarea
          value={localPlaceholder}
          onValueChange={setLocalPlaceholder}
          onBlur={handlePlaceholderBlur}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handlePlaceholderBlur();
            }
            if (e.key === "Escape") {
              setLocalPlaceholder(placeholder);
              setIsEditingPlaceholder(false);
            }
          }}
          className={clsx(
            styles.editableTextarea,
            styles.editing,
            "theme-input-focus", // Classe global
            className,
          )}
          placeholder="Digite o placeholder"
          autoFocus
          minRows={2}
          maxRows={8}
          fontSize={14}
        />
      ) : (
        <div
          className={clsx(styles.placeholderDisplay, className)}
          onClick={() => setIsEditingPlaceholder(true)}
        >
          <span className={styles.placeholderText}>{placeholder}</span>
          <span className={styles.editHint}>Clique para editar</span>
        </div>
      )}

      {isSelected && hasValidation && onValidationChange && (
        <ValidationFeature
          validation={validation}
          onValidationChange={onValidationChange}
          themeColor={themeColor}
        />
      )}
    </div>
  );
};

export default BuilderEditableTextarea;
