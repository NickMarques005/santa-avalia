import React from "react";
import clsx from "clsx";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import styles from "./ResponseGridCheckboxField.module.scss";
import { ResponseGridCheckboxFieldProps } from "./types";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";

const ResponseGridCheckboxField: React.FC<ResponseGridCheckboxFieldProps> = ({
  questionId,
  config,
  value,
  onChange,
  readOnly = false,
  className,
  themeColor = "blue",
}) => {
  const gridValue = (value as Record<string, string[]>) || {};
  const grid = config.grid || { rows: [], cols: [] };
  const controlColor = getThemeColor(themeColor);

  const handleCellToggle = (rowIndex: number, colId: string) => {
    if (readOnly) return;
    const currentRow = gridValue[rowIndex] || [];
    const newRow = currentRow.includes(colId)
      ? currentRow.filter((id) => id !== colId)
      : [...currentRow, colId];
    const newValue = { ...gridValue, [rowIndex]: newRow };
    onChange?.(newValue);
  };

  return (
    <div className={clsx(styles.fieldWrapper, className)}>
      <div className={styles.gridContainer}>
        <div className={styles.gridTable}>
          <div className={styles.gridRow}>
            <div className={clsx(styles.gridCell, styles.gridHeader)} />
            {grid.cols.map((col, index) => (
              <div
                key={index}
                className={clsx(styles.gridCell, styles.gridHeader)}
              >
                {col}
              </div>
            ))}
          </div>

          {grid.rows.map((row, rowIndex) => (
            <div key={rowIndex} className={styles.gridRow}>
              <div className={clsx(styles.gridCell, styles.gridRowLabel)}>
                {row}
              </div>
              {grid.cols.map((_col, colIndex) => {
                const cellId = `${rowIndex}-${colIndex}`;
                const currentRow = gridValue[rowIndex] || [];
                const isChecked = currentRow.includes(cellId);

                return (
                  <div key={colIndex} className={styles.gridCell}>
                    <DefaultCheckbox
                      id={`${questionId}-${cellId}`}
                      name={`${questionId}-${cellId}`}
                      checked={isChecked}
                      onChange={() => handleCellToggle(rowIndex, cellId)}
                      readOnly={readOnly}
                      size={18}
                      color={controlColor}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResponseGridCheckboxField;
