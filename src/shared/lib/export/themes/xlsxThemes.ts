// Temas visuais para tabelas Excel exportadas.
// Cada tema define as cores do cabeçalho, linhas alternadas e bordas.

import { XlsxTheme, XlsxThemeId } from "../types";

export const XLSX_THEMES: Record<XlsxThemeId, XlsxTheme> = {
  none: {
    id: "none",
    label: "Neutro",
    headerBg: "64748B",
    headerText: "FFFFFF",
    rowAltBg: "F8FAFC",
    borderColor: "E2E8F0",
    previewColor: "#64748B",
  },
  blue: {
    id: "blue",
    label: "Azul",
    headerBg: "3B82F6",
    headerText: "FFFFFF",
    rowAltBg: "EFF6FF",
    borderColor: "BFDBFE",
    previewColor: "#3B82F6",
  },
  indigo: {
    id: "indigo",
    label: "Índigo",
    headerBg: "6366F1",
    headerText: "FFFFFF",
    rowAltBg: "EEF2FF",
    borderColor: "C7D2FE",
    previewColor: "#6366F1",
  },
  green: {
    id: "green",
    label: "Verde",
    headerBg: "22C55E",
    headerText: "FFFFFF",
    rowAltBg: "F0FDF4",
    borderColor: "BBF7D0",
    previewColor: "#22C55E",
  },
  yellow: {
    id: "yellow",
    label: "Amarelo",
    headerBg: "EAB308",
    headerText: "FFFFFF",
    rowAltBg: "FEFCE8",
    borderColor: "FDE68A",
    previewColor: "#EAB308",
  },
  orange: {
    id: "orange",
    label: "Laranja",
    headerBg: "F97316",
    headerText: "FFFFFF",
    rowAltBg: "FFF7ED",
    borderColor: "FED7AA",
    previewColor: "#F97316",
  },
  red: {
    id: "red",
    label: "Vermelho",
    headerBg: "EF4444",
    headerText: "FFFFFF",
    rowAltBg: "FEF2F2",
    borderColor: "FECACA",
    previewColor: "#EF4444",
  },
  purple: {
    id: "purple",
    label: "Roxo",
    headerBg: "A855F7",
    headerText: "FFFFFF",
    rowAltBg: "FAF5FF",
    borderColor: "E9D5FF",
    previewColor: "#A855F7",
  },
};

export const XLSX_THEME_LIST = Object.values(XLSX_THEMES);