import { GeneralTemplate } from "./template-base.types";
import type {
  GroupByType,
  ReportAppearance,
  ReportContext,
  ReportFormatType,
  ReportType,
} from "@/features/reports/types/report.types";

// Receita reutilizável de relatório (GET templates/reports): tipo, formato padrão, peças,
// agrupamento e aparência. Nada de evento/origem — isso o usuário escolhe ao aplicar.
export interface ReportTemplate extends GeneralTemplate {
  templateType: "report";
  title: string;
  description?: string;
  // Ausente = evento (templates anteriores à apresentação).
  context?: ReportContext;
  reportType: ReportType;
  format: ReportFormatType;
  // Ausente = todas as peças; `[]` = só o conteúdo mandatório (mesma semântica do generate).
  blocks?: string[];
  blockParams?: Record<string, number>;
  groupBy?: GroupByType;
  appearance?: ReportAppearance | null;
}

export interface CreateReportTemplateDto {
  title: string;
  description?: string;
  tags?: string[];
  context?: ReportContext;
  reportType: ReportType;
  format: ReportFormatType;
  blocks?: string[];
  blockParams?: Record<string, number>;
  groupBy?: GroupByType;
  appearance?: ReportAppearance | null;
}

export interface UpdateReportTemplateDto extends Partial<CreateReportTemplateDto> {
  isEditableByOthers?: boolean;
}
