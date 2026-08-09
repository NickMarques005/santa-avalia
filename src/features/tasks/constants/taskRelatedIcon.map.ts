import { IconType } from "react-icons";
import {
  LuFileChartColumn,
  LuFileText,
  LuClipboardCheck,
  LuFolderKanban,
  LuCalendar,
  LuPencilRuler,
  LuListChecks,
} from "react-icons/lu";
import type { TaskRelatedType } from "@/features/tasks/types/task.types";

export const taskRelatedIconMap: Record<TaskRelatedType | "default", IconType> =
  {
    report: LuFileChartColumn,
    form: LuFileText,
    evaluation: LuClipboardCheck,
    project: LuFolderKanban,
    event: LuCalendar,
    "form-builder": LuPencilRuler,
    default: LuListChecks,
  };

export function getTaskRelatedIcon(type?: TaskRelatedType | null): IconType {
  return taskRelatedIconMap[type ?? "default"] ?? taskRelatedIconMap.default;
}
