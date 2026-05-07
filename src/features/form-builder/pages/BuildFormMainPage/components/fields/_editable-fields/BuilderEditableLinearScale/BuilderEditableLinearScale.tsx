import React, { useState } from "react";
import clsx from "clsx";
import styles from "./BuilderEditableLinearScale.module.scss";
import { BuilderEditableLinearScaleProps } from "./types";
import BuilderConfigDropdown from "../BuilderConfigDropdown";
import MiniPreviewContainer from "../MiniPreviewContainer";
import customStyles from "../_editable-field.module.scss";
import { LuArrowUpDown, LuMinus, LuPlus } from "react-icons/lu";

const BuilderEditableLinearScale: React.FC<BuilderEditableLinearScaleProps> = ({
  scale,
  onScaleChange,
  disabled = false,
  className,
  themeColor = "blue",
}) => {
  const [isEditingMinLabel, setIsEditingMinLabel] = useState(false);
  const [isEditingMaxLabel, setIsEditingMaxLabel] = useState(false);
  const [localMinLabel, setLocalMinLabel] = useState(scale.minLabel || "");
  const [localMaxLabel, setLocalMaxLabel] = useState(scale.maxLabel || "");

  // Opções de 0 a 20
  const numberOptions = Array.from({ length: 21 }, (_, i) => ({
    value: String(i),
    label: String(i),
  }));

  // Opções de incremento
  const stepOptions = [
    { value: "0.5", label: "0.5" },
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "5", label: "5" },
  ];

  const handleMinLabelBlur = () => {
    setIsEditingMinLabel(false);
    if (localMinLabel !== scale.minLabel) {
      onScaleChange?.({ ...scale, minLabel: localMinLabel });
    }
  };

  const handleMaxLabelBlur = () => {
    setIsEditingMaxLabel(false);
    if (localMaxLabel !== scale.maxLabel) {
      onScaleChange?.({ ...scale, maxLabel: localMaxLabel });
    }
  };

  // Preview de visualização
  const ScalePreviewContent = () => (
    <div className={styles.scalePreview}>
      <div className={styles.scaleLabels}>
        {scale.minLabel && (
          <span className={styles.minLabel}>{scale.minLabel}</span>
        )}
        <span className={styles.maxLabel}>{scale.maxLabel || "Máximo"}</span>
      </div>
      <div className={styles.scaleTrack}>
        {Array.from(
          {
            length: Math.floor((scale.max - scale.min) / (scale.step || 1)) + 1,
          },
          (_, i) => scale.min + i * (scale.step || 1),
        ).map((value) => (
          <button key={value} className={styles.scaleButton} disabled>
            {value}
          </button>
        ))}
      </div>
    </div>
  );

  if (disabled) {
    return (
      <div className={clsx(styles.scalePreviewWrapper, className)}>
        <ScalePreviewContent />
      </div>
    );
  }

  // Modo Builder
  return (
    <div
      className={clsx(styles.scaleBuilder, `theme-${themeColor}`, className)}
    >
      <div className={styles.configSection}>
        <BuilderConfigDropdown
          label="Mínimo:"
          labelIcon={LuMinus}
          options={numberOptions.filter((opt) => Number(opt.value) < scale.max)}
          value={String(scale.min)}
          onChange={(value) =>
            onScaleChange?.({ ...scale, min: Number(value) })
          }
          themeColor={themeColor}
          dropdownMaxWidth={100}
          toggleMinWidth={100}
        />

        <BuilderConfigDropdown
          label="Máximo:"
          labelIcon={LuPlus}
          options={numberOptions.filter((opt) => Number(opt.value) > scale.min)}
          value={String(scale.max)}
          onChange={(value) =>
            onScaleChange?.({ ...scale, max: Number(value) })
          }
          themeColor={themeColor}
          dropdownMaxWidth={100}
          toggleMinWidth={100}
        />

        <BuilderConfigDropdown
          label="Incremento:"
          labelIcon={LuArrowUpDown}
          options={stepOptions}
          value={String(scale.step || 1)}
          onChange={(value) =>
            onScaleChange?.({ ...scale, step: Number(value) })
          }
          themeColor={themeColor}
          dropdownMaxWidth={100}
          toggleMinWidth={100}
        />
      </div>

      <div className={styles.labelsSection}>
        <div className={styles.labelEdit}>
          <span className={styles.labelTitle}>Label mínimo (opcional):</span>
          {isEditingMinLabel ? (
            <input
              type="text"
              className={clsx(
                customStyles.customNumberConfig,
                customStyles.customConfigEditTextbox,
                "theme-input-focus", // Classe global
                className,
              )}
              value={localMinLabel}
              onChange={(e) => setLocalMinLabel(e.target.value)}
              onBlur={handleMinLabelBlur}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleMinLabelBlur();
                if (e.key === "Escape") {
                  setLocalMinLabel(scale.minLabel || "");
                  setIsEditingMinLabel(false);
                }
              }}
              placeholder="Ex: Discordo totalmente"
              autoFocus
            />
          ) : (
            <div
              className={clsx(
                customStyles.customNumberConfig,
                customStyles.customConfigDisplayTextbox,
                className,
              )}
              onClick={() => setIsEditingMinLabel(true)}
            >
              <span className={customStyles.displayText}>
                {scale.minLabel || "Clique para adicionar"}
              </span>
            </div>
          )}
        </div>

        <div className={styles.labelEdit}>
          <span className={styles.labelTitle}>Label máximo (opcional):</span>
          {isEditingMaxLabel ? (
            <input
              type="text"
              className={clsx(
                customStyles.customNumberConfig,
                customStyles.customConfigEditTextbox,
                "theme-input-focus", // Classe global
                className,
              )}
              value={localMaxLabel}
              onChange={(e) => setLocalMaxLabel(e.target.value)}
              onBlur={handleMaxLabelBlur}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleMaxLabelBlur();
                if (e.key === "Escape") {
                  setLocalMaxLabel(scale.maxLabel || "");
                  setIsEditingMaxLabel(false);
                }
              }}
              placeholder="Ex: Concordo totalmente"
              autoFocus
            />
          ) : (
            <div
              className={clsx(
                customStyles.customNumberConfig,
                customStyles.customConfigDisplayTextbox,
                className,
              )}
              onClick={() => setIsEditingMaxLabel(true)}
            >
              <span className={customStyles.displayText}>
                {scale.maxLabel || "Clique para adicionar"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Preview */}
      <MiniPreviewContainer>
        <ScalePreviewContent />
      </MiniPreviewContainer>
    </div>
  );
};

export default BuilderEditableLinearScale;
