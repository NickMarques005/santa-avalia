import { TabOption } from "@/shared/types/components/tab.types";


export type TasksTabType = "overview" | "my" | "event";

export const desktopTasksTabOptions: TabOption<TasksTabType>[] = [
  { value: "overview", label: "Visão Geral" },
  { value: "my", label: "Minhas Tarefas" },
  { value: "event", label: "Tarefas de Evento" },
];