import { ReportTemplate } from "../../features/reports/types/report.types";

export const mockTemplateReports: ReportTemplate[] = [
  {
    id: "report-temp-001",
    title: "Relatório de Desempenho por Disciplina",
    description: "Mede o desempenho médio por disciplina em um evento.",
    metrics: [
      {
        id: "metric-001",
        metric: "avg_by_discipline",
        label: "Média por disciplina",
        options: { field: "score", aggregation: "avg" },
      },
      {
        id: "metric-002",
        metric: "count_evaluations",
        label: "Quantidade de avaliações",
        options: { field: "evaluationId", aggregation: "count" },
      },
    ],
    groupBy: "discipline",
    filters: { eventId: "event-001" },
    createdBy: "admin-user",
    createdAt: "2025-07-10T12:00:00Z",
    version: 1,
  },
  {
    id: "report-temp-002",
    title: "Relatório Personalizado",
    metrics: [
      {
        id: "metric-003",
        metric: "custom_expression",
        label: "Índice de Inovação",
        options: { expression: "(originalidade + impacto) / 2", weight: 1.5 },
      },
    ],
    groupBy: null,
    createdBy: "analyst-user",
    createdAt: "2025-07-15T09:30:00Z",
    version: 1,
  },
];