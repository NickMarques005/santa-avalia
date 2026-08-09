import type { TaskPriority } from "@/features/tasks/types/task.types";

export interface TaskPriorityInfo {
  color: string;
  bgColor: string;
  label: string;
}

export const taskPriorityMap: Record<TaskPriority, TaskPriorityInfo> = {
  low: {
    color: "#16a34a",
    bgColor: "rgba(68, 255, 137, 0.1)",
    label: "Baixa",
  },
  medium: {
    color: "#eca100",
    bgColor: "rgba(255, 229, 60, 0.1)",
    label: "Média",
  },
  high: {
    color: "#dc7226",
    bgColor: "rgba(255, 169, 82, 0.1)",
    label: "Alta",
  },
  critical: {
    color: "#ff1515",
    bgColor: "rgba(255, 107, 107, 0.12)",
    label: "Crítica",
  },
};

export const taskPriorityFilterOptions: {
  value: TaskPriority;
  label: string;
}[] = [
  { value: "critical", label: "Crítica" },
  { value: "high", label: "Alta" },
  { value: "medium", label: "Média" },
  { value: "low", label: "Baixa" },
];
