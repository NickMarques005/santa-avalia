import { getPendingSeverity } from "@/features/tasks/helpers/taskPendingSeverity.helpers";
import { EventWithPendingTasks } from "@/features/tasks/types/event-pending-task.types";


function buildEvent(
  overrides: Omit<EventWithPendingTasks, "severity">,
): EventWithPendingTasks {
  return {
    ...overrides,
    severity: getPendingSeverity(overrides.pendingTasksCount),
  };
}

export const mockEventsWithPendingTasks: EventWithPendingTasks[] = [
  buildEvent({
    id: "evt-3",
    name: "Semana Acadêmica 2025",
    dateRangeLabel: "12 a 16 de Mai",
    projectCount: 24,
    pendingTasksCount: 18,
  }),
  buildEvent({
    id: "evt-2",
    name: "Mostra de Inovação 2025",
    dateRangeLabel: "05 a 07 de Jun",
    projectCount: 18,
    pendingTasksCount: 11,
  }),
  buildEvent({
    id: "evt-4",
    name: "Encontro de Pesquisa 2025",
    dateRangeLabel: "21 a 23 de Jul",
    projectCount: 15,
    pendingTasksCount: 6,
  }),
  buildEvent({
    id: "evt-5",
    name: "Fórum de Extensão 2025",
    dateRangeLabel: "10 de Ago",
    projectCount: 8,
    pendingTasksCount: 3,
  }),
  buildEvent({
    id: "evt-6",
    name: "Workshop de TIC 2025",
    dateRangeLabel: "28 de Ago",
    projectCount: 6,
    pendingTasksCount: 2,
  }),
];
