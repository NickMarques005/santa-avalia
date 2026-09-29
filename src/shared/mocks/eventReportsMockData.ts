// src/shared/mocks/eventReportsMockData.ts
import type { ReportItem } from "@/features/reports/types/report.types";

const nowIso = (offsetMs = 0) => new Date(Date.now() - offsetMs).toISOString();

export const mockReports: ReportItem[] = [
  {
    id: "rep-1",
    title: "Relatório Geral de Avaliações",
    description: "Resumo das notas e médias por disciplina e projeto.",
    type: "event",
    blocks: ["discipline_breakdown", "project_ranking"],
    groupBy: "discipline",
    createdBy: "u-03",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 20),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 10),
    status: "persisted",
    format: "pdf",
    fileSizeKb: 1240,
  },
  {
    id: "rep-2",
    title: "Análise de Desempenho por Disciplina",
    description: "Comparativo entre disciplinas — média, desvio e contagem.",
    type: "comparative",
    blocks: ["attention_flag"],
    groupBy: "discipline",
    createdBy: "u-01",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 15),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 5),
    status: "persisted",
    format: "xlsx",
    fileSizeKb: 850,
  },
  {
    id: "rep-3",
    title: "Estatísticas de Participação",
    description: "Contagem de participantes, sessões populares e presença.",
    type: "event",
    blocks: ["evaluator_participation"],
    groupBy: null,
    createdBy: "u-03",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 6),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 2),
    status: "requested",
    format: "csv",
    fileSizeKb: null,
  },
  {
    id: "rep-4",
    title: "Notas Finais Consolidadas",
    description: "Arquivo com notas finais por projeto.",
    type: "project",
    blocks: ["per_evaluator_grades"],
    groupBy: "project",
    createdBy: "u-02",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 30),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 1),
    status: "persisted",
    format: "pdf",
    fileSizeKb: 2048,
  },
  {
    id: "rep-5",
    title: "Relatório de Projetos Submetidos",
    description: "Lista de submissões e estado atual.",
    type: "event",
    blocks: ["unevaluated_projects"],
    groupBy: "project",
    createdBy: "u-01",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 40),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 35),
    status: "ready",
    format: "xlsx",
    fileSizeKb: null,
  },
  {
    id: "rep-6",
    title: "Avaliação — Projeto Ômega (Avaliador Carla)",
    description: "Detalhe de avaliação individual.",
    type: "evaluation",
    blocks: ["answers_breakdown", "evaluator_feedback"],
    groupBy: null,
    createdBy: "u-03",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 3),
    updatedAt: nowIso(1000 * 60 * 60 * 24 * 2),
    status: "generating",
    format: "csv",
    fileSizeKb: null,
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
