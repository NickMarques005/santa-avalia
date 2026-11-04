import type { ReportCell, ReportValueKind } from "@/features/reports/types/reportContent.types";

const integerFormat = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
const scoreFormat = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const dateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "America/Sao_Paulo",
});

const EMPTY = "—";

// Mesma leitura dos renderizadores do backend: número CRU no conteúdo, formatação pt-BR aqui (no arquivo, o PDF/Word
// recebem texto e o XLSX/CSV o número real). Ausência de dado (`null`) vira "—", nunca "0".
export function formatReportCell(value: ReportCell, kind: ReportValueKind = "text"): string {
  if (value === null || value === undefined || value === "") return EMPTY;
  if (typeof value === "boolean") return value ? "Sim" : "Não";
  if (typeof value === "string") {
    if (kind === "date") {
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? value : dateFormat.format(date);
    }
    return value;
  }

  switch (kind) {
    case "integer":
      return integerFormat.format(value);
    case "percent":
      return `${scoreFormat.format(value)}%`;
    case "score":
      return scoreFormat.format(value);
    default:
      return String(value);
  }
}
