import type { ReportConfig } from "@/features/reports/hooks/useReportConfigDraft";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import type { ReportTemplate } from "@/features/templates/types/template-report.types";
import type { ReportItem } from "@/features/reports/types/report.types";

const TOP_N_BLOCK_ID = "top_n_highlight";

export const presetFromTemplate = (template: ReportTemplate): ReportPreset => ({
  id: template.id,
  templateId: template.id,
  title: template.title,
  description: template.description,
  context: template.context ?? "event",
  type: template.reportType,
  format: template.format,
  blocks: template.blocks,
  topN: template.blockParams?.[TOP_N_BLOCK_ID],
  groupBy: template.groupBy,
  appearance: template.appearance,
});

// Configuração (tipo/formato/peças/agrupar/aparência) de um relatório já gerado — base de "Salvar como template".
export const configFromReport = (report: ReportItem): ReportConfig => ({
  context: report.context ?? "event",
  type: report.type,
  format: report.format,
  blocks: report.blocks,
  blockParams: report.blockParams,
  groupBy: report.groupBy ?? null,
  appearance: report.appearance ?? undefined,
});

// ReportConfig → valores iniciais do rascunho (e do painel de template).
export const initialFromConfig = (config: ReportConfig) => ({
  context: config.context,
  type: config.type,
  format: config.format,
  blocks: config.blocks,
  topN: config.blockParams?.[TOP_N_BLOCK_ID],
  groupBy: config.groupBy,
  appearance: config.appearance,
});
