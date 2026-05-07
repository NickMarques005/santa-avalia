import React, { useState } from "react";
import clsx from "clsx";
import { BuilderEditableInputProps } from "./types";
import styles from "./BuilderEditableInput.module.scss";
import customStyles from "../_editable-field.module.scss";
import { useFormContentFeature } from "@/features/form-builder/contexts/FormContentFeatureContext";
import ValidationFeature from "../../_features/ValidationFeature";

const BuilderEditableInput: React.FC<BuilderEditableInputProps> = ({
  questionId,
  placeholder = "Resposta de texto curto",
  validation,
  onPlaceholderChange,
  onValidationChange,
  disabled = false,
  isSelected = false,
  className,
  theme = "blue",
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
      <input
        type="text"
        className={clsx(
          customStyles.customTextConfig,
          customStyles.customConfigEditTextbox,
          customStyles.previewInputConfig,
          className,
        )}
        placeholder={placeholder}
        disabled
      />
    );
  }

  return (
    <div className={clsx(styles.editableFieldWrapper, `theme-${theme}`)}>
      {isEditingPlaceholder ? (
        <input
          type="text"
          className={clsx(
            styles.editableInput,
            styles.editing,
            "theme-input-focus", // Classe global
            className,
          )}
          value={localPlaceholder}
          onChange={(e) => setLocalPlaceholder(e.target.value)}
          onBlur={handlePlaceholderBlur}
          onKeyDown={(e) => {
            if (e.key === "Enter") handlePlaceholderBlur();
            if (e.key === "Escape") {
              setLocalPlaceholder(placeholder);
              setIsEditingPlaceholder(false);
            }
          }}
          placeholder="Digite o placeholder"
          autoFocus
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
          themeColor={theme}
        />
      )}
    </div>
  );
};

export default BuilderEditableInput;
