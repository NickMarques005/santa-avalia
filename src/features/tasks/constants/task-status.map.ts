import { IconType } from "react-icons";
import {
  LuCircle,
  LuCircleDashed,
  LuCircleSlash,
  LuCircleX,
} from "react-icons/lu";
import type { ManualTaskStatus } from "@/features/tasks/types/task.types";

export interface TaskStatusInfo {
  icon: IconType;
  color: string;
  bgColor: string;
  label: string;
}

export const taskStatusMap: Record<
  Exclude<ManualTaskStatus, "done">,
  TaskStatusInfo
> = {
  todo: {
    icon: LuCircle,
    color: "#9ca3af",
    bgColor: "rgba(156, 163, 175, 0.12)",
    label: "A fazer",
  },
  in_progress: {
    icon: LuCircleDashed,
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.1)",
    label: "Em andamento",
  },
  blocked: {
    icon: LuCircleSlash,
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    label: "Bloqueada",
  },
  cancelled: {
    icon: LuCircleX,
    color: "#6b7280",
    bgColor: "rgba(107, 114, 128, 0.1)",
    label: "Cancelada",
  },
};

export const taskDoneStatusInfo: Omit<TaskStatusInfo, "icon"> = {
  color: "#16a34a",
  bgColor: "rgba(22, 163, 74, 0.12)",
  label: "Concluída",
};

export const taskStatusFilterOptions: {
  value: ManualTaskStatus;
  label: string;
}[] = [
  { value: "todo", label: "A fazer" },
  { value: "in_progress", label: "Em andamento" },
  { value: "blocked", label: "Bloqueada" },
  { value: "done", label: "Concluída" },
  { value: "cancelled", label: "Cancelada" },
];
