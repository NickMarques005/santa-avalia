import React from "react";
import clsx from "clsx";
import DefaultRadioButton from "@/shared/components/controls/input/DefaultRadioButton";
import styles from "./ResponseGridMultipleField.module.scss";
import { ResponseGridMultipleFieldProps } from "./types";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";

const ResponseGridMultipleField: React.FC<ResponseGridMultipleFieldProps> = ({
  questionId,
  config,
  value,
  onChange,
  readOnly = false,
  className,
  themeColor = "blue",
}) => {
  const gridValue = (value as Record<string, string>) || {};
  const grid = config.grid || { rows: [], cols: [] };
  const controlColor = getThemeColor(themeColor);

  const handleCellChange = (rowIndex: number, colId: string) => {
    if (readOnly) return;
    const newValue = { ...gridValue, [rowIndex]: colId };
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
              {grid.cols.map((col, colIndex) => {
                const cellId = `${rowIndex}-${colIndex}`;
                const isChecked = gridValue[rowIndex] === cellId;

                return (
                  <div key={colIndex} className={styles.gridCell}>
                    <DefaultRadioButton
                      id={`${questionId}-${cellId}`}
                      name={`${questionId}-row-${rowIndex}`}
                      checked={isChecked}
                      onChange={() => handleCellChange(rowIndex, cellId)}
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

export default ResponseGridMultipleField;
