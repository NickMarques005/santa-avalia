import React from "react";
import type { XlsxTheme } from "@/shared/lib/export/types";
import styles from "./ExportTablePreview.module.scss";

export type TablePreviewPalette = Pick<XlsxTheme, "headerBg" | "headerText" | "rowAltBg" | "borderColor">;

interface ExportTablePreviewProps {
  columns: string[];
  rows: string[][];
  palette: TablePreviewPalette;
  className?: string;
}

// Mesma cara da planilha exportada (xlsxDriver / renderer de relatórios): cabeçalho na cor do tema, linhas
// alternadas e borda fina. É a única fonte visual das prévias de tabela do app.
const ExportTablePreview: React.FC<ExportTablePreviewProps> = ({ columns, rows, palette, className }) => {
  const template = { gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` };
  const border = `#${palette.borderColor}`;

  return (
    <div className={`${styles.table} ${className ?? ""}`} style={{ borderColor: border }} role="table">
      <div
        className={styles.header}
        style={{ ...template, background: `#${palette.headerBg}`, color: `#${palette.headerText}` }}
        role="row"
      >
        {columns.map((column) => (
          <span key={column} role="columnheader">
            {column}
          </span>
        ))}
      </div>
      {rows.map((row, rowIndex) => (
        <div
          key={row.join("|")}
          className={styles.row}
          style={{
            ...template,
            background: rowIndex % 2 === 1 ? `#${palette.rowAltBg}` : "#FFFFFF",
            borderTopColor: border,
          }}
          role="row"
        >
          {row.map((cell, cellIndex) => (
            <span key={`${rowIndex}-${cellIndex}`} role="cell">
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ExportTablePreview;
