import { EventActivityScope } from "@/features/activities/types/activity.types";
import { IconType } from "react-icons";
import {
  LuFolder,
  LuClipboardList,
  LuChartColumn,
  LuFileText,
  LuPencil,
  LuUsers,
  LuCircleCheck,
  LuDatabase,
  LuSettings,
  LuBell,
  LuBookOpen,
  LuCalendarDays,
} from "react-icons/lu";

export const activityFilterIconMap: Partial<Record<EventActivityScope, IconType>> = {
  "event-info": LuCalendarDays,
  project: LuFolder,
  evaluation: LuClipboardList,
  report: LuChartColumn,
  form: LuFileText,
  "form-builder": LuPencil,
  "manage-user": LuUsers,
  task: LuCircleCheck,
  resource: LuDatabase,
  "event-settings": LuSettings,
  discipline: LuBookOpen,
  default: LuBell,
};