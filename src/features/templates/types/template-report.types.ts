import { ReportType, GroupByType, ReportFilters } from "@/features/reports/types/report.types";

// Shell inerte — "UserReportTemplate" (RDN v1) está fora de escopo em
// progress/RDN-reports-postevento.md §17 ("Fora de escopo"). Este tipo
// existe só para o shell de UI já construído em ReportTemplatesPage
// continuar compilando; não há service/endpoint por trás disso ainda.
export interface ReportTemplateItem {
  id: string;
  title: string;
  description?: string;
  baseType: ReportType;
  blocks?: string[];
  groupBy?: GroupByType;
  filters?: ReportFilters;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}
