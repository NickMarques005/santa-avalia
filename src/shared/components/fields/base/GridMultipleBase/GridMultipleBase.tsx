import React from "react";
import clsx from "clsx";
import styles from "./GridMultipleBase.module.scss";
import { GridFieldProps } from "@/shared/types/components/base-fields.types";

const GridMultipleBase: React.FC<GridFieldProps> = ({
  id,
  question,
  isRequired = false,
  disabled = false,
  value = {},
  onChange,
  error,
  grid,
}) => {
  const rows = grid?.rows ?? [];
  const cols = grid?.cols ?? [];
  const selections = (value as Record<string, string>) || {};

  const handleChange = (rowIndex: number, colValue: string) => {
    const key = String(rowIndex);
    const newSelections = { ...selections, [key]: colValue };
    onChange?.(newSelections);
  };

  return (
    <div className={clsx(styles.fieldWrapper, disabled && styles.disabled)}>
      {question && (
        <label className={styles.label}>
          <span className={styles.questionText}>{question}</span>
          {isRequired && <span className={styles.required} aria-hidden>*</span>}
        </label>
      )}

      <div className={styles.gridContainer}>
        <div className={styles.gridTable}>
          <div className={styles.gridRow}>
            <div className={clsx(styles.gridCell, styles.gridHeader)}></div>
            {cols.map((col, index) => (
              <div key={index} className={clsx(styles.gridCell, styles.gridHeader)}>
                {col}
              </div>
            ))}
          </div>

          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className={styles.gridRow}>
              <div className={clsx(styles.gridCell, styles.gridRowLabel)}>{row}</div>
              {cols.map((col, colIndex) => (
                <div key={colIndex} className={styles.gridCell}>
                  <input
                    type="radio"
                    id={`${id}-${rowIndex}-${colIndex}`}
                    name={`${id}-row-${rowIndex}`}
                    value={col}
                    checked={selections[String(rowIndex)] === col}
                    onChange={() => handleChange(rowIndex, col)}
                    disabled={disabled}
                    className={styles.radio}
                    aria-label={`${row} — ${col}`}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {error ? <div className={styles.feedback}>{error}</div> : null}
    </div>
  );
};

export default GridMultipleBase;
