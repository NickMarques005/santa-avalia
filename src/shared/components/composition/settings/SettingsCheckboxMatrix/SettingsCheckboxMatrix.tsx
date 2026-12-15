import React from "react";
import clsx from "clsx";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import SkeletonBox from "@/shared/components/feedback/skeleton/box/SkeletonBox";
import type { SettingsCheckboxMatrixProps } from "./types";
import styles from "./SettingsCheckboxMatrix.module.scss";

// Lista de opções de configuração: uma linha por item (título + descrição) e um checkbox por coluna,
// separadas por divisores. Com uma coluna vira uma lista simples de liga/desliga.
const SettingsCheckboxMatrix = <C extends string>({
  columns,
  rows,
  showHeader = columns.length > 1,
  ariaLabel,
  loading,
  className,
}: SettingsCheckboxMatrixProps<C>) => (
  <div
    className={clsx(styles.matrix, columns.length > 1 && styles.multi, className)}
    style={{ "--matrix-columns": columns.length } as React.CSSProperties}
  >
    {showHeader && (
      <div className={styles.header} aria-hidden>
        <span />
        {columns.map((column) => (
          <span key={column.key} className={styles.columnLabel}>
            {column.label}
          </span>
        ))}
      </div>
    )}

    {rows.map((row) => (
      <div key={row.key} className={clsx(styles.row, row.control !== undefined && styles.controlRow)}>
        <div className={styles.info}>
          <h4 className={styles.title}>{row.title}</h4>
          {row.description && <p className={styles.description}>{row.description}</p>}
        </div>

        {row.control !== undefined
          ? row.control
          : columns.map((column) => {
              const cell = row.cells?.[column.key];
              const label = [ariaLabel, typeof row.title === "string" ? row.title : row.key, columns.length > 1 && column.label]
                .filter(Boolean)
                .join(" — ");
              return (
                <div key={column.key} className={styles.cell} data-label={column.label}>
                  {loading ? (
                    <SkeletonBox width={24} height={24} radius={6} />
                  ) : cell ? (
                    <DefaultCheckbox
                      checked={cell.checked}
                      onChange={cell.onChange}
                      disabled={cell.disabled}
                      color="#000"
                      size={24}
                      ariaLabel={label}
                    />
                  ) : (
                    <span className={styles.unavailable}>—</span>
                  )}
                </div>
              );
            })}
      </div>
    ))}
  </div>
);

export default SettingsCheckboxMatrix;
