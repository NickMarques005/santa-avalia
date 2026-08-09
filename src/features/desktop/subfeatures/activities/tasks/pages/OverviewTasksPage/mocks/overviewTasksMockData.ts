import type {
  ManualTask,
  ManualTaskStatus,
  TaskPriority,
  TaskRelatedType,
} from "@/features/tasks/types/task.types";
import { TasksOverviewSummary } from "../types/task-overview-summary.types";

const events = [
  { id: "evt-2", label: "Mostra de Inovação 2025" },
  { id: "evt-3", label: "Semana Acadêmica 2025" },
  { id: "evt-4", label: "Encontro de Pesquisa 2025" },
  { id: "evt-5", label: "Fórum de Extensão 2025" },
  { id: "evt-6", label: "Workshop de TIC 2025" },
];

const assignees = [
  { id: "user-1", name: "Marina Alves", avatarUrl: "" },
  { id: "user-2", name: "Rafael Souza", avatarUrl: "" },
  { id: "user-3", name: "Beatriz Lima", avatarUrl: "" },
];

const relatedTypes: TaskRelatedType[] = [
  "evaluation",
  "form",
  "project",
  "report",
  "event",
  "form-builder",
];
const statuses: ManualTaskStatus[] = ["todo", "in_progress", "blocked"];
const priorities: TaskPriority[] = ["low", "medium", "high", "critical"];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(daysFromNow: number): string {
  return new Date(Date.now() + daysFromNow * 86_400_000).toISOString();
}

function buildTask(
  id: string,
  title: string,
  event: (typeof events)[number],
  overrides: Partial<ManualTask> = {},
): ManualTask {
  return {
    id,
    title,
    description: undefined,
    status: pick(statuses),
    priority: pick(priorities),
    dueDate: randomDate(Math.floor(Math.random() * 6) - 1),
    scope: "event",
    event,
    eventId: event.id,
    related: { type: pick(relatedTypes), id: `${id}-related`, label: "" },
    assignees: [pick(assignees)],
    createdAt: new Date(
      Date.now() - Math.random() * 5 * 86_400_000,
    ).toISOString(),
    updatedAt: null,
    ...overrides,
  };
}

// ---------------------------------------------------------------------
// GET /tasks/overview-summary
// ---------------------------------------------------------------------
export const mockOverviewSummary: TasksOverviewSummary = {
  pendingCount: 24,
  criticalCount: 4,
  dueTodayCount: 3,
  newTasksCount: 6,
  upcomingDueCount: 9,
  overdueCount: 2,
  completionRate: 72,
  completionDeltaPct: 8,
  completionHistory: [
    { label: "Seg", value: 48 },
    { label: "Ter", value: 52 },
    { label: "Qua", value: 58 },
    { label: "Qui", value: 55 },
    { label: "Sex", value: 61 },
    { label: "Sáb", value: 65 },
    { label: "Dom", value: 72 },
  ],
};

// ---------------------------------------------------------------------
// GET /tasks/urgent?limit=7
// Consolida o que antes eram next-actions + urgent-tasks em uma única lista,
// ordenada por proximidade de prazo.
// ---------------------------------------------------------------------
export const mockOverviewUrgentTasks: ManualTask[] = [
  buildTask("urgent-1", "Revisar critérios de avaliação", events[1], {
    related: {
      type: "evaluation",
      id: "rel-1",
      label: "Semana Acadêmica 2025",
    },
    priority: "critical",
    status: "blocked",
    dueDate: randomDate(0),
  }),
  buildTask("urgent-2", "Publicar formulário de feedback", events[0], {
    related: { type: "form", id: "rel-2", label: "Mostra de Inovação 2025" },
    priority: "high",
    status: "in_progress",
    dueDate: randomDate(0),
  }),
  buildTask("urgent-3", "Consolidar resultados da avaliação", events[2], {
    related: {
      type: "report",
      id: "rel-3",
      label: "Encontro de Pesquisa 2025",
    },
    priority: "medium",
    status: "todo",
    dueDate: randomDate(1),
  }),
  buildTask("urgent-4", "Aprovar lista de avaliadores", events[1], {
    related: {
      type: "evaluation",
      id: "rel-4",
      label: "Semana Acadêmica 2025",
    },
    priority: "high",
    status: "blocked",
    dueDate: randomDate(1),
  }),
  buildTask("urgent-5", "Enviar lembrete aos avaliadores", events[0], {
    related: {
      type: "form-builder",
      id: "rel-5",
      label: "Mostra de Inovação 2025",
    },
    priority: "low",
    status: "done",
    dueDate: randomDate(0),
  }),
  buildTask("urgent-6", "Preparar relatório parcial", events[3], {
    related: { type: "report", id: "rel-6", label: "Fórum de Extensão 2025" },
    priority: "medium",
    status: "todo",
    dueDate: randomDate(2),
  }),
  buildTask("urgent-7", "Verificar pendências dos projetos", events[4], {
    related: { type: "project", id: "rel-7", label: "Workshop de TIC 2025" },
    priority: "low",
    status: "todo",
    dueDate: randomDate(3),
  }),
];
