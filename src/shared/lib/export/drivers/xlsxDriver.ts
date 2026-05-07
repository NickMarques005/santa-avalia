import * as XLSX from "xlsx-js-style";
import type { XlsxExportPayload, ExportSheet, Cell, StyledCell, XlsxTheme } from "../types";
import { isStyledCell } from "../types";
import { XLSX_THEMES, XLSX_THEME_LIST } from "../themes/xlsxThemes";

const getCellValue = (cell: Cell): string | number | boolean | null => {
  if (cell === undefined || cell === null) return null;
  if (isStyledCell(cell)) {
    const v = (cell as StyledCell).value;
    if (v instanceof Date) return v.toLocaleDateString("pt-BR");
    return v ?? null;
  }
  if (cell instanceof Date) return cell.toLocaleDateString("pt-BR");
  return cell;
};

const makeBorder = (color: string) => ({
  top:    { style: "thin", color: { rgb: color } },
  bottom: { style: "thin", color: { rgb: color } },
  left:   { style: "thin", color: { rgb: color } },
  right:  { style: "thin", color: { rgb: color } },
});

const makeHeaderCell = (value: string, theme: XlsxTheme): XLSX.CellObject => ({
  v: value,
  t: "s",
  s: {
    fill: { patternType: "solid", fgColor: { rgb: theme.headerBg } },
    font: { bold: true, color: { rgb: theme.headerText }, sz: 10.5 },
    border: makeBorder(theme.borderColor),
    alignment: { horizontal: "left", vertical: "center", wrapText: false },
  },
});

const makeDataCell = (
  value: string | number | boolean | null,
  isAlt: boolean,
  theme: XlsxTheme,
): XLSX.CellObject => ({
  v: value ?? "",
  t: typeof value === "number" ? "n" : "s",
  s: {
    fill: {
      patternType: "solid",
      fgColor: { rgb: isAlt ? theme.rowAltBg : "FFFFFF" },
    },
    font: { sz: 10, color: { rgb: "1F2937" } },
    border: makeBorder(theme.borderColor),
    alignment: { horizontal: "left", vertical: "center", wrapText: false },
  },
});

const makeMetaCell = (value: string): XLSX.CellObject => ({
  v: value,
  t: "s",
  s: {
    font: { italic: true, sz: 9, color: { rgb: "7d828b" } },
    alignment: { horizontal: "left", vertical: "center" },
  },
});

const colToLetter = (idx: number): string => {
  let letter = "";
  let n = idx;
  while (n >= 0) {
    letter = String.fromCharCode((n % 26) + 65) + letter;
    n = Math.floor(n / 26) - 1;
  }
  return letter;
};

const buildWorksheet = (sheet: ExportSheet, theme: XlsxTheme): XLSX.WorkSheet => {
  const ws: XLSX.WorkSheet = {};
  const colCount = sheet.columns.length;
  let rowIdx = 0;

  // rowHeights acumula a altura de cada linha para ws["!rows"]
  const rowHeights: { hpt: number }[] = [];

  if (sheet.metaRow) {
    ws[`A${rowIdx + 1}`] = makeMetaCell(sheet.metaRow);
    ws["!merges"] = [{ s: { r: rowIdx, c: 0 }, e: { r: rowIdx, c: colCount - 1 } }];
    rowHeights.push({ hpt: 16 });
    rowIdx++;
  }

  sheet.columns.forEach((col, colIdx) => {
    ws[`${colToLetter(colIdx)}${rowIdx + 1}`] = makeHeaderCell(col.label, theme);
  });
  rowHeights.push({ hpt: 24 });
  rowIdx++;

  sheet.rows.forEach((row, dataIdx) => {
    const isAlt = dataIdx % 2 === 1;
    sheet.columns.forEach((col, colIdx) => {
      const value = getCellValue(row[col.key]);
      ws[`${colToLetter(colIdx)}${rowIdx + 1}`] = makeDataCell(value, isAlt, theme);
    });
    rowHeights.push({ hpt: 20 });
    rowIdx++;
  });

  ws["!ref"] = `A1:${colToLetter(colCount - 1)}${rowIdx}`;
  ws["!cols"] = sheet.columns.map((col) => ({ wch: col.width ?? 20 }));
  ws["!rows"] = rowHeights;

  if (sheet.freezeHeader !== false) {
    // metaRow ocupa 1 linha (sem linha em branco), header é a linha seguinte
    const frozenRows = sheet.metaRow ? 2 : 1;
    ws["!freeze"] = { xSplit: 0, ySplit: frozenRows };
  }

  return ws;
};

const resolveTheme = (themeId: string | undefined): XlsxTheme => {
  if (!themeId) return XLSX_THEMES.none;
  return XLSX_THEME_LIST.find((t) => t.id === themeId) ?? XLSX_THEMES.none;
};

export const xlsxDriver = (payload: XlsxExportPayload): void => {
  const theme = resolveTheme(payload.theme);
  const wb = XLSX.utils.book_new();

  if (payload.meta) {
    wb.Props = {
      Author: payload.meta.author ?? "",
      Company: payload.meta.company ?? "",
      Subject: payload.meta.subject ?? "",
      CreatedDate: new Date(),
    };
  }

  for (const sheet of payload.sheets) {
    const ws = buildWorksheet(sheet, theme);
    XLSX.utils.book_append_sheet(wb, ws, sheet.name.slice(0, 31));
  }

  XLSX.writeFile(wb, `${payload.filename}.xlsx`, { bookType: "xlsx", type: "binary" });
};