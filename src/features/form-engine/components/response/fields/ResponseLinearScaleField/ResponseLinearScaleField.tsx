import React from "react";
import clsx from "clsx";
import styles from "./ResponseLinearScaleField.module.scss";
import { ResponseLinearScaleFieldProps } from "./types";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";

const ResponseLinearScaleField: React.FC<ResponseLinearScaleFieldProps> = ({
  questionId,
  config,
  value,
  onChange,
  readOnly = false,
  showValidation = false,
  validationError,
  className,
  themeColor = "blue",
}) => {
  const selectedValue = value as number | undefined;
  const scale = config.scale || { min: 1, max: 5, step: 1 };
  const themeColorHex = getThemeColor(themeColor);

  // Gera array de valores baseado em min, max, step
  const scaleValues = Array.from(
    { length: Math.floor((scale.max - scale.min) / (scale.step || 1)) + 1 },
    (_, i) => scale.min + i * (scale.step || 1),
  );

  const handleValueClick = (scaleValue: number) => {
    if (readOnly) return;
    // Clicar de novo no valor marcado desfaz a resposta.
    onChange?.(scaleValue === selectedValue ? undefined : scaleValue);
  };

  return (
    <div
      className={clsx(styles.fieldWrapper, className)}
      style={{ "--theme-color": themeColorHex } as React.CSSProperties}
    >
      {/* Labels (opcional) */}
      {(scale.minLabel || scale.maxLabel) && (
        <div className={styles.scaleLabels}>
          {scale.minLabel && (
            <span className={styles.minLabel}>{scale.minLabel}</span>
          )}
          <span className={styles.maxLabel}>
            {scale.maxLabel || `Máximo (${scale.max})`}
          </span>
        </div>
      )}

      {/* Escala */}
      <div className={styles.scaleTrack}>
        {scaleValues.map((scaleValue) => {
          const isSelected = selectedValue === scaleValue;

          return (
            <button
              key={scaleValue}
              type="button"
              onClick={() => handleValueClick(scaleValue)}
              disabled={readOnly}
              className={clsx(
                styles.scaleButton,
                isSelected && styles.selected,
                readOnly && styles.readOnly,
              )}
              aria-label={`Escala ${scaleValue}`}
              aria-pressed={isSelected}
            >
              {scaleValue}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ResponseLinearScaleField;
