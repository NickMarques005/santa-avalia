import React, { useState } from "react";
import clsx from "clsx";
import styles from "./BuilderEditableNumber.module.scss";
import { BuilderEditableNumberProps } from "./types";
import BuilderConfigDropdown from "../BuilderConfigDropdown";
import MiniPreviewContainer from "../MiniPreviewContainer";
import customStyles from "../_editable-field.module.scss";
import { LuArrowUpDown } from "react-icons/lu";

const BuilderEditableNumber: React.FC<BuilderEditableNumberProps> = ({
  placeholder = "Digite um número",
  min,
  max,
  step = 1,
  onPlaceholderChange,
  onMinChange,
  onMaxChange,
  onStepChange,
  disabled = false,
  className,
  themeColor = "blue",
}) => {
  const [isEditingPlaceholder, setIsEditingPlaceholder] = useState(false);
  const [localPlaceholder, setLocalPlaceholder] = useState(placeholder);

  const stepOptions = [
    { value: "0.5", label: "0.5" },
    { value: "1", label: "1" },
    { value: "5", label: "5" },
    { value: "10", label: "10" },
    { value: "100", label: "100" },
  ];

  const handlePlaceholderBlur = () => {
    setIsEditingPlaceholder(false);
    if (localPlaceholder !== placeholder) {
      onPlaceholderChange?.(localPlaceholder);
    }
  };

  // Preview de visualização
  const NumberPreviewContent = () => (
    <input
      type="number"
      className={clsx(
        customStyles.customNumberConfig,
        customStyles.customConfigEditTextbox,
        customStyles.previewInputConfig,
      )}
      placeholder={placeholder}
      min={min}
      max={max}
      step={step}
      disabled
    />
  );

  if (disabled) {
    return (
      <div className={clsx(styles.numberPreviewWrapper, className)}>
        <NumberPreviewContent />
      </div>
    );
  }

  // Modo Builder
  return (
    <div
      className={clsx(styles.numberBuilder, `theme-${themeColor}`, className)}
    >
      {/* Placeholder Section */}
      <div className={styles.placeholderSection}>
        <span className={styles.sectionLabel}>Placeholder:</span>
        {isEditingPlaceholder ? (
          <input
            type="text"
            className={clsx(
              customStyles.customNumberConfig,
              customStyles.customConfigEditTextbox,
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
            className={clsx(
              customStyles.customNumberConfig,
              customStyles.customConfigDisplayTextbox,
              className,
            )}
            onClick={() => setIsEditingPlaceholder(true)}
          >
            <span className={customStyles.displayText}>{placeholder}</span>
          </div>
        )}
      </div>

      <div className={styles.configSection}>
        <div className={styles.configRow}>
          <label className={styles.configLabel}>Valor mínimo (opcional):</label>
          <input
            type="number"
            className={clsx(
              customStyles.customNumberConfig,
              customStyles.customConfigEditTextbox,
              "theme-input-focus", // Classe global
            )}
            value={min ?? ""}
            onChange={(e) =>
              onMinChange?.(e.target.value ? Number(e.target.value) : undefined)
            }
            placeholder="Sem mínimo"
          />
        </div>

        <div className={styles.configRow}>
          <label className={styles.configLabel}>Valor máximo (opcional):</label>
          <input
            type="number"
            className={clsx(
              customStyles.customNumberConfig,
              customStyles.customConfigEditTextbox,
              "theme-input-focus", // Classe global
            )}
            value={max ?? ""}
            onChange={(e) =>
              onMaxChange?.(e.target.value ? Number(e.target.value) : undefined)
            }
            placeholder="Sem máximo"
          />
        </div>

        <BuilderConfigDropdown
          label="Incremento:"
          labelIcon={LuArrowUpDown}
          options={stepOptions}
          value={String(step)}
          onChange={(value) => onStepChange?.(Number(value))}
          themeColor={themeColor}
          dropdownMaxWidth={100}
          toggleMinWidth={100}
        />
      </div>

      <MiniPreviewContainer>
        <NumberPreviewContent />
      </MiniPreviewContainer>
    </div>
  );
};

export default BuilderEditableNumber;
