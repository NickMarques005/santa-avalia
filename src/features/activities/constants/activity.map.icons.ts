import {
  EventActivityScope,
  ActivityEntityType,
} from "@/features/activities/types/activity.types";
import { IconType } from "react-icons";
import { FiEdit } from "react-icons/fi";
import {
  TbBell,
  TbBellRinging,
  TbUser,
  TbFolder,
  TbClipboardCheck,
  TbFileText,
  TbUsers,
  TbCircleCheck,
  TbSettings,
  TbPaperclip,
  TbChartBar,
  TbCpu,
  TbBook2,
  TbCalendarEvent,
} from "react-icons/tb";

export interface ActivityIconInfo {
  icon: IconType;
  bgClass: string;
  color: string; // cor sólida âncora do gradiente de bgClass — usada pra variant outline/estados derivados
}

export const activityEntityIconMap: Partial<
  Record<ActivityEntityType, ActivityIconInfo>
> = {
  "event-info": { icon: TbCalendarEvent, bgClass: "bgEventInfo", color: "#dc2626" },
  project: { icon: TbFolder, bgClass: "bgProject", color: "#4f46e5" },
  evaluation: {
    icon: TbClipboardCheck,
    bgClass: "bgEvaluation",
    color: "#d97706",
  },
  report: { icon: TbChartBar, bgClass: "bgReport", color: "#0e7490" },
  form: { icon: TbFileText, bgClass: "bgForm", color: "#3b82f6" },
  "form-builder": { icon: FiEdit, bgClass: "bgFormBuilder", color: "#7c3aed" },
  "manage-user": { icon: TbUsers, bgClass: "bgManageUser", color: "#db2777" },
  task: { icon: TbCircleCheck, bgClass: "bgTask", color: "#22c55e" },
  "event-settings": {
    icon: TbSettings,
    bgClass: "bgEventSettings",
    color: "#64748b",
  },
  resource: { icon: TbPaperclip, bgClass: "bgResource", color: "#0ea5e9" },
  discipline: { icon: TbBook2, bgClass: "bgDiscipline", color: "#0891b2" },
  default: { icon: TbBell, bgClass: "bgDefault", color: "#9ca3af" },
  system: { icon: TbCpu, bgClass: "bgSystem", color: "#334155" },
  notification: {
    icon: TbBellRinging,
    bgClass: "bgNotification",
    color: "#f43f5e",
  },
  user: { icon: TbUser, bgClass: "bgUser", color: "#0d9488" },
};

export const eventActivityScopeIconMap: Partial<
  Record<EventActivityScope, ActivityIconInfo>
> = {
  "event-info": activityEntityIconMap["event-info"]!,
  project: activityEntityIconMap.project!,
  evaluation: activityEntityIconMap.evaluation!,
  "manage-user": activityEntityIconMap["manage-user"]!,
  form: activityEntityIconMap.form!,
  "form-builder": activityEntityIconMap["form-builder"]!,
  "event-settings": activityEntityIconMap["event-settings"]!,
  resource: activityEntityIconMap.resource!,
  report: activityEntityIconMap.report!,
  task: activityEntityIconMap.task!,
  discipline: activityEntityIconMap.discipline!,
  default: { icon: TbBell, bgClass: "bgDefault", color: "#9ca3af" },
};

export const DEFAULT_ICON_INFO: ActivityIconInfo = {
  icon: TbBell,
  bgClass: "bgDefault",
  color: "#9ca3af",
};

function isActivityEntityType(value: string): value is ActivityEntityType {
  return value in activityEntityIconMap;
}

function isEventActivityScope(value: string): value is EventActivityScope {
  return value in eventActivityScopeIconMap;
}

export function getActivityIconInfo(type?: string | null): ActivityIconInfo {
  if (!type) return DEFAULT_ICON_INFO;
  if (isActivityEntityType(type))
    return activityEntityIconMap[type] ?? DEFAULT_ICON_INFO;
  if (isEventActivityScope(type))
    return eventActivityScopeIconMap[type] ?? DEFAULT_ICON_INFO;
  return DEFAULT_ICON_INFO;
}

export function getEventScopeIconInfo(scope?: string | null): ActivityIconInfo {
  if (!scope) return DEFAULT_ICON_INFO;
  if (!isEventActivityScope(scope)) return DEFAULT_ICON_INFO;
  return eventActivityScopeIconMap[scope] ?? DEFAULT_ICON_INFO;
}
