import React, { useState } from "react";
import clsx from "clsx";
import ExportTablePreview from "@/features/export/components/ExportTablePreview";
import { resolveTablePalette } from "@/features/export/helpers/resolveTablePalette";
import type { XlsxThemeId } from "@/shared/lib/export/types";
import {
  PREVIEW_SHEET_SUMMARY,
  PREVIEW_SHEET_TABLE_COLUMNS,
  PREVIEW_SHEET_TABLE_ROWS,
} from "../../constants/reportPreview.constants";
import styles from "./ReportTablePreview.module.scss";

interface ReportTablePreviewProps {
  format: "xlsx" | "csv";
  originName: string;
  reportLabel: string;
  primaryColor: string;
  tableTheme?: XlsxThemeId;
  // Rótulos das peças marcadas — viram as abas (XLSX) ou as seções (CSV), como no arquivo real.
  sectionLabels: string[];
}

const SUMMARY_TITLE = "Resumo";
const COLUMN_LETTERS = ["A", "B", "C", "D"];

// XLSX: abas por seção, tabela com o tema escolhido (mesma aparência da exportação de listas).
const XlsxPreview: React.FC<Omit<ReportTablePreviewProps, "format">> = ({
  originName,
  reportLabel,
  primaryColor,
  tableTheme,
  sectionLabels,
}) => {
  const tabs = [SUMMARY_TITLE, ...sectionLabels];
  const [active, setActive] = useState(0);
  const current = Math.min(active, tabs.length - 1);
  const palette = resolveTablePalette(tableTheme, primaryColor);
  const isSummary = current === 0;

  return (
    <div className={styles.sheet}>
      <div className={styles.sheetBody}>
        <h4 className={styles.sheetTitle} style={{ color: `#${palette.headerBg}` }}>
          {tabs[current]}
        </h4>
        <p className={styles.sheetMeta}>
          {originName} · {reportLabel}
        </p>
        {isSummary ? (
          <ExportTablePreview columns={["Campo", "Valor"]} rows={PREVIEW_SHEET_SUMMARY} palette={palette} />
        ) : (
          <ExportTablePreview columns={PREVIEW_SHEET_TABLE_COLUMNS} rows={PREVIEW_SHEET_TABLE_ROWS} palette={palette} />
        )}
      </div>
      <div className={styles.tabs} role="tablist" aria-label="Abas da planilha">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={index === current}
            className={clsx(styles.tab, index === current && styles.tabActive)}
            onClick={() => setActive(index)}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

// CSV: o que o Excel mostra ao abrir — grade simples, uma seção embaixo da outra, sem cor nem logo.
const CsvPreview: React.FC<Omit<ReportTablePreviewProps, "format">> = ({ originName, reportLabel, sectionLabels }) => {
  const sections = sectionLabels.length > 0 ? sectionLabels : [];
  const rows: string[][] = [
    [`Relatório de ${reportLabel} — ${originName}`],
    [`${originName} · Gerado em 15/10/2026 12:30`],
    [],
    [SUMMARY_TITLE.toUpperCase()],
    ["Campo", "Valor"],
    ...PREVIEW_SHEET_SUMMARY,
    ...sections.slice(0, 1).flatMap((label) => [[], [label.toUpperCase()], PREVIEW_SHEET_TABLE_COLUMNS, ...PREVIEW_SHEET_TABLE_ROWS]),
  ];

  return (
    <div className={styles.grid} role="table" aria-label="Prévia do CSV">
      <div className={clsx(styles.gridRow, styles.gridHead)} role="row">
        <span className={styles.rowNumber} />
        {COLUMN_LETTERS.map((letter) => (
          <span key={letter} role="columnheader">
            {letter}
          </span>
        ))}
      </div>
      {rows.map((row, index) => (
        <div key={index} className={styles.gridRow} role="row">
          <span className={styles.rowNumber}>{index + 1}</span>
          {COLUMN_LETTERS.map((letter, cellIndex) => (
            <span key={letter} role="cell" className={clsx(row.length === 1 && cellIndex === 0 && styles.spill)}>
              {row[cellIndex] ?? ""}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
};

const ReportTablePreview: React.FC<ReportTablePreviewProps> = ({ format, ...rest }) => (
  <div className={styles.wrapper}>
    {format === "xlsx" ? <XlsxPreview {...rest} /> : <CsvPreview {...rest} />}
    <p className={styles.note}>
      {format === "xlsx"
        ? "Uma aba por seção, com números de verdade para filtrar e somar."
        : "CSV é uma tabela simples: sem cor nem logo, separada por ponto e vírgula (abre direto no Excel)."}
    </p>
  </div>
);

export default ReportTablePreview;
