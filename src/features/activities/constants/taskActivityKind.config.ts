import { IconType } from "react-icons";
import { LuCheck, LuPlus, LuBan, LuPencil, LuTrash2 } from "react-icons/lu";
import type { EventActivityKind } from "@/features/activities/types/activity.types";

interface TaskActivityKindConfig {
  icon: IconType;
  iconColor: string;
}

type TaskActivityKind = Extract<
  EventActivityKind,
  "task-created" | "task-completed" | "task-updated" | "task-blocked" | "task-deleted"
>;

export const TASK_ACTIVITY_KIND_CONFIG: Record<TaskActivityKind, TaskActivityKindConfig> = {
  "task-created": { icon: LuPlus, iconColor: "#378ADD" },
  "task-completed": { icon: LuCheck, iconColor: "#16A34A" },
  "task-updated": { icon: LuPencil, iconColor: "#D97706" },
  "task-blocked": { icon: LuBan, iconColor: "#C81E2C" },
  "task-deleted": { icon: LuTrash2, iconColor: "#991B1B" },
};