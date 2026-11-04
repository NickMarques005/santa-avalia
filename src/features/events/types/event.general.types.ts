// Espelha `eventGeneral.dto.ts` do backend (`GET /events/:id/general`) — dados da aba "Geral" da edição que não
// existem em nenhum outro endpoint. Evento, progresso, prontidão e atividades continuam vindo dos próprios.

export interface EventGeneralResourceStat {
  total: number;
  // Criados nos últimos 30 dias (janela rolante, não mês-calendário)
  added: number;
  // Crescimento % sobre o total de 30 dias atrás; null = não há base de comparação (nasceu tudo na janela)
  changePct: number | null;
}

export type EventGeneralResourceKey =
  | "projects"
  | "forms"
  | "disciplines"
  | "evaluations"
  | "members"
  | "tasks";

export type EventGeneralResources = Record<EventGeneralResourceKey, EventGeneralResourceStat>;

// "draft" = não publicado; os demais seguem o andamento das avaliações (mesma regra da aba Projetos do live).
// Com o evento encerrado o andamento dá lugar ao resultado final: "completed" (avaliado), "incomplete"
// (só parte das avaliações concluída) ou "not_evaluated" (nenhuma concluída).
export type EventGeneralProjectStatus =
  | "completed"
  | "in_progress"
  | "pending"
  | "unassigned"
  | "incomplete"
  | "not_evaluated"
  | "draft";

export interface EventGeneralProjectBucket {
  status: EventGeneralProjectStatus;
  count: number;
  // Inteiro; a soma fecha em 100 quando há projetos
  percentage: number;
}

export interface EventGeneralEvaluatorCoverage {
  covered: number;
  uncovered: number;
  total: number;
  percentage: number;
}

export interface EventGeneralProjects {
  total: number;
  distribution: EventGeneralProjectBucket[];
  evaluatorCoverage: EventGeneralEvaluatorCoverage;
}

export interface EventGeneralTaskItem {
  id: string;
  title: string;
  scope: "event" | "project";
  status: "todo" | "in_progress" | "blocked";
  dueDate: string | null;
  overdue: boolean;
  // null = tarefa sem checklist
  checklist: { done: number; total: number } | null;
}

export interface EventGeneralTasks {
  // Todas as tarefas do evento (inclui concluídas/canceladas)
  total: number;
  pending: number;
  overdue: number;
  // As mais urgentes primeiro (atrasadas → com prazo → sem prazo)
  items: EventGeneralTaskItem[];
}

export interface EventGeneralOverview {
  resources: EventGeneralResources;
  projects: EventGeneralProjects;
  tasks: EventGeneralTasks;
  computedAt: string;
}
