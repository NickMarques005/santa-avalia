/**
 * pdfDriver.ts
 *
 * Driver de exportação para PDF usando jsPDF + jspdf-autotable.
 * Adequado para: listas de usuários, projetos, respostas brutas.
 *
 * Para relatórios com layout rico (logo, identidade visual, seções),
 * use o pdfReportDriver (implementado com @react-pdf/renderer).
 */

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { PdfTableExportPayload, ExportSheet, Cell } from "../types";
import { isStyledCell } from "../types";

// Paleta interna

const COLORS = {
  headerBg: [79, 70, 229] as [number, number, number],   // indigo-600
  headerText: [255, 255, 255] as [number, number, number],
  rowAlt: [248, 250, 252] as [number, number, number],   // slate-50
  rowNormal: [255, 255, 255] as [number, number, number],
  border: [226, 232, 240] as [number, number, number],   // slate-200
  titleText: [15, 23, 42] as [number, number, number],   // slate-900
  subtitleText: [100, 116, 139] as [number, number, number], // slate-500
  metaText: [148, 163, 184] as [number, number, number], // slate-400
};

// Helpers

const getCellValue = (cell: Cell): string => {
  if (cell === undefined || cell === null) return "—";
  if (isStyledCell(cell)) {
    const v = cell.value;
    if (v === undefined || v === null) return "—";
    if (v instanceof Date) return v.toLocaleDateString("pt-BR");
    return String(v);
  }
  if (cell instanceof Date) return cell.toLocaleDateString("pt-BR");
  return String(cell);
};

const drawSheetTable = (
  doc: jsPDF,
  sheet: ExportSheet,
  startY: number,
  isFirst: boolean,
): void => {
  // Título da aba (exceto na primeira que já tem título do documento)
  if (!isFirst) {
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.titleText);
    doc.setFont("helvetica", "bold");
    doc.text(sheet.name, 14, startY);
    startY += 6;
  }

  const headers = sheet.columns.map((col) => col.label);
  const rows = sheet.rows.map((row) =>
    sheet.columns.map((col) => getCellValue(row[col.key])),
  );

  autoTable(doc, {
    startY,
    head: [headers],
    body: rows,
    theme: "grid",
    styles: {
      font: "helvetica",
      fontSize: 8.5,
      cellPadding: { top: 4, right: 6, bottom: 4, left: 6 },
      valign: "middle",
      overflow: "linebreak",
      lineColor: COLORS.border,
      lineWidth: 0.3,
      textColor: [30, 41, 59], // slate-800
    },
    headStyles: {
      fillColor: COLORS.headerBg,
      textColor: COLORS.headerText,
      fontStyle: "bold",
      fontSize: 8.5,
    },
    alternateRowStyles: {
      fillColor: COLORS.rowAlt,
    },
    bodyStyles: {
      fillColor: COLORS.rowNormal,
    },
    columnStyles: sheet.columns.reduce(
      (acc, col, idx) => {
        if (col.width) acc[idx] = { cellWidth: col.width };
        if (col.style?.align) acc[idx] = { ...acc[idx], halign: col.style.align };
        return acc;
      },
      {} as Record<number, object>,
    ),
    margin: { left: 14, right: 14 },
    // Rodapé com número de página
    didDrawPage: (data) => {
      const pageCount = doc.internal.getNumberOfPages();
      doc.setFontSize(7.5);
      doc.setTextColor(...COLORS.metaText);
      doc.text(
        `Página ${data.pageNumber} de ${pageCount}`,
        doc.internal.pageSize.getWidth() / 2,
        doc.internal.pageSize.getHeight() - 8,
        { align: "center" },
      );
    },
  });
};

// Driver público

export const pdfDriver = (payload: PdfTableExportPayload): void => {
  const {
    filename,
    title,
    subtitle,
    sheets,
    orientation = "landscape",
    logoBase64,
    meta,
  } = payload;

  const doc = new jsPDF({
    orientation,
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  let cursorY = 14;

  // Logo (opcional)
  if (logoBase64) {
    try {
      doc.addImage(logoBase64, "PNG", 14, cursorY, 28, 10);
      cursorY += 14;
    } catch {
      // ignora erro de logo inválida
    }
  }

  // Título
  if (title) {
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...COLORS.titleText);
    doc.text(title, logoBase64 ? 46 : 14, logoBase64 ? cursorY - 7 : cursorY);
    if (!logoBase64) cursorY += 7;
  }

  // Subtítulo
  if (subtitle) {
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...COLORS.subtitleText);
    doc.text(subtitle, logoBase64 ? 46 : 14, logoBase64 ? cursorY - 2 : cursorY);
    if (!logoBase64) cursorY += 5;
  }

  // Metadados (instituição + data)
  const exportedAt =
    meta?.exportedAt ??
    new Date().toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const metaParts = [
    meta?.institution && `Instituição: ${meta.institution}`,
    `Exportado em: ${exportedAt}`,
    meta?.author && `Por: ${meta.author}`,
  ].filter(Boolean);

  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.metaText);
  doc.text(metaParts.join("   ·   "), pageWidth - 14, 10, { align: "right" });

  // Linha separadora
  cursorY += 4;
  doc.setDrawColor(...COLORS.border);
  doc.setLineWidth(0.4);
  doc.line(14, cursorY, pageWidth - 14, cursorY);
  cursorY += 6;

  // Tabelas por sheet
  sheets.forEach((sheet, idx) => {
    if (idx > 0) {
      doc.addPage();
      cursorY = 16;
    }
    drawSheetTable(doc, sheet, cursorY, idx === 0);
  });

  doc.save(`${filename}.pdf`);
};