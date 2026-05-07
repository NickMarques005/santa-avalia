import React, { useState } from "react";
import clsx from "clsx";
import { BuilderEditableEmailProps } from "./types";
import customStyles from "../_editable-field.module.scss";

const BuilderEditableEmail: React.FC<BuilderEditableEmailProps> = ({
  placeholder = "email@exemplo.com",
  onPlaceholderChange,
  disabled = false,
  className,
}) => {
  const [isEditingPlaceholder, setIsEditingPlaceholder] = useState(false);
  const [localPlaceholder, setLocalPlaceholder] = useState(placeholder);

  const handlePlaceholderBlur = () => {
    setIsEditingPlaceholder(false);
    if (localPlaceholder !== placeholder) {
      onPlaceholderChange?.(localPlaceholder);
    }
  };

  if (disabled) {
    // Modo de resposta (preview)
    return (
      <input
        type="email"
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

  // Modo builder
  if (isEditingPlaceholder) {
    return (
      <input
        type="text"
        className={clsx(
          customStyles.customTextConfig,
          customStyles.customConfigEditTextbox,
          "theme-input-focus",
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
    );
  }

  return (
    <div
      className={clsx(
        customStyles.customTextConfig,
        customStyles.customConfigDisplayTextbox,
        className,
      )}
      onClick={() => setIsEditingPlaceholder(true)}
    >
      <span className={customStyles.displayText}>{placeholder}</span>
    </div>
  );
};

export default BuilderEditableEmail;
