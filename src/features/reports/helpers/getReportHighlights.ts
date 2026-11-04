import type { ReportContent, ReportKeyValueEntry } from "@/features/reports/types/reportContent.types";

export const MAX_REPORT_HIGHLIGHTS = 4;

// Destaques do topo da tela de detalhe: as primeiras entradas NUMÉRICAS do resumo mandatório (`summary`) do tipo —
// cada tipo (avaliação, projeto, evento, comparativo) já traz o seu resumo, então os destaques acompanham o tipo sem
// mapa paralelo de rótulos pra manter. Entrada sem dado (`null`) fica de fora em vez de aparecer como "—".
export function getReportHighlights(content: ReportContent | null | undefined): ReportKeyValueEntry[] {
  const summary = content?.sections.find((section) => section.id === "summary");
  if (!summary) return [];

  return summary.parts
    .flatMap((part) => (part.type === "keyValue" ? part.entries : []))
    .filter((entry) => typeof entry.value === "number")
    .slice(0, MAX_REPORT_HIGHLIGHTS);
}
