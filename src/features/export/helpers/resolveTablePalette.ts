import { XLSX_THEMES } from "@/shared/lib/export/themes/xlsxThemes";
import type { XlsxThemeId } from "@/shared/lib/export/types";
import type { TablePreviewPalette } from "../components/ExportTablePreview";

const mixWithWhite = (hex: string, ratio: number): string =>
  [0, 2, 4]
    .map((offset) => {
      const channel = parseInt(hex.slice(offset, offset + 2), 16);
      return Math.round(channel + (255 - channel) * ratio)
        .toString(16)
        .padStart(2, "0");
    })
    .join("")
    .toUpperCase();

// Paleta de tabela de um valor do seletor. Sem tema, deriva da cor (mesma conta do renderer de planilha dos relatórios).
export const resolveTablePalette = (
  theme: XlsxThemeId | null | undefined,
  fallbackColor?: string,
): TablePreviewPalette => {
  if (theme) return XLSX_THEMES[theme];
  const color = (fallbackColor ?? "#64748B").replace("#", "").toUpperCase();
  const luminance =
    (parseInt(color.slice(0, 2), 16) * 299 + parseInt(color.slice(2, 4), 16) * 587 + parseInt(color.slice(4, 6), 16) * 114) / 1000;
  return {
    headerBg: color,
    headerText: luminance > 150 ? "000000" : "FFFFFF",
    rowAltBg: mixWithWhite(color, 0.92),
    borderColor: mixWithWhite(color, 0.78),
  };
};
