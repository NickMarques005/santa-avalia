// src/shared/mocks/mockReportsMockData.ts
import type { ReportItem } from "@/shared/types/features/report/report.types";

const nowIso = (offsetMs = 0) => new Date(Date.now() - offsetMs).toISOString();

export const mockReports: ReportItem[] = [
  {
    id: "rep-1",
    title: "Relatório Geral de Avaliações",
    description: "Resumo das notas e médias por disciplina e projeto.",
    metrics: [
      { id: "m-1", metric: "avg_score", label: "Média Geral", options: { field: "score", aggregation: "avg" } },
    ],
    groupBy: "discipline",
    createdBy: "u-03",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 20),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 10),
    lastRunAt: nowIso(1000 * 60 * 60 * 24 * 2),
    version: 1,
    status: "ready",
    format: "pdf",
    fileSizeKb: 1240,
    previewSnapshot: [
      { label: "Média Geral", value: 8.9 },
      { label: "Avaliações", value: 452 },
    ],
  },
  {
    id: "rep-2",
    title: "Análise de Desempenho por Disciplina",
    description: "Comparativo entre disciplinas — média, desvio e contagem.",
    metrics: [
      { id: "m-2", metric: "avg_by_discipline", label: "Média por disciplina", options: { field: "score", aggregation: "avg" } },
    ],
    groupBy: "discipline",
    createdBy: "u-01",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 15),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 5),
    lastRunAt: nowIso(1000 * 60 * 60 * 24 * 1),
    version: 2,
    status: "ready",
    format: "xlsx",
    fileSizeKb: 850,
    previewSnapshot: [{ label: "Engenharia de Software", value: 9.1 }],
  },
  {
    id: "rep-3",
    title: "Estatísticas de Participação",
    description: "Contagem de participantes, sessões populares e presença.",
    metrics: [{ id: "m-3", metric: "count_evaluations", label: "Avaliações", options: { field: "evaluationId", aggregation: "count" } }],
    groupBy: null,
    createdBy: "u-03",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 6),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 2),
    lastRunAt: nowIso(1000 * 60 * 60 * 24 * 2),
    version: 1,
    status: "scheduled",
    format: "csv",
    fileSizeKb: null,
    previewSnapshot: [{ label: "Participantes", value: 132 }],
  },
  {
    id: "rep-4",
    title: "Notas Finais Consolidadas",
    description: "Arquivo com notas finais por projeto.",
    metrics: [{ id: "m-4", metric: "avg_by_project", label: "Média por projeto", options: { field: "score", aggregation: "avg" } }],
    groupBy: "project",
    createdBy: "u-02",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 30),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 1),
    lastRunAt: nowIso(1000 * 60 * 60 * 24 * 3),
    version: 1,
    status: "ready",
    format: "pdf",
    fileSizeKb: 2048,
    previewSnapshot: [{ label: "Projetos", value: 25 }],
  },
  {
    id: "rep-5",
    title: "Relatório de Projetos Submetidos",
    description: "Lista de submissões e estado atual (draft/submitted/presented).",
    metrics: [{ id: "m-5", metric: "count_evaluations", label: "Número de submissões", options: { field: "projectId", aggregation: "count" } }],
    groupBy: "project",
    createdBy: "u-01",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 40),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 35),
    version: 1,
    status: "draft",
    format: "xlsx",
    fileSizeKb: null,
    previewSnapshot: [{ label: "Submissões", value: 25 }],
  },
  {
    id: "rep-6",
    title: "Relatório Ad-hoc — Expressão Customizada",
    description: "Exemplo de relatório com expressão customizada.",
    metrics: [{ id: "m-6", metric: "custom_expression", label: "Score ponderado", options: { expression: "avg(score) * 1.1", weight: 1 } }],
    groupBy: null,
    createdBy: "u-03",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 3),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 2),
    version: 1,
    status: "running",
    format: "csv",
    fileSizeKb: null,
    previewSnapshot: [{ label: "Score Ponderado", value: 9.3 }],
  },
];

export async function mockFetchEventReports(
  eventId?: string | null,
  opts?: { page?: number; pageSize?: number }
): Promise<{ items: ReportItem[]; total: number }> {
  const { page = 1, pageSize = 10 } = opts ?? {};

  // simula latência
  await new Promise((r) => setTimeout(r, 300));

  // para este mock, todos os reports estão vinculados ao mesmo evento (evt-mock-001)
  let items = mockReports.slice();

  if (eventId) {
    // se precisar filtrar por eventId no futuro, colocar lógica aqui.
    // por enquanto só simula que todos são do eventId informado.
    items = items.map((it) => ({ ...it }));
  }

  // newest first (por createdAt)
  items.sort((a, b) => (a.createdAt && b.createdAt && a.createdAt < b.createdAt ? 1 : -1));

  const total = items.length;
  const start = (page - 1) * pageSize;
  const paged = items.slice(start, start + pageSize);

  return { items: paged, total };
}
