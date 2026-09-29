import { ReportTemplateItem } from "@/features/templates/types/template-report.types";

export const mockTemplateReports: ReportTemplateItem[] = [
  {
    id: "report-temp-001",
    title: "Relatório de Desempenho por Disciplina",
    description: "Mede o desempenho médio por disciplina em um evento.",
    baseType: "event",
    blocks: ["discipline_breakdown", "project_ranking"],
    groupBy: "discipline",
    filters: { eventId: "event-001" },
    createdBy: "admin-user",
    createdAt: "2025-07-10T12:00:00Z",
  },
  {
    id: "report-temp-002",
    title: "Relatório Personalizado — Comparativo",
    baseType: "comparative",
    blocks: ["attention_flag", "scatter_chart"],
    groupBy: null,
    createdBy: "analyst-user",
    createdAt: "2025-07-15T09:30:00Z",
  },
];
