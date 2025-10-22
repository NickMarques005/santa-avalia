import { TabOption } from "@/shared/components/tab/BaseTabsBar/types";

export type TasksTabType = "overview" | "my" | "event";

export const desktopTasksTabOptions: TabOption<TasksTabType>[] = [
  { value: "overview", label: "Visão Geral" },
  { value: "my", label: "Minhas Tarefas" },
  { value: "event", label: "Tarefas de Evento" },
];