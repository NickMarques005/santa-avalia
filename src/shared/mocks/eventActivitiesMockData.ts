import { ActivityBase, ActivityEntityItem, CompactActivities } from "@/shared/types/features/activity/activity.types";

const nowIso = (offsetMs = 0) => new Date(Date.now() - offsetMs).toISOString();

const entity = (type: ActivityEntityItem["type"], id: string, label?: string, meta?: Record<string, any>): ActivityEntityItem => ({
  type,
  id,
  label,
  meta,
});

export const mockEventActivities: ActivityBase[] = [
  {
    id: "act-1001",
    kind: "project_submission",
    scope: "project",
    createdAt: nowIso(1000 * 60 * 2),
    actorId: "u-02",
    userId: "u-02",
    eventId: "evt-mock-001",
    projectId: "proj-1",
    title: "Projeto submetido",
    description: "João Doe submeteu o projeto 'Sistema de Gerenciamento Escolar'.",
    entity: entity("project", "proj-1", "Sistema de Gerenciamento Escolar"),
    severity: "info",
    isRead: false,
    metadata: { submissionId: "subm-9001", files: 3 },
    link: "/events/evt-mock-001/projects/proj-1",
  },
  {
    id: "act-1002",
    kind: "evaluation_created",
    scope: "event",
    createdAt: nowIso(1000 * 60 * 30),
    actorId: "u-03",
    eventId: "evt-mock-001",
    title: "Avaliação iniciada",
    description: "Avaliador Pedro Almeida iniciou avaliação para Projeto 2.",
    entity: entity("evaluation", "eval-201", "Avaliação - App de Monitoramento Ambiental"),
    severity: "info",
    isRead: false,
    metadata: { evaluationId: "eval-201", projectId: "proj-2" },
    link: "/events/evt-mock-001/evaluations/eval-201",
  },
  {
    id: "act-1003",
    kind: "form_published",
    scope: "event",
    createdAt: nowIso(1000 * 60 * 60 * 5),
    actorId: "u-01",
    eventId: "evt-mock-001",
    title: "Formulário publicado",
    description: "Formulário 'Ficha de Avaliação' publicado para o evento.",
    entity: entity("form", "form-101", "Ficha de Avaliação"),
    severity: "info",
    isRead: true,
    metadata: { formId: "form-101" },
    link: "/events/evt-mock-001/forms/form-101",
  },
  {
    id: "act-1004",
    kind: "report_generated",
    scope: "event",
    createdAt: nowIso(1000 * 60 * 60 * 12),
    actorId: "u-03",
    eventId: "evt-mock-001",
    title: "Relatório gerado",
    description: "Relatório 'Estatísticas de Participação' pronto (CSV).",
    entity: entity("resource", "rep-3", "Estatísticas de Participação"),
    severity: "info",
    isRead: true,
    metadata: { reportId: "rep-3", format: "csv", rows: 452 },
    link: "/events/evt-mock-001/reports/rep-3",
  },
  {
    id: "act-1005",
    kind: "task_assigned",
    scope: "event",
    createdAt: nowIso(1000 * 60 * 60 * 24),
    actorId: "u-01",
    userId: "u-02",
    eventId: "evt-mock-001",
    title: "Tarefa atribuída",
    description: "Maria Silva foi atribuída para revisar avaliações do Projeto 1.",
    entity: entity("manage-user", "u-02", "Maria Silva"),
    severity: "info",
    isRead: false,
    metadata: { taskId: "task-77", due: nowIso(1000 * 60 * 60 * 24 * 3) },
  },
  {
    id: "act-1006",
    kind: "project_update",
    scope: "project",
    createdAt: nowIso(1000 * 60 * 60 * 26),
    actorId: "u-02",
    eventId: "evt-mock-001",
    projectId: "proj-4",
    title: "Projeto atualizado",
    description: "Sistema de IoT para Smart Home teve arquivos adicionados.",
    entity: entity("project", "proj-4", "Sistema de IoT para Smart Home"),
    severity: "info",
    isRead: true,
    metadata: { changedFiles: 2 },
    link: "/events/evt-mock-001/projects/proj-4",
  },
  {
    id: "act-1007",
    kind: "comment",
    scope: "project",
    createdAt: nowIso(1000 * 60 * 60 * 30),
    actorId: "u-05",
    userId: "u-01",
    eventId: "evt-mock-001",
    projectId: "proj-5",
    title: "Novo comentário",
    description: "Lucas comentou: 'Precisamos ajustar a tabela de dados'.",
    entity: entity("project", "proj-5", "Aplicativo de Saúde Mental"),
    severity: "info",
    isRead: false,
    metadata: { commentId: "c-501" },
  },
  {
    id: "act-1008",
    kind: "login",
    scope: "app",
    createdAt: nowIso(1000 * 60 * 60 * 72),
    actorId: "u-04",
    title: "Login",
    description: "Ana Pereira entrou na plataforma",
    severity: "info",
    isRead: true,
    metadata: { ip: "192.168.1.10" },
  },
  {
    id: "act-1009",
    kind: "report_generated",
    scope: "event",
    createdAt: nowIso(1000 * 60 * 60 * 72 + 1000 * 60 * 30),
    actorId: "u-03",
    eventId: "evt-mock-001",
    title: "Relatório falhou",
    description: "Geração do relatório 'Notas Finais Consolidadas' falhou.",
    entity: entity("resource", "rep-4", "Notas Finais Consolidadas"),
    severity: "warning",
    isRead: false,
    metadata: { error: "timeout", attempts: 1 },
    link: "/events/evt-mock-001/reports/rep-4",
  },
  {
    id: "act-1010",
    kind: "import_finished",
    scope: "event",
    createdAt: nowIso(1000 * 60 * 60 * 120),
    actorId: "u-01",
    eventId: "evt-mock-001",
    title: "Importação concluída",
    description: "Importação de participantes finalizada.",
    entity: entity("event", "evt-mock-001", "Congresso Mock de Ciência e Tecnologia"),
    severity: "info",
    isRead: true,
    metadata: { imported: 132 },
  },
  {
    id: "act-1011",
    kind: "task_completed",
    scope: "project",
    createdAt: nowIso(1000 * 60 * 60 * 150),
    actorId: "u-02",
    projectId: "proj-3",
    eventId: "evt-mock-001",
    title: "Tarefa concluída",
    description: "Checklist de submissão concluído para Plataforma de E-learning.",
    entity: entity("project", "proj-3", "Plataforma de E-learning"),
    severity: "info",
    isRead: true,
  },
  {
    id: "act-1012",
    kind: "system",
    scope: "app",
    createdAt: nowIso(1000 * 60 * 60 * 24 * 10),
    title: "Manutenção agendada",
    description: "Manutenção agendada para todo o sistema no próximo domingo.",
    severity: "warning",
    isRead: true,
    metadata: { scheduledAt: nowIso(-1000 * 60 * 60 * 24 * 2) },
  },
];

export async function mockFetchEventActivities(
  eventId?: string | null,
  opts?: { page?: number; pageSize?: number }
): Promise<CompactActivities> {
  const { page = 1, pageSize = 10 } = opts ?? {};

  // simula latência
  await new Promise((r) => setTimeout(r, 320));

  let items = mockEventActivities.slice();

  if (eventId) {
    items = items.filter((a) => a.eventId === eventId);
  }

  items.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));

  const total = items.length;
  const start = (page - 1) * pageSize;
  const paged = items.slice(start, start + pageSize);

  return { items: paged, total };
}