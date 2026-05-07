import React from "react";
import clsx from "clsx";
import styles from "./GridCheckboxBase.module.scss";
import { GridFieldProps } from "@/shared/types/components/base-fields.types";

const GridCheckboxBase: React.FC<GridFieldProps> = ({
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
  const selections = (value as Record<string, string[]>) || {};

  const handleChange = (rowIndex: number, colValue: string, checked: boolean) => {
    const key = String(rowIndex);
    const currentRow = selections[key] || [];
    const newRow = checked ? [...currentRow, colValue] : currentRow.filter((v) => v !== colValue);
    const newSelections = { ...selections, [key]: newRow };
    onChange?.(newSelections);
  };

  const isChecked = (rowIndex: number, colValue: string) => {
    const key = String(rowIndex);
    const currentRow = selections[key] || [];
    return currentRow.includes(colValue);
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
                    type="checkbox"
                    id={`${id}-${rowIndex}-${colIndex}`}
                    value={col}
                    checked={isChecked(rowIndex, col)}
                    onChange={(e) => handleChange(rowIndex, col, e.target.checked)}
                    disabled={disabled}
                    className={styles.checkbox}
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

export default GridCheckboxBase;
